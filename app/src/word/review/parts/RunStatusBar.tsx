/**
 * The note while a run is going, as www's RunStatusBar draws it: a 44px pill in bg-tertiary at the
 * foot of the pane, under the list, with "Gathering edits" and three dots. No "N of M": the
 * analysis reports no progress, so any count was only a guess from the clock. Styles in
 * review.css, `.word-rv-run-status`.
 */
export default function RunStatusBar() {
  return (
    <div aria-live="polite" className="word-rv-run-status" role="status">
      <span>Gathering edits</span>
      <span aria-hidden className="word-review-dots">
        <span />
        <span />
        <span />
      </span>
    </div>
  )
}
