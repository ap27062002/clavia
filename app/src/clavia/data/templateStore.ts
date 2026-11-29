// The in-memory Templates "backend": every row the Templates screens read, in one zustand store.
// Screens read it with selectors; they CHANGE it only through `clavia/templates/api/*`, which is
// the seam the real automations replace later. The low-level writers below are for that API
// (and for the few callers outside Templates that already used them).
import { create } from 'zustand'
import {
  SEED_ACTIVITY,
  SEED_COMMENTS,
  SEED_ME,
  SEED_PEOPLE,
  SEED_SETTINGS,
  SEED_SUGGESTIONS,
  SEED_TEMPLATES,
  type Template,
  type TemplateActivity,
  type TemplateCommentThread,
  type TemplatePerson,
  type TemplateSettings,
  type TemplateSuggestion,
} from '@/clavia/data/templates'

export interface TemplateStore {
  /** every template, deleted ones included (they carry `deleted` until Undo runs out) */
  templates: Template[]
  comments: TemplateCommentThread[]
  suggestions: TemplateSuggestion[]
  activity: TemplateActivity[]
  people: TemplatePerson[]
  /** the signed-in person's user id */
  me: string
  settings: TemplateSettings

  /** Merges a patch into one template. Does not move Last updated: the API decides that. */
  update: (id: string, patch: Partial<Template>) => void
  /** Changes a template in place on a copy (its wording, its fields). Does not move Last updated. */
  edit: (id: string, change: (t: Template) => void) => void
  add: (t: Template) => void
  /** Removes the row for good (the API's delete is a soft delete with Undo; this is what runs after). */
  remove: (id: string) => void
  /** Appends Activity lines. */
  log: (...rows: TemplateActivity[]) => void
  /** Dev only: sign in as someone else to try who_may. */
  signInAs: (userId: string) => void
  /** Puts the seed back (tests). */
  reset: () => void
}

const seed = () => ({
  templates: structuredClone(SEED_TEMPLATES),
  comments: structuredClone(SEED_COMMENTS),
  suggestions: structuredClone(SEED_SUGGESTIONS),
  activity: structuredClone(SEED_ACTIVITY),
  people: structuredClone(SEED_PEOPLE),
  me: SEED_ME,
  settings: { ...SEED_SETTINGS },
})

export const useTemplateStore = create<TemplateStore>((set) => ({
  ...seed(),
  update: (id, patch) => set((s) => ({ templates: s.templates.map((t) => (t.id === id ? { ...t, ...patch } : t)) })),
  edit: (id, change) =>
    set((s) => ({
      templates: s.templates.map((t) => {
        if (t.id !== id) return t
        const next = structuredClone(t)
        change(next)
        return next
      }),
    })),
  add: (t) => set((s) => ({ templates: [t, ...s.templates] })),
  remove: (id) => set((s) => ({ templates: s.templates.filter((t) => t.id !== id) })),
  log: (...rows) => set((s) => ({ activity: [...rows, ...s.activity] })),
  signInAs: (userId) => set({ me: userId }),
  reset: () => set(seed()),
}))

/** Templates that are not deleted: what every screen lists. */
export const liveTemplates = (s: Pick<TemplateStore, 'templates'>) => s.templates.filter((t) => !t.deleted)
/** One template that is not deleted. */
export const findTemplate = (s: Pick<TemplateStore, 'templates'>, id: string | undefined) => s.templates.find((t) => t.id === id && !t.deleted)
export const personName = (s: Pick<TemplateStore, 'people'>, id: string) => (id === 'clavia' ? 'Clavia' : s.people.find((p) => p.id === id)?.name ?? 'Someone')
