import { Container, Badge, Icon } from '@himsisfo/ui'
import MainLayout from './MainLayout'
import RelatedArticles from '../features/redaksi/RelatedArticles'
const labels = { karya: 'Karya Mahasiswa' }
export default function Reader({ site, section, page, related = [] }) {
  const { title, default: Content } = page
  if (section === 'artikel')
    return (
      <MainLayout
        site={site}
        title={title}
        description={'Artikel contoh Redaksi HIMSISFO UNSIA. ' + title}
      >
        <main id="konten" className="reading-page">
          <Container as="nav" className="reading-nav" aria-label="Navigasi artikel">
            <a {...site.link('redaksi')}>
              <Icon name="arrow-left" size={16} className="action-icon" />{' '}
              Kembali ke Redaksi
            </a>
            <Badge className="badge-neutral">Artikel contoh</Badge>
          </Container>
          <Content {...site} />
          <RelatedArticles articles={related} link={site.link} />
        </main>
      </MainLayout>
    )
  const label = labels[section]
  if (!label || !title) throw new Error('Halaman detail tidak lengkap')
  return (
    <MainLayout
      site={site}
      title={title}
      description={title + ' · ' + label + ' HIMSISFO UNSIA'}
    >
      <main id="konten" className="reader-page tw:wrap-anywhere">
        <Container className="reader-wrap">
          <nav className="reader-nav tw:py-6" aria-label="Navigasi halaman">
            <a {...site.link(section)}>
              <Icon name="arrow-left" size={16} className="action-icon" />{' '}
              Kembali ke {label}
            </a>
          </nav>
          <Content {...site} />
        </Container>
      </main>
    </MainLayout>
  )
}
