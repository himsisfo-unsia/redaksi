import ProjectLinks from '../ProjectLinks'
import { Badge } from '@himsisfo/ui'
export const title = 'Absensi QR untuk Kegiatan HIMA'
export default function AbsensiQr() {
  return (
    <>
      <div className="reader-pad">
        <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
          <Badge className="badge-cyan">Proyek Teknologi</Badge>
          <Badge className="badge-neutral">Otomasi internal · 2026</Badge>
        </div>
        <h1 className="reader-title">{title}</h1>
        <div className="detail-meta tw:flex tw:flex-wrap tw:items-center tw:mt-3.5">
          <span className="avatar avatar-violet tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
            MT
          </span>
          <span>
            <strong>Divisi Media &amp; Teknologi</strong> · HIMSISFO
          </span>
        </div>
        <div className="detail-tags tw:flex tw:flex-wrap tw:gap-1.5 tw:mt-3.5">
          <span className="tag tw:inline-flex tw:items-center tw:text-muted">QR</span>
          <span className="tag tw:inline-flex tw:items-center tw:text-muted">Otomasi</span>
          <span className="tag tw:inline-flex tw:items-center tw:text-muted">Internal</span>
        </div>
        <p className="reader-lead tw:mt-3.5 tw:text-muted">
          Sistem absensi ringan berbasis kode QR yang mempercepat presensi kegiatan dan merapikan rekap
          kehadiran otomatis.
        </p>
        <div className="detail-grid tw:grid tw:gap-3.5 tw:mt-5.5">
          <div className="detail-block tw:p-4">
            <h2>Masalah</h2>
            <p>
              Presensi manual memakan waktu panitia dan rawan salah rekap, terutama pada kegiatan dengan
              peserta banyak.
            </p>
          </div>
          <div className="detail-block tw:p-4">
            <h2>Pendekatan</h2>
            <p>
              Pembuatan kode QR unik per sesi, formulir kehadiran ringan, dan dasbor rekap yang bisa
              diekspor ke spreadsheet.
            </p>
          </div>
          <div className="detail-block tw:p-4">
            <h2>Hasil</h2>
            <p>
              Alur presensi lebih cepat dengan rekap otomatis dan data kehadiran yang lebih mudah
              diverifikasi panitia.
            </p>
          </div>
        </div>
        <div className="reader-callout tw:flex tw:gap-2.5 tw:mt-5 tw:text-muted">
          <svg className="icon" aria-hidden="true">
            <use href="#i-info"></use>
          </svg>
          <span>
            Karya contoh untuk prototipe. Implementasi nyata membutuhkan backend dan kebijakan privasi
            data peserta.
          </span>
        </div>
        <ProjectLinks />
      </div>
    </>
  )
}
