import { Container, Badge } from '@himsisfo/ui'
import { getFeaturedArticle } from '../../lib/articles'

const featured = getFeaturedArticle()

export default function Sorotan({ link, asset }) {
  if (!featured) return null

  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10">
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Sorotan · 01
            </p>
            <h2>
              Satu tulisan, <span className="mark">satu sudut pandang jernih.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Setiap edisi kami mengangkat tulisan utama yang menyuarakan semangat reformasi,
              integritas akademik, dan kemandirian mahasiswa Sistem Informasi.
            </p>
          </div>
        </div>

        <article
          className="featured-post tw:relative tw:grid tw:bg-panel tw:overflow-hidden"
          id="artikel-sorotan"
        >
          <div className="post-cover tw:relative tw:overflow-hidden">
            {featured.cover ? (
              <div className="art art-photo tw:relative tw:overflow-hidden" aria-hidden="true">
                <img
                  className="art-photo-img"
                  src={asset(featured.cover)}
                  alt=""
                  width="1280"
                  height="720"
                  decoding="async"
                />
                <span className="art-tag tw:absolute">
                  <Badge className="badge-glass">{featured.category}</Badge>
                </span>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                  Redaksi · {featured.status}
                </span>
              </div>
            ) : (
              <div className="art art-ai tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="art-tag tw:absolute">
                  <Badge className="badge-glass">{featured.category}</Badge>
                </span>
                <span className="art-glyph art-glyph-word tw:absolute tw:font-heading tw:font-bold">§</span>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                  Redaksi · {featured.status}
                </span>
              </div>
            )}
          </div>
          <div className="featured-body tw:flex tw:flex-col tw:items-start tw:justify-center">
            <Badge className="badge-lime">Sorotan edisi</Badge>
            <h3>{featured.title}</h3>
            <p>{featured.summary}</p>
            <span className="post-more tw:inline-flex tw:items-center tw:gap-2 tw:mt-5.5 tw:font-bold">
              Baca artikel{' '}
              <svg className="icon icon-arrow" aria-hidden="true">
                <use href="#i-arrow-right"></use>
              </svg>
            </span>
            <div className="post-byline tw:flex tw:flex-wrap tw:items-center tw:mt-5">
              <span className="avatar avatar-violet tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                {featured.initials}
              </span>
              <span>
                <strong>{featured.author}</strong>
                {featured.dateLabel && (
                  <>
                    {' · '}
                    <time dateTime={featured.date}>{featured.dateLabel}</time>
                  </>
                )}
                {' · '}
                {featured.readingMinutes} mnt baca
              </span>
            </div>
          </div>
          <a
            className="post-hit tw:absolute"
            {...link('artikel/' + featured.slug)}
            aria-label={'Baca artikel: ' + featured.title}
          ></a>
        </article>
      </Container>
    </section>
  )
}
