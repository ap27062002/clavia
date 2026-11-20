// A playbook while it opens: its own frame — the bar, the clause index and the sheet — drawn
// in grey, with the words the caller gives ("Opening the playbook…") on the sheet. A lone grey line on a white
// page read as broken on the link page (Slack, 20 Nov); the frame says the playbook is coming.
// The same in the docked canvas and on the link page, at each of the waits the page goes
// through (its row, the viewer's code, the playbook's reads), so the wait reads as one (LB-571).

import { useLayoutEffect, useState, type ReactNode } from 'react'

// How many of these are on screen. The playbook that replaces one is rendered while it is still
// mounted, so it can tell (`openingShown`) and skip its own fade-in: fading the real playbook in
// from nothing over a frame already drawn read as a flicker (Slack, 20 Nov).
let shown = 0
/** whether a playbook's opening frame is on screen now; read while rendering what replaces it */
export const openingShown = () => shown > 0
const SHIMMER_MS = 1100

const INDEX = [62, 48, 70, 54, 66, 44, 58]
const SHEET = [92, 84, 96, 60, 0, 88, 94, 72, 0, 90, 80, 66]

export default function PlaybookOpening({ children }: { children: ReactNode }) {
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
