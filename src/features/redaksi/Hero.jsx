import { PageHero, LinkButton, Icon } from '@himsisfo/ui'

const pillars = [
  ['Independen', 'Dikelola oleh tim redaksi mahasiswa', 'var(--sky)'],
  ['Konstruktif', 'Kritik disertai konteks & solusi nyata', 'var(--orchid)'],
  ['Terverifikasi', 'Penulis, data, dan rujukan jelas', 'var(--aqua)'],
]

export default function Hero({ link }) {
  return (
    <PageHero
      topic="redaksi"
      eyebrow="Redaksi Independen · Edisi 01"
      title={
        <>
          Suara mahasiswa
          <br />
          <span>yang mencoba jujur</span>
        </>
      }
      summary="Ruang literasi, liputan kegiatan, apresiasi prestasi, dan etalase karya orisinal mahasiswa Sistem Informasi UNSIA dalam ikhtiar menjaga integritas akademik."
      actions={
        <>
          <LinkButton href="#tulisan">Jelajahi publikasi</LinkButton>
          <a {...link('kirim-tulisan')}>
            Kirim tulisan{' '}
            <Icon name="arrow-right" size={16} className="action-icon" />
          </a>
        </>
      }
      strip={
        <div className="portal-dock-grid" style={{ '--dock-cols': 3 }} aria-label="Prinsip redaksi">
          {pillars.map(([title, detail, color]) => (
            <div key={title} className="portal-dock-item">
              <span className="dot tw:flex-none" style={{ background: color }} />
              <div className="dock-meta">
                <strong>{title}</strong>
                <span>{detail}</span>
              </div>
            </div>
          ))}
        </div>
      }
    />
  )
}
