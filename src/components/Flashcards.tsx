import { useEffect, useMemo, useState } from 'react'
import { Check, ChevronLeft, ChevronRight, RotateCcw, Shuffle, Undo2 } from 'lucide-react'
import type { Flashcard } from '../lib/types'
import { useProgress } from '../lib/store'

export default function Flashcards({ id, cards }: { id: string; cards: Flashcard[] }) {
  const [progress, setProgress] = useProgress(id)
  const [order, setOrder] = useState(() => cards.map((_, i) => i))
  const [pos, setPos] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [onlyReview, setOnlyReview] = useState(false)

  const deck = useMemo(() => (onlyReview ? order.filter((i) => progress.review.includes(i)) : order), [onlyReview, order, progress.review])
  const idx = deck[Math.min(pos, deck.length - 1)]
  const card = idx !== undefined ? cards[idx] : undefined
  const known = progress.known.length
  const review = progress.review.length

  const move = (d: number) => {
    setFlipped(false)
    setTimeout(() => setPos((p) => (p + d + deck.length) % Math.max(1, deck.length)), flipped ? 150 : 0)
  }
  const mark = (status: 'known' | 'review') => {
    if (idx === undefined) return
    setProgress((p) => ({
      ...p,
      known: status === 'known' ? [...new Set([...p.known, idx])] : p.known.filter((x) => x !== idx),
      review: status === 'review' ? [...new Set([...p.review, idx])] : p.review.filter((x) => x !== idx),
    }))
    if (!(onlyReview && status === 'known')) move(1)
    else setFlipped(false)
  }

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        setFlipped((f) => !f)
      } else if (e.key === 'ArrowRight') move(1)
      else if (e.key === 'ArrowLeft') move(-1)
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  })

  if (!cards.length) return <p className="text-ink-3">No flashcards could be created for this material.</p>

  const status = idx === undefined ? null : progress.known.includes(idx) ? 'known' : progress.review.includes(idx) ? 'review' : null

  return (
    <div className="mx-auto max-w-2xl">
      {/* progress */}
      <div className="mb-6">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-medium">
            {deck.length ? `Card ${Math.min(pos, deck.length - 1) + 1} of ${deck.length}` : 'No cards to review'}
            {onlyReview && <span className="ml-2 text-ink-3">(review pile)</span>}
          </span>
          <span className="flex gap-3 text-ink-3">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" /> {known} known
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-500" /> {review} to review
            </span>
          </span>
        </div>
        <div className="flex h-2 overflow-hidden rounded-full bg-soft" role="progressbar" aria-valuenow={known} aria-valuemax={cards.length} aria-label="Cards known">
          <div className="bg-emerald-500 transition-all duration-500" style={{ width: `${(known / cards.length) * 100}%` }} />
          <div className="bg-amber-500 transition-all duration-500" style={{ width: `${(review / cards.length) * 100}%` }} />
        </div>
      </div>

      {card ? (
        <button
          onClick={() => setFlipped((f) => !f)}
          className="flip block h-[320px] w-full text-left sm:h-[340px]"
          aria-label={flipped ? 'Show question' : 'Show answer'}
        >
          <div className={`flip-inner relative h-full w-full ${flipped ? 'flipped' : ''}`}>
            <div className="flip-face card absolute inset-0 flex flex-col p-7 shadow-xl shadow-black/5 sm:p-9">
              <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-ink-3 uppercase">
                <span>Question</span>
                {status && (
                  <span className={status === 'known' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-800 dark:text-amber-400'}>
                    {status === 'known' ? '✓ Known' : '↻ Needs review'}
                  </span>
                )}
              </div>
              <div className="flex flex-1 items-center justify-center text-center font-serif text-2xl leading-snug font-semibold text-balance sm:text-[28px]">
                {card.front}
              </div>
              <div className="text-center text-xs text-ink-3">Tap or press Space to flip</div>
            </div>
            <div className="flip-face flip-back absolute inset-0 flex flex-col rounded-[1.25rem] bg-accent p-7 text-accent-ink shadow-xl shadow-black/10 sm:p-9">
              <div className="text-xs font-semibold tracking-wider uppercase opacity-70">Answer</div>
              <div className="flex flex-1 items-center justify-center overflow-y-auto text-center text-lg leading-relaxed font-medium text-balance sm:text-xl">
                {card.back}
              </div>
              <div className="text-center text-xs opacity-85">Tap to flip back</div>
            </div>
          </div>
        </button>
      ) : (
        <div className="card flex h-[320px] flex-col items-center justify-center p-8 text-center">
          <div className="mb-3 grid h-12 w-12 place-items-center rounded-full bg-emerald-500/15 text-emerald-600">
            <Check />
          </div>
          <div className="font-serif text-xl font-semibold">Review pile cleared</div>
          <p className="mt-1 text-sm text-ink-3">Nothing is marked “needs review”.</p>
        </div>
      )}

      <div className="mt-6 grid grid-cols-[auto_1fr_1fr_auto] items-center gap-2 sm:gap-3">
        <button onClick={() => move(-1)} disabled={!deck.length} className="grid h-12 w-12 place-items-center rounded-xl border border-line bg-card text-ink-2 transition hover:text-ink disabled:opacity-40" aria-label="Previous card">
          <ChevronLeft size={20} />
        </button>
        <button onClick={() => mark('review')} disabled={!card} className="flex h-12 items-center justify-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 text-sm font-semibold text-amber-800 transition hover:bg-amber-500/20 disabled:opacity-40 dark:text-amber-300">
          <Undo2 size={16} /> Needs review
        </button>
        <button onClick={() => mark('known')} disabled={!card} className="flex h-12 items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-500/20 disabled:opacity-40 dark:text-emerald-300">
          <Check size={16} /> Known
        </button>
        <button onClick={() => move(1)} disabled={!deck.length} className="grid h-12 w-12 place-items-center rounded-xl border border-line bg-card text-ink-2 transition hover:text-ink disabled:opacity-40" aria-label="Next card">
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="mt-5 flex flex-wrap justify-center gap-2 text-sm">
        <button
          onClick={() => {
            setOrder((o) => [...o].sort(() => Math.random() - 0.5))
            setPos(0)
            setFlipped(false)
          }}
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-ink-3 transition hover:bg-soft hover:text-ink"
        >
          <Shuffle size={14} /> Shuffle
        </button>
        <button
          onClick={() => {
            setOnlyReview((v) => !v)
            setPos(0)
            setFlipped(false)
          }}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition ${onlyReview ? 'bg-accent-soft text-accent' : 'text-ink-3 hover:bg-soft hover:text-ink'}`}
        >
          {onlyReview ? 'Show all cards' : `Study review pile (${review})`}
        </button>
        <button
          onClick={() => {
            setProgress((p) => ({ ...p, known: [], review: [] }))
            setPos(0)
            setOnlyReview(false)
            setFlipped(false)
          }}
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-ink-3 transition hover:bg-soft hover:text-ink"
        >
          <RotateCcw size={14} /> Reset progress
        </button>
      </div>
    </div>
  )
}
