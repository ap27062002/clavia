import { create } from 'zustand'
import { ST_CONNECTORS, ST_SEED, type ConnStatus } from '@/clavia/data/settings'

interface ConnectorStore {
  byId: Record<string, ConnStatus>
  setStatus: (id: string, status: ConnStatus) => void
  disconnect: (id: string) => void
}

const initial: Record<string, ConnStatus> = {}
for (const c of ST_CONNECTORS) {
  initial[c.id] = ST_SEED[c.id] ?? { st: 'off' }
}

export const useConnectorStore = create<ConnectorStore>((set) => ({
  byId: initial,
  setStatus: (id, status) => set((s) => ({ byId: { ...s.byId, [id]: status } })),
  disconnect: (id) => set((s) => ({ byId: { ...s.byId, [id]: { st: 'off' } } })),
}))
