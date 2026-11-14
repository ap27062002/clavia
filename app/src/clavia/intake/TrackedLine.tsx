import { trackedSpans, trackedTitle } from './redlineMarks'

/**
 * One paragraph of a version's stored text, read only, with its tracked changes always shown
 * (2026-11-12, "we will be keeping the tracking on right now always"): inserted words green and
 * underlined, deleted words red and struck (`.rqp-rl`), who made the change and when on hover.
 * Every word, and every tag that is not a change, is drawn as text: the content is tenant data.
 */
export function TrackedLine({ v }: { v: string }) {
  return (
    <p className="doc-p rqp-rl">
      {trackedSpans(v).map((sp, j) => {
        if (sp.k === 'eq') return sp.s
        const Mark = sp.k
        return (
          <Mark key={j} title={trackedTitle(sp.k, sp.who)} data-kind={sp.who?.kind}>
            {sp.s}
          </Mark>
        )
      })}
    </p>
  )
}
