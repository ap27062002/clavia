import { create } from 'zustand'
import { SEED_REQUESTS, type Request, type RequestActivity, type RequestStatus } from '@/clavia/data/requests'

interface RequestStore {
  requests: Request[]
  setStatus: (id: string, status: RequestStatus) => void
  addActivity: (id: string, activity: RequestActivity) => void
  add: (r: Request) => void
}

export const useRequestStore = create<RequestStore>((set) => ({
  requests: SEED_REQUESTS,
  setStatus: (id, status) =>
    set((s) => ({ requests: s.requests.map((r) => (r.id === id ? { ...r, status, updated: new Date().toISOString() } : r)) })),
  addActivity: (id, activity) =>
    set((s) => ({
      requests: s.requests.map((r) => (r.id === id ? { ...r, activity: [...r.activity, activity], updated: new Date().toISOString() } : r)),
    })),
  add: (r) => set((s) => ({ requests: [r, ...s.requests] })),
}))
