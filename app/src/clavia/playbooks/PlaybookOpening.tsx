// A playbook while it opens: its own frame — the bar, the clause index and the sheet — drawn
// in grey, with the words the caller gives ("Opening the playbook…") on the sheet. A lone grey line on a white
// page read as broken on the link page (Slack, 20 Nov); the frame says the playbook is coming.
// The same in the docked canvas and on the link page, at each of the waits the page goes
// through (its row, the viewer's code, the playbook's reads), so the wait reads as one (LB-571).

import { useLayoutEffect, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { CLOSE_D, Ic } from '@/clavia/artifact/components/icons'
import { closeTo } from '@/clavia/artifact/viewers/leadButton'

// How many of these are on screen. The playbook that replaces one is rendered while it is still
// mounted, so it can tell (`openingShown`) and skip its own fade-in: fading the real playbook in
// from nothing over a frame already drawn read as a flicker (Slack, 20 Nov).
let shown = 0
/** whether a playbook's opening frame is on screen now; read while rendering what replaces it */
export const openingShown = () => shown > 0
const SHIMMER_MS = 1100

const INDEX = [62, 48, 70, 54, 66, 44, 58]
const SHEET = [92, 84, 96, 60, 0, 88, 94, 72, 0, 90, 80, 66]

/**
 * The side view's Close while the playbook still opens: nothing blocks the close while a read runs
 * (canvas.close.k.input-while-busy), so a slow read can be left at once, the same way the loaded
 * header's Close leaves (closeTo). A read that answers after it lands on no panel. The link page
 * has none: Home or Back is its way out.
 */
function OpeningClose() {
  const open = useArtifactStore((s) => s.open)
  const close = useArtifactStore((s) => s.close)
  const navigate = useNavigate()
  if (!open || open.page) return null
  const onClose = () => {
    const to = closeTo(open)
    close()
    if (to) navigate(to)
  }
  return (
    <div className="deck-top-actions">
      <button className="icon-btn icon-btn-canvas" type="button" aria-label="Close" title="Close" onClick={onClose}>
        <Ic d={CLOSE_D} />
      </button>
    </div>
  )
}

/** `closable`: drawn in the canvas, where the open playbook can be closed while it opens (LB-1167). */
export default function PlaybookOpening({ children, closable = false }: { children: ReactNode; closable?: boolean }) {
  useLayoutEffect(() => {
    shown += 1
    return () => {
      shown -= 1
    }
  }, [])
  // each wait (the row, the viewer's code, the reads) draws its own frame; the shimmer keeps the
  // clock's phase, so one frame handing over to the next does not jump it back to its start
  const [phase] = useState(() => `-${Math.round(performance.now() % SHIMMER_MS)}ms`)
  return (
    <div className="deck-view pbv-opening" data-kind="playbook" role="status" aria-busy="true" style={{ '--pbv-sk-phase': phase } as React.CSSProperties}>
      <header className="deck-top">
        <span className="pbv-sk pbv-sk-mark" />
        <span className="pbv-sk pbv-sk-name" />
        {closable && <OpeningClose />}
      </header>
      <div className="artifact-shell">
        <div className="pbv">
          <div className="pbv-idx-wrap">
            <aside className="pbv-idx" aria-hidden="true">
              <span className="pbv-sk pbv-sk-head" />
              {INDEX.map((w, i) => (
                <span key={i} className="pbv-sk pbv-sk-line" style={{ width: `${w}%` }} />
              ))}
            </aside>
          </div>
          <div className="pbv-scroll">
            <div className="pbv-sheet">
              <div className="pbv-opening-body">
                <p className="pbv-opening-words">{children}</p>
                <span className="pbv-sk pbv-sk-title" aria-hidden="true" />
                {SHEET.map((w, i) =>
                  w ? (
                    <span key={i} className="pbv-sk pbv-sk-line" style={{ width: `${w}%` }} aria-hidden="true" />
                  ) : (
                    <span key={i} className="pbv-sk-gap" aria-hidden="true" />
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
