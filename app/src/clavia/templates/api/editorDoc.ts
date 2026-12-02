// Area C — the draft's wording on the server (LB-1550): an editable doc (`template.artifactId` from Read get), read
// and written through Legal Template | Doc, the way the request-document editor reads and writes its doc through
// Legal Document | Doc API (data/intakeActions.ts `useDocApi`, documentHost/web/read.ts `readWebDoc`).
//
// The page still draws the store row (pageRead.ts puts the Read answer there). This file keeps what the row cannot:
// which templates are the server's, and for each paragraph of the draft the doc block behind it — its id in the doc,
// its markdown and its hash as last read — so every write is guarded (`ifRev`, `ifHash`) and a paragraph someone
// else changed first is refused by the service, read again, and their words shown.
//
// What Doc answers is `{ok, body, status, error}`. A write it refuses because the template is archived or in Word
// mode answers status 423 with the server's own words; those words are what the page shows.
import { useEffect, useMemo } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { create } from 'zustand'
import { executeWorkflowNode } from '@unifyapps/app-builder-sdk/hooks/workflow'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { drawPlaceholder, type TemplateBlock } from '@/clavia/data/templates'
import { TemplateError, uid } from '@/clavia/templates/api/_shared'
import type { LegalTemplateDocInput } from '@/data/automationTypes'
import { LEGAL_TEMPLATE_DOC } from '@/data/callables'
import { BLANK_PARAGRAPH, idsWritten } from '@/data/liveDocMd'
import { isConflict, readOutline } from '@/data/liveDoc'
import { templateRequest, templateWritten, type TemplateSend } from '@/data/templateCall'
import { readWebDoc } from '@/documentHost/web/read'
import { wordsToMd } from '@/documentHost/web/replace'
import { afterClosers, wordsOf } from '@/clavia/templates/api/docWords'
import { trackedJoin, trackedMdForWords, trackedSplit, type Typist } from '@/clavia/templates/api/trackedDoc'

export { wordsOf } from '@/clavia/templates/api/docWords'

/* ------------------------------------------------------------------ which templates are the server's */

/** What the page knows of a template the server answered for (pageRead.ts remembers it on every Read get). */
export interface ServerTemplate {
  key?: string
  /** the draft's editable doc */
  artifactId?: string
  /** the person sees the draft (not only the published version) */
  seeDraft: boolean
}

/** The draft's wording on the page: being read, read, or not read with the reason. */
export type Wording = { kind: 'loading' } | { kind: 'ready' } | { kind: 'failed'; why: string }

interface Drafts {
  byId: Record<string, ServerTemplate>
  wording: Record<string, Wording>
  /** per template, moves on each time the doc's markdown behind the page changes (its tracked changes are drawn from it) */
  docRev: Record<string, number>
  /** per template, the names of fields a tracked placeholder suggested (key → name): not in `fields` until accepted */
  suggestedFields: Record<string, Record<string, string>>
}

export const useServerDrafts = create<Drafts>(() => ({
  byId: {},
  wording: {},
  docRev: {},
  suggestedFields: {},
}))

const docChanged = (id: string) => useServerDrafts.setState((s) => ({ docRev: { ...s.docRev, [id]: (s.docRev[id] ?? 0) + 1 } }))

/** How long after the last saved change the page's reads are asked again (LB-1590). */
export const REREAD_AFTER_SAVE_MS = 1_500
let rereadTimer: ReturnType<typeof setTimeout> | undefined
/**
 * LB-1590 (legal-template-version.open-publish-box.r.the-button-follows-the-state): a saved change makes the draft
 * differ from the version in use, so the page's Read get (Publish, Details' Version row, Activity) is read again,
 * once typing pauses, not on every keystroke.
 */
const rereadAfterSave = () => {
  clearTimeout(rereadTimer)
  rereadTimer = setTimeout(() => templateWritten(), REREAD_AFTER_SAVE_MS)
}

/** Remembers the name of a field a tracked placeholder suggested, so its placeholder shows the name (LB-1491). */
export const rememberSuggestedField = (id: string, key: string, name: string) =>
  useServerDrafts.setState((s) => ({ suggestedFields: { ...s.suggestedFields, [id]: { ...s.suggestedFields[id], [key]: name } } }))

/** Remembers a template the server answered for. Called by the page's Read get (pageRead.ts). */
export function rememberServerTemplate(id: string, info: ServerTemplate) {
  const was = useServerDrafts.getState().byId[id]
  if (was && was.key === info.key && was.artifactId === info.artifactId && was.seeDraft === info.seeDraft) return
  useServerDrafts.setState((s) => ({ byId: { ...s.byId, [id]: info } }))
}

/** The server's template, or undefined for one only the in-memory store holds (made by an area not wired yet). */
export const serverTemplateOf = (id: string): ServerTemplate | undefined => useServerDrafts.getState().byId[id]

/** For tests: forgets every server template and every doc read. */
export function forgetServerTemplates() {
  useServerDrafts.setState({ byId: {}, wording: {}, docRev: {}, suggestedFields: {} })
  clearTimeout(rereadTimer)
  docs.clear()
  chains.clear()
  holds.clear()
  epochs.clear()
  typing.clear()
  afterClash.clear()
}

const setWording = (id: string, w: Wording) => useServerDrafts.setState((s) => ({ wording: { ...s.wording, [id]: w } }))

/* ------------------------------------------------------------------ the Doc caller */

let docSend: TemplateSend | null = null

/** Binds the Doc caller (the editor does it; a test binds a fake send). `null` unbinds. */
export function bindTemplateDoc(send: TemplateSend | null) {
  docSend = send
}

/**
 * Binds the Doc caller to this app's provider, the way useTemplateCalls binds the Templates caller: the provider's
 * `meta` goes on every call (a direct executeWorkflowNode does not inherit it). It binds during render, so a child's
 * first read finds it bound, and unbinds when the page goes.
 */
export function useTemplateDocCalls() {
  const queryClient = useQueryClient()
  const send = useMemo<TemplateSend>(
    () =>
      (request, { signal, meta }) =>
        executeWorkflowNode(request, { meta: meta ?? queryClient.getDefaultOptions().mutations?.meta }, signal),
    [queryClient],
  )
  bindTemplateDoc(send)
  useEffect(() => {
    bindTemplateDoc(send)
    return () => {
      // the paragraphs save their last words as the page goes (their own cleanup, after this one): unbind only once
      // every write queued by then has gone
      setTimeout(() => void Promise.all([...chains.values()]).then(() => docSend === send && bindTemplateDoc(null)), 0)
    }
  }, [send])
}

/** The sentence when the Doc service answered nothing a person can read. */
export const DOC_NO_ANSWER = 'The template wording service did not answer.'

type DocAnswer = {
  ok?: boolean
  body?: Record<string, unknown>
  status?: number | string
  error?: string
}

/**
 * One call to Legal Template | Doc; resolves with the doc service's body, or throws a TemplateError with the
 * server's words. Only the doc paths the editor builds are sent: the automation calls the path it is given.
 */
export async function callDoc(input: LegalTemplateDocInput): Promise<Record<string, unknown>> {
  if (!/^\/api\/doc\/[A-Za-z0-9_-]+(\/(outline|ops))?$/.test(input.path)) throw new TemplateError('failed', 'That is not a template wording address.')
  if (!docSend) throw new TemplateError('failed', 'The template wording service is not connected.')
  const envelope = await docSend(
    templateRequest(LEGAL_TEMPLATE_DOC, {
      method: input.method,
      path: input.path,
      ...(input.body ? { body: input.body } : {}),
    }),
    {},
  )
  const r = ((envelope as { response?: DocAnswer } | null)?.response ?? {}) as DocAnswer
  if (r.ok === true) return r.body ?? {}
  const status = Number(r.status)
  const why = r.error || (r.status ? `The template wording service answered ${r.status}.` : DOC_NO_ANSWER)
  // 423: archived (read_only) or in Word mode (word_mode); the wiring guide's "What Doc does on top of the doc API"
  if (status === 423) throw new TemplateError(/word/i.test(why) ? 'word-mode' : 'read-only', why)
  if (status === 403 || status === 401) throw new TemplateError('not-allowed', why)
  if (status === 404) throw new TemplateError('not-found', why)
  throw new TemplateError('failed', why)
}

/* ------------------------------------------------------------------ the doc behind each paragraph */

/** One paragraph of the draft as the doc holds it. The page's block id stays put when the doc renames the block. */
interface DocBlock {
  docId: string
  md: string
  /** '' until the outline is read after a write: never sent as a guard */
  hash: string
  heading?: number
  /** drawn as it is and never written from the page: a table, a picture, a list, a quote, a block of several lines */
  fixed: boolean
}

interface DraftDoc {
  artifactId: string
  revision: number
  /** by the page's block id */
  blocks: Map<string, DocBlock>
}

const docs = new Map<string, DraftDoc>()
/** One write at a time per template, so each goes with the hashes the one before it left. */
const chains = new Map<string, Promise<unknown>>()
/** Per template, the page's paragraphs with a write waiting or going: how many. */
const holds = new Map<string, Map<string, number>>()
/** Per template, the page's paragraphs with words typed and not yet sent. */
const typing = new Map<string, Set<string>>()
/**
 * Per template, the paragraphs refused as a clash while words typed on the old words were still waiting on the page:
 * the next write of such a paragraph is those words, so it is refused as a clash too, never sent over the other
 * person's words. The editor clears it when it lets go of the waiting words (noteTyping off).
 */
const afterClash = new Map<string, Set<string>>()

/** Runs `job` after every write to this template that is still going. Never call it from inside a queued job. */
export function queued<T>(id: string, job: () => Promise<T>): Promise<T> {
  const run = (chains.get(id) ?? Promise.resolve()).then(job, job)
  chains.set(
    id,
    run.catch(() => undefined),
  )
  return run
}

const hold = (id: string, pageId: string, by: 1 | -1) => {
  const m = holds.get(id) ?? new Map<string, number>()
  const n = (m.get(pageId) ?? 0) + by
  if (n > 0) m.set(pageId, n)
  else m.delete(pageId)
  holds.set(id, m)
}
const holding = (id: string, pageId: string) => holds.get(id)?.get(pageId) ?? 0

/**
 * Per template, each paragraph's clash count. A write takes it when it is made; when a write of that paragraph is
 * refused as a clash, the count moves on, and every write of it already waiting is refused as a clash too, without
 * being sent: it was typed on the words someone else has since replaced, so sending it would write over theirs.
 */
const epochs = new Map<string, Map<string, number>>()
const epochOf = (id: string, pageId: string) => epochs.get(id)?.get(pageId) ?? 0
const bumpEpoch = (id: string, pageId: string) => {
  const m = epochs.get(id) ?? new Map<string, number>()
  m.set(pageId, (m.get(pageId) ?? 0) + 1)
  epochs.set(id, m)
}

/** Words as the person reads them: a placeholder as its field's name in the template's style, never its `{{key}}`. */
function readable(id: string | undefined, text: string): string {
  const t = id ? useTemplateStore.getState().templates.find((x) => x.id === id) : undefined
  return text.replace(/\{\{([a-z0-9_]+)\}\}/gi, (_, k: string) => drawPlaceholder(t?.placeholderStyle ?? 'square', t?.fields.find((f) => f.key === k)?.name ?? k))
}
/** What the person typed, said back in a refusal, so no words go silently. */
const withTyped = (words: string, typed: string | undefined, id?: string) => (typed?.trim() ? `${words} What you typed: “${readable(id, typed.trim())}”` : words)
/**
 * A refusal's reason: the server's words, or, for a call that never reached it (the browser's own "Failed to fetch"),
 * that the service did not answer (legal-template.update.r.a-save-and-its-suggestion-marks-land-together: say the
 * change was not saved, in words a person reads).
 */
const reasonOf = (e: unknown) => (e instanceof TemplateError && e.message ? e.message : DOC_NO_ANSWER)

/**
 * The words of a clash the page shows (LB-1557): what the refused save held and, when it is not the same, the newer
 * words still waiting on the page, which are let go too. Empty words are never quoted.
 */
export function clashSaid(refused: string | undefined, waiting: string | undefined, id?: string): string {
  const a = refused?.trim() ?? ''
  const b = waiting?.trim() ?? ''
  if (a && b && a !== b) return `${withTyped(CHANGED_FIRST, a, id)}, and then: “${readable(id, b)}”`
  return withTyped(CHANGED_FIRST, a || b, id)
}

/** The editor says a paragraph holds words typed and not yet sent (on), or that they went (off). */
export function noteTyping(id: string, pageId: string, on: boolean) {
  const set = typing.get(id) ?? new Set<string>()
  if (on) set.add(pageId)
  else {
    set.delete(pageId)
    // the editor let go of the words it held when the clash came (it showed them back): nothing stale is left to send
    afterClash.get(id)?.delete(pageId)
  }
  typing.set(id, set)
}

/** Words on the page the doc has not taken yet: a read of the doc keeps them, and the guard they were typed against. */
const unsaved = (id: string, pageId: string) => holding(id, pageId) > 0 || !!typing.get(id)?.has(pageId)

/** The words of a refused write: someone else's newer words win (the guide's "Read the paragraph again"). */
export const CHANGED_FIRST = 'Someone else changed this paragraph first. Their words are shown now.'
/** A part of the wording the page does not write (documentHost/web/replace.ts FIXED, in this page's words). */
export const FIXED_PART = 'This part of the wording has a list, a table, a quote or a picture. Change it in Word.'

/** A refusal because someone else changed the paragraph first, with what the person typed. */
export type Clash = TemplateError & { clash: true; typed?: string }
export const isClash = (e: unknown): e is Clash => (e as Clash | null)?.clash === true

const docOf = (id: string): DraftDoc => {
  const d = docs.get(id)
  if (!d) throw new TemplateError('failed', 'The wording has not been read yet. Try again in a moment.')
  return d
}

/**
 * A block the page draws as it is: what blockText cannot tie to its markdown (a table, a picture, a nested list), and
 * a list, a quote or a block of several lines, whose line breaks the plain-text editor cannot keep.
 */
const isFixed = (md: string, fixed: boolean) => fixed || md.trim().includes('\n') || /^\s*([-*+]|\d+[.)])\s|^\s*>/.test(md)

/** The page's paragraph is drawn as it is, never typed into (see isFixed). */
export const fixedBlock = (id: string, pageId: string | undefined) => !!pageId && !!docs.get(id)?.blocks.get(pageId)?.fixed

/**
 * Reads the draft's wording from its doc and puts it on the page: a heading becomes {h}, anything else {p}, each
 * with the page's block id (the doc's own, or the one the page gave it before the doc renamed it). A paragraph
 * with words the doc has not taken yet keeps them, and the guard they were typed against, so their write is
 * refused if someone else changed it meanwhile — never written over their words. `force` takes the doc's words
 * for those paragraphs anyway (a refused write); `stale` shows the page as loading until the read lands.
 */
export async function readWording(id: string, opts: { stale?: boolean; force?: Set<string>; quiet?: boolean } = {}): Promise<void> {
  const server = serverTemplateOf(id)
  if (!server?.artifactId) return
  const artifactId = server.artifactId
  const before = docs.get(id)
  const same = before?.artifactId === artifactId
  const pageIdOf = new Map<string, string>()
  if (same) for (const [pageId, b] of before.blocks) pageIdOf.set(b.docId, pageId)
  if (opts.stale || !same) setWording(id, { kind: 'loading' })
  try {
    // readWebDoc only reads (two GETs); Doc takes GET and POST alone
    const read = await readWebDoc((input) => callDoc(input as LegalTemplateDocInput), artifactId)
    if (!read) throw new TemplateError('failed', 'The wording kept changing while it was read. Try again.')
    const now = useTemplateStore.getState().templates.find((x) => x.id === id)?.blocks ?? []
    const blocks = new Map<string, DocBlock>()
    const page: TemplateBlock[] = read.blocks.map((b) => {
      const pageId = pageIdOf.get(b.id) ?? b.id
      const heading = b.type === 'heading' ? (b.level ?? 1) : undefined
      const kept = same && unsaved(id, pageId) && !opts.force?.has(pageId) ? before.blocks.get(pageId) : undefined
      const mine = kept ? now.find((x) => x.id === pageId) : undefined
      if (kept && mine) {
        blocks.set(pageId, kept)
        return mine
      }
      const words = wordsOf(b.md)
      blocks.set(pageId, { docId: b.id, md: b.md, hash: b.hash, heading, fixed: isFixed(b.md, words.fixed) })
      return heading ? { id: pageId, h: words.text } : { id: pageId, p: words.text }
    })
    // a paragraph Enter made whose write is still going is not in the doc yet: it stays where it is on the page
    now.forEach((x, i) => {
      if (!x.id || blocks.has(x.id) || !unsaved(id, x.id) || page.some((y) => y.id === x.id)) return
      const after = now.slice(0, i).reverse().find((y) => page.some((z) => z.id === y.id))
      page.splice(after ? page.findIndex((z) => z.id === after.id) + 1 : page.length, 0, x)
    })
    docs.set(id, { artifactId, revision: read.revision, blocks })
    useTemplateStore.getState().update(id, { blocks: page })
    docChanged(id)
    setWording(id, { kind: 'ready' })
  } catch (e) {
    // a background read again (LB-1597) that fails keeps the wording on show: the next one tries again
    if (!opts.quiet || useServerDrafts.getState().wording[id]?.kind !== 'ready') setWording(id, { kind: 'failed', why: reasonOf(e) })
    throw e
  }
}

/**
 * Reads the wording again, the page showing it as loading meanwhile: on opening the page, on Try again, and after
 * something else changed the draft on the server (Publish's restore-a-version names a new `artifactId`). It waits for
 * the writes already going.
 */
/**
 * LB-1597 (legal-template.update.r.two-people-in-one-paragraph: the other person "sees it at once"): the wording read
 * again in place, with no loading state, after a change made in another tab or by someone else. A paragraph still
 * being typed or saved here keeps the words on the page (readWording keeps what is unsaved).
 */
export function refreshWording(id: string): Promise<void> {
  if (!serverTemplateOf(id)?.artifactId) return Promise.resolve()
  return queued(id, () => readWording(id, { quiet: true }))
}

export function rereadWording(id: string, artifactId?: string): Promise<void> {
  const server = serverTemplateOf(id)
  if (artifactId && server && server.artifactId !== artifactId) rememberServerTemplate(id, { ...server, artifactId })
  if (serverTemplateOf(id)?.artifactId) setWording(id, { kind: 'loading' })
  return queued(id, () => readWording(id, { stale: true }))
}

/** Plain words as the markdown that reads back as these words: a mark is escaped, and so is a line start that would make a heading or a list. */
export function textToMd(text: string): string {
  const md = wordsToMd(text).trim()
  if (!md) return BLANK_PARAGRAPH
  return md.replace(/^(#|>|[-+]\s|\d+[.)]\s)/, '\\$1')
}

/** A new paragraph's markdown (nothing of the doc's to keep). An empty one is a blank line, never an empty heading. */
function newMd(text: string, heading: number | undefined): string {
  if (!text.trim()) return BLANK_PARAGRAPH
  return heading ? `${'#'.repeat(heading)} ${wordsToMd(text).trim()}` : textToMd(text)
}

const EMPTY_MARK = /\*\*\*\*|____|~~~~|<(u|mark)><\/\1>|<span[^>]*><\/span>|<(ins|del)\b[^>]*><\/\2>|\[\]\([^)]*\)/gi

/**
 * Marks the edit itself left with nothing inside them (documentHost/web/replace.ts `tidy`), and only those: an empty
 * mark is taken out only where it touches [from, to), the span the edit wrote, so a blank line of underscores or
 * asterisks elsewhere in the paragraph stays.
 */
function tidyAround(md: string, from: number, to: number): string {
  let out = md
  for (let changed = true; changed; ) {
    changed = false
    for (const m of out.matchAll(EMPTY_MARK)) {
      const s0 = m.index ?? 0
      const e0 = s0 + m[0].length
      // a run of only * _ ~ must lie inside the span (it may be a blank line that was there before the edit); a tag
      // or a link may just touch it
      const inside = /^[*_~]+$/.test(m[0]) ? s0 < to && e0 > from : s0 <= to && e0 >= from
      if (inside) {
        out = out.slice(0, s0) + out.slice(e0)
        to = Math.max(from, to - m[0].length)
        changed = true
        break
      }
    }
  }
  return out
}

const squashed = (t: string) => t.replace(/\s+/g, ' ').trim()

/** The paragraph's own look kept, when it has one (`<p style="…">…</p>`). */
const lookOf = (md: string) => /^<p style="[^"<>]*">/i.exec(md)?.[0]

/** The doc block's markup again only if it is plain words: then rewriting it whole loses nothing. */
const isPlain = (doc: Pick<DocBlock, 'md' | 'heading'>, was: string) => doc.md === newMd(was, doc.heading)

/**
 * The block's new markdown for the words now on the page, or null when they read the same. Only the characters that
 * changed are rewritten, each where it sits in the markdown, the way a suggestion is written into a request's doc
 * (documentHost/web/replace.ts `rewrite`): marks, links, tracked changes and the paragraph's own look around them stay
 * as the doc has them. When the result would not read back as the typed words, nothing is written.
 */
export function mdForWords(doc: Pick<DocBlock, 'md' | 'heading'>, text: string): string | null {
  const { text: was, chars } = wordsOf(doc.md)
  if (squashed(was) === squashed(text)) return null
  if (!text.trim()) return BLANK_PARAGRAPH
  if (!was.trim() || isPlain(doc, was)) {
    const look = lookOf(doc.md)
    const md = newMd(text, doc.heading)
    return look && !doc.heading ? `${look}${md}</p>` : md
  }
  // the changed run: what is the same at the start and at the end stays
  let p = 0
  while (p < was.length && p < text.length && was[p] === text[p]) p++
  let q = 0
  while (q < was.length - p && q < text.length - p && was[was.length - 1 - q] === text[text.length - 1 - q]) q++
  const gone = chars.slice(p, was.length - q)
  let add = wordsToMd(text.slice(p, text.length - q))
  let at = gone.length ? gone[gone.length - 1]!.e : p > 0 ? chars[p - 1]!.e : (chars[0]?.s ?? 0)
  const inside = at
  // typed after a marked word, not into it: past the markup that closes it (up to the next word's own place)
  if (!gone.length && p > 0) at = afterClosers(doc.md, at, chars[p]?.s ?? doc.md.length - (lookOf(doc.md) ? 4 : 0))
  if (at === (chars[0]?.s ?? 0) && p === 0) add = add.replace(/^(#|>|[-+]\s|\d+[.)]\s)/, '\\$1')
  let md = doc.md.slice(0, at) + add + doc.md.slice(at)
  for (const c of [...gone].reverse()) md = md.slice(0, c.s) + md.slice(c.e)
  // the span the edit wrote, in the new markdown: from the first character taken to the end of what was put in
  if (gone.length) {
    const removed = gone.reduce((n, c) => n + (c.e - c.s), 0)
    md = tidyAround(md, gone[0]!.s, at - removed + add.length)
  }
  if (squashed(wordsOf(md).text) === squashed(text)) return md
  // a mark that cannot close against a letter (`___bold___y` is no emphasis): the words go inside it instead
  const into = doc.md.slice(0, inside) + add + doc.md.slice(inside)
  if (at !== inside && squashed(wordsOf(into).text) === squashed(text)) return into
  throw new TemplateError('failed', 'This paragraph’s formatting could not be kept for that change, so it was not saved. Change it in Word.')
}

type Op =
  | { op: 'replace'; target: { kind: 'blocks'; ids: string[] }; with: { kind: 'markdown'; content: string }; ifRev: number; ifHash: string }
  | { op: 'delete'; target: { kind: 'blocks'; ids: string[] }; ifRev: number; ifHash: string }
  | { op: 'insert'; at: 'end'; with: { kind: 'markdown'; content: string }; ifRev: number }

/** One op of a write: the page's block it is for, and the blocks it leaves, in order (none for a delete). */
interface Planned {
  pageId?: string
  op: Op
  /** each block the op writes, with the page's id it goes on (none: the page reads the doc again) */
  out: { pageId?: string; md: string; heading?: number }[]
}

/** Fresh hashes for the blocks just written, and the revision; when the outline cannot be read, the whole wording. */
async function refreshGuards(id: string): Promise<void> {
  const d = docOf(id)
  try {
    const outline = readOutline(await callDoc({ method: 'GET', path: `/api/doc/${d.artifactId}/outline` }))
    if (!outline) throw new TemplateError('failed', DOC_NO_ANSWER)
    const hashes = new Map(outline.blocks.map((b) => [b.id, b.hash]))
    d.revision = outline.revision
    for (const [pageId, b] of d.blocks) if (!b.hash) d.blocks.set(pageId, { ...b, hash: hashes.get(b.docId) ?? '' })
  } catch {
    await readWording(id).catch(() => undefined)
  }
}

/**
 * Sends ops in one call. An op refused because someone changed or removed its paragraph first: the wording is read
 * again, their words shown, and the refusal names what the person typed so nothing is lost silently. Any other
 * refusal says its reason. Written blocks take the ids the doc gave them and their guards are read again; every
 * other block keeps the guard read with its words, so a stale edit of it is refused, never written over.
 */
async function send(id: string, planned: Planned[], typed?: string, logSuggestion = false): Promise<void> {
  const d = docOf(id)
  if (!planned.length) return
  // a tracked change: the server writes "suggested a change" on Activity and leaves Last updated alone (LB-1491)
  const answer = await callDoc({ method: 'POST', path: `/api/doc/${d.artifactId}/ops`, body: { readRevision: d.revision, ops: planned.map((p) => p.op), ...(logSuggestion ? { logSuggestion: true } : {}) } })
  const results = Array.isArray(answer.results) ? (answer.results as Record<string, unknown>[]) : []
  const bad = planned.flatMap((p, i) => (results[i]?.ok === true ? [] : [{ p, reason: typeof results[i]?.refused === 'string' ? (results[i]!.refused as string) : 'no_answer' }]))
  if (bad.length) {
    if (bad.some((b) => isConflict(b.reason) || /not.?found|missing|gone/i.test(b.reason))) {
      const clashed = bad.flatMap((b) => (b.p.pageId ? [b.p.pageId] : []))
      for (const pageId of clashed) {
        bumpEpoch(id, pageId)
        if (typing.get(id)?.has(pageId)) afterClash.set(id, (afterClash.get(id) ?? new Set<string>()).add(pageId))
      }
      await readWording(id, { force: new Set(clashed) }).catch(() => undefined)
      throw Object.assign(new TemplateError('failed', withTyped(CHANGED_FIRST, typed, id)), { clash: true as const, typed })
    }
    throw new TemplateError('failed', `The wording was not saved: the service refused it (${bad[0]!.reason}).`)
  }
  let reshaped = false
  planned.forEach((p, i) => {
    if (p.op.op === 'delete') return void (p.pageId && d.blocks.delete(p.pageId))
    const ids = idsWritten(results[i], 'target' in p.op ? p.op.target.ids[0] : undefined)
    const was = p.pageId ? d.blocks.get(p.pageId) : undefined
    const fit = ids.length === p.out.length || (ids.length === 0 && p.out.length === 1 && !!was)
    if (!fit || p.out.some((o) => !o.pageId)) return void (reshaped = true)
    p.out.forEach((o, k) => d.blocks.set(o.pageId!, { docId: ids[k] ?? was!.docId, md: o.md, hash: '', heading: o.heading, fixed: false }))
  })
  docChanged(id)
  rereadAfterSave()
  if (reshaped) await readWording(id, { force: new Set(planned.flatMap((p) => (p.pageId ? [p.pageId] : []))) }).catch(() => undefined)
  else await refreshGuards(id)
}

/** The page's paragraph and the doc block behind it, with a guard to send: read again first when it has none yet. */
async function guarded(id: string, pageId: string): Promise<DocBlock> {
  let doc = docOf(id).blocks.get(pageId)
  if (doc && !doc.hash) {
    await refreshGuards(id)
    doc = docOf(id).blocks.get(pageId)
  }
  if (!doc) throw new TemplateError('not-found', 'That paragraph is not there any more.')
  if (doc.fixed) throw new TemplateError('failed', FIXED_PART)
  if (!doc.hash) throw new TemplateError('failed', 'The wording could not be read again. Try again in a moment.')
  return doc
}

const storeBlock = (id: string, index: number) => {
  const b = useTemplateStore.getState().templates.find((x) => x.id === id)?.blocks[index]
  if (!b?.id) throw new TemplateError('not-found', 'That paragraph is not there any more.')
  return b as TemplateBlock & { id: string }
}

const textNow = (id: string, pageId: string) => {
  const b = useTemplateStore.getState().templates.find((x) => x.id === id)?.blocks.find((y) => y.id === pageId)
  return b ? ('h' in b ? b.h : b.p) : undefined
}

const setBlockText = (id: string, pageId: string, text: string) =>
  useTemplateStore.getState().edit(id, (x) => {
    const b = x.blocks.find((y) => y.id === pageId)
    if (!b) return
    if ('h' in b) b.h = text
    else b.p = text
  })

/** The page's id of paragraph `index` now (a write found by it later still lands on that paragraph). */
export const pageIdAt = (id: string, index: number) => storeBlock(id, index).id

/**
 * One paragraph's words written into the doc, guarded by its hash. The page shows them at once (a write still going
 * never paints its older words over newer typing); when the doc refuses them for any reason but someone else's
 * newer words, the doc's words come back unless a later write for that paragraph is waiting. With `track` (Track
 * changes on, LB-1491) the change goes in as that person's tracked change (trackedDoc.ts), sent with logSuggestion.
 */
export function writeBlockById(id: string, pageId: string, text: string, track?: Typist): Promise<void> {
  const before = textNow(id, pageId)
  if (before === undefined) return Promise.reject(new TemplateError('not-found', withTyped('That paragraph is not there any more, so this was not saved.', text, id)))
  if (afterClash.get(id)?.delete(pageId)) return Promise.reject(Object.assign(new TemplateError('failed', withTyped(CHANGED_FIRST, text, id)), { clash: true as const, typed: text }))
  setBlockText(id, pageId, text)
  hold(id, pageId, 1)
  const epoch = epochOf(id, pageId)
  return queued(id, async () => {
    try {
      // a write of this paragraph waiting behind one refused as a clash was typed on the old words: never sent
      if (epochOf(id, pageId) !== epoch) throw Object.assign(new TemplateError('failed', withTyped(CHANGED_FIRST, text, id)), { clash: true as const, typed: text })
      const doc = await guarded(id, pageId)
      const md = track ? trackedMdForWords(doc, text, track, String(Date.now())) : mdForWords(doc, text)
      if (md == null) return
      const d = docOf(id)
      await send(id, [{ pageId, op: { op: 'replace', target: { kind: 'blocks', ids: [doc.docId] }, with: { kind: 'markdown', content: md }, ifRev: d.revision, ifHash: doc.hash }, out: [{ pageId, md, heading: doc.heading }] }], text, !!track)
    } catch (e) {
      if (isClash(e)) throw e
      const doc = docs.get(id)?.blocks.get(pageId)
      if (holding(id, pageId) === 1) setBlockText(id, pageId, doc ? wordsOf(doc.md).text : before)
      // every other refusal says its reason and what was typed
      throw new TemplateError(e instanceof TemplateError ? e.code : 'failed', withTyped(reasonOf(e), text, id))
    } finally {
      hold(id, pageId, -1)
    }
  })
}

export const writeBlock = (id: string, index: number, text: string) => {
  try {
    return writeBlockById(id, pageIdAt(id, index), text)
  } catch (e) {
    return Promise.reject(e)
  }
}

/**
 * Enter: a new paragraph after this one, on the page at once (so the next typing goes into it) under an id of the
 * page's own, which the doc's id is mapped to once it answers. The doc has no "insert after", so the paragraph is
 * written again as itself and the new one after it, in one guarded replace (the request-document editor saves a
 * paragraph Enter split the same way). Refused, the new paragraph goes again.
 */
export function writeBlockAfter(id: string, index: number, block: TemplateBlock): Promise<void> {
  let pageId: string
  try {
    pageId = pageIdAt(id, index)
  } catch (e) {
    return Promise.reject(e)
  }
  const isH = 'h' in block
  const text = isH ? block.h : block.p
  const tempId = uid('b')
  useTemplateStore.getState().edit(id, (x) => {
    const at = x.blocks.findIndex((y) => y.id === pageId)
    x.blocks.splice(at + 1, 0, isH ? { id: tempId, h: text } : { id: tempId, p: text })
  })
  hold(id, tempId, 1)
  return queued(id, async () => {
    try {
      const doc = await guarded(id, pageId)
      const added = newMd(text, isH ? 1 : undefined)
      const d = docOf(id)
      await send(id, [
        {
          pageId,
          op: { op: 'replace', target: { kind: 'blocks', ids: [doc.docId] }, with: { kind: 'markdown', content: `${doc.md}\n\n${added}` }, ifRev: d.revision, ifHash: doc.hash },
          out: [
            { pageId, md: doc.md, heading: doc.heading },
            { pageId: tempId, md: added, heading: isH ? 1 : undefined },
          ],
        },
      ])
    } catch (e) {
      const typedThere = textNow(id, tempId)
      useTemplateStore.getState().edit(id, (x) => void (x.blocks = x.blocks.filter((y) => y.id !== tempId)))
      throw new TemplateError(e instanceof TemplateError ? e.code : 'failed', withTyped(`The new paragraph was not added. ${reasonOf(e)}`, typedThere, id))
    } finally {
      hold(id, tempId, -1)
    }
  })
}

/** A tracked Enter or join whose paragraph's words changed before it went (LB-1491). */
export const CHANGED_BEFORE_ENTER = 'The paragraph changed before that went, so nothing was split or joined. Try again.'

/**
 * Enter with Track changes on (LB-1491): the paragraph split at shown offset `offset`, as the person's tracked change
 * (trackedDoc.ts trackedSplit): the words after the caret struck in it and a new paragraph after it wholly inserted
 * with them; at the end, an empty inserted paragraph. The page shows both at once (the new one under an id of the
 * page's own); refused, the paragraph shows the doc's words again and the new one goes.
 */
export function writeTrackedSplit(id: string, pageId: string, offset: number, me: Typist): Promise<void> {
  const before = textNow(id, pageId)
  if (before === undefined) return Promise.reject(new TemplateError('not-found', 'That paragraph is not there any more.'))
  const tempId = uid('b')
  useTemplateStore.getState().edit(id, (x) => {
    const at = x.blocks.findIndex((y) => y.id === pageId)
    const b = x.blocks[at]
    if (!b) return
    if ('h' in b) b.h = before.slice(0, offset)
    else b.p = before.slice(0, offset)
    x.blocks.splice(at + 1, 0, { id: tempId, p: before.slice(offset).trim() })
  })
  hold(id, pageId, 1)
  hold(id, tempId, 1)
  return queued(id, async () => {
    try {
      const doc = await guarded(id, pageId)
      // the caret's place was counted in the words on the page: when the doc's words are not those any more (a write
      // before it refused, someone else's change), no new paragraph is made at a wrong place
      if (squashed(wordsOf(doc.md).text) !== squashed(before)) throw new TemplateError('failed', CHANGED_BEFORE_ENTER)
      const { first, second } = trackedSplit(doc, offset, me, String(Date.now()))
      const d = docOf(id)
      await send(
        id,
        [
          {
            pageId,
            op: { op: 'replace', target: { kind: 'blocks', ids: [doc.docId] }, with: { kind: 'markdown', content: `${first}\n\n${second}` }, ifRev: d.revision, ifHash: doc.hash },
            out: [
              { pageId, md: first, heading: doc.heading },
              { pageId: tempId, md: second },
            ],
          },
        ],
        undefined,
        true,
      )
    } catch (e) {
      const typedThere = textNow(id, tempId)
      useTemplateStore.getState().edit(id, (x) => void (x.blocks = x.blocks.filter((y) => y.id !== tempId)))
      // the paragraph shows the doc's words again (a clash read them again already)
      const doc = docs.get(id)?.blocks.get(pageId)
      if (!isClash(e) && holding(id, pageId) === 1) setBlockText(id, pageId, doc ? wordsOf(doc.md).text : before)
      if (isClash(e)) throw e
      const why = e instanceof Error && e.message ? e.message : DOC_NO_ANSWER
      throw new TemplateError(e instanceof TemplateError ? e.code : 'failed', withTyped(`The new paragraph was not added. ${why}`, typedThere))
    } finally {
      hold(id, pageId, -1)
      hold(id, tempId, -1)
    }
  })
}

/**
 * Backspace at the start of paragraph `pageId` with Track changes on (LB-1491): joined to the paragraph above
 * (`intoId`) as the person's tracked change (trackedDoc.ts trackedJoin): its words inserted at the end of the one
 * above and the paragraph wholly struck, or taken back when it is wholly the person's own insertion. The page shows
 * the joined words at once; refused, the doc's words come back.
 */
export function writeTrackedJoin(id: string, intoId: string, pageId: string, me: Typist): Promise<void> {
  const a = textNow(id, intoId)
  const b = textNow(id, pageId)
  if (a === undefined || b === undefined) return Promise.reject(new TemplateError('not-found', 'That paragraph is not there any more.'))
  setBlockText(id, intoId, a + b)
  setBlockText(id, pageId, '')
  hold(id, intoId, 1)
  hold(id, pageId, 1)
  return queued(id, async () => {
    try {
      const into = await guarded(id, intoId)
      const doc = await guarded(id, pageId)
      if (squashed(wordsOf(into.md).text) !== squashed(a) || squashed(wordsOf(doc.md).text) !== squashed(b)) throw new TemplateError('failed', CHANGED_BEFORE_ENTER)
      const { first, second } = trackedJoin(into, doc, me, String(Date.now()))
      const d = docOf(id)
      const planned: Planned[] = []
      if (first != null)
        planned.push({
          pageId: intoId,
          op: { op: 'replace', target: { kind: 'blocks', ids: [into.docId] }, with: { kind: 'markdown', content: first }, ifRev: d.revision, ifHash: into.hash },
          out: [{ pageId: intoId, md: first, heading: into.heading }],
        })
      planned.push(
        second == null
          ? { pageId, op: { op: 'delete', target: { kind: 'blocks', ids: [doc.docId] }, ifRev: d.revision, ifHash: doc.hash }, out: [] }
          : { pageId, op: { op: 'replace', target: { kind: 'blocks', ids: [doc.docId] }, with: { kind: 'markdown', content: second }, ifRev: d.revision, ifHash: doc.hash }, out: [{ pageId, md: second, heading: doc.heading }] },
      )
      await send(id, planned, undefined, true)
      // the paragraph taken back goes from the page too
      if (second == null) useTemplateStore.getState().edit(id, (x) => void (x.blocks = x.blocks.filter((y) => y.id !== pageId)))
    } catch (e) {
      if (!isClash(e))
        for (const [pid, was] of [
          [intoId, a],
          [pageId, b],
        ] as const) {
          const doc = docs.get(id)?.blocks.get(pid)
          if (holding(id, pid) === 1) setBlockText(id, pid, doc ? wordsOf(doc.md).text : was)
        }
      if (isClash(e)) throw e
      throw new TemplateError(e instanceof TemplateError ? e.code : 'failed', `The paragraphs were not joined. ${e instanceof Error && e.message ? e.message : DOC_NO_ANSWER}`)
    } finally {
      hold(id, intoId, -1)
      hold(id, pageId, -1)
    }
  })
}

/** The whole draft's wording written: each paragraph that reads differently rewritten, the ones gone deleted, new ones added at the end. */
export function writeAllBlocks(id: string, next: TemplateBlock[]): Promise<void> {
  return queued(id, async () => {
    const d = docOf(id)
    const now = useTemplateStore.getState().templates.find((x) => x.id === id)?.blocks ?? []
    const planned: Planned[] = []
    const text = (b: TemplateBlock) => ('h' in b ? b.h : b.p)
    for (const [i, b] of now.entries()) {
      const doc = b.id ? d.blocks.get(b.id) : undefined
      if (!doc || doc.fixed || !doc.hash) continue
      const want = next[i]
      if (!want) {
        planned.push({ pageId: b.id, op: { op: 'delete', target: { kind: 'blocks', ids: [doc.docId] }, ifRev: d.revision, ifHash: doc.hash }, out: [] })
        continue
      }
      const md = mdForWords(doc, text(want))
      if (md != null)
        planned.push({ pageId: b.id, op: { op: 'replace', target: { kind: 'blocks', ids: [doc.docId] }, with: { kind: 'markdown', content: md }, ifRev: d.revision, ifHash: doc.hash }, out: [{ pageId: b.id, md, heading: doc.heading }] })
    }
    const extra = next.slice(now.length)
    if (extra.length) {
      const mds = extra.map((b) => newMd(text(b), 'h' in b ? 1 : undefined))
      planned.push({ op: { op: 'insert', at: 'end', with: { kind: 'markdown', content: mds.join('\n\n') }, ifRev: d.revision }, out: mds.map((md) => ({ md })) })
    }
    if (!planned.length) return
    try {
      await send(id, planned)
    } finally {
      await readWording(id).catch(() => undefined)
    }
  })
}

/* ------------------------------------------------------------------ what the review area reads (LB-1548) */

/** The draft's paragraphs as the doc was last read or written: the page's id, the doc's id and the markdown. */
export function docBlocksOf(id: string): { pageId: string; docId: string; md: string }[] {
  const d = docs.get(id)
  return d ? [...d.blocks].map(([pageId, b]) => ({ pageId, docId: b.docId, md: b.md })) : []
}

/** A paragraph's markdown as the doc was last read or written (its tracked changes are drawn from it); undefined before. */
export const docMdOf = (id: string, pageId: string | undefined) => (pageId ? docs.get(id)?.blocks.get(pageId)?.md : undefined)

/** The doc's own id for a paragraph of the page (a comment's blockId); the page's id when the doc has not been read. */
export const docIdOf = (id: string, pageId: string) => docs.get(id)?.blocks.get(pageId)?.docId ?? pageId

/** The page's id for a block of the doc (a thread's blockId as the server keeps it); the doc's id when no paragraph has it. */
export function pageIdOfDoc(id: string, docId: string): string {
  for (const [pageId, b] of docs.get(id)?.blocks ?? []) if (b.docId === docId) return pageId
  return docId
}

/**
 * Where a placeholder is, as Change placeholder-delete names it: the doc's own block id, and its place among that
 * field's placeholders in the block's markdown. `occurrence` counts the ones the page shows (struck words are not
 * shown), so it is matched to the markdown's own count here.
 */
export function docPlaceOf(id: string, pageId: string, key: string, occurrence: number): { blockId: string; nth: number } {
  const doc = docOf(id).blocks.get(pageId)
  if (!doc) throw new TemplateError('not-found', 'That paragraph is not there any more.')
  const pattern = key
    .split('')
    .map((c) => (c === '_' ? '\\\\?_' : c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
    .join('')
  const all = [...doc.md.matchAll(new RegExp(`\\\\?\\{\\\\?\\{${pattern}\\\\?\\}\\\\?\\}`, 'g'))].map((m) => m.index ?? 0)
  const shown = new Set(wordsOf(doc.md).chars.map((c) => c.s))
  const visible = all.map((at, nth) => ({ at, nth })).filter(({ at }) => shown.has(at) || shown.has(at + 1))
  return { blockId: doc.docId, nth: visible[occurrence]?.nth ?? occurrence }
}
