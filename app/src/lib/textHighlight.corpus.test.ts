// @vitest-environment node
// LB-905: real PDFs (made by Chrome's print to PDF, with a running head, a page footer and
// footnotes) read by pdf.js as the viewer reads them, and the passages a field reader saves from
// them, as it saves them: straight quotes for curly ones, no footnote marks, a word kept whole
// that the file hyphenates, words left out at an ellipsis, a passage over a page break. Each is
// found through the viewer's own search (findPassageInTextPages) and marked again by an exact
// search for the page's own text, as the text layer is marked; the marked words must hold the
// whole passage.
import fs from 'node:fs'
import path from 'node:path'
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs'
import { describe, expect, it } from 'vitest'
import { looksScanned } from './scanOcr'
import { findPassageInTextPages, findSentenceAcrossSpans, textOfRanges } from './textHighlight'

const DIR = path.join(__dirname, '__fixtures__/highlight')
const PASSAGES: Record<string, string[]> = JSON.parse(fs.readFileSync(path.join(DIR, 'passages.json'), 'utf8'))

const letters = (s: string) => s.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]/gu, '')
/** The share of the passage's letters and digits, in order, that the marked words hold. */
function recall(passage: string, marked: string): number {
  const a = letters(passage)
  const b = letters(marked)
  let prev = new Array<number>(b.length + 1).fill(0)
  for (let i = 1; i <= a.length; i += 1) {
    const cur = [0]
    for (let j = 1; j <= b.length; j += 1) cur[j] = a[i - 1] === b[j - 1] ? prev[j - 1]! + 1 : Math.max(prev[j]!, cur[j - 1]!)
    prev = cur
  }
  return prev[b.length]! / a.length
}

async function pagesOf(file: string): Promise<string[][]> {
  const pdf = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(path.join(DIR, file))) }).promise
  const pages: string[][] = []
  for (let n = 1; n <= pdf.numPages; n += 1)
    pages[n] = (await (await pdf.getPage(n)).getTextContent()).items.map((it) => ('str' in it ? it.str : '')).filter(Boolean)
  return pages
}

describe('the highlight finds saved passages in real PDFs (LB-905)', () => {
  for (const [doc, passages] of Object.entries(PASSAGES)) {
    it(`${doc}.pdf: every passage is found and marked whole`, async () => {
      const pages = await pagesOf(`${doc}.pdf`)
      for (const passage of passages) {
        const found = findPassageInTextPages(pages, (n) => !!pages[n] && !looksScanned(pages[n]!), passage)
        expect(found, passage).not.toBeNull()
        const marked = found!
          .map((m) => {
            const r = findSentenceAcrossSpans(pages[m.page]!, m.text, { last: m.last })
            return r ? textOfRanges(pages[m.page]!, r) : ''
          })
          .join(' ')
        // an ellipsis passage marks its first and last words, or everything between them
        const parts = passage.split(/\s*(?:\.\.\.|…)\s*/)
        for (const part of parts) expect(recall(part, marked), `${passage}\n marked: ${marked}`).toBeGreaterThanOrEqual(0.97)
      }
    })
  }

  it('facilitybreak.pdf: the repayment clause is marked on both pages, past the footnotes and the running head', async () => {
    const pages = await pagesOf('facilitybreak.pdf')
    const found = findPassageInTextPages(pages, (n) => !!pages[n], PASSAGES.facilitybreak![0]!)!
    expect(found.map((m) => m.page)).toEqual([1, 2])
  })
})
