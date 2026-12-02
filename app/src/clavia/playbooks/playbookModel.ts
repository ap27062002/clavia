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
//   fallbacks[3].text       fallback_4        .language  fallback_4_drafting
//   section                 section      (section_order is derived from order)
//   id                      clause_key
//
//   view model              OBJ_lb_playbook
//   ──────────              ───────────────
//   id                      playbook_key        (NOT the record id — see @/data/playbooks)
//   updated (ISO text)      updated_at (epoch ms)
//   updatedAt (epoch ms)    updated_at (epoch ms)   — the comparable one
//   published (an INDEX)    published_version (a NUMBER)
//   owner (a name)          ownerUserId (platform row metadata, resolved through @/data/users)
//   updatedBy (a name)      lastModifiedBy (platform row metadata, resolved the same way)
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
    { text: text(row.fallback_4), language: text(row.fallback_4_drafting) },
  ]
  // A gap is not a fallback. Trailing empties are dropped so "Add Fallback"
  // starts from the real count, but a filled fallback 4 keeps an empty 3 in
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
      fallback_4: fb(3).text,
      fallback_4_drafting: fb(3).language,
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

/** True when a clause has room for another fallback — the object holds four. */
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
  // a snapshot that is there but cannot be read is not an empty playbook: opening it says so
  const unreadable: PlaybookSnap = { ...empty, unreadable: true }
  let raw: unknown
  try {
    raw = JSON.parse(row.snapshot)
  } catch {
    return unreadable
  }
  if (!raw || typeof raw !== 'object') return unreadable
  const snap = raw as Record<string, unknown>
  const list = Array.isArray(snap.clauses) ? snap.clauses : []
  const clauses = list.map((item, i) => {
    const c = (item ?? {}) as Record<string, unknown>
    // the stored-row shape carries `title`/`starting_position`; the view model
    // carries `topic`/`preferred`. The publish automation leaves empty wordings out, so a
    // clause it wrote with none still says which it is by its `clause_order`
    const isRow = 'starting_position' in c || 'title' in c || 'not_acceptable' in c || 'clause_order' in c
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
      // the publish automation writes the clause's key as `id`, with the `<playbook_key>-`
      // in front of it taken off (lb-playbook-publish). Read as `snap-<n>`, a published
      // clause matched no stored clause, so a comment on its words was never saved (PB-23);
      // `snapshotClauseKeys` gives the stored keys it can stand for
      clause_key: text(c.clause_key) || text(c.id) || `snap-${i}`,
    })
  })
  return {
    name: text(snap.name) || fallbackName,
    description: text(snap.description),
    clauses,
  }
}

/**
 * The stored clause keys a clause on screen can stand for, likeliest first. A clause of the
 * playbook as it is now carries its own key; one read from a published snapshot carries the
 * key with `<playbook_key>-` taken off, which only the playbook's key can put back.
 */
export function snapshotClauseKeys(id: string, playbookKey: string): string[] {
  if (!id || id.startsWith(`${playbookKey}-`)) return [id]
  return [id, `${playbookKey}-${id}`]
}

/**
 * The name the Enterprise Brain import gives the version it writes. Every version is named
 * "Version <n>" (lb-playbook-publish), so this one reads as its number does (LB-288).
 */
const IMPORTED_NAME = 'Imported from Enterprise Brain'

/**
 * The words for a person id, as `personLabel` (`@/data/users`) gives them for one users lookup:
 * the name, a stored label, nothing while loading, or else "Unknown user".
 */
export type PersonWords = (id: string | undefined, stored?: string) => string

/** A version row as the version menu and the read-only banner read it. */
export function toVersion(
  row: PlaybookVersionRow,
  playbookName: string,
  person: PersonWords,
): PlaybookVersion & { number: number } {
  // the version's author is the user whose run wrote the row; the stored label is only
  // for rows written from outside the app, whose author this app cannot look up, and its
  // "Unknown user" placeholder is not a name (conv.deleted-link.r.a-person-with-no-name-reads-unknown-user)
  const by = person(row.ownerUserId, row.by_label)
  // read with no fallback name, so a snapshot's own title is told apart from today's name
  const own = parseSnapshot(row, '')
  const snap = own.name ? own : { ...own, name: playbookName }
  return {
    number: row.number,
    // the version's own title, as the enterprise chat's version menu names a row: the stored
    // name, else the title its snapshot was taken under, else its number — never today's
    // name, which would title every such version alike
    name: text(row.name) === IMPORTED_NAME ? `Version ${row.number}` : text(row.name) || own.name || `v${row.number}`,
    when: row.created_at ? whenOf(row.created_at) : '',
    // the comparable instant, beside `when`'s wording: `hasUnpublishedChanges`
    // cannot read "Today, 16:40"
    createdAt: row.created_at,
    by,
    snap,
  }
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const DAYS_AGO_LIMIT = 7

/**
 * A version's date and time, as the enterprise chat's version menu writes them
 * (CanvasVersionSwitcherHelper.getVersionTimestampLabels): "Today", "Yesterday", "N days ago"
 * inside a week, then "Oct 3", or "3 Oct 2025" in another year; the time on the 24-hour clock.
 */
export function versionTimestamp(epochMs: number, now: Date = new Date()): { date: string; time: string } {
  const d = new Date(epochMs)
  const day = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime()
  const daysAgo = Math.round((day(now) - day(d)) / 864e5)
  const pad = (n: number) => String(n).padStart(2, '0')
  const time = `${pad(d.getHours())}:${pad(d.getMinutes())}`
  let date: string
  if (daysAgo <= 0) date = 'Today'
  else if (daysAgo === 1) date = 'Yesterday'
  else if (daysAgo < DAYS_AGO_LIMIT) date = `${daysAgo} days ago`
  else if (d.getFullYear() === now.getFullYear()) date = `${MONTHS[d.getMonth()]} ${d.getDate()}`
  else date = `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
  return { date, time }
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
  person: PersonWords,
): Playbook {
  const name = text(row.name)
  const versions = versionRows.map((v) => toVersion(v, name, person))
  const publishedAt =
    row.published_version == null
      ? -1
      : versions.findIndex((v) => v.number === row.published_version)
  return {
    id: row.playbook_key,
    name,
    description: text(row.description),
    status: row.status ?? 'draft',
    owner: person(row.ownerUserId),
    updatedBy: person(row.lastModifiedBy),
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
 * Which version PlaybookArtifact shows, as an index into `versions`, or `null` for the live
 * draft (`vi` on `PlaybookView`): `requested` (the artifact store's own `vi`, from the version
 * switcher) when set; else the owner's own newest (`last`); else, for anyone who may see the
 * playbook but not edit it, the version it was PUBLISHED at — or, when it has never been
 * published at all (`published` is `null`), the live draft itself, `null`, never `last` (LB-913
 * round 3, found on QA: a chat-shared Commenter, and the same way a Legal Admin who is not an
 * editor, used to read a never-published draft's `?? last` as `-1`, an index into an EMPTY
 * `versions` array — neither the live draft nor a real version — so the panel showed the
 * "published before any clause was written" empty state on a playbook that was never published).
 */
export function viewedVersionIndex(args: { requested: number | null; owner: boolean; published: number | null; last: number }): number | null {
  if (args.requested != null) return args.requested
  if (args.owner) return args.last
  return args.published
}

/**
 * The version number a Playbooks list row's Version cell names: the published version for a live
 * playbook, else the playbook's own version number (obj-lb-playbook.r.the-list-figures).
 */
export function listedVersionNumber(row: Pick<PlaybookRow, 'status' | 'published_version' | 'version'>): number {
  return row.status === 'live' && row.published_version != null ? row.published_version : (row.version ?? 1)
}

/**
 * The number a read-only canvas marks in its header: the number of the version on screen, from the
 * index `viewedVersionIndex` gave — or, for a version row that states no number of its own, the
 * same number the Playbooks list's Version cell shows (`listedVersionNumber`), so the open playbook
 * and its row can never name two different versions (LB-1277,
 * dec.2026-11-29.a-read-only-playbook-shows-its-version).
 */
export function viewedVersionNumber(args: { fallback: number; index: number | null; versions: PlaybookVersion[] }): number {
  const at = args.index ?? args.versions.length - 1
  return args.versions[at]?.number ?? args.fallback
}

/**
 * How many clauses a version's saved text holds, or `undefined` when there is no count to trust: a
 * version row with no saved text of its own, or one whose text cannot be read, says nothing about
 * how many clauses it held (LB-1277).
 */
export function snapshotClauseCount(row: PlaybookVersionRow): number | undefined {
  if (!row.snapshot?.trim()) return undefined
  const snap = parseSnapshot(row, '')
  return snap.unreadable ? undefined : snap.clauses.length
}

/**
 * Is PlaybookView showing the live draft (`vi === null`), but to someone who may not edit it
 * (`readOnly`)? True only for that combination — never a real, numbered version (`vi` a
 * number), and never the owner's own editable draft (`vi === null && !readOnly`). Decides the
 * empty-state wording for a draft with no clauses: "published before any clause was written"
 * is wrong here, because this one never was (LB-913 round 3).
 */
export const isReadOnlyDraftView = (vi: number | null, readOnly: boolean): boolean => vi == null && readOnly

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

// ─── The positions of a clause, as the reference app lays them out (LB-494) ────────────

/** The names of a clause's positions, as the Word add-in's picker names them (positionLabels.ts). */
export const STARTING_POSITION = 'Starting Position'
export const NOT_ACCEPTABLE = 'Not acceptable'
/**
 * A fallback card's name, out of `count` fallbacks: a lone fallback is just Fallback, as the
 * reference app has it (playbook-view.js "(fb.n ? `Fallback ${fb.n + 1}` : 'Fallback')"); with
 * two or more every one is numbered, Fallback 1, Fallback 2 … (LB-494, QA: "in case 2
 * fallbacks, first fallback should say fallback 1"). The Word add-in's picker numbers every one
 * (positionLabels.ts).
 */
export const fallbackLabel = (index: number, count: number) => (count > 1 ? `Fallback ${index + 1}` : 'Fallback')

export type PositionCard =
  | { kind: 'preferred'; label: string }
  | { kind: 'fallback'; label: string; index: number }
  | { kind: 'walkaway'; label: string }

/**
 * The position cards of a clause, top to bottom, as the reference app has them: Starting
 * Position, Not acceptable, then the fallbacks (LB-494; it reverses PB-02, which had put
 * Not acceptable last). Only the order on screen; the stored row keeps its own columns, and a
 * fallback added is pushed onto `fallbacks`, so it lands last.
 */
export function positionCards(c: Pick<Clause, 'fallbacks'>): PositionCard[] {
  return [
    { kind: 'preferred', label: STARTING_POSITION },
    { kind: 'walkaway', label: NOT_ACCEPTABLE },
    ...c.fallbacks.map((_, index) => ({ kind: 'fallback' as const, label: fallbackLabel(index, c.fallbacks.length), index })),
  ]
}

// ─── The clause list in a narrow playbook (PB-04, PB-05, LB-290) ───────────────────────

/**
 * Below this width the playbook is narrow: the comments pane open at ~1024px, or the playbook
 * docked beside the chat. The clause list stays on the left, beside the sheet, open unless the
 * person hides it (LB-290: never laid over the sheet), only slimmer (`.pbv.is-narrow`).
 */
export const NARROW_PLAYBOOK_PX = 720

/** Is a playbook this wide narrow? 0 is not measured yet. */
export const isNarrowPlaybook = (width: number) => width > 0 && width < NARROW_PLAYBOOK_PX

/** Below this width the comments pane (at least 380px) would leave the sheet a sliver. */
export const COMMENTS_BESIDE_MIN_PX = 700

/**
 * Where the comments pane goes in a playbook this wide: beside the sheet, or laid over it
 * from the right, as a drawer, when side by side would crush the sheet (docked beside the
 * chat, a small window). `width` 0 is not measured yet.
 */
export const commentsBeside = (width: number): 'beside' | 'over' => (width > 0 && width < COMMENTS_BESIDE_MIN_PX ? 'over' : 'beside')

/**
 * The name the playbook carries while the sheet's title reads `typed`: the typed name with the
 * spaces at its ends taken off (obj-lb-playbook.rename.r.rename-writes-the-name), or, when it is
 * emptied, the name it had when the field was entered, so nothing is written
 * (obj-lb-playbook.rename.r.a-blank-name).
 */
export function titleToKeep(typed: string, was: string): string {
  return typed.trim() || was
}

/**
 * The name an emptied title goes back to, after the playbook's name moved to `name` while the
 * field was in use. A name this field carried itself (`sent`, since it was entered) leaves `was`
 * as it is; any other name came from elsewhere (the agent, or a re-read after another tab's
 * rename) and is the newest saved name, so it becomes `was`: an emptied title never writes back
 * the name from before it (obj-lb-playbook.rename.r.a-blank-name).
 */
export function titleWasAfter(was: string, name: string, sent: ReadonlySet<string>): string {
  return sent.has(name) ? was : name
}

/**
 * The name a section's clauses carry while its name field reads `typed`
 * (obj-lb-playbook-clause.rename-section.r.a-blank-or-taken-name-is-not-saved). `was` is the name
 * the section had when the field was entered, `current` the name its clauses carry now, and
 * `sections` every section name of the playbook. A blank name, or another section's, is never
 * carried, not even for a moment: the clauses go back to `was`, so the save that follows typing
 * cannot write a part of the refused name (f.playbook-section-rename-keeps-a-part-name).
 * `taken` says the field must say so on leaving.
 */
export function sectionNameToKeep(
  typed: string,
  was: string,
  current: string,
  sections: readonly string[],
): { name: string; taken: boolean } {
  const next = typed.trim()
  if (!next) return { name: was, taken: false }
  if (next !== current && sections.includes(next)) return { name: was, taken: true }
  return { name: next, taken: false }
}

/** The question before a clause is deleted (obj-lb-playbook-clause.remove.r.a-clause-delete-asks-first):
 *  the section's question is the pattern, naming the clause. */
export function clauseDeleteQuestion(topic: string): { title: string; lead: string } {
  return { title: 'Delete Clause', lead: `This will delete “${topic || 'Untitled clause'}”.` }
}

/** The clauses a refused publish names, by title, or "Untitled clause" when one has none, never
 *  by key (obj-lb-playbook-version.lb-playbook-publish.r.the-refusal-names-clauses-by-title). */
export function refusedClauseNames(problems: readonly { clause_title?: string }[]): string[] {
  return problems.map((p) => (p.clause_title ?? '').trim() || 'Untitled clause')
}

/** A refused publish's own sentence, as the dialog shows it: the automation's "Refused:" tag off
 *  (obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes). */
export function refusalWords(message: string): string {
  return message.replace(/^\s*Refused:\s*/i, '').trim()
}

/**
 * Whether a playbook with no draft yet is really gone. Its row can be read and the draft still
 * unset for a render (the editor seeds it in an effect), and that moment is still opening: with
 * no read out and no row, the playbook no longer exists (LB-571). A read paused offline also has
 * none out, and is not told apart yet (f.2026-11-11-a-paused-read-reads-as-gone).
 */
export const playbookIsGone = (read: { loading: boolean; row: unknown }) => !read.loading && !read.row
