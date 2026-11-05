// The Word file's own look for the editor (LB-76): every body paragraph of a .docx with its
// runs — words, bold, italic, underline, strikethrough and size — and its alignment and indents
// (LB-506), read off the file as docx-preview draws it (the same drawing as `DocxPreview`, LB-140).
//
// The live doc keeps markdown, which has no font size, so a paragraph that is not yet edited
// is drawn from these runs; its words are what the reader types next to, so a run's size and
// weight carry on into what they type. Once edited, the paragraph is saved with its sizes
// (`liveDocMd.ts`), and from then on it is drawn from the live doc.
import { renderAsync } from 'docx-preview'
import { addWordFonts } from '@/clavia/shared/docxFonts'
import { fileRequest } from '@/clavia/shared/DocxPreview'
import { paraLook, type DocxRun } from '@/data/liveDocMd'

export interface DocxLine {
  text: string
  runs: DocxRun[]
  /**
   * the paragraph's alignment and indents (LB-506), as `blockStyle` keeps them; a first-line
   * indent only on the paragraph's first line
   */
  look?: string
}

export interface DocxPara {
  text: string
  /** the paragraph's lines, split where Word has a line break */
  lines: DocxLine[]
}

const pt = (px: number) => Math.round(px * 0.75 * 2) / 2

/** The body paragraphs of the .docx at `url`, in order, outside tables. */
export async function readDocxParas(url: string): Promise<DocxPara[]> {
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
    const paras = [...host.querySelectorAll('article p')].filter((p) => !p.closest('table'))
    return paras.map((p) => {
      // a line break inside a Word paragraph starts a new line: the live doc keeps each line as a block
      const lines: DocxLine[] = [{ text: '', runs: [] }]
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
        line.text += data
        line.runs.push({
          text: data,
          bold: Number(cs.fontWeight) >= 600 || cs.fontWeight === 'bold' || undefined,
          italic: cs.fontStyle === 'italic' || undefined,
          underline: deco.includes('underline') || undefined,
          strike: deco.includes('line-through') || undefined,
          // every run keeps its own size: a short document has no "usual" size to leave out
          size: px ? pt(px) : undefined,
        })
      }
      const kept = lines.filter((l) => l.text.trim())
      const pcs = getComputedStyle(p as HTMLElement)
      kept.forEach((l, i) => {
        l.look = paraLook(pcs.textAlign, pcs.marginLeft, i === 0 ? pcs.textIndent : '0px') || undefined
      })
      return { text: p.textContent ?? '', lines: kept }
    })
  } finally {
    host.remove()
  }
}
