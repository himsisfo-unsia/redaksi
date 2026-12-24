import ProjectLinks from '../ProjectLinks'
import { Badge } from '@himsisfo/ui'
export const title = 'Analisis Sentimen Layanan PJJ di Media Sosial'
export default function SentimenPjj() {
  return (
    <>
      <div className="reader-pad">
        <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
          <Badge className="badge-mint">Penelitian</Badge>
          <Badge className="badge-neutral">Riset teks · 2026</Badge>
        </div>
        <h1 className="reader-title">{title}</h1>
        <div className="detail-meta tw:flex tw:flex-wrap tw:items-center tw:mt-3.5">
          <span className="avatar tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
            RA
          </span>
          <span>
            <strong>Rafi Alfarizi</strong> · Angkatan 2024
          </span>
        </div>
        <div className="detail-tags tw:flex tw:flex-wrap tw:gap-1.5 tw:mt-3.5">
          <span className="tag tw:inline-flex tw:items-center tw:text-muted">NLP</span>
          <span className="tag tw:inline-flex tw:items-center tw:text-muted">Media sosial</span>
          <span className="tag tw:inline-flex tw:items-center tw:text-muted">Riset teks</span>
        </div>
        <p className="reader-lead tw:mt-3.5 tw:text-muted">
          Penelitian kecil yang mengolah percakapan publik di media sosial untuk memetakan keluhan dan
          harapan mahasiswa terhadap layanan PJJ.
        </p>
        <div className="detail-grid tw:grid tw:gap-3.5 tw:mt-5.5">
          <div className="detail-block tw:p-4">
            <h2>Masalah</h2>
            <p>
              Keluhan mahasiswa sering tersebar dan sulit dibaca sebagai pola, sehingga prioritas
              perbaikan layanan tidak jelas.
            </p>
          </div>
          <div className="detail-block tw:p-4">
            <h2>Metode</h2>
            <p>
              Pengumpulan data publik, pembersihan teks, pelabelan sentimen secara manual pada sampel,
              lalu pengelompokan tema keluhan.
            </p>
          </div>
          <div className="detail-block tw:p-4">
            <h2>Temuan</h2>
            <p>
              Tiga tema dominan: kejelasan informasi, akses materi, dan respons layanan. Rekomendasi
              disusun untuk kanal informasi HIMA.
            </p>
          </div>
        </div>
        <div className="reader-callout tw:flex tw:gap-2.5 tw:mt-5 tw:text-muted">
          <svg className="icon" aria-hidden="true">
            <use href="#i-info"></use>
          </svg>
          <span>
            Karya contoh untuk prototipe. Data dan temuan bersifat ilustratif, bukan penelitian nyata.
          </span>
        </div>
        <ProjectLinks />
      </div>
    </>
  )
}
