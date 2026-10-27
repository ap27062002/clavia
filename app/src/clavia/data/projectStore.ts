import { create } from 'zustand'
import { SEED_PROJECTS, type Project } from '@/clavia/data/projects'

interface ProjectStore {
  projects: Project[]
  update: (id: string, change: (p: Project) => void) => void
  add: (p: Project) => void
  remove: (id: string) => void
}

export const useProjectStore = create<ProjectStore>((set) => ({
  projects: SEED_PROJECTS,
  update: (id, change) =>
    set((s) => ({
      projects: s.projects.map((p) => {
        if (p.id !== id) return p
        const next = structuredClone(p)
        change(next)
        next.updated = new Date().toISOString()
        return next
      }),
    })),
  add: (p) => set((s) => ({ projects: [p, ...s.projects] })),
  remove: (id) => set((s) => ({ projects: s.projects.filter((p) => p.id !== id) })),
}))
