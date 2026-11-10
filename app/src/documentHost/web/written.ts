// A write the web host made to a request's live document (an apply, an undo, an accept), told to
// the page (LB-556): the document's own editor syncs at once instead of at its next round, so a
// card's Apply shows in the document straight away. Same window only; other people's pages still
// pick it up on their own sync.

export const DOC_WRITTEN = 'lb:livedoc-written'

export function announceWrite(artifactId: string | undefined) {
  if (!artifactId || typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent(DOC_WRITTEN, { detail: { artifactId } }))
}

/** Calls back when this page wrote to that live document. Returns the stop. */
export function onWrite(artifactId: string, run: () => void): () => void {
  const listen = (e: Event) => {
    if ((e as CustomEvent<{ artifactId?: string }>).detail?.artifactId === artifactId) run()
  }
  window.addEventListener(DOC_WRITTEN, listen)
  return () => window.removeEventListener(DOC_WRITTEN, listen)
}
