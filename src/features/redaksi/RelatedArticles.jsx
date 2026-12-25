import { Container, Icon } from '@himsisfo/ui'

export default function RelatedArticles({ articles, link }) {
  if (!articles.length) return null

  return (
    <section className="related-articles" aria-labelledby="baca-juga">
      <Container>
        <div className="related-head tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-x-6">
          <h2 id="baca-juga">Baca juga</h2>
          <a {...link('redaksi', '#tulisan')}>
            Semua tulisan <Icon name="arrow-right" size={17} />
          </a>
        </div>
        <ul className="related-grid tw:grid tw:gap-4">
          {articles.map(({ slug, title, date, dateLabel, minutes }) => (
            <li key={slug}>
              <a className="related-card tw:flex tw:h-full tw:flex-col tw:bg-panel" {...link('artikel/' + slug)}>
                <h3>{title}</h3>
                <span className="related-meta tw:mt-auto tw:flex tw:items-center tw:justify-between tw:gap-3">
                  <span className="tw:flex tw:flex-wrap tw:items-center tw:gap-x-2 tw:gap-y-1">
                    {dateLabel && <time dateTime={date}>{dateLabel}</time>}
                    {dateLabel && minutes && <span aria-hidden="true">·</span>}
                    {minutes && (
                      <span className="tw:inline-flex tw:items-center tw:gap-1.5">
                        <Icon name="clock" size={15} />
                        {minutes} mnt baca
                      </span>
                    )}
                  </span>
                  <Icon name="arrow-right" size={19} className="related-arrow tw:ml-auto tw:shrink-0" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
