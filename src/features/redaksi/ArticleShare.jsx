import { Icon } from '@himsisfo/ui'

export default function ArticleShare({ share, asset }) {
  const message = share.title + '\n' + share.url
  const whatsapp = 'https://wa.me/?text=' + encodeURIComponent(message)
  const facebook = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(share.url)

  return (
    <section className="article-share" aria-labelledby="judul-bagikan">
      <details
        className="share-disclosure"
        data-article-share
        data-title={share.title}
        data-url={share.url}
      >
        <summary id="judul-bagikan" className="share-link share-toggle">
          <Icon name="send" size={17} />
          Bagikan artikel
          <Icon name="chevron-down" className="share-chevron" size={15} />
        </summary>
        <div className="share-options">
          <div className="share-actions">
            <a className="share-link share-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> WhatsApp
            </a>
            <a className="share-link" href={facebook} target="_blank" rel="noopener noreferrer">
              <Icon name="external" size={16} /> Facebook
            </a>
            <button className="share-link" type="button" data-share-native hidden>
              <Icon name="send" size={16} /> Bagikan ke aplikasi
            </button>
            <button className="share-link" type="button" data-share-copy hidden>
              <Icon name="copy" size={16} /> Salin tautan
            </button>
            <a className="share-link" href={asset(share.imagePath)} download data-share-image>
              <Icon name="download" size={17} /> <span>Unduh gambar</span>
            </a>
          </div>
          <p className="share-status" role="status" data-share-status></p>
          <label className="share-copy-fallback" data-share-fallback hidden>
            Salin tautan
            <input type="url" readOnly value={share.url} />
          </label>
        </div>
      </details>
    </section>
  )
}
