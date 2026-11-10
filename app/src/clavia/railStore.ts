// The nav rail's fold. A screen whose chat shares the width with a panel beside it asks for the
// rail folded while it is open (Submit with AI, LB-351; a playbook docked beside its chat, LB-576)
// with useFoldedRail; leaving puts back the rail the person had. A fold the person makes or undoes
// on that screen is theirs and is kept.
// The person's own fold is remembered in this browser, so a reload draws the rail they left
// (LB-511); a fold a screen asks for is never written there. With nothing remembered the rail
// opens folded to its icons (LB-562).
import { useLayoutEffect } from 'react'
import { create } from 'zustand'
import type { OpenArtifact } from '@/clavia/artifact/artifactStore'
import { CanvasType } from '@/clavia/artifact/types'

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

const STORAGE_KEY = 'clavia.rail'

// localStorage throws in a sandboxed frame and in some private modes, and is missing in tests.
// The fold is a preference: failing to read or write it leaves the rail folded, never broken.
export function readStoredRail(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== 'expanded'
  } catch {
    return true
  }
}

export function storeRail(collapsed: boolean): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, collapsed ? 'collapsed' : 'expanded')
  } catch {
    /* ignored: see readStoredRail */
  }
}

export const useRailStore = create<RailStore>((set) => ({
  collapsed: readStoredRail(),
  before: null,
  folds: 0,
  // the person's own choice: nothing is put back over it when the screen closes, and a reload keeps it
  toggle: () =>
    set((s) => {
      storeRail(!s.collapsed)
      return { collapsed: !s.collapsed, before: null }
    }),
  fold: () =>
    set((s) => (s.folds === 0 ? { folds: 1, collapsed: true, before: s.collapsed } : { folds: s.folds + 1 })),
  unfold: () =>
    set((s) => {
      const folds = Math.max(0, s.folds - 1)
      if (folds > 0) return { folds }
      return s.before === null ? { folds } : { folds, collapsed: s.before, before: null }
    }),
}))

/** Folds the rail while the calling screen is open and `on`. A layout effect, so the open rail is never painted. */
export function useFoldedRail(on = true) {
  useLayoutEffect(() => {
    if (!on) return
    useRailStore.getState().fold()
    return () => useRailStore.getState().unfold()
  }, [on])
}

/** The playbook this chat is about is open beside it (LB-576); one opened from a list is not beside a chat. */
export const playbookDockedBeside = (open: OpenArtifact | null, playbookKey: string | null) =>
  !!open && !!playbookKey && !open.fromList && open.artifact.type === CanvasType.Playbook && open.artifact.props.entityId === playbookKey

/**
 * No rail while a playbook opened from a list fills the window: its link's page has none
 * (PlaybookDetailsPage), so the owner and a person it is shared with see the same page (LB-279).
 * Beside a chat, or any other artifact, keeps the rail.
 */
export const railHiddenFor = (open: OpenArtifact | null, expanded: boolean) =>
  !!open && expanded && open.fromList && open.artifact.type === CanvasType.Playbook
