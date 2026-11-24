// Reads the words of a scanned PDF page (an image with no text layer) in the browser, with
// where each word sits on the page, so FileViewer can highlight a custom field's passage on a
// scan the same way it does on a normal PDF (legal-repository-field.r.a-click-highlights-the-
// source-passage; LB-905). The server's own scan reading keeps no text and no positions
// (actor.ocr keeps nothing once the check is done), so the viewer reads the page again itself.
//
// Everything stays in the browser: the page is drawn to a canvas and read by tesseract.js in a
// Web Worker. Its worker script, engine and English model are bundled with the app (Vite
// `?url`), never fetched from a CDN, so the page's image goes nowhere and the app's
// Content-Security-Policy needs no outside host. All of it is loaded only the first time a
// scanned page is searched.

import type { PDFPageProxy } from 'pdfjs-dist'
import type { Worker as OcrWorker } from 'tesseract.js'
// eslint-disable-next-line import/default -- Vite's `?url` returns the file's URL as the default export
import ocrWorkerUrl from 'tesseract.js/dist/worker.min.js?url'
// eslint-disable-next-line import/default -- Vite's `?url` returns the file's URL as the default export
import ocrCoreSimdUrl from 'tesseract.js-core/tesseract-core-simd-lstm.wasm.js?url'
// eslint-disable-next-line import/default -- Vite's `?url` returns the file's URL as the default export
import ocrCoreUrl from 'tesseract.js-core/tesseract-core-lstm.wasm.js?url'
// kept under its own name in the build (vite.config.ts `assetFileNames`): tesseract.js asks for
// a folder and adds "eng.traineddata.gz" to it itself
// eslint-disable-next-line import/default -- Vite's `?url` returns the file's URL as the default export
import engModelUrl from '@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz?url'

/** One word read from a scanned page. Its box is in fractions of the page's width and height
 * (0–1), so it can be drawn over the page at any zoom. `line` numbers the words' lines in
 * reading order, so a highlight can draw one box per line rather than one per word. */
export interface OcrWord {
  text: string
  line: number
  left: number
  top: number
  right: number
  bottom: number
}

/** A box to draw over a page, in fractions of the page's width and height (0–1). */
export interface PageRect {
  left: number
  top: number
  width: number
  height: number
}

// A page with less text than this in its own text layer is treated as a scan. A scan can still
// carry a few characters (a page number or a stamp added after scanning), never a full page.
const SCAN_TEXT_LIMIT = 100

/** Whether a page's own text-layer strings are too few to be real text — a scan. */
export function looksScanned(items: string[]): boolean {
  return items.join('').replace(/\s+/g, '').length < SCAN_TEXT_LIMIT
}

// pdf.js draws the page at this many pixels per PDF point for reading: about 216 dpi, enough
// for tesseract to read contract-size text without the canvas growing too large.
const READ_SCALE = 3

// the smallest wasm module that uses a SIMD instruction — validates only where SIMD works
// (the same probe as wasm-feature-detect's `simd()`)
const SIMD_PROBE = new Uint8Array([
  0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11,
])

function absolute(url: string): string {
  return new URL(url, document.baseURI).href
}

/** Starts a tesseract.js worker for English with every file served from the app itself. */
export async function createScanReader(): Promise<OcrWorker> {
  const { createWorker, OEM } = await import('tesseract.js')
  const simd = typeof WebAssembly !== 'undefined' && WebAssembly.validate(SIMD_PROBE)
  const model = absolute(engModelUrl)
  return createWorker('eng', OEM.LSTM_ONLY, {
    workerPath: absolute(ocrWorkerUrl),
    workerBlobURL: false,
    corePath: absolute(simd ? ocrCoreSimdUrl : ocrCoreUrl),
    langPath: model.slice(0, model.lastIndexOf('/')),
    // the model is bundled with the app, so the browser's own cache keeps it; no second copy
    // in IndexedDB
    cacheMethod: 'none',
  })
}

/** Draws `page` to a canvas and reads its words with `reader`, in reading order. */
export async function readScannedPage(reader: OcrWorker, page: PDFPageProxy): Promise<OcrWord[]> {
  const viewport = page.getViewport({ scale: READ_SCALE })
  const canvas = document.createElement('canvas')
  canvas.width = Math.ceil(viewport.width)
  canvas.height = Math.ceil(viewport.height)
  const ctx = canvas.getContext('2d')
  if (!ctx) return []
  await page.render({ canvasContext: ctx, viewport }).promise
  const { data } = await reader.recognize(canvas, {}, { blocks: true })
  const words: OcrWord[] = []
  let line = 0
  for (const block of data.blocks ?? []) {
    for (const paragraph of block.paragraphs) {
      for (const l of paragraph.lines) {
        for (const w of l.words) {
          if (!w.text.trim()) continue
          words.push({
            text: w.text,
            line,
            left: w.bbox.x0 / canvas.width,
            top: w.bbox.y0 / canvas.height,
            right: w.bbox.x1 / canvas.width,
            bottom: w.bbox.y1 / canvas.height,
          })
        }
        line += 1
      }
    }
  }
  // the canvas can hold tens of megabytes; let it go now rather than at the next collection
  canvas.width = 0
  canvas.height = 0
  return words
}

/** One box per line over the words at `indexes` (into `words`), each the union of that line's
 * matched words' boxes, in reading order. */
export function rectsForWords(words: OcrWord[], indexes: number[]): PageRect[] {
  const byLine = new Map<number, { left: number; top: number; right: number; bottom: number }>()
  for (const i of indexes) {
    const w = words[i]
    if (!w) continue
    const box = byLine.get(w.line)
    if (!box) {
      byLine.set(w.line, { left: w.left, top: w.top, right: w.right, bottom: w.bottom })
    } else {
      box.left = Math.min(box.left, w.left)
      box.top = Math.min(box.top, w.top)
      box.right = Math.max(box.right, w.right)
      box.bottom = Math.max(box.bottom, w.bottom)
    }
  }
  return [...byLine.entries()]
    .sort(([a], [b]) => a - b)
    .map(([, b]) => ({ left: b.left, top: b.top, width: b.right - b.left, height: b.bottom - b.top }))
}

// Where a gutter between two columns may run, as shares of the page's width, how finely to try it,
// and how many words each column needs for a stretch to count as two columns.
const GUTTER_FROM = 0.25
const GUTTER_TO = 0.75
const GUTTER_STEP = 0.005
const GUTTER_MIN_WORDS = 4
// The gutter is a strip this wide that no word reaches into: wider than the space between two
// words of a justified line (about 0.01 of the page), narrower than the space between two
// columns (about 0.04).
const GUTTER_WIDTH = 0.025

/** Groups `ids` into rows (words whose vertical middles fall inside a row's first word) and
 * reads them top to bottom, each row left to right. */
function readRows(words: OcrWord[], ids: number[]): number[] {
  const rows: number[][] = []
  for (const i of [...ids].sort((a, b) => words[a]!.top - words[b]!.top)) {
    const mid = (words[i]!.top + words[i]!.bottom) / 2
    const row = rows.find((r) => mid >= words[r[0]!]!.top && mid <= words[r[0]!]!.bottom)
    if (row) row.push(i)
    else rows.push([i])
  }
  return rows.flatMap((r) => r.sort((a, b) => words[a]!.left - words[b]!.left))
}

/** The words of a scanned page in column order (LB-905 round 4): a reader can take a two-column
 * stretch line by line across both columns ("1.2 The Term is… 1.1 The Premises… from the
 * Start Date… Harbour Yard…"), so a passage in one column is never found in its words. Finds
 * the gutter: an up-and-down strip, wider than a word gap, that no word reaches into for the
 * longest stretch of the page, with words on both sides of it (a full-width line ends the stretch). That stretch is read one column
 * at a time, top to bottom; the words above and below keep the reader's order. A scan's lines
 * need not line up across the gutter. Returns indexes into `words`, every word once, or the
 * reader's own order when the page has no such gutter. */
export function columnOrder(words: OcrWord[]): number[] {
  const own = words.map((_, i) => i)
  const mid = (i: number) => (words[i]!.top + words[i]!.bottom) / 2
  // rows, top to bottom: a row that reaches into the strip ends a stretch whole, not only the
  // word that does
  const rows: number[][] = []
  for (const i of [...own].sort((a, b) => mid(a) - mid(b))) {
    const row = rows[rows.length - 1]
    const head = row && words[row[0]!]!
    if (head && mid(i) >= head.top && mid(i) <= head.bottom) row.push(i)
    else rows.push([i])
  }
  let best: { x: number; from: number; to: number; score: number } | null = null
  for (let x = GUTTER_FROM; x <= GUTTER_TO; x += GUTTER_STEP) {
    const crosses = (i: number) => words[i]!.left < x + GUTTER_WIDTH / 2 && words[i]!.right > x - GUTTER_WIDTH / 2
    let from = 0
    for (let k = 0; k <= rows.length; k += 1) {
      if (k < rows.length && !rows[k]!.some(crosses)) continue
      const run = rows.slice(from, k).flat()
      const left = run.filter((i) => words[i]!.right <= x).length
      const score = Math.min(left, run.length - left)
      if (score >= GUTTER_MIN_WORDS && (!best || score > best.score)) best = { x, from, to: k, score }
      from = k + 1
    }
  }
  if (!best) return own
  const { x, from, to } = best
  const run = rows.slice(from, to).flat()
  const leftCol = run.filter((i) => words[i]!.right <= x)
  const rightCol = run.filter((i) => words[i]!.right > x)
  const asRead = (rs: number[][]) => rs.flatMap((r) => [...r].sort((a, b) => words[a]!.left - words[b]!.left))
  return [...asRead(rows.slice(0, from)), ...readRows(words, leftCol), ...readRows(words, rightCol), ...asRead(rows.slice(to))]
}
