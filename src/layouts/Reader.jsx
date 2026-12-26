import { Container, Badge, Icon } from '@himsisfo/ui'
import MainLayout from './MainLayout'
import RelatedArticles from '../features/redaksi/RelatedArticles'
import ArticleShare from '../features/redaksi/ArticleShare'
import MarkdownArticle from '../features/redaksi/MarkdownArticle'
import MarkdownWork from '../features/karya/MarkdownWork'

const labels = { karya: 'Karya Mahasiswa' }

export default function Reader({ site, section, page, article, work, related = [], share }) {
  if (section === 'artikel') {
    const title = article ? article.title : page.title
    const summary = article ? article.summary : page.summary
    const status = article ? article.status : page.status
    const Content = page?.default
    return (
      <MainLayout
        site={site}
        title={title}
        description={summary ?? 'Artikel Redaksi HIMSISFO UNSIA. ' + title}
        scripts={share ? ['article-share'] : []}
        share={share}
      >
        <main id="konten" className="reading-page">
          <Container as="nav" className="reading-nav" aria-label="Navigasi artikel">
            <a {...site.link('redaksi')}>
              <Icon name="arrow-left" size={16} className="action-icon" />{' '}
              Kembali ke Redaksi
            </a>
            <Badge className={status ? 'badge-lime' : 'badge-neutral'}>
              {status ?? 'Artikel contoh'}
            </Badge>
          </Container>
          {article ? (
            <MarkdownArticle article={article} link={site.link} asset={site.asset} />
          ) : (
            <Content {...site} />
          )}
          {share && <ArticleShare share={share} />}
          <RelatedArticles articles={related} link={site.link} />
        </main>
      </MainLayout>
    )
  }

  if (section === 'karya' && work) {
    return (
      <MainLayout
        site={site}
        title={work.title}
        description={work.summary || work.title + ' · Karya Mahasiswa HIMSISFO UNSIA'}
        scripts={share ? ['article-share'] : []}
        share={share}
      >
        <main id="konten" className="reading-page">
          <Container as="nav" className="reading-nav" aria-label="Navigasi karya">
            <a {...site.link('karya')}>
              <Icon name="arrow-left" size={16} className="action-icon" />{' '}
              Kembali ke Karya Mahasiswa
            </a>
            <Badge className="badge-lime">{work.status}</Badge>
          </Container>
          <MarkdownWork work={work} link={site.link} asset={site.asset} />
          {share && <ArticleShare share={share} />}
        </main>
      </MainLayout>
    )
  }

  const { title, default: Content } = page
  const label = labels[section]
  if (!label || !title) throw new Error('Halaman detail tidak lengkap')
  const extraScripts = section === 'karya' && title === 'Kirim karyamu' ? ['editorial'] : []
  return (
    <MainLayout
      site={site}
      title={title}
      description={title + ' · ' + label + ' HIMSISFO UNSIA'}
      scripts={extraScripts}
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
