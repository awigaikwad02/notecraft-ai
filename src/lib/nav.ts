/**
 * Clean-URL navigation (History API) that works at a domain root or under a sub-path.
 * BASE comes from Vite's `base` (set with the BASE_PATH env var at build time).
 */
export const BASE = import.meta.env.BASE_URL

/** Build an in-app URL: to('method') -> `${BASE}method` */
export const to = (path = '') => BASE + path.replace(/^[#/]+/, '')

/** The route part of the current URL, e.g. "study/biology?tab=quiz" */
export const currentRoute = () => {
  const p = window.location.pathname
  const rel = p.startsWith(BASE) ? p.slice(BASE.length) : p.replace(/^\//, '')
  return rel.replace(/\/+$/, '') + window.location.search
}

export function navigate(url: string, replace = false) {
  if (replace) window.history.replaceState(null, '', url)
  else window.history.pushState(null, '', url)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

// Old "#/page" links keep working: rewrite them to clean paths (on load and on in-page hash changes).
const upgradeHashUrl = () => {
  if (window.location.hash.startsWith('#/')) navigate(to(window.location.hash.slice(2)), true)
}
upgradeHashUrl()
window.addEventListener('hashchange', upgradeHashUrl)

// Handle clicks on internal links without a full page reload.
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  const a = (e.target as Element | null)?.closest?.('a')
  const href = a?.getAttribute('href')
  if (!a || !href || href.startsWith('#') || a.target || a.hasAttribute('download')) return
  const url = new URL(a.href)
  if (url.origin !== window.location.origin || !url.pathname.startsWith(BASE)) return
  e.preventDefault()
  navigate(url.pathname + url.search + url.hash)
})
