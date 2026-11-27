import { useEffect, useMemo, useRef, useState } from 'react'
import { RingWords } from '@/clavia/shared/Ring'
import { useQuery } from '@tanstack/react-query'
import { Document, Page, pdfjs } from 'react-pdf'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import type { Worker as OcrWorker } from 'tesseract.js'
import 'react-pdf/dist/esm/Page/AnnotationLayer.css'
import 'react-pdf/dist/esm/Page/TextLayer.css'
// eslint-disable-next-line import/default -- Vite's `?url` returns the worker file's URL as the default export; the linter doesn't parse the query suffix
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { drawDocxInPage } from '@/clavia/shared/docxView/drawInPage'
import * as XLSX from 'xlsx'
import { AlertCircle, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { cn } from '@/lib/utils'
import { applyHighlightToContainer, findAcrossPageBreak, findPassageInTextPages, findSentenceAcrossSpans, findSentenceApprox, type MatchRange, type PageMark } from '@/lib/textHighlight'
import { columnOrder, createScanReader, looksScanned, readScannedPage, rectsForWords, type OcrWord, type PageRect } from '@/lib/scanOcr'
import OpeningNote from '@/clavia/shared/OpeningNote'

// react-pdf's worker, bundled by Vite (?url) and version-pinned to react-pdf's OWN pdfjs-dist
// (4.4.168 — see package.json). The worker build version MUST equal the API version or pdf.js
// throws at load, which is why the two are pinned together. `<iframe>/<embed>/<object>` are
// deliberately NOT used for PDFs — Chrome blocks them inside the builder's sandboxed preview.
pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerUrl

// Cross-origin platform builds (preview/embedded) set VITE_ENTITY_API_BASE; there the session
// cookie must ride cross-site, so files are read with 'include'. A same-origin deploy sends
// 'same-origin'. One signal for BOTH the fetch path and react-pdf — matches lib/passwordPolicy.ts.
const API_BASE = import.meta.env.VITE_ENTITY_API_BASE || ''
const FETCH_CREDENTIALS: RequestCredentials = API_BASE ? 'include' : 'same-origin'

/**
 * THE prebuilt file viewer. Give it the URL of a file a record carries — the `file.url` an
 * upload returns once `status === 'success'`, or a stored file's url — and it renders it
 * correctly for every common format, or falls back to an honest download.
 *
 * IMPORT THIS. DO NOT author your own docx / xlsx / pdf / office viewer. Hand-rolled ones get
 * three things wrong, every time: they read the wrong bytes (a file is not a text field), they
 * dump raw ZIP bytes as text, or they invent slide/sheet content. This component owns exactly
 * those three:
 *   1. the AUTHENTICATED fetch of the real bytes (a platform file URL needs the session cookie),
 *   2. the real per-format renderers — react-pdf (pdf.js), docx-preview, SheetJS,
 *   3. an honest download card as the mandatory FLOOR: every format degrades to it on any error
 *      (Office — pptx/ppt/doc — and unknown types use it directly).
 *
 * It is ordinary app code. Restyle it with your own shadcn components, change the layout, drop
 * formats you don't need — but keep the two contracts: fetch the REAL bytes, and never replace
 * a renderer with a mock body or a raw-text dump.
 *
 *   <FileViewer url={file.url} name={file.name} mimeType={file.mimeType} />
 */
export interface FileViewerProps {
  /** storage URL of the file (an upload's `file.url`, or a stored file's url) */
  url: string
  /** file name — picks the renderer and labels the download */
  name: string
  mimeType?: string
  className?: string
  /** A sentence to highlight and scroll into view in the rendered file (PDF or DOCX), as
   * read from the server (legal-repository-field.r.a-click-highlights-the-source-passage).
   * Matching tolerates whitespace, case and hyphen-glyph differences, and the sentence may
   * span several lines or text fragments. Empty/omitted clears any highlight. Other formats
   * (sheet, image, text, office, unknown) ignore it — a no-op there. */
  highlightText?: string
  /** PDF and DOCX pages keep their real size, so lines break where the file breaks them, and the
   * whole page is scaled to the pane's width instead: down when the pane is narrower (the request
   * page's DocxPreview does the same), up when it is wider (LB-928). The pages also sit in a `fv-paper` box, which the page using it frames (the
   * Repository: as the request page frames a document). Off by default: the chat's media viewer
   * keeps its own sizing and look. */
  fitWidth?: boolean
}

type Kind = 'pdf' | 'docx' | 'sheet' | 'image' | 'text' | 'office' | 'unknown'

const EXT_KIND: Record<string, Kind> = {
  pdf: 'pdf',
  docx: 'docx',
  xlsx: 'sheet',
  xls: 'sheet',
  csv: 'sheet',
  png: 'image',
  jpg: 'image',
  jpeg: 'image',
  gif: 'image',
  webp: 'image',
  avif: 'image',
  bmp: 'image',
  // an <img>-loaded SVG cannot run scripts, so it is safe to show without sanitising
  svg: 'image',
  txt: 'text',
  md: 'text',
  markdown: 'text',
  json: 'text',
  log: 'text',
  xml: 'text',
  yml: 'text',
  yaml: 'text',
  // Office formats with no faithful client renderer → the honest download card
  pptx: 'office',
  ppt: 'office',
  doc: 'office',
}

function kindOf(name: string, mimeType?: string): Kind {
  const ext = (name.split('.').pop() || '').toLowerCase()
  if (EXT_KIND[ext]) return EXT_KIND[ext]
  if (mimeType?.startsWith('image/')) return 'image'
  if (mimeType === 'application/pdf') return 'pdf'
  if (mimeType?.startsWith('text/')) return 'text'
  return 'unknown'
}

/** The shared FLOOR: a clear message + a REAL download. Every format falls back to it on a
 * fetch/render error; legacy Office (ppt/doc) and unknown types use it directly. Never a
 * blank panel, never a mock body. */
function DownloadCard({ url, name, note }: { url: string; name: string; note: string }) {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <Card className="max-w-md text-center">
        <CardHeader>
          <div className="bg-muted mx-auto mb-2 flex size-9 items-center justify-center rounded-md">
            <AlertCircle className="text-muted-foreground size-5" />
          </div>
          <CardTitle className="text-base">{note}</CardTitle>
          <CardDescription className="break-all">{name}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <a href={url} target="_blank" rel="noreferrer" download={name}>
              <Download className="size-4" /> Download
            </a>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

function Loading({ pdf = false }: { pdf?: boolean }) {
  return <OpeningNote text={pdf ? 'Opening the PDF…' : 'Opening the document…'} />
}

/** A `data:` URI already carries its bytes, so decode it inline — fetching one would hit the
 * app's `connect-src` CSP (which does not list `data:`), the usual reason a seeded sample file
 * won't preview. Handles both base64 and percent-encoded payloads. */
function decodeDataUrl(dataUrl: string, as: 'array' | 'text'): ArrayBuffer | string {
  const comma = dataUrl.indexOf(',')
  const meta = dataUrl.slice(0, comma)
  const payload = dataUrl.slice(comma + 1)
  if (/;base64/i.test(meta)) {
    const binary = atob(payload)
    const bytes = new Uint8Array(binary.length)
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index)
    return as === 'array' ? bytes.buffer : new TextDecoder().decode(bytes)
  }
  const text = decodeURIComponent(payload)
  return as === 'array' ? new TextEncoder().encode(text).buffer : text
}

/** Read the REAL bytes of a file — ArrayBuffer for binary formats, text for text formats —
 * through react-query (the QueryClient comes from AppBuilderProvider, as lib/passwordPolicy.ts
 * relies on). Credentials follow FETCH_CREDENTIALS; a `data:` URI is decoded inline. A raw read
 * of a file field is never the file's bytes. */
function useFileData(url: string, as: 'array' | 'text') {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['file-viewer', url, as],
    enabled: Boolean(url),
    // a file's bytes for a given url don't change — cache them so re-opening a file is instant
    staleTime: Infinity,
    // a 404/expired url should fall to the download card at once, not after a retry storm
    retry: false,
    queryFn: async (): Promise<ArrayBuffer | string> => {
      // self-contained bytes — decode without a fetch (which the connect-src CSP would block).
      if (url.startsWith('data:')) return decodeDataUrl(url, as)
      const res = await fetch(url, { credentials: FETCH_CREDENTIALS })
      if (!res.ok) throw new Error(String(res.status))
      return as === 'array' ? await res.arrayBuffer() : await res.text()
    },
  })
  return { data, loading: isLoading, error: isError }
}

/**
 * Fit to width: the pages inside `outer` keep their natural size and the box holding them is
 * zoomed so the widest one fills `outer`: down when `outer` is narrower, up when it is wider
 * (LB-928: the page fills the preview, with only the box's own padding around it). Nothing is
 * re-flowed, so dragging a pane's divider changes only how big the pages look (DocxPreview's fit).
 * `scale` is the zoom last settled on, for a PDF to draw its page images sharp enough for it.
 */
function useZoomToFit(pages: string, on: boolean, redraw: unknown) {
  // the scrolling box, and the box holding the pages that is zoomed
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const box = outer.current
    const host = inner.current
    if (!on || !box || !host) return
    // the drawn scale follows once a divider drag stops, not on every step of it
    let settle: ReturnType<typeof setTimeout> | undefined
    const fit = () => {
      host.style.zoom = ''
      const widest = Math.max(0, ...Array.from(host.querySelectorAll<HTMLElement>(pages), (p) => p.offsetWidth))
      if (!widest) return
      const cs = getComputedStyle(box)
      const room = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      // a box squeezed to nothing has no room to fit into: leave the pages as they are
      if (room <= 0) return
      const next = room / widest
      host.style.zoom = next !== 1 ? String(next) : ''
      clearTimeout(settle)
      settle = setTimeout(() => setScale(next), 200)
    }
    fit()
    if (typeof ResizeObserver === 'undefined') return () => clearTimeout(settle)
    const watch = new ResizeObserver(fit)
    watch.observe(box)
    return () => {
      watch.disconnect()
      clearTimeout(settle)
    }
  }, [pages, on, redraw])
  return { outer, inner, scale }
}

function DocxView({ url, name, highlightText, fitWidth = false }: { url: string; name: string; highlightText?: string; fitWidth?: boolean }) {
  const { data, loading, error } = useFileData(url, 'array')
  const [failed, setFailed] = useState(false)
  const [drawn, setDrawn] = useState(0)
  const { outer: outerRef, inner: hostRef } = useZoomToFit('section.docx', fitWidth, drawn)

  useEffect(() => {
    const host = hostRef.current
    if (!data || !host) return
    let cancelled = false
    host.innerHTML = ''
    // docx-preview parses the OOXML and reproduces Word's layout into the host element, weighed
    // first and cleaned before it reaches the page: no live javascript: link, no style that
    // reaches the app (drawInPage.ts, 2026-11-13).
    drawDocxInPage(data as ArrayBuffer, host, {
      inWrapper: true,
      breakPages: true,
      renderChanges: true,
      // the file's own fonts and images inline: a blob: address is not one the app's CSP loads
      useBase64URL: true,
    })
      .then(() => {
        if (!cancelled) setDrawn((n) => n + 1)
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })
    return () => {
      cancelled = true
    }
  }, [data, hostRef])

  // The whole document is drawn into `host` at once (breakPages), so a highlight needs no page
  // search — just a fresh scan of its text nodes, re-run whenever the target changes or the
  // document is (re)drawn (legal-repository-field.r.a-click-highlights-the-source-passage).
  useEffect(() => {
    applyHighlightToContainer(hostRef.current, highlightText ?? '', { loose: true })
  }, [highlightText, drawn, hostRef])

  if (loading) return <Loading />
  if (error || failed)
    return <DownloadCard url={url} name={name} note="This document couldn't be previewed." />
  // docx-preview ships the document's own styles — do NOT wrap it in `prose`.
  // read, but not drawn yet: the words over the page while docx-preview draws it (LB-571)
  const drawing = drawn === 0 && (
    <div className="absolute inset-0 grid place-items-center bg-white">
      <OpeningNote text="Opening the document…" />
    </div>
  )
  if (!fitWidth)
    return (
      <div className="relative h-full">
        <div ref={hostRef} className="h-full overflow-auto bg-white p-4" />
        {drawing}
      </div>
    )
  // `fv-paper`: the page's own frame around the pages (the Repository's repository.css), in place
  // of docx-preview's grey band and heavy shadow
  return (
    <div className="relative h-full">
      <div ref={outerRef} className="fv-paper h-full overflow-auto">
        <div ref={hostRef} />
      </div>
      {drawing}
    </div>
  )
}

function SheetView({ url, name }: { url: string; name: string }) {
  const { data, loading, error } = useFileData(url, 'array')
  const parsed = useMemo(() => {
    if (!data) return null
    try {
      const book = XLSX.read(data as ArrayBuffer, { type: 'array' })
      const sheet = book.Sheets[book.SheetNames[0]]
      const rows = XLSX.utils.sheet_to_json<unknown[]>(sheet, { header: 1, blankrows: false })
      return rows.slice(0, 1000)
    } catch {
      return null
    }
  }, [data])

  if (loading) return <Loading />
  if (error || !parsed || parsed.length === 0)
    return <DownloadCard url={url} name={name} note="This spreadsheet couldn't be previewed." />

  const [head, ...body] = parsed
  // widest row (so a short header row doesn't truncate wider data rows), capped like the
  // 1000-row cap so one stray far-column cell in a messy export can't explode the table
  const cols = Math.min(Math.max(...parsed.map((row) => row.length)), 200)
  return (
    <div className="h-full overflow-auto p-2">
      <Table>
        <TableHeader>
          <TableRow>
            {Array.from({ length: cols }, (_, index) => (
              <TableHead key={index}>{String(head[index] ?? '')}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {body.map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              {Array.from({ length: cols }, (_, colIndex) => (
                <TableCell key={colIndex}>{String(row[colIndex] ?? '')}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

/**
 * Every page in one scroller — like the prototype's own PDF pane (prototype/src/repository.js
 * `mv-pdf-page`) and the chat's MediaViewer (clavia/chat/MediaViewer.tsx `PdfPane`), not one
 * page at a time behind ‹ 1 / N › controls. All pages mount together (react-pdf renders each
 * lazily as it scrolls into view), so the highlight search below only needs to find WHICH page
 * holds the target and scroll to it — every page's own text layer is already in the DOM once it
 * has rendered, whatever order that happens in.
 */
function PdfView({ url, name, highlightText, fitWidth = false }: { url: string; name: string; highlightText?: string; fitWidth?: boolean }) {
  const [numPages, setNumPages] = useState(0)
  const [failed, setFailed] = useState(false)
  const target = highlightText ?? ''
  // what to mark on which page's text layer once the search below locates `target`: one page,
  // or two when the passage runs over a page break — empty while searching, not found, or no
  // target. `text` is the page's own words (an exact search for them marks the page), `last`
  // marks their last place on the page (the end of a page whose passage runs on), and only the
  // first part scrolls into view.
  const [marks, setMarks] = useState<PageMark[]>([])
  // which target `highlightPage` belongs to — React's own "reset state when a prop changes"
  // pattern (adjusted during render, not an effect): a new target invalidates a page found for
  // the old one immediately, rather than showing a stale highlight for one extra render.
  const [searchedFor, setSearchedFor] = useState('')
  // the boxes to draw over scanned pages (with no text layer to mark), once the search below
  // finds `target` among the words read off them — one page, or two over a page break
  const [scanHits, setScanHits] = useState<{ page: number; rects: PageRect[] }[]>([])
  if (target !== searchedFor) {
    setSearchedFor(target)
    setMarks([])
    setScanHits([])
  }
  // Same credential rule as the fetch path (FETCH_CREDENTIALS) so PDFs and other formats agree.
  // Memoised so react-pdf doesn't re-fetch every render.
  const file = useMemo(() => ({ url, withCredentials: Boolean(API_BASE) }), [url])
  // pages loaded so far: each one knows its size then, so the fit is measured again as they arrive
  const [pagesLoaded, setPagesLoaded] = useState(0)
  const { outer: scrollRef, inner: pagesRef, scale } = useZoomToFit('.react-pdf__Page', fitWidth, pagesLoaded)
  // a page zoomed up is drawn at that much more detail, so its image is not blurred (LB-928);
  // at most 1.5 times the screen's own, since every page of the file is drawn at once and each
  // image's memory grows with the square of it (a long PDF on a wide pane could take gigabytes)
  const pixelRatio = (typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1) * Math.min(1.5, Math.max(1, scale))
  // every page's own text-layer element, by page number, once it has rendered — a page can
  // render (and so pick up a pending highlight) in any order, well after the search below
  // already knows which page number it is looking for
  const textLayers = useRef(new Map<number, HTMLElement>())
  // the already-loaded document, reused by the per-page text search below instead of a second
  // `getDocument` fetch/parse of the same file
  const pdfRef = useRef<PDFDocumentProxy | null>(null)
  // the words read off each scanned page, by page number — each page is read once per open
  // file, however many fields are clicked (LB-905)
  const scanWords = useRef(new Map<number, Promise<OcrWord[]>>())
  // the browser-side scan reader, started the first time a scanned page is searched and
  // stopped when this file closes
  const scanReader = useRef<Promise<OcrWorker> | null>(null)
  useEffect(
    () => () => {
      void scanReader.current?.then((reader) => reader.terminate()).catch(() => {})
    },
    [],
  )

  // Finds which page `target` reads from, one page at a time, stopping at the first match —
  // through pdf.js's own text content, not the DOM, so a 150-page file's pages don't all need
  // to have rendered first (legal-repository-field.r.a-click-highlights-the-source-passage; the
  // "liability cap on page 7" example). Scrolls that page into view at once, and marks its text
  // layer if it already exists, or leaves that to `onRenderTextLayerSuccess` once it renders.
  useEffect(() => {
    if (!target) {
      textLayers.current.forEach((layer) => applyHighlightToContainer(layer, ''))
      return
    }
    let cancelled = false
    void (async () => {
      try {
        const pdf = pdfRef.current ?? (await pdfjs.getDocument(file).promise)
        pdfRef.current = pdf
        const show = (found: PageMark[]) => {
          if (cancelled) return
          setMarks(found)
          scrollRef.current?.querySelector<HTMLElement>(`[data-page="${found[0]!.page}"]`)?.scrollIntoView({ block: 'center' })
          for (const m of found) {
            const layer = textLayers.current.get(m.page)
            if (layer) applyHighlightToContainer(layer, m.text, { last: m.last, scroll: m === found[0] })
          }
        }
        // each page's own text, read once; pages with (next to) no text of their own are scans,
        // searched below only if no page's own text holds the passage
        const pages: string[][] = []
        const scanned: number[] = []
        for (let n = 1; n <= pdf.numPages; n += 1) {
          if (cancelled) return
          const pg = await pdf.getPage(n)
          const content = await pg.getTextContent()
          const items = content.items
            .map((it) => ('str' in it ? it.str : ''))
            .filter(Boolean)
          pages[n] = items
          if (findSentenceAcrossSpans(items, target)) return show([{ page: n, text: target }])
          if (looksScanned(items)) scanned.push(n)
        }
        const isText = (n: number) => !!pages[n] && !scanned.includes(n)
        // over a page break, or worded a little differently (LB-905)
        const onText = findPassageInTextPages(pages, isText, target)
        if (onText) return show(onText)
        // A scanned page has no text layer to mark, so its words are read in the browser and
        // the passage is boxed over the page image instead (LB-905). The reading can differ
        // from the server's own by a letter here and there, so the match is a loose one.
        const readPage = (n: number): Promise<OcrWord[]> => {
          let words = scanWords.current.get(n)
          if (!words) {
            if (!scanReader.current) {
              const starting = createScanReader()
              // a reader that failed to start is started again on the next click
              starting.catch(() => {
                if (scanReader.current === starting) scanReader.current = null
              })
              scanReader.current = starting
            }
            const reader = scanReader.current
            words = pdf.getPage(n).then(async (pg) => readScannedPage(await reader, pg))
            // a failed read is tried again on the next click, not remembered
            words.catch(() => scanWords.current.delete(n))
            scanWords.current.set(n, words)
          }
          return words
        }
        const showScan = (hits: { page: number; read: OcrWord[]; ranges: MatchRange[] }[]) => {
          if (cancelled) return
          setScanHits(hits.map((h) => ({ page: h.page, rects: rectsForWords(h.read, h.ranges.map((r) => r.index)) })))
        }
        for (const n of scanned) {
          if (cancelled) return
          const read = await readPage(n)
          if (cancelled) return
          const ranges = findSentenceApprox(read.map((w) => w.text), target)
          if (ranges) return showScan([{ page: n, read, ranges }])
          // a two-column stretch the reader took line by line across both columns: the words
          // again, one column at a time, each hit mapped back to its own word's box
          const order = columnOrder(read)
          const inColumns = findSentenceApprox(order.map((i) => read[i]!.text), target)
          if (inColumns) return showScan([{ page: n, read, ranges: inColumns.map((r) => ({ ...r, index: order[r.index]! })) }])
        }
        // a passage over the break between two scanned pages
        for (const n of scanned) {
          if (!scanned.includes(n + 1)) continue
          if (cancelled) return
          const [a, b] = await Promise.all([readPage(n), readPage(n + 1)])
          if (cancelled) return
          const split = findAcrossPageBreak(a.map((w) => w.text), b.map((w) => w.text), target, findSentenceApprox)
          if (split)
            return showScan([
              { page: n, read: a, ranges: split.head },
              { page: n + 1, read: b, ranges: split.tail },
            ])
        }
      } catch (err) {
        // can't load/search the file's text, or read a scanned page — leave nothing highlighted
        console.warn('[FileViewer] passage search failed', err)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [target, file, scrollRef])

  if (failed) return <DownloadCard url={url} name={name} note="This PDF couldn't be previewed." />

  return (
    <div ref={scrollRef} className={fitWidth ? 'fv-paper h-full overflow-auto' : 'bg-muted h-full overflow-auto p-4'}>
      <div ref={pagesRef}>
      <Document
        file={file}
        loading={<Loading pdf />}
        onLoadSuccess={(doc) => {
          setNumPages(doc.numPages)
          pdfRef.current = doc
        }}
        onLoadError={() => setFailed(true)}
        className={fitWidth ? 'flex flex-col items-center gap-6' : 'flex flex-col items-center gap-4'}
      >
        {Array.from({ length: numPages }, (_, i) => {
          const n = i + 1
          return (
            <div key={n} data-page={n}>
              <Page
                loading={<RingWords label="Opening the page…" />}
                pageNumber={n}
                devicePixelRatio={pixelRatio}
                onLoadSuccess={() => setPagesLoaded((k) => k + 1)}
                renderTextLayer
                renderAnnotationLayer
                onRenderTextLayerSuccess={() => {
                  const layer = scrollRef.current?.querySelector<HTMLElement>(`[data-page="${n}"] .react-pdf__Page__textContent`)
                  if (!layer) return
                  textLayers.current.set(n, layer)
                  const m = marks.find((k) => k.page === n)
                  if (m) applyHighlightToContainer(layer, m.text, { last: m.last, scroll: m === marks[0] })
                }}
              >
                {scanHits.map((h, i) => h.page === n && <ScanHighlight key={i} rects={h.rects} scroll={i === 0} />)}
              </Page>
            </div>
          )
        })}
      </Document>
      </div>
    </div>
  )
}

/** Boxes over a scanned page's image where a passage was read (LB-905). A normal page's mark
 * shows mostly through its orange text, which a scan's image cannot take, so these use the
 * warning family's stronger amber, multiplied into the image so the words stay readable (the
 * blend is on the layer itself: it is its own stacking context, so a box inside it would only
 * blend with the empty layer).
 * Positioned in percentages of the page, so they follow any zoom. The first box is scrolled
 * into view as soon as it is drawn. */
function ScanHighlight({ rects, scroll = true }: { rects: PageRect[]; scroll?: boolean }) {
  const firstRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (scroll) firstRef.current?.scrollIntoView({ block: 'center' })
  }, [rects, scroll])
  return (
    <div className="pointer-events-none absolute inset-0 z-[3] mix-blend-multiply" data-testid="scan-highlight">
      {rects.map((r, i) => (
        <div
          key={i}
          ref={i === 0 ? firstRef : undefined}
          className="fv-hl-scan bg-warning-subtle absolute rounded-[2px]"
          style={{
            left: `${r.left * 100}%`,
            top: `${r.top * 100}%`,
            width: `${r.width * 100}%`,
            height: `${r.height * 100}%`,
          }}
        />
      ))}
    </div>
  )
}

function TextView({ url, name }: { url: string; name: string }) {
  const { data, loading, error } = useFileData(url, 'text')
  const text = useMemo(() => {
    const raw = (data as string) ?? ''
    if (!name.toLowerCase().endsWith('.json')) return raw
    try {
      return JSON.stringify(JSON.parse(raw), null, 2)
    } catch {
      return raw
    }
  }, [data, name])

  if (loading) return <Loading />
  if (error) return <DownloadCard url={url} name={name} note="This file couldn't be previewed." />
  return <pre className="h-full overflow-auto whitespace-pre-wrap break-words p-4 text-sm">{text}</pre>
}

function ImageView({ url, name }: { url: string; name: string }) {
  const [failed, setFailed] = useState(false)
  // still loading: the words a file opening says, in the image's place (LB-571)
  const [shown, setShown] = useState(false)
  if (failed) return <DownloadCard url={url} name={name} note="This image couldn't be previewed." />
  return (
    <div className="flex h-full items-center justify-center overflow-auto p-4">
      {!shown && <OpeningNote text="Opening the image…" />}
      <img
        src={url}
        alt={name}
        hidden={!shown}
        onLoad={() => setShown(true)}
        onError={() => setFailed(true)}
        className="max-h-full max-w-full object-contain"
      />
    </div>
  )
}

export function FileViewer({ url, name, mimeType, className, highlightText, fitWidth }: FileViewerProps) {
  // Nothing to fetch or render without a url — show an empty state, not an endless skeleton.
  if (!url) {
    return (
      <div className={cn('flex h-full min-h-0 w-full items-center justify-center p-6', className)}>
        <p className="text-muted-foreground text-sm">No file to preview.</p>
      </div>
    )
  }
  const kind = kindOf(name, mimeType)
  return (
    <div className={cn('h-full min-h-0 w-full', className)}>
      {/* key={url}: PdfView/DocxView hold per-file error and page state; without a remount a
          failed render or a mid-document page index leaks into the next file and strands a valid
          file on the download card. */}
      {kind === 'pdf' && <PdfView key={url} url={url} name={name} highlightText={highlightText} fitWidth={fitWidth} />}
      {kind === 'docx' && <DocxView key={url} url={url} name={name} highlightText={highlightText} fitWidth={fitWidth} />}
      {kind === 'sheet' && <SheetView url={url} name={name} />}
      {kind === 'image' && <ImageView key={url} url={url} name={name} />}
      {kind === 'text' && <TextView url={url} name={name} />}
      {(kind === 'office' || kind === 'unknown') && (
        <DownloadCard
          url={url}
          name={name}
          note={
            kind === 'office'
              ? "Preview isn't available for this Office file yet."
              : "Preview isn't available for this file type."
          }
        />
      )}
    </div>
  )
}
