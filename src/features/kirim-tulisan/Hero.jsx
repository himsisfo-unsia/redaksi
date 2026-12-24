import { PageHero, Icon } from '@himsisfo/ui'

const guidelines = [
  ['pen', 'Opini & kritik', 'Bahas kuliah, literasi, atau integritas'],
  ['check-circle', 'Rujukan jelas', 'Sertakan data atau sumber terverifikasi'],
  ['send', 'Kirim via email', 'Siapkan draf lalu kirim dari aplikasimu'],
]

export default function Hero({ link }) {
  return (
    <PageHero
      as="header"
      topic="kirim"
      back={
        <a {...link('redaksi')} className="back-link">
          <Icon name="arrow-left" size={16} className="action-icon" />{' '}
          Kembali ke Redaksi
        </a>
      }
      eyebrow="Kontribusi Terbuka · Redaksi"
      title={
        <>
          Kirim tulisan
          <br />
          <span>ke Redaksi.</span>
        </>
      }
      summary="Bagikan opini, kritik konstruktif, atau pengalaman kuliahmu. Isi formulir ini untuk menyiapkan draf, lalu kirimkan melalui aplikasi email."
      strip={
        <div className="portal-dock-grid" style={{ '--dock-cols': 3 }} aria-label="Ketentuan kirim">
          {guidelines.map(([icon, title, detail]) => (
            <div key={title} className="portal-dock-item">
              <svg className="icon" aria-hidden="true">
                <use href={'#i-' + icon} />
              </svg>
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
