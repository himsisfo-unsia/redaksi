import { PageHero, LinkButton, Icon } from '@himsisfo/ui'

const picks = [
  ['karya/sigap', 'SIGAP — Dasbor gawat darurat', 'zap'],
  ['karya/jejak-karbon-kampus', 'Jejak Karbon Kampus', 'layers'],
  ['karya/kompetisi-ui-ux', 'Juara 2 UI/UX Nasional 2026', 'award'],
]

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
      summary="Jelajahi penelitian, proyek perangkat lunak, dan capaian otentik mahasiswa Sistem Informasi UNSIA yang dibangun lewat proses belajar jujur."
      actions={
        <>
          <LinkButton href="#katalog">Jelajahi karya</LinkButton>
          <a {...link('karya/kirim')} data-legacy="kirim-karya">
            Kirim karyamu{' '}
            <Icon name="arrow-right" size={16} className="action-icon" />
          </a>
        </>
      }
      stripAs="nav"
      stripAriaLabel="Karya pilihan"
      strip={
        <div className="portal-dock-grid" style={{ '--dock-cols': 3 }}>
          {picks.map(([route, label, icon]) => (
            <a key={route} className="portal-dock-item" {...link(route)}>
              <svg className="icon" aria-hidden="true">
                <use href={'#i-' + icon} />
              </svg>
              <span className="dock-text">{label}</span>
              <svg className="icon dock-trail" aria-hidden="true">
                <use href="#i-arrow-up-right" />
              </svg>
            </a>
          ))}
        </div>
      }
    />
  )
}
