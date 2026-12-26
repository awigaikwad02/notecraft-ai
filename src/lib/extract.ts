/**
 * Browser-side text extraction.
 *  - PDF: PDF.js reads the embedded text layer (keeps font sizes for heading detection).
 *  - Images: Tesseract.js OCR, self-hosted from /ocr (no API key, no external service).
 * Both libraries are loaded lazily so the landing page stays light.
 */

export interface Line {
  text: string
  size: number // font size (PDF) or line height (OCR); used for heading detection
}
export interface Page {
  page: number
  lines: Line[]
}
export interface Extracted {
  kind: 'pdf' | 'image'
  pages: Page[]
  confidence?: number // OCR mean confidence 0–100
}

export class ExtractError extends Error {}

export type Progress = (stage: string, pct: number) => void

export async function extractPdf(file: File, onProgress: Progress): Promise<Extracted> {
  onProgress('Loading PDF engine', 5)
  const pdfjs = await import('pdfjs-dist')
  const workerUrl = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default
  pdfjs.GlobalWorkerOptions.workerSrc = workerUrl

  let doc
  try {
    doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise
  } catch (e) {
    const msg = (e as Error).message || ''
    throw new ExtractError(/password/i.test(msg) ? 'This PDF is password-protected. Remove the password and try again.' : 'This file could not be read as a PDF. It may be damaged.')
  }

  const maxPages = Math.min(doc.numPages, 60)
  const pages: Page[] = []
  for (let i = 1; i <= maxPages; i++) {
    onProgress(`Reading page ${i} of ${maxPages}`, 10 + (i / maxPages) * 80)
    const page = await doc.getPage(i)
    const content = await page.getTextContent()
    // group text items into visual lines: items whose baselines are within ~40% of the font size share a line
    const items: { x: number; y: number; str: string; size: number }[] = []
    for (const item of content.items) {
      if (!('str' in item) || !item.str.trim()) continue
      const [, , , d, x, y] = item.transform as number[]
      items.push({ x, y, str: item.str, size: Math.round(Math.abs(d) * 10) / 10 || item.height })
    }
    items.sort((a, b) => b.y - a.y)
    const rows: { y: number; items: typeof items }[] = []
    for (const it of items) {
      const row = rows[rows.length - 1]
      if (row && Math.abs(row.y - it.y) <= Math.max(2, it.size * 0.4)) row.items.push(it)
      else rows.push({ y: it.y, items: [it] })
    }
    const lines = rows
      .map((r) => {
        r.items.sort((a, b) => a.x - b.x)
        return {
          text: r.items.map((i) => i.str).join(' ').replace(/\s+/g, ' ').trim(),
          size: Math.max(...r.items.map((i) => i.size)),
        }
      })
      .filter((l) => l.text)
    pages.push({ page: i, lines })
  }

  const chars = pages.reduce((s, p) => s + p.lines.reduce((t, l) => t + l.text.length, 0), 0)
  if (chars / maxPages < 40) {
    throw new ExtractError(
      'This PDF has little or no selectable text. It is probably a scanned document. Export the pages as JPG/PNG images and upload them, and NoteCraft will use OCR text recognition instead.',
    )
  }
  return { kind: 'pdf', pages }
}

export async function extractImages(files: File[], onProgress: Progress): Promise<Extracted> {
  onProgress('Loading text-recognition engine', 5)
  const { createWorker } = await import('tesseract.js')
  const base = new URL(`${import.meta.env.BASE_URL}ocr/`, window.location.origin).href
  let current = 0
  const worker = await createWorker('eng', 1, {
    workerPath: base + 'worker.min.js',
    corePath: base + 'tesseract-core-simd-lstm.wasm.js',
    langPath: base,
    gzip: true,
    logger: (m: { status: string; progress: number }) => {
      if (m.status === 'recognizing text') {
        onProgress(`Recognizing text in image ${current + 1} of ${files.length}`, 15 + ((current + m.progress) / files.length) * 80)
      } else if (current === 0) {
        onProgress(m.status.charAt(0).toUpperCase() + m.status.slice(1), 5 + m.progress * 10)
      }
    },
  })

  const pages: Page[] = []
  const confidences: number[] = []
  try {
    for (current = 0; current < files.length; current++) {
      const { data } = await worker.recognize(files[current], {}, { blocks: true })
      confidences.push(data.confidence)
      const lines: Line[] = []
      for (const block of data.blocks ?? []) {
        for (const para of block.paragraphs) {
          for (const line of para.lines) {
            const text = line.text.replace(/\s+/g, ' ').trim()
            if (text && line.confidence > 35) lines.push({ text, size: line.bbox.y1 - line.bbox.y0 })
          }
        }
      }
      if (!lines.length && data.text.trim()) {
        data.text.split('\n').forEach((t) => t.trim() && lines.push({ text: t.trim(), size: 12 }))
      }
      pages.push({ page: current + 1, lines })
    }
  } finally {
    await worker.terminate()
  }

  const confidence = Math.round(confidences.reduce((a, b) => a + b, 0) / Math.max(1, confidences.length))
  const chars = pages.reduce((s, p) => s + p.lines.reduce((t, l) => t + l.text.length, 0), 0)
  if (chars < 80) {
    throw new ExtractError(
      `Very little text could be recognized (confidence ${confidence}%). OCR works best on clear, well-lit photos of printed text. Handwriting and low-contrast images are often unreadable.`,
    )
  }
  return { kind: 'image', pages, confidence }
}
