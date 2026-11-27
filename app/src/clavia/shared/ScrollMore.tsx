// The foot of a list that loads as you scroll: it asks for more once it comes within reach,
// and says only what is loading or what failed — the prototype's lists have no count line.
//
// The ask is an IntersectionObserver on this line, as History loads its older chats
// (HistoryScreen): the next batch is asked for about a screen BEFORE the end shows, so a
// steady scroll does not stop at an empty edge.
import { useEffect, useRef } from 'react'
import { RingWords } from '@/clavia/shared/Ring'

export function ScrollMore({
  say,
  hasMore,
  loadingMore,
  failed,
  onMore,
  onRetry,
  count,
  reach,
  center,
}: {
  /** what is shown, "1–50 of 132"; nothing to leave it out */
  say?: string
  hasMore: boolean
  loadingMore: boolean
  failed: boolean
  onMore: () => void
  onRetry?: () => void
  /** how many rows are drawn: the reach is checked again after each reveal */
  count?: number
  /** how far ahead of the end the next batch is asked for; a list asks 800px ahead, a small popover only at its own end ('0px') */
  reach?: string
  /** centred, as a narrow dropdown's own foot reads it (a list's wide foot stays at the right) */
  center?: boolean
}) {
  const end = useRef<HTMLDivElement>(null)
  // asks only while there is more and nothing is out or failed — a failed batch waits for
  // Retry, or the observer would ask for it again on every scroll
  const ready = hasMore && !loadingMore && !failed
  useEffect(() => {
    const el = end.current
    if (!el || !ready) return
    // THE ROOT IS THE LIST'S OWN SCROLLER (`.view`), not the window: a target clipped by an
    // overflow ancestor is not seen until it is in that ancestor's box, so a margin on the
    // window's root never reached past it
    const io = new IntersectionObserver((seen) => seen.some((s) => s.isIntersecting) && onMore(), {
      root: scrollerOf(el),
      ...(reach === undefined ? { rootMargin: '800px' } : { rootMargin: reach }),
    })
    io.observe(el)
    return () => io.disconnect()
    // `count`: an observer only reports a change, so after a reveal that leaves the end still
    // in reach a fresh one is made, and its first report asks again
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, onMore, count, reach])

  if (!say && !hasMore && !loadingMore && !failed) return null
  return (
    <div ref={end} className={`flex items-center gap-3 px-4 py-2.5 ${center || (loadingMore && !failed) ? 'justify-center' : 'justify-end'}`} aria-live="polite">
      {failed ? (
        <>
          <span className="mx-created">More could not be loaded.</span>
          {onRetry && (
            <button className="pb-btn" type="button" onClick={onRetry}>
              Retry
            </button>
          )}
        </>
      ) : loadingMore ? (
        <RingWords label="Loading more…" />
      ) : (
        say && <span className="mx-created">{say}</span>
      )}
    </div>
  )
}

/** The nearest ancestor that scrolls, or null (the window) when none does. */
function scrollerOf(el: HTMLElement): HTMLElement | null {
  for (let p = el.parentElement; p; p = p.parentElement) {
    const y = getComputedStyle(p).overflowY
    if (y === 'auto' || y === 'scroll') return p
  }
  return null
}
