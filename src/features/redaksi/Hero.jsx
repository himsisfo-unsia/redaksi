import { PageHero, LinkButton, Icon } from '@himsisfo/ui'

const pillars = [
  ['Independen', 'Dikelola mahasiswa, bebas kendali prodi', 'var(--sky)'],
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
          Suara kritis dari
          <br />
          <span>ruang kuliah.</span>
        </>
      }
      summary="Baca opini dan kabar mahasiswa SI, ikuti agenda, atau jelajahi karya temanmu."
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
