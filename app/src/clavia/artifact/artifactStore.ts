// What the canvas column is showing (the reference's openArtifact /
// closeArtifact state on #main): one artifact at a time, beside the view or
// full screen over it, at a version, and the route it was opened for — moving
// to another page closes it, as the reference's go() does.
import { create } from 'zustand'
import type { ArtifactState } from '@/clavia/artifact/types'

export interface OpenArtifact {
  /** What is shown, and so which viewer shows it (see ./getArtifactState). */
  artifact: ArtifactState
  /** The version being read; null is the latest. */
  vi: number | null
  /** The pathname it belongs to; navigating elsewhere closes it. */
  route: string
  /** Opened full screen from a list: the way out is back to that list. */
  fromList: boolean
  /** Opened from its link (/playbooks/<name>/details): the published version, read-only
   *  for everyone, the owner included, as the enterprise chat's details page is. */
  published?: boolean
  /** Drawn as a page of its own, outside the app's frame (the link's details page): no rail,
   *  no close or full-screen buttons; Home is the way out. */
  page?: boolean
}

interface ArtifactStore {
  open: OpenArtifact | null
  expanded: boolean
  /** The panel's width in px once dragged; null keeps the reference's 54%. */
  width: number | null
  /** A clause just changed from chat, scrolled to and marked when the page draws. */
  flash: string | null
  /** Hides the clause list on every playbook, as the reference's PB.idxHidden. */
  idxHidden: boolean
  /** Beside the view, or full screen over it; `fromList` makes the way out the list it came from. */
  openArtifact: (artifact: ArtifactState, opts: { route: string; full?: boolean; fromList?: boolean; published?: boolean; page?: boolean }) => void
  close: () => void
  setExpanded: (on: boolean) => void
  setVersion: (vi: number | null) => void
  setWidth: (w: number) => void
  setFlash: (id: string | null) => void
  setIdxHidden: (on: boolean) => void
}

export const useArtifactStore = create<ArtifactStore>((set) => ({
  open: null,
  expanded: false,
  width: null,
  flash: null,
  idxHidden: false,
  openArtifact: (artifact, { route, full = false, fromList = false, published = false, page = false }) =>
    set({ open: { artifact, vi: null, route, fromList, published, page }, expanded: full }),
  close: () => set({ open: null, expanded: false }),
  setExpanded: (on) => set({ expanded: on }),
  setVersion: (vi) => set((s) => (s.open ? { open: { ...s.open, vi } } : s)),
  setWidth: (w) => set({ width: w }),
  setFlash: (id) => set({ flash: id }),
  setIdxHidden: (on) => set({ idxHidden: on }),
}))
