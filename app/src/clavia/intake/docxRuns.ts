// The Word file's own look for the editor (LB-76): every body paragraph of a .docx with its
// runs — words, bold, italic, underline, strikethrough and size — and its alignment and indents
// (LB-506), read off the file as docx-preview draws it (the same drawing as `DocxPreview`, LB-140).
// Its line spacing, space before and after, right indent, run colours, where a tab-aligned line
// sets its words, and its tables' look are read too (LB-537): those are drawn only, never saved.
//
// The live doc keeps markdown, which has no font size, so a paragraph that is not yet edited
// is drawn from these runs; its words are what the reader types next to, so a run's size and
// weight carry on into what they type. Once edited, the paragraph is saved with its sizes
// (`liveDocMd.ts`), and from then on it is drawn from the live doc.
import { renderAsync } from 'docx-preview'
import { addWordFonts } from '@/clavia/shared/docxFonts'
import { fileRequest } from '@/clavia/shared/DocxPreview'
import { fixBulletStyles, markOf } from '@/clavia/shared/docxBullets'
import { cellLook, lineSpacing, mainSize, nextWord, normInk, paraLook, paraSpace, runColor, tabGapsOf, type CellInk, type DocxRun, type DocxTableLook, type TabPlace } from '@/data/liveDocMd'

export interface DocxLine {
  text: string
  runs: DocxRun[]
  /**
   * the paragraph's alignment and indents (LB-506), as `blockStyle` keeps them; a first-line
   * indent only on the paragraph's first line
   */
  look?: string
  /** the line's spacing and right indent, drawn only (LB-537) */
  space?: string
  /** where the file draws the words after each tab in the line, drawn only (LB-537) */
  tabs?: TabPlace[]
  /** a list line's bullet as Word shows it, or "#" for a number; the first line only (2026-11-11) */
  mark?: string
}

export interface DocxPara {
  text: string
  /** the paragraph's lines, split where Word has a line break */
  lines: DocxLine[]
}

const pt = (px: number) => Math.round(px * 0.75 * 2) / 2

/** The file's look: its body paragraphs, in order, outside tables, and its tables (LB-537). */
export interface DocxLookFile {
  paras: DocxPara[]
  tables: DocxTableLook[]
}

/** Where each character of a line sits in the drawing: the text node it is in, and its offset there. */
function charAt(nodes: { node: Text; at: number }[], i: number): { node: Text; offset: number } | undefined {
  for (let k = nodes.length - 1; k >= 0; k--) {
    const n = nodes[k]
    if (i >= n.at && i < n.at + n.node.data.length) return { node: n.node, offset: i - n.at }
  }
  return undefined
}

function charRect(c: { node: Text; offset: number }): DOMRect {
  const r = document.createRange()
  r.setStart(c.node, c.offset)
  r.setEnd(c.node, c.offset + 1)
  return r.getBoundingClientRect()
}

/** A table's look: its width and each cell's alignment, size, weight and borders (LB-537). */
function tableLook(t: HTMLTableElement): DocxTableLook {
  const inks: CellInk[] = []
  const rows = [...t.rows].map((row, r) =>
    [...row.cells].map((td, c) => {
      const cs = getComputedStyle(td)
      const runs: DocxRun[] = []
      let bold = true
      // the cell's words as drawn, so each inked run keeps its own place in its own cell (review round 2)
      let raw = ''
      const walker = document.createTreeWalker(td, NodeFilter.SHOW_TEXT)
      while (walker.nextNode()) {
        const node = walker.currentNode as Text
        const at = raw.length
        raw += node.data
        if (!node.data.trim()) continue
        const rcs = getComputedStyle(node.parentElement ?? td)
        const px = parseFloat(rcs.fontSize) || 0
        runs.push({ text: node.data, size: px ? pt(px) : undefined })
        const color = runColor(rcs.color)
        const ink = color ? normInk(raw, at, raw.length) : undefined
        if (color && ink) inks.push({ r, c, ...ink, color })
        if (!(Number(rcs.fontWeight) >= 600 || rcs.fontWeight === 'bold')) bold = false
      }
      const para = td.querySelector('p')
      const side = (s: 'Top' | 'Right' | 'Bottom' | 'Left') => `${cs[`border${s}Width`]} ${cs[`border${s}Style`]} ${cs[`border${s}Color`]}`
      return cellLook({
        textAlign: getComputedStyle(para ?? td).textAlign,
        size: mainSize(runs),
        bold: bold && runs.length > 0,
        borders: [side('Top'), side('Right'), side('Bottom'), side('Left')],
        // the cell's shading (w:shd fill), drawn only (2026-11-11)
        fill: cs.backgroundColor,
      })
    }),
  )
  return { width: t.getBoundingClientRect().width || undefined, rows, ...(inks.length ? { inks } : {}) }
}

/** A file with no look to give: the page is drawn from the doc's own markdown. */
export const NO_LOOK: DocxLookFile = { paras: [], tables: [] }

/** How many files' looks are kept: enough for the documents and versions one request moves between. */
const LOOKS_KEPT = 20

/**
 * Look reads under way or done, by file URL (LB-581). A stored file never changes, so one read
 * serves every open of it: switching back to a document, the editor drawn again for a new
 * version, StrictMode's second mount. `value` is set once the read lands, so a page opened
 * after that is drawn with it at once.
 */
const looks = new Map<string, { read: Promise<DocxLookFile>; value?: DocxLookFile }>()

/** The look of the .docx at `url`, read once and kept. A read that fails is not kept: the next open reads again. */
export function docxLook(url: string): Promise<DocxLookFile> {
  const had = looks.get(url)
  if (had) {
    // the one used last goes to the end, so the one let go is the one used longest ago
    looks.delete(url)
    looks.set(url, had)
    return had.read
  }
  const entry: { read: Promise<DocxLookFile>; value?: DocxLookFile } = { read: readDocxLook(url) }
  entry.read.then(
    (value) => {
      entry.value = value
    },
    () => {
      if (looks.get(url) === entry) looks.delete(url)
    },
  )
  looks.set(url, entry)
  while (looks.size > LOOKS_KEPT) looks.delete(looks.keys().next().value!)
  return entry.read
}

/** The look of the .docx at `url` when it has already been read, else undefined. */
export function docxLookNow(url: string): DocxLookFile | undefined {
  return looks.get(url)?.value
}

/** The .docx at `url` as drawn: its body paragraphs, in order, outside tables, and its tables. */
async function readDocxLook(url: string): Promise<DocxLookFile> {
  const res = await fetch(...fileRequest(url))
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const blob = await res.blob()
  addWordFonts()
  // drawn off screen but in the page, so the browser works out every run's final style
  const host = document.createElement('div')
  host.setAttribute('aria-hidden', 'true')
  host.style.cssText = 'position:fixed;left:-20000px;top:0;width:900px;visibility:hidden;pointer-events:none'
  document.body.appendChild(host)
  try {
    await renderAsync(blob, host, undefined, {
      className: 'docx',
      inWrapper: false,
      breakPages: false,
      ignoreLastRenderedPageBreak: true,
      renderHeaders: false,
      renderFooters: false,
      renderFootnotes: false,
      renderEndnotes: false,
      renderChanges: false,
      renderComments: false,
      useBase64URL: true,
    })
    // a symbol-font bullet drawn as the character Word shows (2026-11-11)
    fixBulletStyles(host)
    const paras = [...host.querySelectorAll('article p')].filter((p) => !p.closest('table'))
    const tables = [...host.querySelectorAll<HTMLTableElement>('article table')].filter((t) => !t.parentElement?.closest('table')).map(tableLook)
    return { paras: paras.map((p) => {
      // a line break inside a Word paragraph starts a new line: the live doc keeps each line as a block
      const lines: DocxLine[] = [{ text: '', runs: [] }]
      // each line's text nodes and where they start in it, to find where its words are drawn
      const nodesOf = new Map<DocxLine, { node: Text; at: number }[]>()
      // each run's line and size as drawn, for the paragraph's line spacing (lineSpacing)
      const runLines: { lineHeight: string; fontSize: string }[] = []
      const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT)
      while (walker.nextNode()) {
        const node = walker.currentNode
        if (node.nodeType === Node.ELEMENT_NODE) {
          if ((node as Element).tagName === 'BR' && lines[lines.length - 1].text.trim()) lines.push({ text: '', runs: [] })
          continue
        }
        const data = (node as Text).data
        if (!data) continue
        const cs = getComputedStyle(node.parentElement ?? (p as HTMLElement))
        const deco = `${cs.textDecorationLine} ${cs.textDecoration}`
        const px = parseFloat(cs.fontSize) || 0
        const line = lines[lines.length - 1]
        const list = nodesOf.get(line) ?? []
        if (!nodesOf.has(line)) nodesOf.set(line, list)
        list.push({ node: node as Text, at: line.text.length })
        line.text += data
        if (data.trim()) runLines.push({ lineHeight: cs.lineHeight, fontSize: cs.fontSize })
        line.runs.push({
          text: data,
          bold: Number(cs.fontWeight) >= 600 || cs.fontWeight === 'bold' || undefined,
          italic: cs.fontStyle === 'italic' || undefined,
          underline: deco.includes('underline') || undefined,
          strike: deco.includes('line-through') || undefined,
          // every run keeps its own size: a short document has no "usual" size to leave out
          size: px ? pt(px) : undefined,
          // drawn only: a white placeholder stays white (LB-537)
          color: runColor(cs.color),
        })
      }
      const kept = lines.filter((l) => l.text.trim())
      const pcs = getComputedStyle(p as HTMLElement)
      const box = p.getBoundingClientRect()
      const left = box.left + (parseFloat(pcs.paddingLeft) || 0) + (parseFloat(pcs.borderLeftWidth) || 0)
      const line = lineSpacing({ lineHeight: pcs.lineHeight, fontSize: pcs.fontSize }, runLines)
      // a Word list line: the bullet or number docx-preview draws before it (2026-11-11)
      if (kept.length && /\bdocx-num-/.test((p as HTMLElement).className)) {
        const before = getComputedStyle(p as HTMLElement, '::before')
        const mark = markOf(before.content, before.fontFamily)
        if (mark) kept[0].mark = mark
      }
      kept.forEach((l, i) => {
        l.look = paraLook(pcs.textAlign, pcs.marginLeft, i === 0 ? pcs.textIndent : '0px') || undefined
        // drawn only (LB-537): the space before the paragraph's first line and after its last
        l.space =
          paraSpace({
            line,
            marginTop: i === 0 ? pcs.marginTop : '0px',
            marginBottom: i === kept.length - 1 ? pcs.marginBottom : '0px',
            marginRight: pcs.marginRight,
          }) || undefined
        // where the words after each tab are drawn; -1 when the file wraps there. Only a real tab
        // is a place: two spaces typed between words are drawn as spaces (review round 2)
        const nodes = nodesOf.get(l) ?? []
        const gaps = tabGapsOf(l.text)
        if (gaps.length) {
          l.tabs = gaps.map((g) => {
            const next = nextWord(l.text, g.end)
            const before = charAt(nodes, g.start - 1)
            const after = charAt(nodes, g.end)
            if (!before || !after) return { x: -1, next }
            const a = charRect(after)
            return { x: Math.abs(a.top - charRect(before).top) > 2 ? -1 : Math.round(a.left - left), next }
          })
        }
      })
      return { text: p.textContent ?? '', lines: kept }
    }), tables }
  } finally {
    host.remove()
  }
}
