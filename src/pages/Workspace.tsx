import { useEffect, useRef, useState } from 'react'
import { AlertCircle, FileImage, FileText, Loader2, ScanText, ShieldCheck, Trash2, UploadCloud, X } from 'lucide-react'
import { extractImages, extractPdf, ExtractError, type Extracted } from '../lib/extract'
import { organize } from '../lib/organize'
import { useLibrary } from '../lib/store'
import { go } from '../lib/router'
import { to } from '../lib/nav'
import { sampleFiles, type SampleFile } from '../content/samples'

/** Files dropped on the landing page are handed over through this module variable. */
let pending: File[] | null = null
export const handOff = (files: File[]) => {
  pending = files
  go({ name: 'workspace' })
}

const IMAGE_TYPES = ['image/jpeg', 'image/png']
const MAX_PDF_MB = 25
const MAX_IMAGES = 10

export function validate(files: File[]): string | null {
  if (!files.length) return null
  const pdfs = files.filter((f) => f.type === 'application/pdf' || /\.pdf$/i.test(f.name))
  const imgs = files.filter((f) => IMAGE_TYPES.includes(f.type) || /\.(jpe?g|png)$/i.test(f.name))
  const other = files.filter((f) => !pdfs.includes(f) && !imgs.includes(f))
  if (other.length) return `“${other[0].name}” is not supported. Upload a PDF, or JPG/PNG images. Word documents, HEIC photos and slides are not supported yet; export them to PDF or JPG first.`
  if (pdfs.length > 1 || (pdfs.length && imgs.length)) return 'Upload one PDF at a time, or a set of images. Mixing PDFs and images is not supported.'
  if (pdfs[0] && pdfs[0].size > MAX_PDF_MB * 1024 * 1024) return `This PDF is larger than ${MAX_PDF_MB} MB. Try uploading a single chapter.`
  if (imgs.length > MAX_IMAGES) return `Upload up to ${MAX_IMAGES} images at a time.`
  return null
}

export default function Workspace() {
  const [library, setLibrary] = useLibrary()
  const [files, setFiles] = useState<File[]>(() => {
    const f = pending ?? []
    pending = null
    return f
  })
  const [error, setError] = useState<string | null>(() => validate(files))
  const [busy, setBusy] = useState<{ stage: string; pct: number } | null>(null)
  const [drag, setDrag] = useState(false)
  const [previews, setPreviews] = useState<string[]>([])
  const [sample, setSample] = useState<SampleFile | null>(null)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const urls = files.filter((f) => f.type.startsWith('image/')).map((f) => URL.createObjectURL(f))
    setPreviews(urls)
    return () => urls.forEach(URL.revokeObjectURL)
  }, [files])

  const pick = (list: FileList | File[] | null) => {
    setSample(null)
    const arr = Array.from(list ?? [])
    const err = validate(arr)
    setError(err)
    setFiles(err ? [] : arr)
  }

  const loadSample = async (s: SampleFile) => {
    const blob = await (await fetch(s.path)).blob()
    pick([new File([blob], s.fileName, { type: s.type })])
    setSample(s)
  }

  /** Sample files open their precomputed demo notes instead of being processed live. */
  const openSample = async (s: SampleFile) => {
    setError(null)
    const steps = s.kind === 'pdf' ? ['Reading the sample PDF', 'Loading prepared notes'] : ['Reading the sample photo', 'Loading prepared notes']
    for (const [i, stage] of steps.entries()) {
      setBusy({ stage, pct: 35 + i * 50 })
      await new Promise((r) => setTimeout(r, 450))
    }
    setLibrary((l) => [{ notes: s.notes, fileName: s.fileName, kind: s.kind, pages: s.pages, createdAt: Date.now() }, ...l.filter((d) => d.notes.id !== s.notes.id)])
    go({ name: 'doc', id: s.notes.id, tab: 'notes', style: 'detailed' })
  }

  const process = async () => {
    if (!files.length) return
    if (sample) return openSample(sample)
    setError(null)
    const isPdf = files[0].type === 'application/pdf' || /\.pdf$/i.test(files[0].name)
    const progress = (stage: string, pct: number) => setBusy({ stage, pct })
    try {
      progress('Starting', 2)
      const ex: Extracted = isPdf ? await extractPdf(files[0], progress) : await extractImages(files, progress)
      progress('Organizing notes', 96)
      const name = isPdf ? files[0].name : files.length > 1 ? `${files[0].name.replace(/\.[^.]+$/, '')} (+${files.length - 1} images)` : files[0].name
      const notes = organize(ex, name)
      const ok = setLibrary((l) => [{ notes, fileName: name, kind: ex.kind, pages: ex.pages.length, createdAt: Date.now(), confidence: ex.confidence }, ...l])
      if (!ok) {
        setError('Your browser storage is full. Delete some saved documents below and try again.')
        setBusy(null)
        return
      }
      go({ name: 'doc', id: notes.id, tab: 'notes', style: 'detailed' })
    } catch (e) {
      setError(e instanceof ExtractError ? e.message : 'Something went wrong while reading this file. It may be damaged or in an unusual format.')
      console.error(e)
      setBusy(null)
    }
  }

  const isPdf = files[0] && (files[0].type === 'application/pdf' || /\.pdf$/i.test(files[0].name))

  return (
    <div className="mx-auto max-w-5xl px-4 pb-20 sm:px-6">
      <div className="rise">
        <p className="text-sm font-semibold tracking-wider text-accent uppercase">Upload workspace</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">Turn your material into organized notes</h1>
        <p className="mt-3 max-w-2xl text-ink-2">
          Upload a text-based PDF, or photos and scans of printed pages. Everything runs in your browser. Files are never uploaded to a server.
        </p>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDrag(true)
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDrag(false)
          pick(e.dataTransfer.files)
        }}
        className={`card mt-8 border-2 border-dashed p-6 transition sm:p-10 ${drag ? 'border-accent bg-accent-soft' : 'border-line'}`}
      >
        {!files.length && !busy && (
          <div className="flex flex-col items-center text-center">
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-accent-soft text-accent">
              <UploadCloud size={30} />
            </div>
            <h2 className="mt-4 font-serif text-xl font-semibold">Drop your study material here</h2>
            <p className="mt-1 text-sm text-ink-3">PDF (up to {MAX_PDF_MB} MB) · JPG or PNG (up to {MAX_IMAGES} images)</p>
            <button onClick={() => input.current?.click()} className="mt-5 rounded-xl bg-accent px-5 py-3 font-semibold text-accent-ink transition hover:opacity-90">
              Choose files
            </button>
            <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm">
              <span className="text-ink-3">No file handy? Try a sample:</span>
              {sampleFiles.map((s, i) => (
                <span key={s.id} className="contents">
                  {i > 0 && <span className="text-ink-3">·</span>}
                  <button onClick={() => loadSample(s)} className="font-medium text-accent hover:underline">
                    {s.label}
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}
        <input ref={input} type="file" accept=".pdf,application/pdf,image/jpeg,image/png" multiple hidden onChange={(e) => pick(e.target.files)} />

        {files.length > 0 && !busy && (
          <div className="fade">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">{isPdf ? 'PDF ready' : `${files.length} image${files.length > 1 ? 's' : ''} ready`}</h2>
              <button onClick={() => setFiles([])} className="flex items-center gap-1 text-sm text-ink-3 hover:text-ink">
                <X size={15} /> Clear
              </button>
            </div>
            {isPdf ? (
              <div className="mt-4 flex items-center gap-4 rounded-xl border border-line bg-soft p-4">
                <div className="grid h-14 w-11 place-items-center rounded-md bg-rose-500/15 text-rose-700">
                  <FileText size={22} />
                </div>
                <div className="min-w-0">
                  <div className="truncate font-medium">{files[0].name}</div>
                  <div className="text-sm text-ink-3">{(files[0].size / 1024).toFixed(0)} KB · text will be read with PDF.js</div>
                </div>
              </div>
            ) : (
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {previews.map((u, i) => (
                  <figure key={u} className="overflow-hidden rounded-xl border border-line bg-soft">
                    <img src={u} alt={`Preview of ${files[i]?.name}`} className="aspect-[3/4] w-full object-cover" />
                    <figcaption className="truncate px-2 py-1.5 text-xs text-ink-3">{files[i]?.name}</figcaption>
                  </figure>
                ))}
              </div>
            )}
            {sample && (
              <p className="mt-4 flex gap-2 rounded-lg bg-sky-500/10 p-3 text-sm text-sky-800 dark:text-sky-300">
                <ShieldCheck size={16} className="mt-0.5 shrink-0" />
                This is a NoteCraft sample file. It opens notes prepared in advance for the demo, so you can see the full result instantly. Your own files are organized live in your browser.
              </p>
            )}
            {!isPdf && !sample && (
              <p className="mt-4 flex gap-2 rounded-lg bg-amber-500/10 p-3 text-sm text-amber-800 dark:text-amber-300">
                <ScanText size={16} className="mt-0.5 shrink-0" />
                Text recognition (OCR) works best on clear, evenly lit photos of printed text. Handwriting and blurry images often produce unreliable results. The first run downloads about 7 MB of recognition data.
              </p>
            )}
            <button onClick={process} className="mt-6 w-full rounded-xl bg-accent py-3.5 font-semibold text-accent-ink transition hover:opacity-90">
              Organize into notes
            </button>
          </div>
        )}

        {busy && (
          <div className="fade flex flex-col items-center py-6 text-center">
            <Loader2 className="animate-spin text-accent" size={34} />
            <div className="mt-4 font-semibold">{busy.stage}…</div>
            <div className="mt-4 h-2 w-full max-w-md overflow-hidden rounded-full bg-soft">
              <div className="h-full rounded-full bg-accent transition-all duration-300" style={{ width: `${busy.pct}%` }} />
            </div>
            <div className="mt-2 font-mono text-xs text-ink-3">{Math.round(busy.pct)}%</div>
          </div>
        )}
      </div>

      {error && (
        <div role="alert" className="fade mt-4 flex gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-800 dark:text-rose-300">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <div>
            <div className="font-semibold">We couldn’t process that</div>
            <div className="mt-0.5">{error}</div>
          </div>
        </div>
      )}

      <div className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
        {[
          { icon: FileText, t: 'Text PDFs', d: 'Text is read directly from the file. Headings, key terms, definitions and key passages are kept with page references.' },
          { icon: FileImage, t: 'Photos and scans', d: 'Printed pages are read with Tesseract OCR running locally. Scanned PDFs need to be uploaded as images.' },
          { icon: ShieldCheck, t: 'Try the samples', d: 'The sample PDF and photo open prepared demo notes instantly. Your own files are organized by rule-based heuristics in your browser.' },
        ].map((x) => (
          <div key={x.t} className="rounded-xl border border-line p-4">
            <x.icon size={18} className="text-accent" />
            <div className="mt-2 font-semibold">{x.t}</div>
            <p className="mt-1 leading-relaxed text-ink-3">{x.d}</p>
          </div>
        ))}
      </div>

      <section className="mt-12">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-2xl font-semibold">My documents</h2>
          <span className="text-sm text-ink-3">Saved in this browser</span>
        </div>
        {library.length === 0 ? (
          <p className="mt-4 rounded-xl border border-line bg-card p-6 text-center text-ink-3">
            No documents yet. Your organized notes will appear here. Meanwhile, explore the{' '}
            <a href={to('study/biology')} className="font-medium text-accent hover:underline">
              sample notes
            </a>
            .
          </p>
        ) : (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {library.map((d) => (
              <li key={d.notes.id} className="card group flex items-center gap-4 p-4 transition hover:border-accent">
                <a href={to(`doc/${d.notes.id}`)} className="flex min-w-0 flex-1 items-center gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">{d.kind === 'pdf' ? <FileText size={20} /> : <FileImage size={20} />}</div>
                  <div className="min-w-0">
                    <div className="truncate font-medium group-hover:text-accent">{d.notes.title}</div>
                    <div className="text-xs text-ink-3">
                      {d.pages} {d.kind === 'pdf' ? 'page' : 'image'}
                      {d.pages > 1 ? 's' : ''} · {d.notes.sections.length} sections · {d.notes.flashcards.length} cards
                      {d.confidence !== undefined ? ` · OCR ${d.confidence}%` : ''}
                    </div>
                  </div>
                </a>
                <button onClick={() => setLibrary((l) => l.filter((x) => x.notes.id !== d.notes.id))} className="rounded-lg p-2 text-ink-3 hover:bg-soft hover:text-rose-500" aria-label={`Delete ${d.notes.title}`}>
                  <Trash2 size={16} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
