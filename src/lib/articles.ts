import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'

export type MarkdownBlock =
  | { type: 'h2'; text: string }
  | { type: 'blockquote'; text: string }
  | { type: 'ol'; items: string[] }
  | { type: 'ul'; items: string[] }
  | { type: 'p'; text: string }

export type GalleryItem = {
  src: string
  caption: string
}

export type ContentArticle = {
  slug: string
  title: string
  summary: string
  author: string
  role: string
  initials: string
  date: string
  dateLabel: string
  category: string
  categoryKey: string
  readingMinutes: number
  cover?: string
  gallery: GalleryItem[]
  featured: boolean
  status: string
  relatedTopics: string[]
  callout?: string
  ctaLabel?: string
  ctaRoute?: string
  ctaUrl?: string
  blocks: MarkdownBlock[]
}

const contentRoot = resolve(process.cwd(), '../himsisfo-redaksi-content')
const articlesDir = join(contentRoot, 'articles')
const coversSrcDir = join(contentRoot, 'assets', 'covers')
const coversDestDir = resolve(process.cwd(), 'public/assets/img/artikel')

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

function syncCover(coverName?: string): string | undefined {
  if (!coverName) return undefined
  const safeName = basename(coverName)
  const srcPath = join(coversSrcDir, safeName)
  const destPath = join(coversDestDir, safeName)
  if (existsSync(srcPath)) {
    mkdirSync(coversDestDir, { recursive: true })
    copyFileSync(srcPath, destPath)
    return 'img/artikel/' + safeName
  }
  if (existsSync(destPath)) return 'img/artikel/' + safeName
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
      const src = syncCover(file.trim())
      return src ? { src, caption: rest.join('|').trim() } : null
    })
    .filter((item): item is GalleryItem => Boolean(item))
}

let cached: ContentArticle[] | null = null

export function getArticles(): ContentArticle[] {
  if (cached) return cached
  if (!existsSync(articlesDir)) return []

  const files = readdirSync(articlesDir).filter((file) => file.endsWith('.md'))
  const articles: ContentArticle[] = files.map((file) => {
    const slug = file.slice(0, -3)
    const { meta, body } = parseFrontmatter(readFileSync(join(articlesDir, file), 'utf8'))
    const title = meta.title || slug
    const author = meta.author || 'Tim Redaksi HIMSISFO'
    const category = meta.category || 'Opini'
    const date = meta.date || ''
    const blocks = parseBlocks(body)
    const wordCount = body.split(/\s+/).filter(Boolean).length
    const readingMinutes = Number(meta.readingMinutes) || Math.max(2, Math.ceil(wordCount / 180))

    return {
      slug,
      title,
      summary: meta.summary || '',
      author,
      role: meta.role || 'Kontributor Redaksi HIMSISFO',
      initials: getInitials(author),
      date,
      dateLabel: date ? formatDate(date) : '',
      category,
      categoryKey: category.toLowerCase(),
      readingMinutes,
      cover: syncCover(meta.cover),
      gallery: parseGallery(meta.gallery),
      featured: meta.featured === 'true',
      status: meta.status || 'Terbitan Redaksi',
      relatedTopics: (meta.relatedTopics || category)
        .split(',')
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean),
      callout: meta.callout || undefined,
      ctaLabel: meta.ctaLabel || undefined,
      ctaRoute: meta.ctaRoute || undefined,
      ctaUrl: meta.ctaUrl || undefined,
      blocks,
    }
  })

  articles.sort(
    (a, b) =>
      Number(b.featured) - Number(a.featured) ||
      b.date.localeCompare(a.date) ||
      a.slug.localeCompare(b.slug, 'id'),
  )
  cached = articles
  return articles
}

export function getFeaturedArticle(): ContentArticle | undefined {
  const articles = getArticles()
  return articles.find((article) => article.featured) ?? articles[0]
}
