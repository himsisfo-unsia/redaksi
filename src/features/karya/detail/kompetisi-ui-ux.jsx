import ProjectLinks from '../ProjectLinks'
import { Badge } from '@himsisfo/ui'
export const title = 'Juara 2 UI/UX Competition Nasional 2026'
export default function KompetisiUiUx() {
  return (
    <>
      <div className="reader-pad">
        <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
          <Badge className="badge-lime">Prestasi</Badge>
          <Badge className="badge-neutral">Kompetisi nasional · 2026</Badge>
        </div>
        <h1 className="reader-title">{title}</h1>
        <div className="detail-meta tw:flex tw:flex-wrap tw:items-center tw:mt-3.5">
          <span className="avatar avatar-lime tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
            TA
          </span>
          <span>
            <strong>Tim Aksara</strong> · Angkatan 2024
          </span>
        </div>
        <div className="detail-tags tw:flex tw:flex-wrap tw:gap-1.5 tw:mt-3.5">
          <span className="tag tw:inline-flex tw:items-center tw:text-muted">Kompetisi</span>
          <span className="tag tw:inline-flex tw:items-center tw:text-muted">Desain layanan</span>
          <span className="tag tw:inline-flex tw:items-center tw:text-muted">Tim</span>
        </div>
        <p className="reader-lead tw:mt-3.5 tw:text-muted">
          Rancangan layanan konseling sebaya untuk mahasiswa PJJ: anonim, terjadwal, dan terhubung dengan
          layanan kampus.
        </p>
        <div className="detail-grid tw:grid tw:gap-3.5 tw:mt-5.5">
          <div className="detail-block tw:p-4">
            <h2>Tantangan</h2>
            <p>
              Mahasiswa PJJ sering enggan mencari bantuan karena jarak, jadwal, dan kekhawatiran stigma.
            </p>
          </div>
          <div className="detail-block tw:p-4">
            <h2>Proses</h2>
            <p>
              Riset kebutuhan, pemetaan pemangku kepentingan, perancangan alur rujukan, dan uji coba
              prototipe dengan mahasiswa.
            </p>
          </div>
          <div className="detail-block tw:p-4">
            <h2>Hasil</h2>
            <p>
              Konsep layanan dengan konselor sebaya terlatih, kanal anonim, dan eskalasi ke layanan
              profesional bila diperlukan.
            </p>
          </div>
        </div>
        <div className="reader-callout tw:flex tw:gap-2.5 tw:mt-5 tw:text-muted">
          <svg className="icon" aria-hidden="true">
            <use href="#i-info"></use>
          </svg>
          <span>Karya contoh untuk prototipe. Nama kompetisi dan capaian bersifat ilustratif.</span>
        </div>
        <ProjectLinks />
      </div>
    </>
  )
}
