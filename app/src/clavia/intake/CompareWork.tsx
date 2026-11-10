// The work, shown while one Compare runs (LB-481), as the reference's compareInto draws it in
// modules-work.js: a row in the document lists for the redline still being made, and, when the
// document pane is open, the working card (shared/WorkingCard.tsx) in it with the steps. Both
// go the moment the answer comes, or the call fails. The words come from `compareWork`.
import { Tile } from '@/clavia/shared/cells'
import { WorkingCard, usePacedStep } from '@/clavia/shared/WorkingCard'
import { COMPARE_STEP_MS, type CompareWork } from '@/clavia/intake/compareRun'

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

/** The working card in the document pane, in place of the version: the title, the document
 *  (or both) and the steps, paced from when the run began so a card drawn again (the pane
 *  closed and opened) picks up where it was. */
export function CompareWorkCard({ work, startedAt }: { work: CompareWork; startedAt: number }) {
  const at = usePacedStep(startedAt, work.steps.length, COMPARE_STEP_MS)
  return (
    <div className="doc-page rqp-page is-working">
      <WorkingCard title={work.head} sub={work.sub} steps={work.steps} at={at} />
    </div>
  )
}
