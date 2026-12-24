import ProjectLinks from '../ProjectLinks'
import { Badge } from '@himsisfo/ui'
export const title = 'Ruang Isyarat — Aplikasi Belajar Bahasa Isyarat'
export default function RuangIsyarat() {
  return (
    <>
      <div className="reader-pad">
        <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
          <Badge className="badge-violet">Portofolio</Badge>
          <Badge className="badge-neutral">UI/UX · 2026</Badge>
        </div>
        <h1 className="reader-title">{title}</h1>
        <div className="detail-meta tw:flex tw:flex-wrap tw:items-center tw:mt-3.5">
          <span className="avatar avatar-lime tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
            SP
          </span>
          <span>
            <strong>Salsabila Putri</strong> · Angkatan 2024
          </span>
        </div>
        <div className="detail-tags tw:flex tw:flex-wrap tw:gap-1.5 tw:mt-3.5">
          <span className="tag tw:inline-flex tw:items-center tw:text-muted">UI/UX</span>
          <span className="tag tw:inline-flex tw:items-center tw:text-muted">Aksesibilitas</span>
          <span className="tag tw:inline-flex tw:items-center tw:text-muted">Prototipe</span>
        </div>
        <p className="reader-lead tw:mt-3.5 tw:text-muted">
          Rancangan pengalaman belajar BISINDO berbasis mikro-interaksi harian, dari riset pengguna
          hingga prototipe interaktif.
        </p>
        <div className="detail-grid tw:grid tw:gap-3.5 tw:mt-5.5">
          <div className="detail-block tw:p-4">
            <h2>Tantangan</h2>
            <p>
              Materi bahasa isyarat sulit dipelajari mandiri karena minim umpan balik dan terasa kaku
              bagi pemula.
            </p>
          </div>
          <div className="detail-block tw:p-4">
            <h2>Proses</h2>
            <p>
              Wawancara pengguna, pemetaan perjalanan belajar, perancangan latihan 5 menit, dan pengujian
              kegunaan prototipe.
            </p>
          </div>
          <div className="detail-block tw:p-4">
            <h2>Hasil</h2>
            <p>
              Prototipe aplikasi dengan latihan gestur berulang, umpan balik visual, dan pengingat harian
              yang ramah pemula.
            </p>
          </div>
        </div>
        <div className="reader-callout tw:flex tw:gap-2.5 tw:mt-5 tw:text-muted">
          <svg className="icon" aria-hidden="true">
            <use href="#i-info"></use>
          </svg>
          <span>Karya contoh untuk prototipe. Tautan prototipe interaktif belum diaktifkan.</span>
        </div>
        <ProjectLinks />
      </div>
    </>
  )
}
