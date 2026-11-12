// Keeping an open request document in step with everyone else (LB-507 part 2):
// other people's saves and Word's merged text reach the page within seconds, a paragraph Word
// and the page both changed is shown on that paragraph to settle, and each paragraph says who
// else is in it. Book: legal-document.edit-in-place.r.others-saved-words-reach-the-page,
// .r.a-paragraph-word-changed-too-is-settled-on-it, .r.names-on-paragraphs.
//
// What the platform answers, measured on orbit UAT on 2026-11-06 (two tabs on one document):
//
//   GET  /api/doc/<id>?sinceRev=<rev> → { revision, changed: [blocks], removed: [...], full? }
//        each changed entry is the block itself, `{ id, type, text, hash, tabId, by }`, where `text`
//        is the block's markdown (tracked marks and all), so no `/read` is needed for it. Bare ids
//        are read too, in case the service answers them (backend/docs/automations/
//        legal-document-word-merge.md says `changed: [ids]`, which is not what the service sends).
//        `removed` is read as ids or as blocks.
//        `full: true` when the service cannot say which blocks moved: the page is read again.
//   POST /api/doc/<id>/read { mode: 'blocks', ids } → { revision, blocks: [{ id, content, hash }] }
//        `content` is the block's markdown, as `GET /api/doc/<id>` gives it.
//   GET  /api/doc/<id>/outline → the blocks in order, for where a new one goes.
//
// Everything here is pure, so what the page does with an answer is tested without a page.
import type { CallableBinding } from './callable'

/** How often an open document asks what changed, while its tab is in view. */
export const SYNC_EVERY_MS = 5000
/** The longest wait between tries after failures (the wait doubles from SYNC_EVERY_MS). */
export const SYNC_BACKOFF_MAX_MS = 60_000

/** The wait before the next try, after `failures` failures in a row. */
export const nextSyncDelay = (failures: number) =>
  Math.min(SYNC_BACKOFF_MAX_MS, SYNC_EVERY_MS * 2 ** Math.max(0, Math.min(failures, 8)))

// ── while a Word session is live (LB-535, legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open) ──
//
// Word for the web writes to SharePoint about once a minute, and the scheduled Editor Sync runs
// about every 2 minutes on orbit. So while somebody has the document in Word, the open page asks
// for the sync itself (`Legal Document | Sync Now`, source `page`, every change merged), then
// reads what changed as it always does. With the Clavia pane open in Word, the add-in sends
// Word's file within a second or two of the typing, and this read brings it onto the page.

/** How often the open page asks for a sync while a Word session is live on its document. */
export const WORD_LIVE_SYNC_EVERY_MS = 2000

/** The wait before the next round: 2 s while Word is live, else the usual 5 s. */
export const syncEvery = (wordLive: boolean) => (wordLive ? WORD_LIVE_SYNC_EVERY_MS : SYNC_EVERY_MS)
/**
 * The page's typing this recent means the reader is typing: the paragraph their caret is in keeps
 * their words. A caret that only rests in a paragraph no longer holds Word's or anyone's saved
 * words back (LB-535).
 */
export const CARET_TYPING_MS = 2000

/**
 * What one Sync Now answer means for the page: `done` (it ran), `busy` (another sync of the
 * document was running: not a failure, the next round asks again) or `failed` (backs off).
 */
export function syncNowOutcome(result: { ok?: unknown; busy?: unknown } | null | undefined): 'done' | 'busy' | 'failed' {
  if (result?.busy === true) return 'busy'
  return result?.ok === true ? 'done' : 'failed'
}

const asRecord = (v: unknown): Record<string, unknown> =>
  v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {}
/** An entry's id, whether the entry is a bare id or a block. */
const idOf = (x: unknown): string => (typeof x === 'string' ? x : typeof asRecord(x).id === 'string' ? (asRecord(x).id as string) : '')
const ids = (v: unknown): string[] => (Array.isArray(v) ? [...new Set(v.map(idOf).filter(Boolean))] : [])

export interface SinceAnswer {
  revision: number
  /** every changed block's id */
  changed: string[]
  /** the changed blocks the answer carried whole (markdown and hash): no `/read` for these */
  blocks: ReadBlock[]
  removed: string[]
  /** the service cannot list the blocks: read the whole document again */
  full: boolean
}

/** The `?sinceRev=` answer, or null when it is not one. */
export function readSince(body: unknown): SinceAnswer | null {
  const b = asRecord(body)
  if (typeof b.revision !== 'number') return null
  const blocks = Array.isArray(b.changed) ? b.changed.flatMap((x) => (typeof x === 'string' ? [] : asBlock(x))) : []
  return { revision: b.revision, changed: ids(b.changed), blocks, removed: ids(b.removed), full: b.full === true }
}

/**
 * One block with its markdown and hash, or nothing when it lacks either. The answer's `text` is
 * the outline's words, not the block's markdown: a heading's `#` and the clause number Word draws
 * are not in it, so a block that carries only `text` is read again through `/read` (LB-541: an
 * applied clause came back as a plain paragraph with no number).
 */
function asBlock(raw: unknown): ReadBlock[] {
  const x = asRecord(raw)
  if (typeof x.id !== 'string' || !x.id || typeof x.hash !== 'string' || !x.hash) return []
  return typeof x.content === 'string' ? [{ id: x.id, content: x.content, hash: x.hash }] : []
}

export interface ReadBlock {
  id: string
  /** the block's markdown */
  content: string
  hash: string
}

/**
 * The `/read {mode: 'blocks'}` answer's blocks (a block with no id left out), or null when it is
 * not one: an id asked for and not in a real answer is a block that is gone.
 */
export function readBlocks(body: unknown): ReadBlock[] | null {
  const b = asRecord(body)
  if (!Array.isArray(b.blocks)) return null
  return b.blocks.flatMap((raw) => {
    const x = asRecord(raw)
    if (typeof x.id !== 'string' || !x.id) return []
    const content = typeof x.content === 'string' ? x.content : typeof x.text === 'string' ? x.text : ''
    return [{ id: x.id, content, hash: typeof x.hash === 'string' ? x.hash : '' }]
  })
}

/**
 * The revision the page may say it has read up to: the answer's, only when it took every change
 * in it. A block left waiting (the caret in it, typed into, held in a clash, not placed) keeps the
 * revision where it was, so the next answer names it again and nothing is skipped for good.
 */
export const revisionAfter = (from: number, answered: number, plan: Pick<RemotePlan, 'pending'>, missed: number) =>
  plan.pending.length || missed ? from : Math.max(from, answered)

/** The page as the sync sees it. */
export interface SyncPage {
  /** each page element that names a block, in order, with what it says now */
  els: { id: string; md: string }[]
  /** each block as last read or written: its hash and what it said */
  base: Map<string, { hash: string; md: string }>
  /** the paragraph the caret is in while the reader is typing: never written under them */
  caretId?: string
  /** paragraphs in a clash the reader has not settled */
  held: ReadonlySet<string>
  /** paragraphs the reader asked to take as they are now (Use Word's), caret or not */
  force?: ReadonlySet<string>
}

export interface RemotePlan {
  /** blocks on the page whose words change in place */
  replace: ReadBlock[]
  /** new blocks, each after the block named (null: first on the page) */
  insert: (ReadBlock & { after: string | null })[]
  /** blocks to take off the page */
  remove: string[]
  /** blocks left for a later round: typed into here, the caret is in them, or held */
  pending: string[]
}

/**
 * What to do with what other people changed. A block is written on the page only when the page
 * still says what it said when last read (`base`), the caret is not in it, and no clash holds it:
 * anything else waits (`pending`), so a person's own typing is never written over, and their save
 * of that paragraph meets the service's guard and becomes the clash they settle.
 *
 * `order` is the document's blocks in order (the outline), needed only to place a new block.
 */
export function planRemote(page: SyncPage, read: ReadBlock[], removed: string[], order: string[] = []): RemotePlan {
  const plan: RemotePlan = { replace: [], insert: [], remove: [], pending: [] }
  const onPage = new Map(page.els.map((e) => [e.id, e.md]))
  // whether the page still says what was last read there, so it may be written over
  const untouched = (id: string) => {
    const b = page.base.get(id)
    return !!b && onPage.has(id) && onPage.get(id) === b.md
  }
  const busy = (id: string) => page.held.has(id) || (id === page.caretId && !page.force?.has(id))
  const placed = new Set(page.els.map((e) => e.id))
  for (const blk of read) {
    const b = page.base.get(blk.id)
    if (!b) {
      // new to this page: a block someone else added
      if (onPage.has(blk.id)) continue
      const at = order.indexOf(blk.id)
      let after: string | null = null
      for (let i = at - 1; i >= 0; i--) {
        if (placed.has(order[i])) {
          after = order[i]
          break
        }
      }
      // with no order to place it by, it waits: a block put in the wrong place is worse than late
      if (at < 0) {
        plan.pending.push(blk.id)
        continue
      }
      plan.insert.push({ ...blk, after })
      placed.add(blk.id)
      continue
    }
    // already what the page holds (this page's own save, read back)
    if (b.hash && b.hash === blk.hash) continue
    if (busy(blk.id) || !untouched(blk.id)) {
      plan.pending.push(blk.id)
      continue
    }
    plan.replace.push(blk)
  }
  for (const id of removed) {
    if (!page.base.has(id) && !onPage.has(id)) continue
    if (busy(id) || !untouched(id)) {
      plan.pending.push(id)
      continue
    }
    plan.remove.push(id)
  }
  return plan
}

// ── paragraphs Word and the page both changed (legal_document.editorFile.clashes) ──

export interface WordClash {
  blockId: string
  /** Word's words for the paragraph; empty when Word took it out */
  word: string
  /** who changed it in Word, as the merge stored it */
  by: string
  /** epoch ms */
  at?: number
}

/** The stored clashes, one per paragraph (the newest), any malformed entry left out. */
export function readClashes(raw: unknown): WordClash[] {
  if (!Array.isArray(raw)) return []
  const byBlock = new Map<string, WordClash>()
  for (const x of raw.map(asRecord)) {
    if (typeof x.blockId !== 'string' || !x.blockId) continue
    const c: WordClash = {
      blockId: x.blockId,
      word: typeof x.word === 'string' ? x.word : '',
      by: typeof x.by === 'string' ? x.by.trim() : '',
      at: typeof x.at === 'number' ? x.at : undefined,
    }
    const had = byBlock.get(c.blockId)
    if (!had || (c.at ?? 0) >= (had.at ?? 0)) byBlock.set(c.blockId, c)
  }
  return [...byBlock.values()]
}

/**
 * The line on a paragraph Word changed too (Naman Kumar, LB-507: "Changed in Word by <by>").
 * `by` may be a platform user id: then the app's own name for that person, else no name.
 */
export function clashLine(c: Pick<WordClash, 'by'>, nameOf: (userId: string) => string | null): string {
  const by = /^\d{1,20}$/.test(c.by) ? nameOf(c.by) : c.by
  return by ? `Changed in Word by ${by}` : 'Changed in Word'
}

// ── who else is in which paragraph (Legal Document | Presence) ──

export interface Presence {
  userId: string
  blockId: string
}

/** Presence's `others`, any entry with no person left out. */
export function readOthers(raw: unknown): Presence[] {
  if (!Array.isArray(raw)) return []
  return raw.map(asRecord).flatMap((x) => {
    const userId = typeof x.userId === 'string' ? x.userId : typeof x.userId === 'number' ? String(x.userId) : ''
    return userId ? [{ userId, blockId: typeof x.blockId === 'string' ? x.blockId : '' }] : []
  })
}

/**
 * The names to show on each paragraph: one per person, in the order they came, never the reader
 * (their own other tab is not someone else), never a person the app has no name for, and nothing
 * for someone in the document with no paragraph.
 */
export function namesByBlock(others: Presence[], me: string | undefined, nameOf: (userId: string) => string | null): Map<string, string[]> {
  const out = new Map<string, string[]>()
  for (const o of others) {
    if (!o.blockId || (me && o.userId === me)) continue
    const name = nameOf(o.userId)
    if (!name) continue
    const list = out.get(o.blockId) ?? []
    if (!list.includes(name)) list.push(name)
    out.set(o.blockId, list)
  }
  return out
}

/** What one Presence call sends, besides `__internals__`. */
export function presenceParameters(input: {
  documentId: string
  tab: string
  op: 'here' | 'leave'
  blockId: string
  /** the paragraph sent last time */
  last?: string
}): Record<string, string> {
  const p: Record<string, string> = { documentId: input.documentId, tab: input.tab, op: input.op, blockId: input.blockId }
  // only when the cursor moved: the old paragraph is dropped at once rather than in 15 seconds
  if (input.last !== undefined && input.last !== input.blockId) p.prevBlockId = input.last
  return p
}

/** This browser tab's own id for Presence: letters, digits and `-` only, the same on every call. */
export const PRESENCE_TAB =
  typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `t-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`

// ── the two automations' data sources ──
//
// `Legal Document | Word Clash` (6aed7e12a3092015b2a682ee) and `Legal Document | Presence`
// (6aed86143cbd706b6910fa8f) have no data source on the app's global page yet. Once each is made
// with Code Builder's `create_code_app_data_sources` (and a published version carries it), its
// generated block goes into ./callables.ts and is named here. Until then: no presence calls, and
// the clash's two buttons say it is not connected.
export const WORD_CLASH_BINDING: CallableBinding | null = null
export const PRESENCE_BINDING: CallableBinding | null = null

export interface WordClashResult {
  ok?: boolean
  error?: string
  revision?: number
  clashes?: unknown
}

export interface PresenceResult {
  ok?: boolean
  error?: string
  others?: unknown
}
