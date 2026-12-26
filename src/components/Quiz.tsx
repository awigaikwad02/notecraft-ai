import { useState } from 'react'
import { ArrowRight, Check, RotateCcw, Trophy, X } from 'lucide-react'
import type { QuizQuestion } from '../lib/types'
import { useProgress } from '../lib/store'

export default function Quiz({ id, questions }: { id: string; questions: QuizQuestion[] }) {
  const [progress, setProgress] = useProgress(id)
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [answers, setAnswers] = useState<boolean[]>([])
  const done = answers.length === questions.length && questions.length > 0

  if (!questions.length) return <p className="text-ink-3">Not enough distinct key terms were found to build a quiz for this material.</p>

  const q = questions[i]
  const score = answers.filter(Boolean).length

  const choose = (k: number) => {
    if (picked !== null) return
    setPicked(k)
    const next = [...answers, k === q.answer]
    setAnswers(next)
    if (next.length === questions.length) {
      const final = Math.round((next.filter(Boolean).length / questions.length) * 100)
      setProgress((p) => ({ ...p, quizBest: Math.max(p.quizBest ?? 0, final), quizAttempts: (p.quizAttempts ?? 0) + 1 }))
    }
  }
  const restart = () => {
    setI(0)
    setPicked(null)
    setAnswers([])
  }

  if (done && picked === null) {
    const pct = Math.round((score / questions.length) * 100)
    const msg = pct === 100 ? 'Perfect score. You have this chapter down.' : pct >= 70 ? 'Strong result. Review the ones you missed.' : pct >= 40 ? 'Good start. Re-read the notes and try again.' : 'Worth another read-through before retrying.'
    return (
      <div className="card mx-auto max-w-xl p-8 text-center sm:p-10">
        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-accent-soft text-accent">
          <Trophy size={28} />
        </div>
        <div className="font-serif text-5xl font-semibold">{pct}%</div>
        <div className="mt-1 text-ink-2">
          {score} of {questions.length} correct
        </div>
        <p className="mt-4 text-ink-3">{msg}</p>
        <div className="mt-6 flex justify-center gap-1.5">
          {answers.map((a, k) => (
            <span key={k} className={`grid h-7 w-7 place-items-center rounded-full text-xs font-semibold ${a ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/15 text-rose-700 dark:text-rose-400'}`}>
              {k + 1}
            </span>
          ))}
        </div>
        {progress.quizBest !== undefined && <div className="mt-4 text-xs text-ink-3">Best score: {progress.quizBest}% · {progress.quizAttempts} attempt{progress.quizAttempts === 1 ? '' : 's'}</div>}
        <button onClick={restart} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-semibold text-accent-ink transition hover:opacity-90">
          <RotateCcw size={16} /> Restart quiz
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex flex-1 gap-1.5">
          {questions.map((_, k) => (
            <div
              key={k}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                k < answers.length ? (answers[k] ? 'bg-emerald-500' : 'bg-rose-500') : k === i ? 'bg-accent' : 'bg-soft'
              }`}
            />
          ))}
        </div>
        <span className="font-mono text-sm text-ink-3">
          {i + 1}/{questions.length}
        </span>
      </div>

      <div key={i} className="rise">
        <h3 className="font-serif text-xl leading-snug font-semibold sm:text-2xl">{q.q}</h3>
        <div className="mt-6 space-y-3">
          {q.options.map((o, k) => {
            const isRight = k === q.answer
            const state = picked === null ? 'idle' : isRight ? 'right' : k === picked ? 'wrong' : 'dim'
            return (
              <button
                key={k}
                onClick={() => choose(k)}
                disabled={picked !== null}
                className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
                  state === 'idle'
                    ? 'border-line bg-card hover:-translate-y-0.5 hover:border-accent hover:shadow-md'
                    : state === 'right'
                      ? 'border-emerald-500 bg-emerald-500/10'
                      : state === 'wrong'
                        ? 'border-rose-500 bg-rose-500/10'
                        : 'border-line bg-card opacity-55'
                }`}
              >
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm font-semibold ${
                    state === 'right' ? 'bg-emerald-500 text-white' : state === 'wrong' ? 'bg-rose-500 text-white' : 'bg-soft text-ink-2'
                  }`}
                >
                  {state === 'right' ? <Check size={16} /> : state === 'wrong' ? <X size={16} /> : String.fromCharCode(65 + k)}
                </span>
                <span className="text-[15.5px] leading-snug">{o}</span>
              </button>
            )
          })}
        </div>

        {picked !== null && (
          <div className={`rise mt-5 rounded-xl border p-5 ${picked === q.answer ? 'border-emerald-500/40 bg-emerald-500/5' : 'border-rose-500/40 bg-rose-500/5'}`}>
            <div className={`font-semibold ${picked === q.answer ? 'text-emerald-800 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}>
              {picked === q.answer ? 'Correct!' : `Not quite. The answer is ${String.fromCharCode(65 + q.answer)}.`}
            </div>
            <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{q.explanation}</p>
            <button
              onClick={() => {
                setPicked(null)
                if (i < questions.length - 1) setI(i + 1)
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink transition hover:opacity-90"
            >
              {i < questions.length - 1 ? 'Next question' : 'See results'} <ArrowRight size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
