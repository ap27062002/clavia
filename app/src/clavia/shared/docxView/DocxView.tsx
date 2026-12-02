// A .docx, shown as Word shows it, VIEW ONLY (the platform's DocViewer docx adapter, ported:
// unify-apps/www, packages/carbon/src/components/DocViewer/adapters/DocxAdapter.tsx).
//
// The file is drawn by docx-preview into a scriptless, sandboxed frame: tracked changes as a
// redline with their authors on hover, pages with their own size, margins, headers and footers.
// A file's own Word comments are not drawn (render.ts OPTIONS). Nothing in it can be typed into,
// and nothing it holds can run or fetch.
import { useEffect, useRef, useState } from 'react'
import { frameShown, revealLater, reportedState, revealStyle } from './frameReveal'
import { DocxLoadError, loadDocx } from './load'
import type { DocxRender } from './render'
import { useFitToWidth } from './useFitToWidth'
import OpeningNote from '@/clavia/shared/OpeningNote'

export type DocxViewState =
  | { k: 'loading' }
  | { k: 'drawn'; render: DocxRender }
  | { k: 'too-large' | 'empty-file' | 'gone'; why: string }
  | { k: 'load-failed' | 'render-failed'; why: string }
  /** the bytes are not a Word file: Try again cannot help */
  | { k: 'not-docx' }

/** The file could not be drawn, for any reason: its words are worth showing instead (LB-580). */
export const isDocxFailure = (k: DocxViewState['k']) => k !== 'loading' && k !== 'drawn'

/** What the viewer says for each state that is not a drawn page. */
export function stateLine(state: DocxViewState): string {
  switch (state.k) {
    case 'loading':
      return 'Opening the document…'
    case 'drawn':
      return ''
    case 'too-large':
      return `${state.why} Download it to read it.`
    case 'empty-file':
    case 'gone':
      return state.why
    case 'load-failed':
      return state.why === 'network' ? 'The file could not be loaded. Check your connection and try again.' : `The document could not be loaded: ${state.why}.`
    case 'not-docx':
      return 'This file isn’t a Word document that can be shown. Download it to open it.'
    case 'render-failed':
      return `This file could not be shown: ${state.why}. Download it to read it.`
  }
}

/** Whether Try again is offered: only for a failure that another attempt could get past. */
export const canRetry = (state: DocxViewState) => state.k === 'load-failed' || state.k === 'render-failed'

/** A failure while fetching (`load`) or drawing (`render`) the file, as the viewer says it. */
export function failureState(failure: unknown, stage: 'load' | 'render'): DocxViewState {
  const message = failure instanceof Error ? failure.message : ''
  // JSZip's own words for bytes that are not a zip name its help page, not the reader's problem
  if (/central directory|zip file|corrupted zip/i.test(message)) return { k: 'not-docx' }
  // fetch rejects with a TypeError when the network fails ("Failed to fetch", "Load failed", "NetworkError…")
  if (stage === 'load' && failure instanceof TypeError) return { k: 'load-failed', why: 'network' }
  const why = message ? message.replace(/\.$/, '') : 'no reason was given'
  return { k: stage === 'load' ? 'load-failed' : 'render-failed', why }
}

export function DocxView({
  url,
  title = 'Document',
  from,
  onState,
}: {
  url: string
  title?: string
  /** where the file came from (the stored file, or one made from the live doc), kept on the element for tests and support */
  from?: string
  onState?: (state: DocxViewState['k']) => void
}) {
  const [state, setState] = useState<DocxViewState>({ k: 'loading' })
  const [retry, setRetry] = useState(0)
  const { containerRef, frameStyle, fitted } = useFitToWidth(state.k === 'drawn' ? state.render.naturalWidth : undefined, state.k === 'drawn' ? state.render.widestWidth : undefined)
  // the drawing the frame has loaded (its load event): it shows only then, styled and fitted (frameReveal.ts)
  const [loaded, setLoaded] = useState<string | null>(null)
  const srcDoc = state.k === 'drawn' ? state.render.srcDoc : null
  const shown = frameShown({ srcDoc, loaded, fitted })
  useEffect(() => {
    if (srcDoc === null) return
    return revealLater(srcDoc, setLoaded)
  }, [srcDoc])

  useEffect(() => {
    let current = true
    // the signal skips every stage not yet started once the view closes (docx-preview takes none)
    const controller = new AbortController()
    setState({ k: 'loading' })
    void (async () => {
      let buffer: ArrayBuffer
      try {
        buffer = await loadDocx(url, controller.signal)
      } catch (failure) {
        if (!current) return
        if (failure instanceof DocxLoadError) setState({ k: failure.reason, why: failure.message })
        else setState(failureState(failure, 'load'))
        return
      }
      try {
        // dynamic, so docx-preview stays out of every bundle that only links here
        const { renderDocxToHtml } = await import('./render')
        const render = await renderDocxToHtml(buffer, controller.signal)
        if (!current) return
        if (!render.check.same) console.warn('[DocxView] drawn text differs from the file', render.check)
        setState({ k: 'drawn', render })
      } catch (failure) {
        if (!current) return
        console.warn('[DocxView] could not draw the file', failure)
        setState(failureState(failure, 'render'))
      }
    })()
    return () => {
      // in this order: a mounted view never sees the AbortError
      current = false
      controller.abort()
    }
  }, [url, retry])

  // told once per state, however often the caller passes a new callback
  const report = useRef(onState)
  report.current = onState
  const reported = reportedState(state.k, shown)
  useEffect(() => {
    report.current?.(reported)
  }, [reported])

  if (state.k !== 'drawn') {
    const failed = canRetry(state) || state.k === 'not-docx'
    // a wait is the one ring, its words only for a screen reader (LB-571); the ring is the status
    return (
      <div className="docx-view docx-view--note" data-state={state.k} data-from={from} role={failed ? 'alert' : undefined} aria-busy={state.k === 'loading' ? true : undefined}>
        {state.k === 'loading' ? <OpeningNote text={stateLine(state)} /> : <p className="docx-preview-note">{stateLine(state)}</p>}
        {canRetry(state) && (
          <button className="mx-link" type="button" onClick={() => setRetry((n) => n + 1)}>
            Try again
          </button>
        )}
      </div>
    )
  }
  return (
    <div className="docx-view" data-state="drawn" data-from={from} data-shown={shown ? '' : undefined} aria-busy={shown ? undefined : true}>
      {!state.render.check.same && (
        <p className="docx-preview-warn" role="alert">
          This preview may not match the file exactly. Download it to read the original.
        </p>
      )}
      <div className="docx-view-box" ref={containerRef}>
        <iframe
          className="docx-view-frame"
          // No allow-scripts, no allow-same-origin: scriptless, with an opaque origin. The two popup
          // grants exist only for the http(s) links neutralizeDocxLinks sends to a new tab.
          sandbox="allow-popups allow-popups-to-escape-sandbox"
          srcDoc={state.render.srcDoc}
          style={revealStyle(frameStyle, shown)}
          onLoad={() => setLoaded(state.render.srcDoc)}
          title={title}
        />
      </div>
      {!shown && (
        // the page is drawn but not yet shown: the same ring as while it loads, in the same place
        <div className="docx-view docx-view--note docx-view-opening" data-state="loading">
          <OpeningNote text={stateLine({ k: 'loading' })} />
        </div>
      )}
    </div>
  )
}
