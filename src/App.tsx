import { useEffect, useState } from 'react'
import { BookOpen, FolderOpen, Moon, PenLine, Sun } from 'lucide-react'
import { useRoute } from './lib/router'
import { to } from './lib/nav'
import { subjects } from './content'
import Landing from './pages/Landing'
import Workspace from './pages/Workspace'
import { DocPage, StudyPage } from './pages/Study'

export default function App() {
  const route = useRoute()
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try {
      localStorage.setItem('nc-theme', dark ? 'dark' : 'light')
    } catch {
      /* ignore */
    }
  }, [dark])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [route.name, route.name === 'study' ? route.chapter : route.name === 'doc' ? route.id : ''])

  // each page gets its own browser-tab title
  useEffect(() => {
    if (route.name === 'study') {
      const subject = subjects.find((x) => x.id === route.subject) ?? subjects[0]
      document.title = `${(subject.chapters.find((c) => c.id === route.chapter) ?? subject.chapters[0]).title} · NoteCraft`
    } else document.title = route.name === 'home' ? "NoteCraft · Study notes you'll actually understand" : 'My documents · NoteCraft'
  }, [route])

  const link = (to: string, label: string, active: boolean) => (
    <a href={to} className={`rounded-lg px-3 py-2 text-sm font-medium transition ${active ? 'text-ink' : 'text-ink-3 hover:text-ink'}`}>
      {label}
    </a>
  )

  // phones: icon links, so both areas stay reachable next to the logo
  const mobileLink = (href: string, label: string, Icon: typeof BookOpen, active: boolean) => (
    <a
      href={href}
      aria-label={label}
      title={label}
      aria-current={active ? 'page' : undefined}
      className={`grid h-9 w-9 place-items-center rounded-lg border transition sm:hidden ${active ? 'border-accent bg-accent text-accent-ink' : 'border-line text-ink-2'}`}
    >
      <Icon size={16} />
    </a>
  )

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 h-16 border-b border-line/70 bg-bg/80 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href={to('')} className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-accent-ink shadow-sm">
              <PenLine size={18} strokeWidth={2.2} />
            </span>
            <span className="font-serif text-xl font-semibold tracking-tight">
              NoteCraft
            </span>
          </a>
          <nav className="flex items-center gap-1">
            <span className="hidden sm:contents">
              {link(to('study/biology'), 'Sample notes', route.name === 'study')}
              {link(to('workspace'), 'My documents', route.name === 'workspace' || route.name === 'doc')}
            </span>
            <button
              onClick={() => setDark((d) => !d)}
              className="ml-1 grid h-9 w-9 place-items-center rounded-lg border border-line text-ink-2 transition hover:text-ink"
              aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            {mobileLink(to('study/biology'), 'Sample notes', BookOpen, route.name === 'study')}
            {mobileLink(to('workspace'), 'My documents', FolderOpen, route.name === 'workspace' || route.name === 'doc')}
          </nav>
        </div>
      </header>

      <div className={route.name === 'home' ? '' : 'pt-8'}>
        {route.name === 'home' && <Landing />}
        {route.name === 'workspace' && <Workspace />}
        {route.name === 'study' && <StudyPage route={route} />}
        {route.name === 'doc' && <DocPage route={route} />}
      </div>

      {route.name !== 'study' && route.name !== 'doc' && (
        <footer className="border-t border-line py-10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-sm text-ink-3 sm:flex-row sm:px-6 lg:px-8">
            <span>
              NoteCraft · a portfolio project by{' '}
              <a href="https://avishkar-gaikwad.netlify.app/" target="_blank" rel="noreferrer" className="text-accent hover:underline">
                Avishkar Gaikwad
              </a>
            </span>
            <span>Your files are processed in your browser and never uploaded.</span>
          </div>
        </footer>
      )}
    </div>
  )
}
