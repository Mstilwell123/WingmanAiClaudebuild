import { useEffect, useSyncExternalStore, type AnchorHTMLAttributes } from 'react'

const subscribe = (f: () => void) => { addEventListener('popstate', f); return () => removeEventListener('popstate', f) }
export const usePath = () => useSyncExternalStore(subscribe, () => location.pathname.replace(/\/+$/, '') || '/')
export function go(to: string, replace = false) {
  history[replace ? 'replaceState' : 'pushState'](null, '', to)
  dispatchEvent(new PopStateEvent('popstate'))
}
export function Link({ to, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a href={to} {...rest} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); go(to) }} />
}
/** On every page change: top of page, new title, and focus on the H1 so screen readers announce it. */
export function usePageChange(path: string) {
  useEffect(() => {
    scrollTo(0, 0)
    const h1 = document.querySelector('h1')
    document.title = path === '/' ? 'WingmanAI' : `${h1?.textContent ?? 'WingmanAI'} | WingmanAI`
    if (path !== '/' || document.activeElement !== document.body) h1?.focus()
  }, [path])
}
