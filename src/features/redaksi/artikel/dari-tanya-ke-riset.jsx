import { Badge, LinkButton } from '@himsisfo/ui'
export const title = 'Dari tanya ke riset: cara memulai penelitian kecil di kelas PJJ.'
export const summary = 'Panduan memulai riset kecil dari masalah sehari-hari dengan pertanyaan yang bisa dijawab.'
export const readingMinutes = 7
export const relatedTopics = ['pjj', 'riset', 'sumber']
export default function DariTanyaKeRiset({ link }) {
  return (
    <>
      <article className="article-read">
        <div className="art art-riset article-cover tw:relative tw:overflow-hidden" aria-hidden="true">
          <span className="art-tag tw:absolute">
            <Badge className="badge-glass">Edukasi</Badge>
          </span>
          <span className="art-rings tw:absolute tw:grid tw:place-items-center"></span>
          <span className="art-label tw:absolute tw:font-medium tw:uppercase">Literasi riset</span>
        </div>
        <div className="article-content">
          <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
            <Badge className="badge-mint">Edukasi</Badge>
            <Badge className="badge-neutral">{readingMinutes} mnt baca</Badge>
          </div>
          <h1 className="article-title">{title}</h1>
          <div className="article-byline tw:flex tw:flex-wrap tw:items-center tw:mt-5 tw:pb-5.5">
            <span className="avatar avatar-lime tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
              SP
            </span>
            <span>
              <strong>Salsabila Putri</strong> · Mahasiswa Sistem Informasi
            </span>
            <span>Desember 2026</span>
          </div>
          <div className="article-body tw:mt-6 tw:text-muted">
            <p>
              Penelitian sering terdengar seperti proyek besar yang hanya cocok dilakukan di laboratorium
              atau oleh mahasiswa tingkat akhir. Padahal, riset dimulai dari kebiasaan sederhana:
              bertanya, lalu mencari jawaban dengan cara yang bisa dipertanggungjawabkan.
            </p>
            <h2>Mulai dari pertanyaan yang mengganggu</h2>
            <p>
              Apa hal kecil di sekitarmu yang membuatmu penasaran? Mungkin antrean di puskesmas, cara
              teman-temanmu belajar lewat ponsel, atau kebiasaan belanja daring di lingkungan sekitar.
              Pertanyaan yang dekat dengan pengalamanmu biasanya lebih mudah dipertahankan sampai
              selesai.
            </p>
            <ul>
              <li>
                <strong>Amati masalah yang dekat.</strong> Catat siapa yang terdampak dan apa yang sudah
                dicoba.
              </li>
              <li>
                <strong>Batasi cakupan.</strong> Satu pertanyaan spesifik lebih baik daripada lima
                pertanyaan besar yang tidak selesai.
              </li>
              <li>
                <strong>Pilih metode yang realistis.</strong> Kuesioner singkat, wawancara lima orang,
                atau analisis data publik sering sudah cukup.
              </li>
              <li>
                <strong>Cari teman diskusi.</strong> Satu pembimbing atau satu teman kritis membantu
                menjaga arah.
              </li>
            </ul>
            <blockquote>
              Riset yang baik tidak harus revolusioner; ia cukup menjawab satu pertanyaan dengan cara
              yang bisa dipertanggungjawabkan.
            </blockquote>
            <p>
              Di kelas PJJ, kita dikelilingi data dan pengalaman yang kaya. Mulailah dari yang paling
              dekat, dokumentasikan prosesnya dengan jujur, dan jangan ragu membagikan hasilnya di
              panggung karya mahasiswa.
            </p>
          </div>
          <div className="reader-callout tw:flex tw:gap-2.5 tw:mt-5 tw:text-muted">
            <svg className="icon" aria-hidden="true">
              <use href="#i-info"></use>
            </svg>
            <span>
              Artikel contoh untuk prototipe. Selalu ikuti pedoman penelitian dan etika akademik program
              studi.
            </span>
          </div>
          <div className="reader-actions tw:flex tw:flex-wrap tw:gap-2.5 tw:mt-6.5">
            <LinkButton variant="navy" size="sm" {...link('karya')}>
              Lihat karya mahasiswa{' '}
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
