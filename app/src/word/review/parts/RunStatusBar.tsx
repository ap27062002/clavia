/**
 * The note while a run is going: "Gathering Edits" with the dots, in a small floating pill
 * centred near the foot of the list, as the team's Figma frame "Running state" draws it (LB-258).
 * No "N of M": the analysis reports no progress, so any count was only a guess from the clock.
 */
export default function RunStatusBar() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-3 z-10 flex justify-center px-4">
      <div
        aria-live="polite"
        className="flex items-center gap-1.5 rounded-full border border-[var(--cv-line)] bg-[var(--cv-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--cv-text)] shadow-[0_2px_8px_rgb(0_0_0/0.08)] animate-in fade-in-0 slide-in-from-bottom-1 duration-200"
        role="status"
      >
        <span>Gathering Edits</span>
        <span aria-hidden className="word-review-dots text-[var(--cv-text-soft)]">
          <span />
          <span />
          <span />
        </span>
      </div>
    </div>
  )
}
