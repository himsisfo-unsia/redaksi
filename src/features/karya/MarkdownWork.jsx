import { Badge, LinkButton, Icon } from '@himsisfo/ui'

function InlineText({ text }) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g).map((part, index) => {
    const bold = part.match(/^\*\*(.+)\*\*$/)
    if (bold) return <strong key={index}>{bold[1]}</strong>
    const italic = part.match(/^\*(.+)\*$/)
    if (italic) return <em key={index}>{italic[1]}</em>
    const code = part.match(/^`(.+)`$/)
    if (code) return <code key={index}>{code[1]}</code>
    return part
  })
}

export default function MarkdownWork({ work, link, asset }) {
  const authorParts = [work.team, work.nim ? 'NIM ' + work.nim : null].filter(Boolean)

  return (
    <article className="article-read work-read">
      {work.cover && (
        <div className="art art-photo article-cover tw:relative tw:overflow-hidden">
          <img
            className="art-photo-img"
            src={asset(work.cover)}
            alt={'Pratinjau antarmuka ' + work.title}
            width="1280"
            height="720"
            fetchPriority="high"
          />
          <span className="art-tag tw:absolute">
            <Badge className="badge-glass">{work.category}</Badge>
          </span>
          <span className="art-label tw:absolute tw:font-medium tw:uppercase">
            {work.status} · {work.event}
          </span>
        </div>
      )}

      <div className="article-content">
        <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
          <Badge className="badge-ice">{work.category}</Badge>
          <Badge className="badge-lime">{work.status}</Badge>
          <Badge className="badge-neutral">{work.event}</Badge>
        </div>

        <h1 className="article-title">{work.title}</h1>

        <div className="article-byline tw:flex tw:flex-wrap tw:items-center tw:mt-5 tw:pb-5.5">
          <span className="avatar avatar-lime tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
            {work.initials}
          </span>
          <span>
            <strong>{work.author}</strong>
            {authorParts.length > 0 && ' · ' + authorParts.join(' · ')}
          </span>
          {work.dateLabel && <span>{work.dateLabel}</span>}
        </div>

        {(work.demoUrl || work.repoUrl || work.videoUrl) && (
          <div className="work-live-actions tw:flex tw:flex-wrap tw:gap-2.5 tw:mt-5">
            {work.demoUrl && (
              <LinkButton
                variant="navy"
                size="sm"
                href={work.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buka Demo Langsung{' '}
                <Icon name="arrow-up-right" size={16} className="action-icon" />
              </LinkButton>
            )}
            {work.repoUrl && (
              <LinkButton
                variant="outline"
                size="sm"
                href={work.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Lihat Repositori{' '}
                <Icon name="arrow-up-right" size={16} className="action-icon" />
              </LinkButton>
            )}
            {work.videoUrl && (
              <LinkButton
                variant="outline"
                size="sm"
                href={work.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Tonton Video Demo{' '}
                <Icon name="arrow-up-right" size={16} className="action-icon" />
              </LinkButton>
            )}
          </div>
        )}

        {work.stack?.length > 0 && (
          <div className="work-stack-list tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mt-4.5" aria-label="Teknologi yang digunakan">
            <span className="work-stack-label">Teknologi:</span>
            {work.stack.map((tech) => (
              <Badge key={tech} className="badge-neutral">
                {tech}
              </Badge>
            ))}
          </div>
        )}

        <div className="article-body tw:mt-6 tw:text-muted">
          {work.blocks.map((block, index) => {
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

        {work.gallery?.length > 0 && (
          <div className="article-gallery work-gallery" aria-label="Tangkapan layar antarmuka karya">
            {work.gallery.map((item) => (
              <figure key={item.src} className="article-figure">
                <img
                  src={asset(item.src)}
                  alt={item.caption}
                  width="1200"
                  height="675"
                  loading="lazy"
                  decoding="async"
                />
                {item.caption && <figcaption>{item.caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}

        {work.callout && (
          <div className="reader-callout tw:flex tw:gap-2.5 tw:mt-5 tw:text-muted">
            <svg className="icon" aria-hidden="true">
              <use href="#i-info"></use>
            </svg>
            <span>{work.callout}</span>
          </div>
        )}

        <div className="reader-actions tw:flex tw:flex-wrap tw:gap-2.5 tw:mt-6.5">
          <LinkButton variant="navy" size="sm" {...link('karya/kirim')}>
            Kirim karyamu{' '}
            <Icon name="arrow-right" size={16} className="action-icon" />
          </LinkButton>
          <LinkButton variant="outline" size="sm" {...link('karya')}>
            Semua karya &amp; prestasi
          </LinkButton>
          <LinkButton variant="outline" size="sm" {...link('redaksi')}>
            Kembali ke Redaksi
          </LinkButton>
        </div>
      </div>
    </article>
  )
}
