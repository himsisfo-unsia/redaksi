import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const routes = [
  "artikel/google-student-ambassador-2026-batch-2/index.html",
  "artikel/panduan-penggunaan-ai-jujur-dan-cerdas/index.html",
  "artikel/pedoman-sikap-mahasiswa-dan-organisasi/index.html",
  "artikel/silva-kartika-pintarly-dan-myskill-ambassador/index.html",
  "artikel/study-visit-bank-indonesia-2026/index.html",
  "index.html",
  "karya/asesmenku/index.html",
  "karya/index.html",
  "karya/kirim/index.html",
  "karya/lapor-rt-1x24-jam/index.html",
  "karya/savora/index.html",
  "karya/sia-orbit/index.html",
  "karya/warung-dashboard/index.html",
  "kirim-tulisan/index.html"
]
const read = file => readFileSync(file, 'utf8')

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
    assert.match(html, /href="(?:\.\.?\/)+assets\/css\/app\.css"/)
    assert.doesNotMatch(html, /\.directory-private|community-draft\.json/)
    if (route.startsWith('artikel/') || (route.startsWith('karya/') && !['karya/index.html', 'karya/kirim/index.html'].includes(route))) {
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

test('Redaksi memuat tujuh kategori dan publikasi nyata dari himsisfo-redaksi-content', () => {
  const html = read('dist/index.html')
  for (const label of ['kabar','edukasi','opini','integritas','kegiatan','apresiasi','karya']) {
    assert.ok(html.includes('data-filter="' + label + '"'))
  }
  assert.ok(html.includes('artikel/pedoman-sikap-mahasiswa-dan-organisasi/'))
  assert.ok(html.includes('artikel/panduan-penggunaan-ai-jujur-dan-cerdas/'))
  assert.ok(html.includes('artikel/google-student-ambassador-2026-batch-2/'))
  assert.ok(html.includes('artikel/silva-kartika-pintarly-dan-myskill-ambassador/'))
  assert.ok(html.includes('artikel/study-visit-bank-indonesia-2026/'))
  for (const slug of ['savora', 'sia-orbit', 'asesmenku', 'lapor-rt-1x24-jam', 'warung-dashboard']) {
    assert.ok(html.includes('karya/' + slug + '/'))
  }
  assert.doesNotMatch(html, /kelas-malam-bukan-kelas-kedua|karya\/sigap|kegiatan\/sekolah-data/)
  assert.equal(html.match(/data-category="/g).length, 10)
})

test('Etalase Karya memuat 5 proyek HWIC Series #1 dan 2 prestasi terverifikasi', () => {
  const html = read('dist/karya/index.html')
  for (const slug of ['savora', 'sia-orbit', 'asesmenku', 'lapor-rt-1x24-jam', 'warung-dashboard']) {
    assert.ok(html.includes('karya/' + slug + '/'))
  }
  assert.equal(html.match(/data-category="proyek"/g).length, 5)
  assert.equal(html.match(/data-category="prestasi"/g).length, 2)
})
