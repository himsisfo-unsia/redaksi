;(function () {
  const panel = document.querySelector('[data-article-share]')
  if (!panel) return

  const shareData = { title: panel.dataset.title, url: panel.dataset.url }
  const copy = panel.querySelector('[data-share-copy]')
  const nativeShare = panel.querySelector('[data-share-native]')
  const download = panel.querySelector('[data-share-image]')
  const fallback = panel.querySelector('[data-share-fallback]')
  const status = panel.querySelector('[data-share-status]')

  panel.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !panel.open) return
    panel.open = false
    panel.querySelector('summary').focus()
  })

  copy.hidden = false
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(shareData.url)
      status.textContent = 'Tautan disalin.'
      fallback.hidden = true
    } catch {
      status.textContent = 'Pilih dan salin tautan di bawah.'
      fallback.hidden = false
      fallback.querySelector('input').select()
    }
  })

  if (typeof navigator.share !== 'function') return
  nativeShare.hidden = false
  nativeShare.addEventListener('click', async () => {
    try {
      await navigator.share(shareData)
    } catch (error) {
      if (error.name !== 'AbortError') status.textContent = 'Coba WhatsApp, Facebook, atau salin tautan.'
    }
  })

  const imageName = download.href.split('/').pop()
  const imageFormat = 'image/jpeg'
  if (typeof navigator.canShare !== 'function' || navigator.connection?.saveData) return
  if (!navigator.canShare({ files: [new File([], imageName, { type: imageFormat })] })) return

  fetch(download.href)
    .then((response) => {
      if (!response.ok) throw new Error('Gambar belum tersedia')
      return response.blob()
    })
    .then((blob) => {
      const files = [new File([blob], imageName, { type: imageFormat })]
      const imageShare = { files, title: shareData.title, text: shareData.url }
      if (!navigator.canShare(imageShare)) return

      const label = download.querySelector('span')
      label.textContent = 'Bagikan gambar'
      const shareImage = async (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        try {
          await navigator.share(imageShare)
        } catch (error) {
          if (error.name === 'AbortError') return
          label.textContent = 'Unduh gambar'
          status.textContent = 'Perangkat ini tidak bisa membagikan gambar langsung. Kamu bisa mengunduhnya.'
          download.removeEventListener('click', shareImage)
        }
      }
      download.addEventListener('click', shareImage)
    })
    .catch(() => {})
})()
