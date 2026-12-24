import { Badge, LinkButton } from '@himsisfo/ui'
export const title = 'KRS bukan sekadar klik: membaca ulang tujuan belajar.'
export const summary = 'Pertanyaan yang membantu mahasiswa menyusun rencana studi sesuai tujuan dan waktu yang tersedia.'
export const readingMinutes = 4
export const relatedTopics = ['pjj', 'perencanaan-studi']
export default function KrsBukanSekadarKlik({ link }) {
  return (
    <>
      <article className="article-read">
        <div className="art art-edukasi article-cover tw:relative tw:overflow-hidden" aria-hidden="true">
          <span className="art-tag tw:absolute">
            <Badge className="badge-glass">Edukasi</Badge>
          </span>
          <span className="art-rings tw:absolute tw:grid tw:place-items-center"></span>
          <span className="art-label tw:absolute tw:font-medium tw:uppercase">Panduan belajar</span>
        </div>
        <div className="article-content">
          <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
            <Badge className="badge-mint">Edukasi</Badge>
            <Badge className="badge-neutral">{readingMinutes} mnt baca</Badge>
          </div>
          <h1 className="article-title">{title}</h1>
          <div className="article-byline tw:flex tw:flex-wrap tw:items-center tw:mt-5 tw:pb-5.5">
            <span className="avatar tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
              BA
            </span>
            <span>
              <strong>Bagas Ardiansyah</strong> · Mahasiswa Sistem Informasi
            </span>
            <span>Desember 2026</span>
          </div>
          <div className="article-body tw:mt-6 tw:text-muted">
            <p>
              Setiap awal semester, portal akademik berubah menjadi arena cepat-cepatan. Banyak mahasiswa
              langsung memilih kelas yang sama dengan teman, atau mengambil sebanyak mungkin mata kuliah
              agar cepat lulus. Tidak jarang keputusan itu diambil dalam hitungan menit.
            </p>
            <p>
              Padahal KRS adalah keputusan strategis. Ia menentukan apa yang akan kamu pelajari selama
              beberapa bulan ke depan, seberapa besar beban pikiranmu, dan apakah kamu benar-benar
              menguasai kompetensi yang kamu butuhkan.
            </p>
            <h2>Tiga pertanyaan sebelum menyimpan KRS</h2>
            <ul>
              <li>Mata kuliah apa yang benar-benar ingin saya kuasai semester ini?</li>
              <li>Apakah beban saya realistis dengan jam kerja dan tanggung jawab lain?</li>
              <li>
                Apakah pilihan ini mendekatkan saya pada target kelulusan atau kompetensi yang dituju?
              </li>
            </ul>
            <blockquote>
              Rencana studi yang baik bukan yang paling padat, melainkan yang paling jujur tentang
              kemampuan dan tujuan.
            </blockquote>
            <p>
              Luangkan lima belas menit untuk membaca deskripsi mata kuliah, mengecek prasyarat, dan
              melihat capaian sebelumnya. Jika ragu, tanyakan kepada pembimbing akademik atau diskusikan
              dengan teman satu angkatan. KRS yang direncanakan dengan sadar akan terasa jauh lebih
              ringan dijalani.
            </p>
          </div>
          <div className="reader-callout tw:flex tw:gap-2.5 tw:mt-5 tw:text-muted">
            <svg className="icon" aria-hidden="true">
              <use href="#i-info"></use>
            </svg>
            <span>
              Artikel contoh untuk prototipe. Ketentuan pengisian KRS mengikuti aturan resmi UNSIA.
            </span>
          </div>
          <div className="reader-actions tw:flex tw:flex-wrap tw:gap-2.5 tw:mt-6.5">
            <LinkButton variant="navy" size="sm" {...link('akademik', '#panduan')}>
              Buka panduan KRS{' '}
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
