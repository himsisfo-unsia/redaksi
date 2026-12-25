import { Icon } from '@himsisfo/ui'

export default function ArticleShare({ share }) {
  const message = share.title + '\n' + share.url
  const whatsapp = 'https://wa.me/?text=' + encodeURIComponent(message)

  return (
    <section
      className="article-share"
      aria-labelledby="judul-bagikan"
      data-article-share
      data-title={share.title}
      data-url={share.url}
    >
      <span id="judul-bagikan" className="share-label">
        Bagikan artikel
      </span>
      <div className="share-actions">
        <a
          className="share-link share-whatsapp"
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="whatsapp" size={17} /> WhatsApp
        </a>
        <button className="share-link" type="button" data-share-copy hidden>
          <Icon name="copy" size={16} /> <span>Salin tautan</span>
        </button>
        <button className="share-link" type="button" data-share-native hidden>
          <Icon name="send" size={16} /> Lainnya
        </button>
      </div>
      <span className="sr-only" role="status" data-share-status></span>
    </section>
  )
}
