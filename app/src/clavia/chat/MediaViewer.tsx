// The enterprise chat's media viewer for a file on a sent message (www carbon MediaViewer,
// opened one item at a time as `singleItemPreview` does): a dialog over a blurred page, a dark
// 56px bar with Download and Close, and the file on a dark stage at 90% of it. A PDF has its own
// toolbar (zoom, pages, rotate); a picture is fitted; CSV, Word and text files read in a white
// panel. Esc, Close or a click outside closes it.
import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Document, Page } from 'react-pdf'
import { FileViewer } from '@/components/FileViewer'
import { downloadSentFile, type PreviewKind, type SentFile } from '@/data/composerAttachments'
import '@/clavia/chat/media-viewer.css'
import { RingWords } from '@/clavia/shared/Ring'

const API_BASE = import.meta.env.VITE_ENTITY_API_BASE || ''

const Svg = ({ d, size = 20, w = 1.5 }: { d: string; size?: number; w?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)
const DOWNLOAD = 'M21 15v1.2c0 1.68 0 2.52-.327 3.162a3 3 0 0 1-1.311 1.311C18.72 21 17.88 21 16.2 21H7.8c-1.68 0-2.52 0-3.162-.327a3 3 0 0 1-1.311-1.311C3 18.72 3 17.88 3 16.2V15m14-5-5 5m0 0-5-5m5 5V3'
const CLOSE = 'M18 6 6 18M6 6l12 12'

const ZOOMS = [0.5, 0.75, 1, 1.25, 1.5, 2, 3]

/** A PDF with the enterprise chat's toolbar: name; − 100% +; previous and next page; rotate. */
function PdfPane({ file }: { file: SentFile }) {
  const [pages, setPages] = useState(0)
  const [page, setPage] = useState(1)
  const [zoom, setZoom] = useState(2)
  const [rotate, setRotate] = useState(0)
  const [failed, setFailed] = useState(false)
  const [width, setWidth] = useState(0)
  const scroller = useRef<HTMLDivElement>(null)
  const src = useMemo(() => ({ url: file.url!, withCredentials: Boolean(API_BASE) }), [file.url])
  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const ro = new ResizeObserver(() => setWidth(el.clientWidth))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const go = (n: number) => {
    setPage(n)
    scroller.current?.querySelector(`[data-page="${n}"]`)?.scrollIntoView({ block: 'start' })
  }
  const pageWidth = Math.max(200, Math.min(width - 48, 820)) * ZOOMS[zoom]!
  return (
    <div className="mv-panel mv-pdf">
      <div className="mv-pdf-bar">
        <p className="mv-pdf-name" title={file.name}>
          {file.name}
        </p>
        <span className="mv-group">
          <button type="button" aria-label="Zoom out" disabled={zoom === 0} onClick={() => setZoom((z) => z - 1)}>
            <Svg d="M5 12h14" size={16} />
          </button>
          <p className="mv-zoom">{Math.round(ZOOMS[zoom]! * 100)}%</p>
          <button type="button" aria-label="Zoom in" disabled={zoom === ZOOMS.length - 1} onClick={() => setZoom((z) => z + 1)}>
            <Svg d="M12 5v14m-7-7h14" size={16} />
          </button>
        </span>
        <span className="mv-group">
          <button type="button" aria-label="Previous page" disabled={failed || page <= 1} onClick={() => go(page - 1)}>
            <Svg d="m15.5 18-7-6 7-6" size={16} />
          </button>
          <button type="button" aria-label="Next page" disabled={failed || page >= pages} onClick={() => go(page + 1)}>
            <Svg d="m8.5 18 7-6-7-6" size={16} />
          </button>
        </span>
        <span className="mv-group">
          <button type="button" aria-label="Rotate left" onClick={() => setRotate((r) => (r + 270) % 360)}>
            <Svg d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" size={16} />
          </button>
          <button type="button" aria-label="Rotate right" onClick={() => setRotate((r) => (r + 90) % 360)}>
            <Svg d="M21 12a9 9 0 1 1-3-6.7L21 8m0-5v5h-5" size={16} />
          </button>
        </span>
      </div>
      <div
        className="mv-pdf-pages"
        ref={scroller}
        onScroll={(e) => {
          const top = e.currentTarget.getBoundingClientRect().top
          const shown = [...e.currentTarget.querySelectorAll<HTMLElement>('[data-page]')].find((p) => p.getBoundingClientRect().bottom > top + 40)
          if (shown) setPage(Number(shown.dataset.page))
        }}
      >
        {failed ? (
          <div className="mv-state">
            <span className="mv-state-ic">
              <Svg d="M12 9v4m0 4h.01M10.3 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.7 3.86a2 2 0 0 0-3.4 0z" />
            </span>
            <p className="mv-state-t">Failed to load the pdf</p>
            <p className="mv-state-d">Something went wrong. Please try again</p>
          </div>
        ) : (
          <Document file={src} loading={<div className="mv-state"><RingWords size="md" label="Opening the PDF…" /></div>} onLoadSuccess={(d) => setPages(d.numPages)} onLoadError={() => setFailed(true)}>
            {width > 0 &&
              Array.from({ length: pages }, (_, i) => (
                <div key={i} data-page={i + 1} className="mv-pdf-page">
                  <Page pageNumber={i + 1} width={pageWidth} rotate={rotate} renderTextLayer renderAnnotationLayer loading={<div className="mv-state"><RingWords label="Opening the page…" /></div>} />
                </div>
              ))}
          </Document>
        )}
      </div>
    </div>
  )
}

function Body({ file, kind }: { file: SentFile; kind: PreviewKind }) {
  const [broken, setBroken] = useState(false)
  // an image still loading: the ring and words in its place (LB-571)
  const [shown, setShown] = useState(false)
  if (kind === 'image')
    return broken ? (
      <div className="mv-panel">
        <div className="mv-state">
          <p className="mv-state-t">Preview not available</p>
        </div>
      </div>
    ) : (
      <>
        {!shown && (
          <div className="mv-state">
            <RingWords size="md" label="Opening the image…" />
          </div>
        )}
        <img className="mv-img" src={file.url} alt={file.name} hidden={!shown} onLoad={() => setShown(true)} onError={() => setBroken(true)} />
      </>
    )
  if (kind === 'video') return <video className="mv-img" src={file.url} controls />
  if (kind === 'pdf') return <PdfPane file={file} />
  // CSV, Word, PowerPoint and text read in a white panel; a code file reads as plain text
  return (
    <div className="mv-panel">
      <FileViewer url={file.url!} name={file.name} mimeType={kind === 'code' ? 'text/plain' : file.mimeType} />
    </div>
  )
}

export function MediaViewer({ file, kind, onClose }: { file: SentFile; kind: PreviewKind; onClose: () => void }) {
  const dialog = useRef<HTMLDivElement>(null)
  useEffect(() => {
    // the dialog takes focus, as the platform's modal does, so no button wears a ring on open
    dialog.current?.focus()
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.stopPropagation()
      onClose()
    }
    document.addEventListener('keydown', esc, true)
    const was = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', esc, true)
      document.body.style.overflow = was
    }
  }, [onClose])
  return createPortal(
    <div className="mv-scrim" onClick={onClose}>
      <div className="mv-dialog" role="dialog" aria-modal="true" aria-label={file.name} tabIndex={-1} ref={dialog} onClick={(e) => e.stopPropagation()}>
        <div className="mv-head">
          <span className="mv-title" />
          <span className="mv-acts">
            <button type="button" aria-label="Download" title="Download" onClick={() => void downloadSentFile(file)}>
              <Svg d={DOWNLOAD} />
            </button>
            <button type="button" aria-label="Close" title="Close" onClick={onClose}>
              <Svg d={CLOSE} />
            </button>
          </span>
        </div>
        <div className="mv-stage">
          <Body file={file} kind={kind} />
          <span className="mv-dot" aria-hidden="true" />
        </div>
      </div>
    </div>,
    document.body,
  )
}
