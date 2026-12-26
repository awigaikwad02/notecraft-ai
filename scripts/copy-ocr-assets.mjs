// Copies the Tesseract OCR worker, WASM core and English language data into
// public/ocr so OCR runs fully self-hosted (no third-party CDN at runtime).
// Only the SIMD + LSTM core is shipped: WASM SIMD is supported by every current browser.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'public', 'ocr')
mkdirSync(out, { recursive: true })

const files = [
  ['node_modules/tesseract.js/dist/worker.min.js', 'worker.min.js'],
  ['node_modules/tesseract.js-core/tesseract-core-simd-lstm.wasm.js', 'tesseract-core-simd-lstm.wasm.js'],
  ['node_modules/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz', 'eng.traineddata.gz'],
]
for (const [from, to] of files) {
  const dest = join(out, to)
  if (!existsSync(dest)) copyFileSync(join(root, from), dest)
}
console.log('OCR assets ready in public/ocr')
