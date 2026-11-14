// When the drawn page is shown (the user's report, 2026-11-14: "sometimes the text is shown first and
// then the styles gets applied"). The page lives in a scriptless frame on an opaque origin, so the
// parent cannot ask its `document.fonts`. The frame's load event is the signal it has: it comes once
// the frame's document is parsed and the font loads its first layout started (the stand-ins, data
// URIs under the frame's CSP, frameFonts.ts) are done. Until then, and until the fit-to-width scale
// is known, the frame is kept out of sight in its own place, so it appears once: styled, right size.
import type { CSSProperties } from 'react'
import type { DocxViewState } from './DocxView'

/** A frame whose load never comes is shown after this, so a page can never stay hidden. */
export const REVEAL_MAX_MS = 4_000

/** Whether the drawn page shows: the frame has loaded this drawing (`loaded` is the srcdoc it loaded) and the scale is set. */
export function frameShown({ srcDoc, loaded, fitted }: { srcDoc: string | null; loaded: string | null; fitted: boolean }): boolean {
  return srcDoc !== null && loaded === srcDoc && fitted
}

/** The frame's style: hidden by visibility (its size, scale and place kept) until it shows. */
export function revealStyle<S extends CSSProperties>(style: S, shown: boolean): S {
  return shown ? style : { ...style, visibility: 'hidden' }
}

/** What the caller is told: a drawing still out of sight is still loading. */
export function reportedState(k: DocxViewState['k'], shown: boolean): DocxViewState['k'] {
  return k === 'drawn' && !shown ? 'loading' : k
}

/** Counts `srcDoc` as loaded after REVEAL_MAX_MS, for a frame whose load event never comes. Returns cancel. */
export function revealLater(srcDoc: string, reveal: (srcDoc: string) => void, ms = REVEAL_MAX_MS): () => void {
  const t = setTimeout(() => reveal(srcDoc), ms)
  return () => clearTimeout(t)
}
