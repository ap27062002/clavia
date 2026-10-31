import { create } from 'zustand'
import { SEED_INTAKE, type IntakeEvent, type IntakeRequest } from '@/clavia/data/intake'
import { signedInName } from '@/data/signedInName'

interface IntakeStore {
  requests: IntakeRequest[]
  update: (id: string, change: (r: IntakeRequest) => void) => void
  /** Says what happened on the request's Activity, now, as you. */
  log: (id: string, e: Omit<IntakeEvent, 'who' | 'when'> & { who?: string }) => void
  add: (r: IntakeRequest) => void
  remove: (id: string) => void
}

export const useIntakeStore = create<IntakeStore>((set) => ({
  requests: SEED_INTAKE,
  update: (id, change) =>
    set((s) => ({
      requests: s.requests.map((r) => {
        if (r.id !== id) return r
        const next = structuredClone(r)
        change(next)
        next.updated = new Date().toISOString()
        return next
      }),
    })),
  log: (id, e) =>
    set((s) => ({
      requests: s.requests.map((r) =>
        r.id === id ? { ...r, updated: new Date().toISOString(), activity: [...r.activity, { who: signedInName(), when: new Date().toISOString(), ...e } as IntakeEvent] } : r,
      ),
    })),
  add: (r) => set((s) => ({ requests: [r, ...s.requests] })),
  remove: (id) => set((s) => ({ requests: s.requests.filter((r) => r.id !== id) })),
}))
