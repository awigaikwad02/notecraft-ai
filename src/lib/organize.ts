/**
 * Source-based notes organizer — NOT an LLM.
 * Turns extracted text into structured notes with simple, explainable heuristics:
 *   headings      font size above body text, numbering ("2.1 …"), "Chapter …", ALL-CAPS lines
 *   key terms     word / two-word phrase frequency with stop-words removed
 *   definitions   sentences shaped like "X is / refers to / is defined as …" and "Term: …" lines
 *   key passages  sentences ranked by key-term density (a light TextRank-style score)
 *   study aids    flashcards and quiz questions built only from sentences in the document
 * Every passage keeps its page reference so the notes stay traceable to the source.
 */
import type { Extracted, Line } from './extract'
import type { Block, Flashcard, Notes, QuizQuestion, Section } from './types'

const STOP = new Set(
  `a about above after again against all also although am an and any are aren't as at be because been before being below between both but by can cannot could did do does doing down during each either else etc even ever every few for from further had has have having he her here hers herself him himself his how however i if in into is isn't it its itself just let like made make many may me might more most much must my myself near need no nor not now of off often on once one only or other others our ours ourselves out over own per perhaps rather really same see seen several shall she should since so some such than that the their theirs them themselves then there therefore these they this those though through thus to too toward under until up upon us use used uses using very via was we well were what whatever when where whether which while who whom whose why will with within without would yet you your yours yourself also first second third new one two three four five chapter section figure table page example examples called known include includes including different important however another based way ways part parts within because`.split(
    /\s+/,
  ),
)

/** Verbs that make a word pair a sentence fragment ("clouds form") rather than a term. */
const VERB = /\b(is|are|was|were|has|have|forms?|moves?|changes?|causes?|falls?|rises?|flows?|happens?|occurs?|becomes?|makes?|takes?|gives?|returns?|drives?|increases?|decreases?)\b/i

const BULLET = /^([•●▪◦‣\-–—*·]|\(?[a-z0-9]{1,2}[.)])\s+/i

export function organize(ex: Extracted, fileName: string): Notes {
  const title = prettyTitle(fileName)
  const pages = removeBoilerplate(ex.pages)

  // ---- body size & headings -------------------------------------------------
  const sizeWeight = new Map<number, number>()
  for (const p of pages) for (const l of p.lines) sizeWeight.set(round(l.size), (sizeWeight.get(round(l.size)) ?? 0) + l.text.length)
  const body = [...sizeWeight.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 12

  type RawSection = { heading: string; page: number; lines: { text: string; page: number }[] }
  const raw: RawSection[] = []
  let cur: RawSection | null = null
  for (const p of pages) {
    for (const l of p.lines) {
      if (isHeading(l, body, ex.kind)) {
        cur = { heading: cleanHeading(l.text), page: p.page, lines: [] }
        raw.push(cur)
      } else {
        if (!cur) {
          cur = { heading: '', page: p.page, lines: [] }
          raw.push(cur)
        }
        cur.lines.push({ text: l.text, page: p.page })
      }
    }
  }
  // merge sections that are too small into the previous one
  const merged: RawSection[] = []
  for (const s of raw) {
    const words = s.lines.reduce((n, l) => n + l.text.split(' ').length, 0)
    if (merged.length && words < 25) {
      const prev = merged[merged.length - 1]
      if (s.heading && !prev.heading) prev.heading = s.heading
      prev.lines.push(...s.lines)
    } else merged.push(s)
  }
  // no structure found → chunk by size
  let sectionsRaw = merged.filter((s) => s.lines.length)
  if (sectionsRaw.length <= 1 && sectionsRaw[0]) {
    const all = sectionsRaw[0].lines
    sectionsRaw = []
    for (let i = 0; i < all.length; i += 28) sectionsRaw.push({ heading: '', page: all[i].page, lines: all.slice(i, i + 28) })
  }

  // ---- paragraphs, bullets, sentences --------------------------------------
  type Sent = { text: string; page: number; sec: number; idx: number }
  const sections = sectionsRaw.map((s, si) => {
    const bullets: string[] = []
    const paras: { text: string; page: number }[] = []
    let buf = ''
    let bufPage = s.lines[0]?.page ?? 1
    let inBullet = false
    let prevLen = 0
    const fullLine = Math.max(...s.lines.map((l) => l.text.length)) * 0.75
    const flush = () => {
      if (buf.trim()) paras.push({ text: buf.trim(), page: bufPage })
      buf = ''
    }
    for (const l of s.lines) {
      if (BULLET.test(l.text)) {
        flush()
        bullets.push(l.text.replace(BULLET, '').trim())
        inBullet = true
        prevLen = l.text.length
        continue
      }
      // a bullet that wrapped onto this line: join it instead of losing the rest of the sentence
      const open = inBullet && !/[.!?]["')\]]?$/.test(bullets[bullets.length - 1])
      if (open && (/^[a-z(,]/.test(l.text) || prevLen >= fullLine)) {
        const last = bullets[bullets.length - 1]
        bullets[bullets.length - 1] = last.endsWith('-') ? last.slice(0, -1) + l.text : `${last} ${l.text}`
        prevLen = l.text.length
        continue
      }
      inBullet = false
      if (!buf) bufPage = l.page
      buf = buf.endsWith('-') ? buf.slice(0, -1) + l.text : buf ? `${buf} ${l.text}` : l.text
      if (/[.!?:]["')\]]?$/.test(l.text) && l.text.length < 55) flush()
    }
    flush()
    const sentences: Sent[] = []
    for (const p of paras) for (const t of splitSentences(p.text)) sentences.push({ text: t, page: p.page, sec: si, idx: sentences.length })
    return { heading: s.heading, page: s.page, bullets, sentences }
  })

  const allSentences = sections.flatMap((s) => s.sentences)
  const fullText = allSentences.map((s) => s.text).join(' ') + ' ' + sections.flatMap((s) => s.bullets).join(' ')
  const wordCount = fullText.split(/\s+/).filter(Boolean).length

  // ---- key terms -------------------------------------------------------------
  const terms = keyTerms(fullText, 14)
  const termWeight = new Map(terms.map((t, i) => [t.key, 1 + (terms.length - i) / terms.length]))

  const scoreSentence = (s: Sent) => {
    const lower = s.text.toLowerCase()
    let score = 0
    for (const [k, w] of termWeight) if (lower.includes(k)) score += w
    if (/\b(important|key|significant|main|therefore|thus|because|results? in|leads? to|means)\b/i.test(s.text)) score += 0.6
    const words = s.text.split(' ').length
    if (words < 7 || words > 55) score *= 0.4
    return score / Math.pow(words, 0.25)
  }

  // ---- definitions -----------------------------------------------------------
  const defs: { term: string; text: string; page: number; sec: number }[] = []
  const seenTerms = new Set<string>()
  const DEF = /^(?:An?\s+|The\s+)?([A-Za-z][\w'’\-]*(?:\s+[\w'’\-]+){0,4}?)\s*(?:\([^)]{1,30}\)\s*)?(?:is|are|refers to|is defined as|can be defined as|means|describes)\s+(.{12,260})$/
  for (const s of allSentences) {
    const m = s.text.match(DEF)
    if (!m) continue
    const term = m[1].trim()
    const key = term.toLowerCase()
    if (STOP.has(key) || /^(it|this|that|there|these|they|he|she|which|what|one|each)\b/i.test(term) || seenTerms.has(key)) continue
    if (term.split(' ').some((w) => STOP.has(w.toLowerCase()) && !['of', 'and'].includes(w.toLowerCase()))) continue
    seenTerms.add(key)
    defs.push({ term: capitalize(term), text: s.text, page: s.page, sec: s.sec })
  }
  for (const [si, sec] of sections.entries()) {
    for (const b of sec.bullets) {
      const m = b.match(/^([A-Z][\w'’\- ]{2,40})\s*[:–—-]\s+(.{12,240})$/)
      if (m && m[1].trim().split(/\s+/).length <= 4 && !VERB.test(m[1]) && !seenTerms.has(m[1].toLowerCase())) {
        seenTerms.add(m[1].toLowerCase())
        defs.push({ term: m[1].trim(), text: m[2].trim(), page: sec.page, sec: si })
      }
    }
  }

  // ---- build note sections ------------------------------------------------
  const boldTerms = (t: string) => {
    let out = t.replace(/\*/g, '')
    for (const term of terms.slice(0, 8)) {
      const re = new RegExp(`\\b(${escapeRe(term.display)})\\b`, 'i')
      out = out.replace(re, '**$1**')
    }
    return out
  }

  const noteSections: Section[] = sections.map((s, i) => {
    const ranked = [...s.sentences].sort((a, b) => scoreSentence(b) - scoreSentence(a))
    const keep = ranked.slice(0, Math.min(4, Math.max(2, Math.ceil(s.sentences.length / 6)))).sort((a, b) => a.idx - b.idx)
    const blocks: Block[] = []
    for (const d of defs.filter((d) => d.sec === i).slice(0, 4)) blocks.push({ type: 'definition', term: d.term, text: d.text })
    if (s.bullets.length) blocks.push({ type: 'list', items: s.bullets.slice(0, 10) })
    for (const k of keep) {
      if (blocks.some((b) => b.type === 'definition' && b.text === k.text)) continue
      blocks.push({ type: 'quote', text: boldTerms(k.text), source: `Page ${k.page}` })
    }
    const pagesSpan = [...new Set(s.sentences.map((x) => x.page))]
    const heading = s.heading || `Part ${i + 1}${terms[0] ? ` · ${topTermIn(s.sentences.map((x) => x.text).join(' '), terms) ?? ''}` : ''}`.replace(/ · $/, '')
    return {
      id: `s${i + 1}`,
      heading,
      blocks: blocks.length ? blocks : [{ type: 'p', text: s.sentences.slice(0, 3).map((x) => x.text).join(' ') }],
      sourceRef: pagesSpan.length > 1 ? `Pages ${pagesSpan[0]}–${pagesSpan[pagesSpan.length - 1]}` : `Page ${pagesSpan[0] ?? s.page}`,
    }
  })

  // ---- overview, concepts, takeaways -----------------------------------------
  const usedSentences = new Set<string>()
  const lines = [...allSentences, ...sections.flatMap((s) => s.bullets.map((text) => ({ text, page: s.page, sec: 0, idx: 0 })))]
  const keyConcepts = terms.slice(0, 6).map((t) => {
    // prefer a sentence that opens with the term, and never repeat one already used
    const opens = new RegExp(`^(an?|the)?\\s*${escapeRe(t.key)}\\b`, 'i')
    const best = lines
      .filter((s) => s.text.toLowerCase().includes(t.key))
      .sort((a, b) => Number(usedSentences.has(a.text)) - Number(usedSentences.has(b.text)) || Number(opens.test(b.text)) - Number(opens.test(a.text)) || scoreSentence(b) - scoreSentence(a))[0]
    if (best) usedSentences.add(best.text)
    return { term: capitalize(t.display), explanation: best ? truncate(best.text, 170) + ` (p. ${best.page})` : `Appears ${t.count} times in the document.` }
  })
  const takeaways = [...allSentences]
    .sort((a, b) => scoreSentence(b) - scoreSentence(a))
    .slice(0, 6)
    .sort((a, b) => a.idx - b.idx)
    .map((s) => `${truncate(s.text, 220)} (p. ${s.page})`)

  const pageCount = ex.pages.length
  const overview =
    `Organized from “${fileName}”: ${pageCount} ${ex.kind === 'pdf' ? 'page' : 'image'}${pageCount > 1 ? 's' : ''}, about ${wordCount.toLocaleString()} words. ` +
    `NoteCraft found ${noteSections.length} section${noteSections.length === 1 ? '' : 's'}, ${terms.length} recurring key terms and ${defs.length} definition-style sentence${defs.length === 1 ? '' : 's'}. ` +
    (terms.length ? `The most frequent themes are ${terms.slice(0, 3).map((t) => t.display).join(', ')}. ` : '') +
    `Passages below are quoted from the source with page references.`

  // ---- revision questions --------------------------------------------------
  const revisionQuestions = [
    ...defs.slice(0, 3).map((d) => `What is meant by “${d.term}”?`),
    ...noteSections.filter((s) => !s.heading.startsWith('Part ')).slice(0, 2).map((s) => `Summarize the main points of “${s.heading}”.`),
    ...terms.slice(0, 3).map((t) => `Explain the role of ${t.display} in this material, using an example from the text.`),
  ].slice(0, 6)

  // ---- flashcards -----------------------------------------------------------
  const flashcards: Flashcard[] = defs.slice(0, 8).map((d) => ({ front: d.term, back: truncate(d.text, 240) }))
  for (const s of [...allSentences].sort((a, b) => scoreSentence(b) - scoreSentence(a))) {
    if (flashcards.length >= 12) break
    const t = terms.find((t) => new RegExp(`\\b${escapeRe(t.display)}\\b`, 'i').test(s.text))
    if (!t || s.text.length > 240 || flashcards.some((f) => f.back.includes(s.text))) continue
    flashcards.push({ front: `Fill the gap: ${s.text.replace(new RegExp(`\\b${escapeRe(t.display)}\\b`, 'i'), '_____')}`, back: `${capitalize(t.display)}: “${s.text}” (p. ${s.page})` })
  }

  // ---- quiz -------------------------------------------------------------------
  const quiz: QuizQuestion[] = []
  const pool = [...new Set([...defs.map((d) => d.term), ...terms.map((t) => capitalize(t.display))])]
  for (const d of defs) {
    if (quiz.length >= 6 || pool.length < 4) break
    const desc = d.text.replace(new RegExp(escapeRe(d.term), 'ig'), '_____')
    quiz.push(mcq(`Which term matches this description from the text? “${truncate(desc, 200)}”`, d.term, pool, `The source (page ${d.page}) says: “${truncate(d.text, 200)}”`))
  }
  for (const s of [...allSentences].sort((a, b) => scoreSentence(b) - scoreSentence(a))) {
    if (quiz.length >= 6 || terms.length < 4) break
    const t = terms.find((t) => new RegExp(`\\b${escapeRe(t.display)}\\b`, 'i').test(s.text))
    if (!t || s.text.length > 230 || quiz.some((q) => q.explanation.includes(s.text))) continue
    quiz.push(
      mcq(
        `Complete the statement from the text: “${s.text.replace(new RegExp(`\\b${escapeRe(t.display)}\\b`, 'i'), '_____')}”`,
        capitalize(t.display),
        terms.map((x) => capitalize(x.display)),
        `Page ${s.page}: “${s.text}”`,
      ),
    )
  }

  const notesWords = noteSections.reduce((n, s) => n + JSON.stringify(s.blocks).split(' ').length, 0)
  return {
    id: `doc-${Date.now().toString(36)}`,
    title,
    subtitle: ex.kind === 'pdf' ? 'Organized from your PDF' : 'Organized from your images (OCR)',
    overview,
    readMinutes: Math.max(2, Math.round(notesWords / 200)),
    keyConcepts,
    sections: noteSections,
    takeaways,
    revisionQuestions,
    flashcards,
    quiz,
    sources: [`${fileName} (uploaded ${new Date().toLocaleDateString()})${ex.confidence !== undefined ? ` · OCR confidence ${ex.confidence}%` : ''}`],
    origin: 'organizer',
  }
}

// ---------------------------------------------------------------------------

function round(n: number) {
  return Math.round(n * 2) / 2
}

function isHeading(l: Line, body: number, kind: 'pdf' | 'image') {
  const t = l.text.trim()
  if (t.length < 3 || t.length > 90 || /[.,;]$/.test(t) || !/[A-Za-z]{3}/.test(t)) return false
  if (/^\d+$/.test(t)) return false
  const words = t.split(/\s+/).length
  if (/^(chapter|section|unit|part|lesson|module|topic)\s+[\dIVXivx]+\b/i.test(t)) return true
  if (/^\d{1,2}(\.\d{1,2}){0,2}\.?\s+[A-Z][^.]{2,70}$/.test(t) && words <= 10) return true
  if (kind === 'pdf' && l.size >= body * 1.18 && words <= 14) return true
  if (kind === 'image' && l.size >= body * 1.22 && words <= 10) return true
  // OCR has no font metadata: short Title Case lines are usually headings
  if (kind === 'image' && words <= 6 && t.split(/\s+/).every((w) => /^[A-Z0-9]/.test(w) || /^(of|and|the|in|on|for|to|a|an)$/.test(w))) return true
  if (t === t.toUpperCase() && /[A-Z]{3}/.test(t) && words <= 8 && t.length >= 5) return true
  return false
}

function cleanHeading(t: string) {
  const s = t.replace(/\s+/g, ' ').trim()
  return s === s.toUpperCase() ? s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()) : s
}

/** Remove running headers/footers and page numbers that repeat on many pages. */
function removeBoilerplate(pages: Extracted['pages']) {
  if (pages.length < 3) return pages.map((p) => ({ ...p, lines: p.lines.filter((l) => !/^(page\s*)?\d{1,4}(\s*(of|\/)\s*\d+)?$/i.test(l.text.trim())) }))
  const counts = new Map<string, number>()
  for (const p of pages) for (const t of new Set(p.lines.map((l) => norm(l.text)))) counts.set(t, (counts.get(t) ?? 0) + 1)
  return pages.map((p) => ({
    ...p,
    lines: p.lines.filter((l) => {
      const t = l.text.trim()
      if (/^(page\s*)?\d{1,4}(\s*(of|\/)\s*\d+)?$/i.test(t)) return false
      return (counts.get(norm(t)) ?? 0) < Math.max(3, pages.length * 0.5) || t.length > 80
    }),
  }))
}

function norm(t: string) {
  return t.toLowerCase().replace(/\d+/g, '#').replace(/\s+/g, ' ').trim()
}

function splitSentences(text: string) {
  return text
    .replace(/\s+/g, ' ')
    .replace(/\b(e\.g|i\.e|etc|vs|approx|Fig|Dr|Mr|Mrs|Ms|St|No)\./gi, (m) => m.replace('.', '§'))
    .split(/(?<=[.!?])\s+(?=[A-Z0-9“"(])/)
    .map((s) => s.replace(/§/g, '.').trim())
    .filter((s) => s.length > 20 && /[a-z]/.test(s))
}

function keyTerms(text: string, n: number) {
  const words = text.split(/[^A-Za-z'’\-]+/).filter(Boolean)
  const uni = new Map<string, { count: number; forms: Map<string, number> }>()
  const bi = new Map<string, { count: number; forms: Map<string, number> }>()
  const add = (m: typeof uni, key: string, form: string) => {
    const e = m.get(key) ?? { count: 0, forms: new Map() }
    e.count++
    e.forms.set(form, (e.forms.get(form) ?? 0) + 1)
    m.set(key, e)
  }
  for (let i = 0; i < words.length; i++) {
    const w = words[i].replace(/^['’\-]+|['’\-]+$/g, '')
    const lw = w.toLowerCase()
    if (lw.length < 4 || STOP.has(lw) || VERB.test(lw)) continue
    add(uni, lw, w)
    const nx = words[i + 1]?.replace(/^['’\-]+|['’\-]+$/g, '')
    if (nx && nx.length >= 3 && !STOP.has(nx.toLowerCase()) && !VERB.test(`${lw} ${nx}`)) add(bi, `${lw} ${nx.toLowerCase()}`, `${w} ${nx}`)
  }
  const cands: { key: string; display: string; count: number; score: number }[] = []
  const best = (forms: Map<string, number>) => {
    const sorted = [...forms.entries()].sort((a, b) => b[1] - a[1])
    // prefer the lowercase form unless the term is mostly capitalized (a name)
    const lower = sorted.find(([f]) => f === f.toLowerCase())
    return lower && lower[1] >= sorted[0][1] * 0.4 ? lower[0] : sorted[0][0]
  }
  for (const [k, e] of bi) if (e.count >= 2) cands.push({ key: k, display: best(e.forms), count: e.count, score: e.count * 2.6 })
  for (const [k, e] of uni) if (e.count >= 2) cands.push({ key: k, display: best(e.forms), count: e.count, score: e.count * (k.length > 7 ? 1.2 : 1) })
  cands.sort((a, b) => b.score - a.score)
  const out: typeof cands = []
  for (const c of cands) {
    if (out.length >= n) break
    // skip a single word already covered by a chosen phrase (and vice versa)
    if (out.some((o) => o.key.includes(c.key) || c.key.includes(o.key))) continue
    out.push(c)
  }
  return out
}

function topTermIn(text: string, terms: { key: string; display: string }[]) {
  const l = text.toLowerCase()
  const t = terms.find((t) => l.includes(t.key))
  return t ? capitalize(t.display) : null
}

function mcq(q: string, correct: string, pool: string[], explanation: string): QuizQuestion {
  const distractors = shuffle(pool.filter((p) => p.toLowerCase() !== correct.toLowerCase())).slice(0, 3)
  const options = shuffle([correct, ...distractors])
  return { q, options, answer: options.indexOf(correct), explanation }
}

function shuffle<T>(a: T[]) {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

function prettyTitle(fileName: string) {
  const base = fileName.replace(/\.[a-z0-9]+$/i, '').replace(/[_\-]+/g, ' ').trim()
  return base.charAt(0).toUpperCase() + base.slice(1)
}
const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const truncate = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s)
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
