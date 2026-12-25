import { WorkCards } from '../karya/Katalog'
import AgendaCards from './AgendaCards'
import { categories } from './categories'
import { getArticles } from '../../lib/articles'
import { getWorks } from '../../lib/works'
import { Container, Badge, Icon } from '@himsisfo/ui'

const articles = getArticles()
const works = getWorks()
const totalPublications = articles.length + works.length

export default function Tulisan({ link, asset }) {
  return (
    <section
      className="section section-alt section-line tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10"
      id="tulisan"
    >
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Publikasi · 02
            </p>
            <h2>
              Jelajahi <span className="mark">Redaksi.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Pilih kategori untuk menyaring tulisan redaksi, agenda kegiatan, dan etalase karya
              mahasiswa. Artikel terbitan diambil langsung dari repositori konten Redaksi.
            </p>
          </div>
        </div>

        <div className="guide-toolbar tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3.5 tw:mb-5.5">
          <div
            className="chip-row"
            data-filter-group="redaksi"
            role="group"
            aria-label="Filter kategori tulisan"
          >
            <button className="chip" type="button" data-filter="all" aria-pressed="true">
              Semua
            </button>
            {categories.map((label) => (
              <button
                key={label}
                className="chip"
                type="button"
                data-filter={label.toLowerCase()}
                aria-pressed="false"
              >
                {label}
              </button>
            ))}
          </div>
          <p className="result-line tw:mb-4" style={{ margin: '0' }}>
            Menampilkan{' '}
            <strong aria-live="polite" data-count-for="redaksi">
              {totalPublications}
            </strong>{' '}
            publikasi
          </p>
        </div>

        <div className="redaksi-grid tw:grid tw:gap-5" data-filter-target="redaksi">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="post-card tw:relative tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
              data-category={article.categoryKey}
              id={'artikel-' + article.slug}
            >
              <div className="post-cover tw:relative tw:overflow-hidden">
                {article.cover ? (
                  <div className="art art-photo tw:relative tw:overflow-hidden" aria-hidden="true">
                    <img
                      className="art-photo-img"
                      src={asset(article.cover)}
                      alt=""
                      width="1280"
                      height="720"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="art-tag tw:absolute">
                      <Badge className="badge-glass">{article.category}</Badge>
                    </span>
                    <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                      {article.status}
                    </span>
                  </div>
                ) : (
                  <div className="art art-ai tw:relative tw:overflow-hidden" aria-hidden="true">
                    <span className="art-tag tw:absolute">
                      <Badge className="badge-glass">{article.category}</Badge>
                    </span>
                    <span className="art-glyph art-glyph-word tw:absolute tw:font-heading tw:font-bold">
                      §
                    </span>
                    <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                      {article.status}
                    </span>
                  </div>
                )}
              </div>
              <div className="post-body tw:flex tw:flex-col tw:p-5.5">
                <div className="post-meta-row tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-2 tw:mb-3">
                  <Badge className="badge-violet">{article.category}</Badge>
                  <span className="post-read tw:font-medium tw:uppercase tw:whitespace-nowrap">
                    {article.dateLabel && (
                      <>
                        <time dateTime={article.date}>{article.dateLabel}</time> ·{' '}
                      </>
                    )}
                    {article.readingMinutes} mnt baca
                  </span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.summary}</p>
                <div className="post-foot tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:pt-4">
                  <span className="post-author tw:inline-flex tw:items-center tw:gap-2 tw:text-muted tw:font-semibold">
                    <span className="avatar avatar-violet tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                      {article.initials}
                    </span>
                    {article.author}
                  </span>
                  <span className="post-more-link tw:inline-flex tw:items-center tw:font-bold tw:whitespace-nowrap">
                    Baca{' '}
                    <svg className="icon icon-arrow" aria-hidden="true">
                      <use href="#i-arrow-right"></use>
                    </svg>
                  </span>
                </div>
              </div>
              <a
                className="post-hit tw:absolute"
                {...link('artikel/' + article.slug)}
                aria-label={'Baca artikel: ' + article.title}
              ></a>
            </article>
          ))}

          <AgendaCards link={link} />
          <WorkCards link={link} asset={asset} editorial />
          <div className="empty-state tw:bg-panel tw:text-center" data-filter-empty="redaksi" hidden>
            <svg className="icon" aria-hidden="true">
              <use href="#i-pen"></use>
            </svg>
            <h3>Belum ada tulisan di kategori ini.</h3>
            <p>Pilih kategori lain, atau kirim tulisanmu ke Redaksi HIMSISFO.</p>
          </div>
        </div>
        <div className="tw:mt-6 tw:flex tw:flex-wrap tw:gap-6">
          <a className="link-arrow" {...link('kirim-tulisan')}>
            Kirim tulisan{' '}
            <Icon name="arrow-right" size={16} className="action-icon" />
          </a>
          <a className="link-arrow" {...link('karya/kirim')}>
            Kirim karya{' '}
            <Icon name="arrow-right" size={16} className="action-icon" />
          </a>
        </div>
      </Container>
    </section>
  )
}
