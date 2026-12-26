import { useEffect, useState } from 'react'
import { currentRoute, navigate, to } from './nav'

export type Route =
  | { name: 'home' }
  | { name: 'workspace' }
  | { name: 'study'; subject: string; chapter?: string; tab: Tab; style: Style }
  | { name: 'doc'; id: string; tab: Tab; style: Style }

export type Tab = 'notes' | 'flashcards' | 'quiz'
export type Style = 'detailed' | 'concise' | 'exam'

function parse(): Route {
  const [path, q] = currentRoute().split('?')
  const parts = path.split('/').filter(Boolean)
  const params = new URLSearchParams(q)
  const tab = (['notes', 'flashcards', 'quiz'].includes(params.get('tab') ?? '') ? params.get('tab') : 'notes') as Tab
  const style = (['detailed', 'concise', 'exam'].includes(params.get('style') ?? '') ? params.get('style') : 'detailed') as Style
  if (parts[0] === 'workspace') return { name: 'workspace' }
  if (parts[0] === 'study') return { name: 'study', subject: parts[1] ?? 'biology', chapter: parts[2], tab, style }
  if (parts[0] === 'doc' && parts[1]) return { name: 'doc', id: parts[1], tab, style }
  return { name: 'home' }
}

export function href(r: Route) {
  if (r.name === 'home') return to('')
  if (r.name === 'workspace') return to('workspace')
  const qs = new URLSearchParams()
  if (r.tab !== 'notes') qs.set('tab', r.tab)
  if (r.style !== 'detailed') qs.set('style', r.style)
  const s = qs.toString() ? `?${qs}` : ''
  return r.name === 'study' ? to(`study/${r.subject}${r.chapter ? `/${r.chapter}` : ''}${s}`) : to(`doc/${r.id}${s}`)
}

export const go = (r: Route) => {
  navigate(href(r))
}

export function useRoute() {
  const [route, setRoute] = useState<Route>(parse)
  useEffect(() => {
    const on = () => setRoute(parse())
    window.addEventListener('popstate', on)
    return () => window.removeEventListener('popstate', on)
  }, [])
  return route
}
