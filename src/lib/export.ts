import type { Block, Notes } from './types'

const ORIGIN_LABEL: Record<Notes['origin'], string> = {
  demo: 'Demo content: precomputed sample notes',
  organizer: 'Source-based organization of your document (rule-based, generated in the browser)',
}

const plain = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*(.+?)\*/g, '$1')

function download(blob: Blob, name: string) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

export const fileSlug = (n: Notes) => n.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'notes'

// ---------------------------------------------------------------- Markdown

function mdTable(headers: string[], rows: string[][]) {
  const esc = (c: string) => c.replace(/\|/g, '\\|')
  return [`| ${headers.map(esc).join(' | ')} |`, `| ${headers.map(() => '---').join(' | ')} |`, ...rows.map((r) => `| ${r.map(esc).join(' | ')} |`)].join('\n')
}

function mdBlock(b: Block): string {
  switch (b.type) {
    case 'p':
      return b.text
    case 'list':
      return b.items.map((i, n) => (b.ordered ? `${n + 1}. ${i}` : `- ${i}`)).join('\n')
    case 'definition':
      return `> **${b.term}**: ${b.text}`
    case 'formula':
      return `**${b.label}**\n\n\`\`\`\n${b.expr}\n\`\`\`${b.note ? `\n\n_${b.note}_` : ''}`
    case 'callout':
      return `> **${b.tone === 'example' ? 'Example' : b.tone === 'tip' ? 'Tip' : 'Note'}: ${b.title}.** ${b.text}`
    case 'table':
      return `${b.title ? `**${b.title}**\n\n` : ''}${mdTable(b.headers, b.rows)}`
    case 'quote':
      return `> ${b.text}${b.source ? ` _(${b.source})_` : ''}`
  }
}

export function toMarkdown(n: Notes) {
  const out: string[] = [`# ${n.title}`]
  if (n.subtitle) out.push(`_${n.subtitle}_`)
  out.push(`> ${ORIGIN_LABEL[n.origin]} · Exported from NoteCraft`, '## Overview', n.overview)
  if (n.keyConcepts.length) out.push('## Key concepts', n.keyConcepts.map((k) => `- **${k.term}**: ${k.explanation}`).join('\n'))
  for (const s of n.sections) {
    out.push(`## ${s.heading}${s.sourceRef ? ` _(${s.sourceRef})_` : ''}`)
    if (s.simple) out.push(`> **In simple terms:** ${s.simple}`)
    for (const b of s.blocks) out.push(mdBlock(b))
  }
  if (n.comparison) out.push(`## ${n.comparison.title}`, mdTable(n.comparison.headers, n.comparison.rows))
  if (n.takeaways.length) out.push('## Key takeaways', n.takeaways.map((t) => `- ${t}`).join('\n'))
  if (n.revisionQuestions.length) out.push('## Revision questions', n.revisionQuestions.map((q, i) => `${i + 1}. ${q}`).join('\n'))
  if (n.flashcards.length) out.push('## Flashcards', n.flashcards.map((f) => `**Q:** ${f.front}  \n**A:** ${f.back}`).join('\n\n'))
  if (n.quiz.length)
    out.push(
      '## Practice quiz',
      n.quiz
        .map((q, i) => `**${i + 1}. ${q.q}**\n\n${q.options.map((o, j) => `- ${String.fromCharCode(65 + j)}) ${o}`).join('\n')}\n\n_Answer: ${String.fromCharCode(65 + q.answer)}. ${q.explanation}_`)
        .join('\n\n'),
    )
  if (n.sources.length) out.push('## Sources', n.sources.map((s) => `- ${s}`).join('\n'))
  return out.join('\n\n') + '\n'
}

export function downloadMarkdown(n: Notes) {
  download(new Blob([toMarkdown(n)], { type: 'text/markdown;charset=utf-8' }), `${fileSlug(n)}.md`)
}

// ---------------------------------------------------------------- PDF

const FALLBACK: Record<string, string> = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', '→': '->', '⇒': '=>', '≤': '<=', '≥': '>=', '⌈': 'ceil(', '⌉': ')', '⌊': 'floor(', '⌋': ')', '’': "'", '“': '"', '”': '"' }

async function toBase64(url: string) {
  const buf = await (await fetch(url)).arrayBuffer()
  let s = ''
  const bytes = new Uint8Array(buf)
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return btoa(s)
}

export async function downloadPdf(n: Notes) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })

  // Unicode font (subscripts, arrows, maths symbols); falls back to Helvetica + ASCII
  let font = 'helvetica'
  let mono = 'courier'
  let fix = (s: string) => s.replace(/[₀-₉→⇒≤≥⌈⌉⌊⌋’“”]/g, (c) => FALLBACK[c] ?? c)
  try {
    const [reg, bold, monoUrl] = await Promise.all([
      import('dejavu-fonts-ttf/ttf/DejaVuSans.ttf?url'),
      import('dejavu-fonts-ttf/ttf/DejaVuSans-Bold.ttf?url'),
      import('dejavu-fonts-ttf/ttf/DejaVuSansMono.ttf?url'),
    ])
    const [r, b, m] = await Promise.all([toBase64(reg.default), toBase64(bold.default), toBase64(monoUrl.default)])
    doc.addFileToVFS('DejaVuSans.ttf', r)
    doc.addFont('DejaVuSans.ttf', 'DejaVu', 'normal')
    doc.addFileToVFS('DejaVuSans-Bold.ttf', b)
    doc.addFont('DejaVuSans-Bold.ttf', 'DejaVu', 'bold')
    doc.addFileToVFS('DejaVuSansMono.ttf', m)
    doc.addFont('DejaVuSansMono.ttf', 'DejaVuMono', 'normal')
    font = 'DejaVu'
    mono = 'DejaVuMono'
    fix = (s) => s
  } catch {
    /* keep built-in fonts */
  }

  const W = 210
  const M = 18
  const CW = W - M * 2
  const GREEN: [number, number, number] = [20, 92, 70]
  const INK: [number, number, number] = [20, 37, 31]
  const MUTED: [number, number, number] = [107, 122, 115]
  let y = M

  let measuring = false
  const ensure = (h: number) => {
    if (measuring) return
    if (y + h > 297 - M - 6) {
      doc.addPage()
      y = M
    }
  }
  const text = (s: string, size: number, opts: { bold?: boolean; color?: [number, number, number]; indent?: number; gap?: number; family?: string; width?: number } = {}) => {
    doc.setFont(opts.family ?? font, opts.bold ? 'bold' : 'normal')
    doc.setFontSize(size)
    doc.setTextColor(...(opts.color ?? INK))
    const lines = doc.splitTextToSize(fix(plain(s)), opts.width ?? CW - (opts.indent ?? 0)) as string[]
    const lh = size * 0.42
    for (const line of lines) {
      ensure(lh)
      if (!measuring) doc.text(line, M + (opts.indent ?? 0), y + lh * 0.8)
      y += lh
    }
    y += opts.gap ?? 2
  }
  const heading = (s: string, size = 14) => {
    ensure(34) // keep a heading together with the start of its content
    y += 4
    text(s, size, { bold: true, color: GREEN, gap: 1 })
    doc.setDrawColor(226, 226, 216)
    doc.line(M, y, W - M, y)
    y += 4
  }
  /** Measure the content first, then paint the tinted box and the text once. */
  const boxed = (draw: () => void, fill: [number, number, number], bar: [number, number, number]) => {
    const y0 = y
    measuring = true
    y += 3
    draw()
    const h = y - y0 + 1
    measuring = false
    y = y0
    const fits = h < 297 - M * 2 - 6
    if (fits) {
      ensure(h)
      doc.setFillColor(...fill)
      doc.rect(M, y, CW, h, 'F')
      doc.setFillColor(...bar)
      doc.rect(M, y, 1.2, h, 'F')
    }
    y += 3
    draw()
    y += 4
  }
  const table = (headers: string[], rows: string[][]) => {
    const cols = headers.length
    const cw = CW / cols
    const draw = (cells: string[], header: boolean) => {
      doc.setFont(font, header ? 'bold' : 'normal')
      doc.setFontSize(8.5)
      const wrapped = cells.map((c) => doc.splitTextToSize(fix(plain(c)), cw - 4) as string[])
      const h = Math.max(...wrapped.map((w) => w.length)) * 3.7 + 3.4
      ensure(h)
      if (header) {
        doc.setFillColor(227, 239, 233)
        doc.rect(M, y, CW, h, 'F')
      }
      doc.setDrawColor(226, 226, 216)
      doc.rect(M, y, CW, h)
      wrapped.forEach((w, i) => {
        doc.setTextColor(...(header ? GREEN : INK))
        w.forEach((line, j) => doc.text(line, M + i * cw + 2, y + 4.4 + j * 3.7))
        if (i) doc.line(M + i * cw, y, M + i * cw, y + h)
      })
      y += h
    }
    draw(headers, true)
    rows.forEach((r) => draw(r, false))
    y += 4
  }

  // title block
  doc.setFillColor(...GREEN)
  doc.rect(0, 0, W, 4, 'F')
  y = 14
  text('NOTECRAFT', 8, { bold: true, color: MUTED, gap: 1 })
  text(n.title, 22, { bold: true, gap: 1 })
  if (n.subtitle) text(n.subtitle, 11, { color: MUTED, gap: 2 })
  text(`${ORIGIN_LABEL[n.origin]} · ${n.readMinutes} min read`, 8.5, { color: MUTED, gap: 4 })

  heading('Overview')
  text(n.overview, 10.5, { gap: 3 })

  if (n.keyConcepts.length) {
    heading('Key concepts')
    for (const k of n.keyConcepts) {
      text(k.term, 10.5, { bold: true, gap: 0.5 })
      text(k.explanation, 10, { color: [63, 80, 73], gap: 2.5 })
    }
  }

  for (const s of n.sections) {
    heading(s.heading + (s.sourceRef ? `  (${s.sourceRef})` : ''))
    if (s.simple) boxed(() => text(`In simple terms: ${s.simple}`, 10, { indent: 4, width: CW - 8, gap: 0 }), [240, 247, 244], GREEN)
    for (const b of s.blocks) {
      switch (b.type) {
        case 'p':
          text(b.text, 10.5, { gap: 3 })
          break
        case 'list':
          b.items.forEach((it, i) => {
            const bullet = b.ordered ? `${i + 1}.` : '•'
            ensure(5)
            doc.setFont(font, 'normal')
            doc.setFontSize(10.5)
            doc.setTextColor(...GREEN)
            doc.text(bullet, M + 1, y + 3.6)
            text(it, 10.5, { indent: 6, gap: 1.2 })
          })
          y += 2
          break
        case 'definition':
          boxed(
            () => {
              text(b.term, 10.5, { bold: true, indent: 4, width: CW - 8, gap: 0.5, color: GREEN })
              text(b.text, 10, { indent: 4, width: CW - 8, gap: 0 })
            },
            [255, 248, 214],
            [217, 164, 6],
          )
          break
        case 'formula':
          boxed(
            () => {
              text(b.label, 9, { bold: true, indent: 4, width: CW - 8, gap: 1, color: MUTED })
              text(b.expr, 11, { indent: 4, width: CW - 8, gap: b.note ? 1 : 0, family: mono })
              if (b.note) text(b.note, 9, { indent: 4, width: CW - 8, gap: 0, color: MUTED })
            },
            [243, 244, 246],
            [100, 116, 139],
          )
          break
        case 'callout':
          boxed(
            () => {
              text(`${b.tone === 'example' ? 'Example' : b.tone === 'tip' ? 'Tip' : 'Note'}: ${b.title}`, 10, { bold: true, indent: 4, width: CW - 8, gap: 0.5 })
              text(b.text, 10, { indent: 4, width: CW - 8, gap: 0 })
            },
            [235, 246, 252],
            [56, 189, 248],
          )
          break
        case 'table':
          if (b.title) text(b.title, 10, { bold: true, gap: 1.5 })
          table(b.headers, b.rows)
          break
        case 'quote':
          boxed(() => text(`“${b.text}”${b.source ? `  (${b.source})` : ''}`, 10, { indent: 4, width: CW - 8, gap: 0 }), [247, 247, 242], [160, 160, 150])
          break
      }
    }
  }

  if (n.comparison) {
    heading(n.comparison.title)
    table(n.comparison.headers, n.comparison.rows)
  }
  if (n.takeaways.length) {
    heading('Key takeaways')
    n.takeaways.forEach((t) => text(`•  ${t}`, 10.5, { gap: 1.5 }))
  }
  if (n.revisionQuestions.length) {
    heading('Revision questions')
    n.revisionQuestions.forEach((q, i) => text(`${i + 1}. ${q}`, 10.5, { gap: 1.5 }))
  }
  if (n.quiz.length) {
    heading('Practice quiz')
    n.quiz.forEach((q, i) => {
      text(`${i + 1}. ${q.q}`, 10.5, { bold: true, gap: 1 })
      q.options.forEach((o, j) => text(`${String.fromCharCode(65 + j)}) ${o}`, 10, { indent: 5, gap: 0.5 }))
      text(`Answer: ${String.fromCharCode(65 + q.answer)}. ${q.explanation}`, 9, { indent: 5, color: MUTED, gap: 3 })
    })
  }
  if (n.sources.length) {
    heading('Sources')
    n.sources.forEach((s) => text(`• ${s}`, 9.5, { gap: 1 }))
  }

  // footer on every page
  const pages = doc.getNumberOfPages()
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i)
    doc.setFont(font, 'normal')
    doc.setFontSize(7.5)
    doc.setTextColor(...MUTED)
    doc.text(fix(`${n.title} · NoteCraft`), M, 297 - 9)
    doc.text(`${i} / ${pages}`, W - M, 297 - 9, { align: 'right' })
  }
  doc.save(`${fileSlug(n)}.pdf`)
}
