// Naming a colleague in the note composer with an at sign (LB-96, proto src/modules-work.js:2709).
//
// WHAT A MENTION IS, AND WHY IT IS TWO THINGS AT ONCE.
// `dec.2026-10-31.a-mention-is-an-id-and-a-name` settles that a mention stored on an activity line
// carries the person's id AND their name. The id is what anything about reach must rest on, because a
// spelling collides between namesakes and breaks when somebody is renamed. The name is there because
// it is already in the words either way: the picked name goes into the sentence as text — the
// prototype's own rule, on the ground that in a conversation an `@` is part of what you are saying
// (proto src/composer.js:423) — and those words are stored in `what`.
//
// So two things leave the composer for every mention: `@Name` inside the text, and `{userId, name}`
// in `mentions`. They have to agree, and the thing that makes them disagree is ordinary editing: you
// pick somebody and then delete the name you just inserted. `keptMentions` is the whole answer to
// that — at send time, a picked person counts only while their `@Name` is still in the text.
//
// Everything here is pure so the parts that can actually be wrong are testable: where the at sign
// token starts, who the list offers, what survives an edit, and where the highlight falls. The
// composer itself only holds the caret and the picked set.
import { asksAboutWordTags, type AccessViewer } from '@/data/members'

/** How many characters of a name may be typed after the at sign before the list gives up. */
export const MENTION_MAX = 24

/** A person the picker can offer — the shape `PlatformUser` already has. */
export interface MentionPerson {
  id: string
  name: string
  email?: string
}

/** A mention as the activity line stores it, and as `Legal Intake | Add Note` takes it. */
export interface Mention {
  userId: string
  name: string
}

/** An at sign token under the caret: where it starts, and what has been typed after it. */
export interface MentionScan {
  /** index of the `@` in the value */
  from: number
  /** the characters after the `@`, which may be empty */
  query: string
}

/**
 * The at sign token the caret sits in, or `null`.
 *
 * The trigger only counts at the start of a word, as the prototype's does, so an email address does
 * not open a people list halfway through typing it. A second at sign or a space closes the token,
 * and nothing longer than `MENTION_MAX` is still a search.
 */
export function scanMention(value: string, caret: number): MentionScan | null {
  const upto = value.slice(0, Math.max(0, Math.min(caret, value.length)))
  const m = new RegExp(`(^|\\s)@([^@\\s]{0,${MENTION_MAX}})$`).exec(upto)
  if (!m) return null
  return { from: upto.length - m[2]!.length - 1, query: m[2]! }
}

/**
 * Where the token ends — the offset the caret is logically at while the list is open.
 *
 * NOT the same as the box's `selectionStart`, and that is the point. When the at sign is put in
 * by the button rather than typed, the value changes under a controlled component and the DOM
 * caret lands at the end of the whole text for a frame or two before React puts it back. Placing
 * the list on the DOM caret would make it jump. The token says where the caret means to be.
 */
export function mentionCaret(scan: MentionScan): number {
  return scan.from + 1 + scan.query.length
}

/**
 * The value and caret after picking somebody, with `@Name ` written over the token.
 *
 * The trailing space is deliberate: it closes the token, so the list does not reopen on the name
 * that was just inserted, and it is where the sentence carries on.
 */
export function insertMention(value: string, scan: MentionScan, name: string): { value: string; caret: number } {
  const after = value.slice(scan.from + 1 + scan.query.length)
  const inserted = `@${name} `
  return { value: value.slice(0, scan.from) + inserted + after, caret: scan.from + inserted.length }
}

/**
 * Who the list offers: everybody who uses the app except you, by name, narrowed by what is typed.
 *
 * You are left out because naming yourself tells nobody anything — the prototype leaves you out of
 * its own list the same way. People are matched on name and on email, so a half-typed address finds
 * somebody, but only the name is ever written into the words.
 */
export function mentionRows(
  users: readonly MentionPerson[],
  { meId, query = '' }: { meId?: string; query?: string } = {},
): MentionPerson[] {
  const q = query.trim().toLowerCase()
  return users
    .filter((u) => u.id && u.name && u.id !== meId)
    .filter((u) => !q || `${u.name} ${u.email ?? ''}`.toLowerCase().includes(q))
    .sort((a, b) => a.name.localeCompare(b.name))
}

/**
 * Of the people picked, the ones whose name is still in the words — and so the ones to send.
 *
 * A person picked and then edited out of the sentence is not a mention, because the line would claim
 * to name somebody it does not name. Duplicates collapse: naming one person twice in a sentence is
 * one mention of them. Order follows where each name first appears, so the stored list reads in the
 * order the sentence does.
 */
export function keptMentions(text: string, picked: readonly MentionPerson[]): Mention[] {
  const seen = new Set<string>()
  const found: { at: number; mention: Mention }[] = []
  for (const p of picked) {
    if (!p.id || !p.name || seen.has(p.id)) continue
    const at = mentionIndex(text, p.name)
    if (at < 0) continue
    seen.add(p.id)
    found.push({ at, mention: { userId: p.id, name: p.name } })
  }
  return found.sort((a, b) => a.at - b.at).map((x) => x.mention)
}

/** Where `@name` appears in the text, or -1. The name is matched whole, never inside a longer one. */
function mentionIndex(text: string, name: string): number {
  return wordsIndex(text, `@${name}`)
}

/**
 * Where these exact words appear in the text, or -1, matched whole: never inside a longer word,
 * at either end. "Tom Hale" is not found in "Atom Hale", nor "@Tom" in "ana@Tom".
 */
function wordsIndex(text: string, needle: string): number {
  if (!needle) return -1
  for (let i = text.indexOf(needle); i >= 0; i = text.indexOf(needle, i + 1)) {
    const before = i > 0 ? text[i - 1] : undefined
    const next = text[i + needle.length]
    const startsClean = before === undefined || !/[\p{L}\p{N}_@.]/u.test(before)
    const endsClean = next === undefined || !/[^\s,.;:!?)"']/.test(next)
    if (startsClean && endsClean) return i
  }
  return -1
}

/**
 * Whether a refused deal-team add only says the person is on it already (Change Deal Team's
 * "<name> is already on the deal team"). Two lawyers adding the same person at once is then not a
 * failure: the person is on the team, which is what was asked for.
 */
export function alreadyOnDealTeam(failure: unknown): boolean {
  const said = failure instanceof Error ? failure.message : typeof failure === 'string' ? failure : ''
  return /is already on the deal team/i.test(said)
}

/** A run of a posted line: ordinary words, or a name the line mentions. */
export interface MentionPart {
  text: string
  /** set on the runs that are a mention, so the line can draw them apart from the words */
  at?: boolean
}

/**
 * A posted line split into its words and the names it mentions, so the thread can draw a mention
 * without putting markup in the stored text.
 *
 * Only a name the line actually STORED is highlighted. Somebody typing "@Hermione" by hand, naming
 * nobody the app offered, stays plain words — which is honest, because no id was stored for them and
 * nothing reaches them. Longer names are matched first so "@Ana Beltran" never draws as "@Ana".
 */
export function mentionParts(
  text: string,
  mentions: readonly { name?: string; said?: string }[] = [],
): MentionPart[] {
  // What to look for: "@Name" for every stored name, and, for a mention read from Word, the words
  // Word shows for it (`said`: "@Riya" for Riya Sen, or the name its picker wrote), as they are
  const needles = [
    ...new Set(
      mentions.flatMap((m) => [
        ...(m?.name?.trim() ? [`@${m.name.trim()}`] : []),
        ...(m?.said?.trim() ? [m.said.trim()] : []),
      ]),
    ),
  ].sort((a, b) => b.length - a.length)
  if (!text || !needles.length) return text ? [{ text }] : []

  const out: MentionPart[] = []
  let rest = text
  while (rest) {
    const hit = needles
      .flatMap((needle) => {
        const at = wordsIndex(rest, needle)
        return at < 0 ? [] : [{ at, needle }]
      })
      .sort((a, b) => a.at - b.at || b.needle.length - a.needle.length)[0]
    if (!hit) break
    if (hit.at) out.push({ text: rest.slice(0, hit.at) })
    out.push({ text: hit.needle, at: true })
    rest = rest.slice(hit.at + hit.needle.length)
  }
  if (rest) out.push({ text: rest })
  return out
}

/** Who a request already holds: the person who asked, the one it is assigned to, and its deal team. */
export interface RequestParties {
  submitter_user_id?: string
  submitter_email?: string
  assignee_user_id?: string
  deal_team?: { user_id?: string; email?: string }[]
}

/**
 * Of the people a line names, the ones outside the deal team (LB-430,
 * legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them).
 *
 * The deal team is read as the Deal Team tab draws it: the person who asked and the assignee head
 * it, then the stakeholders. Asking a lawyer to "add" the requester to a team the tab already
 * shows them on would be a question with no sensible answer. A person is matched on id or email,
 * as `maySeeRequesterView` matches them, because a stakeholder saved before ids were kept has
 * only an email.
 */
export function outsideDealTeam<P extends { userId: string; email?: string }>(
  named: readonly P[],
  request: RequestParties,
): P[] {
  const ids = new Set(
    [request.submitter_user_id, request.assignee_user_id, ...(request.deal_team ?? []).map((p) => p?.user_id)]
      .map(userIdKey)
      .filter((x) => !!x),
  )
  const emails = new Set(
    [request.submitter_email, ...(request.deal_team ?? []).map((p) => p?.email)].flatMap((e) =>
      e ? [e.toLowerCase()] : [],
    ),
  )
  return named.filter((p) => !ids.has(userIdKey(p.userId)) && !(p.email && emails.has(p.email.toLowerCase())))
}

/**
 * A platform user id as one text, however a row carries it: a number, a string, or the "116650.0" a
 * number read through Groovy becomes. So the same person is never two people to the deal team test.
 */
export function userIdKey(id: unknown): string {
  if (id === null || id === undefined) return ''
  return String(id).trim().replace(/\.0+$/, '')
}

/** What a post that names people does: go, be refused, or first offer to add who is missing. */
export type MentionGate<P> =
  | { kind: 'post' }
  /** a Non-Legal writer named somebody outside the deal team: the tag is refused */
  | { kind: 'refuse'; outside: P[] }
  /** a Legal writer did: they are offered the add, and the tag lands only once it is made */
  | { kind: 'offer'; outside: P[] }

/**
 * The rule's three branches in one place (LB-430). Everyone on the deal team may be named by
 * anyone. Outside it, a Legal writer is offered the add — the deal team is changed by legal and
 * the assignee (`pm:answers.md:113`) — and a Non-Legal writer, who may not change it, is refused.
 */
export function mentionGate<P extends { userId: string; email?: string }>(
  named: readonly P[],
  request: RequestParties,
  writer: { legal: boolean },
): MentionGate<P> {
  const outside = outsideDealTeam(named, request)
  if (!outside.length) return { kind: 'post' }
  return writer.legal ? { kind: 'offer', outside } : { kind: 'refuse', outside }
}

/**
 * Who a thread read from Word tags off the deal team, still to be asked about (Word tags off the
 * deal team, 2026-11-14, legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them).
 *
 * Legal Document | Word Comments lists them on the thread (`word.mentionsOutside`) when it reads
 * the file. The list is checked again here against the deal team as it is now, so someone added
 * since (from this prompt, the Deal Team tab, or another tag) drops off at once, before the next
 * read of the file takes them off the stored list. A person this reader dismissed is left out.
 * Only legal admins and the request's assignee are asked (`asksAboutWordTags`, the PM's answer to
 * q.legal-comment-word-tag-who-is-asked): another lawyer sees the thread with no prompt, and nobody
 * outside legal is ever asked, since the gated read gives them no list.
 */
export function wordTagsToAsk(
  /** the signed-in reader with this tenant's `legalAccess`; asked only once the session's roles
   *  and the settings are in */
  reader: AccessViewer & { rolesKnown?: boolean },
  comment: { id: string; word_tags_outside?: readonly { user_id?: string; name?: string }[] },
  request: RequestParties | null | undefined,
  dismissed: ReadonlySet<string> = new Set(),
  users: readonly { id: string; email?: string }[] = [],
): Mention[] {
  if (reader.rolesKnown === false || !request || !asksAboutWordTags(reader, request.assignee_user_id)) return []
  const listed = (comment.word_tags_outside ?? []).flatMap((m) =>
    userIdKey(m?.user_id) && !dismissed.has(wordTagKey(comment.id, userIdKey(m.user_id)))
      ? [
          {
            userId: userIdKey(m.user_id),
            name: m.name?.trim() || 'Someone',
            email: users.find((u) => userIdKey(u.id) === userIdKey(m.user_id))?.email,
          },
        ]
      : [],
  )
  const seen = new Set<string>()
  return outsideDealTeam(listed, request)
    .filter((p) => !seen.has(p.userId) && !!seen.add(p.userId))
    .map(({ userId, name }) => ({ userId, name }))
}

/** One dismissed Word tag: the thread and the person, as this reader's browser keeps it. */
export function wordTagKey(commentId: string, userId: string): string {
  return `${commentId}:${userId}`
}

/** The words of the Word-tag prompt on a thread: who, and why they cannot read it yet. */
export function wordTagLine(outside: readonly { name: string }[]): string {
  const are = outside.length > 1 ? 'are' : 'is'
  return `Tagged in Word: ${namesList(outside)} ${are} not on the deal team, so they cannot read this thread yet.`
}

/**
 * Who a comment's send asks the deal-team question about (LB-523,
 * legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them): the people it tags and the
 * person it hands the thread to, once each, with the email the people list holds so a stakeholder
 * saved by email only still counts as on the team. A Non-Legal writer's tags are not stored
 * (`replyMentions`), so only their hand-over is asked about.
 */
export function commentNamed(
  tagged: readonly Mention[],
  assignTo: { userId: string; name: string } | null,
  users: readonly MentionPerson[],
  writer: { legal: boolean },
  /** the thread's own author: only legal starts a thread, and legal reads every one, so handing it back is never asked about */
  author?: string,
): (Mention & { email?: string })[] {
  const out: (Mention & { email?: string })[] = []
  const handOver = assignTo && assignTo.userId !== author ? [assignTo] : []
  for (const m of [...(writer.legal ? tagged : []), ...handOver]) {
    if (!m.userId || out.some((o) => o.userId === m.userId)) continue
    out.push({ userId: m.userId, name: m.name, email: users.find((u) => u.id === m.userId)?.email })
  }
  return out
}

/**
 * What a reply to a comment sends as `mentions` (LB-523, legal-comment.r.a-tag-in-legals-reply-is-a-mention).
 * Change Comment v18 stores the tags of a Legal writer's reply and drops a Non-Legal writer's, so
 * only legal sends them; an empty list sends no key, as a new comment does.
 */
export function replyMentions(tagged: readonly Mention[], writer: { legal: boolean }): Mention[] | undefined {
  return writer.legal && tagged.length ? [...tagged] : undefined
}

/**
 * The words of the deal-team step, one place for the note box and the comments (LB-430, LB-523).
 * `post` is a line or a comment that tags someone; `assign` is a thread handed to them.
 */
export function dealTeamAsk(outside: readonly { name: string }[], requestKey: string, what: 'post' | 'assign' = 'post') {
  const who = `${namesList(outside)} ${outside.length > 1 ? 'are' : 'is'}`
  return {
    title: 'Add to the deal team?',
    lead:
      what === 'assign'
        ? `${who} not on the deal team of ${requestKey}. Add them so they can read and reply. The thread is theirs once they are on it.`
        : `${who} not on the deal team of ${requestKey}. Add them so they can read and reply. The tag lands once they are on it.`,
    action: what === 'assign' ? 'Add and assign' : 'Add and post',
  }
}

/** The toast a Non-Legal writer gets for a tag outside the deal team (LB-430): nothing is posted. */
export function dealTeamRefusal(outside: readonly { name: string }[]): string {
  return `${namesList(outside)} ${outside.length > 1 ? 'are' : 'is'} not on the deal team, so they cannot be tagged here.`
}

/** "Priya", "Priya and Dev", "Priya, Dev and Mei" — the people a dialog or a toast names. */
export function namesList(people: readonly { name: string }[]): string {
  const n = people.map((p) => p.name)
  return n.length < 2 ? (n[0] ?? '') : `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}`
}

/**
 * What an edit of a comment sends as `mentions` (LB-434,
 * legal-comment.r.a-name-an-edit-adds-is-a-mention): the people the comment already names and
 * anyone picked while editing, cut back by `keptMentions` to those whose name is still in the new
 * words. Sending a name the comment already holds is harmless — Change Comment adds only the ones
 * it has not got — and a name the edit takes out is simply not sent: the edit removes nobody
 * (legal-comment.r.a-name-an-edit-takes-out-stays-mentioned). A stored mention with no id is not
 * sent either, since a mention is an id and a name (`dec.2026-10-31.a-mention-is-an-id-and-a-name`);
 * the comment keeps it all the same.
 */
export function editMentions(
  text: string,
  stored: readonly { user_id?: string; name?: string }[],
  picked: readonly MentionPerson[],
): Mention[] {
  const had = stored.flatMap((m) => (m?.user_id && m?.name ? [{ id: m.user_id, name: m.name }] : []))
  return keptMentions(text, [...had, ...picked])
}
