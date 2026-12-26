import { useEffect, useState } from 'react'
import { Atom, Cpu, FileQuestion, Landmark } from 'lucide-react'
import { subjects } from '../content'
import { go, href, type Route, type Style, type Tab } from '../lib/router'
import { useLibrary } from '../lib/store'
import { to } from '../lib/nav'
import Reader, { type NavItem } from '../components/Reader'

export const SUBJECT_ICON: Record<string, typeof Atom> = { biology: Atom, history: Landmark, 'computer-science': Cpu }

function useReadMap() {
  // collects read progress for every chapter so the sidebar can show ticks
  const [, force] = useState(0)
  useEffect(() => {
    const on = () => force((n) => n + 1)
    window.addEventListener('nc-store', on)
    return () => window.removeEventListener('nc-store', on)
  }, [])
  return (id: string) => {
    try {
      return (JSON.parse(localStorage.getItem(`nc-progress-${id}`) ?? '{}').readPct ?? 0) as number
    } catch {
      return 0
    }
  }
}

export function StudyPage({ route }: { route: Extract<Route, { name: 'study' }> }) {
  const subject = subjects.find((s) => s.id === route.subject) ?? subjects[0]
  const notes = subject.chapters.find((c) => c.id === route.chapter) ?? subject.chapters[0]
  const readPct = useReadMap()

  const nav: NavItem[] = subject.chapters.map((c, i) => ({
    id: c.id,
    label: c.title,
    sub: `Chapter ${i + 1} · ${c.readMinutes} min`,
    href: href({ ...route, subject: subject.id, chapter: c.id, tab: 'notes' }),
    active: c.id === notes.id,
    done: readPct(c.id) >= 95,
  }))

  const subjectPicker = (
    <div className="mb-6 grid grid-cols-3 gap-1.5 rounded-xl bg-soft p-1">
      {subjects.map((s) => {
        const Icon = SUBJECT_ICON[s.id]
        const on = s.id === subject.id
        return (
          <a
            key={s.id}
            href={href({ name: 'study', subject: s.id, tab: 'notes', style: route.style })}
            className={`flex flex-col items-center gap-1 rounded-lg px-1 py-2 text-[11px] font-medium transition ${on ? 'bg-card text-ink shadow-sm' : 'text-ink-3 hover:text-ink'}`}
          >
            <Icon size={16} className={on ? 'text-accent' : ''} />
            {s.name === 'Computer Science' ? 'Comp. Sci.' : s.name}
          </a>
        )
      })}
    </div>
  )

  return (
    <Reader
      notes={notes}
      tab={route.tab}
      style={route.style}
      setTab={(tab: Tab) => go({ ...route, chapter: notes.id, tab })}
      setStyle={(style: Style) => go({ ...route, chapter: notes.id, style })}
      nav={nav}
      navTitle={`${subject.name} chapters`}
      navTop={subjectPicker}
    />
  )
}

export function DocPage({ route }: { route: Extract<Route, { name: 'doc' }> }) {
  const [library, setLibrary] = useLibrary()
  const doc = library.find((d) => d.notes.id === route.id)

  if (!doc)
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <FileQuestion className="mx-auto text-ink-3" size={40} />
        <h1 className="mt-4 font-serif text-2xl font-semibold">Document not found</h1>
        <p className="mt-2 text-ink-3">Uploaded notes are saved only in the browser where you created them.</p>
        <a href={to('workspace')} className="mt-6 inline-block rounded-xl bg-accent px-5 py-3 font-semibold text-accent-ink">
          Go to my documents
        </a>
      </div>
    )

  const nav: NavItem[] = library.map((d) => ({
    id: d.notes.id,
    label: d.notes.title,
    sub: `${d.kind === 'pdf' ? 'PDF' : 'Image OCR'} · ${new Date(d.createdAt).toLocaleDateString()}`,
    href: href({ name: 'doc', id: d.notes.id, tab: 'notes', style: route.style }),
    active: d.notes.id === route.id,
  }))

  return (
    <Reader
      notes={doc.notes}
      tab={route.tab}
      style={route.style}
      setTab={(tab) => go({ ...route, tab })}
      setStyle={(style) => go({ ...route, style })}
      nav={nav}
      navTitle="My documents"
      navTop={
        <div className="mb-6 flex items-center justify-between px-3">
          <a href={to('workspace')} className="text-sm font-medium text-accent hover:underline">
            + Upload another
          </a>
          <button
            onClick={() => {
              if (!confirm('Delete these notes from this browser?')) return
              setLibrary((l) => l.filter((d) => d.notes.id !== route.id))
              go({ name: 'workspace' })
            }}
            className="text-xs text-ink-3 hover:text-rose-500"
          >
            Delete
          </button>
        </div>
      }
    />
  )
}
