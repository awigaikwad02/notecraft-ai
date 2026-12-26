/** A block of note content inside a section. */
export type Block =
  | { type: 'p'; text: string } // paragraph; supports **bold** and *italic* inline markup
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'definition'; term: string; text: string }
  | { type: 'formula'; label: string; expr: string; note?: string } // expr is plain text, e.g. "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂"
  | { type: 'callout'; tone: 'tip' | 'example' | 'warning'; title: string; text: string }
  | { type: 'table'; title?: string; headers: string[]; rows: string[][] }
  | { type: 'quote'; text: string; source?: string } // used for source passages from uploaded documents

export interface Section {
  id: string
  heading: string
  /** "Simple explanation" for the section — plain-language, 1–3 sentences. */
  simple?: string
  blocks: Block[]
  /** e.g. "Page 3" for uploaded documents */
  sourceRef?: string
}

export interface Flashcard {
  front: string
  back: string
}

export interface QuizQuestion {
  q: string
  options: string[] // exactly 4
  answer: number // index into options
  explanation: string
}

export interface Notes {
  id: string
  title: string
  subtitle?: string
  overview: string
  readMinutes: number
  keyConcepts: { term: string; explanation: string }[]
  sections: Section[]
  comparison?: { title: string; headers: string[]; rows: string[][] }
  takeaways: string[]
  revisionQuestions: string[]
  flashcards: Flashcard[]
  quiz: QuizQuestion[]
  sources: string[]
  /** how these notes were produced — shown to the user */
  origin: 'demo' | 'organizer'
}

export interface Subject {
  id: string
  name: string
  tagline: string
  chapters: Notes[]
}
