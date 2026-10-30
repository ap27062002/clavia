// The one place the stored rows and the editor's view model are mapped onto each
// other. The editor, the list and the version view all read the view model, so
// this file is where the ticket's field mapping lives and the only place it is
// spelled out:
//
//   view model              OBJ_lb_playbook_clause
//   ──────────              ──────────────────────
//   topic                   title
//   covers                  covers
//   preferred               starting_position
//   preferred_language      starting_drafting
//   walkaway                not_acceptable
//   walkaway_language       not_acceptable_drafting
//   fallbacks[0].text       fallback_1        .language  fallback_1_drafting
//   fallbacks[1].text       fallback_2        .language  fallback_2_drafting
//   fallbacks[2].text       fallback_3        .language  fallback_3_drafting
//   section                 section      (section_order is derived from order)
//   id                      clause_key
//
//   view model              OBJ_lb_playbook
//   ──────────              ───────────────
//   id                      playbook_key        (NOT the record id — see @/data/playbooks)
//   updated (ISO text)      updated_at (epoch ms)
//   updatedAt (epoch ms)    updated_at (epoch ms)   — the comparable one
//   published (an INDEX)    published_version (a NUMBER)
//   owner (a name)          owner (a member key, resolved through @/data/members)
//
//   view model              OBJ_lb_playbook_version
//   ──────────              ───────────────────────
//   when (readable text)    created_at (epoch ms)
//   createdAt (epoch ms)    created_at (epoch ms)   — the comparable one

import {
  MAX_FALLBACKS,
  type PlaybookClauseRow,
  type PlaybookRow,
  type PlaybookVersionRow,
} from '@/data'
import type { Clause, Playbook, PlaybookSnap, PlaybookVersion } from '@/clavia/data/playbooks'

const text = (v: unknown) => (typeof v === 'string' ? v : '')

/** A stored clause row as the editor reads it. */
export function toClause(row: PlaybookClauseRow): Clause {
  const fallbacks = [
    { text: text(row.fallback_1), language: text(row.fallback_1_drafting) },
    { text: text(row.fallback_2), language: text(row.fallback_2_drafting) },
    { text: text(row.fallback_3), language: text(row.fallback_3_drafting) },
  ]
  // A gap is not a fallback. Trailing empties are dropped so "Add Fallback"
  // starts from the real count, but a filled fallback 3 keeps an empty 2 in
  // place, because dropping it would renumber the one below it on save.
  let last = -1
  fallbacks.forEach((f, i) => {
    if (f.text.trim() || f.language.trim()) last = i
  })
  return {
    id: row.clause_key,
    topic: text(row.title),
    section: text(row.section) || 'General',
    covers: text(row.covers),
    preferred: text(row.starting_position),
    preferred_language: text(row.starting_drafting),
    walkaway: text(row.not_acceptable),
    walkaway_language: text(row.not_acceptable_drafting),
    fallbacks: fallbacks.slice(0, last + 1),
  }
}

/**
 * The clause rows a draft asks for, with `section_order` and `clause_order`
 * worked out from the order the clauses are IN.
 *
 * `clause_order` is numbered across the whole playbook, 1-based, the way the
 * seeded rows are (the saas playbook runs 1..10 with its sections contiguous),
 * so a read sorted by section_order then clause_order gives back this exact
 * order. `section_order` is the 1-based position of the section, taken in the
 * order the sections first appear — which is what dragging a clause between
 * sections rearranges.
 */
export function desiredClauseRows(
  playbookKey: string,
  clauses: Clause[],
): Array<Omit<PlaybookClauseRow, 'id' | 'createdTime' | 'modifiedTime'>> {
  const sections: string[] = []
  for (const c of clauses) {
    const name = c.section || 'General'
    if (!sections.includes(name)) sections.push(name)
  }
  return clauses.map((c, i) => {
    const section = c.section || 'General'
    const fb = (n: number) => c.fallbacks[n] ?? { text: '', language: '' }
    return {
      clause_key: c.id,
      playbook: playbookKey,
      section,
      section_order: sections.indexOf(section) + 1,
      clause_order: i + 1,
      title: c.topic ?? '',
      covers: c.covers ?? '',
      starting_position: c.preferred ?? '',
      starting_drafting: c.preferred_language ?? '',
      not_acceptable: c.walkaway ?? '',
      not_acceptable_drafting: c.walkaway_language ?? '',
      fallback_1: fb(0).text,
      fallback_1_drafting: fb(0).language,
      fallback_2: fb(1).text,
      fallback_2_drafting: fb(1).language,
      fallback_3: fb(2).text,
      fallback_3_drafting: fb(2).language,
    }
  })
}

/** An empty clause in a section, keyed the way the object forms a clause key. */
export function blankClause(id: string, section: string): Clause {
  return {
    id,
    topic: '',
    section,
    covers: '',
    preferred: '',
    walkaway: '',
    preferred_language: '',
    walkaway_language: '',
    fallbacks: [],
  }
}

/** True when a clause has room for another fallback — the object holds three. */
export const canAddFallback = (c: Clause) => c.fallbacks.length < MAX_FALLBACKS

/**
 * A version row's snapshot, read tolerantly.
 *
 * The snapshots were copied from the prototype's own objects, so they hold the
 * view model's clause shape. A snapshot written later by the publish automation
 * may hold the stored row shape instead. Accepting both is what keeps an older
 * version from rendering blank, and an unparseable one says so rather than
 * looking like an empty playbook.
 */
export function parseSnapshot(row: PlaybookVersionRow, fallbackName: string): PlaybookSnap {
  const empty: PlaybookSnap = { name: fallbackName, description: '', clauses: [] }
  if (!row.snapshot?.trim()) return empty
  let raw: unknown
  try {
    raw = JSON.parse(row.snapshot)
  } catch {
    return empty
  }
  if (!raw || typeof raw !== 'object') return empty
  const snap = raw as Record<string, unknown>
  const list = Array.isArray(snap.clauses) ? snap.clauses : []
  const clauses = list.map((item, i) => {
    const c = (item ?? {}) as Record<string, unknown>
    // the stored-row shape carries `title`/`starting_position`; the view model
    // carries `topic`/`preferred`
    const isRow = 'starting_position' in c || 'title' in c || 'not_acceptable' in c
    if (!isRow) {
      const fallbacks = Array.isArray(c.fallbacks) ? c.fallbacks : []
      return {
        id: text(c.id) || `snap-${i}`,
        topic: text(c.topic),
        section: text(c.section) || 'General',
        covers: text(c.covers),
        preferred: text(c.preferred),
        walkaway: text(c.walkaway),
        preferred_language: text(c.preferred_language),
        walkaway_language: text(c.walkaway_language),
        fallbacks: fallbacks.slice(0, MAX_FALLBACKS).map((f) => {
          const one = (f ?? {}) as Record<string, unknown>
          return { text: text(one.text), language: text(one.language) }
        }),
      } satisfies Clause
    }
    return toClause({
      ...(c as unknown as PlaybookClauseRow),
      clause_key: text(c.clause_key) || `snap-${i}`,
    })
  })
  return {
    name: text(snap.name) || fallbackName,
    description: text(snap.description),
    clauses,
  }
}

/** A version row as the version menu and the read-only banner read it. */
export function toVersion(
  row: PlaybookVersionRow,
  playbookName: string,
  ownerName: (key: string | undefined) => string,
): PlaybookVersion & { number: number } {
  const by = row.by_label?.trim() || ownerName(row.by) || ''
  return {
    number: row.number,
    name: text(row.name) || `v${row.number}`,
    when: row.created_at ? whenOf(row.created_at) : '',
    // the comparable instant, beside `when`'s wording: `hasUnpublishedChanges`
    // cannot read "Today, 16:40"
    createdAt: row.created_at,
    by,
    snap: parseSnapshot(row, playbookName),
  }
}

/** "Today, 16:40", "Yesterday, 09:12", or "22 Sept" — from epoch milliseconds. */
export function whenOf(epochMs: number) {
  const d = new Date(epochMs)
  const now = new Date()
  const day = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime()
  const diff = Math.round((day(now) - day(d)) / 864e5)
  const hm = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
  if (diff === 0) return `Today, ${hm}`
  if (diff === 1) return `Yesterday, ${hm}`
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    ...(d.getFullYear() === now.getFullYear() ? {} : { year: 'numeric' }),
  })
}

/**
 * The playbooks a new one can be started from (LB-166, "Choose from template").
 *
 * ARCHIVED IS LEFT OUT. An archived playbook is one the team took out of use, and reviews
 * no longer run on it; offering it as a starting point would put retired positions back in
 * circulation under a new name. A draft stays in: a playbook still being written is often
 * the house pattern the next one should follow.
 *
 * The order is the read's — newest change first (`usePlaybooks` sorts on the server), which
 * is also the order the list behind the dialog is in, so the two agree.
 */
export const templateChoices = (rows: PlaybookRow[]): PlaybookRow[] =>
  rows.filter((p) => (p.status ?? 'draft') !== 'archived')

/**
 * What the picker says beside a template's name: how settled that playbook is.
 *
 * The same rule as the list's Version column — a published playbook is known by the version
 * REVIEWS use, a draft by its own. It stands where the reference showed a clause count,
 * which would cost a read of every clause row in the workspace for a figure nobody decides
 * on; how settled a playbook is, is what the choice actually turns on.
 */
export function templateNote(row: PlaybookRow): string {
  if (row.status !== 'live') return `Draft v${row.version ?? 1}`
  return row.published_version == null ? 'Published' : `Published v${row.published_version}`
}

/**
 * A playbook row, its clauses and its history as one view model.
 *
 * `published` is an INDEX into `versions` because that is what the editor's
 * chrome compares against `versions.length - 1`. It is found by matching the
 * version NUMBER rather than by subtracting one, so a history with a gap in its
 * numbering cannot point the "Published" badge at the wrong version.
 */
export function toPlaybook(
  row: PlaybookRow,
  clauseRows: PlaybookClauseRow[],
  versionRows: PlaybookVersionRow[],
  ownerName: (key: string | undefined) => string,
): Playbook {
  const name = text(row.name)
  const versions = versionRows.map((v) => toVersion(v, name, ownerName))
  const publishedAt =
    row.published_version == null
      ? -1
      : versions.findIndex((v) => v.number === row.published_version)
  return {
    id: row.playbook_key,
    name,
    description: text(row.description),
    status: row.status ?? 'draft',
    owner: ownerName(row.owner),
    updated: row.updated_at ? new Date(row.updated_at).toISOString() : '',
    updatedAt: row.updated_at,
    version: row.version ?? versions.length ?? 1,
    clauses: clauseRows.map(toClause),
    versions,
    published: publishedAt < 0 ? null : publishedAt,
  }
}

/**
 * Does this playbook hold work no version has?
 *
 * The question the Publish chrome has to answer, and it cannot be answered from
 * the version history alone: editing a clause writes clause rows and moves the
 * playbook's `updated_at` — through `usePlaybookEditor`'s save and, for a write
 * from anywhere else, through the `LB | playbook.on_clause_change` trigger — but
 * it adds no version row. So `published === versions.length - 1` stays true
 * however much the playbook has changed since, which is the bug this replaces.
 *
 * The real test is the one timestamp pair: the playbook was touched after the
 * newest version was taken. `max(created_at)` rather than the last row's, so a
 * history read in another order still measures against the newest snapshot.
 *
 * False when either side is missing — a playbook with no version yet (nothing to
 * be newer than), or rows from the seed, which carry neither timestamp. Claiming
 * "there are changes" from an absent reading would offer a publish for nothing.
 */
export function hasUnpublishedChanges(pb: Playbook): boolean {
  const newest = (pb.versions ?? []).reduce((at, v) => Math.max(at, v.createdAt ?? 0), 0)
  if (!newest || !pb.updatedAt) return false
  return pb.updatedAt > newest
}

/**
 * The fields of a clause row edited since the last save: what `want` says that `was` did
 * not. Only these are written, on top of the stored row, so a change made elsewhere to the
 * other fields (Clavia's agent, from the chat) is kept. With no `was`, the clause is new
 * here and every field counts.
 */
export function editedSince<T extends object>(want: T, was: T | undefined): Partial<T> {
  if (!was) return want
  return Object.fromEntries(
    Object.entries(want).filter(([k, v]) => v !== (was as Record<string, unknown>)[k]),
  ) as Partial<T>
}
