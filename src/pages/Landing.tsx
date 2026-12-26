import { useState } from 'react'
import { ArrowRight, BookOpen, Check, Download, FileText, Layers, ListChecks, Lock, ScanText, Sparkles, UploadCloud, Wand2 } from 'lucide-react'
import { subjects } from '../content'
import { handOff } from './Workspace'
import { to } from '../lib/nav'
import { SUBJECT_ICON } from './Study'
import { Inline } from '../components/Blocks'
import type { Block } from '../lib/types'

export default function Landing() {
  return (
    <>
      <Hero />
      <UploadStrip />
      <HowItWorks />
      <SamplePreview />
      <Features />
      <Transparency />
      <FinalCta />
    </>
  )
}

function Hero() {
  return (
    <section className="grain relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:px-8 lg:pt-24 lg:pb-28">
        <div className="rise">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-3 py-1 text-xs font-semibold text-ink-2 backdrop-blur">
            <Sparkles size={13} className="text-accent" /> Free, private and runs in your browser
          </span>
          <h1 className="mt-6 font-serif text-[min(40px,calc((100vw-32px)/9.4))] leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl lg:text-[68px]">
            Turn complex study material into notes you’ll <span className="relative whitespace-nowrap text-accent">actually understand.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
            Upload a textbook chapter, lecture PDF or photo of your notes. NoteCraft organizes it into clear sections, highlighted definitions, flashcards and quizzes, so you
            spend your time learning instead of formatting.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={to('study/biology')} className="group inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 font-semibold text-accent-ink shadow-lg shadow-black/10 transition hover:-translate-y-0.5">
              Start studying <ArrowRight size={18} className="transition group-hover:translate-x-0.5" />
            </a>
            <a href="#upload" onClick={(e) => { e.preventDefault(); document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' }) }} className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-6 py-3.5 font-semibold transition hover:border-accent">
              <UploadCloud size={18} /> Upload material
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-3">
            {['PDF, JPG and PNG', 'No sign-up', 'Export to PDF and Markdown'].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <Check size={15} className="text-accent" /> {t}
              </span>
            ))}
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  )
}

function HeroVisual() {
  const [flip, setFlip] = useState(false)
  return (
    <div className="relative mx-auto h-[460px] w-full max-w-[520px] sm:h-[500px]" aria-hidden="true">
      {/* source page */}
      <div className="absolute top-6 left-0 w-[58%] rotate-[-5deg] rounded-xl border border-line bg-card p-5 opacity-90 shadow-xl">
        <div className="mb-3 h-2.5 w-24 rounded bg-ink/15" />
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="mb-2 h-1.5 rounded bg-ink/10" style={{ width: `${70 + ((i * 37) % 30)}%` }} />
        ))}
        <div className="mt-3 text-[10px] font-medium text-ink-3">chapter-4.pdf · p. 12</div>
      </div>
      {/* notes card */}
      <div className="float absolute top-8 right-0 w-[78%] rounded-2xl border border-line bg-card p-6 shadow-2xl shadow-black/15">
        <div className="text-[11px] font-semibold tracking-wider text-accent uppercase">Biology · Cell transport</div>
        <div className="mt-2 font-serif text-2xl font-semibold">Osmosis</div>
        <div className="mt-3 rounded-lg border-l-4 border-amber-400 bg-highlight/70 px-3 py-2.5 text-sm leading-relaxed text-ink-2">
          <b className="text-ink">Definition:</b> the diffusion of water across a selectively permeable membrane, from lower to higher solute concentration.
        </div>
        <div className="mt-3 flex gap-2 rounded-lg bg-accent-soft px-3 py-2.5 text-sm text-ink-2">
          <Sparkles size={15} className="mt-0.5 shrink-0 text-accent" />
          Water moves toward where there’s “more stuff” dissolved.
        </div>
        <div className="mt-4 flex gap-2">
          {['Key concept', 'Exam favorite'].map((t) => (
            <span key={t} className="rounded-md bg-soft px-2 py-1 text-[11px] font-medium text-ink-3">
              {t}
            </span>
          ))}
        </div>
      </div>
      {/* flashcard */}
      <button
        onClick={() => setFlip((f) => !f)}
        className="flip pointer-events-auto absolute -bottom-2 left-6 h-36 w-56"
        style={{ animationDelay: '1s' }}
        tabIndex={-1}
      >
        <div className={`flip-inner relative h-full w-full ${flip ? 'flipped' : ''}`}>
          <div className="flip-face absolute inset-0 flex flex-col justify-between rounded-2xl bg-accent p-4 text-left text-accent-ink shadow-xl">
            <span className="text-[10px] font-semibold tracking-wider uppercase opacity-70">Flashcard · tap</span>
            <span className="font-serif text-lg leading-snug font-semibold">What does the mitochondrion produce?</span>
          </div>
          <div className="flip-face flip-back absolute inset-0 flex items-center rounded-2xl border border-line bg-card p-4 text-left text-sm font-medium shadow-xl">
            ATP, through aerobic cellular respiration.
          </div>
        </div>
      </button>
      {/* quiz chip */}
      <div className="absolute right-4 bottom-10 flex items-center gap-3 rounded-xl border border-line bg-card px-4 py-3 shadow-xl">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-emerald-500/15 text-emerald-600">
          <Check size={18} />
        </div>
        <div>
          <div className="text-xs text-ink-3">Quiz score</div>
          <div className="font-semibold">5 / 6 correct</div>
        </div>
      </div>
    </div>
  )
}

function UploadStrip() {
  const [drag, setDrag] = useState(false)
  return (
    <section id="upload" className="mx-auto max-w-5xl scroll-mt-24 px-4 sm:px-6">
      <label
        onDragOver={(e) => {
          e.preventDefault()
          setDrag(true)
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDrag(false)
          handOff(Array.from(e.dataTransfer.files))
        }}
        className={`card flex cursor-pointer flex-col items-center gap-5 border-2 border-dashed p-8 text-center transition sm:flex-row sm:p-10 sm:text-left ${drag ? 'border-accent bg-accent-soft' : 'border-line hover:border-accent/60'}`}
      >
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent">
          <UploadCloud size={30} />
        </div>
        <div className="flex-1">
          <div className="font-serif text-2xl font-semibold">Drop a PDF or photos of your notes</div>
          <p className="mt-1 text-ink-3">Text PDFs are read instantly. JPG/PNG pages use on-device text recognition. Nothing leaves your browser.</p>
        </div>
        <span className="rounded-xl bg-accent px-5 py-3 font-semibold text-accent-ink">Choose files</span>
        <input type="file" hidden multiple accept=".pdf,application/pdf,image/jpeg,image/png" onChange={(e) => e.target.files && handOff(Array.from(e.target.files))} />
      </label>
    </section>
  )
}

function HowItWorks() {
  const steps = [
    { icon: UploadCloud, t: 'Upload your material', d: 'A textbook chapter, lecture slides exported to PDF, or clear photos of printed pages.' },
    { icon: Wand2, t: 'Get organized notes', d: 'Sections, key concepts, definitions and the most important passages, each with its page reference.' },
    { icon: ListChecks, t: 'Practice and revise', d: 'Flip through flashcards, take a quiz, track your progress and export clean notes.' },
  ]
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHead eyebrow="How it works" title="From a dense chapter to revision-ready in three steps" />
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {steps.map((s, i) => (
          <div key={s.t} className="card relative p-7">
            <span className="absolute top-6 right-6 font-serif text-5xl font-semibold text-ink/[0.06]">{i + 1}</span>
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft text-accent">
              <s.icon size={22} />
            </div>
            <h3 className="mt-5 font-serif text-xl font-semibold">{s.t}</h3>
            <p className="mt-2 leading-relaxed text-ink-3">{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function SamplePreview() {
  const [sid, setSid] = useState(subjects[0].id)
  const [ci, setCi] = useState(0)
  const [flip, setFlip] = useState(false)
  const [card, setCard] = useState(0)
  const subject = subjects.find((s) => s.id === sid)!
  const ch = subject.chapters[ci]
  const def = ch.sections.flatMap((s) => s.blocks).find((b): b is Extract<Block, { type: 'definition' }> => b.type === 'definition')
  const fc = ch.flashcards[card % ch.flashcards.length]

  return (
    <section className="border-y border-line bg-soft/60 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="Interactive sample notes" title="See what great notes look like" sub="Three subjects with demo notes written in advance. Pick one and explore." />
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {subjects.map((s) => {
            const Icon = SUBJECT_ICON[s.id]
            return (
              <button
                key={s.id}
                onClick={() => {
                  setSid(s.id)
                  setCi(0)
                  setFlip(false)
                  setCard(0)
                }}
                className={`flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${sid === s.id ? 'border-accent bg-accent text-accent-ink' : 'border-line bg-card text-ink-2 hover:border-accent'}`}
              >
                <Icon size={16} /> {s.name}
              </button>
            )
          })}
        </div>

        <div key={sid + ci} className="rise mt-8 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div className="card p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-800 dark:text-sky-300">Demo content</span>
              <div className="flex gap-1 rounded-lg bg-soft p-1 text-xs">
                {subject.chapters.map((c, i) => (
                  <button key={c.id} onClick={() => { setCi(i); setCard(0); setFlip(false) }} className={`rounded-md px-3 py-1.5 font-medium ${ci === i ? 'bg-card shadow-sm' : 'text-ink-3'}`}>
                    Ch. {i + 1}
                  </button>
                ))}
              </div>
            </div>
            <h3 className="mt-5 font-serif text-3xl font-semibold">{ch.title}</h3>
            <p className="mt-3 leading-relaxed text-ink-2">{ch.overview}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {ch.keyConcepts.slice(0, 3).map((k) => (
                <div key={k.term} className="rounded-xl border border-line bg-soft/60 p-3">
                  <div className="text-sm font-semibold">{k.term}</div>
                  <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-ink-3">{k.explanation}</p>
                </div>
              ))}
            </div>
            {def && (
              <div className="mt-5 rounded-xl border-l-4 border-amber-400 bg-highlight/70 px-5 py-4">
                <div className="font-serif text-lg font-semibold">{def.term}</div>
                <p className="mt-1 text-[15px] leading-relaxed text-ink-2">
                  <Inline text={def.text} />
                </p>
              </div>
            )}
            <a href={to(`study/${subject.id}/${ch.id}`)} className="mt-6 inline-flex items-center gap-2 font-semibold text-accent hover:underline">
              Open the full notes <ArrowRight size={16} />
            </a>
          </div>

          <div className="flex flex-col gap-5">
            <button onClick={() => setFlip((f) => !f)} className="flip h-64 w-full text-left" aria-label="Flip sample flashcard">
              <div className={`flip-inner relative h-full w-full ${flip ? 'flipped' : ''}`}>
                <div className="flip-face card absolute inset-0 flex flex-col p-6">
                  <span className="text-xs font-semibold tracking-wider text-ink-3 uppercase">Flashcard {(card % ch.flashcards.length) + 1} of {ch.flashcards.length}</span>
                  <span className="flex flex-1 items-center justify-center text-center font-serif text-xl font-semibold text-balance">{fc.front}</span>
                  <span className="text-center text-xs text-ink-3">Tap to reveal</span>
                </div>
                <div className="flip-face flip-back absolute inset-0 flex items-center justify-center rounded-[1.25rem] bg-accent p-6 text-center font-medium text-accent-ink">{fc.back}</div>
              </div>
            </button>
            <div className="flex gap-3">
              <button onClick={() => { setFlip(false); setTimeout(() => setCard((c) => c + 1), flip ? 200 : 0) }} className="flex-1 rounded-xl border border-line bg-card py-3 text-sm font-semibold hover:border-accent">
                Next card
              </button>
              <a href={to(`study/${subject.id}/${ch.id}?tab=quiz`)} className="flex-1 rounded-xl bg-accent py-3 text-center text-sm font-semibold text-accent-ink hover:opacity-90">
                Try the {ch.quiz.length}-question quiz
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Features() {
  const items = [
    { icon: BookOpen, t: 'Beautiful notes reader', d: 'Chapter sidebar, reading progress, highlighted definitions, formulas and tables.' },
    { icon: Layers, t: 'Flashcards that flip', d: 'Mark cards Known or Needs review, shuffle, and study just your review pile.' },
    { icon: ListChecks, t: 'Interactive quizzes', d: 'Multiple choice with instant feedback, explanations and your best score.' },
    { icon: FileText, t: 'Three note styles', d: 'Switch between Detailed, Quick summary and Exam revision views.' },
    { icon: ScanText, t: 'PDF and OCR input', d: 'PDF.js text extraction and Tesseract OCR, both running locally in your browser.' },
    { icon: Download, t: 'Export anywhere', d: 'Download formatted PDF or Markdown for Notion, Obsidian or printing.' },
  ]
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHead eyebrow="Features" title="Everything you need to revise, in one place" />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((f) => (
          <div key={f.t} className="group card p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent transition group-hover:bg-accent group-hover:text-accent-ink">
              <f.icon size={20} />
            </div>
            <h3 className="mt-4 font-semibold">{f.t}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-3">{f.d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Transparency() {
  const rows = [
    { t: 'Sample notes', tag: 'Demo content', d: 'Biology, History and Computer Science chapters were written in advance to show the experience. They are clearly labeled.' },
    { t: 'Your uploads', tag: 'Rule-based', d: 'Organized by transparent heuristics in your browser: heading detection, key-term frequency, definition patterns and passage ranking.' },
    { t: 'Sample files', tag: 'Precomputed', d: 'The sample PDF and sample photo in the workspace open notes prepared in advance, so you can see the full result instantly.' },
  ]
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      <div className="card overflow-hidden">
        <div className="grid lg:grid-cols-[1fr_2fr]">
          <div className="bg-accent p-8 text-accent-ink sm:p-10">
            <Lock size={26} />
            <h2 className="mt-4 font-serif text-3xl font-semibold">What’s real in this demo</h2>
            <p className="mt-3 opacity-80">No fake AI claims. Here is exactly what produces each set of notes.</p>
          </div>
          <div className="divide-y divide-line">
            {rows.map((r) => (
              <div key={r.t} className="flex flex-col gap-2 p-6 sm:flex-row sm:items-start sm:gap-6 sm:px-8">
                <div className="w-40 shrink-0">
                  <div className="font-semibold">{r.t}</div>
                  <span className="mt-1 inline-block rounded-full bg-soft px-2 py-0.5 text-xs font-medium text-ink-3">{r.tag}</span>
                </div>
                <p className="leading-relaxed text-ink-2">{r.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FinalCta() {
  return (
    <section className="grain border-t border-line py-24 text-center">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="font-serif text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Your next study session starts here.</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-ink-2">Open a sample chapter, flip a few flashcards, or bring your own material.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={to('study/biology')} className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 font-semibold text-accent-ink transition hover:-translate-y-0.5">
            Start studying <ArrowRight size={18} />
          </a>
          <a href={to('workspace')} className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-6 py-3.5 font-semibold transition hover:border-accent">
            Open the workspace
          </a>
        </div>
      </div>
    </section>
  )
}

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold tracking-wider text-accent uppercase">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-lg text-ink-3">{sub}</p>}
    </div>
  )
}
