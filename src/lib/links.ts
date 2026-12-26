import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { features } from '@himsisfo/ui'
import { email, instagram } from '../../../himsisfo-web-content/data/contacts.json'

const assetVersions = new Map<string, string>()
function assetVersion(file: string): string {
  if (!file.endsWith('.css') && !file.endsWith('.js')) return ''
  const cached = assetVersions.get(file)
  if (cached !== undefined) return cached
  const disk = resolve(process.cwd(), 'public/assets', file)
  const v = existsSync(disk)
    ? '?v=' + createHash('sha256').update(readFileSync(disk)).digest('hex').slice(0, 8)
    : ''
  assetVersions.set(file, v)
  return v
}

if (!/^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email) || !/^[a-z0-9._]{1,30}$/i.test(instagram)) {
  throw new Error('Periksa email dan nama pengguna Instagram di contacts.json')
}

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/')
const publicSite = (import.meta.env.PUBLIC_SITE_URL || 'https://himsisfo-unsia.github.io/redaksi/').replace(/\/?$/, '/')
const peer = (import.meta.env.PUBLIC_PEER_URL || 'http://localhost:4321/').replace(/\/?$/, '/')

export { email, instagram }

export function siteLinks(pathname: string, options: { absoluteAssets?: boolean } = {}) {
  const parts = pathname.slice(base.length).split('/').filter(Boolean)
  const local = '../'.repeat(parts.length) || './'
  const current = parts[0] || 'redaksi'
  const canonical = new URL(parts.length ? parts.join('/') + '/' : '', publicSite).href
  const ogImage = new URL('assets/img/share/redaksi.jpg', publicSite).href
  const grouped = (name: string) => (name === 'karya' || name === 'kegiatan') && !features[name]
  const active = grouped(current) || ['artikel', 'kirim-tulisan'].includes(current) ? 'redaksi' : current
  function asset(file: string) {
    const prefix = import.meta.env.DEV || options.absoluteAssets ? base : local
    return prefix + 'assets/' + file + (import.meta.env.DEV ? '' : assetVersion(file))
  }
  function link(name: string, suffix = '') {
    if (grouped(name)) {
      suffix = '#' + name
      name = 'redaksi'
    }
    const editorial = name.startsWith('artikel/') || name.startsWith('karya/') ||
      ['redaksi', 'karya', 'kirim-tulisan'].includes(name)
    const sameSite = editorial
    const route = ['index', 'redaksi'].includes(name) ? '' : name + '/'
    const disk = sameSite ? local : local + '../../himsisfo-web/dist/'
    return {
      href: (sameSite ? base : peer) + route + suffix,
      'data-file-href': disk + route + 'index.html' + suffix,
    }
  }
  return { asset, link, active, canonical, ogImage }
}
