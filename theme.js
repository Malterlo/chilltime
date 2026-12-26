// Light or dark. Runs in the head before anything is drawn, so the wrong one never flashes.
// The choice is 'light', 'dark' or 'system', and is kept on this device.
{
  const dark = matchMedia('(prefers-color-scheme: dark)')
  // The solid colors, --c-* in tokens.css. White and black are both readable on them, because some
  // phones keep white symbols in the status bar even when it is light.
  const TOPS = { green: '#038669', blue: '#3676ce', purple: '#8264c9', pink: '#c14c83', red: '#cb4b43', orange: '#bc5a18', yellow: '#977007', gray: '#697978' }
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
    // Dark: the page's own color, --bg. Light: the color of the open group, or teal like the app.
    const root = document.documentElement, top = root.dataset.theme === 'dark' ? '#24231c' : TOPS[root.dataset.group] ?? TOPS.green
    bar.content = top
    root.style.setProperty('--top', top) // wide screens draw it themselves, see styles.css
    for (const b of document.querySelectorAll('#theme button')) b.setAttribute('aria-pressed', b.value === choice)
  }
  apply()
  dark.addEventListener('change', apply)
  addEventListener('group-color', apply) // another group was opened, see groups.js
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
