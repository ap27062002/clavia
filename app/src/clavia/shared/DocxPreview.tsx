// The original .docx, drawn from the file itself (LB-140).
//
// The file is the one source of truth: nothing here goes through extracted text or markdown.
// docx-preview reads the document's own XML (runs, styles, numbering, tables, headers and
// footers) and draws it in the browser. Then the drawn body text is compared, character for
// character, with the text in the file's word/document.xml: if one space differs, the page
// says so instead of letting a reader trust a preview that is not the document.
import JSZip from 'jszip'
import { useEffect, useRef, useState } from 'react'
import { addWordFonts } from '@/clavia/shared/docxFonts'
import { fixBulletStyles } from '@/clavia/shared/docxBullets'
import { compareDocxText, docxBodyText, type TextCheck } from '@/clavia/shared/docxText'
import { cellFill, darkFill } from '@/data/liveDocMd'
import { drawDocxInPage, loadDocxWeighed } from '@/clavia/shared/docxView/drawInPage'
import { applyHighlightToContainer } from '@/lib/textHighlight'
import OpeningNote from '@/clavia/shared/OpeningNote'

export type DocxState = 'loading' | 'drawn' | 'failed'

// where a file is fetched from, and with which cookies: kept in load.ts with the size limits
export { fileRequest } from '@/clavia/shared/docxView/load'

/** The body text docx-preview drew: every text node under each page's <article>, in order. */
function drawnBodyText(root: HTMLElement): string {
  let out = ''
  for (const article of root.querySelectorAll('section.docx > article')) {
    const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) out += (walker.currentNode as Text).data
  }
  return out
}

/**
 * A shaded table cell whose fill is dark is marked, so its words in Word's automatic colour are drawn
 * light, as Word draws them (clavia.css); a run with a colour of its own keeps it (2026-11-11).
 */
function markDarkFills(root: HTMLElement): void {
  for (const cell of root.querySelectorAll<HTMLElement>('section.docx td')) {
    const fill = cellFill(getComputedStyle(cell).backgroundColor)
    if (fill && darkFill(fill)) cell.dataset.darkFill = ''
  }
}

export function DocxPreview({
  url,
  onState,
  highlightText,
  grow = false,
}: {
  url: string
  /** told when the file is drawn or fails, so the page can re-read its text for comments */
  onState?: (state: DocxState, check?: TextCheck) => void
  /** words to mark in the drawn file and scroll to (the Repository's custom field source,
   * legal-repository-field.r.a-click-highlights-the-source-passage); '' clears; left out, nothing
   * is marked or cleared (the request page passes none) */
  highlightText?: string
  /** a pane wider than the page scales the page up to fill it too, not only down (the
   * Repository's preview, LB-928); left out, the page never grows past its real size (the
   * request page) */
  grow?: boolean
}) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<DocxState>('loading')
  const [check, setCheck] = useState<TextCheck | null>(null)
  const report = useRef(onState)
  report.current = onState

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    let gone = false
    setState('loading')
    setCheck(null)
    host.replaceChildren()
    ;(async () => {
      try {
        // weighed while it is read: a file too big to draw is never drawn (security review 2026-11-13)
        const bytes = await loadDocxWeighed(url)
        const zip = await JSZip.loadAsync(bytes)
        const xml = await zip.file('word/document.xml')?.async('string')
        if (!xml) throw new Error('not a .docx: no word/document.xml')
        // Word hyphenates only when the document turns it on; docx-preview's own sheet turns it
        // on for every document, which moves line breaks. Follow the file's setting.
        const settings = (await zip.file('word/settings.xml')?.async('string')) ?? ''
        host.dataset.hyphens = /<w:autoHyphenation(?![^>]*w:val="(?:0|false|off)")[^>]*\/>/.test(settings) ? 'auto' : 'manual'
        if (gone) return
        addWordFonts()
        // drawn safe for the app's page: no live javascript: link, no style that reaches the app (drawInPage.ts)
        await drawDocxInPage(bytes, host, {
          className: 'docx',
          inWrapper: true,
          breakPages: true,
          ignoreLastRenderedPageBreak: true,
          renderHeaders: true,
          renderFooters: true,
          renderFootnotes: true,
          renderEndnotes: true,
          renderChanges: false,
          renderComments: false,
          useBase64URL: true,
        })
        if (gone) return
        // a symbol-font bullet (Symbol, Wingdings) drawn as the character Word shows, and each
        // number of a level in its own level's format (2026-11-11)
        fixBulletStyles(host, await zip.file('word/numbering.xml')?.async('string'))
        if (gone) return
        markDarkFills(host)
        const result = compareDocxText(docxBodyText(xml), drawnBodyText(host))
        if (!result.same) console.warn('[DocxPreview] drawn text differs from the file', result)
        setCheck(result)
        setState('drawn')
        report.current?.('drawn', result)
      } catch (failure) {
        if (gone) return
        console.warn('[DocxPreview] could not draw the file', failure)
        host.replaceChildren()
        setState('failed')
        report.current?.('failed')
      }
    })()
    return () => {
      gone = true
    }
  }, [url])

  // FIT TO WIDTH. A page keeps its real size (8.5in, A4) so lines break where Word breaks them;
  // when the pane is narrower, the whole page is scaled down rather than re-flowed (and with
  // `grow`, scaled up when the pane is wider).
  useEffect(() => {
    const host = hostRef.current
    if (!host || state !== 'drawn') return
    const outer = host.parentElement
    if (!outer) return
    const fit = () => {
      host.style.zoom = ''
      const page = host.querySelector<HTMLElement>('section.docx')
      // a page not laid out yet (a hidden pane) has no width to scale from
      if (!page || page.offsetWidth <= 0) return
      const room = outer.clientWidth - 16
      // a pane squeezed below that has no room to fit into: leave the page as it is, never zoom it to nothing
      if (room <= 0) return
      const scale = grow ? room / page.offsetWidth : Math.min(1, room / page.offsetWidth)
      host.style.zoom = scale !== 1 ? String(scale) : ''
    }
    fit()
    const watch = new ResizeObserver(fit)
    watch.observe(outer)
    return () => watch.disconnect()
  }, [state, grow])

  // the marked words follow the drawn file: marked once it is drawn, and again on each new target
  useEffect(() => {
    if (highlightText === undefined || state !== 'drawn') return
    // loose: a footnote mark or words left out at an ellipsis in the saved passage, and a page's
    // running head and foot between its parts, still find it (LB-905 round 5)
    applyHighlightToContainer(hostRef.current, highlightText, { loose: true })
  }, [highlightText, state])

  return (
    <div className="docx-preview" data-state={state}>
      {state === 'loading' && <OpeningNote text="Opening the document…" />}
      {check && !check.same && (
        <p className="docx-preview-warn" role="alert">
          This preview may not match the file exactly. Download it to read the original.
        </p>
      )}
      <div ref={hostRef} className="docx-preview-host" />
    </div>
  )
}
