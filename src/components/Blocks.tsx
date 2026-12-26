import { Fragment, type ReactNode } from 'react'
import { AlertTriangle, BookMarked, FlaskConical, Lightbulb, Quote, Sigma } from 'lucide-react'
import type { Block } from '../lib/types'

/** Renders **bold** and *italic* inline markup safely (no HTML injection). */
export function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = []
  const re = /\*\*(.+?)\*\*|\*(.+?)\*/g
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    parts.push(m[1] ? <strong key={m.index}>{m[1]}</strong> : <em key={m.index}>{m[2]}</em>)
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts.map((p, i) => <Fragment key={i}>{p}</Fragment>)}</>
}

export function Table({ headers, rows, title }: { headers: string[]; rows: string[][]; title?: string }) {
  return (
    <figure className="my-6">
      {title && <figcaption className="mb-2 text-sm font-semibold text-ink">{title}</figcaption>}
      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead className="bg-accent-soft">
            <tr>
              {headers.map((h) => (
                <th key={h} className="px-4 py-2.5 font-semibold text-ink">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r, i) => (
              <tr key={i} className="odd:bg-card even:bg-soft/50">
                {r.map((c, j) => (
                  <td key={j} className={`px-4 py-2.5 align-top leading-relaxed ${j === 0 ? 'font-medium text-ink' : 'text-ink-2'}`}>
                    <Inline text={c} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}

const CALLOUT = {
  tip: { icon: Lightbulb, cls: 'border-amber-400/40 bg-amber-50 dark:bg-amber-400/10', iconCls: 'text-amber-800 dark:text-amber-300', label: 'Memory tip' },
  example: { icon: FlaskConical, cls: 'border-sky-400/40 bg-sky-50 dark:bg-sky-400/10', iconCls: 'text-sky-800 dark:text-sky-300', label: 'Example' },
  warning: { icon: AlertTriangle, cls: 'border-rose-400/40 bg-rose-50 dark:bg-rose-400/10', iconCls: 'text-rose-700 dark:text-rose-300', label: 'Watch out' },
}

export function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case 'p':
      return (
        <p className="my-4 text-[16.5px]">
          <Inline text={b.text} />
        </p>
      )
    case 'list': {
      const L = b.ordered ? 'ol' : 'ul'
      return (
        <L className={`my-4 space-y-2 text-[16px] text-ink-2 ${b.ordered ? 'list-decimal pl-6 marker:font-semibold marker:text-accent' : ''}`}>
          {b.items.map((it, i) => (
            <li key={i} className={b.ordered ? 'pl-1 leading-relaxed' : 'flex gap-3 leading-relaxed'}>
              {!b.ordered && <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />}
              <span>
                <Inline text={it} />
              </span>
            </li>
          ))}
        </L>
      )
    }
    case 'definition':
      return (
        <div className="my-5 rounded-xl border-l-4 border-amber-400 bg-highlight/70 px-5 py-4">
          <div className="mb-1 flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-800 uppercase dark:text-amber-300">
            <BookMarked size={13} /> Definition
          </div>
          <div className="font-serif text-lg font-semibold text-ink">{b.term}</div>
          <p className="mt-1 text-[15.5px] leading-relaxed text-ink-2">
            <Inline text={b.text} />
          </p>
        </div>
      )
    case 'formula':
      return (
        <div className="my-5 overflow-hidden rounded-xl border border-line bg-soft">
          <div className="flex items-center gap-2 border-b border-line px-4 py-2 text-xs font-semibold tracking-wider text-ink-3 uppercase">
            <Sigma size={13} /> {b.label}
          </div>
          <div className="overflow-x-auto px-5 py-4 text-center font-mono text-[17px] font-medium tracking-wide text-ink">{b.expr}</div>
          {b.note && <div className="border-t border-line px-4 py-2 text-sm text-ink-3">{b.note}</div>}
        </div>
      )
    case 'callout': {
      const c = CALLOUT[b.tone]
      return (
        <div className={`my-5 rounded-xl border px-5 py-4 ${c.cls}`}>
          <div className={`mb-1 flex items-center gap-2 text-xs font-semibold tracking-wider uppercase ${c.iconCls}`}>
            <c.icon size={14} /> {c.label}
          </div>
          <div className="font-semibold text-ink">{b.title}</div>
          <p className="mt-1 text-[15.5px] leading-relaxed text-ink-2">
            <Inline text={b.text} />
          </p>
        </div>
      )
    }
    case 'table':
      return <Table headers={b.headers} rows={b.rows} title={b.title} />
    case 'quote':
      return (
        <blockquote className="my-4 flex gap-3 rounded-xl border border-line bg-card px-5 py-4">
          <Quote size={16} className="mt-1 shrink-0 text-accent" />
          <div>
            <p className="text-[15.5px] leading-relaxed text-ink-2">
              <Inline text={b.text} />
            </p>
            {b.source && <div className="mt-1.5 font-mono text-xs text-ink-3">{b.source}</div>}
          </div>
        </blockquote>
      )
  }
}
