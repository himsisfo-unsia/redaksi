;(function () {
  document.documentElement.classList.add('js')
  try {
    var t = localStorage.getItem('himsisfo-theme')
    if (
      t === 'dark' ||
      (!t && window.matchMedia('(prefers-color-scheme: dark)').matches)
    ) {
      document.documentElement.dataset.theme = 'dark'
    }
  } catch (e) {}
})()

if (
  !location.hash &&
  matchMedia('(prefers-reduced-motion: no-preference)').matches
) {
  const root = document.documentElement
  root.classList.add('page-enter')
  window.addEventListener(
    'pagereveal',
    (event) => {
      if (event.viewTransition) root.classList.remove('page-enter')
    },
    { once: true },
  )
  window.addEventListener(
    'pagehide',
    () => root.classList.remove('page-enter'),
    { once: true },
  )
}
