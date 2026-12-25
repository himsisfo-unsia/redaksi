import { Badge, LinkButton, Icon } from '@himsisfo/ui'

function InlineText({ text }) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, index) => {
    const bold = part.match(/^\*\*(.+)\*\*$/)
    if (bold) return <strong key={index}>{bold[1]}</strong>
    const italic = part.match(/^\*(.+)\*$/)
    if (italic) return <em key={index}>{italic[1]}</em>
    return part
  })
}

export default function MarkdownArticle({ article, link, asset }) {
  const calloutText =
    article.callout ??
    'Tulisan ini bersumber dari dokumen resmi Prinsip dan Pedoman Sikap HIMSISFO UNSIA periode 2026/2027 dan terbuka terhadap masukan mahasiswa melalui kanal aspirasi.'
  const ctaLabel = article.ctaLabel ?? 'Baca naskah lengkap Pedoman Sikap'
  const ctaRoute = article.ctaRoute ?? 'pedoman'

  return (
    <article className="article-read">
      {article.cover ? (
        <div className="art art-photo article-cover tw:relative tw:overflow-hidden">
          <img
            className="art-photo-img"
            src={asset(article.cover)}
            alt={'Ilustrasi sampul ' + article.title}
            width="1280"
            height="720"
            fetchPriority="high"
          />
          <span className="art-tag tw:absolute">
            <Badge className="badge-glass">{article.category}</Badge>
          </span>
          <span className="art-label tw:absolute tw:font-medium tw:uppercase">
            {article.category} · Redaksi HIMSISFO
          </span>
        </div>
      ) : (
        <div className="art art-ai article-cover tw:relative tw:overflow-hidden" aria-hidden="true">
          <span className="art-tag tw:absolute">
            <Badge className="badge-glass">{article.category}</Badge>
          </span>
          <span className="art-glyph art-glyph-word tw:absolute tw:font-heading tw:font-bold">§</span>
          <span className="art-label tw:absolute tw:font-medium tw:uppercase">
            {article.category} · Redaksi HIMSISFO
          </span>
        </div>
      )}

      <div className="article-content">
        <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
          <Badge className="badge-violet">{article.category}</Badge>
          <Badge className="badge-lime">{article.status}</Badge>
          <Badge className="badge-neutral">{article.readingMinutes} mnt baca</Badge>
        </div>
        <h1 className="article-title">{article.title}</h1>
        <div className="article-byline tw:flex tw:flex-wrap tw:items-center tw:mt-5 tw:pb-5.5">
          <span className="avatar avatar-violet tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
            {article.initials}
          </span>
          <span>
            <strong>{article.author}</strong> · {article.role}
          </span>
          {article.dateLabel && <span>{article.dateLabel}</span>}
        </div>

        <div className="article-body tw:mt-6 tw:text-muted">
          {article.blocks.map((block, index) => {
            if (block.type === 'h2') {
              return (
                <h2 key={index}>
                  <InlineText text={block.text} />
                </h2>
              )
            }
            if (block.type === 'blockquote') {
              return (
                <blockquote key={index}>
                  <InlineText text={block.text} />
                </blockquote>
              )
            }
            if (block.type === 'ol') {
              return (
                <ol key={index}>
                  {block.items.map((item, i) => (
                    <li key={i}>
                      <InlineText text={item} />
                    </li>
                  ))}
                </ol>
              )
            }
            if (block.type === 'ul') {
              return (
                <ul key={index}>
                  {block.items.map((item, i) => (
                    <li key={i}>
                      <InlineText text={item} />
                    </li>
                  ))}
                </ul>
              )
            }
            return (
              <p key={index}>
                <InlineText text={block.text} />
              </p>
            )
          })}
        </div>

        {article.gallery?.length > 0 && (
          <div
            className={'article-gallery' + (article.gallery.length === 1 ? ' is-single' : '')}
            aria-label="Galeri potret apresiasi"
          >
            {article.gallery.map((item) => (
              <figure key={item.src} className="article-figure">
                <img
                  src={asset(item.src)}
                  alt={item.caption}
                  loading="lazy"
                  decoding="async"
                />
                {item.caption && <figcaption>{item.caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}

        <div className="reader-callout tw:flex tw:gap-2.5 tw:mt-5 tw:text-muted">
          <svg className="icon" aria-hidden="true">
            <use href="#i-info"></use>
          </svg>
          <span>{calloutText}</span>
        </div>

        <div className="reader-actions tw:flex tw:flex-wrap tw:gap-2.5 tw:mt-6.5">
          {article.ctaUrl ? (
            <LinkButton
              variant="navy"
              size="sm"
              href={article.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {ctaLabel}{' '}
              <Icon name="arrow-up-right" size={16} className="action-icon" />
            </LinkButton>
          ) : (
            <LinkButton variant="navy" size="sm" {...link(ctaRoute)}>
              {ctaLabel}{' '}
              <Icon name="arrow-right" size={16} className="action-icon" />
            </LinkButton>
          )}
          <LinkButton variant="outline" size="sm" {...link('aspirasi')}>
            Sampaikan masukan
          </LinkButton>
          <LinkButton variant="outline" size="sm" {...link('redaksi')}>
            Semua tulisan
          </LinkButton>
        </div>
      </div>
    </article>
  )
}
