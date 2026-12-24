import { Badge, LinkButton } from '@himsisfo/ui'
export const title = 'Kelas malam, bukan kelas kedua.'
export const summary = 'Refleksi tentang ritme kuliah jarak jauh bagi mahasiswa yang belajar setelah bekerja.'
export const readingMinutes = 6
export const relatedTopics = ['pjj', 'pengalaman-kuliah', 'partisipasi']
export default function KelasMalamBukanKelasKedua({ link }) {
  return (
    <>
      <article className="article-read">
        <div className="art art-opini article-cover tw:relative tw:overflow-hidden" aria-hidden="true">
          <span className="art-tag tw:absolute">
            <Badge className="badge-glass">Opini</Badge>
          </span>
          <span className="art-glyph tw:absolute tw:font-heading tw:font-bold">“</span>
          <span className="art-orb tw:absolute"></span>
          <span className="art-label tw:absolute tw:font-medium tw:uppercase">Redaksi · Edisi 01</span>
        </div>
        <div className="article-content">
          <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
            <Badge className="badge-violet">Opini</Badge>
            <Badge className="badge-neutral">{readingMinutes} mnt baca</Badge>
          </div>
          <h1 className="article-title">{title}</h1>
          <div className="article-byline tw:flex tw:flex-wrap tw:items-center tw:mt-5 tw:pb-5.5">
            <span className="avatar tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
              NP
            </span>
            <span>
              <strong>Nadia Prameswari</strong> · Mahasiswa Sistem Informasi
            </span>
            <span>Desember 2026</span>
          </div>
          <div className="article-body tw:mt-6 tw:text-muted">
            <p>
              Pukul sembilan malam, banyak mahasiswa PJJ baru membuka laptop setelah seharian bekerja.
              Ada yang baru saja menutup warung, ada yang baru selesai menjaga anak, ada pula yang baru
              turun dari shift malam. Mereka membuka materi, membaca diskusi, lalu menulis jawaban
              sebelum badan benar-benar lelah.
            </p>
            <p>
              Cara kita mengukur kualitas pendidikan sering masih bertumpu pada kehadiran serentak:
              absensi, tatap muka, dan jam kuliah yang sama untuk semua orang. Padahal, belajar bisa
              terjadi ketika seseorang benar-benar siap — bukan hanya ketika ia berhasil hadir di ruang
              yang sama pada jam yang sama.
            </p>
            <blockquote>
              Kehadiran bukan satu-satunya bukti pembelajaran. Ketekunan sering datang dalam bentuk yang
              tidak terlihat: membaca ulang materi, menulis, mencoba, lalu memperbaiki.
            </blockquote>
            <h2>Kualitas tidak ditentukan oleh jam</h2>
            <p>
              Yang perlu diukur adalah apakah mahasiswa memahami, mampu menerapkan, dan mendapat
              kesempatan untuk memperbaiki kesalahan. Di situlah layanan asinkron menjadi penting:
              panduan yang jelas, forum tertulis yang hidup, umpan balik yang terstruktur, dan tenggat
              yang masuk akal.
            </p>
            <p>
              Kelas malam bukan kelas kelas dua. Ia hanya berlangsung di waktu yang berbeda, dengan
              komitmen yang sama seriusnya. Tugas kita sebagai organisasi mahasiswa adalah memastikan
              tidak ada yang tertinggal hanya karena hidupnya tidak berjalan pada jam kerja kantor.
            </p>
          </div>
          <div className="reader-callout tw:flex tw:gap-2.5 tw:mt-5 tw:text-muted">
            <svg className="icon" aria-hidden="true">
              <use href="#i-info"></use>
            </svg>
            <span>
              Artikel ini adalah contoh konten untuk prototipe. Pandangan penulis tidak mewakili sikap
              resmi UNSIA.
            </span>
          </div>
          <div className="reader-actions tw:flex tw:flex-wrap tw:gap-2.5 tw:mt-6.5">
            <LinkButton variant="navy" size="sm" {...link('aspirasi')}>
              Tanggapi lewat kanal aspirasi{' '}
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
