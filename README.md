# NoteCraft: Intelligent Study Notes

**Turn complex study material into notes you'll actually understand.**

NoteCraft is a study-notes app that runs in the browser. Upload a text PDF or photos of printed pages, and it organizes them into structured notes with highlighted definitions, key passages, flashcards and a quiz. You can export the result as a formatted PDF or Markdown. It also includes three hand-built sample subjects to show what good study notes look like.

**[Live demo](https://avishkar-gaikwad.netlify.app/projects/notecraft-ai/)**

> Portfolio demonstration project. No AI API or API key is used. Sample subjects and the two sample upload files show **demo content prepared in advance**. Your own uploads are processed by a **rule-based organizer in the browser**, not an LLM.

![Landing page](docs/screenshots/landing-light.png)

## Features

| Area | What it does |
| --- | --- |
| **Landing page** | Hero with the "Start Studying" CTA, drag-and-drop upload, how it works, an interactive sample-notes preview (switch subject or chapter, flip a flashcard), feature highlights, and a "what's real in this demo" section. |
| **Upload workspace** | Accepts PDF, JPG and PNG. Shows image previews and progress for each stage. Explains rejected input clearly: unsupported formats, mixed uploads, password-protected or scanned PDFs, and low-confidence OCR. Includes one-click sample files (a textbook PDF and a photo of a page) that open **precomputed demo notes** instantly. |
| **PDF text extraction** | [PDF.js](https://mozilla.github.io/pdf.js/) reads the text layer, keeping font sizes for heading detection. It removes running headers, footers and page numbers. |
| **OCR for images** | [Tesseract.js](https://tesseract.projects.naptha.site/) runs fully locally. The worker, WASM core and English data are self-hosted, so no third-party CDN or API key is needed. |
| **Source-based notes organizer** | Detects headings (font size, numbering, "Chapter …", ALL CAPS), extracts key terms (frequency of words and two-word phrases), definition sentences ("X is / refers to …") and top-ranked passages. Every passage keeps its **page reference**. |
| **Sample subjects** | Biology (Cell Structure; Photosynthesis & Respiration), History (Industrial Revolution; Causes of WWI) and Computer Science (Big-O; Data Structures). Each chapter has an overview, key concepts, definitions, simple explanations, examples, formulas, comparison tables, takeaways, revision questions, 10 flashcards, a 6-question quiz and real references. |
| **Notes reader** | Chapter sidebar with completion ticks, an "on this page" scroll-spy, a reading-progress bar, highlighted definitions, formula blocks, tables and callouts. Three note styles: **Detailed**, **Quick summary** and **Exam revision**. |
| **Flashcards** | 3D flip animation, next and previous, Known / Needs review, a progress bar, shuffle, a "review pile" mode and keyboard shortcuts (Space, ← →). Progress is saved. |
| **Quizzes** | Multiple choice with instant correct/incorrect feedback, explanations, a score screen, best score and restart. |
| **Export** | **PDF** generated with jsPDF and an embedded Unicode font (renders CO₂, Θ, ⌈log₂ n⌉ correctly), with tinted definition and formula boxes, tables and page numbers. **Markdown** works in Notion, Obsidian and GitHub. |
| **Storage** | Organized documents, flashcard progress, quiz scores, reading progress and theme are kept in `localStorage`. No accounts, no database. |
| **Design** | Dark theme (#06131D / #102535 / #38BDF8) and light theme (#F5F5F0 / #FFFFFF / #145C46). Fraunces and Inter typography. Fully responsive, and respects `prefers-reduced-motion`. |

## Screenshots

| | |
| --- | --- |
| ![Reader](docs/screenshots/reader.png) | ![Dark reader](docs/screenshots/reader-dark-2.png) |
| ![Flashcard](docs/screenshots/flashcard-back.png) | ![Quiz](docs/screenshots/quiz.png) |
| ![Organized PDF](docs/screenshots/organized.png) | ![OCR result](docs/screenshots/ocr-result.png) |

## What is real and what is demo

| Content | How it's produced | Label in the app |
| --- | --- | --- |
| Sample subjects | Written in advance and bundled as TypeScript data (`src/content/`) | **Demo content** |
| Sample upload files | Notes prepared in advance for the two files in `public/samples` (`src/content/samples.ts`) | **Demo content** |
| Your own uploads | Rule-based organizer (`src/lib/organize.ts`) running in your browser | **Basic document organization** |

No AI API is called anywhere and no API key is needed.

## Architecture

```
                 ┌──────────── browser (static site) ────────────┐
 PDF ──► PDF.js text layer ─┐                                     │
                            ├─► organize.ts ─► Notes JSON ─► Reader / Flashcards / Quiz
 JPG/PNG ─► Tesseract OCR ──┘   (headings, terms,     │            │
            (self-hosted WASM)   definitions,         ├─► localStorage (library, progress)
                                 passages, cards)     └─► export.ts ─► PDF (jsPDF) / Markdown
 Sample subjects + sample-file notes (src/content/*.ts) ─► Reader
                 └────────────────────────────────────────────────┘
```

- One shared `Notes` schema (`src/lib/types.ts`) powers both demo and organized notes, so every feature works with every source.
- Heavy libraries (PDF.js, Tesseract, jsPDF and the fonts) are **lazy-loaded** only when used.
- A small History API router gives clean URLs (`/study/biology/cell-structure`, `/workspace`), with old `#/` links redirected. It is served at the domain root by default; build with `BASE_PATH=/sub/path/` to host under a sub-path. The included Netlify, Vercel and GitHub Pages configs serve `index.html` for unknown paths.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · Lucide · PDF.js · Tesseract.js · jsPDF

## Run locally

```bash
npm install
npm run dev        # copies OCR assets to public/ocr, then http://localhost:5173
npm run build      # → dist/
```

`scripts/make_samples.py` regenerates the sample upload files in `public/samples/` (needs Python with `reportlab` and `Pillow`).

## Deploy

- **Netlify:** import the repo. `netlify.toml` is included.
- **Vercel:** import the repo. `vercel.json` is included.
- **GitHub Pages:** in *Settings → Pages*, choose **GitHub Actions**. `.github/workflows/pages.yml` then deploys when you run it from the *Actions* tab.

## Limitations

- Scanned PDFs have no text layer. Upload the pages as images to use OCR.
- OCR is English-only and works best on clear photos of printed text. Handwriting is usually unreliable.
- The organizer selects and structures sentences from your document. It does not paraphrase or explain them the way an LLM would.

---

Built by [Avishkar Gaikwad](https://avishkar-gaikwad.netlify.app/).
