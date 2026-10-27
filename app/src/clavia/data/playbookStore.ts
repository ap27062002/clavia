// Playbooks and their history (the reference's playbook-view.js data layer).
// The live text is the playbook itself; each version keeps a snapshot of it,
// so the list's Version column and the panel's version menu are one number.
// Typing changes the latest version in place; a change asked for in chat makes
// a new one; restoring an old version adds it again as the newest.
import { create } from 'zustand'
import { SEED_PLAYBOOKS, type Clause, type Playbook, type PlaybookSnap } from '@/clavia/data/playbooks'

export const pbSnap = (pb: Playbook): PlaybookSnap =>
  structuredClone({ name: pb.name, description: pb.description, clauses: pb.clauses })

export const pbUid = (pre: string) => `${pre}-${Math.random().toString(36).slice(2, 7)}`

export const blankClause = (section: string): Clause => ({
  id: pbUid('clause'),
  topic: '',
  section,
  covers: '',
  preferred: '',
  walkaway: '',
  preferred_language: '',
  fallbacks: [],
})

/** "Today, 16:40", "Yesterday, 09:12", or "22 Sept". */
export function pbWhen(iso: string) {
  const d = new Date(iso)
  const now = new Date()
  const day = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime()
  const diff = Math.round((day(now) - day(d)) / 864e5)
  const hm = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
  if (diff === 0) return `Today, ${hm}`
  if (diff === 1) return `Yesterday, ${hm}`
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(d.getFullYear() === now.getFullYear() ? {} : { year: 'numeric' }) })
}

const HISTORY_NAMES = ['First draft', 'Added fallback positions', 'Tightened the liability positions', 'Updated after the Q3 negotiations', 'Clause review']

/* The shipped playbooks come with a past: each version before this one had
   fewer clauses and fewer fallbacks, the way a playbook grows through
   negotiations. */
function withHistory(pb: Playbook): Playbook {
  if (pb.versions?.length) return pb
  const V = Math.max(1, pb.version || 1)
  const end = new Date(pb.updated).getTime()
  const versions = []
  for (let k = 1; k <= V; k++) {
    const snap = pbSnap(pb)
    if (k < V) {
      snap.clauses = snap.clauses.slice(0, Math.max(3, snap.clauses.length - (V - k) * 2))
      if (k === 1) snap.clauses.forEach((c) => (c.fallbacks = c.fallbacks.slice(0, 1)))
    }
    versions.push({
      name: HISTORY_NAMES[Math.min(k - 1, HISTORY_NAMES.length - 1)]!,
      when: pbWhen(new Date(end - (V - k) * 19 * 864e5).toISOString()),
      by: k % 2 ? pb.owner : 'Assistant',
      snap,
    })
  }
  return { ...pb, version: V, versions, published: pb.published !== undefined ? pb.published : pb.status === 'draft' ? null : V - 1 }
}

interface PlaybookStore {
  playbooks: Playbook[]
  /** Changes the latest version where it is (typing on the page). */
  edit: (id: string, change: (pb: Playbook) => void) => void
  /** Makes the change a new version, named for what it did; returns its number. */
  bump: (id: string, name: string, change: (pb: Playbook) => void) => number
  /** Adds version `vi` again as the newest. */
  restore: (id: string, vi: number) => void
  publish: (id: string) => void
  unpublish: (id: string) => void
  duplicate: (id: string) => void
  remove: (id: string) => void
  add: (p: Playbook) => void
}

const touch = (pb: Playbook) => {
  pb.updated = new Date().toISOString()
  pb.versions![pb.versions!.length - 1]!.snap = pbSnap(pb)
}

export const usePlaybookStore = create<PlaybookStore>((set, get) => {
  const change = (id: string, fn: (pb: Playbook) => void) =>
    set((s) => ({
      playbooks: s.playbooks.map((p) => {
        if (p.id !== id) return p
        const next = structuredClone(p)
        fn(next)
        return next
      }),
    }))

  return {
    playbooks: SEED_PLAYBOOKS.map(withHistory),
    edit: (id, fn) =>
      change(id, (pb) => {
        fn(pb)
        touch(pb)
      }),
    bump: (id, name, fn) => {
      change(id, (pb) => {
        fn(pb)
        pb.updated = new Date().toISOString()
        pb.versions!.push({ name, when: 'Just now', by: 'Assistant', snap: pbSnap(pb) })
        pb.version = pb.versions!.length
      })
      return get().playbooks.find((p) => p.id === id)?.version ?? 0
    },
    restore: (id, vi) =>
      change(id, (pb) => {
        const snap = structuredClone(pb.versions![vi]!.snap)
        Object.assign(pb, snap)
        pb.updated = new Date().toISOString()
        pb.versions!.push({ name: `Restored v${vi + 1}`, when: 'Just now', by: 'You', snap: pbSnap(pb) })
        pb.version = pb.versions!.length
      }),
    publish: (id) =>
      change(id, (pb) => {
        pb.status = 'live'
        pb.published = pb.versions!.length - 1
      }),
    unpublish: (id) =>
      change(id, (pb) => {
        pb.status = 'draft'
        pb.published = null
      }),
    duplicate: (id) =>
      set((s) => {
        const src = s.playbooks.find((p) => p.id === id)
        if (!src) return s
        const copy: Playbook = withHistory({
          ...structuredClone(src),
          id: `${src.id}-copy-${Date.now()}`,
          name: `${src.name} copy`,
          status: 'draft',
          version: 1,
          versions: undefined,
          published: null,
          updated: new Date().toISOString(),
        })
        return { playbooks: [copy, ...s.playbooks] }
      }),
    remove: (id) => set((s) => ({ playbooks: s.playbooks.filter((p) => p.id !== id) })),
    add: (p) => set((s) => ({ playbooks: [withHistory(p), ...s.playbooks] })),
  }
})
