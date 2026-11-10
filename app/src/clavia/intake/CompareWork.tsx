// The work, shown while one Compare runs (LB-481), as the reference's compareInto draws it in
// modules-work.js: a row in the document lists for the redline still being made, and, when the
// document pane is open, the working card (shared/WorkingCard.tsx) in it with the steps. Both
// go once the answer comes. On a failure the row goes and the card turns its step red, with
// Try again and Close (LB-559). The words come from `compareWork`.
import { Tile } from '@/clavia/shared/cells'
import { RunCard } from '@/clavia/shared/WorkingCard'
import { WAIT } from '@/clavia/shared/waitCards'
import type { WorkRun } from '@/clavia/shared/workingSteps'
import type { CompareWork } from '@/clavia/intake/compareRun'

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
 *  closed and opened) picks up where it was; "Still working." after 8 s on a step. */
export function CompareWorkCard({ work, run, onRetry, onClose }: { work: CompareWork; run: WorkRun; onRetry: () => void; onClose: () => void }) {
  return (
    <div className="doc-page rqp-page is-working">
      <RunCard work={{ title: work.head, sub: work.sub, steps: work.steps }} run={run} beatMs={WAIT.compare.beatMs} slow={WAIT.compare.slow} onRetry={onRetry} onClose={onClose} />
    </div>
  )
}

/** Any other wait's card in the document pane, in the same place (LB-559). */
export function PaneWorkCard(props: Parameters<typeof RunCard>[0]) {
  return (
    <div className="doc-page rqp-page is-working">
      <RunCard {...props} />
    </div>
  )
}
