import { create } from 'zustand'
import { SEED_TEMPLATES, type Template } from '@/clavia/data/templates'

interface TemplateStore {
  templates: Template[]
  update: (id: string, patch: Partial<Template>) => void
  /** Changes a template in place (its wording, its fields). */
  edit: (id: string, change: (t: Template) => void) => void
  duplicate: (id: string) => void
  remove: (id: string) => void
  add: (t: Template) => void
}

export const useTemplateStore = create<TemplateStore>((set) => ({
  templates: SEED_TEMPLATES,
  update: (id, patch) =>
    set((s) => ({ templates: s.templates.map((t) => (t.id === id ? { ...t, ...patch, updated: new Date().toISOString() } : t)) })),
  edit: (id, change) =>
    set((s) => ({
      templates: s.templates.map((t) => {
        if (t.id !== id) return t
        const next = structuredClone(t)
        change(next)
        next.updated = new Date().toISOString()
        return next
      }),
    })),
  duplicate: (id) =>
    set((s) => {
      const src = s.templates.find((t) => t.id === id)
      if (!src) return s
      const copy: Template = {
        ...structuredClone(src),
        id: `${src.id}-copy-${Date.now()}`,
        name: `${src.name} copy`,
        status: 'draft',
        used: 0,
        version: 1,
        updated: new Date().toISOString(),
      }
      return { templates: [copy, ...s.templates] }
    }),
  remove: (id) => set((s) => ({ templates: s.templates.filter((t) => t.id !== id) })),
  add: (t) => set((s) => ({ templates: [t, ...s.templates] })),
}))
