// Area D on the server (LB-1548): a server template's comment threads go through Legal Template | Comments, and
// its waiting suggestions are accepted and rejected through Legal Template | Manage, per the wiring guide's
// "Comments, suggestions, share" rows. A template only the in-memory store holds keeps api/review.ts.
//
// Comments: list · add · reply · resolve · reopen · delete · delete-undo. add and reply carry the screen's own
// clientId, so a second send of the same words makes no copy (legal-template-comment.add.r.a-lost-answer). Who may
// is the server's rights (pageRead.ts rightsSay) and the thread's author; the server checks each call again.
//
// Suggestions (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change): a wording suggestion is only a tracked
// change in the draft's doc, `<ins|del data-by data-name data-at data-kind>`, with its author and date on the mark.
// There is no suggestion row: the marks are read off the doc's markdown (editorDoc.ts docBlocksOf), and Manage
// accept / reject finds one by its author (by), its time (at) and its block (blockId), or every one of an author by
// `by` alone. After a settle the wording is read again, so the mark goes and the accepted words show.
//
// Making a suggestion is area C's (LB-1491): Track changes writes the marks into the doc (api/trackedDoc.ts, sent by
// editorDoc.ts with body.logSuggestion), in the shape read here. Not wired here: Share (no server call yet: Manage
// share needs the chat share read, useChatShare), and comments made in Word (phase 4).
import type { TemplateCommentThread } from '@/clavia/data/templates'
import { TemplateError } from '@/clavia/templates/api/_shared'
import { docIdOf, rereadWording, wordsOf } from '@/clavia/templates/api/editorDoc'
import { cleanText, lookAgainMs } from '@/clavia/templates/api/review'
import type { LegalTemplateCommentsInput, LegalTemplateManageInput } from '@/data/automationTypes'
import { LEGAL_TEMPLATE_COMMENTS, LEGAL_TEMPLATE_MANAGE } from '@/data/callables'
import { tcAuthor } from '@/data/liveDocMd'
import { backendCodeOf, callTemplate, isNoAnswer, templateWritten, type TemplateSendOptions } from '@/data/templateCall'

/* ------------------------------------------------------------------ what Comments list answers */

/** A person as the server names one: a user id and a name; a reply also carries the clientId it was sent with. */
export interface ServerPerson {
  userId?: string
  name?: string
  clientId?: string
}

export interface ServerReply {
  id?: string
  text?: string
  author?: ServerPerson
  /** epoch ms */
  at?: number | string
}

/** The guide's thread: {id, blockId, quote, text, author {userId, name}, status, replies, at}, and the clientId it was added with. */
export interface ServerThread {
  id: string
  blockId?: string
  quote?: string
  text?: string
  author?: ServerPerson
  status?: string
  replies?: ServerReply[]
  at?: number | string
  clientId?: string
}

export interface CommentsListAnswer {
  threads?: ServerThread[]
  counts?: { all?: number; open?: number; resolved?: number }
}

/** A thread as the pane draws it, with the names the server sent for its people. */
export interface PaneThreads {
  threads: TemplateCommentThread[]
  /** user id → name, from the threads' and replies' authors */
  names: Record<string, string>
}

const iso = (at: number | string | undefined) => {
  const ms = typeof at === 'string' && /^\d+$/.test(at) ? Number(at) : at
  const d = ms == null || ms === '' ? null : new Date(ms)
  return d && !Number.isNaN(d.getTime()) ? d.toISOString() : new Date(0).toISOString()
}

/**
 * The server's threads as the pane draws them. A thread's blockId is the doc's; the page names its paragraphs by its
 * own ids, so it is turned into the page's id (`pageIdOf`), and a thread whose paragraph is gone keeps the doc's id
 * and lights nothing (legal-template-comment.r.a-thread-outlives-its-words).
 */
export function threadsOfAnswer(answer: CommentsListAnswer | undefined, templateId: string, pageIdOf: (docId: string) => string = (x) => x): PaneThreads {
  const names: Record<string, string> = {}
  const who = (p: ServerPerson | undefined) => {
    const id = p?.userId ?? ''
    if (id && p?.name) names[id] = p.name
    return id
  }
  const threads = (answer?.threads ?? [])
    .filter((x) => !!x?.id)
    .map<TemplateCommentThread>((x) => ({
      id: x.id,
      templateId,
      ...(x.quote && x.blockId ? { quote: { blockId: pageIdOf(x.blockId), text: x.quote } } : {}),
      text: x.text ?? '',
      authorId: who(x.author),
      at: iso(x.at),
      replies: (x.replies ?? []).map((r, i) => ({ id: r.id || r.author?.clientId || `${x.id}-r${i}`, authorId: who(r.author), text: r.text ?? '', at: iso(r.at) })),
      status: x.status === 'resolved' ? 'resolved' : 'open',
    }))
  return { threads, names }
}

/* ------------------------------------------------------------------ the calls */

const comments = <T>(input: LegalTemplateCommentsInput, options?: TemplateSendOptions) => callTemplate<T>(LEGAL_TEMPLATE_COMMENTS, input, options)

/** Comments list: every thread on the template, for someone who sees its draft. */
export const listThreads = (templateId: string, options?: TemplateSendOptions) => comments<CommentsListAnswer>({ op: 'list', templateId }, options)

/** Did the server refuse because the thread or the template changed or went a moment before? */
const changedUnder = (e: unknown) => ['conflict', 'not_found', 'deleted'].includes(backendCodeOf(e) ?? '')

/**
 * One write. Once it lands every Templates read is read again (the pane, the button's count, Activity). A refusal
 * because the thread changed or went, and a call whose answer was lost, read again too, so the pane shows the
 * thread as it stands now (legal-template-comment.reply.r.two-people-on-one-thread).
 */
async function write<T>(input: LegalTemplateCommentsInput | LegalTemplateManageInput, binding: typeof LEGAL_TEMPLATE_COMMENTS | typeof LEGAL_TEMPLATE_MANAGE = LEGAL_TEMPLATE_COMMENTS): Promise<T> {
  try {
    const data = await callTemplate<T>(binding, input)
    templateWritten()
    return data
  } catch (e) {
    if (changedUnder(e) || isNoAnswer(e)) templateWritten()
    throw e
  }
}

/**
 * legal-template-comment.add.r.a-lost-answer: the answer was lost, so look once, after a few seconds, for what the
 * call would have saved. Never sends the write again by itself. A look that fails finds nothing.
 */
async function lookOnce(templateId: string, found: (t: ServerThread) => boolean): Promise<ServerThread | undefined> {
  await new Promise((r) => setTimeout(r, lookAgainMs()))
  try {
    return (await listThreads(templateId)).threads?.find(found)
  } catch {
    return undefined
  }
}

export const COMMENT_NOT_SENT = 'The comment was not sent. Try again.'
export const REPLY_NOT_SENT = 'The reply was not sent. Try again.'

/**
 * legal-template-comment.add on a server template: on selected words (`quote`, its blockId the page's) or on the
 * template as a whole. Answers the new thread's id. `clientId` is the screen's id for these words: sent again, the
 * server answers the thread it already saved and makes no copy.
 */
export async function addThread(templateId: string, text: string, quote: TemplateCommentThread['quote'], clientId: string): Promise<string> {
  const words = cleanText(text)
  if (!words) throw new TemplateError('empty', 'Write a comment first.', 'legal-template-comment.add.r.an-empty-comment-is-not-sent')
  const input: LegalTemplateCommentsInput = { op: 'add', templateId, text: words, clientId, ...(quote ? { quote: quote.text, blockId: docIdOf(templateId, quote.blockId) } : {}) }
  try {
    const data = await write<{ commentId?: string; added?: { id?: string } }>(input)
    return data?.commentId || data?.added?.id || ''
  } catch (e) {
    if (!isNoAnswer(e)) throw e
    const saved = await lookOnce(templateId, (x) => x.clientId === clientId)
    if (saved) return saved.id
    throw new TemplateError('failed', COMMENT_NOT_SENT, 'legal-template-comment.add.r.a-lost-answer')
  }
}

/**
 * legal-template-comment.reply on a server template. A resolved thread takes no new reply: the server refuses it
 * (conflict) in its own words, and the pane keeps the words typed. The same clientId sent again answers the saved
 * reply, never a copy.
 */
export async function replyToThread(templateId: string, threadId: string, text: string, clientId: string): Promise<void> {
  const words = cleanText(text)
  if (!words) throw new TemplateError('empty', 'Write a reply first.', 'legal-template-comment.add.r.an-empty-comment-is-not-sent')
  try {
    await write({ op: 'reply', templateId, commentId: threadId, text: words, clientId })
  } catch (e) {
    if (!isNoAnswer(e)) throw e
    const saved = await lookOnce(templateId, (x) => x.id === threadId && !!x.replies?.some((r) => r.author?.clientId === clientId))
    if (saved) return
    throw new TemplateError('failed', REPLY_NOT_SENT, 'legal-template-comment.add.r.a-lost-answer')
  }
}

/** What a resolve, a reopen or a delete gives back for its Undo: the op to send and the Activity line to take back. */
export interface ServerUndo {
  op: string
  logName?: string
}

/** A resolve or a reopen: `changed` false when the thread already stood that way (the server gave no Undo). */
export interface ServerStateChange {
  changed: boolean
  undo?: ServerUndo
}

const undoOf = (u: unknown): ServerUndo | undefined => {
  const x = u as ServerUndo | null | undefined
  return x && typeof x.op === 'string' && x.op ? { op: x.op, ...(typeof x.logName === 'string' ? { logName: x.logName } : {}) } : undefined
}

/** legal-template-comment.resolve / .reopen on a server template. */
export async function setThreadState(templateId: string, threadId: string, to: 'open' | 'resolved'): Promise<ServerStateChange> {
  const data = await write<{ status?: string; undo?: unknown }>({ op: to === 'resolved' ? 'resolve' : 'reopen', templateId, commentId: threadId })
  const undo = undoOf(data?.undo)
  return { changed: !!undo, ...(undo ? { undo } : {}) }
}

/** Undo of a resolve or a reopen: the op the answer named, sent with undo: true and its Activity line (the guide). */
export async function undoThreadState(templateId: string, threadId: string, undo: ServerUndo): Promise<void> {
  if (undo.op !== 'resolve' && undo.op !== 'reopen') throw new TemplateError('failed', 'That cannot be undone.')
  await write({ op: undo.op, templateId, commentId: threadId, undo: true, ...(undo.logName ? { logName: undo.logName } : {}) })
}

/** legal-template-comment.delete on a server template: the whole thread. Answers its Undo. */
export async function deleteThread(templateId: string, threadId: string): Promise<ServerUndo> {
  const data = await write<{ undo?: unknown }>({ op: 'delete', templateId, commentId: threadId })
  return undoOf(data?.undo) ?? { op: 'delete-undo' }
}

/** Undo of Delete thread: the thread comes back with its replies and its state (delete-undo, with the delete's line). */
export async function undoDeleteThread(templateId: string, threadId: string, undo: ServerUndo): Promise<void> {
  await write({ op: 'delete-undo', templateId, commentId: threadId, ...(undo.logName ? { logName: undo.logName } : {}) })
}

/* ------------------------------------------------------------------ suggestions: the tracked changes in the doc */

/** One waiting suggestion as the doc holds it: every mark one person made at one time in one paragraph. */
export interface DocSuggestion {
  /** `<doc block id>|<by>|<at>` */
  id: string
  /** the page's paragraph id (to light its words) */
  pageId: string
  /** the doc's block id (what Manage takes) */
  docId: string
  /** the author's user id (`data-by`); empty when the mark names none */
  by: string
  name: string
  /** epoch ms, as on the mark (`data-at`) */
  at: string
  viaClavia: boolean
  /** the words it puts in and takes out, as a person reads them */
  insert?: string
  delete?: string
}

/** A tracked change's opening tag, its words and its closing tag (liveDocMd.ts's own shape, nothing looser). */
const TC = /<(ins|del)((?:\s+data-(?:by|name|at|kind|in)="[^"<>]*")*)\s*>([\s\S]*?)<\/\1>/gi
const ATTR = /data-(by|name|at|kind|in)="([^"<>]*)"/gi
const unEsc = (s: string) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#92;/g, '\\')
    .replace(/&#96;/g, '`')
    .replace(/&amp;/g, '&')

/**
 * The waiting suggestions in the draft's doc, in the order of the wording. Marks of one person at one time in one
 * paragraph are one suggestion (a deletion and the words typed over it are one change, as Word shows it), because
 * Manage settles them together: it finds a suggestion by author, time and block. A mark inside another mark is read
 * as part of the outer one.
 */
export function suggestionsInDoc(blocks: { pageId: string; docId: string; md: string }[]): DocSuggestion[] {
  const out: DocSuggestion[] = []
  const byId = new Map<string, DocSuggestion>()
  for (const b of blocks) {
    for (const m of b.md.matchAll(TC)) {
      const attrs = new Map<string, string>()
      for (const a of m[2]!.matchAll(ATTR)) attrs.set(`data-${a[1]!.toLowerCase()}`, unEsc(a[2]!))
      const author = tcAuthor((n) => attrs.get(n))
      const words = wordsOf(m[3]!).text
      if (!words.trim()) continue
      const id = `${b.docId}|${author.by ?? ''}|${author.at ?? ''}`
      let s = byId.get(id)
      if (!s) {
        s = { id, pageId: b.pageId, docId: b.docId, by: author.by ?? '', name: author.name ?? '', at: author.at ?? '', viaClavia: author.kind === 'clavia' }
        byId.set(id, s)
        out.push(s)
      }
      const kind = m[1]!.toLowerCase() === 'ins' ? 'insert' : 'delete'
      s[kind] = s[kind] ? `${s[kind]} … ${words}` : words
    }
  }
  return out
}

/** What Manage accept and reject answer. */
export interface SettleAnswer {
  settled?: number
  fieldsAdded?: unknown[]
}

/**
 * legal-template-suggestion.accept / .reject on a server template: one suggestion (by, at, blockId), or with `all`
 * every waiting one of that author (legal-template-suggestion.accept.r.how-a-suggestion-is-accepted). The server
 * checks who may, keeps an accept whole or not at all, and answers conflict for one already settled
 * (r.a-suggestion-already-settled). Whatever the answer, the wording is read again, so the mark goes when it is
 * settled and stays when it is not.
 */
export async function settleSuggestion(templateId: string, s: Pick<DocSuggestion, 'by' | 'at' | 'docId'>, to: 'accept' | 'reject', all = false): Promise<SettleAnswer> {
  if (!s.by) throw new TemplateError('not-found', 'This change names no author, so it cannot be settled here.')
  try {
    return (await write<SettleAnswer>({ op: to, templateId, by: s.by, ...(all ? {} : { ...(s.at ? { at: s.at } : {}), blockId: s.docId }) }, LEGAL_TEMPLATE_MANAGE)) ?? {}
  } finally {
    void rereadWording(templateId).catch(() => undefined)
  }
}
