# himsisfo-redaksi

Jalankan npm ci lalu npm run dev di folder ini. Buka http://localhost:4322/. Jalankan aplikasi pasangan di terminal kedua untuk navigasi lintas situs.

## GitHub Pages

Publikasikan situs Redaksi dari repositori `himsisfo-unsia/redaksi`. Alamatnya `https://himsisfo-unsia.github.io/redaksi/`. Situs utama diterbitkan dari repositori `himsisfo-unsia/himsisfo-unsia.github.io` di akar domain.

Gunakan variabel ini pada langkah build di GitHub Actions. Untuk percobaan build di PowerShell, jalankan dari folder aplikasi.

```powershell
$env:BASE_PATH = '/redaksi'
$env:PUBLIC_PEER_URL = 'https://himsisfo-unsia.github.io/'
npm run build
```

Di **Settings → Pages**, pilih **GitHub Actions**. Simpan checkout `himsisfo-web-content` di sebelah folder aplikasi dan publikasikan hanya keluaran `dist/`. Nilai di `.env.example` digunakan untuk pengembangan lokal.

Setelah kode dan data publik ada di GitHub, buka **Actions → Uji dan terbitkan Pages → Run workflow**. Biarkan opsi `publish` kosong untuk menguji build dan mengunduh hasilnya. Centang `publish` saat siap membuka situs ke publik.

## Mengedit tampilan

Mulai dari [Redaksi](src/features/redaksi/Redaksi.jsx). Urutan komponen di sini menentukan susunan halaman. Rute Astro berada di src/pages, komponen khusus di src/features, dan metadata di src/layouts. Gunakan src/lib/links.ts untuk URL server serta disk.

- Artikel berada di src/features/redaksi/artikel dan karya di src/features/karya/detail. Ekspor title dan komponen default untuk membuat halaman detail.
- Gambar berbagi artikel disimpan di `public/assets/img/share/<slug>.jpg` dengan ukuran 1200 × 630 px. Artikel yang belum punya gambar memakai `redaksi.jpg`. Gunakan `PUBLIC_SITE_URL` untuk mengatur URL publik pada tautan dan pratinjau.
- Tulis kelas Tailwind 4 lengkap di JSX dengan awalan tw: (contoh tw:flex tw:gap-4). Awalan memisahkan kelas Tailwind dari gaya lama. src/styles/app.css memuat token bersama tanpa Preflight.
- Gunakan Button untuk aksi dan LinkButton untuk tautan. Warna, komponen, navigasi, skrip umum dan gaya bersama berasal dari @himsisfo/ui. MainLayout memberikan kontak dan siteLinks dari aplikasi.
- npm run dev dan npm run build menyiapkan app.js dan app.css otomatis. Jangan mengedit berkas keluaran di public/assets secara langsung.
- Periksa halaman bertingkat, tautan silang, tema gelap dan navigasi keyboard. Konten contoh masih digunakan untuk prototipe.

## Versi UI

Versi 1.3.4 disertakan sebagai arsip lokal di vendor agar npm ci dapat berjalan sebelum repo GitHub tersedia. Setelah tag yang sama tersedia di GitHub, jalankan npm install "github:OWNER/himsisfo-ui#v1.3.4" dengan OWNER sebenarnya. Periksa package.json dan package-lock.json, uji npm ci dan npm run build, lalu simpan keduanya bersama. Pulihkan pasangan manifest dan lockfile sebelumnya untuk kembali ke versi lama. Jangan pindahkan tag rilis.

Untuk pratinjau tanpa server, buka dist/index.html setelah npm run build. Bangun kedua aplikasi di folder sejajar untuk navigasi lintas situs.

Kontak resmi dibaca saat build dari ../himsisfo-web-content/data/contacts.json. Letakkan repositori konten tersebut di sebelah aplikasi dan build ulang setelah kontak berubah.

## Pemeriksaan build

Jalankan npm test sesudah npm run build untuk mengecek rute, aset lokal, dan kelas dari pustaka UI. Set TEST_PEER=1 saat kedua folder dist tersedia sejajar agar tautan ke situs pasangan ikut diperiksa. Tambahkan rute baru ke tests/build.test.mjs.
