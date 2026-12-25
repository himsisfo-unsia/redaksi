import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'
import type { GalleryItem, MarkdownBlock } from './articles'

export type ContentWork = {
  slug: string
  title: string
  summary: string
  author: string
  nim?: string
  team?: string
  initials: string
  date: string
  dateLabel: string
  category: string
  categoryKey: string
  event: string
  status: string
  order: number
  stack: string[]
  demoUrl?: string
  repoUrl?: string
  videoUrl?: string
  cover?: string
  gallery: GalleryItem[]
  callout?: string
  blocks: MarkdownBlock[]
}

const contentRoot = resolve(process.cwd(), '../himsisfo-redaksi-content')
const worksDir = join(contentRoot, 'works')
const worksSrcDir = join(contentRoot, 'assets', 'works')
const worksDestDir = resolve(process.cwd(), 'public/assets/img/karya')

const months = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
]

function formatDate(raw: string): string {
  const match = raw.match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (!match) return raw
  const [, year, month, day] = match
  const monthName = months[Number(month) - 1]
  return monthName ? `${Number(day)} ${monthName} ${year}` : raw
}

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean)
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase()
  return name.slice(0, 2).toUpperCase()
}

function parseFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
  const normalized = raw.replace(/\r\n/g, '\n')
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!match) return { meta: {}, body: normalized }
  const meta: Record<string, string> = {}
  for (const line of match[1].split('\n')) {
    const entry = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/)
    if (!entry) continue
    const [, key, rawVal] = entry
    meta[key] = rawVal.trim().replace(/^["']|["']$/g, '')
  }
  return { meta, body: match[2].trim() }
}

function parseBlocks(body: string): MarkdownBlock[] {
  const blocks: MarkdownBlock[] = []
  const chunks = body.split(/\n\s*\n/).map((chunk) => chunk.trim()).filter(Boolean)
  for (const chunk of chunks) {
    const lines = chunk.split('\n').map((line) => line.trim())
    if (lines.length === 1 && lines[0].startsWith('## ')) {
      blocks.push({ type: 'h2', text: lines[0].slice(3).trim() })
    } else if (lines.every((line) => line.startsWith('> '))) {
      blocks.push({ type: 'blockquote', text: lines.map((line) => line.slice(2).trim()).join(' ') })
    } else if (lines.every((line) => /^\d+\.\s+/.test(line))) {
      blocks.push({ type: 'ol', items: lines.map((line) => line.replace(/^\d+\.\s+/, '').trim()) })
    } else if (lines.every((line) => /^[*•]\s+/.test(line))) {
      blocks.push({ type: 'ul', items: lines.map((line) => line.replace(/^[*•]\s+/, '').trim()) })
    } else {
      blocks.push({ type: 'p', text: lines.join(' ') })
    }
  }
  return blocks
}

function syncWorkAsset(assetName?: string): string | undefined {
  if (!assetName) return undefined
  const safeName = basename(assetName)
  const srcPath = join(worksSrcDir, safeName)
  const destPath = join(worksDestDir, safeName)
  if (existsSync(srcPath)) {
    mkdirSync(worksDestDir, { recursive: true })
    copyFileSync(srcPath, destPath)
    return 'img/karya/' + safeName
  }
  if (existsSync(destPath)) return 'img/karya/' + safeName
  return undefined
}

function parseGallery(raw?: string): GalleryItem[] {
  if (!raw) return []
  return raw
    .split(';')
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const [file, ...rest] = entry.split('|')
      const src = syncWorkAsset(file.trim())
      return src ? { src, caption: rest.join('|').trim() } : null
    })
    .filter((item): item is GalleryItem => Boolean(item))
}

let cached: ContentWork[] | null = null

export function getWorks(): ContentWork[] {
  if (cached) return cached
  if (!existsSync(worksDir)) return []

  const files = readdirSync(worksDir).filter((file) => file.endsWith('.md'))
  const works: ContentWork[] = files.map((file) => {
    const slug = file.slice(0, -3)
    const { meta, body } = parseFrontmatter(readFileSync(join(worksDir, file), 'utf8'))
    const title = meta.title || slug
    const author = meta.author || 'Mahasiswa Sistem Informasi UNSIA'
    const category = meta.category || 'Proyek Teknologi'
    const date = meta.date || ''

    return {
      slug,
      title,
      summary: meta.summary || '',
      author,
      nim: meta.nim || undefined,
      team: meta.team || undefined,
      initials: getInitials(author),
      date,
      dateLabel: date ? formatDate(date) : '',
      category,
      categoryKey: (meta.categoryKey || 'proyek').toLowerCase(),
      event: meta.event || 'Etalase Karya HIMSISFO',
      status: meta.status || 'Karya Terkurasi',
      order: Number(meta.order) || 99,
      stack: (meta.stack || '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      demoUrl: meta.demoUrl || undefined,
      repoUrl: meta.repoUrl || undefined,
      videoUrl: meta.videoUrl || undefined,
      cover: syncWorkAsset(meta.cover),
      gallery: parseGallery(meta.gallery),
      callout: meta.callout || undefined,
      blocks: parseBlocks(body),
    }
  })

  works.sort(
    (a, b) =>
      a.order - b.order ||
      b.date.localeCompare(a.date) ||
      a.slug.localeCompare(b.slug, 'id'),
  )
  cached = works
  return works
}
