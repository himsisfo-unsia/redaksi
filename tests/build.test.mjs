import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const routes = [
  "artikel/catatan-kelas-pukul-sembilan-malam/index.html",
  "artikel/dari-tanya-ke-riset/index.html",
  "artikel/kelas-malam-bukan-kelas-kedua/index.html",
  "artikel/kritik-untuk-kampus-daring/index.html",
  "artikel/krs-bukan-sekadar-klik/index.html",
  "artikel/literasi-akademik-di-era-ai/index.html",
  "index.html",
  "karya/absensi-qr/index.html",
  "karya/index.html",
  "karya/jejak-karbon-kampus/index.html",
  "karya/kirim/index.html",
  "karya/kompetisi-ui-ux/index.html",
  "karya/ruang-isyarat/index.html",
  "karya/sentimen-pjj/index.html",
  "karya/sigap/index.html",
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
    if (route.startsWith('artikel/')) {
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

test('Redaksi memuat tujuh kategori dan seluruh kartu publikasi', () => {
  const html = read('dist/index.html')
  for (const label of ['kabar','edukasi','opini','integritas','kegiatan','apresiasi','karya']) {
    assert.ok(html.includes('data-filter="' + label + '"'))
    assert.ok([...html.matchAll(/data-category="([^"]+)"/g)].some(([,value])=>value.split(' ').includes(label)))
  }
  assert.equal(html.match(/data-category="/g).length, 16)
})
