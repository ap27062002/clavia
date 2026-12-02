// Area D — comments, suggested changes, and Share.
// Book: legal-template-comment/ (add, reply, resolve, reopen, delete), legal-template-suggestion/ (create,
// accept, reject), legal-template/share.md; feat.template-review.
//
// Who may, beyond who.ts's actions (computed here from who.ts's exports; see OWNERS.md "Asks"):
//   - resolve and reopen need the thread's author, the owner or a Legal Admin (mayResolveThread)
//   - threads are seen only by who sees the draft (mayReadThreads)
//   - a tracked change from Word is kept in Word mode too; who.ts's 'suggestion-create' is Clavia's editor
import { useTemplateStore } from '@/clavia/data/templateStore'
import { textOf, type ShareRole, type Template, type TemplateActivity, type TemplateBlock, type TemplateCommentThread, type TemplateField, type TemplateSuggestion } from '@/clavia/data/templates'
import { TemplateError, allow, latency, logActivity, need, nowIso, store, touch, uid } from '@/clavia/templates/api/_shared'
import { can, isReadOnly, mayChangeRole, mayDeleteThread, mayManage, maySeeDraft, viewerNow, type Viewer } from '@/clavia/templates/who'

/** legal-template.r.undo-messages-stay-ten-seconds */
export const REVIEW_UNDO_MS = 10_000

/* ------------------------------------------------------------------ who may (per thread) */

/** legal-template-comment.r.who-sees-the-threads-on-the-draft: only who sees the draft sees its threads. */
export const mayReadThreads = (t: Template, v: Viewer) => maySeeDraft(t, v.person)
/** legal-template-comment.resolve.r.who-may-resolve-and-reopen: the owner, a Legal Admin or the thread's author. */
export const mayResolveThread = (t: Template, authorId: string, v: Viewer) => can('comment-resolve', t, v) && (v.person?.id === authorId || mayManage(t, v.person))
export { mayDeleteThread }

/* ------------------------------------------------------------------ comments */

const thread = (threadId: string) => {
  const c = store().comments.find((x) => x.id === threadId)
  // legal-template-comment.reply.r.two-people-on-one-thread: a call on a thread already deleted changes nothing
  if (!c) throw new TemplateError('not-found', 'This thread was deleted a moment ago.', 'legal-template-comment.reply.r.two-people-on-one-thread')
  return { c, t: need(c.templateId) }
}
const setThread = (threadId: string, patch: Partial<TemplateCommentThread>) =>
  useTemplateStore.setState((s) => ({ comments: s.comments.map((c) => (c.id === threadId ? { ...c, ...patch } : c)) }))
const dropLine = (id: string) => useTemplateStore.setState((s) => ({ activity: s.activity.filter((a) => a.id !== id) }))
const lastLineId = () => store().activity[0]!.id

/** Where a thread sits among the wording: -1 for the whole template, else paragraph then place; gone words last. */
export function threadPlace(c: TemplateCommentThread, blocks: TemplateBlock[]): number {
  if (!c.quote) return -1
  const i = blocks.findIndex((b) => b.id === c.quote!.blockId)
  if (i < 0) return Number.MAX_SAFE_INTEGER
  const at = textOf(blocks[i]!).indexOf(c.quote.text)
  return i * 1_000_000 + (at < 0 ? (c.quote.start ?? 999_999) : at)
}

/**
 * legal-template-comment.r.threads-open-first-then-in-wording-order and
 * legal-template-comment.add.r.where-a-whole-template-thread-sits: open first; in each group the
 * whole-template threads at the top, newest first, then in the order of their words.
 */
export function orderThreads(threads: TemplateCommentThread[], blocks: TemplateBlock[]): TemplateCommentThread[] {
  return [...threads].sort((a, b) => {
    if (a.status !== b.status) return a.status === 'open' ? -1 : 1
    const pa = threadPlace(a, blocks)
    const pb = threadPlace(b, blocks)
    if (pa === -1 && pb === -1) return b.at.localeCompare(a.at)
    return pa - pb || a.at.localeCompare(b.at)
  })
}

/** Threads on a template, in the pane's order; none for someone who does not see the draft. */
export function threadsOf(templateId: string): TemplateCommentThread[] {
  const t = need(templateId)
  if (!mayReadThreads(t, viewerNow())) return []
  return orderThreads(
    store().comments.filter((c) => c.templateId === templateId),
    t.blocks,
  )
}

/** legal-template-comment.add.r.an-empty-comment-is-not-sent: end spaces dropped, line breaks kept. */
export const cleanText = (text: string) => text.replace(/^\s+|\s+$/g, '')

/* ---------------------------------------------- a lost answer (legal-template-comment.add.r.a-lost-answer) */

/**
 * What the network does to one comment call, as a test sets it (like area A's setDeleteFault):
 * - `'after'`: the call reaches the server and is saved, then its answer is lost (a timeout);
 * - `'before'`: the answer is a 502 or 504 and the call never reached the server;
 * - `null`: it goes through.
 * The hook is also told of each look again (`'look'`), so a test can count them.
 */
export type LostAnswer = 'after' | 'before' | null
export type CommentCall = 'add' | 'reply' | 'look'
let commentFault: (call: CommentCall) => LostAnswer = () => null
export const setCommentFault = (f: ((call: CommentCall) => LostAnswer) | null) => void (commentFault = f ?? (() => null))

/** "look for the thread again once after a few seconds". PM: the book gives no number; 3 seconds here. Tests set 0. */
let LOOK_AGAIN_MS = 3_000
export const setLookAgainMs = (ms: number) => void (LOOK_AGAIN_MS = ms)
/** How long a lost answer waits before it looks again (the server's comments too: reviewServer.ts). */
export const lookAgainMs = () => LOOK_AGAIN_MS

/** The server's record of each client id it saved, so a call sent twice makes no copy. */
const savedThreads = new Map<string, string>() // client id -> thread id
const savedReplies = new Map<string, { threadId: string; replyId: string }>()

/** A client id for one comment or reply: made once for the words, and sent again with a second press of them. */
export const newClientId = () => uid('cc')

/**
 * Sends one comment call. When its answer is lost it looks once, after a few seconds, for what the call would
 * have saved: found, that is the answer; not found, the comment was not sent, and the screen keeps the words
 * so a second press (with the same client id) makes no copy. It never sends the call again by itself.
 */
async function sendOnce<T>(call: 'add' | 'reply', write: () => T, lookFor: () => T | undefined, notSent: string): Promise<T> {
  const fault = commentFault(call)
  let answer: T | undefined
  if (fault !== 'before') answer = write() // a refusal throws here, with its own words
  await latency()
  if (!fault) return answer as T
  await new Promise((r) => setTimeout(r, LOOK_AGAIN_MS))
  commentFault('look')
  const found = lookFor()
  if (found !== undefined) return found
  throw new TemplateError('failed', notSent, 'legal-template-comment.add.r.a-lost-answer')
}

/**
 * legal-template-comment.add: on selected words (`quote`) or the whole template. An empty comment is not sent.
 * `clientId`: the screen's id for these words (newClientId); sent again, it returns the thread already saved
 * and makes no copy (r.a-lost-answer).
 */
export async function addComment(templateId: string, text: string, quote?: TemplateCommentThread['quote'], clientId: string = newClientId()): Promise<TemplateCommentThread> {
  const t = need(templateId)
  allow('comment', t)
  const words = cleanText(text)
  if (!words) throw new TemplateError('empty', 'Write a comment first.', 'legal-template-comment.add.r.an-empty-comment-is-not-sent')
  // the read of T's threads a lost answer makes (proof.template-comment-a-lost-answer-is-looked-for-once)
  const saved = () => {
    const id = savedThreads.get(clientId)
    return id ? store().comments.find((c) => c.id === id && c.templateId === templateId) : undefined
  }
  return sendOnce(
    'add',
    () => {
      const again = saved()
      if (again) return again
      // the author is who is signed in, never what the call says (proof.template-comment-the-server-names-the-author)
      const c: TemplateCommentThread = { id: uid('c'), templateId, quote, text: words, authorId: store().me, at: nowIso(), replies: [], status: 'open' }
      useTemplateStore.setState((s) => ({ comments: [c, ...s.comments] }))
      savedThreads.set(clientId, c.id)
      logActivity(templateId, 'commented', { threadId: c.id })
      return c
    },
    saved,
    'The comment was not sent. Try again.',
  )
}

/** One comment made in Word, as the Word session gives it back. */
export interface WordComment {
  authorId: string
  text: string
  quote?: TemplateCommentThread['quote']
  at?: string
}

/**
 * legal-template-comment.add.r.a-comment-made-in-word: comments added in Word by the owner, a Legal Admin
 * or an Editor come back as threads tied to their words, with them as author, when the Word session's
 * changes come back. An empty one is not made (r.an-empty-comment-is-not-sent); one by someone who may
 * not change the template now (a Commenter, someone taken off the list) is not made either
 * (legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more).
 * Called by the Word session's return (area E). Returns the threads made.
 */
export async function addCommentsFromWord(templateId: string, comments: WordComment[]): Promise<TemplateCommentThread[]> {
  const t = need(templateId)
  if (t.status === 'archived') throw new TemplateError('read-only', 'This template is archived, so it is read only.', 'legal-template-comment.r.an-archived-templates-threads-are-read-only')
  const people = store().people
  const made: TemplateCommentThread[] = []
  for (const w of comments) {
    const words = cleanText(w.text)
    const person = people.find((p) => p.id === w.authorId)
    if (!words || !mayChangeRole(t, person)) continue
    made.push({ id: uid('c'), templateId, quote: w.quote, text: words, authorId: w.authorId, at: w.at ?? nowIso(), replies: [], status: 'open' })
  }
  if (made.length) {
    useTemplateStore.setState((s) => ({ comments: [...made, ...s.comments] }))
    for (const c of made) store().log({ id: uid('a'), templateId, kind: 'commented', who: c.authorId, at: c.at, threadId: c.id })
  }
  await latency()
  return made
}

/** What the pane says when a thread changed a moment before (legal-template-comment.reply.r.two-people-on-one-thread). */
export const THREAD_CHANGED_WORDS = 'This thread was changed a moment ago.'

/** What a reply did: `changed` true when the thread was resolved a moment before it arrived. */
export interface ReplyDone {
  changed: boolean
}

/**
 * legal-template-comment.reply. The UI offers no Reply box on a resolved thread
 * (r.a-resolved-thread-takes-no-reply). A reply that arrives for a thread someone resolved a moment before acts
 * on the thread as it stands (r.two-people-on-one-thread, proof order 2): the reply is added, the thread stays
 * Resolved, and `changed` tells the pane to say the thread changed. A thread already deleted takes nothing.
 */
export async function replyToComment(threadId: string, text: string, clientId: string = newClientId()): Promise<ReplyDone> {
  const { t } = thread(threadId)
  allow('comment', t)
  const words = cleanText(text)
  if (!words) throw new TemplateError('empty', 'Write a reply first.', 'legal-template-comment.add.r.an-empty-comment-is-not-sent')
  // the read of that thread a lost answer makes (proof.template-comment-a-lost-answer-is-looked-for-once, order 3)
  const saved = (): ReplyDone | undefined => {
    const r = savedReplies.get(clientId)
    const c = r && store().comments.find((x) => x.id === r.threadId)
    return r && c?.replies.some((x) => x.id === r.replyId) ? { changed: false } : undefined
  }
  return sendOnce<ReplyDone>(
    'reply',
    () => {
      const was = saved()
      if (was) return was
      const { c } = thread(threadId)
      const reply = { id: uid('r'), authorId: store().me, text: words, at: nowIso() }
      setThread(threadId, { replies: [...c.replies, reply] })
      savedReplies.set(clientId, { threadId, replyId: reply.id })
      logActivity(t.id, 'comment-replied', { threadId })
      return { changed: c.status === 'resolved' }
    },
    saved,
    'The reply was not sent. Try again.',
  )
}

/** What a resolve or reopen did: `changed` false when someone set that state a moment before. */
export interface StateChange {
  changed: boolean
  /** the Activity line it wrote, for Undo */
  lineId?: string
}

async function setState(threadId: string, to: 'open' | 'resolved'): Promise<StateChange> {
  const { c, t } = thread(threadId)
  if (!mayResolveThread(t, c.authorId, viewerNow())) {
    allow('comment-resolve', t) // the archived and not-on-the-list reasons first
    throw new TemplateError('not-allowed', 'Only the owner, a Legal Admin or who started the thread can do this.', 'legal-template-comment.resolve.r.who-may-resolve-and-reopen')
  }
  // r.two-people-on-one-thread: it sets the state it names; the person is told it had changed
  if (c.status === to) {
    await latency()
    return { changed: false }
  }
  setThread(threadId, { status: to })
  logActivity(t.id, to === 'resolved' ? 'comment-resolved' : 'comment-reopened', { threadId })
  const lineId = lastLineId()
  await latency()
  return { changed: true, lineId }
}

/** legal-template-comment.resolve: "Thread resolved" with Undo. */
export const resolveComment = (threadId: string) => setState(threadId, 'resolved')
/** legal-template-comment.reopen: "Thread reopened" with Undo. */
export const reopenComment = (threadId: string) => setState(threadId, 'open')

/** Undo of a resolve or a reopen: puts back the state before and takes its Activity line away (legal-template.r.what-undo-takes-back). */
export async function undoStateChange(threadId: string, before: 'open' | 'resolved', change: StateChange): Promise<void> {
  const { t } = thread(threadId)
  allow('comment-resolve', t)
  if (!change.changed) return
  setThread(threadId, { status: before })
  if (change.lineId) dropLine(change.lineId)
  await latency()
}

/** Threads deleted while their Undo shows: erased for good when it goes (legal-template.r.what-undo-takes-back). */
const pendingDeletes = new Map<string, { c: TemplateCommentThread; index: number; lineId: string; timer: ReturnType<typeof setTimeout> }>()

/** legal-template-comment.delete: by the thread's author, the owner or a Legal Admin; the whole thread, with Undo. */
export async function deleteCommentThread(threadId: string): Promise<void> {
  const { c, t } = thread(threadId)
  if (!mayDeleteThread(t, c.authorId, viewerNow())) {
    allow('comment-delete', t)
    throw new TemplateError('not-allowed', 'You do not have permission to delete this thread.', 'legal-template-comment.delete.r.who-may')
  }
  const index = store().comments.findIndex((x) => x.id === threadId)
  useTemplateStore.setState((s) => ({ comments: s.comments.filter((x) => x.id !== threadId) }))
  logActivity(t.id, 'comment-deleted', { threadId })
  const lineId = lastLineId()
  const timer = setTimeout(() => pendingDeletes.delete(threadId), REVIEW_UNDO_MS)
  pendingDeletes.set(threadId, { c, index, lineId, timer })
  await latency()
}

/** Undo of Delete thread: the thread comes back where it was, with its replies and its state. */
export async function undoDeleteThread(threadId: string): Promise<void> {
  const p = pendingDeletes.get(threadId)
  if (!p) throw new TemplateError('not-found', 'This thread is gone for good.', 'legal-template.r.what-undo-takes-back')
  clearTimeout(p.timer)
  pendingDeletes.delete(threadId)
  useTemplateStore.setState((s) => {
    const comments = [...s.comments]
    comments.splice(Math.min(p.index, comments.length), 0, p.c)
    return { comments, activity: s.activity.filter((a) => a.id !== p.lineId) }
  })
  await latency()
}

/* ------------------------------------------------------------------ suggested changes */

/** kinds-template-suggestion: the text of the paragraph when the change was made, to tell "changed since". */
export type SuggestionWithText = TemplateSuggestion & { textWas?: string }

/** Waiting suggestions on a template; none for someone who does not see the draft (legal-template-suggestion.r.who-sees-the-marks). */
export function waitingSuggestionsOf(templateId: string): SuggestionWithText[] {
  const t = need(templateId)
  if (!maySeeDraft(t, viewerNow().person)) return []
  return store().suggestions.filter((s) => s.templateId === templateId && s.state === 'waiting')
}

/** How a waiting suggestion stands against the draft now (r.a-suggestion-survives-a-change-to-its-text, r.a-suggestion-whose-text-or-field-is-gone). */
export function suggestionStanding(s: SuggestionWithText, blocks: TemplateBlock[]): 'ok' | 'changed' | 'gone' {
  const b = blocks.find((x) => x.id === s.change.blockId)
  if (!b) return 'gone'
  const text = textOf(b)
  if (s.change.delete && !text.includes(s.change.delete)) return 'gone'
  if (s.textChangedSince || (s.textWas != null && s.textWas !== text)) return 'changed'
  return 'ok'
}
export const STANDING_WORDS = { changed: 'The text changed since this was suggested', gone: 'This suggestion is no longer valid.' } as const

/**
 * legal-template-suggestion.create: a change to the wording made with Track changes on waits as a
 * suggestion and leaves the draft as it was (r.a-suggestion-leaves-the-template-as-it-was).
 * - From Clavia's own editor (`via: 'clavia'`, area C's Track changes): who.ts's 'suggestion-create' (Clavia mode).
 * - From Word (`via: 'word'`, the Word session's return, area E): the Word user is the author, as Word
 *   records them; kept in Word mode too. Refused when that person may not change the template now: a
 *   Commenter, someone not on the list, an Editor taken off it or made a Commenter
 *   (r.only-who-may-change-makes-one, r.an-editor-taken-off-the-list-suggests-no-more), or while the
 *   template is read only (r.no-suggestion-while-read-only).
 */
export async function createSuggestion(
  templateId: string,
  change: TemplateSuggestion['change'],
  from: { via: 'clavia' } | { via: 'word'; authorId: string; madeOn?: string } = { via: 'clavia' },
): Promise<SuggestionWithText> {
  const t = need(templateId)
  let authorId = store().me
  if (from.via === 'clavia') allow('suggestion-create', t)
  else {
    authorId = from.authorId
    if (isReadOnly(t)) throw new TemplateError('read-only', 'This template is archived, so it is read only.', 'legal-template-suggestion.create.r.no-suggestion-while-read-only')
    const person = store().people.find((p) => p.id === authorId)
    if (!mayChangeRole(t, person))
      throw new TemplateError('not-allowed', 'You can no longer change this template.', 'legal-template-suggestion.create.r.only-who-may-change-makes-one')
  }
  const b = t.blocks.find((x) => x.id === change.blockId)
  if (!b) throw new TemplateError('not-found', 'The text this change was on is gone.', 'legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone')
  if (!change.insert && !change.delete) throw new TemplateError('empty', 'This change changes nothing.', 'legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion')
  const s: SuggestionWithText = {
    id: uid('s'),
    templateId,
    kind: 'wording',
    authorId,
    viaClavia: false,
    madeOn: from.via === 'word' ? (from.madeOn ?? nowIso()) : nowIso(),
    change,
    textChangedSince: false,
    state: 'waiting',
    textWas: textOf(b),
  }
  useTemplateStore.setState((st) => ({ suggestions: [s, ...st.suggestions] }))
  store().log({ id: uid('a'), templateId, kind: 'change-suggested', who: authorId, at: s.madeOn })
  await latency()
  return s
}

/**
 * The one tracked change between a paragraph's draft text and what was typed over it with Track changes on:
 * the words taken out and the words put in, between the part that stayed the same at each end. One run of
 * typing between two saves is one change, a replaced word is one (legal-template-suggestion.create.r.how-much-is-one-suggestion);
 * typing taken back before it saved is none (legal-template-suggestion.r.the-author-takes-it-back).
 */
export function trackedChange(blockId: string, was: string, now: string): TemplateSuggestion['change'] | null {
  if (was === now) return null
  let a = 0
  while (a < was.length && a < now.length && was[a] === now[a]) a++
  let z = 0
  while (z < was.length - a && z < now.length - a && was[was.length - 1 - z] === now[now.length - 1 - z]) z++
  // a changed word is taken whole, as Word marks it: "60" over "30", never "6" over "3"
  const w = (c: string | undefined) => !!c && /[\p{L}\p{N}_]/u.test(c)
  if (w(was[a - 1]) && (w(was[a]) || w(now[a]))) while (a > 0 && w(was[a - 1])) a--
  if (z > 0 && w(was[was.length - z]) && (w(was[was.length - z - 1]) || w(now[now.length - z - 1]))) while (z > 0 && w(was[was.length - z])) z--
  // never cut a placeholder {{key}} in two: widen to take it whole
  const open = was.lastIndexOf('{{', a)
  if (open >= 0 && open < a && was.indexOf('}}', open) >= a) a = open
  const del = was.slice(a, was.length - z)
  const ins = now.slice(a, now.length - z)
  return { blockId, at: a, ...(del ? { delete: del } : {}), ...(ins ? { insert: ins } : {}) }
}

/** The paragraph's text with the change made: its words where its text was (r.a-suggestion-whose-text-or-field-is-gone). */
export function applyChange(text: string, change: TemplateSuggestion['change']): string {
  const ins = change.insert ?? ''
  if (change.delete) {
    const del = change.delete
    const at = change.at != null && text.substr(change.at, del.length) === del ? change.at : text.indexOf(del)
    if (at >= 0) return text.slice(0, at) + ins + text.slice(at + del.length)
  }
  const at = Math.max(0, Math.min(change.at ?? text.length, text.length))
  return text.slice(0, at) + ins + text.slice(at)
}

const keysIn = (text: string) => [...text.matchAll(/\{\{([^{}]+)\}\}/g)].map((m) => m[1]!)
/** The heading over a paragraph, for "accepted Matt Rivera's change to Liability". */
export function sectionOf(blocks: TemplateBlock[], blockId: string): string | undefined {
  const i = blocks.findIndex((b) => b.id === blockId)
  for (let k = i; k >= 0; k--) if ('h' in blocks[k]!) return (blocks[k] as { h: string }).h
  return undefined
}

const settle = async (suggestionId: string, to: 'accepted' | 'rejected') => {
  const s = store().suggestions.find((x) => x.id === suggestionId) as SuggestionWithText | undefined
  if (!s) throw new TemplateError('not-found', 'This suggestion is not there any more.', 'legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone')
  const t = need(s.templateId)
  if (!can('suggestion-settle', t, viewerNow())) {
    allow('suggestion-settle', t)
    throw new TemplateError('not-allowed', 'Only the owner or a Legal Admin can accept or reject a change.', 'legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle')
  }
  // r.a-suggestion-already-settled: change nothing, keep the first answer; the mark goes from the screen
  if (s.state !== 'waiting') throw new TemplateError('already-settled', `This change was already ${s.state}.`, 'legal-template-suggestion.accept.r.a-suggestion-already-settled')

  // r.an-accept-lands-whole-or-not-at-all: every write or none; on a failure put back what was
  const before = { templates: store().templates, suggestions: store().suggestions, activity: store().activity }
  try {
    const at = nowIso()
    const lines: TemplateActivity[] = []
    if (to === 'accepted') {
      const i = t.blocks.findIndex((b) => b.id === s.change.blockId)
      if (i < 0) throw new TemplateError('not-found', 'The text this change was on is gone.', 'legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone')
      const was = textOf(t.blocks[i]!)
      const now = applyChange(was, s.change)
      // r.an-accepted-change-goes-into-the-draft: a placeholder's field added with it, or taken away with its last placeholder
      const added: TemplateField[] = []
      store().edit(t.id, (x) => {
        const b = x.blocks[i]!
        if ('h' in b) b.h = now
        else b.p = now
        for (const key of new Set(keysIn(now))) {
          if (!x.fields.some((f) => f.key === key)) {
            const f = { key, name: key.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase()), example: '' }
            x.fields.push(f)
            added.push(f)
          }
        }
        const left = new Set(x.blocks.flatMap((bb) => keysIn(textOf(bb))))
        x.fields = x.fields.filter((f) => left.has(f.key) || !keysIn(was).includes(f.key))
      })
      touch(t.id)
      for (const f of added) lines.push({ id: uid('a'), templateId: t.id, kind: 'field-added', who: store().me, at, detail: f.name })
      // r.two-suggestions-on-the-same-words: the others on that paragraph wait on, marked changed
      useTemplateStore.setState((st) => ({
        suggestions: st.suggestions.map((x) => (x.id !== s.id && x.state === 'waiting' && x.templateId === t.id && x.change.blockId === s.change.blockId ? { ...x, textChangedSince: true } : x)),
      }))
    }
    useTemplateStore.setState((st) => ({ suggestions: st.suggestions.map((x) => (x.id === suggestionId ? { ...x, state: to } : x)) }))
    lines.unshift({ id: uid('a'), templateId: t.id, kind: to === 'accepted' ? 'change-accepted' : 'change-rejected', who: store().me, at, aboutUserId: s.authorId, detail: sectionOf(t.blocks, s.change.blockId) })
    store().log(...lines)
  } catch (e) {
    useTemplateStore.setState(before)
    if (e instanceof TemplateError) throw e
    throw new TemplateError('failed', `The ${to === 'accepted' ? 'accept' : 'reject'} did not go through. Try again.`, 'legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all')
  }
  await latency()
}

/** legal-template-suggestion.accept: by the owner or a Legal Admin, in Clavia mode, while not read only. */
export const acceptSuggestion = (suggestionId: string) => settle(suggestionId, 'accepted')
/** legal-template-suggestion.reject: the draft stays as it was. */
export const rejectSuggestion = (suggestionId: string) => settle(suggestionId, 'rejected')

/** legal-template-suggestion.accept.r.how-a-suggestion-is-accepted: every waiting suggestion of one author at once. Returns how many. */
export async function settleAllFrom(templateId: string, authorId: string, to: 'accepted' | 'rejected'): Promise<number> {
  const ids = store()
    .suggestions.filter((s) => s.templateId === templateId && s.authorId === authorId && s.state === 'waiting')
    .map((s) => s.id)
  for (const id of ids) await settle(id, to)
  return ids.length
}

/* ------------------------------------------------------------------ Share */

/** The templates whose one share list is this one's: those made in the same chat (dec.2026-11-29.the-template-share-list-is-the-chat-share). */
export function sameChatTemplates(templateId: string): Template[] {
  const t = need(templateId)
  if (!t.chatId) return [t]
  return store().templates.filter((x) => !x.deleted && x.chatId === t.chatId)
}

/**
 * legal-template.share: adds, changes or (role null) removes a person, at once, on the one list
 * (r.anyone-in-the-company-with-a-role, r.a-removal-takes-access-at-once). The owner is first and stays.
 * The list is the conversation's chat share: a template with no conversation gets one, and every
 * template made in the same chat gets the same change (r.the-shared-chat-warning; the dialog warns first).
 * It changes nothing else: not the owner, status, wording or Last updated (r.a-share-changes-only-the-list).
 */
export async function shareTemplate(templateId: string, userId: string, role: ShareRole | null): Promise<void> {
  const t = need(templateId)
  allow('share', t)
  if (userId === t.owner) throw new TemplateError('not-allowed', 'The owner is always on the list.', 'legal-template.share.r.the-owner-is-first-and-stays')
  if (!store().people.some((p) => p.id === userId)) throw new TemplateError('not-found', 'That person is not in the company.', 'legal-template.share.r.anyone-in-the-company-with-a-role')
  const chatId = t.chatId ?? uid('tpl-chat')
  const ids = t.chatId ? sameChatTemplates(templateId).map((x) => x.id) : [t.id]
  for (const id of ids) {
    store().edit(id, (x) => {
      x.chatId = chatId
      if (userId === x.owner) return
      x.sharedWith = x.sharedWith.filter((s) => s.userId !== userId)
      if (role) x.sharedWith.push({ userId, role })
    })
  }
  await latency()
}
