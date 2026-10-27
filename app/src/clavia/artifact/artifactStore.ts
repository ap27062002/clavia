// What the canvas column is showing (the reference's openArtifact /
// closeArtifact state on #main): one artifact at a time, beside the view or
// full screen over it, at a version, and the route it was opened for — moving
// to another page closes it, as the reference's go() does.
import { create } from 'zustand'

export interface OpenArtifact {
  kind: 'playbook' | 'request'
  /** A playbook's id, or a request draft's. */
  id: string
  /** The version being read; null is the latest. */
  vi: number | null
  /** The pathname it belongs to; navigating elsewhere closes it. */
  route: string
  /** Opened full screen from a list: the way out is back to that list. */
  fromList: boolean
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
  openPlaybook: (id: string, opts: { route: string; full?: boolean; fromList?: boolean }) => void
  /** A request being put together in chat, beside its conversation. */
  openRequest: (draftId: string, route: string) => void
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
  openPlaybook: (id, { route, full = false, fromList = false }) =>
    set({ open: { kind: 'playbook', id, vi: null, route, fromList }, expanded: full }),
  openRequest: (id, route) => set({ open: { kind: 'request', id, vi: null, route, fromList: false }, expanded: false }),
  close: () => set({ open: null, expanded: false }),
  setExpanded: (on) => set({ expanded: on }),
  setVersion: (vi) => set((s) => (s.open ? { open: { ...s.open, vi } } : s)),
  setWidth: (w) => set({ width: w }),
  setFlash: (id) => set({ flash: id }),
  setIdxHidden: (on) => set({ idxHidden: on }),
}))
