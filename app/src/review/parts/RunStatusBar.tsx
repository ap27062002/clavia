/**
 * The note while a run is going, as www's RunStatusBar draws it: a 44px pill in bg-tertiary at the
 * foot of the pane, under the list, with "Gathering edits", three dots and, on its right, how
 * many of the playbook's clauses have finished their run ("N of M", LB-258, LB-842): `done` counts
 * the rows that hold a verdict (`countFinished`), never more than `total`. Styles in review.css,
 * `.word-rv-run-status`.
 */
export default function RunStatusBar({ done, total }: { done: number; total: number }) {
  return (
    <div aria-live="polite" className="word-rv-run-status" role="status">
      <span>Gathering edits</span>
      <span aria-hidden className="word-review-dots">
        <span />
        <span />
        <span />
      </span>
      {total > 0 ? (
        <span className="word-rv-run-count">
          {Math.min(Math.max(done, 0), total)} of {total}
        </span>
      ) : null}
    </div>
  )
}
