// Ours (loop3 bug hunt, 2026-11-17): line numbers in the left margin (w:lnNumType), as Word draws
// them on a pleading or a court form: every countBy-th line of the body's text, counting from the
// section's start number, again from it on each page or section when the section says so.
// docx-preview does not read w:lnNumType. A line is a line only once the page is laid out, so the
// cut pages are laid out once more in a hidden frame of ours (only for a file whose sections number
// their lines), every body line's place is read there, and each number is written onto its page.
// Lines in tables, headers, footers and notes are not numbered, nor a paragraph that turns them
// off (w:suppressLineNumbers, its own or its style's): as in Word.
import { MARK } from './wordMarkup'
import { frameWidth, openLayoutFrame, type LayoutFrame } from './layoutFrame'
import type { LineNumbering, SectionDecor } from './sectionDecor'

/** the id prefix of the mark put in each paragraph whose lines are not numbered */
export const NO_LINE_NUMBERS_MARK = '_lbnoln'

const isOn = (tag: string) => !/\sw:val="(?:0|false|off)"/.test(tag)

/** The paragraph styles that turn line numbers off: their own w:suppressLineNumbers or a base style's. */
export function suppressingStyles(stylesXml: string): Set<string> {
  const own = new Map<string, boolean | undefined>()
  const basedOn = new Map<string, string>()
  for (const m of stylesXml.matchAll(/<w:style\b([^>]*)>([\s\S]*?)<\/w:style>/g)) {
    if (!/w:type="paragraph"/.test(m[1])) continue
    const id = /w:styleId="([^"]*)"/.exec(m[1])?.[1]
    if (!id) continue
    const ppr = /<w:pPr\b[^>]*>([\s\S]*?)<\/w:pPr>/.exec(m[2])?.[1] ?? ''
    const tag = /<w:suppressLineNumbers\b[^>]*>/.exec(ppr)?.[0]
    own.set(id, tag ? isOn(tag) : undefined)
    const base = /<w:basedOn\b[^>]*w:val="([^"]*)"/.exec(m[2])?.[1]
    if (base) basedOn.set(id, base)
  }
  const out = new Set<string>()
  for (const id of own.keys()) {
    let at: string | undefined = id
    for (let hops = 0; at && hops < 20; hops++, at = basedOn.get(at)) {
      const value = own.get(at)
      if (value === undefined) continue
      if (value) out.add(id)
      break
    }
  }
  return out
}

/**
 * Marks each body paragraph that turns line numbers off, by its own w:suppressLineNumbers or its
 * style's, with an empty bookmark (NO_LINE_NUMBERS_MARK) docx-preview draws as an empty span. Its own
 * w:val="0" turns them back on. Only for a body whose sections number their lines.
 */
export function markSuppressedLineNumbers(documentXml: string, stylesXml: string): string {
  if (!documentXml.includes('<w:lnNumType')) return documentXml
  // a file's own bookmark of the same name is not ours
  const xml = documentXml.replace(new RegExp(`<w:bookmarkStart\\b[^>]*\\bw:name="${NO_LINE_NUMBERS_MARK}[^"]*"[^>]*/>`, 'g'), '')
  const styles = suppressingStyles(stylesXml)
  const defaultStyle = /<w:style\b[^>]*w:type="paragraph"[^>]*w:default="1"[^>]*w:styleId="([^"]*)"/.exec(stylesXml)?.[1]
  let n = 0
  let out = ''
  let from = 0
  const OPEN = /<w:p(?=[\s>/])[^>]*?(\/?)>/g
  let m: RegExpExecArray | null
  while ((m = OPEN.exec(xml))) {
    if (m[1]) continue
    let at = OPEN.lastIndex
    let ppr = ''
    if (/^<w:pPr\b/.test(xml.slice(at, at + 8))) {
      const self = /^<w:pPr\b[^>]*\/>/.exec(xml.slice(at, at + 200))
      if (self) at += self[0].length
      else {
        // its end, past the w:pPr kept in its w:pPrChange
        const TAG = /<(\/?)w:pPr\b[^>]*?(\/?)>/g
        TAG.lastIndex = at
        let depth = 0
        let t: RegExpExecArray | null
        while ((t = TAG.exec(xml))) {
          if (t[2]) continue
          depth += t[1] ? -1 : 1
          if (depth === 0) break
        }
        if (!t) break
        ppr = xml.slice(at, t.index).replace(/<w:pPrChange\b[\s\S]*?<\/w:pPrChange>/g, '')
        at = TAG.lastIndex
      }
    }
    const tag = /<w:suppressLineNumbers\b[^>]*>/.exec(ppr)?.[0]
    const style = /<w:pStyle\b[^>]*w:val="([^"]*)"/.exec(ppr)?.[1] ?? defaultStyle
    const off = tag ? isOn(tag) : style !== undefined && styles.has(style)
    if (!off) continue
    out += xml.slice(from, at) + `<w:bookmarkStart w:id="${0x4c4e0000 + n}" w:name="${NO_LINE_NUMBERS_MARK}${n}"/>`
    n++
    from = at
    OPEN.lastIndex = at
  }
  return n === 0 ? xml : out + xml.slice(from)
}

export interface NumberedParagraph {
  page: number
  section: number
  suppressed: boolean
  /** how many lines it is drawn on */
  lines: number
}

/**
 * The number drawn beside each line of each paragraph (undefined: none), in order. Pure. A line is
 * counted when its section numbers lines and its paragraph does not turn them off; the count starts
 * again at the section's first number on a new page (newPage) or a new section (newSection).
 */
export function lineNumbersFor(paragraphs: NumberedParagraph[], decor: SectionDecor[]): (number | undefined)[][] {
  let next: number | undefined
  let lastPage = -1
  let lastSection = -1
  return paragraphs.map((p) => {
    const ln: LineNumbering | undefined = decor[p.section]?.lineNumbers
    if (!ln || p.suppressed) return new Array<undefined>(p.lines).fill(undefined)
    if (next === undefined || (ln.restart === 'newPage' && p.page !== lastPage) || (ln.restart === 'newSection' && p.section !== lastSection)) next = ln.first
    lastPage = p.page
    lastSection = p.section
    const out: (number | undefined)[] = []
    for (let i = 0; i < p.lines; i++) {
      const n = next++
      out.push(n % ln.countBy === 0 ? n : undefined)
    }
    return out
  })
}

interface Line {
  top: number
  bottom: number
  left: number
}

/**
 * The lines a laid-out paragraph is drawn on, top to bottom: grouped from its text's boxes. (Also a
 * run docx-preview's nesting left outside its paragraph: an inline picture's box ends a <p> when the
 * markup is parsed, and the words after it are loose in the page.)
 */
export function linesOf(p: HTMLElement): Line[] {
  const doc = p.ownerDocument
  const rects: DOMRect[] = []
  const walker = doc.createTreeWalker(p, NodeFilter.SHOW_TEXT)
  const range = doc.createRange()
  while (walker.nextNode()) {
    const text = walker.currentNode as Text
    // a text box's words (an svg's) are not the paragraph's lines
    if (!text.data.trim() || text.parentElement?.closest('svg')) continue
    range.selectNodeContents(text)
    for (const r of range.getClientRects()) if (r.width > 0 && r.height > 0) rects.push(r)
  }
  for (const img of p.querySelectorAll('img')) {
    const r = img.getBoundingClientRect()
    if (r.height > 0 && getComputedStyle(img).position !== 'absolute') rects.push(r)
  }
  if (rects.length === 0) {
    const r = p.getBoundingClientRect()
    return r.height > 0 ? [{ top: r.top, bottom: r.bottom, left: r.left }] : []
  }
  rects.sort((a, b) => a.top - b.top || a.left - b.left)
  const lines: Line[] = []
  for (const r of rects) {
    const last = lines[lines.length - 1]
    // a box whose middle is below the line so far starts the next line
    if (last && (r.top + r.bottom) / 2 < last.bottom) {
      last.top = Math.min(last.top, r.top)
      last.bottom = Math.max(last.bottom, r.bottom)
      last.left = Math.min(last.left, r.left)
    } else lines.push({ top: r.top, bottom: r.bottom, left: r.left })
  }
  return lines
}

const SECTION_MARK = new RegExp(`^${MARK}s(\\d+)$`)

/** on the box of a page's line numbers */
export const LINE_NUMBERS_ATTR = 'data-lbx-line-numbers'


/**
 * Lays `root`'s pages out in a hidden frame (the viewer's styles and CSP, no script) and writes each
 * page's line numbers onto the page in `root`. Before the section marks are removed (drawnMarks.ts):
 * they say where each section begins. Removes the suppression marks. How many numbers were drawn;
 * none when anything goes wrong, the pages then drawn as they were.
 */
export async function drawLineNumbers(root: HTMLElement, decor: SectionDecor[], { className, css, csp }: { className: string; css: string; csp: string }): Promise<number> {
  const dropMarks = () => {
    for (const mark of root.querySelectorAll(`span[id^="${NO_LINE_NUMBERS_MARK}"]`)) mark.remove()
  }
  if (!decor.some((d) => d.lineNumbers) || typeof document === 'undefined' || !document.body) {
    dropMarks()
    return 0
  }
  const pagesOf = (at: ParentNode) => [...at.querySelectorAll<HTMLElement>(`section.${className}`)]
  const pages = pagesOf(root)
  let frame: LayoutFrame | undefined
  let drawn = 0
  try {
    frame = await openLayoutFrame(root.innerHTML, css, csp, frameWidth(root, className))
    if (!frame) return 0
    const doc = frame.doc
    const measured = pagesOf(doc.body)
    if (measured.length !== pages.length) return 0
    // every paragraph of every page in reading order, with its section; only body text is numbered
    const found: { page: number; p: HTMLElement; section: number; suppressed: boolean; inTable: boolean }[] = []
    let section = 0
    measured.forEach((page, i) => {
      for (const article of [...page.children].filter((c) => c.tagName === 'ARTICLE')) {
        // each paragraph, and each run left loose in the page beside it (it takes the paragraph's mark)
        let suppressed = false
        for (const p of article.querySelectorAll<HTMLElement>(':scope p, :scope > :not(p, table, div)')) {
          const paragraph = p.tagName === 'P'
          if (paragraph) {
            for (const mark of p.querySelectorAll<HTMLElement>(`span[id^="${MARK}s"]`)) {
              const k = SECTION_MARK.exec(mark.id)?.[1]
              if (k !== undefined) section = Number(k)
            }
            suppressed = Boolean(p.querySelector(`span[id^="${NO_LINE_NUMBERS_MARK}"]`))
          } else if (!p.textContent?.trim()) continue
          // a table's, a text box's and a frame's lines (a drop cap, a floating or placed paragraph) are not numbered
          const style = getComputedStyle(p)
          const inTable = Boolean(p.parentElement?.closest('table, svg')) || style.float !== 'none' || style.position === 'absolute' || style.position === 'fixed'
          found.push({ page: i, p, section, suppressed, inTable })
        }
      }
    })
    const body = found.filter((f) => !f.inTable && decor[f.section]?.lineNumbers && !f.suppressed)
    const lines = new Map(body.map((f) => [f, linesOf(f.p)]))
    const counted = found.filter((f) => !f.inTable)
    const numbers = lineNumbersFor(counted.map((f) => ({ page: f.page, section: f.section, suppressed: f.suppressed, lines: lines.get(f)?.length ?? 0 })), decor)
    const perPage = new Map<number, HTMLElement>()
    const own = root.ownerDocument
    counted.forEach((f, k) => {
      const ls = lines.get(f)
      if (!ls) return
      const pageBox = measured[f.page].getBoundingClientRect()
      const article = f.p.closest('article') as HTMLElement
      const box = article.getBoundingClientRect()
      const style = getComputedStyle(article)
      const count = Number.parseInt(style.columnCount) || 1
      const gap = Number.parseFloat(style.columnGap) || 0
      const colWidth = count > 1 ? (box.width - gap * (count - 1)) / count : box.width
      const font = style
      const distance = (decor[f.section].lineNumbers!.distancePt * 96) / 72
      ls.forEach((line, j) => {
        const n = numbers[k][j]
        if (n === undefined) return
        const column = count > 1 ? Math.max(0, Math.min(count - 1, Math.floor((line.left - box.left + gap / 2) / (colWidth + gap)))) : 0
        const edge = box.left + column * (colWidth + gap) - pageBox.left - distance
        if (edge <= 0) return
        let holder = perPage.get(f.page)
        if (!holder) {
          holder = own.createElement('div')
          holder.setAttribute(LINE_NUMBERS_ATTR, '')
          holder.setAttribute('aria-hidden', 'true')
          holder.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;user-select:none'
          perPage.set(f.page, holder)
        }
        const span = own.createElement('span')
        const height = `${(line.bottom - line.top).toFixed(1)}px`
        Object.assign(span.style, {
          position: 'absolute', left: '0', top: `${(line.top - pageBox.top).toFixed(1)}px`, width: `${edge.toFixed(1)}px`, height, lineHeight: height,
          textAlign: 'right', whiteSpace: 'nowrap', color: '#000', fontFamily: font.fontFamily, fontSize: font.fontSize,
        })
        span.textContent = String(n)
        holder.appendChild(span)
        drawn++
      })
    })
    for (const [i, holder] of perPage) pages[i].appendChild(holder)
    return drawn
  } catch (failure) {
    console.warn('[DocxView] line numbers not drawn', failure)
    return 0
  } finally {
    frame?.close()
    dropMarks()
  }
}
