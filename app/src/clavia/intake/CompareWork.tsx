// The work, shown while one Compare runs (LB-481), as the reference's compareInto draws it in
// modules-work.js: a row in the document lists for the redline still being made, and, when the
// document pane is open, a card in it with the steps. Both go the moment the answer comes, or
// the call fails. The words come from `compareWork` (compareRun.ts).
import { useEffect, useState } from 'react'
import { ClaviaQuill } from '@/clavia/Quill'
import { Tile } from '@/clavia/shared/cells'
import { COMPARE_STEP_MS, stepAt, type CompareWork } from '@/clavia/intake/compareRun'

const TICK = (
  <svg viewBox="0 0 24 24" width={11} height={11} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5.5 12.5 4 4 9-9.5" />
  </svg>
)

/** The redline still being made, first in the lists: its name and a small ring turning. */
export function ComparePendingRow({ work }: { work: CompareWork }) {
  return (
    <div className="rqp-dc is-pending" aria-busy="true">
      <Tile kind="file" ext="docx" />
      <span className="rqp-person-t">
        <span className="rqp-pc-n">{work.name}</span>
      </span>
      <span className="rqp-dc-ring" role="status" aria-label="Comparing" />
    </div>
  )
}

/** The card in the document pane: Comparing v<a> with v<b>, then the steps, paced from when
 *  the run began so a card drawn again (the pane closed and opened) picks up where it was. */
export function CompareWorkCard({ work, startedAt }: { work: CompareWork; startedAt: number }) {
  const [now, setNow] = useState(() => Date.now())
  const n = stepAt(now - startedAt, work.steps.length)
  const last = n === work.steps.length - 1
  useEffect(() => {
    if (last) return
    const t = setTimeout(() => setNow(Date.now()), COMPARE_STEP_MS - ((now - startedAt) % COMPARE_STEP_MS))
    return () => clearTimeout(t)
  }, [now, startedAt, last])
  return (
    <div className="doc-page rqp-page is-working">
      <div className="rqp-work" role="status" aria-live="polite">
        <div className="rqp-work-h">
          <ClaviaQuill tone="paper" state="work" className="rqp-work-q" />
          <b>{work.head}</b>
        </div>
        <p className="rqp-work-s">{work.sub}</p>
        <div className="rqp-work-steps">
          {work.steps.map((t, i) => (
            <div key={i} className={`rqp-work-step${i < n ? ' is-done' : i === n ? ' is-now' : ''}`}>
              <span className="rqp-work-ic">{i < n ? TICK : null}</span>
              {t}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
