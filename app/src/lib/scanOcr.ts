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
