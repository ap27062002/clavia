// The Playbooks list's rules for a row, and for what the list says when a read goes wrong,
// testable without rendering the list.
import type { ListMenuItem } from '@/clavia/shared/ListPage'
import { failureMessage } from '@/data/callable'
import { copyPlaybookListLink, copyPlaybookPageLink, isOwner } from '@/data/playbookAccess'
import type { PlaybookRow } from '@/data/playbooks'

/**
 * Is a row in the status view chosen ('any', 'live', 'draft' or 'archived')? "Any status" is
 * every playbook still in use: an archived one is put away, and shows under Archived only (PB-20).
 */
export const inStatusView = (view: string, status: string | undefined) => {
  const st = status ?? 'draft'
  return view === 'any' ? st !== 'archived' : st === view
}

/**
 * A row's menu (obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download): Copy Link
 * and Download, and nothing else, on every row and for everyone who sees it. The row itself
 * opens the playbook; Edit with chat, Rename, Clone and Delete are on the playbook's own page.
 */
export function playbookRowMenu<T>(actions: { copyLink: (row: T) => unknown; download: (row: T) => unknown }): ListMenuItem<T>[] {
  return [
    { label: 'Copy Link', icon: 'copy', onSelect: (r) => void actions.copyLink(r) },
    { label: 'Download', icon: 'download', onSelect: (r) => void actions.download(r) },
  ]
}

/**
 * A row's Copy Link (obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published): a
 * published playbook with a link name copies its link page; a draft or an archived playbook has
 * no working link page, so it copies the playbook's own page. Says what happened through `say`.
 */
export function copyRowLink(row: Pick<PlaybookRow, 'playbook_key' | 'status' | 'unique_name'>, say: (words: string) => void): Promise<boolean> {
  return row.status === 'live' && row.unique_name ? copyPlaybookListLink(row.unique_name, say) : copyPlaybookPageLink(row.playbook_key, say)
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

/**
 * A row's Clauses cell. A number only when the count read answered whole: a playbook it found
 * no clause row for has 0. While the read is out, when it failed, and when it was cut short, a
 * dash, never a number that may be wrong.
 */
export function clauseCell(count: number | undefined, read: ClauseCountRead): number | '—' {
  if (read.loading || read.error || !read.complete) return '—'
  return count ?? 0
}

/**
 * The lines under the table that say what the list could not show: a cut playbook read, a
 * failed clause-count read (with its reason when it was refused with one), a cut one.
 * Empty when there is nothing to say.
 */
export function listNotes(args: { playbooksCut: boolean; playbooksLimit: number; counts: ClauseCountRead; clausesLimit: number }): string[] {
  const notes: string[] = []
  if (args.playbooksCut) notes.push(`Showing the first ${args.playbooksLimit} playbooks.`)
  if (args.counts.loading) return notes
  if (args.counts.error) {
    const reason = refusalReason(args.counts.error)
    notes.push(`Clause counts could not be loaded.${reason ? ` ${reason}` : ''}`)
  } else if (!args.counts.complete) {
    notes.push(`Clause counts are not shown: there are more than ${args.clausesLimit} clauses to count.`)
  }
  return notes
}
