import type { APIRoute } from 'astro'
import { getArticles } from '../lib/articles'
import { getWorks } from '../lib/works'

const publicSite = (
  import.meta.env.PUBLIC_SITE_URL || 'https://himsisfo-unsia.github.io/redaksi/'
).replace(/\/?$/, '/')

export const GET: APIRoute = () => {
  const entries: Array<{ path: string; lastmod?: string }> = [
    { path: '' },
    { path: 'kirim-tulisan/' },
    { path: 'karya/kirim/' },
    ...getArticles().map((a) => ({ path: `artikel/${a.slug}/`, lastmod: a.date || undefined })),
    ...getWorks().map((w) => ({ path: `karya/${w.slug}/`, lastmod: w.date || undefined })),
  ]

  const urls = entries
    .map(({ path, lastmod }) => {
      const loc = new URL(path, publicSite).href
      return lastmod
        ? `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`
        : `  <url><loc>${loc}</loc></url>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
