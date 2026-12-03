// Area F — the chat flows that make or change a Draft: Describe, Upload, Extract, Edit with Chat, Rework.
// Book: legal-template/start-describing.md (+ describe-*), start-uploading.md (+ upload-*), start-extracting.md
// (+ extract-*), start-editing-with-chat.md (+ edit-with-chat-*), start-reworking-with-chat.md (+ rework-*),
// take-a-new-version-from-a-file.md; conv.template-drafting; kinds-template-card.md.
//
// CANNED (decided by the person, 29 Nov): no agent runs. Each function returns what the real flow would land —
// the working steps, the reply, the card it asks with (question card, grouping card, blanks card) — and writes the
// Draft it makes or changes into the store, so the whole flow can be clicked through. The function names are the
// book's action names, and every call is one turn of the chat, so the real agent replaces this file one for one.
// What the agent "knows" (sections, question sets, how a file is read) is sample content in chatLibrary.ts.
//
// A run's state (which card waits, what was answered) lives here, keyed by the chat id: on the server in the real
// thing (conv.template-drafting.r.leaving-the-chat-loses-nothing).
import type { TraceStep } from '@/clavia/chat/types'
import { personName } from '@/clavia/data/templateStore'
import {
  detailsOf,
  hasUnpublishedChanges,
  latestVersion,
  publishedVersion,
  textOf,
  typeLabel,
  versionNumber,
  wordingInUse,
  type ContractType,
  type ShareRole,
  type Template,
  type TemplateBlock,
  type TemplateField,
} from '@/clavia/data/templates'
import { TemplateError, allow, latency, logActivity, nameIsFree, need, nowIso, sameName, store, touch, uid } from '@/clavia/templates/api/_shared'
import {
  LIBRARY,
  OUTSIDE_KIND,
  QUESTION_SETS,
  REPOSITORY_SAMPLE,
  TYPE_NAMES,
  TYPE_PLURAL,
  blanksFor,
  clauseOfFile,
  partyOfFile,
  compose,
  fileKindOf,
  hostingFrom,
  jurisdictionFrom,
  languageFrom,
  readFile,
  typeFromWords,
  type ChatFile,
  type Position,
  type ReadFile,
} from '@/clavia/templates/api/chatLibrary'
import { can, mayChangeRole, viewerNow } from '@/clavia/templates/who'

export type { ChatFile } from '@/clavia/templates/api/chatLibrary'
export { checkChatFiles, fileKindOf, REPOSITORY_SAMPLE, SOURCE_SAMPLE } from '@/clavia/templates/api/chatLibrary'

/* ================================================================== what a turn returns */

/** The card kinds of kinds-template-card.md (kind.template-card.<id>). */
export type TemplateCardKind =
  | 'where-to-look'
  | 'is-that-what-you-mean'
  | 'kind'
  | 'which-part'
  | 'basis'
  | 'new-or-version'
  | 'permission'
  | 'which-file'
  | 'our-side'
  | 'stance'
  | 'positions'
  | 'which-wording'
  | 'how-to-go-on-after-research'
  | 'replace-a-field'
  | 'whose-words'
  | 'new-or-change-for-a-country'
  | 'new-or-change-for-a-language'
  | 'which-language-wins'
  | 'translate-or-only-the-label'
  | 'unpublished-changes'

export interface CardOption {
  label: string
  recommended?: boolean
}
export interface CardQuestion {
  id: string
  card: TemplateCardKind
  question: string
  options: CardOption[]
  /** must be answered: no Skip, a typed skip gets "I need this one…" */
  needed?: boolean
  /** fixed choice: no Something else row */
  fixed?: boolean
}
export interface QuestionsCard {
  type: 'questions'
  questions: CardQuestion[]
  /** the last button's word (conv.template-drafting.r.the-last-button-says-draft-it-or-next) */
  lastWord: 'Draft It' | 'Next' | 'Submit'
}
export interface GroupingRow {
  id: string
  name: string
  files: string[]
  /** "<file B> is the same as <file A>", "(with Amendment No. 1)" */
  note?: string
}
export interface LeftOutRow {
  file: string
  reason: string
  bringBack?: 'Use it' | 'Use it anyway' | 'Choose contract'
}
export interface GroupingCard {
  type: 'grouping'
  /** "I'd make N templates from these M files:" */
  title: string
  groups: GroupingRow[]
  leftOut: LeftOutRow[]
}
export interface BlankRow {
  id: string
  /** the value as it reads in the document */
  value: string
  /** the placeholder's name */
  name: string
  ticked: boolean
  /** N× when it appears more than once */
  count?: number
  /** +N: the other files' values ("Also …" on hover) */
  more?: string[]
  /** already marked as a blank in the file */
  marked?: boolean
}
export interface BlanksGroup {
  id: string
  template: string
  rows: BlankRow[]
}
export interface BlanksCard {
  type: 'blanks'
  groups: BlanksGroup[]
}
export type TemplateCard = QuestionsCard | GroupingCard | BlanksCard

/** One turn of a template chat: the working steps, the reply, and what it asks or made. */
export interface ChatTurn {
  steps: TraceStep[]
  text: string
  card?: TemplateCard
  /** the templates this turn made or changed, one card each (conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside) */
  made: string[]
  /** the template to open beside the chat */
  open?: string
  suggest?: string[]
  /** the paragraph to light and scroll to in the template beside (edit-with-chat-land-the-change.r.the-template-beside-shows-the-change) */
  lit?: string
  /** Edit with Chat: the version the change saved */
  version?: number
}

/** The person's answer to a card, sent back as their turn. */
export type CardAnswer =
  /** per question id: the option label, typed words, or null for Skip */
  | { type: 'questions'; answers: Record<string, string | null> }
  | { type: 'grouping'; action: 'build' }
  | { type: 'grouping'; action: 'bring-back'; file: string }
  | { type: 'blanks'; groups: BlanksGroup[] }

/** A chat's share, as New Chat's Share dialog keeps it (part-1). */
export interface ChatShareRow {
  userId: string
  role: 'admin' | 'contributor' | 'commenter'
}

/** What a start returns: the chat, the first turn, and the templates it made (none while it asks). */
export interface ChatResult {
  chatId: string
  turn: ChatTurn
  templates: Template[]
  /** the reply's words */
  reply: string
}

/* ================================================================== the run */

type Waits =
  | 'kind'
  | 'which-file'
  | 'understand'
  | 'questions'
  | 'blanks'
  | 'grouping'
  | 'choose-contract'
  | 'group-questions'
  | 'which-part'
  | 'replace-field'
  | 'whose-words'
  | 'translate-label'
  | 'country'
  | 'language'
  | 'which-language'
  | 'clause'

interface Group {
  id: string
  name: string
  items: ReadFile[]
  type: ContractType
  language: string
  jurisdiction: string
  note?: string
  /** the kept template it may become a new version of */
  keptId?: string
  /** decisions, in the order the book asks them (upload-group-and-name.r.the-order-after-build-these) */
  into?: 'new' | 'version' | 'stop'
  wording?: string
  howToGoOn?: string
  blanks?: BlankRow[]
}

interface DescribeState {
  type: ContractType
  kindWord?: string
  outside: boolean
  confirmed: boolean
  language: string
  jurisdiction: string
  newJurisdiction: boolean
  basisPick?: { id: string; name: string; version: number } | 'market' | 'both'
  stanceSkipped?: boolean
  stance?: string
  written: Record<string, string>
  skipped: string[]
  direction?: 'both' | 'we' | 'they'
  followed?: ReadFile
  /** the files that could be read, in the order they were added */
  readable: ReadFile[]
  unread: string[]
  blanksDone: boolean
  blanks?: BlankRow[]
  dealName?: string
  sections?: { h: string; ps: string[] }[]
  leftOut: string[]
}

interface LastChange {
  templateId: string
  before: { blocks: TemplateBlock[]; fields: TemplateField[]; name: string }
  after: TemplateBlock[]
  section: string
}

interface Run {
  chatId: string
  flow: 'describe' | 'upload' | 'extract' | 'edit'
  owner: string
  ask: string
  note: string
  files: ChatFile[]
  chatShare: ChatShareRow[]
  made: string[]
  waits?: Waits
  card?: TemplateCard
  /** what the waiting card is about (the field, the section, the template, the ask to come back to) */
  ctx?: Record<string, string>
  d?: DescribeState
  items?: ReadFile[]
  groups?: Group[]
  broughtBack: string[]
  /** the group whose questions wait */
  at?: number
  last?: LastChange
  said: string[]
  /** "Go with your recommendations" answered these; the card left asks the rest */
  preset?: { questions: CardQuestion[]; answers: Record<string, string | null> }
}

const runs = new Map<string, Run>()
/** Tests: forget every run. */
export const resetChatRuns = () => runs.clear()
/** The card waiting in a chat, if any (a chat reopened from History shows it again). */
export const waitingCardOf = (chatId: string): TemplateCard | undefined => runs.get(chatId)?.card
/** The templates a chat made, oldest first. */
export const templatesOfChat = (chatId: string): string[] => runs.get(chatId)?.made ?? store().templates.filter((t) => t.chatId === chatId).map((t) => t.id)

/** The Repository documents still there (a test or demo deletes one: extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked). */
const repoGone = new Set<string>()
export const deleteFromRepository = (id: string) => void repoGone.add(id)
export const restoreRepository = () => repoGone.clear()

function newRun(flow: Run['flow'], chatId: string, ask: string, files: ChatFile[], note = '', chatShare: ChatShareRow[] = []): Run {
  const r: Run = { chatId, flow, owner: store().me, ask, note, files, chatShare, made: [], broughtBack: [], said: [] }
  runs.set(chatId, r)
  return r
}
function runOf(chatId: string): Run {
  const r = runs.get(chatId)
  if (!r) throw new TemplateError('not-found', 'This chat has ended. Start a new one.', 'conv.template-drafting.r.leaving-the-chat-loses-nothing')
  return r
}
const ask = (r: Run, waits: Waits, card: TemplateCard, ctx?: Record<string, string>) => {
  r.waits = waits
  r.card = card
  r.ctx = ctx
}
const settle = (r: Run) => {
  r.waits = undefined
  r.card = undefined
  r.ctx = undefined
}

/* ================================================================== shared helpers */

const step = (source: TraceStep['source'], query: string, count?: string, rows?: TraceStep['rows']): TraceStep => ({ source, query, ...(count ? { count } : {}), ...(rows ? { rows } : {}) })
const cap = (s: string) => (s ? s[0]!.toUpperCase() + s.slice(1) : s)
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`
const COUNT_WORDS = ['', 'One', 'Two', 'Three', 'Four']
const sections = (blocks: TemplateBlock[]) => blocks.filter((b) => 'h' in b).length
const nameList = (xs: string[]) => (xs.length <= 1 ? (xs[0] ?? '') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`)

/** A free name: "Mutual NDA", then "Mutual NDA (2)" (conv.template-drafting.r.a-taken-name-gets-a-number). */
function freeName(name: string) {
  let next = name
  // only a Published template's name is taken (conv.template-drafting.r.what-counts-as-a-taken-name)
  for (let k = 2; !nameIsFree(next); k++) next = `${name} (${k})`
  return next
}

const shareRoleFor = (r: ChatShareRow['role']): ShareRole => (r === 'commenter' ? 'commenter' : 'editor')

/** Stores one Draft at v1, made by Clavia, owned by the person (legal-template.r.a-template-clavia-makes-starts-as-a-draft-v1). */
function makeDraft(
  r: Run,
  p: { name: string; type: ContractType; blocks: TemplateBlock[]; fields: TemplateField[]; description: string; language?: string; jurisdiction?: string; from?: string },
): Template {
  const at = nowIso()
  const me = store().me
  const t: Template = {
    id: uid('tpl'),
    name: freeName(p.name),
    status: 'draft',
    type: p.type,
    language: p.language ?? 'English',
    jurisdiction: p.jurisdiction ?? '',
    placeholderStyle: 'square',
    fields: p.fields,
    blocks: p.blocks.map((b, i) => ({ ...b, id: `b${i + 1}` })),
    description: p.description.slice(0, 120),
    owner: me,
    createdOn: at,
    lastUpdated: at,
    chatId: r.chatId,
    // Clavia shares with no one; a chat already shared starts the template shared with the same people
    // (legal-template.start-describing.r.a-template-made-in-a-shared-chat)
    sharedWith: r.chatShare.filter((s) => s.userId !== me).map((s) => ({ userId: s.userId, role: shareRoleFor(s.role) })),
    versions: [],
  }
  t.versions = [{ number: 1, madeBy: 'clavia', madeOn: at, askedBy: me, blocks: structuredClone(t.blocks), fields: structuredClone(t.fields), details: detailsOf(t) }]
  store().add(t)
  // "created the template (described, uploaded <file>, or built from N signed contracts)" (legal-template.history.created)
  const how = r.flow === 'upload' ? 'uploaded' : r.flow === 'extract' ? 'built' : 'described'
  logActivity(t.id, 'created', { detail: how, ...(p.from ? { from: p.from } : {}) })
  logActivity(t.id, 'clavia-saved-a-version', { who: 'clavia', version: 1, aboutUserId: me })
  r.made.push(t.id)
  return t
}

/** Saves the draft as it now stands as a new version made by Clavia (legal-template-version.r.each-clavia-change-saves-a-version). */
function saveClaviaVersion(id: string): number {
  const t = need(id)
  const next = (latestVersion(t)?.number ?? 0) + 1
  const me = store().me
  store().edit(id, (x) => void x.versions.push({ number: next, madeBy: 'clavia', madeOn: nowIso(), askedBy: me, blocks: structuredClone(x.blocks), fields: structuredClone(x.fields), details: detailsOf(x) }))
  touch(id)
  logActivity(id, 'clavia-saved-a-version', { who: 'clavia', version: next, aboutUserId: me })
  return next
}

const publishedOfType = (type: ContractType) =>
  store()
    .templates.filter((t) => !t.deleted && t.status === 'published' && t.type === type)
    .sort((a, b) => (publishedVersion(b)?.publishedOn ?? '').localeCompare(publishedVersion(a)?.publishedOn ?? ''))

/** "One question before I draft it." … with which can be skipped (conv.template-drafting.r.says-how-many-questions-first). */
function countLine(qs: CardQuestion[], verb = 'draft it'): string {
  const n = qs.length
  const head = `${COUNT_WORDS[n] ?? n} question${n === 1 ? '' : 's'} before I ${verb}.`
  // only Describe's skipped positions stay fields; elsewhere a skip takes the recommended way, so nothing more is said
  if (verb !== 'draft it') return head
  if (n === 1) return qs[0]!.needed ? head : `${head} You can skip it; it then stays a field.`
  const needed = qs.filter((q) => q.needed).length
  if (needed === n) return `${head} All of them are needed.`
  if (needed === 0) return `${head} You can skip any of them; a skipped one stays a field.`
  const lead = needed === 1 ? 'Only the first is needed' : `The first ${COUNT_WORDS[needed]!.toLowerCase()} are needed`
  return `${head} ${lead}; skip the rest and they stay as fields.`
}

const recommendedOf = (q: CardQuestion) => q.options.find((o) => o.recommended)?.label ?? null

/* ================================================================== Describe */

/** The name cut from the description (legal-template.describe-name-and-use-files.r.the-name-from-the-description). */
export function nameFromAsk(text: string, type: ContractType): string {
  let s = ` ${text.trim()} `
  s = s.replace(/\b(i need|we need|please|can you|could you)\b/gi, ' ')
  s = s.replace(/\b(create|draft|make|build|write)\b/gi, ' ')
  s = s.replace(/\b(a|an|the|our)\b/gi, ' ')
  s = s.replace(/\btemplate\b\s*$/i, ' ').replace(/\btemplate\b(?=\s*(for|to|about|with|between)\b)/i, ' ')
  s = s.split(/[,.;:!?()]|\s(?:for|to|about|with|between)\s/i)[0] ?? ''
  const words = s.trim().split(/\s+/).filter(Boolean)
  if (!words.length || words.length > 5) return TYPE_NAMES[type] === 'Other' ? 'New template' : TYPE_NAMES[type]
  const name = words.join(' ')
  // a type's own words read as its name ("mutual nda" → "Mutual NDA")
  const t = typeFromWords(name)
  if (t && t !== 'other' && new RegExp(`^${TYPE_NAMES[t].replace(/[-]/g, '[- ]?')}$`, 'i').test(name)) return TYPE_NAMES[t]
  return cap(name.replace(/\bnda\b/gi, 'NDA').replace(/\bmsa\b/gi, 'MSA').replace(/\bdpa\b/gi, 'DPA'))
}

const NOT_TEMPLATE = /\b(review|summari[sz]e|what'?s our|what is our|explain|check this|redline this|negotiate)\b/i
const MULTI = /\b(nda|dpa|msa|sow|order form)s?\b[^.]*?\band\b[^.]*?\b(nda|dpa|msa|sow|order form)s?\b/i

function readTheAsk(r: Run): ChatTurn | undefined {
  const text = r.ask
  const d = r.d!
  if (NOT_TEMPLATE.test(text) && !/template/i.test(text) && !r.files.length) {
    // legal-template.describe-read-the-ask.r.not-a-template-ask
    return { steps: [step('think', 'Read what you asked for', 'not a template')], text: 'This makes templates. For that, start a new chat.', made: [], suggest: ['Open New Chat'] }
  }
  const multi = MULTI.exec(text)
  if (multi) {
    // legal-template.start-describing.r.one-template-per-chat
    const first = multi[1]!.toUpperCase().replace('ORDER FORM', 'Order Form')
    const second = multi[2]!.toUpperCase().replace('ORDER FORM', 'Order Form')
    r.said.push(`I'll make the ${first} here. For the ${second}, please start a new chat.`)
    d.type = typeFromWords(multi[1]!) ?? 'other'
  }
  return undefined
}

/** What a file is, for Which file to follow: a blank template or a filled / signed contract, and its type. */
const fileSort = (f: ReadFile) => `${f.shape === 'filled' ? 'contract' : 'template'}:${f.type}`
/** Of several readable files, whether they are of different kinds (describe-name-and-use-files.r.several-files-follow-the-newest). */
// PM: "of different kinds" is read as a blank template beside a filled or signed contract, or two contract types; two blanks of one type are the same kind
const filesDiffer = (files: ReadFile[]) => new Set(files.map(fileSort)).size > 1

/** The parts of Describe's state that come from the file it follows. */
function followFile(r: Run, followed: ReadFile | undefined) {
  const d = r.d!
  const typed = typeFromWords(r.ask)
  const outside = OUTSIDE_KIND.test(r.ask) || (!typed && !!followed && followed.type === 'other' && OUTSIDE_KIND.test(followed.title))
  d.followed = followed
  d.type = typed ?? followed?.type ?? 'other'
  d.kindWord = outside ? (OUTSIDE_KIND.exec(r.ask)?.[0] ?? followed?.kindLabel) : undefined
  d.outside = outside
  d.language = languageFrom(r.ask) ?? followed?.language ?? 'English'
  d.jurisdiction = jurisdictionFrom(r.ask) ?? followed?.jurisdiction ?? ''
}

function startDescribe(r: Run): ChatTurn {
  const files = r.files.map((f) => readFile(f, 'describe'))
  const readable = files.filter((f) => f.out !== 'unreadable' && f.out !== 'password')
  const byAge = [...readable].sort((a, b) => (a.file.modified ?? 0) - (b.file.modified ?? 0))
  const newest = byAge[byAge.length - 1]
  r.d = {
    type: 'other',
    outside: false,
    confirmed: false,
    language: 'English',
    jurisdiction: '',
    newJurisdiction: false,
    written: {},
    skipped: [],
    readable,
    unread: files.filter((f) => !readable.includes(f)).map((f) => f.file.name),
    blanksDone: false,
    leftOut: [],
  }
  followFile(r, newest)
  const early = readTheAsk(r)
  if (early) return early
  const steps = [step('think', 'Read what you asked for')]
  if (r.files.length) steps.push(step('read', r.files.length === 1 ? `Read ${r.files[0]!.name}` : `Read ${r.files.length} files`))
  // files of different kinds: Which file to follow, needed, one row per file, the newest Recommended
  // (describe-name-and-use-files.r.several-files-follow-the-newest, kind.template-card.which-file)
  if (readable.length > 1 && filesDiffer(readable)) {
    const q: CardQuestion = {
      id: 'which-file',
      card: 'which-file',
      question: 'These files differ. Which should I follow?',
      needed: true,
      fixed: true,
      options: readable.map((f) => ({ label: f.file.name, ...(f === newest ? { recommended: true } : {}) })),
    }
    const card: QuestionsCard = { type: 'questions', questions: [q], lastWord: 'Next' }
    ask(r, 'which-file', card)
    // PM: the words before Which file to follow ("One question before I plan it.", as for Kind)
    return { steps, text: `${r.said.join('\n\n')}${r.said.length ? '\n\n' : ''}One question before I plan it.`, card, made: [] }
  }
  return afterTheFile(r, steps)
}

/** Describe once the file to follow is settled: the kind when it can't be told, a kind outside the types, then the plan. */
function afterTheFile(r: Run, steps: TraceStep[]): ChatTurn {
  const d = r.d!
  const typed = typeFromWords(r.ask)
  const words = r.ask.trim().split(/\s+/).filter(Boolean)
  // too little to know the kind: Kind is asked first (describe-read-the-ask.r.too-little-to-know-the-kind)
  if (!typed && !d.outside && !d.followed && words.length < 4) {
    const q: CardQuestion = { id: 'kind', card: 'kind', question: 'What kind of document should it be?', needed: true, options: (['mutual_nda', 'msa', 'dpa', 'order_form'] as ContractType[]).map((t) => ({ label: typeLabel(t) })) }
    const card: QuestionsCard = { type: 'questions', questions: [q], lastWord: 'Next' }
    ask(r, 'kind', card)
    return { steps, text: `${r.said.join('\n\n')}${r.said.length ? '\n\n' : ''}I can’t tell from that what kind of document it is. One question before I plan it.`, card, made: [] }
  }
  // a kind outside the contract types: confirm what it is first (describe-read-the-ask.r.a-kind-outside-the-contract-types)
  if (d.outside) {
    d.type = 'other'
    const kind = d.kindWord ?? 'agreement'
    const q: CardQuestion = {
      id: 'understand',
      card: 'is-that-what-you-mean',
      question: `A ${kind} agreement: it sets out what one side does for the other, what it is paid, and who carries the risk. Is that what you mean?`,
      needed: true,
      options: [{ label: 'Yes', recommended: true }],
    }
    const card: QuestionsCard = { type: 'questions', questions: [q], lastWord: 'Next' }
    ask(r, 'understand', card)
    return { steps, text: `${r.said.join('\n\n')}${r.said.length ? '\n\n' : ''}Before I research it, let me check I have the right kind of document.`, card, made: [] }
  }
  return describePlan(r, steps)
}

/** The questions Describe asks: Basis or Stance, the needed direction questions, then the positions that change the wording most — four at most. */
function describeQuestions(r: Run): { qs: CardQuestion[]; basisLines: string[]; positions: Position[] } {
  const d = r.d!
  const text = r.ask
  const qs: CardQuestion[] = []
  const basisLines: string[] = []
  const published = publishedOfType(d.type)
  const j = jurisdictionFrom(text)
  d.newJurisdiction = !!j && published.length > 0 && !published.some((p) => p.jurisdiction.toLowerCase().includes(j.toLowerCase().split(' — ').pop()!))
  if (published.length && d.newJurisdiction) {
    // case 16's Base it on: every published template of the type, the closest Recommended (describe-read-the-ask.r.the-basis-card-for-another-jurisdiction)
    qs.push({
      id: 'basis',
      card: 'basis',
      question: `Which of your ${typeLabel(d.type)} templates should I base the ${j} one on?`,
      needed: true,
      fixed: true,
      options: published.map((p, i) => ({ label: `${p.name} v${publishedVersion(p)?.number ?? 1}`, recommended: i === 0 })),
    })
    basisLines.push(`${published[0]!.name}: closest in style and in how liability is written.`)
  } else if (published.length) {
    // legal-template.describe-base-and-draft.r.basis-options
    const two = published.slice(0, 2)
    const first = two[0]!
    qs.push({
      id: 'basis',
      card: 'basis',
      question: published.length === 1 ? `You already have ${first.name} v${publishedVersion(first)?.number ?? 1}. What should I base the new one on?` : `You already have ${published.length} ${typeLabel(d.type)} templates. What should I base the new one on?`,
      needed: true,
      fixed: true,
      options: [...two.map((p, i) => ({ label: `${p.name} v${publishedVersion(p)?.number ?? 1}`, recommended: i === 0 })), { label: 'Market standard' }, { label: 'Both: ours where we have it, market standard for the rest' }],
    })
    basisLines.push(`${first.name}: your newest published ${typeLabel(d.type)}, so it starts from your own paper.`)
  } else {
    // legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance
    qs.push({ id: 'stance', card: 'stance', question: 'How balanced should it be?', options: [{ label: 'Balanced, so the other side signs quickly', recommended: true }, { label: 'Protective of us' }] })
    basisLines.push('Balanced: you keep no published template of this type, and a balanced draft is signed fastest (market samples).')
  }
  // the question sets, less what the description already answers (describe-use-the-question-sets.r.an-answered-point-is-not-asked)
  const set = (QUESTION_SETS[d.type] ?? QUESTION_SETS.other!).filter((p) => {
    if (p.id === 'who-shares') return !/mutual|both sides|each party/i.test(text)
    if (p.id === 'governing-law') return !jurisdictionFrom(text)
    if (p.id === 'confidentiality') return !/\b(\d+|one|two|three|four|five)[- ]years?\b/i.test(text)
    if (p.id === 'hosting') return !hostingFrom(text)
    if (p.id === 'liability-cap') return !/\bcap\b.*\bmonths?\b|\bmonths?\b.*\bcap\b/i.test(text)
    return true
  })
  const direction = set.filter((p) => p.needed)
  const rest = set.filter((p) => !p.needed)
  const positions = [...direction, ...rest].slice(0, 4 - qs.length)
  for (const p of positions) {
    qs.push({ id: p.id, card: p.needed ? 'our-side' : 'positions', question: p.question, needed: p.needed, fixed: p.needed, options: p.options.map((o) => ({ label: o.label, recommended: o.recommended })) })
    if (p.basis) basisLines.push(p.basis)
  }
  // what the description gives is written in
  if (j) d.written.governing_law = j.split(' — ').pop()!
  const host = hostingFrom(text)
  if (host) d.written.hosting = host.replace(/^The /, 'the ')
  const years = /\b(\d+|one|two|three|four|five)[- ]years?\b/i.exec(text)?.[0]
  if (years) d.written.confidentiality_period = years.replace('-', ' ')
  if (/mutual|both sides/i.test(text)) d.direction = 'both'
  // needed first: Basis, then direction, then the rest
  qs.sort((a, b) => Number(!!b.needed) - Number(!!a.needed))
  return { qs, basisLines, positions }
}

function describePlan(r: Run, steps: TraceStep[]): ChatTurn {
  const d = r.d!
  const published = publishedOfType(d.type)
  const { qs, basisLines } = describeQuestions(r)
  const typeName = d.type === 'other' ? cap(d.kindWord ?? 'agreement') : typeLabel(d.type)
  steps.push(step('template', 'Looked through your templates', published.length ? `${published[0]!.name} v${publishedVersion(published[0]!)?.number ?? 1}` : 'none of this kind'))
  const signed = 12
  steps.push(step('doc', `Read ${signed} signed ${TYPE_PLURAL[d.type]} in the Repository`))
  steps.push(step('web', 'Read 3 market samples', undefined, [{ title: 'Practical Law standard form', meta: typeName }, { title: 'Law Society precedent', meta: typeName }, { title: 'ICC model contract', meta: typeName }]))
  if (d.newJurisdiction) steps.push(step('web', `Read the law of ${d.jurisdiction}`))
  const lib = LIBRARY[d.type]
  d.sections = lib.sections
  steps.push(step('think', `Planned ${lib.sections.length} sections`))
  const label = d.newJurisdiction ? `Changed for ${d.jurisdiction}` : `Standard for ${typeName}`
  const plan = [
    `Here is my plan for the ${typeName}:`,
    '',
    `**${label}**`,
    ...lib.sections.map((s) => `- ${s.h} — ${published.length ? `as in ${published[0]!.name}` : 'market standard (3 samples)'}`),
    '',
    '**To decide (asked next)**',
    ...qs.map((q) => `- ${q.question}`),
    '',
    '**Leaving out**',
    `- Non-solicitation — not usual in a ${typeName}`,
  ]
  d.leftOut = ['Non-solicitation']
  const card: QuestionsCard = { type: 'questions', questions: qs, lastWord: 'Draft It' }
  ask(r, 'questions', card)
  const said = r.said.length ? `${r.said.join('\n\n')}\n\n` : ''
  return { steps, text: `${said}${plan.join('\n')}\n\n${basisLines.join('\n\n')}\n\n${countLine(qs)}`, card, made: [], suggest: ['Go with your recommendations'] }
}

function describeAnswer(r: Run, answers: Record<string, string | null>): ChatTurn {
  const d = r.d!
  const card = r.card as QuestionsCard
  if (r.waits === 'which-file') {
    const pick = answers['which-file']
    const chosen = d.readable.find((f) => f.file.name === pick)
    if (!chosen) return { steps: [], text: 'I need this one before I can draft it.', card, made: [] }
    settle(r)
    followFile(r, chosen)
    return afterTheFile(r, [step('think', 'Read your answer', `following ${chosen.file.name}`)])
  }
  if (r.waits === 'kind') {
    const said = answers.kind ?? ''
    const t = typeFromWords(said) ?? (['mutual_nda', 'msa', 'dpa', 'order_form'] as ContractType[]).find((x) => typeLabel(x) === said)
    settle(r)
    if (!t) {
      d.type = 'other'
      d.outside = true
      d.kindWord = said.trim() || 'agreement'
      d.confirmed = true
    } else d.type = t
    r.ask = `${r.ask} ${said}`.trim()
    return describePlan(r, [step('think', 'Read your answer', said || 'no kind')])
  }
  if (r.waits === 'understand') {
    const said = answers.understand
    settle(r)
    d.confirmed = true
    if (said && said !== 'Yes') d.kindWord = said
    return describePlan(r, [step('think', 'Read your answer', 'kind confirmed')])
  }
  // the Questions round
  for (const q of card.questions) {
    const a = answers[q.id]
    if (q.needed && (a == null || !a.trim())) {
      // a needed question cannot be skipped (chat-turn.r.question-card-typed-skip-skips-only-skippable)
      return { steps: [], text: 'I need this one before I can draft it.', card, made: [] }
    }
  }
  // Basis last, so a gone basis keeps every other answer
  for (const q of [...card.questions].sort((a, b) => Number(a.id === 'basis') - Number(b.id === 'basis'))) {
    const a = answers[q.id] ?? null
    if (q.id === 'basis') {
      const published = publishedOfType(d.type)
      const t = published.find((p) => a === `${p.name} v${publishedVersion(p)?.number ?? 1}`)
      if (t) d.basisPick = { id: t.id, name: t.name, version: publishedVersion(t)?.number ?? 1 }
      else if (a?.startsWith('Both')) d.basisPick = 'both'
      else if (a === 'Market standard') d.basisPick = 'market'
      else {
        // a basis that was archived or deleted since the card was drawn (describe-base-and-draft.r.a-basis-gone-before-drafting)
        const gone = a?.replace(/ v\d+$/, '')
        if (gone) return basisAgain(r, gone)
      }
      continue
    }
    if (q.id === 'stance') {
      d.stance = a ?? 'Balanced, so the other side signs quickly'
      d.stanceSkipped = a == null
      continue
    }
    const p = (QUESTION_SETS[d.type] ?? QUESTION_SETS.other!).find((x) => x.id === q.id)
    if (!p) continue
    const o = p.options.find((x) => x.label === a)
    if (p.id === 'who-shares' || p.id === 'who-discloses') {
      d.direction = o?.writes === 'we' ? 'we' : o?.writes === 'they' ? 'they' : 'both'
      // "Only we do" / "Only they do" makes a One-way NDA, in type and wording (describe-use-the-question-sets.r.only-we-or-they-share-makes-a-one-way-nda)
      if (d.direction !== 'both') d.type = 'one_way_nda'
      continue
    }
    if (o?.writes) d.written[p.key] = o.writes
    else if (a && !o) d.written[p.key] = a // Something else: their words
    else d.skipped.push(p.key)
  }
  settle(r)
  // a basis picked but gone before drafting
  if (d.basisPick && typeof d.basisPick === 'object') {
    const still = store().templates.find((t) => t.id === (d.basisPick as { id: string }).id && !t.deleted && t.status === 'published')
    if (!still) return basisAgain(r, d.basisPick.name)
  }
  // a filled or signed file goes through the blanks card before drafting (describe-name-and-use-files.r.a-signed-contract-goes-through-the-blanks-card)
  if (d.followed?.shape === 'filled' && !d.blanksDone) {
    const rows = blanksFor(d.followed).map((b) => ({ id: b.key, value: b.value, name: b.name, ticked: b.ticked, count: b.count > 1 ? b.count : undefined }))
    const bc: BlanksCard = { type: 'blanks', groups: [{ id: 'g1', template: nameFromAsk(r.ask, d.type), rows }] }
    ask(r, 'blanks', bc)
    return { steps: [step('read', `Read ${d.followed.file.name}`, 'filled in')], text: beforeBlanks(rows), card: bc, made: [] }
  }
  return describeDraft(r)
}

function basisAgain(r: Run, gone: string): ChatTurn {
  // say it is gone and ask Basis again, without the gone template (describe-base-and-draft.r.a-basis-gone-before-drafting)
  const d = r.d!
  d.basisPick = undefined
  const left = publishedOfType(d.type).slice(0, 2)
  const q: CardQuestion = {
    id: 'basis',
    card: 'basis',
    question: 'What should I base the new one on?',
    needed: true,
    fixed: true,
    options: [
      ...left.map((p, i) => ({ label: `${p.name} v${publishedVersion(p)?.number ?? 1}`, recommended: i === 0 })),
      { label: 'Market standard', recommended: !left.length },
      ...(left.length ? [{ label: 'Both: ours where we have it, market standard for the rest' }] : []),
    ],
  }
  const card: QuestionsCard = { type: 'questions', questions: [q], lastWord: 'Draft It' }
  ask(r, 'questions', card)
  return { steps: [step('template', 'Looked through your templates', `${gone} is gone`)], text: `${gone} is no longer available. What should I base the new one on?`, card, made: [] }
}

function beforeBlanks(rows: BlankRow[]) {
  const marked = rows.filter((x) => x.marked).length
  const how = marked ? `: ${marked} ${marked === 1 ? 'is' : 'are'} already marked as blanks, the rest are written into the text` : ''
  return `Here is what I'd turn into placeholders, as each reads in the document${how}. Untick any that should stay as written, rename a placeholder, or add one I missed.`
}

function describeDraft(r: Run, first?: string): ChatTurn {
  const d = r.d!
  const steps: TraceStep[] = []
  let blocks: TemplateBlock[]
  let fields: TemplateField[]
  const basis = d.basisPick && typeof d.basisPick === 'object' ? store().templates.find((t) => t.id === (d.basisPick as { id: string }).id) : undefined
  const written = { ...d.written }
  if (d.blanks) for (const b of d.blanks) if (!b.ticked) written[b.id] = b.value
  if (basis) {
    // a basis copies the published wording and fields; the original is untouched (describe-base-and-draft.r.a-basis-copies-the-published-wording)
    const inUse = wordingInUse(basis)!
    blocks = structuredClone(inUse.blocks).map((b) => ({ ...b, id: undefined }))
    fields = structuredClone(inUse.fields)
    for (const [k, v] of Object.entries(written)) {
      // the basis's own field for the point: same key, or the same name (its keys are its own)
      const libName = LIBRARY[d.type].fields[k]?.name.toLowerCase()
      const f = fields.find((x) => x.key === k || (!!libName && x.name.toLowerCase() === libName))
      if (!f) continue
      blocks = blocks.map((b) => ('p' in b ? { p: b.p.split(`{{${f.key}}}`).join(v) } : b))
      fields = fields.filter((x) => x.key !== f.key)
    }
    if (d.basisPick === 'both') void 0
    steps.push(step('template', `Based on ${basis.name} v${(d.basisPick as { version: number }).version}`))
  } else {
    const c = compose(d.type, written)
    blocks = c.blocks
    fields = c.fields
    if (d.basisPick === 'both') {
      const own = publishedOfType(d.type)[0]
      if (own) steps.push(step('template', `Based on ${own.name} v${publishedVersion(own)?.number ?? 1}`, 'market standard for the rest'))
    }
    // the result is the version it made: a new Draft starts at v1 (makeDraft)
    steps.push(step('edit', `Drafted ${sections(blocks)} sections`, 'v1'))
  }
  // the One-way NDA's discloser (describe-use-the-question-sets.r.only-we-or-they-share-makes-a-one-way-nda)
  if (d.direction === 'they') blocks = blocks.map((b) => ('p' in b ? { p: b.p.replace('between us, the Discloser, and {{counterparty}}, the Recipient', 'between {{counterparty}}, the Discloser, and us, the Recipient') } : b))
  steps.push(step('edit', `Marked ${plural(fields.length, 'field')} to fill in`))
  steps.push(step('think', 'Checked the draft', 'nothing to fix'))
  let name = nameFromAsk(r.ask, d.type)
  if (d.direction === 'we') name = 'One-way NDA'
  if (d.direction === 'they') name = 'One-way NDA (they disclose)'
  if (d.outside && d.kindWord && /^(new template|other)$/i.test(name)) name = cap(`${d.kindWord} agreement`)
  if (d.newJurisdiction && d.jurisdiction) name = `${name} (${d.jurisdiction.split(' — ').pop()})`
  else if (languageFrom(r.ask)) name = `${name} (${languageFrom(r.ask)})`
  const t = makeDraft(r, {
    name,
    type: d.type,
    blocks,
    fields,
    description: r.ask || `Drafted from ${d.followed?.file.name ?? 'the files'}`,
    language: d.language,
    jurisdiction: written.governing_law ? (jurisdictionFrom(written.governing_law) ?? written.governing_law) : d.jurisdiction,
    from: d.followed?.file.name,
  })
  // the reply (legal-template.start-describing.r.the-reply-says-what-it-was-based-on)
  const lib = LIBRARY[d.type]
  const inWords = Object.entries(written)
    .filter(([k]) => lib.fields[k]?.group === 'B')
    .map(([k, v]) => `${(lib.fields[k]?.name ?? k).toLowerCase()} (${v.replace(/\.$/, '')})`)
  const lines: string[] = []
  if (first) lines.push(first)
  const head = `Drafted ${t.name}: ${plural(sections(t.blocks), 'section')} and ${plural(t.fields.length, 'field')}.`
  lines.push(inWords.length ? `${head} ${cap(nameList(inWords))} ${inWords.length === 1 ? 'is' : 'are'} written in; the rest are fields someone fills in.` : `${head} The blanks are fields someone fills in.`)
  if (basis) lines.push(`Based on ${basis.name} v${(d.basisPick as { version: number }).version}.`)
  else if (d.basisPick === 'both') {
    const own = publishedOfType(d.type)[0]
    lines.push(own ? `Based on ${own.name} v${publishedVersion(own)?.number ?? 1}, with market standard where it says nothing.` : 'Based on market standard.')
  } else lines.push('Based on market standard.')
  if (d.outside) lines.push(`${cap(d.kindWord ?? 'This kind')} agreements aren't one of your contract types, so I filed this under Other. If you need the type, ask a Legal Admin to add it in Settings.`)
  // a counterparty named in the ask stays a field (describe-base-and-draft.r.a-named-counterparty-stays-a-field)
  const named = /\b(?:with|for)\s+([A-Z][\w&]+(?:\s+(?:Ltd|plc|Inc|GmbH|LLC))?)/.exec(r.ask)?.[1]
  if (named && !/^(our|early|the)$/i.test(named)) lines.push(`${named} is left as a field, since it changes from deal to deal. Use this template for ${named} once it is published.`)
  if (d.stanceSkipped) lines.push('I used Balanced, since you skipped How balanced should it be?.')
  for (const k of d.skipped) lines.push(`${cap(lib.fields[k]?.name ?? k)} is left as a field.`)
  // several files: the reply says which one it followed (describe-name-and-use-files.r.several-files-follow-the-newest)
  // PM: the words that name the file followed
  if (d.followed && d.readable.length > 1) lines.push(`I followed ${d.followed.file.name}.`)
  for (const f of d.unread) lines.push(`${f} could not be read.`)
  lines.push('')
  lines.push(`**What I used:** ${basis ? `${basis.name} v${(d.basisPick as { version: number }).version}, ` : ''}12 signed ${TYPE_PLURAL[d.type]} in the Repository, 3 market samples${d.followed ? `, ${d.followed.file.name}` : ''}.`)
  const decided = Object.entries(written).map(([k, v]) => `${lib.fields[k]?.name ?? k}: ${v}`)
  if (d.direction) decided.unshift(`Who shares: ${d.direction === 'both' ? 'both sides' : d.direction === 'we' ? 'only we do' : 'only they do'}`)
  if (d.stance) decided.unshift(`Stance: ${d.stance}`)
  if (decided.length) lines.push(`**Decided:** ${decided.join('; ')}.`)
  lines.push(`**Left out:** ${d.leftOut.join(', ') || 'nothing'}.`)
  lines.push(`**Please check:** ${t.fields.length ? `the ${t.fields.length} fields have example values only, and ` : ''}the Governing law section reads as you want it.`)
  if (t.sharedWith.length) lines.push(`${nameList(t.sharedWith.map((s) => personName(store(), s.userId)))} can see the draft, as this chat is shared with them.`)
  lines.push('')
  lines.push('It is a draft. Tell me what to change, and publish it when it reads right.')
  return { steps, text: lines.join('\n\n').replace(/\n\n\n\n/g, '\n\n'), made: [t.id], open: t.id, suggest: d.leftOut.map((x) => `Add a ${x.toLowerCase()} clause`).slice(0, 3) }
}

/**
 * legal-template.start-describing: Create New Template page → Send (or a template ask in New Chat, or "Turn it into a
 * template"). Runs the six steps in the chat: reads the ask, plans, asks on the question card; the Draft is made
 * once the card is answered (answerTemplateCard). `chatId`: the New Chat it runs in; `chatShare`: who that chat is
 * already shared with.
 */
export async function startDescribing(askText: string, files: ChatFile[] = [], opts: { chatId?: string; chatShare?: ChatShareRow[] } = {}): Promise<ChatResult> {
  allow('describe')
  if (!askText.trim() && !files.length) throw new TemplateError('empty', 'Describe the template, or add a file.', 'legal-template.start-describing.r.send-opens-a-new-chat')
  for (const f of files) if (!fileKindOf(f.name)) throw new TemplateError('empty', 'Only PDF, DOC or DOCX files can be added', 'legal-template.describe-name-and-use-files.r.only-pdf-doc-docx')
  const chatId = opts.chatId ?? uid('tpl-chat')
  const r = newRun('describe', chatId, askText.trim(), files, '', opts.chatShare ?? [])
  const turn = startDescribe(r)
  await latency()
  return result(r, turn)
}

const result = (r: Run, turn: ChatTurn): ChatResult => ({ chatId: r.chatId, turn, templates: turn.made.map((id) => need(id)), reply: turn.text })

/** The follow-up a redline's reply offers (chat-thread.redline-against-a-playbook.r.the-reply-offers-the-next-jobs). */
export const TURN_IT_INTO_A_TEMPLATE = 'Turn it into a template'
const ASKS_FOR_A_TEMPLATE = /\b(make|create|draft|build|write|prepare|need|want)\b[^.?!]*\btemplates?\b|\btemplate (for|of)\b/i
const NOT_A_TEMPLATE_ASK = /\b(use|fill|open|find|show|list|which|where|publish|archive|delete|share)\b[^.?!]*\btemplate\b|\bfrom (the|our|a) [\w -]*template\b/i

/**
 * A template ask typed in the ordinary New Chat ("make a template for a mutual NDA"): Describe runs for it
 * (legal-template.start-describing.r.new-chat-and-turn-it-into-a-template-run-the-same-flow). CANNED: the real agent
 * reads the ask itself; this is the words the front end hands to Describe. Using, filling or finding a template is
 * not this (that is Use Template, part-4), nor is an ask that only mentions one.
 */
export function isTemplateAsk(text: string): boolean {
  const t = text.trim()
  if (!t || t.toLowerCase() === TURN_IT_INTO_A_TEMPLATE.toLowerCase()) return false
  return ASKS_FOR_A_TEMPLATE.test(t) && !NOT_A_TEMPLATE_ASK.test(t)
}

/**
 * "Turn it into a template" after a redline: Describe runs in that same chat, with what the chat already holds —
 * the redlined document — as the description, and the template it makes opens beside that chat and keeps it as
 * its conversation (legal-template.start-describing.r.new-chat-and-turn-it-into-a-template-run-the-same-flow).
 */
export async function turnItIntoATemplate(chatId: string, document: ChatFile, opts: { chatShare?: ChatShareRow[] } = {}): Promise<ChatResult> {
  if (runs.get(chatId)?.made.length) {
    // one template per chat (legal-template.start-describing.r.one-template-per-chat)
    await latency()
    return { chatId, turn: { steps: [], text: 'For another template, please start a new chat.', made: [] }, templates: [], reply: 'For another template, please start a new chat.' }
  }
  return startDescribing('', [document], { chatId, chatShare: opts.chatShare })
}

/* ================================================================== Upload and Extract */

const LEFT_OUT_WORDS: Record<NonNullable<ReadFile['out']>, string> = {
  'not-a-contract': 'it doesn’t read like a contract',
  password: 'it is password protected. Remove the password and add it again.',
  unreadable: 'it could not be read',
  'not-signed': 'not signed by all parties',
  'their-paper': 'on the other side’s paper',
  amendment: 'I couldn’t tell which contract it changes',
  gone: 'it is no longer in the Repository',
}
const BRING_BACK: Partial<Record<NonNullable<ReadFile['out']>, LeftOutRow['bringBack']>> = { 'not-signed': 'Use it anyway', 'their-paper': 'Use it', amendment: 'Choose contract' }

function sayLeftOut(i: ReadFile, flow: 'upload' | 'extract'): string {
  const f = i.file.name
  switch (i.out) {
    case 'not-a-contract':
      return `${f} was not used: it doesn't read like a contract template.`
    case 'password':
      return `${f} was not used: it is password protected. Remove the password and add it again.`
    case 'unreadable':
      return `${f} could not be read.`
    case 'amendment':
      return `${f} was not used: it changes another contract, so it isn't a template on its own.`
    case 'gone':
      return `${f} was not used: it is no longer in the Repository.`
    default:
      return `${f}: ${LEFT_OUT_WORDS[i.out!]}${flow === 'extract' ? '' : '.'}`
  }
}

/** Groups the usable files: same type, language, jurisdiction and side make one template (extract-group-and-ask.r.same-four-make-one-template). */
function groupItems(r: Run, flow: 'upload' | 'extract'): Group[] {
  const usable = r.items!.filter((i) => !i.out && !i.amendment)
  const groups: Group[] = []
  for (const i of usable) {
    const same = groups.find((g) => g.type === i.type && g.language === i.language && g.jurisdiction === i.jurisdiction && (flow === 'extract' || g.items[0]!.title.toLowerCase() === i.title.toLowerCase()))
    if (same) same.items.push(i)
    else groups.push({ id: `g${groups.length + 1}`, name: '', items: [i], type: i.type, language: i.language, jurisdiction: i.jurisdiction })
  }
  // an amendment goes under its main contract when that contract is here (extract-check-the-contracts.r.file-an-amendment)
  for (const a of r.items!.filter((i) => i.amendment && !i.out)) {
    const main = groups.find((g) => g.items.some((x) => x.party && x.party === a.party))
    if (main) main.note = `${main.items.find((x) => x.party === a.party)!.party} (with ${a.title.replace(/^.*?(Amendment|Side letter|Renewal notice)/i, '$1')})`
    else a.out = 'amendment'
  }
  const kept = store().templates.filter((t) => !t.deleted && t.status !== 'archived')
  for (const g of groups) {
    // a template's NAME keeps the naming words (TYPE_NAMES, "MSA"), not the Type label, which became the full name
    // (LB-1654): whether Extract names by the full name is still open (F-2026-11-29-197621)
    const base = flow === 'upload' ? g.items[0]!.title : g.type === 'other' ? cap(g.items[0]!.kindLabel) : TYPE_NAMES[g.type]
    const clash = groups.filter((x) => x !== g && x.type === g.type).length > 0
    g.name = clash && g.jurisdiction ? `${base} (${g.jurisdiction.split(' — ').pop()}${g.language !== 'English' ? `, ${g.language}` : ''})` : clash && g.language !== 'English' ? `${base} (${g.language})` : base
    // a close template the company keeps: same type and a close name (take-a-new-version-from-a-file.r.asked-when-a-close-template-exists)
    const close = kept.find((t) => t.type === g.type && g.type !== 'other' && (sameName(t.name, g.name) || t.name.toLowerCase().includes(g.name.toLowerCase().split(' (')[0]!) || g.name.toLowerCase().includes(t.name.toLowerCase())))
    if (close) g.keptId = close.id
  }
  return groups
}

function groupingCard(r: Run, flow: 'upload' | 'extract'): GroupingCard {
  const groups = r.groups!
  // a Repository contract deleted since it was picked is not one of "these files" (proof.extract-a-picked-contract-deleted)
  const counted = r.items!.filter((i) => i.out !== 'gone').length
  return {
    type: 'grouping',
    title: `I'd make ${plural(groups.length, 'template')} from these ${counted} files:`,
    groups: groups.map((g) => ({ id: g.id, name: g.name, files: g.items.map((i) => (flow === 'extract' && i.party ? i.party : i.file.label ?? i.file.name)), note: g.note })),
    leftOut: r.items!.filter((i) => i.out).map((i) => ({ file: i.file.name, reason: LEFT_OUT_WORDS[i.out!], bringBack: flow === 'upload' && i.out === 'not-signed' ? undefined : BRING_BACK[i.out!] })),
  }
}

const NEEDS_RESEARCH = /\b(make sure|check|comply|compliant|meets?|gdpr|up to date|current law)\b/i

function readFilesSteps(r: Run, flow: 'upload' | 'extract'): TraceStep[] {
  const steps: TraceStep[] = []
  if (r.note) steps.push(step('think', 'Read your note'))
  const items = r.items!
  if (flow === 'upload') {
    if (items.length === 1) steps.push(step('read', `Read ${items[0]!.file.name}`, items[0]!.out ? LEFT_OUT_WORDS[items[0]!.out] : items[0]!.kindLabel))
    else steps.push(step('read', `Read ${items.length} documents`, undefined, items.map((i) => ({ title: i.file.name, meta: i.out ? 'left out' : i.kindLabel }))))
  } else {
    // one deleted from the Repository since it was picked is not read, counted or listed
    // (legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked)
    const read = items.filter((i) => i.out !== 'gone')
    steps.push(step('read', `Read ${plural(read.length, 'signed contract')}`, undefined, read.map((i) => ({ title: i.file.name, meta: i.party || 'other party not named' }))))
    const notSigned = read.filter((i) => i.out === 'not-signed').length
    steps.push(step('think', 'Checked signatures', `${read.length - notSigned} signed, ${notSigned} not signed by all parties`))
  }
  return steps
}

/** Upload: the next card for the templates of the confirmed grouping, or the build (upload-group-and-name.r.the-order-after-build-these). */
function nextGroupStep(r: Run, flow: 'upload' | 'extract', steps: TraceStep[] = [], lead: string[] = []): ChatTurn {
  const groups = r.groups!
  for (let gi = 0; gi < groups.length; gi++) {
    const g = groups[gi]!
    if (g.into === 'stop') continue
    // 1. new template or new version of a kept one
    if (g.keptId && !g.into) {
      const kept = store().templates.find((t) => t.id === g.keptId)
      if (!kept || kept.deleted || kept.status === 'archived') {
        g.keptId = undefined
      } else {
        const blank = g.items.every((i) => i.shape === 'blank') && flow === 'upload'
        const q: CardQuestion = {
          id: 'existing',
          card: 'new-or-version',
          question: `You already keep ${kept.name}. Make a new template, or a new version of ${kept.name}?`,
          needed: true,
          fixed: true,
          options: [
            { label: `A new version of ${kept.name}`, recommended: blank },
            { label: 'A new template, alongside it', recommended: !blank },
          ],
        }
        const card: QuestionsCard = { type: 'questions', questions: [q], lastWord: flow === 'upload' ? 'Next' : 'Next' }
        ask(r, 'group-questions', card, { group: g.id, kind: 'existing' })
        steps.push(step('template', `Matched ${kept.name}, which you keep`))
        return { steps, text: [...lead, countLine([q], 'build it')].join('\n\n'), card, made: [] }
      }
    }
    // 2. which wording, where grouped files differ (upload-group-and-name.r.the-wording-question-in-upload, extract-group-and-ask.r.the-wording-question)
    if (g.items.length > 1 && !g.wording && !(flow === 'extract' && /recent|newest|most agreed|majority/i.test(r.note))) {
      const q: CardQuestion =
        flow === 'upload'
          ? { id: 'wording', card: 'which-wording', question: `Where the grouped files differ, which wording should ${g.name} keep?`, options: [{ label: 'What most of them say', recommended: true }, { label: 'The newest file' }, { label: 'Market standard' }] }
          : {
              id: 'wording',
              card: 'which-wording',
              question: `Where the signed versions differ, which wording should ${g.name} keep?`,
              options: [{ label: 'What most of them agreed', recommended: true }, { label: 'The most recently signed' }, { label: 'Market standard' }],
            }
      const card: QuestionsCard = { type: 'questions', questions: [q], lastWord: 'Next' }
      ask(r, 'group-questions', card, { group: g.id, kind: 'wording' })
      const n = g.items.length
      const plan =
        flow === 'extract'
          ? [
              `Here is my plan for **${g.name}**:`,
              '',
              '**Kept from your signed contracts**',
              `- Parties, Services, Fees and payment — in all ${n} contracts`,
              `- Liability — in ${n} of ${n}; the cap differs`,
              `- Term and renewal — in ${Math.max(1, n - 1)} of ${n}`,
              '- Governing law — in none of them — standard for this type',
              '',
              '**To decide (asked next)**',
              `- ${q.question}`,
              '',
              `What most of them agreed: 12 months of fees — ${Math.max(2, n - 1)} of ${n} contracts. Market standard — 3 of 4 samples.`,
            ]
          : [`What most of them say: ${Math.max(2, n - 1)} of ${n} files agree on the liability cap and the notice period.`]
      steps.push(step('think', 'Compared the wording', `${n} ${flow === 'extract' ? 'contracts' : 'files'} differ in 2 places`))
      return { steps, text: [...lead, ...plan, '', countLine([q], 'build it')].join('\n'), card, made: [], suggest: ['Go with your recommendations'] }
    }
    // 3. a note that needs research: how to go on (upload-group-and-name.r.a-note-that-needs-research-asks-how-to-go-on)
    if (flow === 'upload' && NEEDS_RESEARCH.test(r.note) && !g.howToGoOn) {
      const what = /gdpr/i.test(r.note) ? 'the data clauses against GDPR' : r.note.replace(/^(please )?(make sure|check)\s*/i, '').replace(/\.$/, '') || 'what you asked'
      const q: CardQuestion = {
        id: 'how-to-go-on',
        card: 'how-to-go-on-after-research',
        question: `I checked ${what} and found 3 changes to suggest. How should I go on?`,
        needed: true,
        options: [
          { label: 'Keep the file as it is, list my suggestions' },
          { label: 'Apply my suggestions', recommended: true },
          { label: "I'll make the changes myself" },
          { label: 'Only replace the placeholders' },
        ],
      }
      const card: QuestionsCard = { type: 'questions', questions: [q], lastWord: 'Next' }
      ask(r, 'group-questions', card, { group: g.id, kind: 'how-to-go-on' })
      steps.push(step('web', 'Read GDPR Articles 28 and 32', 'eur-lex.europa.eu, read today'))
      const sugg = ['- Clause 7 lets the processor appoint sub-processors with no notice. Article 28(2) needs prior written authorisation.', '- No breach notice time is set. Add one, such as 48 hours.', '- Clause 14 refers to the 2010 transfer clauses, replaced in 2021.']
      return { steps, text: [...lead, `${g.name}: my suggestions, from GDPR Articles 28 and 32 (read today):`, ...sugg, '', countLine([q], 'build it')].join('\n'), card, made: [] }
    }
  }
  // 4. the blanks card, one group per template (upload-group-and-name.r.the-order-after-build-these)
  const pending = groups.filter((g) => g.into !== 'stop' && !g.blanks)
  if (pending.length) {
    const bc: BlanksCard = {
      type: 'blanks',
      groups: pending.map((g) => {
        const first = g.items[0]!
        const others = g.items.slice(1).map((i) => i.party).filter(Boolean)
        const rows = blanksFor(first, flow === 'extract' ? others : [])
        // "Keep governing law as a field" ticks governing law (upload-group-and-name.r.the-note-is-followed-where-it-can-be)
        if (/governing law as a field/i.test(r.note)) for (const x of rows) if (x.key === 'governing_law') x.ticked = true
        return { id: g.id, template: g.name, rows: rows.map((x) => ({ id: x.key, value: x.value, name: x.name, ticked: x.ticked, count: x.count > 1 ? x.count : undefined, more: x.more, marked: x.marked })) }
      }),
    }
    ask(r, 'blanks', bc)
    const rows = bc.groups.flatMap((x) => x.rows)
    const found = rows.filter((x) => x.marked).length
    steps.push(step('edit', 'Found blanks', `${found} already marked · ${rows.length - found} more suggested`))
    const intro = flow === 'upload' && pending.length === 1 ? (pending[0]!.items[0]!.shape === 'blank' ? `${pending[0]!.name} is a ${typeLabel(pending[0]!.type)}. ${found} blanks are already marked.` : `Nothing is marked as a blank yet, and I'd turn ${rows.filter((x) => x.ticked).length} details into fields.`) : ''
    return { steps, text: [...lead, intro, beforeBlanks(rows)].filter(Boolean).join('\n\n'), card: bc, made: [] }
  }
  return buildGroups(r, flow, steps, lead)
}

/** Builds every template of the confirmed grouping, one step each, then the reply (upload-build-and-reply, extract-build-and-reply). */
function buildGroups(r: Run, flow: 'upload' | 'extract', steps: TraceStep[], lead: string[]): ChatTurn {
  // a kept template archived or deleted while the cards were open takes nothing at the save: it is left as it
  // is, and Clavia says why and asks again, before anything is built
  // (legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved)
  for (const g of r.groups!) {
    if (g.into !== 'version' || !g.keptId) continue
    const kept = store().templates.find((t) => t.id === g.keptId)
    if (!kept || kept.deleted || kept.status === 'archived') return stopOrNew(r, g, `${kept?.name ?? g.name} is no longer available.`)
  }
  const made: string[] = []
  const versioned: string[] = []
  const lines: string[] = [...lead]
  for (const g of r.groups!) {
    if (g.into === 'stop') continue
    const written: Record<string, string> = {}
    for (const b of g.blanks ?? []) if (!b.ticked) written[b.id] = b.value
    const c = compose(g.type, written)
    const fields = c.fields.map((f) => ({ ...f, name: g.blanks?.find((b) => b.id === f.key)?.name ?? f.name }))
    // rows added on the card (+ Add a placeholder) become fields too
    for (const b of g.blanks ?? []) if (b.ticked && !fields.some((f) => f.key === b.id) && b.id.startsWith('add-')) fields.push({ key: b.id.replace(/-/g, '_'), name: b.name, example: b.value })
    if (g.into === 'version' && g.keptId) {
      const v = takeVersionInto(r, g.keptId, c.blocks, fields)
      steps.push(step('template', `Saved a new version of ${need(g.keptId).name} in its draft`, `${fields.length} fields`))
      versioned.push(need(g.keptId).name)
      made.push(g.keptId)
      void v
      continue
    }
    const t = makeDraft(r, {
      name: g.name,
      type: g.type,
      blocks: c.blocks,
      fields,
      description: r.note || `${flow === 'upload' ? 'Uploaded' : 'Extracted'} from ${g.items.map((i) => i.file.name).join(', ')}`,
      language: g.language,
      jurisdiction: g.jurisdiction,
      from: flow === 'extract' ? plural(g.items.length, 'signed contract') : g.items[0]!.file.name,
    })
    made.push(t.id)
    steps.push(step('edit', flow === 'upload' ? `Made ${t.name}` : `Built ${t.name} from ${plural(g.items.length, 'contract')}`, `${t.fields.length} fields`))
  }
  steps.push(step('think', 'Checked the drafts', flow === 'upload' ? '2 things to look at' : 'nothing to fix'))
  const names = made.map((id) => need(id).name)
  const stopped = r.groups!.filter((g) => g.into === 'stop')
  if (flow === 'upload') {
    if (!made.length) lines.push('Nothing was made.')
    else if (versioned.length) lines.push(`Made ${plural(made.length, 'template')}; ${versioned[0]} is a new version in its draft.`)
    else lines.push(made.length === 1 ? `Made ${names[0]} as a draft.` : `Made ${made.length} templates as drafts.`)
    // the note: what it applied and what it could not (upload-group-and-name.r.the-reply-says-what-the-note-did)
    if (r.note) {
      const did: string[] = []
      if (/governing law as a field/i.test(r.note)) did.push('I kept governing law as a field.')
      if (NEEDS_RESEARCH.test(r.note)) {
        const how = r.groups!.find((g) => g.howToGoOn)?.howToGoOn
        did.push(how === 'Apply my suggestions' ? 'I applied my 3 suggestions from the GDPR check.' : how ? `I went on as you chose: ${how.toLowerCase()}.` : '')
      }
      lines.push(did.filter(Boolean).length ? did.filter(Boolean).join(' ') : `I couldn't apply "${r.note}" to the wording; I kept the files as they are.`)
    }
    for (const g of r.groups!)
      for (const i of g.items) {
        const title = g.name
        if (i.scan) lines.push(`${title}: a scan, read with text recognition. Check the wording.`)
        else if (i.pdf) lines.push(`${title}: a PDF. Check the formatting came across.`)
        if (i.shape === 'filled') lines.push(`${title}: filled in. Its names, dates and amounts are suggested as fields.`)
        if (i.tracked) lines.push(`${title}: it had tracked changes. I used the text with every change accepted.`)
      }
    for (const i of r.items!.filter((x) => x.out)) lines.push(sayLeftOut(i, 'upload'))
    for (const g of stopped) lines.push(`Nothing was made for ${g.name}.`)
    lines.push('**Things to look at:** No clause on sub-processors, which DPAs usually have (3 of 4 samples). · The notice clause names no address for notices (market samples).')
    lines.push('Tell me what to change, and publish it when it reads right.')
  } else {
    lines.push(made.length === 1 ? `Built ${names[0]} as a draft.` : made.length ? `Built ${made.length} templates as drafts.` : 'Nothing was built.')
    for (const g of r.groups!) {
      if (g.into === 'stop' || g.items.length < 2) continue
      const how = g.wording && g.wording !== 'What most of them agreed' ? g.wording.toLowerCase() : 'what most of them agreed'
      const others = g.items.map((i) => i.party).filter(Boolean)
      lines.push(`Where the signed versions of ${g.name} differed, I kept ${how}:\n- Liability cap: 12 months of fees (${Math.max(2, g.items.length - 1)} of ${g.items.length} contracts). ${others[others.length - 1] ?? 'One contract'} had 24 months.\n- Notice period: 30 days (${Math.max(2, g.items.length - 1)} of ${g.items.length}). ${others[0] ?? 'One contract'} had 60 days.`)
    }
    const out = r.items!.filter((x) => x.out)
    if (out.length) lines.push(`Left out: ${out.map((i) => `${i.file.name} (${LEFT_OUT_WORDS[i.out!].replace(/\.$/, '')})`).join(', ')}.`)
    for (const g of stopped) lines.push(`Nothing was made for ${g.name}.`)
    lines.push('Certificate pages, signature images and envelope ids were removed.')
    lines.push('It is a draft. Tell me what to change, and publish it when it reads right.')
  }
  settle(r)
  return { steps, text: lines.join('\n\n'), made, open: made[0] }
}

/** None usable: nothing is made (upload-build-and-reply.r.nothing-usable-makes-nothing, extract-check-the-contracts.r.nothing-usable-builds-nothing). */
function noneUsable(r: Run, steps: TraceStep[]): ChatTurn {
  settle(r)
  return { steps, text: ['None of the files could be used:', ...r.items!.map((i) => `- ${i.file.name}: ${LEFT_OUT_WORDS[i.out ?? 'unreadable'].replace(/\.$/, '')}`)].join('\n'), made: [] }
}

/**
 * legal-template.start-uploading: Upload Templates dialog → Upload. Reads each file and its type, groups them, and
 * asks with the grouping card when there is more than one file; one file goes straight to the blanks card.
 */
export async function startUploading(files: ChatFile[], note = '', opts: { chatId?: string } = {}): Promise<ChatResult> {
  allow('describe')
  if (!files.length) throw new TemplateError('empty', 'Add a file first.', 'legal-template.start-uploading.r.upload-opens-a-chat')
  const r = newRun('upload', opts.chatId ?? uid('tpl-chat'), note, files, note.trim())
  r.items = files.map((f) => readFile(f, 'upload'))
  const steps = readFilesSteps(r, 'upload')
  if (r.items.every((i) => i.out)) {
    const turn = noneUsable(r, steps)
    await latency()
    return result(r, turn)
  }
  // the same document under two names makes one template (upload-sort-out-other-files.r.file-the-same-document-twice)
  r.groups = groupItems(r, 'upload')
  for (const g of r.groups) if (g.items.length > 1 && new Set(g.items.map((i) => i.title.toLowerCase())).size === 1) g.note = `${g.items[1]!.file.name} is the same as ${g.items[0]!.file.name}`
  let turn: ChatTurn
  if (files.length > 1) {
    steps.push(step('think', `Grouped them into ${plural(r.groups.length, 'template')}`))
    const card = groupingCard(r, 'upload')
    ask(r, 'grouping', card)
    turn = { steps, text: 'Nothing is built until you say so. Check what I would make, and what I left out.', card, made: [] }
  } else turn = nextGroupStep(r, 'upload', steps)
  await latency()
  return result(r, turn)
}

/**
 * legal-template.start-extracting: Extract from Signed Contracts → Continue in Chat. Checks each contract (signatures,
 * the other side's paper, amendments, gone from the Repository), then always shows the grouping card.
 */
export async function startExtracting(files: ChatFile[], note = '', opts: { chatId?: string } = {}): Promise<ChatResult> {
  allow('describe')
  if (!files.length) throw new TemplateError('empty', 'Add a signed contract first.', 'legal-template.start-extracting.r.continue-in-chat-opens-a-chat')
  const r = newRun('extract', opts.chatId ?? uid('tpl-chat'), note, files, note.trim())
  r.items = files.map((f) => {
    const i = readFile(f, 'extract')
    // a Repository contract is taken as signed and not checked again; one deleted since it was picked is left out
    if (f.source === 'repository') {
      if (f.repositoryId && (repoGone.has(f.repositoryId) || !REPOSITORY_SAMPLE.some((x) => x.id === f.repositoryId))) i.out = 'gone'
      else if (i.out === 'not-signed') i.out = undefined
      const doc = REPOSITORY_SAMPLE.find((x) => x.id === f.repositoryId)
      if (doc && !i.party) i.party = doc.party
    }
    return i
  })
  r.groups = groupItems(r, 'extract')
  const steps = readFilesSteps(r, 'extract')
  if (r.note) steps[0] = step('think', 'Read your note', /recent|newest|most agreed|majority/i.test(r.note) ? 'wording settled' : undefined)
  if (r.items.every((i) => i.out)) {
    const turn = noneUsable(r, steps)
    await latency()
    return result(r, turn)
  }
  steps.push(step('think', `Grouped them into ${plural(r.groups.length, 'template')}`))
  const card = groupingCard(r, 'extract')
  ask(r, 'grouping', card)
  await latency()
  return result(r, { steps, text: 'I build nothing until you check this. Bring back anything I left out that you want used.', card, made: [] })
}

function groupingAnswer(r: Run, a: Extract<CardAnswer, { type: 'grouping' }>): ChatTurn {
  const flow = r.flow as 'upload' | 'extract'
  if (a.action === 'bring-back') {
    const i = r.items!.find((x) => x.file.name === a.file)
    if (!i || !i.out || !BRING_BACK[i.out]) return { steps: [], text: `${a.file} can't be brought back.`, card: r.card, made: [] }
    if (i.out === 'amendment') {
      // Choose contract: which contract the amendment changes
      const q: CardQuestion = { id: 'contract', card: 'which-part', question: `Which contract does ${i.file.name} change?`, needed: true, fixed: true, options: r.items!.filter((x) => !x.out && !x.amendment).map((x) => ({ label: x.party || x.file.name })) }
      const card: QuestionsCard = { type: 'questions', questions: [q], lastWord: 'Submit' }
      ask(r, 'choose-contract', card, { file: i.file.name })
      return { steps: [], text: 'Say which contract it changes, and I will read the two together.', card, made: [] }
    }
    i.out = undefined
    r.broughtBack.push(i.file.name)
    r.groups = groupItems(r, flow)
    const card = groupingCard(r, flow)
    ask(r, 'grouping', card)
    return { steps: [step('think', `Grouped them into ${plural(r.groups.length, 'template')}`)], text: `${i.file.name} is back in.`, card, made: [] }
  }
  settle(r)
  if (!r.groups!.length) return noneUsable(r, [])
  return nextGroupStep(r, flow, [], [])
}

function groupQuestionAnswer(r: Run, answers: Record<string, string | null>): ChatTurn {
  const flow = r.flow as 'upload' | 'extract'
  const g = r.groups!.find((x) => x.id === r.ctx?.group)!
  const kind = r.ctx?.kind
  const card = r.card as QuestionsCard
  const q = card.questions[0]!
  const a = answers[q.id] ?? null
  if (q.needed && a == null) return { steps: [], text: 'I need this one before I can build it.', card, made: [] }
  settle(r)
  if (kind === 'existing') {
    if (a?.startsWith('A new version')) {
      const kept = store().templates.find((t) => t.id === g.keptId)
      if (!kept || kept.deleted || kept.status === 'archived') return stopOrNew(r, g, `${kept?.name ?? g.name} is no longer available.`)
      // the permission check (take-a-new-version-from-a-file.r.the-permission-check)
      if (!mayChangeRole(kept, viewerNow().person)) {
        const pq: CardQuestion = { id: 'permission', card: 'permission', question: `You can't edit ${kept.name}. Ask ${personName(store(), kept.owner)} to add you as an Editor, or make this a new template instead.`, needed: true, fixed: true, options: [{ label: 'Make a new template' }, { label: 'Stop here' }] }
        const pc: QuestionsCard = { type: 'questions', questions: [pq], lastWord: 'Next' }
        ask(r, 'group-questions', pc, { group: g.id, kind: 'stop-or-new' })
        return { steps: [], text: '', card: pc, made: [] }
      }
      // unpublished changes in the kept draft: ask before replacing them (take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes)
      if (hasUnpublishedChanges(kept)) {
        const who = latestVersion(kept)?.askedBy ?? kept.owner
        const uq: CardQuestion = {
          id: 'unpublished',
          card: 'unpublished-changes',
          question: `${kept.name}'s draft has changes ${personName(store(), who)} made that are not published yet. Replace them with this file's wording?`,
          needed: true,
          fixed: true,
          options: [{ label: "Yes, replace them with the file's wording" }, { label: 'No, keep their changes' }],
        }
        const uc: QuestionsCard = { type: 'questions', questions: [uq], lastWord: 'Next' }
        ask(r, 'group-questions', uc, { group: g.id, kind: 'unpublished' })
        return { steps: [], text: '', card: uc, made: [] }
      }
      g.into = 'version'
    } else g.into = 'new'
  } else if (kind === 'unpublished') {
    if (a?.startsWith('Yes')) g.into = 'version'
    else return stopOrNew(r, g, 'I put nothing into the draft; the unpublished changes stay.')
  } else if (kind === 'stop-or-new') {
    if (a === 'Stop here') {
      g.into = 'stop'
      return nextGroupStep(r, flow, [], [`Nothing was made for ${g.name}.`])
    }
    g.into = 'new'
    g.keptId = undefined
  } else if (kind === 'wording') g.wording = a ?? (flow === 'upload' ? 'What most of them say' : 'What most of them agreed')
  else if (kind === 'how-to-go-on') g.howToGoOn = a ?? 'Apply my suggestions'
  return nextGroupStep(r, flow)
}

function stopOrNew(r: Run, g: Group, why: string): ChatTurn {
  const q: CardQuestion = { id: 'stop-or-new', card: 'permission', question: `${why} Make a new template instead?`, needed: true, fixed: true, options: [{ label: 'Make a new template' }, { label: 'Stop here' }] }
  const card: QuestionsCard = { type: 'questions', questions: [q], lastWord: 'Next' }
  ask(r, 'group-questions', card, { group: g.id, kind: 'stop-or-new' })
  return { steps: [], text: why, card, made: [] }
}

/** A new version goes into the kept template's draft, saved as a version made by Clavia; owner, share and conversation stay. */
function takeVersionInto(r: Run, keptId: string, blocks: TemplateBlock[], fields: TemplateField[]): number {
  // the right was checked on the card (mayChangeRole); Word mode does not stop it (take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word)
  need(keptId)
  store().edit(keptId, (x) => {
    x.blocks = blocks.map((b, i) => ({ ...b, id: `b${i + 1}-${Date.now().toString(36)}` }))
    x.fields = fields
  })
  void r
  return saveClaviaVersion(keptId)
}

/**
 * legal-template.take-a-new-version-from-a-file: a file becomes a new version of a kept template — its wording goes
 * into that template's draft at once (synced into an open Word file), saved as a version made by Clavia.
 * Refuses who may not change it, an archived or gone template, and a draft holding unpublished changes unless
 * `replaceUnpublished` (asked on the card first).
 */
export async function takeANewVersionFromAFile(id: string, file: ChatFile, opts: { replaceUnpublished?: boolean } = {}): Promise<{ reply: string; version: number }> {
  allow('take-a-new-version-from-a-file')
  const t = store().templates.find((x) => x.id === id && !x.deleted)
  if (!t || t.status === 'archived') throw new TemplateError('not-found', `${t?.name ?? 'That template'} is no longer available`, 'legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved')
  if (!can('update', t, { ...viewerNow(), settings: { ...viewerNow().settings, templateEditMode: 'clavia' } }))
    throw new TemplateError('not-allowed', `You can't edit ${t.name}. Ask ${personName(store(), t.owner)} to add you as an Editor, or make this a new template instead.`, 'legal-template.take-a-new-version-from-a-file.r.the-permission-check')
  if (hasUnpublishedChanges(t) && !opts.replaceUnpublished)
    throw new TemplateError('busy', `${t.name}'s draft has changes not published yet. Say whether the file's wording replaces them.`, 'legal-template.take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes')
  const i = readFile(file, 'upload')
  const c = compose(i.type === 'other' ? t.type : i.type, {})
  store().edit(id, (x) => {
    x.blocks = c.blocks.map((b, k) => ({ ...b, id: `b${k + 1}-${Date.now().toString(36)}` }))
    x.fields = c.fields
  })
  const version = saveClaviaVersion(id)
  await latency()
  const word = t.editorFile?.openedBy.length ? ` It is synced into the Word file ${nameList(t.editorFile.openedBy.map((u) => personName(store(), u)))} has open.` : ''
  return { reply: `Saved a new version of ${t.name} in its draft (v${version}).${word} Saved in the draft, not yet published.`, version }
}

/* ================================================================== answers and typed turns */

/** The person's answer to the waiting card (chat-thread.ask): the flow goes on from it. */
export async function answerTemplateCard(chatId: string, answer: CardAnswer): Promise<ChatTurn> {
  const r = runOf(chatId)
  if (!r.card) throw new TemplateError('already-settled', 'That card was already answered.', 'conv.template-drafting.r.leaving-the-chat-loses-nothing')
  if (r.flow !== 'edit') allow('describe')
  if (r.preset && answer.type === 'questions' && r.card.type === 'questions') {
    // the answers "Go with your recommendations" already gave go with the rest
    answer = { type: 'questions', answers: { ...r.preset.answers, ...answer.answers } }
    r.card = { ...r.card, questions: [...r.preset.questions, ...r.card.questions] }
  }
  r.preset = undefined
  let turn: ChatTurn
  if (answer.type === 'grouping') turn = groupingAnswer(r, answer)
  else if (answer.type === 'blanks') {
    settle(r)
    if (r.flow === 'describe') {
      r.d!.blanks = answer.groups[0]?.rows ?? []
      r.d!.blanksDone = true
      turn = describeDraft(r)
    } else {
      for (const g of r.groups!) {
        const sent = answer.groups.find((x) => x.id === g.id)
        if (sent) g.blanks = sent.rows
      }
      const ticked = answer.groups.reduce((n, g) => n + g.rows.filter((x) => x.ticked).length, 0)
      turn = nextGroupStep(r, r.flow as 'upload' | 'extract', [step('edit', `Applied ${plural(ticked, 'placeholder')}`)])
    }
  } else if (r.waits === 'choose-contract') {
    const file = r.ctx!.file!
    const pick = answer.answers.contract
    settle(r)
    const i = r.items!.find((x) => x.file.name === file)!
    const main = r.items!.find((x) => (x.party || x.file.name) === pick)
    i.out = undefined
    if (main) i.party = main.party
    r.groups = groupItems(r, 'extract')
    const card = groupingCard(r, 'extract')
    ask(r, 'grouping', card)
    turn = { steps: [], text: `I'll read ${file} with ${pick}.`, card, made: [] }
  } else if (r.waits && EDIT_WAITS.has(r.waits)) turn = editAnswer(r, answer.answers)
  else if (r.flow === 'describe') turn = describeAnswer(r, answer.answers)
  else turn = groupQuestionAnswer(r, answer.answers)
  await latency()
  return turn
}

/** The cards a change to a made template asks with (Edit with Chat, Rework), in any flow's chat. */
const EDIT_WAITS = new Set<Waits>(['which-part', 'replace-field', 'whose-words', 'translate-label', 'country', 'language', 'which-language', 'clause'])

const GO_WITH = /^go with (your|the) recommendations\.?$/i
const ASKS_A_TEMPLATE = /\b(make|create|draft|build|start|need)\b.*\b(another|second|new|a|an)\b.*\btemplate\b|\banother template\b|\btemplate for\b/i

/**
 * Something typed in a template flow's chat (not a card's answer): "Go with your recommendations", a typed skip,
 * a second template asked for, or — once a template is made — a change to the template beside the chat.
 */
export async function sendInTemplateChat(chatId: string, text: string, besideId?: string, files: ChatFile[] = []): Promise<ChatTurn> {
  const r = runs.get(chatId)
  const said = text.trim()
  for (const f of files) if (!fileKindOf(f.name)) throw new TemplateError('empty', 'Only PDF, DOC or DOCX files can be added', 'legal-template.describe-name-and-use-files.r.only-pdf-doc-docx')
  if (r?.card?.type === 'questions') {
    const card = r.card
    if (GO_WITH.test(said)) {
      // conv.template-drafting.r.go-with-your-recommendations: still asks what has no safe default
      const answers: Record<string, string | null> = {}
      for (const q of card.questions) answers[q.id] = recommendedOf(q)
      const open = card.questions.filter((q) => q.needed && !recommendedOf(q))
      if (open.length) {
        const rest: QuestionsCard = { ...card, questions: open }
        r.preset = { questions: card.questions.filter((q) => !open.includes(q)), answers }
        r.card = rest
        await latency()
        return { steps: [], text: countLine(open), card: rest, made: [] }
      }
      return answerTemplateCard(chatId, { type: 'questions', answers })
    }
    if (/^skip\.?$/i.test(said)) {
      if (card.questions.some((q) => q.needed)) {
        await latency()
        return { steps: [], text: 'I need this one before I can draft it.', card, made: [] }
      }
      return answerTemplateCard(chatId, { type: 'questions', answers: Object.fromEntries(card.questions.map((q) => [q.id, null])) })
    }
  }
  if (r?.card) {
    // a typed change of plan while a card waits: noted, the card stays (conv.template-drafting.r.the-plan-is-a-chat-message)
    await latency()
    return { steps: [step('think', 'Read what you said', 'noted in the plan')], text: `Noted: ${said}. Answer the card when you are ready, and I'll draft it with that.`, card: r.card, made: [] }
  }
  // another document asked for in words ("now make a supplier MSA"), not a change to a part of this one
  const anotherDocument = (made: string) =>
    /^(now |and |also |then )?(make|create|draft|build|start|write)\b/i.test(said) && !/\b(clause|section|field|paragraph|wording|it|this|cap|term)\b/i.test(said) && !!typeFromWords(said) && typeFromWords(said) !== need(made).type
  if (r && r.flow === 'describe' && r.made.length && (ASKS_A_TEMPLATE.test(said) || anotherDocument(r.made[0]!))) {
    // legal-template.start-describing.r.one-template-per-chat
    await latency()
    return { steps: [], text: 'For another template, please start a new chat.', made: [] }
  }
  const target = besideId ?? r?.made[0]
  if (!target) {
    if (r?.flow === 'describe') {
      r.ask = said
      r.files = [...r.files, ...files]
      const turn = startDescribe(r)
      await latency()
      return turn
    }
    await latency()
    return { steps: [], text: 'There is no template beside this chat to change.', made: [] }
  }
  return startEditingWithChat(target, said, chatId, files)
}

/* ================================================================== Edit with Chat */

/**
 * Who may send in a template's conversation, as the server's rights say for a template the server read (the page's
 * rightsSay 'edit-with-chat'), set by the chat screen that read them; a template only the store holds keeps who.ts
 * (legal-template.start-editing-with-chat.r.who-may-send).
 */
const serverSends = new Map<string, boolean>()
export function setServerMaySend(templateId: string, may: boolean | undefined) {
  if (may === undefined) serverSends.delete(templateId)
  else serverSends.set(templateId, may)
}
const maySend = (t: Template) => serverSends.get(t.id) ?? can('edit-with-chat', t, viewerNow())


const sectionOf = (blocks: TemplateBlock[], i: number): string => {
  for (let k = i; k >= 0; k--) if ('h' in blocks[k]!) return (blocks[k] as { h: string }).h
  return 'the opening'
}
/** Headings whose name the ask mentions. */
function sectionsNamed(t: Template, words: string): { h: string; i: number }[] {
  const w = words.toLowerCase()
  return t.blocks.flatMap((b, i) => ('h' in b && b.h && w.includes(b.h.toLowerCase().split(' ')[0]!) ? [{ h: b.h, i }] : []))
}
const paragraphsOf = (t: Template, hi: number) => {
  const out: number[] = []
  for (let k = hi + 1; k < t.blocks.length && !('h' in t.blocks[k]!); k++) out.push(k)
  return out
}
const fieldNamed = (t: Template, words: string) => {
  const w = words.toLowerCase()
  return [...t.fields].sort((a, b) => b.name.length - a.name.length).find((f) => w.includes(f.name.toLowerCase()) || w.includes(`[${f.name.toLowerCase()}]`))
}
const savedLine = (t: Template, editor: boolean, afterDrafting = false) =>
  afterDrafting && editor ? 'It is a draft, and the owner or a Legal Admin can publish it.' : 'Saved in the draft, not yet published.'

/** Records the draft before a change, for Undo (legal-template.edit-with-chat-answer-other-asks.r.ask-undo). */
function remember(r: Run | undefined, t: Template, section: string) {
  if (!r) return
  r.last = { templateId: t.id, before: { blocks: structuredClone(t.blocks), fields: structuredClone(t.fields), name: t.name }, after: [], section }
}
const afterChange = (r: Run | undefined, id: string) => {
  if (r?.last && r.last.templateId === id) r.last.after = structuredClone(need(id).blocks)
}

function editRun(chatId: string | undefined, t: Template): Run | undefined {
  if (!chatId) return undefined
  const r = runs.get(chatId) ?? newRun('edit', chatId, '', [])
  if (!r.made.includes(t.id) && t.chatId === chatId) r.made.push(t.id)
  return r
}

/** Words for an ask Clavia never does (conv.template-drafting.r.never-publishes-or-manages-a-template). */
function neverDoes(t: Template, said: string): string | undefined {
  const owner = personName(store(), t.owner)
  const manager = viewerNow().person && (t.owner === viewerNow().person!.id || viewerNow().person!.actor === 'legal-admin')
  if (/\bpublish\b/i.test(said)) return manager ? 'Use Publish above the template when it reads right.' : `Only ${owner} or a Legal Admin can publish this template.`
  if (/\b(approval|approve)\b/i.test(said)) return 'Templates have no approval step yet.'
  if (/\b(archive|delete|remove the template|restore)\b/i.test(said) && !/\b(section|clause|field|paragraph)\b/i.test(said)) return `Only ${owner} or a Legal Admin can do that, from the template's menu.`
  if (/\bclone\b/i.test(said)) return "Use Clone in the template's menu."
  if (/\bshare\b|\badd (\w+ )?as (an )?(editor|commenter)\b/i.test(said)) return 'Use Share to add people.'
  if (/\bowner\b/i.test(said)) return "A template's owner can't be changed."
  if (/\bstatus\b|\bmark (it )?as (published|draft|archived)\b/i.test(said)) return "Status changes are made from the template's status, not in this chat."
  return undefined
}

const SCOPE = /\badd (a |an )?(\w+[\w -]*?) (clause|section)\b|\bwhat'?s missing\b|\bwhat is missing\b|\bfor (germany|france|india|delaware|new york|another (country|jurisdiction))\b|\b(work|version) for\b|\btranslat|\b(german|french|spanish) version\b|\bbilingual\b|\bbeside the english\b|\bvariant\b/i

/**
 * legal-template.start-editing-with-chat: an ask sent in the template's conversation. A small change (B10.3) is
 * made in the draft at once and saved as a new version made by Clavia, not in use until Publish; a change of scope
 * goes to startReworkingWithChat; an unclear ask is asked on the question card. In Word mode this is how content
 * changes, synced live into an open Word file.
 */
export async function startEditingWithChat(id: string, askText: string, chatId?: string, files: ChatFile[] = []): Promise<ChatTurn> {
  const t = need(id)
  if (t.status === 'archived') throw new TemplateError('read-only', 'This template is archived. Restore it to a draft to change it.', 'legal-template.edit-with-chat-land-the-change.r.an-archived-template-takes-no-change')
  // Word mode does not stop the chat: it is how content changes in Clavia (edit-with-chat-land-the-change.r.works-in-both-edit-modes)
  if (!maySend(t)) throw new TemplateError('not-allowed', 'You can comment on this template but not change it.', 'legal-template.start-editing-with-chat.r.who-may-send')
  const said = askText.trim()
  if (!said && !files.length) throw new TemplateError('empty', 'Say what to change.', 'legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood')
  for (const f of files) if (!fileKindOf(f.name)) throw new TemplateError('empty', 'Only PDF, DOC or DOCX files can be added', 'legal-template.describe-name-and-use-files.r.only-pdf-doc-docx')
  const r = editRun(chatId, t)
  // the first message links a new empty chat to the template (feat.template-edit-with-chat.scope.open)
  if (chatId && !t.chatId) store().update(id, { chatId })
  const turn = files.length && !neverDoes(t, said) ? fileWordingTurn(r, t, said, files) : SCOPE.test(said) ? reworkTurn(r, t, said) : editTurn(r, t, said)
  await latency()
  return turn
}

function wordSync(t: Template): string {
  const open = need(t.id).editorFile?.openedBy ?? []
  return open.length ? ` It is synced into the Word file ${nameList(open.map((u) => personName(store(), u)))} has open.` : ''
}

/** Lands a change: a new version, the place lit, the reply ending (edit-with-chat-land-the-change). */
function landed(r: Run | undefined, t: Template, text: string, lit?: string, afterDrafting = false): ChatTurn {
  afterChange(r, t.id)
  // "Read <name>", "Found <section or field>", "Changed N paragraphs" (edit-with-chat-land-the-change.r.the-working-steps-of-edit)
  const before = r?.last?.templateId === t.id ? new Set(r.last.before.blocks.map(textOf)) : undefined
  const changed = before ? Math.max(1, need(t.id).blocks.filter((b) => !before.has(textOf(b))).length) : 1
  const found = r?.last?.templateId === t.id ? r.last.section : undefined
  const version = saveClaviaVersion(t.id)
  const editor = !(t.owner === store().me || viewerNow().person?.actor === 'legal-admin')
  return {
    steps: [step('template', `Read ${t.name}`), ...(found ? [step('think', `Found ${found}`)] : []), step('edit', `Changed ${plural(changed, 'paragraph')}`, `saved v${version}`)],
    text: `${text}${wordSync(t)}\n\n${savedLine(t, editor, afterDrafting)}`,
    made: [t.id],
    open: t.id,
    lit,
    version,
  }
}

function editTurn(r: Run | undefined, t: Template, said: string): ChatTurn {
  const never = neverDoes(t, said)
  if (never) return { steps: [step('template', `Read ${t.name}`)], text: never, made: [] }
  if (/\b(draft one|make a document|fill (it|this) (in|out)|for (a|the) deal|create (a|the) contract)\b/i.test(said))
    return { steps: [], text: "This chat changes the template. To make a document from it, use Use Template once it's published.", made: [] }
  if (/^(review|summari[sz]e|redline|negotiate)\b/i.test(said)) return { steps: [], text: `This chat changes the ${t.name} template. For that, start a new chat.`, made: [] }

  // several changes in one message (edit-with-chat-answer-other-asks.r.ask-several-changes)
  const parts = said.split(/;|\n|\.\s+(?=[A-Z])/).map((x) => x.trim()).filter(Boolean)
  if (parts.length > 1) {
    remember(r, t, 'several places')
    const lines: string[] = []
    for (const p of parts) {
      const one = applySmall(r, need(t.id), p)
      lines.push(one ? one.text : `I couldn't tell what to change in "${p}".`)
    }
    return landed(r, need(t.id), lines.map((l) => `- ${l}`).join('\n'))
  }

  if (/^(undo|put (it|that) back|revert)/i.test(said)) return undo(r, t)
  // a question: answered, nothing changes (edit-with-chat-answer-other-asks.r.ask-a-question-about-the-template)
  if (/\?$/.test(said) || /^(what|where|how|which|does|is|do)\b/i.test(said)) {
    const hit = sectionsNamed(t, said)[0] ?? (fieldNamed(t, said) ? { h: sectionOf(t.blocks, t.blocks.findIndex((b) => textOf(b).includes(`{{${fieldNamed(t, said)!.key}}}`))), i: t.blocks.findIndex((b) => textOf(b).includes(`{{${fieldNamed(t, said)!.key}}}`)) } : undefined)
    if (!hit) return { steps: [step('template', `Read ${t.name}`)], text: "I couldn't find that in the template. Say which clause or field you mean.", made: [] }
    const para = t.blocks[paragraphsOf(t, hit.i)[0] ?? hit.i]!
    return { steps: [step('template', `Read ${t.name}`), step('think', `Found ${hit.h}`)], text: `It is in **${hit.h}**: “${textOf(para).replace(/\{\{(\w+)\}\}/g, (_, k: string) => `[${t.fields.find((f) => f.key === k)?.name ?? k}]`)}”`, made: [t.id], open: t.id, lit: para.id }
  }

  // remove a field: ask what stands instead (edit-with-chat-change-wording-and-fields.r.ask-remove-a-field)
  const rmField = /\b(remove|delete|drop)\b.*\bfield\b/i.test(said) ? fieldNamed(t, said) : undefined
  if (rmField) {
    const q: CardQuestion = { id: 'replace', card: 'replace-a-field', question: `What should stand where [${rmField.name}] was?`, needed: true, options: [{ label: 'Its name as plain text' }, { label: "Remove the sentence it's in" }] }
    const card: QuestionsCard = { type: 'questions', questions: [q], lastWord: 'Submit' }
    if (r) ask(r, 'replace-field', card, { template: t.id, field: rmField.key })
    return { steps: [step('template', `Read ${t.name}`), step('think', `Found [${rmField.name}]`)], text: 'One question before I change it.', card, made: [] }
  }
  // set a detail; a new language asks translate or only the label (edit-with-chat-answer-other-asks.r.ask-change-a-detail)
  const lang = /\b(set|change|make) (the )?language( to)?\b/i.test(said) ? languageFrom(said) : undefined
  if (lang && lang !== t.language) {
    const q: CardQuestion = { id: 'translate', card: 'translate-or-only-the-label', question: `The wording is in ${t.language || 'English'}. Translate it into ${lang}, make it bilingual, or only change the label?`, needed: true, fixed: true, options: [{ label: `Translate it into ${lang}` }, { label: 'Make it bilingual' }, { label: 'Only change the label' }] }
    const card: QuestionsCard = { type: 'questions', questions: [q], lastWord: 'Submit' }
    if (r) ask(r, 'translate-label', card, { template: t.id, language: lang })
    return { steps: [step('template', `Read ${t.name}`)], text: 'One question before I change it.', card, made: [] }
  }

  remember(r, t, 'the template')
  const one = applySmall(r, t, said)
  if (one?.card) {
    if (r) ask(r, 'which-part', one.card, { template: t.id, ask: said })
    return { steps: [step('template', `Read ${t.name}`)], text: 'One question before I change it.', card: one.card, made: [] }
  }
  if (!one) {
    if (r) r.last = undefined
    return { steps: [step('template', `Read ${t.name}`)], text: "I couldn't tell what to change. Say which clause or field, and what it should say.", made: [], suggest: [`Reword the ${textOf(t.blocks.find((b) => 'h' in b) ?? { h: 'first' })} section`, 'Add a field for the notice address', 'What does the governing law say?'] }
  }
  if (one.refused) {
    if (r) r.last = undefined
    return { steps: [step('template', `Read ${t.name}`)], text: one.text, made: [] }
  }
  if (r?.last) r.last.section = one.section ?? r.last.section
  return landed(r, need(t.id), one.text, one.lit)
}

/** One B10.3 change, made in the draft; undefined when not understood. */
function applySmall(r: Run | undefined, t: Template, said: string, sectionHint?: string): { text: string; lit?: string; section?: string; card?: QuestionsCard; refused?: boolean } | undefined {
  void r
  const id = t.id
  // rename the template (edit-with-chat-change-wording-and-fields.r.ask-rename-the-template)
  const rn = /\b(?:rename|call)(?: the template| it| this)?(?: to)? ["“]?([^"”]+?)["”]?\.?$/i.exec(said)
  if (rn && !/\bfield\b|\[/.test(said)) {
    const name = rn[1]!.trim()
    if (t.status === 'published' && !nameIsFree(name, id)) return { text: `${name} is already a published template's name. Pick another.`, refused: true }
    store().update(id, { name })
    return { text: `Renamed to **${name}**.`, section: 'the name' }
  }
  // rename a field
  const rf = /rename (?:the )?\[?([^\]]+?)\]?(?: field)? to \[?([^\]]+?)\]?\.?$/i.exec(said)
  if (rf) {
    const f = fieldNamed(t, rf[1]!)
    if (!f) return undefined
    const places = t.blocks.reduce((n, b) => n + textOf(b).split(`{{${f.key}}}`).length - 1, 0)
    store().edit(id, (x) => void (x.fields = x.fields.map((y) => (y.key === f.key ? { ...y, name: rf[2]!.trim() } : y))))
    return { text: `Renamed [${f.name}] to [${rf[2]!.trim()}] in ${plural(places, 'place')}.`, section: f.name }
  }
  // add a field
  const af = /add (?:a )?field (?:for|called) (?:the )?(.+?)\.?$/i.exec(said)
  if (af) {
    const name = cap(af[1]!.trim())
    const key = name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'field'
    const hit = sectionsNamed(t, said)[0] ?? sectionsNamed(t, name)[0]
    const pi = hit ? (paragraphsOf(t, hit.i)[0] ?? 1) : t.blocks.findIndex((b) => 'p' in b)
    const blockId = t.blocks[pi]?.id
    store().edit(id, (x) => {
      const b = x.blocks[pi]
      if (b && 'p' in b) b.p = `${b.p.replace(/\.$/, '')}, at {{${key}}}.`
      if (!x.fields.some((f) => f.key === key)) x.fields.push({ key, name, example: '' })
    })
    return { text: `Added **[${name}]** in **${sectionOf(need(id).blocks, pi)}**.`, lit: blockId, section: sectionOf(need(id).blocks, pi) }
  }
  // turn written text into a field
  const tf = /make (?:the )?["“]?(.+?)["”]? (?:a|into a) field|turn ["“]?(.+?)["”]? into a field/i.exec(said)
  if (tf) {
    const raw = (tf[1] ?? tf[2] ?? '').replace(/ to pay$/, '').trim()
    const re = new RegExp(raw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi')
    const places = t.blocks.reduce((n, b) => n + (textOf(b).match(re)?.length ?? 0), 0)
    if (!places) return undefined
    const name = cap(raw.replace(/^\d+\s*/, '').replace(/days?/, 'days')) || 'New field'
    const key = name.toLowerCase().replace(/[^a-z0-9]+/g, '_')
    store().edit(id, (x) => {
      x.blocks = x.blocks.map((b) => ('p' in b ? { ...b, p: b.p.replace(re, `{{${key}}}`) } : b))
      x.fields.push({ key, name, example: raw })
    })
    return { text: `**[${name}]** now stands where ${raw} was, in ${plural(places, 'place')}.`, section: name }
  }
  // write a value in
  const wv = /write ["“]?(.+?)["”]? into (?:the )?(.+?)\.?$/i.exec(said)
  if (wv) {
    const f = fieldNamed(t, wv[2]!)
    if (!f) return undefined
    store().edit(id, (x) => {
      x.blocks = x.blocks.map((b) => ('p' in b ? { ...b, p: b.p.split(`{{${f.key}}}`).join(wv[1]!) } : b))
      x.fields = x.fields.filter((y) => y.key !== f.key)
    })
    return { text: `${f.name} now reads ${wv[1]}; the field is gone.`, section: f.name }
  }
  // remove a section
  const rs = /(?:remove|delete|drop) (?:the )?(.+?)(?: section| clause)\.?$/i.exec(said)
  if (rs) {
    const hits = sectionsNamed(t, rs[1]!)
    if (hits.length !== 1) return hits.length ? { text: '', card: whichPart(hits.map((h) => h.h)) } : undefined
    const hit = hits[0]!
    const paras = paragraphsOf(t, hit.i)
    const removed = [hit.i, ...paras]
    const keys = new Set(paras.flatMap((k) => [...textOf(t.blocks[k]!).matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]!)))
    store().edit(id, (x) => {
      x.blocks = x.blocks.filter((_, i) => !removed.includes(i))
      const left = x.blocks.map(textOf).join('\n')
      x.fields = x.fields.filter((f) => !keys.has(f.key) || left.includes(`{{${f.key}}}`))
    })
    const gone = [...keys].filter((k) => !need(id).blocks.map(textOf).join('\n').includes(`{{${k}}}`)).map((k) => `[${t.fields.find((f) => f.key === k)?.name ?? k}]`)
    return { text: `Removed **${hit.h}** and its ${plural(paras.length, 'paragraph')}.${gone.length ? ` ${nameList(gone)} ${gone.length === 1 ? 'was' : 'were'} only used there and ${gone.length === 1 ? 'is' : 'are'} removed too.` : ''}`, section: hit.h }
  }
  // move a section
  const mv = /move (?:the )?(.+?)(?: section)? (?:after|below) (?:the )?(.+?)(?: section)?\.?$/i.exec(said)
  if (mv) {
    const a = sectionsNamed(t, mv[1]!)[0]
    const b = sectionsNamed(t, mv[2]!)[0]
    if (!a || !b || a.i === b.i) return undefined
    const chunk = [a.i, ...paragraphsOf(t, a.i)]
    store().edit(id, (x) => {
      const moving = chunk.map((i) => x.blocks[i]!)
      const rest = x.blocks.filter((_, i) => !chunk.includes(i))
      const at = rest.findIndex((y) => 'h' in y && y.h === b.h)
      let end = at + 1
      while (end < rest.length && !('h' in rest[end]!)) end++
      rest.splice(end, 0, ...moving)
      x.blocks = rest
    })
    return { text: `Moved **${a.h}** after **${b.h}**.`, lit: t.blocks[a.i]!.id, section: a.h }
  }
  // set a detail (Type, Language as label, Jurisdiction, Placeholder style)
  const typeSet = /\b(?:set|change|make) (?:the )?type(?: to)? (.+?)\.?$/i.exec(said)
  if (typeSet) {
    const ty = typeFromWords(typeSet[1]!) ?? 'other'
    store().update(id, { type: ty })
    logActivity(id, 'detail-changed', { detail: 'type', value: typeLabel(ty) })
    return { text: `Type set to ${typeLabel(ty)}.`, section: 'Type' }
  }
  const jur = /\b(?:set|change) (?:the )?jurisdiction(?: to)? (.+?)\.?$/i.exec(said)
  if (jur) {
    const j = jurisdictionFrom(jur[1]!) ?? jur[1]!
    store().update(id, { jurisdiction: j })
    logActivity(id, 'detail-changed', { detail: 'jurisdiction', value: j })
    return { text: `Jurisdiction set to ${j}.`, section: 'Jurisdiction' }
  }
  // change a written value ("make the cap 24 months")
  const cv = /\b(?:make|change|set) (?:the )?(.+?) (?:to )?(\d+ (?:months?|days?|years?|hours?))/i.exec(said)
  if (cv) {
    const hit = sectionHint ? sectionsNamed(t, sectionHint)[0] : (sectionsNamed(t, cv[1]!)[0] ?? sectionsNamed(t, said)[0])
    const unit = cv[2]!.split(' ')[1]!.replace(/s$/, '')
    const re = new RegExp(`\\b(\\d+|one|two|three|four|five|six|twelve|eighteen|twenty-four)[- ](${unit}s?)\\b`, 'i')
    if (!hit) {
      // the place it names is not in the template: ask which section holds it, never guess (edit-with-chat-answer-other-asks.r.ask-not-understood)
      const holding = t.blocks.flatMap((b, i) => ('h' in b && paragraphsOf(t, i).some((k) => re.test(textOf(t.blocks[k]!))) ? [b.h] : []))
      return holding.length ? { text: '', card: whichPart(holding) } : undefined
    }
    const pi = paragraphsOf(t, hit.i).find((i) => re.test(textOf(t.blocks[i]!)))
    if (pi == null) return undefined
    store().edit(id, (x) => {
      const b = x.blocks[pi]!
      if ('p' in b) b.p = b.p.replace(re, cv[2]!)
    })
    return { text: `${hit.h} now reads ${cv[2]}.`, lit: t.blocks[pi]!.id, section: hit.h }
  }
  // reword a clause (edit-with-chat-change-wording-and-fields.r.ask-reword-a-clause)
  if (/\b(reword|rewrite|make|shorten|simplify|tighten|soften|strengthen|change)\b/i.test(said)) {
    const hits = sectionHint ? sectionsNamed(t, sectionHint) : sectionsNamed(t, said)
    if (hits.length !== 1) return hits.length > 1 || /\b(clause|section)\b/i.test(said) ? { text: '', card: whichPart((hits.length ? hits : t.blocks.flatMap((b, i) => ('h' in b ? [{ h: b.h, i }] : [])).slice(0, 4)).map((h) => h.h)) } : undefined
    const hit = hits[0]!
    const pi = paragraphsOf(t, hit.i)[0]
    if (pi == null) return undefined
    // CANNED rewording: the real agent writes the clause; this keeps the meaning and marks the change
    const before = textOf(t.blocks[pi]!)
    let after = before
    let summary = 'reworded as you asked'
    if (/mutual/i.test(said)) {
      after = before.replace(/\b(the Recipient|the Receiving Party|the Supplier|the Customer)\b/g, 'each party').replace(/\b(the Discloser|the Disclosing Party)\b/g, 'the other party')
      summary = 'both sides now owe the same duty'
    } else if (/shorten|simplify|tighten/i.test(said)) {
      after = `${before.split(/(?<=\.)\s/)[0]!}`
      summary = 'cut to its first sentence'
    }
    if (after === before) after = `${before.replace(/\.$/, '')}, as agreed in writing between the parties.`
    store().edit(id, (x) => {
      const b = x.blocks[pi]!
      if ('p' in b) b.p = after
    })
    return { text: `Changed **${hit.h}**: ${summary}.`, lit: t.blocks[pi]!.id, section: hit.h }
  }
  return undefined
}

/** The template's own field for the other party, or a new [Counterparty] one. */
function partyField(t: Template): TemplateField {
  return t.fields.find((f) => /^(customer|counterparty|supplier|client|other party)$/i.test(f.name)) ?? t.fields.find((f) => f.key === 'counterparty') ?? { key: 'counterparty', name: 'Counterparty', example: '' }
}

/**
 * Use a file's wording (legal-template.edit-with-chat-answer-other-asks.r.ask-use-a-files-wording): the file attached
 * to the message is read (PDF, DOC or DOCX), only the clause asked for is taken, its deal values become fields, and the
 * reply reads as for a reword, or as for an added clause when the template has no such clause. Saved as a new
 * version made by Clavia, like every change.
 */
function fileWordingTurn(r: Run | undefined, t: Template, said: string, files: ChatFile[], sectionHint?: string): ChatTurn {
  // an edit reads the one file attached to the message (start-editing-with-chat.k.read-cap)
  // PM: several files on one message: the first is read, and the reply says so
  const file = files[0]!
  const read = readFile(file, 'describe')
  const steps = [step('template', `Read ${t.name}`), step('read', `Read ${file.name}`)]
  if (read.out === 'unreadable' || read.out === 'password') {
    // PM: an unreadable file in Edit with Chat says so, as Describe does, and changes nothing
    return { steps, text: `${file.name} could not be read. Nothing was changed.`, made: [] }
  }
  const extra = files.length > 1 ? ` I read only ${file.name}: send the others one at a time.` : ''
  const hits = sectionHint ? sectionsNamed(t, sectionHint) : sectionsNamed(t, said)
  const named = /\b(?:the |its |their )?([a-z][\w -]*?) (?:clause|section)\b/i.exec(said)?.[1]?.replace(/^(use|take|copy|put in|add)\s+(the\s+)?/i, '').trim()
  if (!hits.length && !named) {
    // which part of the file: asked, never guessed (edit-with-chat-answer-other-asks.r.ask-not-understood)
    const card = whichPart(t.blocks.flatMap((b) => ('h' in b && b.h && !/signature|parties/i.test(b.h) ? [b.h] : [])))
    if (r) ask(r, 'which-part', card, { template: t.id, ask: said, file: file.name })
    return { steps, text: 'One question before I change it.', card, made: [] }
  }
  if (hits.length > 1) {
    const card = whichPart(hits.map((h) => h.h))
    if (r) ask(r, 'which-part', card, { template: t.id, ask: said, file: file.name })
    return { steps, text: 'One question before I change it.', card, made: [] }
  }
  const field = partyField(t)
  const party = partyOfFile(read)
  // the file's deal values become fields (conv.template-drafting.r.never-keeps-deal-values)
  const asField = (text: string) => (party ? text.split(party).join(`{{${field.key}}}`) : text)
  const addField = (x: Template) => {
    if (!x.fields.some((f) => f.key === field.key)) x.fields.push({ key: field.key, name: field.name, example: '' })
  }
  const hit = hits[0]
  const fieldLine = party ? ` ${party} is now [${field.name}].` : ''
  if (hit) {
    const wording = asField(clauseOfFile(read, hit.h))
    const paras = paragraphsOf(t, hit.i)
    remember(r, t, hit.h)
    const blockId = paras.length ? t.blocks[paras[0]!]!.id : uid('b')
    store().edit(t.id, (x) => {
      const first = paras[0]
      if (first == null) x.blocks.splice(hit.i + 1, 0, { id: blockId, p: wording })
      else {
        x.blocks[first] = { ...x.blocks[first]!, p: wording } as TemplateBlock
        x.blocks = x.blocks.filter((_, i) => !paras.slice(1).includes(i))
      }
      addField(x)
    })
    if (r?.last) r.last.section = hit.h
    const turn = landed(r, need(t.id), `Changed **${hit.h}**: it now reads as in ${file.name}.${fieldLine}${extra}`, blockId)
    return { ...turn, steps: [steps[1]!, ...turn.steps] }
  }
  // the template has no such clause: it is added, and the reply reads as for an added clause
  // PM: where a clause taken from a file goes when the template has none (before Governing law or Signatures, as Rework adds one)
  const topic = cap(named!)
  const blockId = uid('b')
  remember(r, t, topic)
  store().edit(t.id, (x) => {
    let at = x.blocks.findIndex((b) => 'h' in b && /governing law|signature/i.test(b.h))
    if (at < 0) at = x.blocks.length
    x.blocks.splice(at, 0, { id: uid('b'), h: topic }, { id: blockId, p: asField(clauseOfFile(read, topic)) })
    addField(x)
  })
  const turn = landed(r, need(t.id), `Added **${topic}**, from ${file.name}.${fieldLine} Read it before it's published.${extra}`, blockId)
  return { ...turn, steps: [steps[1]!, ...turn.steps] }
}

function whichPart(names: string[]): QuestionsCard {
  return { type: 'questions', lastWord: 'Submit', questions: [{ id: 'part', card: 'which-part', question: 'Which section do you mean?', needed: true, options: names.slice(0, 4).map((label) => ({ label })) }] }
}

function undo(r: Run | undefined, t: Template): ChatTurn {
  const last = r?.last
  if (!last || last.templateId !== t.id) return { steps: [], text: 'There is nothing of mine to put back.', made: [] }
  // someone changed those paragraphs since: whose words stay (edit-with-chat-answer-other-asks.r.ask-undo)
  if (last.after.length && JSON.stringify(last.after.map(textOf)) !== JSON.stringify(t.blocks.map(textOf))) {
    const who = personName(store(), [...store().activity].find((a) => a.templateId === t.id && a.who !== 'clavia' && a.who !== store().me)?.who ?? t.owner)
    const q: CardQuestion = { id: 'whose', card: 'whose-words', question: `${who} changed ${last.section} since. Which should stay?`, needed: true, fixed: true, options: [{ label: 'Their words', recommended: true }, { label: 'The version before my change' }] }
    const card: QuestionsCard = { type: 'questions', questions: [q], lastWord: 'Submit' }
    ask(r!, 'whose-words', card, { template: t.id })
    return { steps: [step('template', `Read ${t.name}`)], text: 'One question before I put it back.', card, made: [] }
  }
  store().edit(t.id, (x) => {
    x.blocks = structuredClone(last.before.blocks)
    x.fields = structuredClone(last.before.fields)
    x.name = last.before.name
  })
  r!.last = undefined
  return landed(undefined, need(t.id), `Put back ${last.section} as it was.`)
}

function editAnswer(r: Run, answers: Record<string, string | null>): ChatTurn {
  const card = r.card as QuestionsCard
  const q = card.questions[0]!
  const a = answers[q.id] ?? null
  if (q.needed && a == null) return { steps: [], text: 'I need this one before I can change it.', card, made: [] }
  const ctx = r.ctx ?? {}
  const waits = r.waits
  settle(r)
  const t = need(ctx.template ?? r.made[0]!)
  allow('edit-with-chat', t)
  switch (waits) {
    case 'which-part': {
      if (ctx.file) return fileWordingTurn(r, t, ctx.ask ?? '', [{ name: ctx.file }], a!)
      remember(r, t, a!)
      const one = applySmall(r, t, ctx.ask ?? '', a!)
      if (!one || one.card) return { steps: [], text: "I couldn't tell what to change. Say which clause or field, and what it should say.", made: [] }
      return landed(r, need(t.id), one.text, one.lit)
    }
    case 'replace-field': {
      const f = t.fields.find((x) => x.key === ctx.field)!
      remember(r, t, f.name)
      store().edit(t.id, (x) => {
        if (a === "Remove the sentence it's in") x.blocks = x.blocks.map((b) => ('p' in b ? { ...b, p: b.p.split(/(?<=\.)\s/).filter((s) => !s.includes(`{{${f.key}}}`)).join(' ') } : b)).filter((b) => textOf(b) !== '' || 'h' in b)
        else x.blocks = x.blocks.map((b) => ('p' in b ? { ...b, p: b.p.split(`{{${f.key}}}`).join(a === 'Its name as plain text' ? f.name.toLowerCase() : a!) } : b))
        x.fields = x.fields.filter((y) => y.key !== f.key)
      })
      logActivity(t.id, 'field-deleted', { who: 'clavia', value: f.name })
      return landed(r, need(t.id), `Removed [${f.name}]; ${a === "Remove the sentence it's in" ? 'the sentence it was in is gone' : `“${a === 'Its name as plain text' ? f.name.toLowerCase() : a}” stands in its place`}.`)
    }
    case 'whose-words': {
      if (a === 'Their words') return { steps: [], text: `I left ${r.last?.section ?? 'it'} as they wrote it; nothing changed.`, made: [] }
      const last = r.last!
      store().edit(t.id, (x) => {
        x.blocks = structuredClone(last.before.blocks)
        x.fields = structuredClone(last.before.fields)
      })
      r.last = undefined
      return landed(undefined, need(t.id), `Put back ${last.section} as it was.`)
    }
    case 'translate-label': {
      const lang = ctx.language!
      if (a === 'Only change the label') {
        store().update(t.id, { language: lang })
        logActivity(t.id, 'detail-changed', { detail: 'language', value: lang })
        return landed(r, need(t.id), `Language set to ${lang}. The wording stays in ${t.language || 'English'}.`)
      }
      return translateInto(r, t, lang, a === 'Make it bilingual', true)
    }
    case 'country':
    case 'language':
    case 'which-language':
    case 'clause':
      return reworkAnswer(r, t, waits, a!, ctx)
    default:
      return { steps: [], text: "I couldn't tell what to change. Say which clause or field, and what it should say.", made: [] }
  }
}

/* ================================================================== Rework (a change of scope) */

/**
 * legal-template.start-reworking-with-chat: an ask that changes the scope — add a clause or section, what is missing,
 * another jurisdiction or country, translate or bilingual, a variant — runs all six steps on the part it touches
 * and asks its decisions on the card. Synced at once into a Word file someone has open.
 */
export async function startReworkingWithChat(id: string, askText: string, chatId?: string): Promise<ChatTurn> {
  const t = need(id)
  if (t.status === 'archived') throw new TemplateError('read-only', 'This template is archived. Restore it to a draft to change it.', 'legal-template.edit-with-chat-land-the-change.r.an-archived-template-takes-no-change')
  if (!maySend(t)) throw new TemplateError('not-allowed', 'You can comment on this template but not change it.', 'legal-template.start-editing-with-chat.r.who-may-send')
  const r = editRun(chatId, t)
  if (chatId && !t.chatId) store().update(id, { chatId })
  const turn = reworkTurn(r, t, askText.trim())
  await latency()
  return turn
}

function reworkTurn(r: Run | undefined, t: Template, said: string): ChatTurn {
  const research = [step('think', 'Worked out the case', 'a change of scope'), step('template', `Read ${t.name}`), step('web', 'Read 3 market samples')]
  // another jurisdiction or country: new or change first (start-reworking-with-chat.r.ask-another-jurisdiction)
  const country = /\bfor (germany|france|india|delaware|new york)\b|\bwork (in|for) (germany|france|india)\b/i.exec(said)
  if (country) {
    const place = cap((country[1] ?? country[3])!.toLowerCase()).replace('New york', 'New York')
    const q: CardQuestion = { id: 'country', card: 'new-or-change-for-a-country', question: `Make a new template for ${place}, or change this one?`, needed: true, fixed: true, options: [{ label: 'A new template', recommended: true }, { label: 'Change this one' }] }
    const card: QuestionsCard = { type: 'questions', questions: [q], lastWord: 'Submit' }
    if (r) ask(r, 'country', card, { template: t.id, place })
    return { steps: research, text: `A new template keeps ${t.name} as it is for its own jurisdiction, so it is Recommended.\n\n${countLine([q], 'start')}`, card, made: [] }
  }
  const lang = /\btranslat\w* (?:it )?(?:into )?(\w+)|\b(german|french|spanish) version\b|\badd (french|german|spanish) beside/i.exec(said)
  const bilingual = /\bbilingual\b|\bbeside the english\b/i.test(said)
  if (lang || bilingual) {
    const l = cap(((lang?.[1] ?? lang?.[2] ?? lang?.[3]) || languageFrom(said) || 'German').toLowerCase())
    const q: CardQuestion = { id: 'language', card: 'new-or-change-for-a-language', question: `A new template in ${l}, or change this one?`, needed: true, fixed: true, options: [{ label: 'A new template', recommended: true }, { label: 'Change this one' }] }
    const card: QuestionsCard = { type: 'questions', questions: [q], lastWord: 'Submit' }
    if (r) ask(r, 'language', card, { template: t.id, language: l, bilingual: bilingual ? 'yes' : '' })
    return { steps: research, text: `A new template keeps ${t.name} in ${t.language || 'English'} for the deals that use it.\n\n${countLine([q], 'start')}`, card, made: [] }
  }
  if (/what'?s missing|what is missing/i.test(said)) {
    const missing = ['Data protection', 'Notices', 'Assignment'].filter((h) => !t.blocks.some((b) => 'h' in b && b.h.toLowerCase().includes(h.toLowerCase())))
    return {
      steps: [...research, step('doc', `Read 12 signed ${TYPE_PLURAL[t.type]} in the Repository`)],
      text: missing.length ? `Compared with 3 market samples and your signed ${TYPE_PLURAL[t.type]}, ${t.name} has no ${nameList(missing.map((m) => `**${m}**`))} section. Nothing is changed; pick one below to add it.` : `${t.name} has every section the market samples have. Nothing is changed.`,
      made: [],
      suggest: missing.map((m) => `Add a ${m.toLowerCase()} clause`).slice(0, 3),
    }
  }
  const variant = /\bvariant (?:for )?(.+?)\.?$/i.exec(said)
  if (variant) {
    const who = variant[1]!.replace(/^(a|an|the)\s+/i, '')
    const src = need(t.id)
    const v = makeDraft(r ?? newRun('edit', uid('tpl-chat'), said, []), { name: `${src.name} (${who})`, type: src.type, blocks: structuredClone(src.blocks), fields: structuredClone(src.fields), description: `A variant of ${src.name} for ${who}`, language: src.language, jurisdiction: src.jurisdiction, from: src.name })
    return { steps: [...research, step('edit', `Made ${v.name}`, `${v.fields.length} fields`)], text: `Made ${v.name} as a draft, from ${src.name}. ${src.name} is left as it is.\n\nIt is a draft. Tell me what to change, and publish it when it reads right.`, made: [v.id], open: v.id }
  }
  // add a clause or section: its decisions on the card (start-reworking-with-chat.r.ask-add-a-clause)
  const add = /\badd (?:a |an )?(.+?) (?:clause|section)\b/i.exec(said)
  const topic = cap((add?.[1] ?? 'new').trim())
  const q: CardQuestion = {
    id: 'clause',
    card: 'positions',
    question: `What should the ${topic} clause say?`,
    options: [{ label: 'Market standard for this type', recommended: true }, { label: 'Protective of us' }, { label: 'Leave it as a field' }],
  }
  const card: QuestionsCard = { type: 'questions', questions: [q], lastWord: 'Submit' }
  if (r) ask(r, 'clause', card, { template: t.id, topic })
  return {
    steps: [...research, step('think', `Planned 1 section`)],
    text: `Here is my plan:\n\n**Added for ${t.name}**\n- ${topic} — 3 of 3 market samples have it\n\n**To decide (asked next)**\n- ${q.question}\n\nMarket standard: what all 3 market samples use.\n\n${countLine([q], 'add it')}`,
    card,
    made: [],
  }
}

function reworkAnswer(r: Run, t: Template, waits: Waits, a: string, ctx: Record<string, string>): ChatTurn {
  if (waits === 'clause') {
    const topic = ctx.topic ?? 'New'
    remember(r, t, topic)
    const key = topic.toLowerCase().replace(/[^a-z0-9]+/g, '_')
    const asField = a === 'Leave it as a field'
    const body = asField
      ? `{{${key}_terms}}`
      : a === 'Protective of us'
        ? `The other party may not ${topic.toLowerCase()} without our prior written consent, and bears any cost of doing so.`
        : `Each party may ${topic.toLowerCase()} on 30 days’ written notice, at its own cost, no more than once a year.`
    const blockId = uid('b')
    store().edit(t.id, (x) => {
      let at = x.blocks.findIndex((b) => 'h' in b && /governing law|signature/i.test(b.h))
      if (at < 0) at = x.blocks.length
      x.blocks.splice(at, 0, { id: uid('b'), h: topic }, { id: blockId, p: body })
      if (asField) x.fields.push({ key: `${key}_terms`, name: `${topic} terms`, example: '' })
    })
    return landed(r, need(t.id), `Added **${topic}**, with ${plural(asField ? 1 : 0, 'new field')}. Based on 3 market samples. Read it before it's published.`, blockId)
  }
  if (waits === 'country') {
    const place = ctx.place!
    const jurisdiction = jurisdictionFrom(place) ?? place
    if (a === 'A new template') {
      const src = need(t.id)
      const blocks = src.blocks.map((b) => ('p' in b ? { p: b.p.replace(/laws of [^.]+/i, `laws of ${place}`) } : { h: b.h }))
      const v = makeDraft(r, { name: `${src.name.replace(/\s*\(.*\)$/, '')} (${place})`, type: src.type, blocks, fields: structuredClone(src.fields.filter((f) => f.key !== 'governing_law')), description: `${src.name} for ${place}`, language: src.language, jurisdiction, from: src.name })
      return {
        steps: [step('web', `Read the law of ${place}`, 'read today'), step('edit', `Made ${v.name}`, `${v.fields.length} fields`), step('think', 'Checked the draft', 'nothing to fix')],
        text: `Made ${v.name} as a draft, based on ${src.name} v${versionNumber(src)}. ${src.name} is left as it is.\n\n**Changed for ${place}:** Governing law now reads the laws of ${place}.\n\n**Please check:** I could not confirm every local rule from an official source; check with local counsel in ${place}.\n\nIt is a draft. Tell me what to change, and publish it when it reads right.`,
        made: [v.id],
        open: v.id,
      }
    }
    remember(r, t, 'Governing law')
    store().edit(t.id, (x) => {
      x.jurisdiction = jurisdiction
      x.blocks = x.blocks.map((b) => ('p' in b ? { ...b, p: b.p.replace(/laws of [^.]+/i, `laws of ${place}`) } : b))
    })
    logActivity(t.id, 'detail-changed', { detail: 'jurisdiction', value: jurisdiction })
    const editor = !(t.owner === store().me || viewerNow().person?.actor === 'legal-admin')
    const turn = landed(r, need(t.id), `Changed ${t.name} for ${place}: governing law now reads the laws of ${place}, and its Jurisdiction is ${jurisdiction}. Check with local counsel in ${place}.`, undefined, true)
    if (!editor) turn.text = turn.text.replace('Saved in the draft, not yet published.', 'It is a draft. Saved in the draft, not yet published.')
    return turn
  }
  if (waits === 'language') {
    const l = ctx.language!
    if (ctx.bilingual) {
      const q: CardQuestion = { id: 'wins', card: 'which-language-wins', question: 'Which language wins if the two differ?', needed: true, fixed: true, options: [{ label: t.language || 'English' }, { label: l }] }
      const card: QuestionsCard = { type: 'questions', questions: [q], lastWord: 'Submit' }
      ask(r, 'which-language', card, { template: t.id, language: l, into: a })
      return { steps: [], text: 'One more question before I start.', card, made: [] }
    }
    return translateInto(r, t, l, false, a === 'Change this one')
  }
  if (waits === 'which-language') return translateInto(r, t, ctx.language!, true, ctx.into === 'Change this one', a)
  return { steps: [], text: "I couldn't tell what to change.", made: [] }
}

function translateInto(r: Run, t: Template, lang: string, bilingual: boolean, inPlace: boolean, wins?: string): ChatTurn {
  // CANNED translation: the real agent translates; here each paragraph is marked as the translated text
  const tr = (s: string) => `[${lang}] ${s}`
  const src = need(t.id)
  const blocks: TemplateBlock[] = bilingual ? src.blocks.flatMap((b): TemplateBlock[] => ('p' in b ? [{ p: b.p }, { p: tr(b.p) }] : [{ h: `${b.h} / ${tr(b.h)}` }])) : src.blocks.map((b) => ('p' in b ? { p: tr(b.p) } : { h: tr(b.h) }))
  if (bilingual && wins) blocks.push({ h: 'Language' }, { p: `This Agreement is made in ${src.language || 'English'} and ${lang}. If the two differ, the ${wins} text prevails.` })
  const text = `${bilingual ? `Made it bilingual, ${src.language || 'English'} and ${lang}` : `Translated into ${lang}`}: ${plural(sections(blocks), 'section')}. This is my translation, not a certified one; have a lawyer fluent in ${lang} check it.`
  if (inPlace) {
    remember(r, src, 'the wording')
    store().edit(t.id, (x) => {
      x.blocks = blocks.map((b) => ({ ...b, id: uid('b') }))
      x.language = bilingual ? `${x.language || 'English'} and ${lang}` : lang
    })
    return landed(r, need(t.id), text, undefined, true)
  }
  const v = makeDraft(r, { name: `${src.name.replace(/\s*\(.*\)$/, '')} (${lang})`, type: src.type, blocks, fields: structuredClone(src.fields), description: `${src.name} in ${lang}`, language: bilingual ? `${src.language || 'English'} and ${lang}` : lang, jurisdiction: src.jurisdiction, from: src.name })
  return { steps: [step('edit', `Made ${v.name}`, `${v.fields.length} fields`)], text: `${text}\n\nMade ${v.name} as a draft; ${src.name} is left as it is.\n\nIt is a draft. Tell me what to change, and publish it when it reads right.`, made: [v.id], open: v.id }
}
