// The original .docx, drawn from the file itself (LB-140).
//
// The file is the one source of truth: nothing here goes through extracted text or markdown.
// docx-preview reads the document's own XML (runs, styles, numbering, tables, headers and
// footers) and draws it in the browser. Then the drawn body text is compared, character for
// character, with the text in the file's word/document.xml: if one space differs, the page
// says so instead of letting a reader trust a preview that is not the document.
import JSZip from 'jszip'
import { renderAsync } from 'docx-preview'
import { useEffect, useRef, useState } from 'react'
import { addWordFonts } from '@/clavia/shared/docxFonts'
import { fixBulletStyles } from '@/clavia/shared/docxBullets'
import { compareDocxText, docxBodyText, type TextCheck } from '@/clavia/shared/docxText'
import { cellFill, darkFill } from '@/data/liveDocMd'

export type DocxState = 'loading' | 'drawn' | 'failed'

// A file is stored either as a path on this platform (`/api/file/…`) or as a full tenant URL
// (`https://<tenant>/auth/file/asset/download/…`, on seeded rows). The platform's own file paths
// are fetched from THIS origin, which is the tenant when deployed and the proxy in dev; any other
// address is fetched without the session's cookies, so they never go to another host.
export function fileRequest(url: string): [string, RequestInit] {
  const own = /^\/(api|auth)\//
  if (own.test(url)) return [url, { credentials: 'include' }]
  try {
    const u = new URL(url)
    if (own.test(u.pathname)) return [u.pathname + u.search, { credentials: 'include' }]
  } catch {
    // not a URL at all: let fetch report it
  }
  return [url, { credentials: 'omit' }]
}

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
}: {
  url: string
  /** told when the file is drawn or fails, so the page can re-read its text for comments */
  onState?: (state: DocxState, check?: TextCheck) => void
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
        const res = await fetch(...fileRequest(url))
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const blob = await res.blob()
        const zip = await JSZip.loadAsync(blob)
        const xml = await zip.file('word/document.xml')?.async('string')
        if (!xml) throw new Error('not a .docx: no word/document.xml')
        // Word hyphenates only when the document turns it on; docx-preview's own sheet turns it
        // on for every document, which moves line breaks. Follow the file's setting.
        const settings = (await zip.file('word/settings.xml')?.async('string')) ?? ''
        host.dataset.hyphens = /<w:autoHyphenation(?![^>]*w:val="(?:0|false|off)")[^>]*\/>/.test(settings) ? 'auto' : 'manual'
        if (gone) return
        addWordFonts()
        await renderAsync(blob, host, undefined, {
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
  // when the pane is narrower, the whole page is scaled down rather than re-flowed.
  useEffect(() => {
    const host = hostRef.current
    if (!host || state !== 'drawn') return
    const outer = host.parentElement
    if (!outer) return
    const fit = () => {
      host.style.zoom = ''
      const page = host.querySelector<HTMLElement>('section.docx')
      if (!page) return
      const scale = Math.min(1, (outer.clientWidth - 16) / page.offsetWidth)
      host.style.zoom = scale < 1 ? String(scale) : ''
    }
    fit()
    const watch = new ResizeObserver(fit)
    watch.observe(outer)
    return () => watch.disconnect()
  }, [state])

  return (
    <div className="docx-preview" data-state={state}>
      {state === 'loading' && <p className="docx-preview-note">Opening the document…</p>}
      {check && !check.same && (
        <p className="docx-preview-warn" role="alert">
          This preview may not match the file exactly. Download it to read the original.
        </p>
      )}
      <div ref={hostRef} className="docx-preview-host" />
    </div>
  )
}
