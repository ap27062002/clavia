// Who may see and change a playbook, and the name its public link carries.
//
// THE OWNER IS THE PLATFORM USER WHO CREATED THE ROW (`ownerUserId`), as in the enterprise
// chat, where an artifact belongs to whoever made it and is private to them until they
// publish it. Publishing chooses an audience — everyone at the workspace, or only the
// people the owner names — and that audience is what `canSee` reads.
//
// THIS IS THE APP'S RULE, NOT THE PLATFORM'S. The app's role grants every user every
// permission on every record (`entityTypeEnablement: ALL` on the Default Role), so the
// platform hides nothing on its own the way it does for the enterprise chat's artifacts.
// The screens apply `canSee` and `canEdit`; a caller who goes round the screens is not
// stopped. Making the platform enforce it is a change to the app's role, which is a
// permissions decision left to a person (see the decision page on playbook sharing).

import type { PlaybookRow } from './playbooks'

export type Audience = 'workspace' | 'restricted'

type Access = Pick<PlaybookRow, 'ownerUserId' | 'status' | 'audience' | 'shared_with'>

const clean = (id: string | undefined) => (id ?? '').trim()

/** Is this the person who created it? Nobody is the owner of a row with no owner stamp. */
export function isOwner(row: Pick<PlaybookRow, 'ownerUserId'>, me: string | undefined): boolean {
  const owner = clean(row.ownerUserId)
  return !!owner && owner === clean(me)
}

/** The audience a published playbook has: what the owner chose, or the workspace for a
 *  playbook published before anyone could choose. `undefined` while it is not published. */
export function audienceOf(row: Access): Audience | undefined {
  if (row.status !== 'live') return undefined
  return row.audience === 'restricted' ? 'restricted' : 'workspace'
}

/**
 * May this person see the playbook? The owner always; anybody else only once it is
 * published, and then only if the audience takes them in. A draft and an archived
 * playbook are the owner's alone.
 */
export function canSee(row: Access, me: string | undefined): boolean {
  if (!clean(me)) return false
  if (isOwner(row, me)) return true
  const audience = audienceOf(row)
  if (audience === 'workspace') return true
  if (audience === 'restricted') return (row.shared_with ?? []).map(clean).includes(clean(me))
  return false
}

/** Only the owner changes a playbook: edits, renames, publishes, deletes, opens its chat. */
export const canEdit = isOwner

/** What anyone but the owner is told when they try to chat on a playbook. */
export const OWNER_ONLY_CHAT = 'Only the owner of this artifact can start a chat on it. Clone it first.'

/** The All / Yours / Shared with you tabs, by owner. */
export function ownerTab(row: Pick<PlaybookRow, 'ownerUserId'>, me: string | undefined): 'yours' | 'shared' {
  return isOwner(row, me) ? 'yours' : 'shared'
}

// ─── The public link ─────────────────────────────────────────────────────────

/** The longest link name, as the enterprise chat allows it. */
export const LINK_NAME_MAX = 40
const TITLE_PART_MAX = 33
const SUFFIX = 6

const slug = (text: string) =>
  text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

/**
 * The link name a playbook is offered before its first publish: its title cut to 33
 * characters, a dash, and the last six characters of its key — at most 40, as the
 * enterprise chat builds it.
 */
export function defaultLinkName(title: string, playbookKey: string): string {
  const head = slug(title).slice(0, TITLE_PART_MAX).replace(/-+$/, '') || 'playbook'
  const tail = slug(playbookKey).replace(/-/g, '').slice(-SUFFIX)
  return `${head}-${tail}`.slice(0, LINK_NAME_MAX)
}

/** What is typed into the link field, made into a link name: lower case, dashes, no ends. */
export function cleanLinkName(typed: string): string {
  return slug(typed).slice(0, LINK_NAME_MAX)
}

/** A link name the field may offer: 3 to 40 of a–z, 0–9 and inner dashes. */
export function isLinkName(name: string): boolean {
  return name.length >= 3 && name.length <= LINK_NAME_MAX && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)
}

/** The path the link opens, inside the app. */
export const detailsPath = (uniqueName: string) => `/playbooks/${encodeURIComponent(uniqueName)}/details`

/** The whole link, as Copy Link puts it on the clipboard. */
export const detailsUrl = (uniqueName: string) => `${location.origin}${detailsPath(uniqueName)}`

/** Copy Link, everywhere it is offered: the link on the clipboard, and what happened. */
export async function copyPlaybookLink(uniqueName: string, say: (words: string) => void): Promise<void> {
  try {
    await navigator.clipboard.writeText(detailsUrl(uniqueName))
    say('Link copied.')
  } catch {
    say('Could not reach the clipboard.')
  }
}
