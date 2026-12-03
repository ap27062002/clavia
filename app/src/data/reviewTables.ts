// Review Tables: every read and write the Review Tables screens need, answered from SAMPLE DATA.
//
// THERE IS NO BACKEND. Harshal Kotti decided on 2 Dec 2026 that the Review Tables UI is built now in
// six tickets (LB-1986..LB-1991 under LB-1985) with the backend HARD CODED in the app, so this module
// stands in for the store those screens call. It answers from app/src/data/reviewTablesSample.ts, keeps
// every change in memory for the session, and marks its own answers as sample data
// (`sample: true` on `ReviewTableListResult`, and `SAMPLE_DATA` in the sample module). Reloading the
// page starts again from the shipped sample.
//
// WHERE A LATER TICKET STOPS: the writes below are typed and hold their shape, and the ones the later
// screens own (columns, answers, comments, chat, templates, export) exist so those screens can be
// built on this in one place. A function whose own screen is another ticket throws
// `ReviewTablesNotYet` naming that ticket: it is never pretended to work. LB-1986 builds the list;
// LB-1987..LB-1991 build the question-first start page, the table itself, columns and answers, the
// chat, and sharing and export.
//
// The rules this answers from are in prd/part-10-review-tables: legal-review-table.r.who-sees-which-
// tables-on-the-list (what a person may see), .r.archived-tables-only-for-owner-and-legal-admins,
// .r.single-choice-menu-all-status-default, .r.opens-menu-search-box-owners-tables,
// .r.default-last-updated-newest-first, .r.every-column-heading-sorts-first-click,
// .r.matches-table-name-owner-name-upper and .r.the-source-column-lists-every-way.
//
// The shape the whole feature needs is declared here rather than in reviewTablesSample.ts, so a later
// ticket adds a function without touching the shipped sample.

import {
  createSampleStore,
  SAMPLE_CURRENT_USER,
  SAMPLE_DATA,
  SAMPLE_QUESTION_DOCUMENTS,
  SAMPLE_START_COLUMNS,
  SAMPLE_START_DOCUMENTS,
  type ReviewTableComment,
  type ReviewTableAnswer,
  type ReviewTableColumn,
  type ReviewTableHistoryRow,
  type ReviewTableInstruction,
  type ReviewTablePerson,
  type ReviewTableReading,
  type ReviewTableRecord,
  type ReviewTableRole,
  type ReviewTableRow,
  type ReviewTableShare,
  type ReviewTableSource,
  type ReviewTableStatus,
  type ReviewTableTemplate,
  type SampleStore,
} from './reviewTablesSample'

export {
  REVIEW_TABLE_SOURCES,
  SAMPLE_CURRENT_USER,
  SAMPLE_DATA,
  SAMPLE_PEOPLE,
  SAMPLE_TABLES,
  SAMPLE_TEMPLATES,
} from './reviewTablesSample'
export type {
  ReviewTableComment,
  ReviewTableAnswer,
  ReviewTableColumn,
  ReviewTableHistoryRow,
  ReviewTableInstruction,
  ReviewTablePerson,
  ReviewTableReading,
  ReviewTableRecord,
  ReviewTableRole,
  ReviewTableRow,
  ReviewTableShare,
  ReviewTableSource,
  ReviewTableStatus,
  ReviewTableTemplate,
}

/** Every answer from this module is sample data, with no backend behind it. */
export const REVIEW_TABLES_ARE_SAMPLE_DATA = SAMPLE_DATA

/** A screen this ticket does not build yet. The message names the ticket that does. */
export class ReviewTablesNotYet extends Error {
  constructor(what: string, ticket: string) {
    super(`${what} is built by ${ticket}, not by LB-1986.`)
    this.name = 'ReviewTablesNotYet'
  }
}

/* ── the store, in memory only ─────────────────────────────────────────────── */

let store: SampleStore = createSampleStore()
const listeners = new Set<() => void>()
let seq = 0
/** Bumped on every change, so a screen can tell that a read must run again. */
let version = 0

/** The store's version: changes whenever this module changes anything. */
export function reviewTablesVersion(): number {
  return version
}

/** Run `fn` whenever this module changes anything; returns the unsubscribe. */
export function watchReviewTables(fn: () => void): () => void {
  return subscribeReviewTables(fn)
}

/** A fresh id for a row the app makes, kept unique across the session. */
function nextId(prefix: string): string {
  seq += 1
  return `${prefix}-new-${seq}`
}

function changed(): void {
  version += 1
  for (const l of listeners) l()
}

/** Subscribe to every change this module makes; returns the unsubscribe. */
export function subscribeReviewTables(fn: () => void): () => void {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

/** Put the shipped sample back, for a test or a demo. */
export function resetReviewTables(): void {
  store = createSampleStore()
  seq = 0
  failNextRead = false
  changed()
}

/* ── the sample's own latency, and how a test reaches the error state ─────── */

/**
 * Sample latency, as the Templates api carries (app/src/clavia/templates/api/_shared.ts): an answer
 * that lands in the same tick never draws the list's loading state, and the book gives the list one
 * (legal-review-table.r.the-list-loads-as-the-intake-list-does). Tests set it to 0.
 */
let LATENCY_MS = 180
export const setReviewTablesLatency = (ms: number) => void (LATENCY_MS = ms)
const latency = () => new Promise<void>((r) => setTimeout(r, LATENCY_MS))

/**
 * There is no backend behind this module, so nothing can fail on its own. This is the one seam that
 * lets a test reach the screen's error state (screen.review-tables-list.k.piece-fails); it is off
 * unless a test turns it on.
 */
let failNextRead = false
export const setReviewTablesFailure = (on: boolean) => void (failNextRead = on)

/** The store as it stands, read-only. For a test that wants to see what a write did. */
export function reviewTablesStore(): Readonly<SampleStore> {
  return store
}

/** Who the sample says is signed in (a Legal Admin, so every table and every row menu item shows). */
export function sampleCurrentUser(): ReviewTablePerson {
  return { ...SAMPLE_CURRENT_USER }
}

/* ── who may do what (feat.review-table-access) ───────────────────────────── */

/** The role one person holds on one table, or null when they are not on it. */
export function roleOn(tableId: string, personId = store.meId): ReviewTableRole | null {
  const t = store.tables.find((x) => x.id === tableId)
  if (!t) return null
  if (t.ownerId === personId) return 'owner'
  const person = store.people.find((p) => p.id === personId)
  if (person?.legalAdmin) return 'legal-admin'
  const share = store.roles.find((r) => r.tableId === tableId && r.personId === personId)
  return share ? share.role : null
}

/** Whether the person may see the table on the list (legal-review-table.c.may-see). */
export function maySeeTable(tableId: string, personId = store.meId): boolean {
  const t = store.tables.find((x) => x.id === tableId)
  if (!t) return false
  const role = roleOn(tableId, personId)
  // while archived, only the owner and Legal Admins
  if (t.status === 'archived') return role === 'owner' || role === 'legal-admin'
  return role !== null
}

/**
 * Whether the person may add or remove documents and re-run a row
 * (legal-review-table.c.may-change-documents): the owner, a Legal Admin or Edit, never Review or
 * View. It is also who the list's "N new" mark shows to
 * (legal-review-table.r.watched-folder-marks-on-the-list).
 */
export function mayChangeDocuments(tableId: string, personId = store.meId): boolean {
  const role = roleOn(tableId, personId)
  return role === 'owner' || role === 'edit' || role === 'legal-admin'
}

/** Whether the person may open the table's row menu item `item`. */
export type RowMenuItem = 'open' | 'edit-with-chat' | 'duplicate' | 'archive' | 'restore' | 'delete'

export function mayUseRowItem(tableId: string, item: RowMenuItem, personId = store.meId): boolean {
  const t = store.tables.find((x) => x.id === tableId)
  const role = roleOn(tableId, personId)
  if (!t || role === null) return false
  switch (item) {
    case 'open':
      return true
    // Edit with Chat is for everyone but View, who has no chat (legal-review-table.c.may-use-the-chat)
    case 'edit-with-chat':
      return role !== 'view'
    // Duplicate: owner, Edit and Legal Admin, Active tables only
    case 'duplicate':
      return t.status === 'active' && (role === 'owner' || role === 'edit' || role === 'legal-admin')
    case 'archive':
      return t.status === 'active' && (role === 'owner' || role === 'legal-admin')
    case 'restore':
      return t.status === 'archived' && (role === 'owner' || role === 'legal-admin')
    case 'delete':
      return role === 'owner' || role === 'legal-admin'
  }
}

/* ── the list ─────────────────────────────────────────────────────────────── */

export type ReviewTableView = 'all' | 'active' | 'archived'

export const REVIEW_TABLE_VIEWS: ReviewTableView[] = ['all', 'active', 'archived']

export const REVIEW_TABLE_VIEW_LABEL: Record<ReviewTableView, string> = {
  all: 'All status',
  active: 'Active',
  archived: 'Archived',
}

export const REVIEW_TABLE_STATUS_LABEL: Record<ReviewTableStatus, string> = {
  active: 'Active',
  archived: 'Archived',
}

/** One row of the list, in the words the screen shows. */
export interface ReviewTableListRow {
  id: string
  name: string
  status: ReviewTableStatus
  statusLabel: string
  /** Every way the table's documents came in, in the order first used, such as "Repository, SharePoint". */
  source: string
  documents: number
  ownerId: string
  ownerName: string
  /** ISO instant; the list's default sort is Last updated, newest first. */
  lastUpdated: string
  /** The N new mark beside the name; 0 draws no mark. */
  newCount: number
}

export interface ReviewTableListCounts {
  all: number
  active: number
  archived: number
  /** How the Owner menu lists them, signed-in person first. */
  owners: { id: string; name: string; count: number }[]
}

export interface ReviewTableListResult {
  /** Every row this module answers from is made up: there is no backend behind it. */
  sample: true
  rows: ReviewTableListRow[]
  counts: ReviewTableListCounts
}

/** The Archived view is offered only to the owner of an archived table and to Legal Admins. */
export function maySeeArchived(personId = store.meId): boolean {
  const person = store.people.find((p) => p.id === personId)
  if (person?.legalAdmin) return true
  return store.tables.some((t) => t.status === 'archived' && t.ownerId === personId)
}

export interface ListReviewTablesArgs {
  view?: ReviewTableView
  /** The owners ticked in the Owner menu; several mean OR. */
  ownerIds?: string[]
  /** The words in the search box; matches the name and the owner's name, either case. */
  search?: string
  /** The Last updated window, or nothing. */
  lastUpdated?: 'this-week' | 'this-month' | 'past-3-months' | 'older' | null
  personId?: string
}

function inLastUpdatedWindow(iso: string, window: NonNullable<ListReviewTablesArgs['lastUpdated']>): boolean {
  const at = new Date(iso).getTime()
  const days = (Date.now() - at) / 86_400_000
  switch (window) {
    case 'this-week':
      return days <= 7
    case 'this-month':
      return days <= 31
    case 'past-3-months':
      return days <= 92
    case 'older':
      return days > 92
  }
}

export function reviewTableSourceWords(sources: ReviewTableSource[]): string {
  return sources.join(', ')
}

/**
 * The list, filtered and sorted: what the person may see, the status view, the Owner ticks, the Last
 * updated window and the search, all combined with AND (legal-review-table.r.multi-select-several-
 * ticks-mean-status). Rows come newest updated first.
 */
export async function listReviewTables(args: ListReviewTablesArgs = {}): Promise<ReviewTableListResult> {
  await latency()
  if (failNextRead) {
    failNextRead = false
    throw new Error('The sample data did not answer.')
  }
  const { view = 'all', ownerIds = [], search = '', lastUpdated = null, personId = store.meId } = args
  const nameOf = (id: string) => store.people.find((p) => p.id === id)?.name ?? ''
  const up = search.trim().toLowerCase()

  const visible = store.tables.filter((t) => maySeeTable(t.id, personId))
  const counts: ReviewTableListCounts = {
    all: visible.length,
    active: visible.filter((t) => t.status === 'active').length,
    archived: visible.filter((t) => t.status === 'archived').length,
    owners: [],
  }
  const countsByOwner = new Map<string, number>()
  for (const t of visible) countsByOwner.set(t.ownerId, (countsByOwner.get(t.ownerId) ?? 0) + 1)
  counts.owners = [...countsByOwner.entries()]
    .map(([id, count]) => ({ id, name: nameOf(id), count }))
    // the signed-in person first, the rest A to Z
    .sort((a, b) => (a.id === personId ? -1 : b.id === personId ? 1 : a.name.localeCompare(b.name)))

  const rows = visible
    .filter((t) => view === 'all' || t.status === view)
    .filter((t) => ownerIds.length === 0 || ownerIds.includes(t.ownerId))
    .filter((t) => !lastUpdated || inLastUpdatedWindow(t.lastUpdated, lastUpdated))
    .filter((t) => !up || `${t.name} ${nameOf(t.ownerId)}`.toLowerCase().includes(up))
    .sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated))
    .map((t) => ({
      id: t.id,
      name: t.name,
      status: t.status,
      statusLabel: REVIEW_TABLE_STATUS_LABEL[t.status],
      source: reviewTableSourceWords(t.sources),
      documents: t.documents,
      ownerId: t.ownerId,
      ownerName: nameOf(t.ownerId),
      lastUpdated: t.lastUpdated,
      newCount: t.newCount,
    }))

  return { sample: true, rows, counts }
}

/** One table, by id, for the page that opens it. */
export async function getReviewTable(tableId: string): Promise<ReviewTableRecord | null> {
  const t = store.tables.find((x) => x.id === tableId)
  return t ? { ...t, sources: [...t.sources] } : null
}

/* ── the tables later tickets build on ───────────────────────────────────── */

async function held<T>(work: () => T): Promise<T> {
  const v = work()
  changed()
  return v
}

/** Make a table. The question-first start page and the Create page are LB-1987. */
export async function createReviewTable(name: string, sources: ReviewTableSource[] = []): Promise<ReviewTableRecord> {
  return held(() => {
    const t: ReviewTableRecord = {
      id: nextId('rt'),
      name,
      status: 'active',
      ownerId: store.meId,
      documents: 0,
      sources: [...sources],
      lastUpdated: new Date().toISOString(),
      newCount: 0,
    }
    store.tables.unshift(t)
    store.history.push({ id: nextId('his'), tableId: t.id, actorId: store.meId, what: 'made the table', at: t.lastUpdated })
    return { ...t, sources: [...t.sources] }
  })
}

/** Rename a table; an empty name keeps the old one (legal-review-table.r.table-name-100-characters). */
export async function renameReviewTable(tableId: string, name: string): Promise<ReviewTableRecord | null> {
  return held(() => {
    const t = store.tables.find((x) => x.id === tableId)
    if (!t || !name.trim()) return null
    t.name = name.trim().slice(0, 100)
    touch(t.id, 'renamed the table')
    return { ...t, sources: [...t.sources] }
  })
}

/** Duplicate a table: a new Active one, with the copy added and the original kept. */
export async function duplicateReviewTable(tableId: string, personId = store.meId): Promise<ReviewTableRecord | null> {
  return held(() => {
    const from = store.tables.find((x) => x.id === tableId)
    // an archived table is not duplicated and no copy is made: its owner or a Legal Admin
    // restores it first and duplicates the Active table
    // (legal-review-table.duplicate.r.an-archived-table-is-restored-first). The list keeps
    // Duplicate off an archived row's menu (mayUseRowItem), so this is the store's own refusal.
    if (!from || from.status !== 'active') return null
    const copy: ReviewTableRecord = {
      ...from,
      id: nextId('rt'),
      name: `${from.name} (copy)`,
      status: 'active',
      ownerId: personId,
      newCount: 0,
      sources: [...from.sources],
      lastUpdated: new Date().toISOString(),
    }
    store.tables.splice(store.tables.indexOf(from) + 1, 0, copy)
    touch(copy.id, 'duplicated the table')
    return { ...copy, sources: [...copy.sources] }
  })
}

/** Archive a table: read only, seen only by its owner and Legal Admins. */
export async function archiveReviewTable(tableId: string): Promise<ReviewTableRecord | null> {
  return setStatus(tableId, 'archived', 'archived the table')
}

/** Restore an archived table: Active again, everyone's role back. */
export async function restoreReviewTable(tableId: string): Promise<ReviewTableRecord | null> {
  return setStatus(tableId, 'active', 'restored the table')
}

async function setStatus(
  tableId: string,
  status: ReviewTableStatus,
  what: string,
): Promise<ReviewTableRecord | null> {
  return held(() => {
    const t = store.tables.find((x) => x.id === tableId)
    if (!t) return null
    t.status = status
    touch(t.id, what)
    return { ...t, sources: [...t.sources] }
  })
}

/** Delete a table for good: it, its rows, answers, comments and history go. Its screen is LB-1988. */
export async function deleteReviewTable(tableId: string): Promise<boolean> {
  return held(() => {
    const at = store.tables.findIndex((x) => x.id === tableId)
    if (at < 0) return false
    store.tables.splice(at, 1)
    store.rows = store.rows.filter((r) => r.tableId !== tableId)
    store.answers = store.answers.filter((a) => a.tableId !== tableId)
    store.comments = store.comments.filter((c) => c.tableId !== tableId)
    store.history = store.history.filter((h) => h.tableId !== tableId)
    store.instructions = store.instructions.filter((i) => i.tableId !== tableId)
    store.columns = store.columns.filter((c) => c.tableId !== tableId)
    delete store.chatReplies[tableId]
    return true
  })
}

/* ── rows and documents ───────────────────────────────────────────────────── */

/** A table's documents and rows. The table screen is LB-1988. */
export async function listRows(tableId: string): Promise<ReviewTableRow[]> {
  return store.rows.filter((r) => r.tableId === tableId).map((r) => ({ ...r }))
}

/** Add a document as a row; its way in is added to the table's sources the first time it is used. */
export async function addRow(
  tableId: string,
  documentName: string,
  source: ReviewTableSource,
): Promise<ReviewTableRow | null> {
  return held(() => {
    const t = store.tables.find((x) => x.id === tableId)
    if (!t) return null
    const row: ReviewTableRow = { id: nextId('row'), tableId, documentId: nextId('doc') }
    store.documents.push({ id: row.documentId, tableId, name: documentName, source })
    store.rows.push(row)
    // the order first used decides the Source column; a way stays listed after its rows go
    if (!t.sources.includes(source)) t.sources.push(source)
    t.documents = store.rows.filter((r) => r.tableId === tableId).length
    touch(tableId, 'added a document')
    return { ...row }
  })
}

/** Remove a row from the table. The row's document stays where it came from. */
export async function removeRow(tableId: string, rowId: string): Promise<boolean> {
  return held(() => {
    const at = store.rows.findIndex((r) => r.tableId === tableId && r.id === rowId)
    if (at < 0) return false
    const [gone] = store.rows.splice(at, 1)
    if (gone) store.documents = store.documents.filter((d) => d.id !== gone.documentId)
    store.answers = store.answers.filter((a) => a.rowId !== rowId)
    const t = store.tables.find((x) => x.id === tableId)
    if (t) t.documents = store.rows.filter((r) => r.tableId === tableId).length
    touch(tableId, 'removed a row')
    return true
  })
}

/* ── columns ──────────────────────────────────────────────────────────────── */

export async function listColumns(tableId: string): Promise<ReviewTableColumn[]> {
  return store.columns.filter((c) => c.tableId === tableId).map((c) => ({ ...c }))
}

export async function addColumn(
  tableId: string,
  name: string,
  question: string,
  type: ReviewTableColumn['type'],
): Promise<ReviewTableColumn | null> {
  return held(() => {
    if (!store.tables.some((t) => t.id === tableId)) return null
    const column: ReviewTableColumn = { id: nextId('col'), tableId, name, question, type }
    store.columns.push(column)
    touch(tableId, 'added a column')
    return { ...column }
  })
}

export async function editColumn(
  tableId: string,
  columnId: string,
  patch: Partial<Pick<ReviewTableColumn, 'name' | 'question' | 'type'>>,
): Promise<ReviewTableColumn | null> {
  return held(() => {
    const c = store.columns.find((x) => x.tableId === tableId && x.id === columnId)
    if (!c) return null
    Object.assign(c, patch)
    touch(tableId, 'edited a column')
    return { ...c }
  })
}

export async function removeColumn(tableId: string, columnId: string): Promise<boolean> {
  return held(() => {
    const at = store.columns.findIndex((c) => c.tableId === tableId && c.id === columnId)
    if (at < 0) return false
    store.columns.splice(at, 1)
    store.answers = store.answers.filter((a) => a.columnId !== columnId)
    touch(tableId, 'removed a column')
    return true
  })
}

/** Move a column to a new place. The column menu offers no Move left / Move right (drag only). */
export async function moveColumn(tableId: string, columnId: string, toIndex: number): Promise<ReviewTableColumn[]> {
  return held(() => {
    const of = store.columns.filter((c) => c.tableId === tableId)
    const at = of.findIndex((c) => c.id === columnId)
    if (at < 0) return of.map((c) => ({ ...c }))
    const [moved] = of.splice(at, 1)
    if (moved) of.splice(Math.max(0, Math.min(toIndex, of.length)), 0, moved)
    store.columns = [...store.columns.filter((c) => c.tableId !== tableId), ...of]
    touch(tableId, 'moved a column')
    return of.map((c) => ({ ...c }))
  })
}

/* ── answers ──────────────────────────────────────────────────────────────── */

export async function listAnswers(tableId: string): Promise<ReviewTableAnswer[]> {
  return store.answers.filter((a) => a.tableId === tableId).map((a) => ({ ...a }))
}

export async function setAnswer(
  tableId: string,
  rowId: string,
  columnId: string,
  value: string,
): Promise<ReviewTableAnswer | null> {
  return held(() => {
    const found = store.answers.find((a) => a.tableId === tableId && a.rowId === rowId && a.columnId === columnId)
    if (found) {
      found.value = value
      touch(tableId, 'edited an answer')
      return { ...found }
    }
    const answer: ReviewTableAnswer = { id: nextId('ans'), tableId, rowId, columnId, value, verified: false, flagged: false }
    store.answers.push(answer)
    touch(tableId, 'edited an answer')
    return { ...answer }
  })
}

export async function verifyAnswer(tableId: string, answerId: string, verified = true): Promise<ReviewTableAnswer | null> {
  return held(() => {
    const a = store.answers.find((x) => x.tableId === tableId && x.id === answerId)
    if (!a) return null
    a.verified = verified
    touch(tableId, verified ? 'verified an answer' : 'unverified an answer')
    return { ...a }
  })
}

export async function flagAnswer(tableId: string, answerId: string, flagged = true): Promise<ReviewTableAnswer | null> {
  return held(() => {
    const a = store.answers.find((x) => x.tableId === tableId && x.id === answerId)
    if (!a) return null
    a.flagged = flagged
    touch(tableId, flagged ? 'flagged an answer' : 'unflagged an answer')
    return { ...a }
  })
}

/** Accept a re-run's reading, making it the answer (legal-review-answer.accept-rerun). */
export async function acceptRerun(tableId: string, answerId: string, value: string): Promise<ReviewTableAnswer | null> {
  return held(() => {
    const a = store.answers.find((x) => x.tableId === tableId && x.id === answerId)
    if (!a) return null
    a.value = value
    touch(tableId, 'accepted a new reading')
    return { ...a }
  })
}

/** Reject a re-run's reading: the answer and its verification stay. */
export async function rejectRerun(tableId: string, answerId: string): Promise<ReviewTableAnswer | null> {
  return held(() => {
    const a = store.answers.find((x) => x.tableId === tableId && x.id === answerId)
    if (!a) return null
    touch(tableId, 'rejected a new reading')
    return { ...a }
  })
}

/** Re-run one answer, or a whole column: a reading that goes to `stopped` here is the later ticket's. */
export async function rerunAnswer(tableId: string, answerId: string): Promise<ReviewTableReading | null> {
  return held(() => {
    const a = store.answers.find((x) => x.tableId === tableId && x.id === answerId)
    if (!a) return null
    const reading: ReviewTableReading = { id: nextId('rd'), tableId, status: 'done', done: 1, total: 1 }
    store.readings.push(reading)
    touch(tableId, 're-ran an answer')
    return { ...reading }
  })
}

/** Verify every answer left in a column that can be verified (legal-review-answer.verify-all-in-a-column). */
export async function verifyColumn(tableId: string, columnId: string): Promise<number> {
  return held(() => {
    const left = store.answers.filter((a) => a.tableId === tableId && a.columnId === columnId && !a.verified)
    for (const a of left) a.verified = true
    if (left.length) touch(tableId, 'verified a column')
    return left.length
  })
}

/* ── comments, history and instructions ───────────────────────────────────── */

export async function listComments(tableId: string, rowId?: string): Promise<ReviewTableComment[]> {
  return store.comments
    .filter((c) => c.tableId === tableId && (!rowId || c.rowId === rowId))
    .map((c) => ({ ...c }))
}

export async function addComment(
  tableId: string,
  rowId: string,
  columnId: string,
  body: string,
  authorId = store.meId,
): Promise<ReviewTableComment> {
  return held(() => {
    const c: ReviewTableComment = {
      id: nextId('cmt'),
      tableId,
      rowId,
      columnId,
      authorId,
      body,
      at: new Date().toISOString(),
    }
    store.comments.push(c)
    touch(tableId, 'added a comment')
    return { ...c }
  })
}

export async function listHistory(tableId: string): Promise<ReviewTableHistoryRow[]> {
  return store.history.filter((h) => h.tableId === tableId).map((h) => ({ ...h }))
}

export async function listInstructions(tableId: string): Promise<ReviewTableInstruction[]> {
  return store.instructions.filter((i) => i.tableId === tableId).map((i) => ({ ...i }))
}

export async function setInstruction(tableId: string, text: string): Promise<ReviewTableInstruction> {
  return held(() => {
    const found = store.instructions.find((i) => i.tableId === tableId)
    if (found) {
      found.text = text
    } else {
      const instruction: ReviewTableInstruction = { id: nextId('ins'), tableId, text }
      store.instructions.push(instruction)
    }
    touch(tableId, 'set the instructions')
    return { ...store.instructions.find((i) => i.tableId === tableId)! }
  })
}

/* ── assigning, sharing and exporting ─────────────────────────────────────── */

/** Give a person a role on a table; only Legal people may be added. */
export async function shareReviewTable(
  tableId: string,
  personId: string,
  role: ReviewTableShare['role'],
): Promise<ReviewTableShare | null> {
  return held(() => {
    const person = store.people.find((p) => p.id === personId)
    if (!person || !store.tables.some((t) => t.id === tableId)) return null
    const found = store.roles.find((r) => r.tableId === tableId && r.personId === personId)
    if (found) {
      found.role = role
      touch(tableId, 'changed a role')
      return { ...found }
    }
    const share: ReviewTableShare = { tableId, personId, role }
    store.roles.push(share)
    touch(tableId, 'shared the table')
    return { ...share }
  })
}

/** Take a person's role away. Nobody may remove or change the owner. */
export async function unshareReviewTable(tableId: string, personId: string): Promise<boolean> {
  return held(() => {
    const t = store.tables.find((x) => x.id === tableId)
    if (t?.ownerId === personId) return false
    const at = store.roles.findIndex((r) => r.tableId === tableId && r.personId === personId)
    if (at < 0) return false
    store.roles.splice(at, 1)
    touch(tableId, 'removed someone')
    return true
  })
}

/** Who is on the table, with the role each holds. */
export async function listShares(tableId: string): Promise<{ person: ReviewTablePerson; role: ReviewTableRole }[]> {
  const t = store.tables.find((x) => x.id === tableId)
  if (!t) return []
  const rows = store.roles.filter((r) => r.tableId === tableId)
  const owner = store.people.find((p) => p.id === t.ownerId)
  return [
    ...(owner ? [{ person: { ...owner }, role: 'owner' as ReviewTableRole }] : []),
    ...rows.flatMap((r) => {
      const person = store.people.find((p) => p.id === r.personId)
      return person ? [{ person: { ...person }, role: r.role as ReviewTableRole }] : []
    }),
  ]
}

/* ── templates ────────────────────────────────────────────────────────────── */

export async function listTemplates(): Promise<ReviewTableTemplate[]> {
  return store.templates.map((t) => ({ ...t, fields: t.fields.map((f) => ({ ...f })) }))
}

export async function saveAsTemplate(tableId: string, name: string): Promise<ReviewTableTemplate | null> {
  return held(() => {
    const columns = store.columns.filter((c) => c.tableId === tableId)
    if (!store.tables.some((t) => t.id === tableId)) return null
    const template: ReviewTableTemplate = {
      id: nextId('tpl'),
      name,
      fields: columns.map((c) => ({ name: c.name, question: c.question, type: c.type })),
    }
    store.templates.push(template)
    touch(tableId, 'saved as a template')
    return { ...template, fields: template.fields.map((f) => ({ ...f })) }
  })
}

/* ── export ───────────────────────────────────────────────────────────────── */

/** The whole table as CSV text. The Share box's Export tab is LB-1991. */
export async function exportReviewTable(tableId: string): Promise<string> {
  const t = store.tables.find((x) => x.id === tableId)
  if (!t) return ''
  const columns = store.columns.filter((c) => c.tableId === tableId)
  const rows = store.rows.filter((r) => r.tableId === tableId)
  const head = ['Document', ...columns.map((c) => c.name)]
  const lines = rows.map((r) => {
    const doc = store.documents.find((d) => d.id === r.documentId)
    return [
      doc?.name ?? '',
      ...columns.map((c) => store.answers.find((a) => a.rowId === r.id && a.columnId === c.id)?.value ?? ''),
    ]
  })
  return [head, ...lines].map((cells) => cells.map((c) => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n')
}

/* ── the table's chat ─────────────────────────────────────────────────────── */

/** Clavia's replies in a table's chat, oldest first. */
export async function listChatReplies(tableId: string): Promise<string[]> {
  return [...(store.chatReplies[tableId] ?? [])]
}

/** Answer a question asked in a table's chat. The chat itself is LB-1990. */
export async function replyInChat(tableId: string, text: string): Promise<string[]> {
  const reply = `Taken from the sample table: ${text.trim()}`
  const replies = await held(() => {
    const list = store.chatReplies[tableId] ?? []
    list.push(reply)
    store.chatReplies[tableId] = list
    return [...list]
  })
  return replies
}

/* ── the start page (LB-1987) ─────────────────────────────────────────────── */

export interface StartInChatAnswer {
  /** What the search found, every one ticked at first (screen.review-found-documents). */
  found: { id: string; name: string; where: string; pages: number; signedOn: string; ticked: boolean }[]
  /** The columns Clavia proposes, the last one holding the person's own question. */
  columns: { key: string; name: string; question: string; type: ReviewTableColumn['type'] }[]
  /** The line over the list, as legal-review-table.start-from-a-question.t.found-n-documents has it. */
  line: string
}

/**
 * The question-first start's answer (legal-review-table.start-from-a-question): the documents found,
 * every one ticked, and the columns proposed. Its screen is LB-1987; the reading behind it is a
 * later ticket, so this answers from the sample. The line reads Found 6 NDAs in 2 vaults, as the
 * design's own words are sample data (accepted: sample names and numbers).
 */
export async function startFromQuestion(question: string): Promise<StartInChatAnswer> {
  if (!question.trim()) throw new ReviewTablesNotYet('the Start in chat page', 'LB-1987')
  const found = SAMPLE_QUESTION_DOCUMENTS.map((d) => ({ ...d, ticked: true }))
  const vaults = new Set(found.map((d) => d.where)).size
  return {
    found,
    columns: [
      ...SAMPLE_START_COLUMNS.map((c) => ({ ...c })),
      { key: 'tq', name: question.replace(/[.!]+$/, ''), question, type: 'text' as const },
    ],
    line: `Found ${found.length} NDAs in ${vaults} vaults`,
  }
}

/**
 * The documents a Create page's start reads (screen.review-create-page after Send): the six the
 * design draws, cut to four for a computer upload, as `tDocs()` does. Sample data.
 */
export async function startDocumentsFor(sources: readonly ReviewTableSource[]): Promise<
  { id: string; name: string; pages: number; signedOn: string; ticked: boolean }[]
> {
  await latency()
  if (sources.includes('Repository')) {
    return SAMPLE_START_DOCUMENTS.map((d) => ({ id: d.id, name: d.name, pages: d.pages, signedOn: d.signedOn, ticked: true }))
  }
  if (sources.includes('Uploaded')) {
    return SAMPLE_START_DOCUMENTS.slice(0, 4).map((d) => ({ id: d.id, name: d.name, pages: d.pages, signedOn: d.signedOn, ticked: true }))
  }
  return []
}

/**
 * The columns a Create page's start proposes: the template chips' picked fields, then one holding the
 * person's own words (legal-review-table.start-from-a-template.r.start-template-templates-columns-
 * added-first: the templates' columns come first). A chip carries its picked fields as the picker
 * left them; without them the template's own fields are read.
 */
export async function startColumnsFor(
  chips: readonly {
    name: string
    fields?: string[]
    columns?: { name: string; question: string; type: ReviewTableColumn['type'] }[]
  }[],
  templates: readonly ReviewTableTemplate[],
  words: string,
): Promise<{ key: string; name: string; question: string; type: ReviewTableColumn['type'] }[]> {
  const out: { key: string; name: string; question: string; type: ReviewTableColumn['type'] }[] = []
  for (const chip of chips) {
    const template = templates.find((t) => t.name === chip.name)
    const picked =
      chip.columns ??
      (template?.fields ?? [])
        .filter((f) => !chip.fields || chip.fields.includes(f.name))
        .map((f) => ({ name: f.name, question: f.question, type: f.type }))
    for (const field of picked) {
      if (out.some((c) => c.name === field.name)) continue
      out.push({ key: `${chip.name}-${out.length}`, name: field.name, question: field.question, type: field.type })
    }
  }
  // the templates' columns come first, the request's own after them
  // (legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first)
  if (words.trim()) {
    out.push({ key: 'tq', name: words.trim().replace(/[.!]+$/, ''), question: words.trim(), type: 'text' })
  }
  return out
}

/* ── the last write of every action ───────────────────────────────────────── */

/** Move a table's Last updated to now, and write its history row. */
function touch(tableId: string, what: string): void {
  const t = store.tables.find((x) => x.id === tableId)
  if (t) t.lastUpdated = new Date().toISOString()
  store.history.push({
    id: nextId('his'),
    tableId,
    actorId: store.meId,
    what,
    at: new Date().toISOString(),
  })
}
