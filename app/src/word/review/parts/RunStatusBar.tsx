/**
 * The line at the foot of the pane while a run is going, as the ChargePoint add-in words it
 * (LB-198): "Gathering edits" with the dots, and about how many of the playbook's clauses are
 * done. The analysis reports no progress, so `done` is an estimate (`estimateDone`).
 */
export default function RunStatusBar({ done, total }: { done: number; total: number }) {
  return (
    <div
      aria-live="polite"
      className="flex shrink-0 items-center gap-1.5 border-t border-[var(--cv-line)] bg-[var(--cv-bg-sunk)] px-4 py-2 text-xs text-[var(--cv-text)] animate-in fade-in-0 slide-in-from-bottom-1 duration-200"
    >
      <span>Gathering edits</span>
      <span aria-hidden className="word-review-dots text-[var(--cv-text-soft)]">
        <span />
        <span />
        <span />
      </span>
      {total > 0 ? (
        <span className="ms-auto text-[var(--cv-text-faint)] tabular-nums">
          {done} of {total}
        </span>
      ) : null}
    </div>
  )
}
