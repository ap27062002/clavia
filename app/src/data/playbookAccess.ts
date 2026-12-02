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

import { appBase } from '@/lib/appBase'
import { isLegalAdmin, isLegalUser, type AccessViewer } from './members'
import type { PlaybookRow } from './playbooks'

export type Audience = 'workspace' | 'restricted'

type Access = Pick<PlaybookRow, 'ownerUserId' | 'status' | 'audience' | 'shared_with'>

// A user id as text. The platform stamps `ownerUserId` as a NUMBER on rows it returns
// (109625, not "109625"), while the signed-in user's id and `shared_with` are strings; calling
// `.trim()` on the number threw, which emptied every playbook list. Compare them as strings.
const clean = (id: string | number | null | undefined) => (id == null ? '' : String(id)).trim()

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
 * The signed-in person, as every `canSee` caller must hand it in: their id, whether they hold
 * the Legal Admin flag, and their rights on the playbook's chat (`undefined` when the chat is
 * not theirs to open, or the playbook keeps none). No field is optional — LB-766 (PR #638) added
 * `admin` and left two of five callers passing none, so a Legal Admin's own published, restricted
 * playbook, and a draft shared through its chat, read as "you need access" on the link page and
 * the list. Naming the whole object, with nothing optional, makes a caller that leaves a right
 * out fail to compile instead of failing to show the playbook.
 */
export type PlaybookViewer = { userId: string | undefined; admin: boolean; chat: PlaybookChatRights | undefined }

/**
 * May this person see the playbook? The owner always; a Legal Admin always, draft
 * and archived included (`admin`, obj-lb-playbook.r.an-admin-reads-drafts-too); anybody the
 * playbook's chat is shared with, in every state; anybody else only once it is published, and
 * then only if the audience takes them in. A draft and an archived playbook with none of these
 * are the owner's alone.
 */
export function canSee(row: Access, viewer: PlaybookViewer): boolean {
  if (!clean(viewer.userId)) return false
  if (isOwner(row, viewer.userId)) return true
  // a Legal Admin sees every playbook, whoever it is shared with (obj-lb-playbook.r.an-admin-reads-drafts-too)
  if (viewer.admin) return true
  // anyone the playbook's chat is shared with sees the playbook (obj-lb-playbook.c.may-see, LB-637).
  // Checked by what the rights actually grant, never the mere presence of a `chat` object: a
  // removed share leaves the case record's own row in place with an empty `roleIds` (found on QA
  // 17 Nov, LB-912, round 2), which still computes to a `PlaybookChatRights` object (every field
  // false) — a bare `if (viewer.chat)` would read that object as "shared with them" forever.
  if (viewer.chat && (viewer.chat.canSend || viewer.chat.canComment)) return true
  const audience = audienceOf(row)
  if (audience === 'workspace') return true
  if (audience === 'restricted') return (row.shared_with ?? []).map(clean).includes(clean(viewer.userId))
  return false
}

/** The signed-in person as the role tests read them: user id, role ids and this tenant's
 *  `legalAccess` (`useSignedInUser` gives all three). No team is read. */
export type Viewer = AccessViewer

/**
 * May this person archive, or delete, the playbook? A Legal Admin (the Legal access side role and
 * the Admin level role, `isLegalAdmin`; obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook) alone, on any playbook, whoever owns it — the owner included
 * among those refused (obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives,
 * obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes, decided 2026-11-17,
 * reversing the owner's own archive/delete that PR #773 had added). The automation runs the same
 * test and refuses anyone else, its own owner included.
 */
export function mayArchiveOrDeletePlaybook(me: Viewer): boolean {
  return isLegalAdmin(me)
}

/**
 * May this person restore the playbook from the archive? Its owner, or a Legal Admin on any
 * playbook (obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores).
 * Unlike archiving and deleting, restoring stayed the owner's too — only putting a playbook away
 * became the Admin's alone.
 */
export function mayRestorePlaybook(row: Pick<PlaybookRow, 'ownerUserId'>, me: Viewer): boolean {
  return isOwner(row, me.userId) || isLegalAdmin(me)
}

/**
 * May this person publish the playbook? Its owner, or a Legal Admin on any playbook
 * (obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes, decided
 * 2026-11-17). An editor who may change the draft only through a shared chat still may not
 * publish it, unless they are also a Legal Admin: editing and publishing are different rights.
 */
export function mayPublishPlaybook(row: Pick<PlaybookRow, 'ownerUserId'>, me: Viewer): boolean {
  return isOwner(row, me.userId) || isLegalAdmin(me)
}

/**
 * May this person create a playbook (obj-lb-playbook.c.may-create,
 * obj-lb-playbook.create.r.only-the-legal-team-creates)? On the Legal side, at any level: the
 * Legal access side role from `legalAccess.legalSideRoleIds` (`isLegalUser`). A Non-Legal Admin
 * and a share Admin may not. Team membership is not read. Decides whether New Playbook is drawn
 * (obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook).
 */
export const mayCreatePlaybook = (me: Viewer): boolean => isLegalUser(me)

/**
 * Is Clone offered on this playbook? A clone is a kind of create, so only someone the create
 * test lets in (`mayCreatePlaybook`; obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy),
 * and only where the copy can run: the owner, or anyone else on a playbook with a published version
 * (obj-lb-playbook.lb-playbook-duplicate.r.clone-is-offered-only-where-it-can-run).
 */
export function mayClonePlaybook(row: Pick<PlaybookRow, 'ownerUserId' | 'published_version'>, me: Viewer): boolean {
  if (!mayCreatePlaybook(me)) return false
  return isOwner(row, me.userId) || row.published_version != null
}

/**
 * The Playbooks list's "Shared" / "Private" chip, from who the playbook reaches and who owns
 * it (the enterprise chat's chip, from the row's grants and owner): shared once anyone but
 * the owner can see it, private while it is the owner's alone.
 */
export function sharingOf(row: Access): 'Shared' | 'Private' {
  const audience = audienceOf(row)
  if (audience === 'workspace') return 'Shared'
  const owner = clean(row.ownerUserId)
  if (audience === 'restricted' && (row.shared_with ?? []).some((id) => !!clean(id) && clean(id) !== owner)) return 'Shared'
  return 'Private'
}

/**
 * May this person edit the playbook and work on it in its chat page or its own page? The
 * enterprise chat's useCanEditArtifact, widened by the 17 Nov decision: the owner, anyone who
 * can open the chat behind it with a right to write in it (an Admin or a Contributor on the chat
 * kept on the playbook, `chat`, LB-637), OR a Legal Admin on any playbook, their own and anybody
 * else's (`viewer.admin`, obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook).
 *
 * Takes the whole viewer object (`PlaybookViewer`, the same shape `canSee` takes), never three
 * separate optional arguments: LB-766 showed what happens when a caller can leave one out and
 * still compile (see the comment on `PlaybookViewer`). A Legal Admin may edit a playbook in
 * place without being able to open its chat — `canEdit` says nothing about whether the CHAT
 * opens for them; that is `isOwner` or an actual chat right alone, never the bare admin flag
 * (obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, chat-thread.r.only-the-starter-may-read-it).
 *
 * Publish stays the owner's or a Legal Admin's (`mayPublishPlaybook`); who the audience is and
 * the link name stay the owner's alone (q.obj-lb-playbook-who-sets-the-audience, open).
 */
export function canEdit(row: Pick<PlaybookRow, 'ownerUserId'>, viewer: PlaybookViewer): boolean {
  return isOwner(row, viewer.userId) || viewer.admin || !!viewer.chat?.canSend
}

/**
 * What the signed-in person may do in the chat kept on the playbook (`chat_id`), read from that
 * chat's sharing (LB-637): absent when the chat is not theirs to open. Only the chat kept on the
 * playbook counts, never a chat named in an address, so nobody gains a playbook by pairing their
 * own chat with its key.
 * - `canSend`: an Admin or a Contributor on the chat. They work on the playbook in its chat and
 *   edit it (obj-lb-playbook.r.editors-are-the-owner-and-chat-openers).
 * - otherwise, a Commenter: sees the playbook and its chat, reads and comments only.
 */
export type PlaybookChatRights = { canSend: boolean; canComment: boolean }

/** What anyone who may not edit is told when they try to chat on a playbook. */
export const OWNER_ONLY_CHAT = 'Only the owner of this artifact can start a chat on it. Clone it first.'

/** The All / Yours / Shared with you tabs, by owner. */
export function ownerTab(row: Pick<PlaybookRow, 'ownerUserId'>, me: string | undefined): 'yours' | 'shared' {
  return isOwner(row, me) ? 'yours' : 'shared'
}

// ─── The public link ─────────────────────────────────────────────────────────
//
// The link name follows the enterprise chat's rules for an artifact's unique name word for
// word (ArtifactsHelper there): the same characters, the same cap, the same default.

/** The longest link name, as the enterprise chat allows it. There is no shortest: the
 *  enterprise chat has none, and nothing that writes or reads `unique_name` needs one. */
export const LINK_NAME_MAX = 40
const SUFFIX = 6
const SEP = '-'

/**
 * What is typed into the link field, as it is kept while typing: lower case, every run of
 * other characters one dash, no dash in front, at most 40. A dash at the end is kept while
 * typing; `linkCandidate` drops it when the name is committed.
 */
export function normalizeLinkInput(typed: string): string {
  return typed
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, SEP)
    .replace(/-{2,}/g, SEP)
    .replace(/^-+/, '')
    .slice(0, LINK_NAME_MAX)
}

/** The committed form of a link name: no dash at the end. Every check, write and copy uses it. */
export function linkCandidate(name: string): string {
  return name.replace(/-+$/, '')
}

/**
 * The link name a playbook is offered before its first publish: its title, cut so the end
 * fits, a dash, and the last six characters of its key. With no title, just those six.
 */
export function defaultLinkName(title: string, playbookKey: string): string {
  // the title and the key's end, as ArtifactsHelper.getDefaultUniqueName has it — except
  // when the title already ends with that end: a copy's key is cut from its title, so
  // "Parity Test NDA copy" / `parity-test-nda-copy` offered "…-copy-copy" (PB-14)
  // committed form: a key ending in '_' or '-' must not leave a dash at the end of the link
  const tail = linkCandidate(normalizeLinkInput(playbookKey.slice(-SUFFIX)))
  const whole = linkCandidate(normalizeLinkInput(title))
  if (tail && whole.endsWith(tail)) return whole
  const head = linkCandidate(normalizeLinkInput(title).slice(0, LINK_NAME_MAX - tail.length - SEP.length))
  return head ? `${head}${SEP}${tail}` : tail
}

/** Where a link name stands while it is typed: the line under the field says it. */
export type LinkStatus = 'empty' | 'checking' | 'taken' | 'available'

/** The line under the link field, and the reason on a Publish it holds back. */
export const LINK_STATUS_WORDS: Record<LinkStatus, string> = {
  empty: 'Enter a name for the link',
  checking: 'Checking availability…',
  taken: 'This URL is already taken. Try another slug',
  available: 'This URL is available',
}

/**
 * The status of the name in the field. `settled` is the name once typing stopped, the one
 * that was looked up; `available` is that lookup's answer, unknown until it comes back.
 */
export function linkStatusOf(args: { name: string; settled: string; checking: boolean; available?: boolean }): LinkStatus {
  const candidate = linkCandidate(args.name)
  if (!candidate) return 'empty'
  if (linkCandidate(args.settled) !== candidate || args.checking) return 'checking'
  if (args.available === false) return 'taken'
  if (args.available === true) return 'available'
  return 'checking'
}

/** Two lists of people, as sets: the order they were added in never matters. */
export function samePeople(a: readonly string[], b: readonly string[]): boolean {
  const x = new Set(a)
  const y = new Set(b)
  return x.size === y.size && [...x].every((id) => y.has(id))
}

/** Has the audience changed from the one it was published with? Only Restricted carries people. */
export function audienceChanged(
  draft: { audience: Audience; people: readonly string[] },
  published: { audience: Audience | undefined; people: readonly string[] },
): boolean {
  if (draft.audience !== published.audience) return true
  return draft.audience === 'restricted' && !samePeople(draft.people, published.people)
}

/** What a Publish Changes with nothing to publish says, as the enterprise chat says it. */
export const NOTHING_TO_PUBLISH = 'Nothing new to publish. Change the playbook or who can view it first.'

/**
 * May Publish go now, and if not, why (the button's tooltip). Before the link is set, it
 * waits for a name that is free; once set, the link is fixed and Publish Changes waits for
 * something to publish: a change to the playbook, or to who can view it.
 */
export function publishGate(args: {
  linkSet: boolean
  linkStatus: LinkStatus
  contentChanged: boolean
  audienceChanged: boolean
}): { canPublish: boolean; reason?: string } {
  if (!args.linkSet) {
    const ok = args.linkStatus === 'available'
    return { canPublish: ok, reason: ok ? undefined : LINK_STATUS_WORDS[args.linkStatus] }
  }
  const ok = args.contentChanged || args.audienceChanged
  return { canPublish: ok, reason: ok ? undefined : NOTHING_TO_PUBLISH }
}

/**
 * Where a Publish sends the link name (LB-1299, LB-1356). The name is the owner's alone
 * (obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view), so a viewer who is not
 * the owner sends none, Legal Admin included. An owner's first publish carries it inside the
 * publish call, which refuses a taken name before any version is written
 * (obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact); only when nothing is
 * published (a live playbook with no link yet) does `set_link_name` send it on its own.
 */
export function linkNameWrites(args: {
  viewerIsOwner: boolean
  linkSet: boolean
  contentChanged: boolean
  name: string
}): { withPublish?: string; separately?: string } {
  if (!args.viewerIsOwner || args.linkSet) return {}
  return args.contentChanged ? { withPublish: args.name } : { separately: args.name }
}

/** What the Published banner says about who can see it now. */
export function publishedWords(audience: Audience, people: number): string {
  if (audience === 'workspace') return 'Anyone signed in to your workspace can view this playbook. Everything else stays private.'
  return people > 0
    ? 'Only you and the people you added can view this playbook. Everything else stays private.'
    : 'Only you can view this playbook. Everything else stays private.'
}

/** A playbook's own page, inside the app, by its key. */
export const playbookPath = (playbookKey: string) => `/playbooks/${encodeURIComponent(playbookKey)}`

/** The parts of the link's path around its name. The Publish dialog shows them beside the name,
 *  so what it shows is the path the link opens. */
export const LINK_PATH_BEFORE = '/playbooks/'
export const LINK_PATH_AFTER = '/details'

/** The path the link opens, inside the app. */
export const detailsPath = (uniqueName: string) =>
  `${LINK_PATH_BEFORE}${encodeURIComponent(uniqueName)}${LINK_PATH_AFTER}`

/**
 * What a playbook's link page shows: still reading; broken (no playbook holds the name, or
 * the one that does is not published — the owner's own draft included); no access; or the
 * playbook.
 */
export function linkPageState(args: {
  ready: boolean
  row: Access | undefined
  viewer: PlaybookViewer
}): 'loading' | 'broken' | 'access' | 'shown' {
  if (!args.ready) return 'loading'
  if (!args.row || args.row.status !== 'live') return 'broken'
  return canSee(args.row, args.viewer) ? 'shown' : 'access'
}

/**
 * Where a row of the Playbooks list opens, as the enterprise chat's (ArtifactsManager): the
 * owner's own playbook in its chat (its page, then Edit with chat), anyone who may edit it in
 * place on its own page too — a Legal Admin included (`canEdit`) — and anyone else's published
 * one on its link page.
 */
export function rowOpensAt(
  row: Access & Pick<PlaybookRow, 'playbook_key' | 'status' | 'unique_name'>,
  viewer: PlaybookViewer,
): { path: string; edit: boolean } {
  if (canEdit(row, viewer)) return { path: playbookPath(row.playbook_key), edit: true }
  if (row.status === 'live' && row.unique_name) return { path: detailsPath(row.unique_name), edit: false }
  return { path: playbookPath(row.playbook_key), edit: false }
}

/** A path inside the app, as a whole link: the origin, the app's mount path (the router's
 *  basename, `@/lib/appBase`), the path. A link that leaves the mount path out lands outside the app. */
export const appUrl = (path: string) => `${location.origin}${appBase()}${path}`

/**
 * The whole link, as Copy Link puts it on the clipboard: the enterprise chat's
 * buildArtifactUrl — the domain, the tenant's base path, /playbooks/<name>/details.
 */
export const detailsUrl = (uniqueName: string) => appUrl(detailsPath(uniqueName))

/** The start of the link as the Publish dialog shows it before the name: the app's host and mount
 *  path with no scheme, so the field reads as the whole link Copy link copies, not a bare path. */
export const linkHost = () => `${location.host}${appBase()}`

export const LINK_COPIED = 'Link copied.'
export const CLIPBOARD_FAILED = 'Could not reach the clipboard.'

/** A playbook's own page, by its key: where a row of it opens before it has a link. */
export const playbookPageUrl = (playbookKey: string) => appUrl(playbookPath(playbookKey))

/** A url on the clipboard, and what happened. */
async function copyUrl(url: string, say: (words: string) => void): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(url)
    say(LINK_COPIED)
    return true
  } catch {
    say(CLIPBOARD_FAILED)
    return false
  }
}

/** Copy Link, everywhere it is offered: the link on the clipboard, and what happened. */
export const copyPlaybookLink = (uniqueName: string, say: (words: string) => void) => copyUrl(detailsUrl(uniqueName), say)

/** Copy link before the first publish: the playbook's own page (the enterprise chat copies its preview). */
export const copyPlaybookPageLink = (playbookKey: string, say: (words: string) => void) => copyUrl(playbookPageUrl(playbookKey), say)
