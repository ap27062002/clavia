// A project's playbooks, read from the live playbook rows (LB-49). A project holds
// playbook KEYS — the handle every playbook read and automation uses — so an id no live
// row carries (a prototype seed id) is dropped rather than shown as a row that opens nothing.
import type { PlaybookRow } from '@/data/playbooks'

const plural = (n: number, one: string) => `${n} ${n === 1 ? one : `${one}s`}`
const iso = (epoch: number | undefined) => (typeof epoch === 'number' ? new Date(epoch).toISOString() : '')

export function projectPlaybookItems(ids: string[], rows: PlaybookRow[], counts: Map<string, number>) {
  return ids.flatMap((key) =>
    rows
      .filter((b) => b.playbook_key === key)
      .map((b) => ({
        id: `pb:${key}`,
        type: 'playbook' as const,
        name: b.name ?? '',
        about: plural(counts.get(key) ?? 0, 'clause'),
        updated: iso(b.updated_at),
        ref: key,
      })),
  )
}

/** What the "add playbooks" picker offers, by key; the page leaves out the ones already attached. */
export function playbookChoices(rows: PlaybookRow[], counts: Map<string, number>) {
  return rows.map((b) => ({ id: b.playbook_key, label: b.name || 'Untitled playbook', sub: plural(counts.get(b.playbook_key) ?? 0, 'clause') }))
}
