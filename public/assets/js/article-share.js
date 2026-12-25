;(function () {
  const panel = document.querySelector('[data-article-share]')
  if (!panel) return

  const shareData = { title: panel.dataset.title, url: panel.dataset.url }
  const copy = panel.querySelector('[data-share-copy]')
  const nativeShare = panel.querySelector('[data-share-native]')
  const status = panel.querySelector('[data-share-status]')

  if (copy) {
    const label = copy.querySelector('span')
    let timer
    copy.hidden = false
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(shareData.url)
        clearTimeout(timer)
        label.textContent = 'Tersalin'
        copy.dataset.copied = 'true'
        status.textContent = 'Tautan artikel disalin.'
        timer = setTimeout(() => {
          label.textContent = 'Salin tautan'
          delete copy.dataset.copied
        }, 2000)
      } catch {
        window.prompt('Salin tautan artikel:', shareData.url)
      }
    })
  }

  if (nativeShare && typeof navigator.share === 'function') {
    nativeShare.hidden = false
    nativeShare.addEventListener('click', async () => {
      try {
        await navigator.share(shareData)
      } catch (error) {
        if (error.name !== 'AbortError') status.textContent = 'Gagal membuka menu berbagi.'
      }
    })
  }
})()
