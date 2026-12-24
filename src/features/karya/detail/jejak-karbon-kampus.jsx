import ProjectLinks from '../ProjectLinks'
import { Badge } from '@himsisfo/ui'
export const title = 'Jejak Karbon Kampus — Dasbor Emisi Harian'
export default function JejakKarbonKampus() {
  return (
    <>
      <div className="reader-pad">
        <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
          <Badge className="badge-cyan">Proyek Teknologi</Badge>
          <Badge className="badge-neutral">Dasbor emisi · 2026</Badge>
        </div>
        <h1 className="reader-title">{title}</h1>
        <div className="detail-meta tw:flex tw:flex-wrap tw:items-center tw:mt-3.5">
          <span className="avatar avatar-violet tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
            TD
          </span>
          <span>
            <strong>Tim Data</strong> · Angkatan 2023
          </span>
        </div>
        <div className="detail-tags tw:flex tw:flex-wrap tw:gap-1.5 tw:mt-3.5">
          <span className="tag tw:inline-flex tw:items-center tw:text-muted">Keberlanjutan</span>
          <span className="tag tw:inline-flex tw:items-center tw:text-muted">Visualisasi data</span>
          <span className="tag tw:inline-flex tw:items-center tw:text-muted">Web</span>
        </div>
        <p className="reader-lead tw:mt-3.5 tw:text-muted">
          Alat bantu visual untuk membaca jejak karbon aktivitas harian kampus dan menguji skenario
          pengurangan sederhana.
        </p>
        <div className="detail-grid tw:grid tw:gap-3.5 tw:mt-5.5">
          <div className="detail-block tw:p-4">
            <h2>Masalah</h2>
            <p>
              Data konsumsi energi dan perjalanan tersedia, tetapi sulit diterjemahkan menjadi keputusan
              sehari-hari bagi civitas kampus.
            </p>
          </div>
          <div className="detail-block tw:p-4">
            <h2>Pendekatan</h2>
            <p>
              Perancangan dasbor yang menerjemahkan data mentah menjadi indikator setara, tren mingguan,
              dan simulasi skenario.
            </p>
          </div>
          <div className="detail-block tw:p-4">
            <h2>Hasil</h2>
            <p>
              Prototipe dasbor dengan kartu ringkasan, grafik tren, dan perbandingan skenario yang mudah
              dipahami pengguna awam.
            </p>
          </div>
        </div>
        <div className="reader-callout tw:flex tw:gap-2.5 tw:mt-5 tw:text-muted">
          <svg className="icon" aria-hidden="true">
            <use href="#i-info"></use>
          </svg>
          <span>Karya contoh untuk prototipe. Angka dan data yang ditampilkan bersifat ilustratif.</span>
        </div>
        <ProjectLinks />
      </div>
    </>
  )
}
