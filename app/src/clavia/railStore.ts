// The nav rail's fold. A screen whose chat shares the width with a panel beside it asks for the
// rail folded while it is open (Submit with AI, LB-351) with useFoldedRail; leaving puts back the
// rail the person had. A fold the person makes or undoes on that screen is theirs and is kept.
import { useLayoutEffect } from 'react'
import { create } from 'zustand'

interface RailStore {
  collapsed: boolean
  /** the rail as the person had it before a screen folded it; null when nothing is held */
  before: boolean | null
  /** how many open screens ask for the fold */
  folds: number
  toggle: () => void
  fold: () => void
  unfold: () => void
}

export const useRailStore = create<RailStore>((set) => ({
  collapsed: false,
  before: null,
  folds: 0,
  // the person's own choice: nothing is put back over it when the screen closes
  toggle: () => set((s) => ({ collapsed: !s.collapsed, before: null })),
  fold: () =>
    set((s) => (s.folds === 0 ? { folds: 1, collapsed: true, before: s.collapsed } : { folds: s.folds + 1 })),
  unfold: () =>
    set((s) => {
      const folds = Math.max(0, s.folds - 1)
      if (folds > 0) return { folds }
      return s.before === null ? { folds } : { folds, collapsed: s.before, before: null }
    }),
}))

/** Folds the rail while the calling screen is open. A layout effect, so the open rail is never painted. */
export function useFoldedRail() {
  useLayoutEffect(() => {
    useRailStore.getState().fold()
    return () => useRailStore.getState().unfold()
  }, [])
}
