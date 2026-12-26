// Light or dark. Runs in the head before anything is drawn, so the wrong one never flashes.
// The choice is 'light', 'dark' or 'system', and is kept on this device.
{
  const dark = matchMedia('(prefers-color-scheme: dark)')
  const phone = matchMedia('(pointer: coarse)')
  const get = () => {
    const saved = localStorage.getItem('theme')
    return saved === 'light' || saved === 'dark' ? saved : 'system'
  }
  const apply = () => {
    const choice = get()
    document.documentElement.dataset.theme = choice === 'system' ? (dark.matches ? 'dark' : 'light') : choice
    // The bar around an installed app, or the top of the browser on phones.
    let bar = document.querySelector('meta[name="theme-color"]')
    if (!bar) document.head.append(bar = Object.assign(document.createElement('meta'), { name: 'theme-color' }))
    // Dark: the page's own color, --bg. Light: on phones a teal on which white and black are both
    // readable, because some phones keep white symbols in the status bar even when it is light.
    bar.content = document.documentElement.dataset.theme === 'dark' ? '#24231c' : phone.matches ? '#1f816b' : '#faf4e8'
    for (const b of document.querySelectorAll('#theme button')) b.setAttribute('aria-pressed', b.value === choice)
  }
  apply()
  dark.addEventListener('change', apply)
  addEventListener('storage', apply) // changed in another tab
  addEventListener('pageshow', apply) // back from the privacy page
  document.addEventListener('DOMContentLoaded', () => {
    apply()
    document.getElementById('theme')?.addEventListener('click', (e) => {
      const button = e.target.closest('button')
      if (!button) return
      localStorage.setItem('theme', button.value)
      apply()
    })
  })
}
