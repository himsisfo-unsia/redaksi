import { Badge, LinkButton } from '@himsisfo/ui'
export const title = 'Literasi akademik di era AI: alat bantu atau jalan pintas?'
export const summary = 'Refleksi tentang penggunaan AI dalam kuliah, dengan perhatian pada transparansi, verifikasi, dan tanggung jawab penulis.'
export const readingMinutes = 5
export const relatedTopics = ['integritas', 'riset', 'sumber']
export default function LiterasiAkademikDiEraAi({ link }) {
  return (
    <>
      <article className="article-read">
        <div className="art art-ai article-cover tw:relative tw:overflow-hidden" aria-hidden="true">
          <span className="art-tag tw:absolute">
            <Badge className="badge-glass">Opini</Badge>
          </span>
          <span className="art-glyph art-glyph-word tw:absolute tw:font-heading tw:font-bold">AI</span>
          <span className="art-label tw:absolute tw:font-medium tw:uppercase">
            Etika &amp; teknologi
          </span>
        </div>
        <div className="article-content">
          <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
            <Badge className="badge-violet">Opini</Badge>
            <Badge className="badge-neutral">{readingMinutes} mnt baca</Badge>
          </div>
          <h1 className="article-title">{title}</h1>
          <div className="article-byline tw:flex tw:flex-wrap tw:items-center tw:mt-5 tw:pb-5.5">
            <span className="avatar tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
              RA
            </span>
            <span>
              <strong>Rafi Alfarizi</strong> · Mahasiswa Sistem Informasi
            </span>
            <span>Desember 2026</span>
          </div>
          <div className="article-body tw:mt-6 tw:text-muted">
            <p>
              Alat bantu kecerdasan artifisial sudah masuk ke hampir setiap tahap belajar: merangkum
              bacaan, menyusun kerangka, memperbaiki kalimat, hingga membantu menulis kode. Menolaknya
              mentah-mentah sama tidak realistisnya dengan menerimanya tanpa sikap kritis.
            </p>
            <p>
              Pertanyaannya bukan pakai atau tidak, melainkan kapan, sejauh mana, dan sejujur apa kita
              mengakuinya. Di titik inilah literasi akademik diuji: apakah kita memakai alat untuk
              berpikir lebih baik, atau membiarkan alat berpikir menggantikan kita.
            </p>
            <h2>Tiga garis yang perlu dijaga</h2>
            <ul>
              <li>
                <strong>Transparansi.</strong> Catat bagian mana yang dibantu alat dan apa instruksi yang
                diberikan.
              </li>
              <li>
                <strong>Verifikasi.</strong> Jangan pernah mengutip klaim atau rujukan dari keluaran AI
                tanpa mengecek sumber aslinya.
              </li>
              <li>
                <strong>Kepemilikan.</strong> Gagasan, argumen, dan tanggung jawab akhir tetap milik
                penulis.
              </li>
            </ul>
            <blockquote>
              Alat yang canggih tidak otomatis membuat kita lebih memahami. Pemahaman tetap lahir dari
              proses berpikir yang kita jalani sendiri.
            </blockquote>
            <p>
              Karena itu, penting bagi kampus dan organisasi mahasiswa untuk membicarakan batas
              penggunaan AI secara terbuka, bukan hanya lewat larangan. Literasi akademik adalah
              keterampilan hidup, dan kita berhak mempelajarinya dengan jujur.
            </p>
          </div>
          <div className="reader-callout tw:flex tw:gap-2.5 tw:mt-5 tw:text-muted">
            <svg className="icon" aria-hidden="true">
              <use href="#i-info"></use>
            </svg>
            <span>
              Artikel contoh untuk prototipe. Ketentuan penggunaan AI dalam tugas mengikuti kebijakan
              masing-masing mata kuliah dan program studi.
            </span>
          </div>
          <div className="reader-actions tw:flex tw:flex-wrap tw:gap-2.5 tw:mt-6.5">
            <LinkButton variant="navy" size="sm" {...link('akademik', '#integritas')}>
              Baca prinsip integritas akademik{' '}
              <svg className="icon icon-sm icon-arrow" aria-hidden="true">
                <use href="#i-arrow-right"></use>
              </svg>
            </LinkButton>
            <LinkButton variant="outline" size="sm" {...link('redaksi')}>
              Semua artikel
            </LinkButton>
          </div>
        </div>
      </article>
    </>
  )
}
