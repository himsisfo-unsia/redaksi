import { Badge, LinkButton } from '@himsisfo/ui'
export const title = 'Kritik untuk kampus daring: jangan berhenti di grup WhatsApp.'
export const summary = 'Cara menyampaikan kendala kuliah daring dengan fakta, dampak, dan usulan yang bisa ditindaklanjuti.'
export const readingMinutes = 5
export const relatedTopics = ['pjj', 'partisipasi', 'lingkungan-belajar']
export default function KritikUntukKampusDaring({ link }) {
  return (
    <>
      <article className="article-read">
        <div className="art art-kritik article-cover tw:relative tw:overflow-hidden" aria-hidden="true">
          <span className="art-tag tw:absolute">
            <Badge className="badge-glass">Kritik</Badge>
          </span>
          <span className="art-glyph tw:absolute tw:font-heading tw:font-bold">!</span>
          <span className="art-bars tw:absolute tw:flex tw:items-end">
            <i></i>
            <i></i>
            <i></i>
          </span>
          <span className="art-label tw:absolute tw:font-medium tw:uppercase">Suara kampus</span>
        </div>
        <div className="article-content">
          <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
            <Badge className="badge-lime">Kritik</Badge>
            <Badge className="badge-neutral">{readingMinutes} mnt baca</Badge>
          </div>
          <h1 className="article-title">{title}</h1>
          <div className="article-byline tw:flex tw:flex-wrap tw:items-center tw:mt-5 tw:pb-5.5">
            <span className="avatar avatar-violet tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
              TR
            </span>
            <span>
              <strong>Tim Redaksi</strong> · HIMSISFO
            </span>
            <span>Desember 2026</span>
          </div>
          <div className="article-body tw:mt-6 tw:text-muted">
            <p>
              Grup percakapan kelas adalah tempat keluhan pertama biasanya muncul: LMS yang lambat,
              jadwal yang berubah mendadak, atau informasi yang terasa simpang siur. Sayangnya, keluhan
              sering berhenti di sana — berputar di antara sesama mahasiswa tanpa pernah sampai ke pihak
              yang bisa memperbaiki.
            </p>
            <p>
              Kami tidak menyarankan mahasiswa berhenti mengeluh. Yang perlu diubah adalah arah dan
              bentuknya. Keluhan yang baik bisa dibaca cepat, diverifikasi, dan ditindaklanjuti.
            </p>
            <h2>Dari keluhan ke catatan yang bisa ditindaklanjuti</h2>
            <ul>
              <li>
                <strong>Sebutkan kejadian dan waktunya.</strong> “LMS tidak bisa diakses” berbeda dengan
                “LMS gagal memuat materi sejak Senin pukul 19.00.”
              </li>
              <li>
                <strong>Pisahkan fakta dari tafsir.</strong> Tulis apa yang terjadi, lalu tulis dugaanmu
                secara terpisah.
              </li>
              <li>
                <strong>Jelaskan dampak dan usulan.</strong> Siapa yang dirugikan, dan langkah apa yang
                menurutmu masuk akal.
              </li>
              <li>
                <strong>Kirim ke kanal yang tepat.</strong> Gunakan layanan resmi kampus, lalu simpan
                bukti dan nomor tindak lanjut.
              </li>
            </ul>
            <blockquote>
              Kritik yang baik bukan yang paling keras, melainkan yang paling sulit diabaikan karena
              jelas dan bisa diverifikasi.
            </blockquote>
            <p>
              HIMSISFO menyediakan kanal aspirasi dan pengaduan untuk membantu mahasiswa memetakan
              masalah dan mengarahkannya ke unit berwenang. Namun perubahan yang berkelanjutan tetap
              membutuhkan catatan yang rapi dan komunikasi yang ditujukan ke tempat yang benar.
            </p>
          </div>
          <div className="reader-callout tw:flex tw:gap-2.5 tw:mt-5 tw:text-muted">
            <svg className="icon" aria-hidden="true">
              <use href="#i-info"></use>
            </svg>
            <span>
              Artikel contoh untuk prototipe. Sampaikan aspirasi lewat kanal HIMSISFO agar bisa diarahkan
              dengan tepat.
            </span>
          </div>
          <div className="reader-actions tw:flex tw:flex-wrap tw:gap-2.5 tw:mt-6.5">
            <LinkButton variant="navy" size="sm" {...link('aspirasi')}>
              Kirim aspirasi dan pengaduan{' '}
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
