import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { BookOpen, Check, ChevronDown, Clock, Download, FileDown, FileText, Info, Layers, ListChecks, Sparkles } from 'lucide-react'
import type { Notes, Section } from '../lib/types'
import type { Style, Tab } from '../lib/router'
import { useProgress } from '../lib/store'
import { navigate } from '../lib/nav'
import { downloadMarkdown, downloadPdf } from '../lib/export'
import { BlockView, Inline, Table } from './Blocks'
import Flashcards from './Flashcards'
import Quiz from './Quiz'

export const ORIGIN = {
  demo: { label: 'Demo content', text: 'These notes were prepared in advance for this demo to show the full experience. They are not generated live.', cls: 'bg-sky-500/10 text-sky-800 dark:text-sky-300 border-sky-500/30' },
  organizer: { label: 'Basic document organization', text: 'Headings, key terms, definitions and passages were extracted from your file with rule-based heuristics in your browser. This is not LLM-generated.', cls: 'bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/30' },
} as const

const STYLES: { id: Style; label: string; hint: string }[] = [
  { id: 'detailed', label: 'Detailed', hint: 'Everything: explanations, examples, tables' },
  { id: 'concise', label: 'Quick summary', hint: 'Simple explanations and key definitions' },
  { id: 'exam', label: 'Exam revision', hint: 'Definitions, formulas, tables and questions' },
]

function filterSection(s: Section, style: Style): Section {
  if (style === 'detailed') return s
  if (style === 'concise') return { ...s, blocks: s.blocks.filter((b) => b.type === 'definition' || b.type === 'formula') }
  return { ...s, blocks: s.blocks.filter((b) => ['definition', 'formula', 'table', 'list', 'quote'].includes(b.type)) }
}

export interface NavItem {
  id: string
  label: string
  sub?: string
  href: string
  active: boolean
  done?: boolean
}

export default function Reader({
  notes,
  tab,
  style,
  setTab,
  setStyle,
  nav,
  navTitle,
  navTop,
  extra,
}: {
  notes: Notes
  tab: Tab
  style: Style
  setTab: (t: Tab) => void
  setStyle: (s: Style) => void
  nav: NavItem[]
  navTitle: string
  navTop?: ReactNode
  extra?: ReactNode
}) {
  const [progress, setProgress] = useProgress(notes.id)
  const [pct, setPct] = useState(0)
  const [active, setActive] = useState<string>('')
  const [exportOpen, setExportOpen] = useState(false)
  const [exporting, setExporting] = useState(false)
  const article = useRef<HTMLDivElement>(null)
  const sections = useMemo(() => notes.sections.map((s) => filterSection(s, style)), [notes, style])

  // reading progress + scroll-spy
  useEffect(() => {
    if (tab !== 'notes') return
    let saved = progress.readPct ?? 0
    const on = () => {
      const el = article.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = el.offsetHeight - window.innerHeight * 0.6
      const p = Math.max(0, Math.min(100, Math.round((-rect.top / Math.max(1, total)) * 100)))
      setPct(p)
      if (p > saved + 4 || (p === 100 && saved < 100)) {
        saved = p
        setProgress((x) => ({ ...x, readPct: Math.max(x.readPct ?? 0, p) }))
      }
      let cur = ''
      for (const s of notes.sections) {
        const h = document.getElementById(s.id)
        if (h && h.getBoundingClientRect().top < 140) cur = s.id
      }
      setActive(cur)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, notes.id])

  useEffect(() => {
    if (!exportOpen) return
    const close = () => setExportOpen(false)
    window.addEventListener('click', close)
    return () => window.removeEventListener('click', close)
  }, [exportOpen])

  const origin = ORIGIN[notes.origin]
  const doExport = async (kind: 'pdf' | 'md') => {
    setExportOpen(false)
    if (kind === 'md') return downloadMarkdown(notes)
    setExporting(true)
    try {
      await downloadPdf(notes)
    } finally {
      setExporting(false)
    }
  }

  const tabs: { id: Tab; label: string; icon: typeof BookOpen; count?: number }[] = [
    { id: 'notes', label: 'Notes', icon: BookOpen },
    { id: 'flashcards', label: 'Flashcards', icon: Layers, count: notes.flashcards.length },
    { id: 'quiz', label: 'Quiz', icon: ListChecks, count: notes.quiz.length },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10 lg:px-8 xl:grid-cols-[260px_minmax(0,1fr)_200px]">
      {tab === 'notes' && (
        <div className="fixed inset-x-0 top-16 z-30 h-[3px] bg-transparent">
          <div className="h-full bg-accent transition-[width] duration-150" style={{ width: `${pct}%` }} />
        </div>
      )}

      {/* left sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pb-6">
          {navTop}
          <div className="mb-2 px-3 text-xs font-semibold tracking-wider text-ink-3 uppercase">{navTitle}</div>
          <nav className="space-y-1">
            {nav.map((n) => (
              <a
                key={n.id}
                href={n.href}
                className={`group flex items-start gap-3 rounded-xl px-3 py-2.5 transition ${n.active ? 'bg-card shadow-sm ring-1 ring-line' : 'hover:bg-card/60'}`}
              >
                <span
                  className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[10px] ${
                    n.done ? 'border-accent bg-accent text-accent-ink' : n.active ? 'border-accent text-accent' : 'border-line text-ink-3'
                  }`}
                >
                  {n.done ? <Check size={11} strokeWidth={3} /> : ''}
                </span>
                <span className="min-w-0">
                  <span className={`block text-sm leading-snug font-medium ${n.active ? 'text-ink' : 'text-ink-2 group-hover:text-ink'}`}>{n.label}</span>
                  {n.sub && <span className="block text-xs text-ink-3">{n.sub}</span>}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </aside>

      <main className="min-w-0 pb-24">
        {/* mobile chapter picker */}
        <div className="mb-5 lg:hidden">
          {navTop}
          <select
            value={nav.find((n) => n.active)?.href ?? ''}
            onChange={(e) => navigate(e.target.value)}
            className="w-full rounded-xl border border-line bg-card px-4 py-3 text-sm font-medium"
            aria-label={navTitle}
          >
            {nav.map((n) => (
              <option key={n.id} value={n.href}>
                {n.label}
              </option>
            ))}
          </select>
        </div>

        <header className="rise">
          <div className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${origin.cls}`}>
            <Info size={12} /> {origin.label}
          </div>
          <h1 className="mt-4 font-serif text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-[42px]">{notes.title.replace(/-(?=\w\b)/g, '\u2011')}</h1>
          {notes.subtitle && <p className="mt-2 text-lg text-ink-2">{notes.subtitle}</p>}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-3">
            <span className="flex items-center gap-1.5">
              <Clock size={15} /> {notes.readMinutes} min read
            </span>
            <span className="flex items-center gap-1.5">
              <FileText size={15} /> {notes.sections.length} sections
            </span>
            {(progress.readPct ?? 0) > 0 && <span>Read {progress.readPct}%</span>}
            {progress.quizBest !== undefined && <span>Quiz best {progress.quizBest}%</span>}
          </div>
          <p className="mt-3 max-w-2xl text-xs leading-relaxed text-ink-3">{origin.text}</p>
        </header>

        {extra}

        {/* controls */}
        <div className="relative z-20 -mx-4 sm:sticky sm:top-16 mt-6 border-b border-line bg-bg/85 px-4 py-3 backdrop-blur-lg sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex rounded-xl bg-soft p-1" role="tablist">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={tab === t.id}
                  onClick={() => {
                    setTab(t.id)
                    window.scrollTo({ top: 0 })
                  }}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium transition sm:px-4 ${tab === t.id ? 'bg-card text-ink shadow-sm' : 'text-ink-3 hover:text-ink'}`}
                >
                  <t.icon size={15} className="hidden sm:block" />
                  {t.label}
                  {t.count !== undefined && <span className="hidden text-xs text-ink-3 sm:inline">{t.count}</span>}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              {tab === 'notes' && (
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value as Style)}
                  className="rounded-xl border border-line bg-card px-3 py-2 text-sm font-medium"
                  aria-label="Notes style"
                  title={STYLES.find((s) => s.id === style)?.hint}
                >
                  {STYLES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              )}
              <div className="relative">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setExportOpen((o) => !o)
                  }}
                  disabled={exporting}
                  className="flex items-center gap-1.5 rounded-xl bg-accent px-3.5 py-2 text-sm font-semibold text-accent-ink transition hover:opacity-90 disabled:opacity-60"
                  aria-haspopup="menu"
                  aria-label="Export notes"
                  aria-expanded={exportOpen}
                >
                  <Download size={15} /> <span className="hidden sm:inline">{exporting ? 'Preparing…' : 'Export'}</span> <ChevronDown size={14} />
                </button>
                {exportOpen && (
                  <div role="menu" className="fade absolute right-0 z-30 mt-2 w-56 overflow-hidden rounded-xl border border-line bg-card p-1 shadow-xl">
                    <button role="menuitem" onClick={() => doExport('pdf')} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm hover:bg-soft">
                      <FileDown size={16} className="text-accent" />
                      <span>
                        <span className="block font-medium">PDF document</span>
                        <span className="block text-xs text-ink-3">Formatted, printable</span>
                      </span>
                    </button>
                    <button role="menuitem" onClick={() => doExport('md')} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm hover:bg-soft">
                      <FileText size={16} className="text-accent" />
                      <span>
                        <span className="block font-medium">Markdown</span>
                        <span className="block text-xs text-ink-3">For Notion, Obsidian, GitHub</span>
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          {tab === 'flashcards' && <Flashcards id={notes.id} cards={notes.flashcards} />}
          {tab === 'quiz' && <Quiz key={notes.id} id={notes.id} questions={notes.quiz} />}
          {tab === 'notes' && (
            <article ref={article} className="prose-notes max-w-[720px]">
              <section className="card p-6 sm:p-7">
                <div className="mb-2 text-xs font-semibold tracking-wider text-accent uppercase">Chapter overview</div>
                <p className="!text-[17px] !leading-relaxed">{notes.overview}</p>
              </section>

              {style !== 'exam' && notes.keyConcepts.length > 0 && (
                <section className="mt-10">
                  <h2 className="font-serif text-2xl font-semibold">Key concepts</h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {notes.keyConcepts.map((k) => (
                      <div key={k.term} className="rounded-xl border border-line bg-card p-4">
                        <div className="font-semibold text-ink">{k.term}</div>
                        <p className="mt-1 !text-sm !leading-relaxed">{k.explanation}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {sections.map((s, i) => (
                <section key={s.id} id={s.id} className="mt-12 scroll-mt-36">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
                    <h2 className="font-serif text-2xl leading-snug font-semibold sm:text-[28px]">{s.heading}</h2>
                  </div>
                  {s.sourceRef && <div className="mt-1 ml-9 font-mono text-xs text-ink-3">Source: {s.sourceRef}</div>}
                  {s.simple && (
                    <div className="mt-4 flex gap-3 rounded-xl bg-accent-soft px-5 py-4">
                      <Sparkles size={17} className="mt-1 shrink-0 text-accent" />
                      <p className="!my-0 !text-[15.5px] !leading-relaxed">
                        <strong>In simple terms: </strong>
                        <Inline text={s.simple} />
                      </p>
                    </div>
                  )}
                  {s.blocks.map((b, j) => (
                    <BlockView key={j} b={b} />
                  ))}
                </section>
              ))}

              {style === 'detailed' && notes.comparison && (
                <section className="mt-12">
                  <h2 className="font-serif text-2xl font-semibold">{notes.comparison.title}</h2>
                  <Table headers={notes.comparison.headers} rows={notes.comparison.rows} />
                </section>
              )}

              <section className="mt-12 rounded-2xl bg-accent p-6 text-accent-ink sm:p-8">
                <h2 className="font-serif text-2xl font-semibold">Key takeaways</h2>
                <ul className="mt-4 space-y-3">
                  {notes.takeaways.map((t, i) => (
                    <li key={i} className="flex gap-3 leading-relaxed">
                      <Check size={18} className="mt-1 shrink-0 opacity-80" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {style !== 'concise' && notes.revisionQuestions.length > 0 && (
                <section className="mt-12">
                  <h2 className="font-serif text-2xl font-semibold">Revision questions</h2>
                  <ol className="mt-4 space-y-3">
                    {notes.revisionQuestions.map((q, i) => (
                      <li key={i} className="flex gap-4 rounded-xl border border-line bg-card p-4">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-accent-soft font-mono text-sm font-semibold text-accent">{i + 1}</span>
                        <span className="leading-relaxed text-ink-2">{q}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button onClick={() => { setTab('flashcards'); window.scrollTo({ top: 0 }) }} className="rounded-xl border border-line bg-card px-4 py-2.5 text-sm font-semibold hover:border-accent">
                      Practice with flashcards →
                    </button>
                    <button onClick={() => { setTab('quiz'); window.scrollTo({ top: 0 }) }} className="rounded-xl border border-line bg-card px-4 py-2.5 text-sm font-semibold hover:border-accent">
                      Take the quiz →
                    </button>
                  </div>
                </section>
              )}

              {notes.sources.length > 0 && (
                <section className="mt-12 border-t border-line pt-6">
                  <h2 className="text-sm font-semibold tracking-wider text-ink-3 uppercase">Sources & references</h2>
                  <ul className="mt-3 space-y-1.5 text-sm text-ink-2">
                    {notes.sources.map((s) => (
                      <li key={s}>• {s}</li>
                    ))}
                  </ul>
                </section>
              )}
            </article>
          )}
        </div>
      </main>

      {/* right: on this page */}
      {tab === 'notes' && (
        <aside className="hidden xl:block">
          <div className="sticky top-24">
            <div className="mb-3 text-xs font-semibold tracking-wider text-ink-3 uppercase">On this page</div>
            <nav className="space-y-1 border-l border-line">
              {notes.sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className={`-ml-px block border-l-2 py-1 pl-3 text-[13px] leading-snug transition ${active === s.id ? 'border-accent font-medium text-ink' : 'border-transparent text-ink-3 hover:text-ink'}`}
                >
                  {s.heading}
                </a>
              ))}
            </nav>
            <div className="mt-6 rounded-xl border border-line bg-card p-4">
              <div className="text-xs text-ink-3">Reading progress</div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-soft">
                <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${pct}%` }} />
              </div>
              <div className="mt-1.5 font-mono text-xs text-ink-2">{pct}%</div>
            </div>
          </div>
        </aside>
      )}
    </div>
  )
}
