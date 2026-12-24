import ProjectLinks from '../ProjectLinks'
import { Badge } from '@himsisfo/ui'
export const title = 'SIGAP — Sistem Informasi Gawat Darurat Puskesmas'
export default function Sigap() {
  return (
    <>
      <div className="reader-pad">
        <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
          <Badge className="badge-cyan">Proyek Teknologi</Badge>
          <Badge className="badge-neutral">Capstone · 2025</Badge>
        </div>
        <h1 className="reader-title">{title}</h1>
        <div className="detail-meta tw:flex tw:flex-wrap tw:items-center tw:mt-3.5">
          <span className="avatar avatar-violet tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
            TC
          </span>
          <span>
            <strong>Tim Capstone</strong> · Angkatan 2023
          </span>
        </div>
        <div className="detail-tags tw:flex tw:flex-wrap tw:gap-1.5 tw:mt-3.5">
          <span className="tag tw:inline-flex tw:items-center tw:text-muted">Kesehatan</span>
          <span className="tag tw:inline-flex tw:items-center tw:text-muted">Dasbor</span>
          <span className="tag tw:inline-flex tw:items-center tw:text-muted">Capstone</span>
        </div>
        <p className="reader-lead tw:mt-3.5 tw:text-muted">
          Purwarupa dasbor yang membantu petugas puskesmas melaporkan dan memantau kasus gawat darurat
          lintas fasilitas dalam satu tampilan.
        </p>
        <div className="detail-grid tw:grid tw:gap-3.5 tw:mt-5.5">
          <div className="detail-block tw:p-4">
            <h2>Masalah</h2>
            <p>
              Laporan kegawatdaruratan tersebar di pesan singkat dan catatan manual, sehingga waktu
              respons serta ketersediaan rujukan sulit dipantau.
            </p>
          </div>
          <div className="detail-block tw:p-4">
            <h2>Pendekatan</h2>
            <p>
              Riset pengguna dengan tenaga kesehatan, pemetaan alur rujukan, lalu perancangan dasbor web
              dan alur pelaporan tiga langkah.
            </p>
          </div>
          <div className="detail-block tw:p-4">
            <h2>Hasil</h2>
            <p>
              Prototipe interaktif dengan papan status, cap waktu respons, dan ringkasan harian yang
              diuji lewat simulasi skenario rujukan.
            </p>
          </div>
        </div>
        <div className="reader-callout tw:flex tw:gap-2.5 tw:mt-5 tw:text-muted">
          <svg className="icon" aria-hidden="true">
            <use href="#i-info"></use>
          </svg>
          <span>Karya contoh untuk prototipe. Tautan repositori dan dokumentasi belum diaktifkan.</span>
        </div>
        <ProjectLinks />
      </div>
    </>
  )
}
