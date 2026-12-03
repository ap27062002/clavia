// Area F, LB-1556 — the cards a template flow's server posts into Clavia's chat, read back from the conversation and
// turned into the props of the cards the app already draws (BlanksCard, GroupingCard). Pure, so every mapping is
// asserted in serverCards.test.ts. The contract is CONTRACT.md beside this file.
//
// `Legal Template | Card` (uacode 6b0c847b91f33f70ab72970d) posts one chat message per card:
//   previewDetails.canvas = { type: 'legal_template', props: { fileName: <title>, pageInputs } }
//   pageInputs.kind       = 'template' | 'placeholders' | 'grouping'
// Nothing here calls anything: what a card's buttons do is TemplateServerThread's.
import { newTemplateName } from '@/clavia/data/templates'
import type { BlankRow, BlanksGroup, GroupingCard, LeftOutRow } from '@/clavia/templates/api/chat'

/** A row of a placeholders card, as Change `propose-placeholders` proposes it (Find Values' rows). */
export interface ServerBlankRow {
  name?: string
  key?: string
  /** made up, never a value from the file (legal-template-field.r.an-example-is-never-a-deal-value) */
  example?: string
  /** the file's own text the row stands for, as the wording holds it */
  find?: string[]
  /** ticked: a value that changes per deal (group A) */
  on?: boolean
  group?: string
  /** already a blank in the file (a bracketed name) */
  marked?: boolean
  count?: number
  /** the group's other files' values */
  also?: string[]
  [more: string]: unknown
}

/** A template the files make, on the grouping card (Group Files' `groups`). */
export interface ServerGroup {
  name?: string
  /** the stored type value (mutual_nda, msa, …, other) */
  type?: string
  typeLabel?: string
  files?: string[]
  note?: string
  /** every contract of it is on the other side's paper (uacode #67611) */
  otherSidesPaper?: boolean
  [more: string]: unknown
}

/** A file left out, on the grouping card (Group Files' `leftOut`). */
export interface ServerLeftOut {
  file?: string
  /** the agreement of a file holding several */
  part?: string
  reason?: string
  bringBack?: 'none' | 'use-it' | 'use-it-anyway' | 'choose-contract' | string
}

/** One card the server posted, with where it sits in the conversation. */
export type ServerCard =
  | { kind: 'template'; at: number; id: string; title: string; templateKey: string; templateId: string; artifactId: string; version: number }
  | { kind: 'placeholders'; at: number; id: string; title: string; templateKey: string; artifactId: string; rows: ServerBlankRow[]; target: Record<string, unknown>; applied?: Applied }
  | { kind: 'grouping'; at: number; id: string; title: string; message: string; mode: string; groups: ServerGroup[]; leftOut: ServerLeftOut[] }

/** One row as Apply left it, as the server keeps it on the card (`pageInputs.applied.rows`, uacode #68529). */
export interface AppliedRow {
  name: string
  /** the words as they read in the document */
  value: string
  on: boolean
}

/**
 * What Apply did with a placeholders card, as the server writes it onto the card's own message once Change
 * `apply-placeholders` answers (`pageInputs.applied = {on, kept, rows, at}`, sent with `cardMessageId`): read back after a
 * reload, from History or in Edit with Chat, it folds the card again with the rows the person left
 * (conv.template-drafting.r.after-apply-the-card-folds).
 */
export interface Applied {
  on: number
  kept: number
  rows: AppliedRow[]
  at?: string
}

/** The canvas type the card automation posts; any other canvas is not a template card. */
export const TEMPLATE_CANVAS = 'legal_template'

type Raw = Record<string, unknown>
const obj = (v: unknown): Raw => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Raw) : {})
const str = (v: unknown) => (typeof v === 'string' ? v : typeof v === 'number' ? String(v) : '')
const list = <T>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : [])

/** A message of the conversation as the read gives it back: the fields this file reads. */
export interface ReadMessage {
  messageId?: string
  messageType?: string
  createdTime?: number
  previewDetails?: unknown
  /** the message's words (normalizeMessage) */
  text?: string
}

/** The copilot's own name for a person's message. */
export const isPersonMessage = (m: ReadMessage) => m.messageType === 'Fan'

/** Every template card in the conversation, oldest first. */
export function serverCardsOf(messages: readonly ReadMessage[]): ServerCard[] {
  const out: ServerCard[] = []
  messages.forEach((m, i) => {
    const canvas = obj(obj(m.previewDetails).canvas)
    if (canvas.type !== TEMPLATE_CANVAS) return
    const props = obj(canvas.props)
    const pi = obj(props.pageInputs)
    const at = typeof m.createdTime === 'number' ? m.createdTime : 0
    const id = str(m.messageId) || `card-${i}`
    const title = str(props.fileName)
    const kind = str(pi.kind) || 'template'
    if (kind === 'placeholders') {
      const applied = appliedOf(pi.applied)
      out.push({ kind, at, id, title, templateKey: str(pi.templateKey), artifactId: str(pi.artifactId), rows: list<ServerBlankRow>(pi.rows), target: obj(pi.target), ...(applied ? { applied } : {}) })
    }
    else if (kind === 'grouping')
      out.push({ kind, at, id, title, message: str(pi.message), mode: str(pi.mode), groups: list<ServerGroup>(pi.groups), leftOut: list<ServerLeftOut>(pi.leftOut) })
    else if (kind === 'template')
      out.push({ kind, at, id, title, templateKey: str(pi.templateKey), templateId: str(pi.templateId), artifactId: str(pi.artifactId), version: Number(pi.version) || 0 })
  })
  return out.sort((a, b) => a.at - b.at)
}

const count = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.floor(v) : typeof v === 'string' && /^\d+$/.test(v) ? Number(v) : undefined)

/**
 * The card's `applied`, read defensively: a row is its name, the words it stands for (`value`, else the first of
 * `find`) and its tick; counts the server left out are counted from the rows. Anything that is not an object, or names
 * neither counts nor rows, is no `applied` at all.
 */
export function appliedOf(v: unknown): Applied | undefined {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return undefined
  const a = v as Raw
  const rows: AppliedRow[] = list<unknown>(a.rows).flatMap((x) => {
    const r = obj(x)
    const name = str(r.name)
    const value = str(r.value) || list<unknown>(r.find).map(str).find(Boolean) || name
    if (!name && !value) return []
    return [{ name: name || value, value, on: r.on !== false }]
  })
  const on = count(a.on) ?? (rows.length ? rows.filter((r) => r.on).length : undefined)
  const kept = count(a.kept) ?? (rows.length ? rows.filter((r) => !r.on).length : undefined)
  if (on === undefined && kept === undefined) return undefined
  return { on: on ?? 0, kept: kept ?? 0, rows, ...(str(a.at) ? { at: str(a.at) } : {}) }
}

/** What the chat waits on, and the template it made last. */
export interface Waiting {
  /** the placeholders cards no Apply has used yet, one group each */
  blanks: Extract<ServerCard, { kind: 'placeholders' }>[]
  /** the grouping card, while the person has not answered it */
  grouping?: Extract<ServerCard, { kind: 'grouping' }>
  /** the newest template a card names: it opens beside the chat */
  made?: Extract<ServerCard, { kind: 'template' }>
}

/**
 * What waits for the person. A placeholders card waits until a template card names its wording (Apply makes the
 * template on that very doc: Change's apply answers and posts `artifactId` = the card's). A grouping card waits until
 * the person says anything after it (Build these, Use it, or words: conv.template-drafting.r.build-these-or-yes-confirms),
 * and only the newest one. `applied` holds the docs this screen applied before the conversation was read again.
 */
export function waitingOf(messages: readonly ReadMessage[], applied: ReadonlySet<string> = new Set()): Waiting {
  const cards = serverCardsOf(messages)
  const made = cards.filter((c): c is Extract<ServerCard, { kind: 'template' }> => c.kind === 'template')
  const used = new Set([...made.map((c) => c.artifactId).filter(Boolean), ...applied])
  const blanks = cards.filter((c): c is Extract<ServerCard, { kind: 'placeholders' }> => c.kind === 'placeholders' && !!c.artifactId && !c.applied && !used.has(c.artifactId))
  const groupings = cards.filter((c): c is Extract<ServerCard, { kind: 'grouping' }> => c.kind === 'grouping')
  const lastGrouping = groupings[groupings.length - 1]
  const answered = !!lastGrouping && messages.some((m) => isPersonMessage(m) && (m.createdTime ?? 0) > lastGrouping.at)
  return { blanks, grouping: lastGrouping && !answered ? lastGrouping : undefined, made: made[made.length - 1] }
}

/* ------------------------------------------------------------------ when to read the conversation again */

/** How long to wait before reading again while Clavia still answers, and how many times at most (about 3 minutes). */
export const ANSWERING_MS = 3000
export const ANSWERING_TRIES = 60
/** The reads after an answer that brought no new card: the card is posted by a tool and can land after the reply's words. */
export const SETTLE_MS = [1500, 4000] as const

/**
 * Whether to read the conversation again, and in how long; undefined to stop (LB-1556). Read while the conversation
 * says Clavia is answering, or its newest message is still the person's; a read that answers no messages is read again
 * the same way; once answered, read again a couple of times while the read shows no card newer than those there were
 * when the turn ended (the card can land after the reply's words).
 */
export function readAgainIn(
  got: { messages: readonly ReadMessage[]; generating?: boolean },
  cardsBefore: number,
  tries: { answering: number; settle: number },
): { ms: number; answering: boolean } | undefined {
  const newest = [...got.messages].sort((a, b) => (a.createdTime ?? 0) - (b.createdTime ?? 0)).pop()
  // no messages yet is a conversation still being written (a read can answer none while the first turn runs)
  if (got.generating || !newest || isPersonMessage(newest)) return tries.answering < ANSWERING_TRIES ? { ms: ANSWERING_MS, answering: true } : undefined
  if (serverCardsOf(got.messages).length > cardsBefore) return undefined
  const ms = SETTLE_MS[tries.settle]
  return ms === undefined ? undefined : { ms, answering: false }
}

/* ------------------------------------------------------------------ the blanks card */

/** A row's id on the card: its place, so an Apply can find the server's row again. */
const rowId = (i: number) => `r${i}`

/** A row's `find` as the document reads: the server sends the doc's markdown, so `\\[Effective Date\\]` reads `[Effective Date]`. Shown only; Apply sends `find` back as given. */
const asRead = (md: string) => md.replace(/\\([\\`*_{}[\]()#+\-.!|>~])/g, '$1')

/**
 * A placeholders card as the blanks card draws it: the value as it reads in the document (the file's own text, the
 * row's `find`; a blank already marked in the file reads as its name), the placeholder's name, ticked when it changes
 * per deal, N× and +N for the other files (screen.template-blanks-card, conv.template-drafting.r.a-blanks-card-row).
 */
export function blanksGroupOf(card: Extract<ServerCard, { kind: 'placeholders' }>): BlanksGroup {
  const rows: BlankRow[] = card.rows.map((r, i) => {
    const name = str(r.name)
    const found = list<unknown>(r.find).map(str).filter(Boolean).map(asRead)
    const also = list<unknown>(r.also).map(str).filter(Boolean).map(asRead)
    return {
      id: rowId(i),
      value: found[0] ?? name,
      name,
      ticked: r.on !== false,
      ...(typeof r.count === 'number' && r.count > 1 ? { count: r.count } : {}),
      ...(also.length ? { more: also } : {}),
      ...(r.marked ? { marked: true } : {}),
    }
  })
  // a new template heads its card with the name Apply makes (LB-2139); a new version, Other or an unknown type keep the
  // card's own title, as before
  const t = card.target
  return { id: card.artifactId, template: (t.mode !== 'version' && newTemplateName(t.type)) || card.title || 'New template', rows }
}

type PlaceholdersCard = Extract<ServerCard, { kind: 'placeholders' }>

/**
 * The name Apply makes a new template with (LB-2139, conv.template-drafting.r.how-the-name-is-set): its type's short
 * name and "Template". A new version keeps its template's name, and Other or a type the app does not know keeps the
 * name the server proposed (the description, the file or the kind read). The server adds the number a taken name gets.
 */
function madeNameOf(card: PlaceholdersCard): string {
  const t = card.target
  const named = t.mode === 'version' ? undefined : newTemplateName(t.type)
  return named ?? str(t.draftName)
}

/** The card's `target` as Apply sends it back: as the server gave it, with the new template's name (madeNameOf). */
export function applyTargetOf(card: PlaceholdersCard): Record<string, unknown> {
  const name = madeNameOf(card)
  return name ? { ...card.target, draftName: name } : card.target
}

/**
 * The rows Apply sends back for one card (Change `apply-placeholders` rows [{name, example, find[], on}]): each of the
 * server's rows as it proposed them, with the person's name and tick; a row added on the card finds the words typed.
 */
export function applyRowsOf(card: Extract<ServerCard, { kind: 'placeholders' }>, edited: BlanksGroup): ServerBlankRow[] {
  return edited.rows.map((r) => {
    const i = /^r(\d+)$/.exec(r.id)?.[1]
    const was = i != null ? card.rows[Number(i)] : undefined
    if (was) return { ...was, name: r.name.trim() || str(was.name), on: r.ticked }
    return { name: r.name.trim(), example: '', find: [r.value], on: r.ticked }
  })
}

/* ------------------------------------------------------------------ after Apply: the message and the fold */

/**
 * The person's answer Apply posts (conv.template-drafting.r.after-apply-the-card-folds,
 * screen.template-blanks-card.apply): "Placeholders: N applied, M kept as written", the kept part only when M > 0.
 */
export function appliedMessage(on: number, kept: number): string {
  return `Placeholders: ${on} applied` + (kept > 0 ? `, ${kept} kept as written` : '')
}

/** The counts in a person's Apply message, if the words are one. */
export function appliedCountsOf(text: string | undefined): { on: number; kept: number } | undefined {
  const m = /^\s*Placeholders:\s*(\d+)\s+applied(?:,\s*(\d+)\s+kept as written)?\s*\.?\s*$/i.exec(text ?? '')
  return m ? { on: Number(m[1]), kept: Number(m[2] ?? 0) } : undefined
}

/** The folded card's one line (screen.template-blanks-card.reopen): "Applied N placeholders · M kept as written". */
export function appliedLine(on: number, kept: number): { applied: string; kept?: string } {
  return { applied: `Applied ${on} placeholder${on === 1 ? '' : 's'}`, ...(kept > 0 ? { kept: ` · ${kept} kept as written` } : {}) }
}

/** The words a person may type for Apply while the card waits (conv.template-drafting.r.typed-apply-words-apply). */
export const isApplyWords = (text: string) => /^\s*(apply|go ahead|build it|make it|looks good|yes|ok(ay)?)\b/i.test(text)

/** One Apply's cards folded into one line, drawn in the newest card's message. */
export interface Fold {
  /** the message the line sits in: the newest card of the set */
  id: string
  on: number
  kept: number
  /** the rows it opens again, one group per card */
  groups: BlanksGroup[]
}

/**
 * The folded cards of the conversation (conv.template-drafting.r.after-apply-the-card-folds). The
 * placeholders cards of one reply are applied together, so they fold into one line, in the newest one's message. A set
 * folds once every card of it is applied: the server wrote `applied` on it, a template card names its doc, or this
 * screen applied it (`local`, the rows the person left, by doc). The counts are the server's `applied`, else the rows
 * this screen applied, else the person's message that answers the set ("Placeholders: N applied…", the chat keeps it).
 * The rows it opens are the server's `applied` rows, else the ones this screen applied, else the rows proposed. A set
 * with no counts from any of these shows no line.
 */
export function foldsOf(messages: readonly ReadMessage[], local: ReadonlyMap<string, BlanksGroup> = new Map()): Fold[] {
  const cards = serverCardsOf(messages)
  const made = new Set(cards.flatMap((c) => (c.kind === 'template' && c.artifactId ? [c.artifactId] : [])))
  const asks = messages.filter(isPersonMessage).sort((a, b) => (a.createdTime ?? 0) - (b.createdTime ?? 0))
  // the cards between two of the person's messages are one reply's: one Apply
  const sets = new Map<number, PlaceholdersCard[]>()
  for (const c of cards) {
    if (c.kind !== 'placeholders' || !c.artifactId) continue
    const turn = Math.max(0, ...asks.map((m) => m.createdTime ?? 0).filter((t) => t <= c.at))
    sets.set(turn, [...(sets.get(turn) ?? []), c])
  }
  const out: Fold[] = []
  for (const set of sets.values()) {
    if (!set.every((c) => c.applied || made.has(c.artifactId) || local.has(c.artifactId))) continue
    const last = set[set.length - 1]!
    const groups = set.map((c) => foldGroupOf(c, local.get(c.artifactId)))
    let counts: { on: number; kept: number } | undefined
    if (set.every((c) => c.applied)) counts = set.reduce((n, c) => ({ on: n.on + c.applied!.on, kept: n.kept + c.applied!.kept }), { on: 0, kept: 0 })
    else if (set.every((c) => local.has(c.artifactId) || c.applied)) counts = countsOf(groups)
    else counts = appliedCountsOf(asks.find((m) => (m.createdTime ?? 0) > last.at)?.text)
    if (counts) out.push({ id: last.id, ...counts, groups })
  }
  return out
}

/** The rows a folded card opens: what the server kept, else what this screen applied, else the rows proposed. */
function foldGroupOf(card: PlaceholdersCard, local: BlanksGroup | undefined): BlanksGroup {
  if (card.applied?.rows.length) {
    const g = blanksGroupOf(card)
    return { ...g, rows: card.applied.rows.map((r, i) => ({ id: `a${i}`, value: r.value, name: r.name, ticked: r.on })) }
  }
  return local ?? blanksGroupOf(card)
}

/** The counts of rows applied: the ticked ones, and the unticked ones kept as written. */
export function countsOf(groups: readonly BlanksGroup[]): { on: number; kept: number } {
  const rows = groups.flatMap((g) => g.rows)
  return { on: rows.filter((r) => r.ticked).length, kept: rows.filter((r) => !r.ticked).length }
}

/**
 * The message row a card is drawn in: the last of Clavia's messages with words in the card's reply (the messages
 * between the person's message the reply answers and their next one), so the card sits under Clavia's words, as the
 * prototype draws it; the card's own message when the reply has no words. The tool posts the card as a message of its
 * own, which the copilot shows before the reply's words, and the words' message can be older than the card: the reply's
 * message is made when the reply starts (QA, 4 Dec).
 */
export function anchorOf(messages: readonly ReadMessage[], cardId: string): string {
  const sorted = [...messages].sort((a, b) => (a.createdTime ?? 0) - (b.createdTime ?? 0))
  const i = sorted.findIndex((m) => m.messageId === cardId)
  if (i < 0) return cardId
  let from = i
  while (from > 0 && !isPersonMessage(sorted[from - 1]!)) from--
  let to = i + 1
  while (to < sorted.length && !isPersonMessage(sorted[to]!)) to++
  const worded = sorted.slice(from, to).filter((m) => m.messageId && (m.text ?? '').trim() && !obj(obj(m.previewDetails).canvas).type)
  return worded[worded.length - 1]?.messageId ?? cardId
}

/* ------------------------------------------------------------------ the grouping card */

const BRING_BACK: Readonly<Record<string, LeftOutRow['bringBack']>> = {
  'use-it': 'Use it',
  'use-it-anyway': 'Use it anyway',
  'choose-contract': 'Choose contract',
}

/** The grouping card's props: the templates the files make and the files left out, with the way back the book gives. */
export function groupingCardOf(card: Extract<ServerCard, { kind: 'grouping' }>): GroupingCard {
  return {
    type: 'grouping',
    title: card.message || card.title || 'Build these',
    // each template under its type and "Template" (LB-2139); an Other one under the name the server gave
    groups: card.groups.map((g, i) => ({ id: `g${i}`, name: newTemplateName(g.type) || str(g.name) || str(g.typeLabel) || 'Template', files: list<unknown>(g.files).map(str).filter(Boolean), ...(str(g.note) ? { note: str(g.note) } : {}) })),
    leftOut: card.leftOut.map((x) => {
      const back = BRING_BACK[str(x.bringBack)]
      return { file: str(x.part) ? `${str(x.file)} · ${str(x.part)}` : str(x.file), reason: str(x.reason), ...(back ? { bringBack: back } : {}) }
    }),
  }
}

/** The person's answer a grouping card's button sends into the chat (screen.template-grouping-card). */
export function groupingAnswer(action: { build: true } | { bringBack: LeftOutRow['bringBack']; file: string }): string {
  if ('build' in action) return 'Build these'
  return `${action.bringBack ?? 'Use it'}: ${action.file}`
}

/* ------------------------------------------------------------------ the template cards in the thread */

export type MadeCard = Extract<ServerCard, { kind: 'template' }>

/**
 * The template cards of the conversation, oldest first: one per template a reply made, each drawn in the thread. Apply
 * posts a card for the template it made, and Clavia's reply to the person's answer shows the same one again
 * (`show_made_template`, uacode #68529): the same template, doc and version. Only the later of such cards is kept, so
 * the template shows once, in Clavia's reply; until that reply lands, the one Apply posted shows.
 */
export function madeCardsOf(messages: readonly ReadMessage[]): MadeCard[] {
  const made = serverCardsOf(messages).filter((c): c is MadeCard => c.kind === 'template' && !!c.templateKey)
  const same = (a: MadeCard, b: MadeCard) => a.templateKey === b.templateKey && a.artifactId === b.artifactId && a.version === b.version
  return made.filter((c, i) => !made.slice(i + 1).some((later) => same(c, later)))
}

/** The second line of a template card (conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside). */
export const MADE_CARD_SUB = 'Template · Draft'

/**
 * The template a reply of this visit made that opens beside the chat now, if any (LB-1994, LB-2019). Cards already in
 * the conversation when it was first read (`history`) never open: a chat reopened by Edit with Chat keeps its own
 * template beside it while its old cards are read back. The new cards are grouped by the person's message they answer;
 * of the newest group, the FIRST card opens (the first beside, the others a click away on their cards), unless one of
 * its templates already opened in this visit (`opened`: Apply opened it, or an earlier read did).
 */
export function toOpenBeside(messages: readonly ReadMessage[], history: ReadonlySet<string>, opened: ReadonlySet<string>): string | undefined {
  const fresh = madeCardsOf(messages).filter((c) => !history.has(c.id))
  if (!fresh.length) return undefined
  const asks = messages.filter(isPersonMessage).map((m) => m.createdTime ?? 0)
  const turnOf = (c: MadeCard) => Math.max(0, ...asks.filter((t) => t <= c.at))
  const newest = Math.max(...fresh.map(turnOf))
  const group = fresh.filter((c) => turnOf(c) === newest)
  if (group.some((c) => opened.has(c.templateKey))) return undefined
  return group[0]!.templateKey
}

/** One template a template chat is about, for its header (LB-1993): its key, and its name when a card gives it. */
export interface ChatTemplate {
  key: string
  name?: string
}

/**
 * The templates a template chat's header names (LB-1993, canvas.open-template.r.the-template-chats-header-brings-it-back):
 * the one an Edit with Chat chat edits first, then each one a reply made, once each, oldest first. None while the chat
 * has no template yet.
 */
export function chatTemplatesOf(editKey: string | undefined, made: readonly MadeCard[]): ChatTemplate[] {
  // an Edit with Chat chat names only the template it edits, even when the same chat made siblings
  // (canvas.open-template.k.edit-chat-with-siblings): Clavia's changes there go to that one, so the header never puts
  // a sibling beside the chat (canvas.open-template.k.beside-and-target-differ)
  if (editKey) return [{ key: editKey }]
  const out: ChatTemplate[] = []
  for (const c of made) {
    const there = out.find((t) => t.key === c.templateKey)
    if (!there) out.push({ key: c.templateKey, ...(c.title ? { name: c.title } : {}) })
    else if (!there.name && c.title) there.name = c.title
  }
  return out
}

/* ------------------------------------------------------------------ the header reads the whole chat */

/**
 * At most this many pages before the latest one are read for the header (LB-1993,
 * canvas.open-template.k.header-reads-50-messages): 20 pages of 50 is 1,000 messages more, 1,050 in all, far past any
 * template chat seen, and a bound so a very long chat, or a server that ignores `until`, cannot loop forever. A chat
 * longer than that lists only the templates of its latest 1,050 messages.
 */
export const OLDER_PAGES = 20

/**
 * The messages before `latest`, oldest first, read a page at a time (the page before the oldest message read, as
 * useConversationHistory's loadOlder does) until a page is not full, a read answers nothing or fails, a page is no
 * older than the one before it, or `max` pages were read. Holds nothing: the caller keeps what it returns in memory.
 * `readBefore(until)` is the conversation read; this file still calls nothing itself.
 */
export async function readOlderPages(
  readBefore: (until: number) => Promise<readonly ReadMessage[] | undefined>,
  latest: readonly ReadMessage[],
  page: number,
  max: number = OLDER_PAGES,
): Promise<ReadMessage[] & { failed?: boolean }> {
  const out: ReadMessage[] & { failed?: boolean } = []
  const oldestOf = (ms: readonly ReadMessage[]) => Math.min(...ms.map((m) => m.createdTime ?? Infinity))
  let got = latest
  let oldest = oldestOf(latest)
  for (let n = 0; n < max && got.length >= page && Number.isFinite(oldest); n++) {
    let older: readonly ReadMessage[] | undefined
    try {
      older = await readBefore(oldest - 1)
    } catch {
      // the pages read before the failure are kept; the caller may read again (canvas.open-template.k.header-reads-50-messages)
      out.failed = true
      break
    }
    if (!older?.length) break
    const next = oldestOf(older)
    if (!(next < oldest)) break
    out.unshift(...older)
    got = older
    oldest = next
  }
  return out
}

/** Two reads of one conversation as one, each message once (the later read's copy), oldest first. */
export function mergeMessages(had: readonly ReadMessage[], got: readonly ReadMessage[]): ReadMessage[] {
  const by = new Map<string, ReadMessage>()
  const keyOf = (m: ReadMessage, i: number, from: string) => m.messageId ?? `${from}${i}:${m.createdTime ?? ''}`
  had.forEach((m, i) => by.set(keyOf(m, i, 'a'), m))
  got.forEach((m, i) => by.set(keyOf(m, i, 'b'), m))
  return [...by.values()].sort((a, b) => (a.createdTime ?? 0) - (b.createdTime ?? 0))
}
