import { PageHero, LinkButton } from '@himsisfo/ui'

export default function Hero({ link }) {
  return (
    <PageHero
      topic="karya"
      eyebrow="Etalase Karya · Bukti Orisinalitas"
      title={
        <>
          Karya orisinal
          <br />
          <span>dari kelas ke nyata.</span>
        </>
      }
      summary="Ruang pamer penelitian, proyek perangkat lunak, dan capaian otentik mahasiswa Sistem Informasi UNSIA yang dibangun lewat proses belajar jujur."
      actions={
        <>
          <LinkButton href="#katalog">Lihat katalog</LinkButton>
          <a {...link('karya/kirim')} data-legacy="kirim-karya">
            Kirim karyamu →
          </a>
        </>
      }
      strip={
        <div className="portal-dock-grid" style={{ '--dock-cols': 3 }} aria-label="Ketentuan etalase karya">
          <div className="portal-dock-item">
            <svg className="icon" aria-hidden="true">
              <use href="#i-code" />
            </svg>
            <div className="dock-meta">
              <strong>Proyek &amp; riset</strong>
              <span>Aplikasi, data, UI/UX, atau makalah</span>
            </div>
          </div>
          <div className="portal-dock-item">
            <svg className="icon" aria-hidden="true">
              <use href="#i-shield" />
            </svg>
            <div className="dock-meta">
              <strong>Proses jujur</strong>
              <span>Karya orisinal dengan rujukan jelas</span>
            </div>
          </div>
          <a className="portal-dock-item" {...link('karya/kirim')}>
            <svg className="icon" aria-hidden="true">
              <use href="#i-send" />
            </svg>
            <div className="dock-meta">
              <strong>Kirim karyamu</strong>
              <span>Ajukan karya untuk dikurasi</span>
            </div>
            <svg className="icon dock-trail" aria-hidden="true">
              <use href="#i-arrow-up-right" />
            </svg>
          </a>
        </div>
      }
    />
  )
}
