import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const contentRoot = resolve(process.cwd(), '../himsisfo-redaksi-content')
const listSlugs = (dir) =>
  existsSync(dir)
    ? readdirSync(dir)
        .filter((file) => file.endsWith('.md'))
        .map((file) => file.slice(0, -3))
        .sort()
    : []

const articleSlugs = listSlugs(resolve(contentRoot, 'articles'))
const workSlugs = listSlugs(resolve(contentRoot, 'works'))

const routes = [
  ...articleSlugs.map((slug) => `artikel/${slug}/index.html`),
  ...workSlugs.map((slug) => `karya/${slug}/index.html`),
  'index.html',
  'karya/index.html',
  'karya/kirim/index.html',
  'kirim-tulisan/index.html',
]
const read = (file) => readFileSync(file, 'utf8')

test('Tailwind memuat kelas dari paket UI', () => {
  const css = read('dist/assets/css/app.css')
  assert.ok(css.includes('bg-action{'))
  assert.ok(css.includes('--c-lime-500:'))
})

for (const route of routes) {
  test(route, () => {
    const file = resolve('dist', route)
    const html = read(file)
    assert.equal(html.match(/<h1\b/g)?.length, 1)
    assert.match(html, /<title>[^<|—–]+ · HIMSISFO UNSIA<\/title>/)
    assert.match(html, /href="(?:\.\.?\/)+assets\/css\/app\.css(?:\?v=[a-f0-9]+)?"/)
    assert.doesNotMatch(html, /\.directory-private|community-draft\.json/)
    if (
      route.startsWith('artikel/') ||
      (route.startsWith('karya/') && !['karya/index.html', 'karya/kirim/index.html'].includes(route))
    ) {
      const canonical = html.match(/rel="canonical" href="(https:\/\/[^"]+)"/)?.[1]
      assert.ok(canonical?.endsWith('/' + route.replace('index.html', '')))
      assert.match(html, /property="og:image" content="https:\/\/[^"]+\/assets\/img\/share\/[^"]+\.jpg"/)
      assert.match(html, /data-article-share/)
      assert.match(html, /https:\/\/wa\.me\/\?text=/)
    }
    for (const [, url] of html.matchAll(/(?:data-file-href|href|src)="(\.\.?\/[^"#?]+)/g)) {
      if (url.includes('/himsisfo-') && !process.env.TEST_PEER) continue
      assert.ok(existsSync(resolve(dirname(file), url)), url)
    }
  })
}

test('Redaksi memuat tujuh kategori dan seluruh publikasi nyata dari himsisfo-redaksi-content', () => {
  const html = read('dist/index.html')
  for (const label of ['kabar', 'edukasi', 'opini', 'integritas', 'kegiatan', 'apresiasi', 'karya']) {
    assert.ok(html.includes('data-filter="' + label + '"'))
  }
  assert.ok(articleSlugs.length > 0, 'Harus ada minimal 1 artikel di himsisfo-redaksi-content')
  for (const slug of articleSlugs) {
    assert.ok(html.includes('artikel/' + slug + '/'), slug)
  }
  for (const slug of workSlugs) {
    assert.ok(html.includes('karya/' + slug + '/'), slug)
  }
  assert.doesNotMatch(html, /kelas-malam-bukan-kelas-kedua|karya\/sigap|kegiatan\/sekolah-data/)
  assert.equal(html.match(/data-category="/g).length, articleSlugs.length + workSlugs.length)
})

test('Etalase Karya memuat seluruh proyek dan apresiasi prestasi dari himsisfo-redaksi-content', () => {
  const html = read('dist/karya/index.html')
  for (const slug of workSlugs) {
    assert.ok(html.includes('karya/' + slug + '/'), slug)
  }
  assert.equal((html.match(/data-category="proyek"/g) || []).length, workSlugs.length)
})

test('SEO default OG Redaksi, formulir Kirim Karya nyata, sitemap, robots, dan 404 tersedia', () => {
  const home = read('dist/index.html')
  const kirimKarya = read('dist/karya/kirim/index.html')
  const robots = read('dist/robots.txt')
  const sitemap = read('dist/sitemap.xml')
  const notFound = read('dist/404.html')
  assert.match(home, /rel="canonical" href="https:\/\/[^"]+"/)
  assert.match(home, /property="og:image" content="https:\/\/[^"]+\/assets\/img\/share\/redaksi\.jpg"/)
  assert.match(kirimKarya, /data-work-email=/)
  assert.doesNotMatch(kirimKarya, /data-demo|Kode contoh ini/)
  assert.match(robots, /Sitemap:\s*https:\/\/himsisfo-unsia\.github\.io\/redaksi\/sitemap\.xml/)
  assert.match(sitemap, /artikel\/pedoman-sikap-mahasiswa-dan-organisasi\//)
  assert.match(sitemap, /karya\/savora\//)
  assert.match(notFound, /content="noindex, nosnippet"/)
  assert.equal(notFound.match(/<h1\b/g)?.length, 1)
})
