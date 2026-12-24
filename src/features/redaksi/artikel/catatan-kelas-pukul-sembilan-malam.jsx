import { Badge, LinkButton } from '@himsisfo/ui'
export const title = 'Catatan dari kelas pukul sembilan malam.'
export const summary = 'Catatan tentang pengalaman mengikuti kelas malam dan cara mahasiswa menjaga ritme belajar.'
export const readingMinutes = 4
export const relatedTopics = ['pjj', 'pengalaman-kuliah', 'partisipasi']
export default function CatatanKelasPukulSembilanMalam({ link }) {
  return (
    <>
      <article className="article-read">
        <div className="art art-kelas article-cover tw:relative tw:overflow-hidden" aria-hidden="true">
          <span className="art-tag tw:absolute">
            <Badge className="badge-glass">Liputan</Badge>
          </span>
          <span className="art-glyph tw:absolute tw:font-heading tw:font-bold">09</span>
          <span className="art-window tw:absolute tw:flex tw:items-end tw:p-2.5">
            <i></i>
            <i></i>
            <i></i>
            <i></i>
          </span>
          <span className="art-label tw:absolute tw:font-medium tw:uppercase">Catatan lapangan</span>
        </div>
        <div className="article-content">
          <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
            <Badge className="badge-cyan">Liputan</Badge>
            <Badge className="badge-neutral">{readingMinutes} mnt baca</Badge>
          </div>
          <h1 className="article-title">{title}</h1>
          <div className="article-byline tw:flex tw:flex-wrap tw:items-center tw:mt-5 tw:pb-5.5">
            <span className="avatar avatar-violet tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
              KD
            </span>
            <span>
              <strong>Kirana Dewi</strong> · Mahasiswa Sistem Informasi
            </span>
            <span>Desember 2026</span>
          </div>
          <div className="article-body tw:mt-6 tw:text-muted">
            <p>
              Lampu meja, secangkir kopi, dan notifikasi kelas yang muncul di sela pekerjaan. Itulah
              pemandangan yang akrab bagi banyak mahasiswa PJJ. Belajar tidak lagi terikat pada satu
              ruangan, tetapi menyelinap ke dalam sela-sela hidup yang sudah padat.
            </p>
            <p>
              Dalam percakapan santai dengan beberapa mahasiswa, satu benang merah muncul: mereka tidak
              meminta kemudahan. Mereka meminta kejelasan. Kejelasan tentang tenggat, tentang siapa yang
              harus dihubungi ketika ada kendala, dan tentang apa yang sebenarnya diharapkan dari sebuah
              tugas.
            </p>
            <blockquote>
              “Kami tidak minta nilainya diturunkan. Kami hanya ingin tahu harus ke mana dan kapan.”
            </blockquote>
            <p>
              Catatan ini bukan penelitian formal. Ia hanya potret kecil dari keseharian yang sering
              luput dari perhatian. Namun dari sinilah layanan asinkron menemukan maknanya: hadir ketika
              dibutuhkan, dengan informasi yang jelas dan saluran yang bisa diandalkan.
            </p>
          </div>
          <div className="reader-callout tw:flex tw:gap-2.5 tw:mt-5 tw:text-muted">
            <svg className="icon" aria-hidden="true">
              <use href="#i-info"></use>
            </svg>
            <span>
              Artikel contoh untuk prototipe. Kutipan bersifat ilustratif dan bukan hasil wawancara
              nyata.
            </span>
          </div>
          <div className="reader-actions tw:flex tw:flex-wrap tw:gap-2.5 tw:mt-6.5">
            <LinkButton variant="navy" size="sm" {...link('aspirasi')}>
              Ceritakan pengalamanmu{' '}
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
