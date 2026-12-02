// The Playbooks list's rules for a row, and for what the list says when a read goes wrong,
// testable without rendering the list.
import type { ListMenuItem } from '@/clavia/shared/ListPage'
import { failureMessage } from '@/data/callable'
import {
  copyPlaybookLink,
  copyPlaybookPageLink,
  isOwner,
  mayArchiveOrDeletePlaybook,
  mayClonePlaybook,
  mayRestorePlaybook,
  type PlaybookChatRights,
  type Viewer,
} from '@/data/playbookAccess'
import type { PlaybookRow, PlaybookVersionRow } from '@/data/playbooks'
import { snapshotClauseCount } from '@/clavia/playbooks/playbookModel'

/**
 * Is a row in the status view chosen ('any', 'live', 'draft' or 'archived')? "Any status" is
 * every playbook still in use: an archived one is put away, and shows under Archived only (PB-20).
 */
export const inStatusView = (view: string, status: string | undefined) => {
  const st = status ?? 'draft'
  return view === 'any' ? st !== 'archived' : st === view
}

/** The items a Playbooks list row's menu can hold, in the order it shows them. */
export type RowMenuItem = 'view' | 'edit-with-chat' | 'rename' | 'share' | 'duplicate' | 'archive' | 'restore' | 'copy-link' | 'download' | 'delete'

export interface RowMenuState {
  row: Pick<PlaybookRow, 'ownerUserId' | 'published_version' | 'status'>
  /** the signed-in person, as the role tests read them */
  me: Viewer
  /** the app's sharing setting (`sharingOn`) */
  sharing: boolean
  /**
   * This person's own rights on the row's chat (`chat_id`), for Edit with Chat on a playbook
   * they do not own (obj-lb-playbook.c.may-edit: chat Admin or Contributor, never a Commenter,
   * and never merely a Legal Admin — an Admin may edit the playbook in place but may not open
   * someone else's chat, obj-lb-playbook.r.editors-are-the-owner-and-chat-openers). Absent for
   * the owner's own row, where it is never read.
   */
  chat?: PlaybookChatRights
}

/**
 * Which items a row's menu holds (obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download):
 * the prototype's View, Edit with Chat, Rename, Share, Duplicate and Delete, with Copy Link and
 * Download kept beside them. Each is shown to whoever the same action lets in where the playbook
 * itself offers it, and to nobody else:
 * - View, Copy Link and Download: everyone who sees the row.
 * - Edit with Chat: the owner, an actual Admin/Contributor on the playbook's chat, or a Legal Admin
 *   on every playbook, without a share (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook,
 *   LB-997) — not on an archived playbook, which reads only (PB-10).
 * - Rename: the owner, or a Legal Admin on any row (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook),
 *   not on an archived playbook.
 * - Share: the owner alone — who sets the audience is still open
 *   (q.obj-lb-playbook-who-sets-the-audience) — not on an archived playbook; only while sharing is on.
 * - Duplicate: where Clone can run (`mayClonePlaybook`): a Legal role, and another's playbook only
 *   once it was published (obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy).
 * - Archive: a Legal Admin alone, its owner included among those refused
 *   (obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives, decided 2026-11-17,
 *   reversing PR #773's owner-archive).
 * - Restore, on an archived row: the owner, or a Legal Admin on any row
 *   (obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores).
 * - Delete: a Legal Admin alone, its owner included among those refused
 *   (obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes, decided 2026-11-17).
 */
export function rowMenuItems(s: RowMenuState): RowMenuItem[] {
  const mine = isOwner(s.row, s.me.userId)
  const archived = s.row.status === 'archived'
  // archives and deletes are a Legal Admin's alone now; restores stayed the owner's too
  const archiverOrDeleter = mayArchiveOrDeletePlaybook(s.me)
  // opens the playbook's own chat: the owner, an actual chat editor, or a Legal Admin on every
  // playbook (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, LB-997)
  const chatOpener = mine || !!s.chat?.canSend || archiverOrDeleter
  const restorer = mayRestorePlaybook(s.row, s.me)
  // Rename is every editor's: the owner, a chat editor, or a Legal Admin on any row
  // (screen.playbooks-list-screen.rename, obj-lb-playbook.r.every-write-checks-the-editor)
  const renamer = chatOpener || archiverOrDeleter
  return [
    'view' as const,
    ...(chatOpener && !archived ? (['edit-with-chat'] as const) : []),
    ...(renamer && !archived ? (['rename'] as const) : []),
    ...(mine && !archived && s.sharing ? (['share'] as const) : []),
    ...(mayClonePlaybook(s.row, s.me) ? (['duplicate'] as const) : []),
    ...(archived ? (restorer ? (['restore'] as const) : []) : archiverOrDeleter ? (['archive'] as const) : []),
    'copy-link' as const,
    'download' as const,
    ...(archiverOrDeleter ? (['delete'] as const) : []),
  ]
}

const ITEM: Record<RowMenuItem, Omit<ListMenuItem<unknown>, 'onSelect'>> = {
  view: { label: 'View', icon: 'look' },
  'edit-with-chat': { label: 'Edit with Chat', icon: 'rename' },
  rename: { label: 'Rename', icon: 'retitle' },
  share: { label: 'Share', icon: 'share' },
  duplicate: { label: 'Duplicate', icon: 'copy' },
  archive: { label: 'Archive', icon: 'archive' },
  restore: { label: 'Restore', icon: 'retry' },
  'copy-link': { label: 'Copy Link', icon: 'copy' },
  download: { label: 'Download', icon: 'download' },
  // the destructive one last, below a rule, as the prototype's pbMenu has it
  delete: { label: 'Delete', icon: 'trash', danger: true, separator: true },
}

/**
 * A row's menu: the items `rowMenuItems` lets in, each running its own action with the row.
 * An item named in `busy` is out already: it shows the words given ("Duplicating…") and
 * cannot be picked again until its call comes back, as the title menu's Clone reads "Cloning…".
 */
export function playbookRowMenu<T>(
  items: readonly RowMenuItem[],
  actions: Record<RowMenuItem, (row: T) => unknown>,
  busy: Partial<Record<RowMenuItem, string>> = {},
): ListMenuItem<T>[] {
  return items.map((k) => ({
    ...ITEM[k],
    ...(busy[k] ? { label: busy[k], disabled: true } : {}),
    onSelect: (r: T) => void actions[k](r),
  }))
}

/** What a row's Duplicate reads while its copy is being made. */
export const DUPLICATING = 'Duplicating…'

/**
 * Runs `run` unless a call it started is still out, so a second click on Duplicate while the
 * first copy is being made does nothing (one copy per click, never two). `flag` is the
 * component's ref; `onBusy` mirrors it into what the menu shows. Returns false when it did not run.
 */
export async function runOnce(flag: { current: boolean }, run: () => Promise<unknown>, onBusy?: (busy: boolean) => void): Promise<boolean> {
  if (flag.current) return false
  flag.current = true
  onBusy?.(true)
  try {
    await run()
  } finally {
    flag.current = false
    onBusy?.(false)
  }
  return true
}

/**
 * The words a row action's failure shows (obj-lb-playbook.lb-playbook-duplicate.r.a-copy-that-fails-says-so):
 * a refusal's own words when the server answered with one, else the control's own sentence
 * (`fallback`). A call that never landed (offline, a dropped connection) throws a plain
 * error whose text is the browser's ("Failed to fetch") and is never shown to a person.
 */
export function rowFailureWords(failure: unknown, fallback: string): string {
  const f = failure as { payload?: unknown; result?: unknown; envelope?: unknown } | null
  if (!f?.payload && !f?.result && !f?.envelope) return fallback
  return failureMessage(failure, fallback).trim() || fallback
}

/**
 * A row's Copy Link (obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published): a
 * published playbook with a link name copies its link page; a draft or an archived playbook has
 * no working link page, so it copies the playbook's own page. Says what happened through `say`.
 */
export function copyRowLink(row: Pick<PlaybookRow, 'playbook_key' | 'status' | 'unique_name'>, say: (words: string) => void): Promise<boolean> {
  return row.status === 'live' && row.unique_name ? copyPlaybookLink(row.unique_name, say) : copyPlaybookPageLink(row.playbook_key, say)
}

/**
 * Does a row's Download take the playbook as it reads now, rather than its published version
 * (obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version)? For its owner only;
 * anyone else gets the version published, the only one they were shown.
 */
export function downloadsCurrent(row: Pick<PlaybookRow, 'ownerUserId'>, me: string | undefined): boolean {
  return isOwner(row, me)
}

// ─── What the list says when a read goes wrong (obj-lb-playbook.r.the-list-says-what-went-wrong) ───

export const LIST_FAILED = 'These playbooks could not be loaded.'
export const LIST_TRY_AGAIN = 'Check your connection and try again.'

/**
 * The reason a read was refused, in the platform's or the automation's own words, or
 * `undefined` when the failure carries none. Only a failure the network layer answered (it
 * carries a `payload`) has a reason meant for a person; any other error's text is internal
 * (a response of the wrong shape, a crash) and is never shown.
 */
export function refusalReason(failure: unknown): string | undefined {
  if (!(failure as { payload?: unknown } | null)?.payload) return undefined
  const words = failureMessage(failure, '').trim()
  return words || undefined
}

/** The list's error line: the reason when the read was refused with one, else the fixed sentence. */
export function listErrorLine(failure: unknown): string {
  const reason = refusalReason(failure)
  return `${LIST_FAILED} ${reason ?? LIST_TRY_AGAIN}`
}

/** The state of the one clause-count read, as the list reads it. */
export interface ClauseCountRead {
  loading: boolean
  error: unknown
  /** false when the read stopped at its limit, so some counts are short */
  complete: boolean
}

/** A row's clause count, or `unknown` when the count that row needs is not in the reads. */
export type ClauseFigure = number | 'unknown'

/**
 * A row's Clauses cell. A number only when the count read answered whole: a playbook it found
 * no clause row for has 0. While the read is out, when it failed, and when it was cut short, a
 * dash, never a number that may be wrong. `unknown` is the third way a count is not known: the
 * reads answered, and the count this row needs — a non-owner's published version's clauses — is
 * not in them (LB-1277).
 */
export function clauseCell(count: ClauseFigure | undefined, read: ClauseCountRead): number | '—' {
  // the count this row needs is not in the reads: a dash, the same as a read that is out or failed
  if (count === 'unknown') return '—'
  if (read.loading || read.error || !read.complete) return '—'
  return count ?? 0
}

/**
 * A row's clause count as the reader may open it (obj-lb-playbook.r.the-list-figures, LB-1277): for
 * the owner, every clause row of the playbook as it reads now; for anyone else, the clauses of the
 * published version they are shown — the version the row's Version cell names — so the Clauses
 * figure and the Version cell are always about the same version. A playbook with nothing published
 * reads as its live draft to anyone let in, so its own clause rows are what they are shown.
 *
 * `'unknown'` when that version's clauses are not known: a non-owner's published version row is not
 * in the version read, or carries no readable saved text. `clauseCell` shows a dash for that, never
 * a number that may be wrong. The reader's own count missing from the clause read is not unknown: a
 * playbook that read found no clause row for has 0.
 */
export function clauseCountFor(args: {
  row: Pick<PlaybookRow, 'playbook_key' | 'status' | 'published_version'>
  owner: boolean
  counts: ReadonlyMap<string, number>
  versions: ReadonlyMap<string, PlaybookVersionRow[]>
}): ClauseFigure {
  if (args.owner) return args.counts.get(args.row.playbook_key) ?? 0
  if (args.row.published_version == null) return args.counts.get(args.row.playbook_key) ?? 0
  const published = (args.versions.get(args.row.playbook_key) ?? []).find((v) => v.number === args.row.published_version)
  if (!published) return 'unknown'
  return snapshotClauseCount(published) ?? 'unknown'
}

/**
 * The lines under the table that say what the list could not show: a cut playbook read, a
 * failed clause-count read (with its reason when it was refused with one), a cut one.
 * Empty when there is nothing to say.
 */
export function listNotes(args: { playbooksCut: boolean; playbooksLimit: number; counts: ClauseCountRead; clausesLimit: number }): string[] {
  const notes: string[] = []
  if (args.playbooksCut) notes.push(`Only the first ${args.playbooksLimit} playbooks could be read.`)
  if (args.counts.loading) return notes
  if (args.counts.error) {
    const reason = refusalReason(args.counts.error)
    notes.push(`Clause counts could not be loaded.${reason ? ` ${reason}` : ''}`)
  } else if (!args.counts.complete) {
    notes.push(`Clause counts are not shown: there are more than ${args.clausesLimit} clauses to count.`)
  }
  return notes
}

/** A playbook's name as the list shows it: Untitled playbook when it has none. The Name sort
 *  orders by these words, so a playbook with no name sorts under U, not first (LB-1278). */
export const shownName = (name: string | null | undefined) => (name ?? '').trim() || 'Untitled playbook'
