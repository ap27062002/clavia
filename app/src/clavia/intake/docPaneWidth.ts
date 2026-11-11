// The width of a request's document pane, once its line is dragged (LB-584). It is kept the way
// the chat's canvas keeps its width (canvas.set-width): in memory, for every request opened
// afterwards, until it is dragged again or the page is reloaded.
//
// It is kept as the document's share of the page, a number of `fr` beside the request's `1fr`,
// rather than in pixels: the request page folds its columns by animating grid-template-columns
// (foldTracks.test.ts), and a browser animates that only between tracks of the same shape, so a
// dragged pane stays `minmax(0, <n>fr)` like the undragged one (`minmax(0, 1.08fr)`).
import { create } from 'zustand'

/** The document's track in `fr` against the request's `1fr`, for a pane `w` wide in a page `hostWidth` wide. */
export function docPaneFr(w: number, hostWidth: number): number {
  return w / Math.max(1, hostWidth - w)
}

/** The sheet's variables for a share: the document's track, and where the line between them sits. */
export function docPaneVars(fr: number): Record<'--rqp-doc-fr' | '--rqp-doc-n', string> {
  return { '--rqp-doc-fr': `${fr}fr`, '--rqp-doc-n': String(fr) }
}

export const useDocPaneStore = create<{ fr: number | null; setFr: (fr: number) => void }>((set) => ({
  fr: null,
  setFr: (fr) => set({ fr }),
}))
