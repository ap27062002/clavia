// The requests being put together in chat (Submit with Clavia), by draft id.
// The draft's conversation is `rq-ses-<id>`, and the panel beside it shows the
// request as it fills in.
import { create } from 'zustand'
import { blankDraft, type RequestDraft } from '@/clavia/intake/requestDraft'

export interface DraftState {
  d: RequestDraft
  /** The question waiting for an answer. */
  q: string | null
  /** The request it became, once submitted. */
  done: string | null
  /** Sent for signature by Clavia, without waiting for legal. */
  self?: boolean
}

interface DraftStore {
  drafts: Record<string, DraftState>
  create: () => string
  patch: (id: string, change: (s: DraftState) => void) => void
}

let n = 0
export const useDraftStore = create<DraftStore>((set) => ({
  drafts: {},
  create: () => {
    const id = `request-draft-${Date.now().toString(36)}${++n}`
    set((s) => ({ drafts: { ...s.drafts, [id]: { d: blankDraft(), q: null, done: null } } }))
    return id
  },
  patch: (id, change) =>
    set((s) => {
      const cur = s.drafts[id]
      if (!cur) return s
      const next = structuredClone(cur)
      change(next)
      return { drafts: { ...s.drafts, [id]: next } }
    }),
}))

export const draftIdOfThread = (threadId: string) => (threadId.startsWith('rq-ses-') ? threadId.slice(7) : null)
