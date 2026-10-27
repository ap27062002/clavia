import { create } from 'zustand'
import { SEED_PLAYBOOKS, type Clause, type Playbook } from '@/clavia/data/playbooks'

interface PlaybookStore {
  playbooks: Playbook[]
  updateClause: (playbookId: string, clauseId: string, patch: Partial<Clause>) => void
  reorderClauses: (playbookId: string, clauseIds: string[]) => void
  duplicate: (id: string) => void
  remove: (id: string) => void
  add: (p: Playbook) => void
}

export const usePlaybookStore = create<PlaybookStore>((set) => ({
  playbooks: SEED_PLAYBOOKS,
  updateClause: (playbookId, clauseId, patch) =>
    set((s) => ({
      playbooks: s.playbooks.map((p) =>
        p.id !== playbookId
          ? p
          : { ...p, updated: new Date().toISOString(), clauses: p.clauses.map((c) => (c.id === clauseId ? { ...c, ...patch } : c)) },
      ),
    })),
  reorderClauses: (playbookId, clauseIds) =>
    set((s) => ({
      playbooks: s.playbooks.map((p) => {
        if (p.id !== playbookId) return p
        const byId = new Map(p.clauses.map((c) => [c.id, c]))
        return { ...p, clauses: clauseIds.map((id) => byId.get(id)!).filter(Boolean) }
      }),
    })),
  duplicate: (id) =>
    set((s) => {
      const src = s.playbooks.find((p) => p.id === id)
      if (!src) return s
      const copy: Playbook = { ...structuredClone(src), id: `${src.id}-copy-${Date.now()}`, name: `${src.name} copy`, status: 'draft', version: 1, updated: new Date().toISOString() }
      return { playbooks: [copy, ...s.playbooks] }
    }),
  remove: (id) => set((s) => ({ playbooks: s.playbooks.filter((p) => p.id !== id) })),
  add: (p) => set((s) => ({ playbooks: [p, ...s.playbooks] })),
}))
