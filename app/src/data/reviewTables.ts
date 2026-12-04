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
  SAMPLE_CHAT_ANSWERS,
  SAMPLE_CHAT_DOCUMENTS,
  SAMPLE_CURRENT_USER,
  SAMPLE_DATA,
  SAMPLE_DRAFT_CONTRACTS,
  SAMPLE_DRAFTS_DUE_IN_DECEMBER,
  SAMPLE_QUESTION_DOCUMENTS,
  SAMPLE_REPOSITORY_DOCUMENTS,
  SAMPLE_START_COLUMNS,
  SAMPLE_START_DOCUMENTS,
  type ChatAnswer,
  type ChatBody,
  type ChatCard,
  type ChatChip,
  type ChatCitation,
  type ChatDocument,
  type ChatEffect,
  type ChatSeg,
  type ChatTurn,
  type DraftContract,
  type DraftKind,
  type ReviewTableChatCounts,
  type ReviewTableComment,
  type ReviewTableAnswer,
  type ReviewTableColumn,
  type ReviewTableDocument,
  type ReviewTableHistoryRow,
  type ReviewTableInstruction,
  type ReviewTablePerson,
  type ReviewTableReading,
  type ReviewTableRecord,
  type ReviewTableRepositoryDocument,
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
  SAMPLE_REPOSITORY_DOCUMENTS,
  SAMPLE_TABLES,
  SAMPLE_TEMPLATES,
} from './reviewTablesSample'
export type {
  ChatAnswer,
  ChatBody,
  ChatCard,
  ChatChip,
  ChatCitation,
  ChatDocument,
  ChatEffect,
  ChatSeg,
  ChatTurn,
  ReviewTableChatCounts,
  ReviewTableComment,
  ReviewTableAnswer,
  ReviewTableColumn,
  ReviewTableDocument,
  ReviewTableRepositoryDocument,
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
  // the asker's own view filter is not part of the sample store, so it is put back here too
  // (legal-review-view.change-from-chat.r.everyone-chat-change-only-asker-view)
  for (const key of Object.keys(chatFilters)) delete chatFilters[key]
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

/**
 * Whether the person may review a row of the table (legal-review-table.c.may-review-the-row): the
 * table is not read only, and the person is the owner, a Legal Admin or Edit (every row), or Review
 * and the row is assigned to them (legal-review-row.f.assignee). Never View. Every act on one answer
 * asks this and refuses the call when it is false — Verify, Unverify, Flag, Remove the flag, Edit,
 * Accept, Reject and Re-run one (legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer);
 * the two Verify-all acts follow legal-review-answer.verify-all-in-a-column.
 */
export function mayReviewRow(tableId: string, rowId: string, personId = store.meId): boolean {
  const t = store.tables.find((x) => x.id === tableId)
  if (!t || t.status === 'archived') return false
  const role = roleOn(tableId, personId)
  if (role === 'owner' || role === 'edit' || role === 'legal-admin') return true
  if (role !== 'review') return false
  return store.rows.find((r) => r.tableId === tableId && r.id === rowId)?.assigneeId === personId
}

/**
 * Whether the person may use the table's chat (legal-review-table.c.may-use-the-chat): the owner, a
 * Legal Admin, Edit or Review. A View person has no chat, so their table opens full width with no
 * chat and no Show chat (legal-review-chat.open-a-table.r.view-opens-table-without-chat-full).
 */
export function mayUseTheChat(tableId: string, personId = store.meId): boolean {
  const role = roleOn(tableId, personId)
  return role === 'owner' || role === 'edit' || role === 'review' || role === 'legal-admin'
}

/**
 * Whether the person may change the table's columns and its instructions
 * (legal-review-table.c.may-change-columns): the table is not read only, and the person is the owner,
 * a Legal Admin or Edit, never Review or View.
 */
export function mayChangeColumns(tableId: string, personId = store.meId): boolean {
  const t = store.tables.find((x) => x.id === tableId)
  if (!t || t.status === 'archived') return false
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
      return mayUseTheChat(tableId, personId)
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

/**
 * A table the store no longer holds. Every write that reaches one writes nothing
 * (legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends).
 */
function tableIsGone(tableId: string): boolean {
  return !store.tables.some((t) => t.id === tableId)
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

/** Rename a table; an empty name keeps the old one (legal-review-table.r.table-name-100-characters-empty-name). */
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
  return setStatus(tableId, 'active', 'restored the table', 'archived')
}

async function setStatus(
  tableId: string,
  status: ReviewTableStatus,
  what: string,
  from?: ReviewTableStatus,
): Promise<ReviewTableRecord | null> {
  return held(() => {
    const t = store.tables.find((x) => x.id === tableId)
    if (!t) return null
    // a restore that arrives for a table that is not Archived changes nothing: no status write,
    // no Last updated, no history row, and the table is handed back as it is now
    // (legal-review-table.restore.r.only-an-archived-table-is-restored)
    if (from && t.status !== from) return { ...t, sources: [...t.sources] }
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
    store.documents = store.documents.filter((d) => d.tableId !== tableId)
    store.answers = store.answers.filter((a) => a.tableId !== tableId)
    store.comments = store.comments.filter((c) => c.tableId !== tableId)
    store.history = store.history.filter((h) => h.tableId !== tableId)
    store.instructions = store.instructions.filter((i) => i.tableId !== tableId)
    store.columns = store.columns.filter((c) => c.tableId !== tableId)
    // a reading running or waiting stops and goes with the table
    // (legal-review-table.delete.r.what-else-goes-with-the-table)
    store.readings = store.readings.filter((r) => r.tableId !== tableId)
    delete store.chatTurns[tableId]
    delete store.chatCounts[tableId]
    return true
  })
}

/* ── rows and documents ───────────────────────────────────────────────────── */

/** A table's documents and rows. The table screen is LB-1988. */
export async function listRows(tableId: string): Promise<ReviewTableRow[]> {
  return store.rows.filter((r) => r.tableId === tableId).map((r) => ({ ...r }))
}

/** A table's documents, so a row can name the file it stands for. */
export async function listDocuments(tableId: string): Promise<ReviewTableDocument[]> {
  return store.documents.filter((d) => d.tableId === tableId).map((d) => ({ ...d }))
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

/** What an add from the Repository made, and how many of the ticked documents it had to leave out. */
export interface RepositoryAdd {
  added: number
  /** Ticked documents the Repository no longer holds (or the person may no longer open), left out of the add. */
  leftOut: number
}

/**
 * Add documents from the Repository: each ticked document becomes one row at the end, read for every
 * column (legal-review-row.add-from-the-repository, legal-review-row.add-as-rows). A ticked document the
 * Repository no longer holds is refused on the server, the others are added, and it is counted so the
 * person can be told how many were left out
 * (legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out).
 */
export async function addRowsFromRepository(tableId: string, docIds: string[]): Promise<RepositoryAdd> {
  return held(() => {
    const t = store.tables.find((x) => x.id === tableId)
    if (!t) return { added: 0, leftOut: 0 }
    let added = 0
    let leftOut = 0
    for (const id of docIds) {
      const doc = SAMPLE_REPOSITORY_DOCUMENTS.find((d) => d.id === id)
      if (!doc) {
        leftOut += 1
        continue
      }
      const row: ReviewTableRow = { id: nextId('row'), tableId, documentId: nextId('doc') }
      store.documents.push({ id: row.documentId, tableId, name: doc.name, source: 'Repository' })
      store.rows.push(row)
      added += 1
    }
    if (!added) return { added, leftOut }
    if (!t.sources.includes('Repository')) t.sources.push('Repository')
    t.documents = store.rows.filter((r) => r.tableId === tableId).length
    touch(tableId, 'added a document')
    return { added, leftOut }
  })
}

/* ── a better copy of a row's file (legal-review-row.upload-a-better-copy) ── */

/** The three kinds a row's file may be (dec.2026-11-30.only-pdf-doc-and-docx-become-rows). */
export type RowFileKind = 'pdf' | 'doc' | 'docx'

/** The kind of a file from its name, or undefined when it is not one a row may hold. */
export function fileKindOf(fileName: string): RowFileKind | undefined {
  const ext = /\.([a-z0-9]+)$/i.exec(fileName.trim())?.[1]?.toLowerCase()
  return ext === 'pdf' || ext === 'doc' || ext === 'docx' ? ext : undefined
}

/**
 * A sample reading for one column's type: the stand-in for Clavia's model in this store, which has
 * none (a better copy is read the way a row is re-run).
 */
const SAMPLE_READ_VALUE: Record<ReviewTableColumn['type'], string> = {
  text: 'Northwind Ltd',
  single: 'Buyer',
  multi: 'Notice only',
  'yes-no': 'Yes',
  date: '30 Jun 2027',
  number: '60',
  currency: '£964,000',
}

/** A file whose name says it is a picture of a page: the stand-in for a copy that still gives no text. */
const GIVES_NO_TEXT = /scan|photo|image/i

/** What an upload of a better copy did, for the screen's sentences. */
export interface BetterCopyDone {
  /** done: uploaded and read; refused-kind: not PDF, DOC or DOCX; not-allowed: not who may add documents */
  outcome: 'done' | 'refused-kind' | 'not-allowed'
  /** The row's own name, which a better copy never changes (legal-review-row.f.name is fixed after the add). */
  name: string
  /** The chosen file's name, which legal-review-row.upload-a-better-copy.t.reading names. */
  file: string
  /** The better copy gave no text either, so the row stays Unreadable. */
  stillUnreadable: boolean
}

/** Read every column of one row again from its new file: new answers, Not yet verified. */
function readRowAgain(tableId: string, rowId: string): void {
  for (const c of store.columns.filter((x) => x.tableId === tableId)) {
    const found = store.answers.find((a) => a.tableId === tableId && a.rowId === rowId && a.columnId === c.id)
    const reading = {
      value: SAMPLE_READ_VALUE[c.type],
      verified: false,
      flagged: false,
      needsReview: false,
      verifiedBy: undefined,
      waiting: undefined,
    }
    if (found) Object.assign(found, reading)
    else
      store.answers.push({
        id: nextId('ans'),
        tableId,
        rowId,
        columnId: c.id,
        ...reading,
      })
  }
}

/**
 * Replace an Unreadable row's file with a better copy and read every column of that row again
 * (legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text): the row keeps its name,
 * place and assignee, its answers come back Not yet verified, and the Unreadable mark clears only once
 * text is read. A file of another kind is refused before anything is written
 * (…r.another-type-is-refused), and a table archived or a person who may not add documents is refused
 * on the store's own side (…r.only-who-may-add-documents-uploads). A Repository or watched-folder row
 * keeps the copy in the table only: the document it came from is left as it was
 * (dec.2026-11-30.a-better-copy-stays-in-the-table).
 */
export async function uploadBetterCopy(
  tableId: string,
  rowId: string,
  fileName: string,
  personId = store.meId,
): Promise<BetterCopyDone | null> {
  return held(() => {
    const row = store.rows.find((r) => r.tableId === tableId && r.id === rowId)
    const t = store.tables.find((x) => x.id === tableId)
    const doc = store.documents.find((d) => d.id === row?.documentId)
    if (!row || !t || !doc) return null
    const name = doc.name
    const kind = fileKindOf(fileName)
    if (!kind) return { outcome: 'refused-kind', name, file: fileName, stillUnreadable: !!row.unreadable }
    if (t.status === 'archived' || !mayChangeDocuments(tableId, personId))
      return { outcome: 'not-allowed', name, file: fileName, stillUnreadable: !!row.unreadable }
    row.file = fileName
    row.fileKind = kind
    const stillUnreadable = GIVES_NO_TEXT.test(fileName)
    row.unreadable = stillUnreadable || undefined
    store.readings.push({ id: nextId('rd'), tableId, status: 'done', done: 1, total: 1 })
    if (!stillUnreadable) readRowAgain(tableId, row.id)
    touch(tableId, 'uploaded a better copy')
    return { outcome: 'done', name, file: fileName, stillUnreadable }
  })
}

/** What a remove took out, so Undo can put it all back within 10 seconds. */
export interface RemovedRows {
  kind: 'rows'
  tableId: string
  rows: ReviewTableRow[]
  /** Where each row stood in the store, so Undo puts it back in the table's own order. */
  positions: number[]
  documents: ReviewTableDocument[]
  answers: ReviewTableAnswer[]
  comments: ReviewTableComment[]
  history: ReviewTableHistoryRow[]
}

export interface RemovedColumn {
  kind: 'column'
  tableId: string
  column: ReviewTableColumn
  /** Its place among the table's columns, so Undo puts it back there. */
  index: number
  answers: ReviewTableAnswer[]
  comments: ReviewTableComment[]
  history: ReviewTableHistoryRow[]
  /** Each column that mentioned the removed one, with the prompt it had before the mention became text. */
  mentions: { columnId: string; question: string }[]
}

export type RemovedThing = RemovedRows | RemovedColumn

/**
 * What a verify left behind, so its message's Undo can put that one answer back as it was just before
 * (legal-review-answer.verify.r.undo-puts-back-only-answer-never). It is the answer as the verify left
 * it, carrying the answer as it stood before: its review state, its flag and who set it, its Needs
 * review mark, and who verified it and when.
 */
export interface VerifiedAnswer extends ReviewTableAnswer {
  kind: 'verify'
  /** The answer as it was just before the verify, key for key. */
  before: ReviewTableAnswer
}

/**
 * What an Accept took, so Undo can put the old answer back within its 10 seconds
 * (legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer). It is the answer as the Accept
 * left it, carrying the answer as it stood before, with the reading that was waiting under it.
 */
export interface AcceptedRerun extends ReviewTableAnswer {
  kind: 'answer'
  /** The answer as it was before the Accept: its value, review state, who verified it and the waiting reading. */
  before: ReviewTableAnswer
}

/** Everything a message's Undo can take back: a removed row or column, one answer's verify, or an Accept. */
export type UndoableThing = RemovedThing | VerifiedAnswer | AcceptedRerun

/**
 * Remove one row from the table at once, with everything of it: its answers, their comments and history.
 * The row's document stays where it came from (legal-review-row.remove.r.removes-at-once-and-the-document-
 * stays-where-it-came-from). Returns what it took, for Undo.
 */
export async function removeRow(tableId: string, rowId: string): Promise<RemovedRows | null> {
  return held(() => {
    const at = store.rows.findIndex((r) => r.tableId === tableId && r.id === rowId)
    if (at < 0) return null
    const row = store.rows[at]!
    const documents = store.documents.filter((d) => d.id === row.documentId)
    const answers = store.answers.filter((a) => a.rowId === rowId)
    const comments = store.comments.filter((c) => c.rowId === rowId)
    store.rows = store.rows.filter((r) => r.id !== rowId)
    store.documents = store.documents.filter((d) => d.id !== row.documentId)
    store.answers = store.answers.filter((a) => a.rowId !== rowId)
    store.comments = store.comments.filter((c) => c.rowId !== rowId)
    const t = store.tables.find((x) => x.id === tableId)
    if (t) t.documents = store.rows.filter((r) => r.tableId === tableId).length
    touch(tableId, 'removed a row')
    return { kind: 'rows', tableId, rows: [{ ...row }], positions: [at], documents, answers, comments, history: [] }
  })
}

/** Remove several rows at once, as the selection bar's Remove does. */
export async function removeRows(tableId: string, rowIds: string[]): Promise<RemovedRows | null> {
  return held(() => {
    const gone: RemovedRows = { kind: 'rows', tableId, rows: [], positions: [], documents: [], answers: [], comments: [], history: [] }
    for (const id of rowIds) {
      const at = store.rows.findIndex((r) => r.tableId === tableId && r.id === id)
      if (at < 0) continue
      const row = store.rows[at]!
      gone.rows.push({ ...row })
      gone.positions.push(at)
      gone.documents.push(...store.documents.filter((d) => d.id === row.documentId))
      gone.answers.push(...store.answers.filter((a) => a.rowId === id))
      gone.comments.push(...store.comments.filter((c) => c.rowId === id))
      store.rows = store.rows.filter((r) => r.id !== id)
      store.documents = store.documents.filter((d) => d.id !== row.documentId)
      store.answers = store.answers.filter((a) => a.rowId !== id)
      store.comments = store.comments.filter((c) => c.rowId !== id)
    }
    if (!gone.rows.length) return null
    const t = store.tables.find((x) => x.id === tableId)
    if (t) t.documents = store.rows.filter((r) => r.tableId === tableId).length
    touch(tableId, 'removed a row')
    return gone
  })
}

/** Put back what a remove took, within its 10 seconds (legal-review-row.remove.r.undo-puts-the-rows-back). */
export async function undoRemove(removed: RemovedThing): Promise<boolean> {
  return held(() => {
    if (removed.kind === 'rows') {
      // back where each stood, so the table reads in its own order again
      for (const [i, row] of removed.rows.entries()) {
        store.rows.splice(Math.min(removed.positions[i] ?? store.rows.length, store.rows.length), 0, { ...row })
      }
      store.documents.push(...removed.documents.map((d) => ({ ...d })))
      store.answers.push(...removed.answers.map((a) => ({ ...a })))
      store.comments.push(...removed.comments.map((c) => ({ ...c })))
      const t = store.tables.find((x) => x.id === removed.tableId)
      if (t) t.documents = store.rows.filter((r) => r.tableId === removed.tableId).length
      touch(removed.tableId, 'put a row back')
      return true
    }
    const columns = store.columns.filter((c) => c.tableId === removed.tableId)
    const at = Math.max(0, Math.min(removed.index, columns.length))
    store.columns = [
      ...store.columns.filter((c) => c.tableId !== removed.tableId),
      ...[...columns.slice(0, at), { ...removed.column }, ...columns.slice(at)],
    ]
    store.answers.push(...removed.answers.map((a) => ({ ...a })))
    store.comments.push(...removed.comments.map((c) => ({ ...c })))
    // a mention that became plain text is a mention again
    for (const m of removed.mentions) {
      const col = store.columns.find((c) => c.id === m.columnId)
      if (col) col.question = m.question
    }
    touch(removed.tableId, 'put a column back')
    return true
  })
}

/* ── columns ──────────────────────────────────────────────────────────────── */

/** A preview reads only this many documents, the first of the table's current order
 *  (legal-review-table.r.preview-reads-the-first-5-in-the-current-order). */
export const PREVIEW_SIZE = 5

/** A table holds at most this many columns, columns still in preview counted with the rest
 *  (legal-review-table.r.at-most-100-columns). */
export const COLUMN_LIMIT = 100

/** Why an add is refused; the card shows the words of the rule
 *  (legal-review-column.add.r.the-prompt-is-required, .r.a-name-already-in-the-table-is-refused,
 *  .r.at-100-columns-it-is-refused). */
export type AddColumnRefusal = 'prompt-required' | 'name-taken' | 'column-limit'

/** Names compare without capitals, without spaces at either end and with doubled spaces inside as one. */
export function nameKey(name: string): string {
  return name.trim().replace(/\s+/g, ' ').toLowerCase()
}

/**
 * Whether a column may be added to a table, or why it may not. The card runs this before it adds or
 * previews anything, so Preview refuses what Add refuses
 * (legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order).
 */
export function columnRefusal(tableId: string, name: string, question: string): AddColumnRefusal | null {
  if (!question.trim()) return 'prompt-required'
  const columns = store.columns.filter((c) => c.tableId === tableId)
  if (columns.length >= COLUMN_LIMIT) return 'column-limit'
  const wanted = nameKey(name)
  if (wanted && columns.some((c) => nameKey(c.name) === wanted)) return 'name-taken'
  return null
}

/** What the sample reads for a new column; there is no model behind it, so a preview's rows take
 *  one fixed value per answer type, as the prototype's own `genCustom` makes one up per row. */
const PREVIEW_READING: Record<ReviewTableColumn['type'], string> = {
  text: 'See the agreement',
  single: 'Not addressed',
  multi: 'Not addressed',
  'yes-no': 'No',
  date: '1 Jan 2027',
  number: '30',
  currency: '£250,000',
}

/** Read a preview column's rows: the first of the order given, and every row when the table has
 *  PREVIEW_SIZE rows or fewer (legal-review-column.preview.r.a-table-of-5-rows-or-fewer-is-read-whole).
 *  With `whole`, every row given is read, as a Run reads the rows the preview left. */
function readPreviewRows(tableId: string, column: ReviewTableColumn, rowIds: readonly string[], whole = false): void {
  for (const rowId of (whole ? rowIds : rowIds.slice(0, PREVIEW_SIZE))) {
    store.answers.push({
      id: nextId('ans'),
      tableId,
      rowId,
      columnId: column.id,
      value: PREVIEW_READING[column.type],
      verified: false,
      flagged: false,
    })
  }
}

export async function listColumns(tableId: string): Promise<ReviewTableColumn[]> {
  return store.columns.filter((c) => c.tableId === tableId).map((c) => ({ ...c }))
}

/** One table's screen data: what the grid draws, in one read (LB-1988). */
export interface ReviewTableScreenData {
  table: ReviewTableRecord
  rows: ReviewTableRow[]
  columns: ReviewTableColumn[]
  documents: ReviewTableDocument[]
  answers: ReviewTableAnswer[]
  comments: ReviewTableComment[]
  history: ReviewTableHistoryRow[]
  people: ReviewTablePerson[]
}

/** Everything the table screen draws for one table, in one read. The screen is LB-1988. */
export async function getReviewTableScreen(tableId: string): Promise<ReviewTableScreenData | null> {
  const t = store.tables.find((x) => x.id === tableId)
  if (!t) return null
  return {
    table: { ...t, sources: [...t.sources] },
    rows: store.rows.filter((r) => r.tableId === tableId).map((r) => ({ ...r })),
    columns: store.columns.filter((c) => c.tableId === tableId).map((c) => ({ ...c })),
    documents: store.documents.filter((d) => d.tableId === tableId).map((d) => ({ ...d })),
    answers: store.answers.filter((a) => a.tableId === tableId).map((a) => ({ ...a })),
    comments: store.comments.filter((c) => c.tableId === tableId).map((c) => ({ ...c })),
    history: store.history.filter((h) => h.tableId === tableId).map((h) => ({ ...h })),
    people: store.people.map((p) => ({ ...p })),
  }
}

/** The person a row is assigned to, or null (legal-review-row.f.assignee). */
export function assigneeOf(row: ReviewTableRow): ReviewTablePerson | null {
  return row.assigneeId ? (store.people.find((p) => p.id === row.assigneeId) ?? null) : null
}

/**
 * Add a column at the end of the table, as made by a person
 * (legal-review-column.add.r.add-adds-at-the-end-and-reads-every-document).
 *
 * The `preview` tag comes from the caller, never from the store: only the column card and the Add
 * columns dialog preview, and a column added from the chat, a suggestion or the first request is read
 * on every document at once (legal-review-column.preview.r.preview-only-from-add-column-and-add-columns).
 * A preview column is read for `rowIds` — the first PREVIEW_SIZE of the table's current order, which
 * the screen passes in, and every row when the table has PREVIEW_SIZE rows or fewer
 * (legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order, .r.a-table-of-5-rows-or-fewer-is-read-whole).
 */
export async function addColumn(
  tableId: string,
  name: string,
  question: string,
  type: ReviewTableColumn['type'],
  options: { preview?: boolean; rowIds?: readonly string[] } = {},
): Promise<ReviewTableColumn | null> {
  return held(() => {
    if (!store.tables.some((t) => t.id === tableId)) return null
    const column: ReviewTableColumn = { id: nextId('col'), tableId, name, question, type }
    if (options.preview) column.preview = true
    store.columns.push(column)
    if (options.preview) readPreviewRows(tableId, column, options.rowIds ?? [])
    touch(tableId, options.preview ? 'previewed a column' : 'added a column')
    return { ...column }
  })
}

/**
 * Run all, the toolbar preview box's own control: every preview column of the table keeps the answers
 * of its first PREVIEW_SIZE rows, takes the Preview tag off so it is on every document, and the rows
 * the preview did not reach are read
 * (legal-review-column.run-preview.r.run-all-reads-the-rest-for-each). Returns how many columns ran.
 */
export async function runPreviewColumns(tableId: string): Promise<number> {
  return held(() => {
    const columns = store.columns.filter((c) => c.tableId === tableId && c.preview)
    for (const c of columns) {
      delete c.preview
      const read = new Set(store.answers.filter((a) => a.columnId === c.id).map((a) => a.rowId))
      const rest = store.rows.filter((r) => r.tableId === tableId && !read.has(r.id)).map((r) => r.id)
      readPreviewRows(tableId, c, rest, true)
    }
    if (columns.length) touch(tableId, 'ran a preview column')
    return columns.length
  })
}

/**
 * A column that is going turns a mention of it in every other column's prompt into the words of its
 * name, as plain text (legal-review-column.discard-preview~legal-review-column.l.mentions, which answers
 * `clear` and leaves it as legal-review-column.remove.r.a-mention-becomes-plain-text does).
 */
function mentionsBecomePlainText(columns: ReviewTableColumn[], columnId: string, name: string): void {
  for (const c of columns) {
    if (c.id === columnId) continue
    c.question = c.question.replace(new RegExp(`@${columnId}(?![A-Za-z0-9])`, 'g'), name)
  }
}

/**
 * Discard, the toolbar preview box's own control: every preview column of the table goes with its
 * answers, with no ask first and no Undo
 * (legal-review-column.discard-preview.r.discard-removes-every-preview-column).
 */
export async function discardPreviewColumns(tableId: string): Promise<number> {
  return held(() => {
    const columns = store.columns.filter((c) => c.tableId === tableId)
    const going = columns.filter((c) => c.preview)
    if (!going.length) return 0
    for (const c of going) mentionsBecomePlainText(columns, c.id, c.name)
    const gone = going.map((c) => c.id)
    store.columns = store.columns.filter((c) => !gone.includes(c.id))
    store.answers = store.answers.filter((a) => !gone.includes(a.columnId))
    store.comments = store.comments.filter((c) => !gone.includes(c.columnId))
    touch(tableId, 'discarded a preview')
    return gone.length
  })
}

/**
 * Discard one preview column, from its card's × or its menu's Delete column: that column goes with its
 * answers and comments, with no ask first and no Undo, and every other preview column stays as it is
 * (legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu). Returns whether it
 * went: a column that is no longer a preview is refused, and goes with removeColumn instead.
 */
export async function discardPreviewColumn(tableId: string, columnId: string): Promise<boolean> {
  return held(() => {
    const columns = store.columns.filter((c) => c.tableId === tableId)
    const column = columns.find((c) => c.id === columnId)
    if (!column?.preview) return false
    mentionsBecomePlainText(columns, columnId, column.name)
    store.columns = store.columns.filter((c) => c.id !== columnId)
    store.answers = store.answers.filter((a) => a.columnId !== columnId)
    store.comments = store.comments.filter((c) => c.columnId !== columnId)
    touch(tableId, 'discarded a preview')
    return true
  })
}

/** A column's name as names compare: without capitals, without spaces at either end, doubled spaces inside as one. */
export function columnNameKey(name: string): string {
  return name.trim().replace(/\s+/g, ' ').toLowerCase()
}

/** The other column of the table that already has this name, or nothing (legal-review-column.add.r.a-name-already-in-the-table-is-refused). */
export function columnNameTaken(
  columns: ReviewTableColumn[],
  name: string,
  exceptId?: string,
): ReviewTableColumn | undefined {
  const key = columnNameKey(name)
  return columns.find((c) => c.id !== exceptId && columnNameKey(c.name) === key)
}

/**
 * The words a name the table already has is refused with, or nothing when the name is free
 * (legal-review-column.add.t.name-taken) — the one place the rule's comparison and its words live.
 */
export function columnNameRefusal(
  columns: ReviewTableColumn[],
  name: string,
  exceptId?: string,
): string | undefined {
  const taken = columnNameTaken(columns, name, exceptId)
  return taken ? `${name.trim()} is already a column in this table. Give this one another name.` : undefined
}

/**
 * A prompt as the screen shows it: each `@<column id>` mention drawn as that column's name now, so a
 * rename renames every mention at once (legal-review-column.rename.r.renaming-renames-the-mention).
 */
export function promptText(question: string, columns: ReviewTableColumn[]): string {
  return question.replace(/@([A-Za-z0-9-]+)/g, (whole, id: string) => {
    const column = columns.find((c) => c.id === id)
    return column ? `@${column.name}` : whole
  })
}

/** The reverse of promptText: a shown `@<name>` is stored again as the mention it is, `@<column id>`. */
export function promptStored(shown: string, columns: ReviewTableColumn[]): string {
  let out = shown
  for (const c of [...columns].sort((a, b) => b.name.length - a.name.length)) {
    const name = c.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    out = out.replace(new RegExp(`@${name}(?![\\w-])`, 'g'), `@${c.id}`)
  }
  return out
}

/**
 * Change a column's name, question or answer type. A name another column of the table already has, or a
 * name left empty, saves no rename and keeps the old name (legal-review-column.rename.r.a-taken-or-empty-name).
 * A refused rename comes back as the unchanged column carrying `nameRefusal`, the words to show
 * (legal-review-column.add.t.name-taken), so a caller can tell a refusal from a save.
 */
export async function editColumn(
  tableId: string,
  columnId: string,
  patch: Partial<Pick<ReviewTableColumn, 'name' | 'question' | 'type'>>,
): Promise<(ReviewTableColumn & { nameRefusal?: string }) | null> {
  return held(() => {
    const ofTable = store.columns.filter((x) => x.tableId === tableId)
    const c = ofTable.find((x) => x.id === columnId)
    if (!c) return null
    let next = patch
    if (patch.name !== undefined) {
      const name = patch.name.trim() || c.name
      const refusal = columnNameRefusal(ofTable, name, columnId)
      if (refusal) return { ...c, nameRefusal: refusal }
      next = { ...patch, name }
    }
    Object.assign(c, next)
    touch(tableId, 'edited a column')
    return { ...c }
  })
}

/**
 * Delete a column and all its answers at once, verified ones included, and with no ask
 * (legal-review-column.remove.r.goes-at-once-with-undo). A mention of it in another column's prompt
 * becomes that column's name as plain text. Returns what it took, for the 10-second Undo.
 */
export async function removeColumn(tableId: string, columnId: string): Promise<RemovedColumn | null> {
  return held(() => {
    const columns = store.columns.filter((c) => c.tableId === tableId)
    const index = columns.findIndex((c) => c.id === columnId)
    if (index < 0) return null
    const column = columns[index]!
    const answers = store.answers.filter((a) => a.columnId === columnId)
    const comments = store.comments.filter((c) => c.columnId === columnId)
    const mentions: { columnId: string; question: string }[] = []
    for (const c of columns) {
      if (c.id === columnId) continue
      const after = c.question.replace(new RegExp(`@${columnId}(?![A-Za-z0-9])`, 'g'), column.name)
      if (after !== c.question) mentions.push({ columnId: c.id, question: c.question })
      c.question = after
    }
    store.columns = store.columns.filter((c) => c.id !== columnId)
    store.answers = store.answers.filter((a) => a.columnId !== columnId)
    store.comments = store.comments.filter((c) => c.columnId !== columnId)
    touch(tableId, 'removed a column')
    return { kind: 'column', tableId, column: { ...column }, index, answers, comments, history: [], mentions }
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

/** Who is signed in, as the sample prints a name in History and on a mark. */
function nameOf(personId: string | undefined): string {
  return store.people.find((p) => p.id === personId)?.name ?? 'Someone'
}

export async function setAnswer(
  tableId: string,
  rowId: string,
  columnId: string,
  value: string,
): Promise<ReviewTableAnswer | null> {
  return held(() => {
    // an edit of an answer is a review act like any other: only who may review the row may make it
    // (legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer)
    if (!mayReviewRow(tableId, rowId)) return null
    if (tableIsGone(tableId)) return null
    const found = store.answers.find((a) => a.tableId === tableId && a.rowId === rowId && a.columnId === columnId)
    if (found) {
      // saving a changed answer makes it Verified by the person, removes any flag and ends Needs review
      // (legal-review-answer.edit.r.saving-changed-answer-new-answer-replaces)
      found.value = value
      found.verified = true
      found.flagged = false
      found.needsReview = false
      found.verifiedBy = nameOf(store.meId)
      found.verifiedOn = new Date().toISOString()
      touch(tableId, 'edited an answer')
      return { ...found }
    }
    const answer: ReviewTableAnswer = {
      id: nextId('ans'),
      tableId,
      rowId,
      columnId,
      value,
      verified: true,
      flagged: false,
      verifiedBy: nameOf(store.meId),
      verifiedOn: new Date().toISOString(),
    }
    store.answers.push(answer)
    touch(tableId, 'edited an answer')
    return { ...answer }
  })
}

/**
 * Whether the answer holds two possible answers (legal-review-answer.f.two-answers). While it does,
 * Verify is off and a verify call is refused, until one is picked with Use
 * (legal-review-answer.verify.r.off-on-two-possible-answers).
 */
export function holdsTwoAnswers(answer: ReviewTableAnswer | undefined): boolean {
  return !!answer?.twoAnswers?.length
}

/**
 * Verify an answer: Verified by the person, today, a flag cleared, Needs review ended
 * (legal-review-answer.verify.r.sets-verified-person-today-clears-flag). An answer that holds two
 * possible answers is refused — it stays Not yet verified with Needs review until one is picked with
 * Use (legal-review-answer.verify.r.off-on-two-possible-answers). With `verified` false it takes the
 * verification off instead (legal-review-answer.unverify): the state goes back to Not yet verified,
 * who verified it and when are emptied, and its value, empty kind, reasoning, citations, flag and
 * unreadable mark are left as they are
 * (legal-review-answer.unverify.r.clicking-verified-sets-not-yet-verified). `restore` puts a
 * verification back as it was, for the Undo (legal-review-answer.unverify.r.undo-verifies-it-again).
 * Returns the answer as it now stands, carrying the answer as it was just before, so the Verified
 * message's Undo can put only it back.
 */
export async function verifyAnswer(
  tableId: string,
  answerId: string,
  verified = true,
  restore?: { by?: string; on?: string },
): Promise<VerifiedAnswer | null> {
  return held(() => {
    const a = store.answers.find((x) => x.tableId === tableId && x.id === answerId)
    if (!a) return null
    // only who may review the row acts on its answers: anyone else's call is refused and changes nothing
    // (legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer)
    if (!mayReviewRow(tableId, a.rowId)) return null
    if (verified && holdsTwoAnswers(a)) return null
    const before: ReviewTableAnswer = { ...a }
    a.verified = verified
    if (verified) {
      a.flagged = false
      a.flaggedBy = undefined
      a.needsReview = false
      a.verifiedBy = restore?.by ?? nameOf(store.meId)
      a.verifiedOn = restore?.on ?? new Date().toISOString()
      // the book's own words for both, so an Undo's line reads of what it put back, in that act's
      // own words (legal-review-answer.r.what-an-undo-writes-in-history,
      // kind.legal-review-answer-event.verified)
      touch(tableId, 'verified it')
    } else {
      a.verifiedBy = undefined
      a.verifiedOn = undefined
      // a person has looked, so the mark does not come back after an unverify
      // (legal-review-answer.unverify.r.the-needs-review-mark-after-an-unverify)
      a.needsReview = false
      touch(tableId, 'removed the verification')
    }
    return { ...a, kind: 'verify', before }
  })
}

/**
 * Undo a verify within its 10 seconds: put back only that answer as it was just before — its review
 * state, its flag and who set it, its Needs review mark, and empty who verified it and when
 * (legal-review-answer.verify.r.undo-puts-back-only-answer-never). No other answer in the row changes.
 */
export async function undoVerify(verified: VerifiedAnswer): Promise<boolean> {
  return held(() => {
    const at = store.answers.findIndex((x) => x.tableId === verified.tableId && x.id === verified.id)
    if (at < 0) return false
    const now = store.answers[at]!
    // only the fields the verify wrote, and only where the answer still holds what the verify left: a
    // flag set during the message stands (legal-review-answer.r.two-review-acts-at-once)
    const fields = ['verified', 'verifiedBy', 'verifiedOn', 'needsReview', 'flagged', 'flaggedBy'] as const
    for (const field of fields) {
      if (now[field] !== verified[field]) continue
      const back = verified.before[field]
      if (back === undefined) delete now[field]
      else Object.assign(now, { [field]: back })
    }
    touch(verified.tableId, 'put back the answer as it was before the verify')
    return true
  })
}

/** Flag an answer: Flagged, any verification removed, Needs review ended (legal-review-answer.flag). */
export async function flagAnswer(tableId: string, answerId: string, flagged = true): Promise<ReviewTableAnswer | null> {
  return held(() => {
    const a = store.answers.find((x) => x.tableId === tableId && x.id === answerId)
    if (!a) return null
    // only who may review the row acts on its answers
    // (legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer)
    if (!mayReviewRow(tableId, a.rowId)) return null
    a.flagged = flagged
    if (flagged) {
      a.verified = false
      a.verifiedBy = undefined
      a.verifiedOn = undefined
      a.needsReview = false
      a.flaggedBy = nameOf(store.meId)
      touch(tableId, 'flagged an answer')
    } else {
      a.flaggedBy = undefined
      touch(tableId, 'unflagged an answer')
    }
    return { ...a }
  })
}

/**
 * Accept a re-run's reading, making it the answer: Not yet verified, with the new reading's own
 * reasoning, a flag kept (legal-review-answer.accept-rerun.r.accept-makes-the-new-reading-the-answer).
 * Returns the answer as it now stands, carrying the answer as it was before the Accept and the reading
 * that was waiting under it, so Undo can put the old answer back.
 */
export async function acceptRerun(tableId: string, answerId: string, value: string): Promise<AcceptedRerun | null> {
  return held(() => {
    const a = store.answers.find((x) => x.tableId === tableId && x.id === answerId)
    if (!a) return null
    // only who may review the row acts on its answers
    // (legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer)
    if (!mayReviewRow(tableId, a.rowId)) return null
    const before: ReviewTableAnswer = { ...a }
    a.value = value
    a.verified = false
    a.verifiedBy = undefined
    a.verifiedOn = undefined
    a.needsReview = true
    a.waiting = undefined
    touch(tableId, 'accepted a new reading')
    return { ...a, kind: 'answer', before }
  })
}

/**
 * Undo an Accept within its 10 seconds: put back only that answer as it was before the Accept, verified
 * or edited as it was, with the new reading waiting under it again with Accept and Reject, and write
 * History's line for the undid re-run
 * (legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer).
 */
export async function undoAccept(accepted: AcceptedRerun): Promise<boolean> {
  return held(() => {
    const at = store.answers.findIndex((x) => x.tableId === accepted.tableId && x.id === accepted.id)
    if (at < 0) return false
    // the answer as it stood before the Accept, key for key: a mark the Accept added goes too
    store.answers[at] = { ...accepted.before }
    touch(accepted.tableId, `undid the re-run and went back to ${accepted.before.value}`)
    return true
  })
}

/** Reject a re-run's reading: the answer and its verification stay, the reading is dropped. */
export async function rejectRerun(tableId: string, answerId: string): Promise<ReviewTableAnswer | null> {
  return held(() => {
    const a = store.answers.find((x) => x.tableId === tableId && x.id === answerId)
    if (!a) return null
    // only who may review the row acts on its answers
    // (legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer)
    if (!mayReviewRow(tableId, a.rowId)) return null
    // History's line reads the book's words: kept <old> over the re-run <new>
    // (legal-review-answer.reject-rerun.t.history-kept)
    const what = a.waiting ? `kept ${a.value} over the re-run ${a.waiting.value}` : 'rejected a new reading'
    a.waiting = undefined
    touch(tableId, what)
    return { ...a }
  })
}

/**
 * Re-run one answer. A re-run that reads a verified or hand-edited answer differently leaves the new
 * reading waiting with Accept and Reject (legal-review-answer.reread.r.a-changed-verified-or-edited-
 * answer-waits); otherwise the answer takes the new reading and Needs review.
 */
export async function rerunAnswer(tableId: string, answerId: string): Promise<ReviewTableAnswer | null> {
  return held(() => {
    const a = store.answers.find((x) => x.tableId === tableId && x.id === answerId)
    if (!a) return null
    // only who may review the row re-runs one of its answers
    // (legal-review-answer.rerun-one.k.server-check, legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer)
    if (!mayReviewRow(tableId, a.rowId)) return null
    // the re-run's own reading names the one row it read, so a later reading can leave it out
    // (legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since)
    const reading: ReviewTableReading = { id: nextId('rd'), tableId, status: 'done', done: 1, total: 1, rows: [a.rowId] }
    store.readings.push(reading)
    if (a.verified) {
      a.waiting = {
        value: '1 Apr 2027',
        why: 'The re-run read the amended clause differently.',
        quote: 'The Term renews for successive periods of twelve (12) months unless notice is given.',
        source: 'p. 4, §3.2',
      }
    } else {
      a.needsReview = true
    }
    touch(tableId, 're-ran an answer')
    return { ...a }
  })
}

/**
 * What Verify all in this column did: how many answers it verified, and how many it left for a person
 * to pick one of two possible answers
 * (legal-review-answer.verify-all-in-a-column.t.two-possible-answers-pick-first).
 */
export interface VerifiedColumn {
  verified: number
  twoAnswers: number
}

/**
 * Verify every answer left in a column that can be verified
 * (legal-review-answer.verify-all.r.verifies-every-answer-left-except): an answer holding two possible
 * answers is left for a person to pick one with Use (legal-review-answer.choose-an-answer), and its
 * count comes back so the message says so (legal-review-answer.verify-all-in-a-column.t.two-possible-answers-pick-first).
 */
export async function verifyColumn(tableId: string, columnId: string): Promise<VerifiedColumn> {
  return held(() => {
    const inColumn = store.answers.filter((a) => a.tableId === tableId && a.columnId === columnId && !a.verified)
    const left = inColumn.filter((a) => !holdsTwoAnswers(a))
    const on = new Date().toISOString()
    for (const a of left) {
      // Verified, by that person today, and its Needs review mark ended
      // (legal-review-answer.verify-all-in-a-column.r.verifies-every-answer-left-in-the-column)
      a.verified = true
      a.verifiedBy = nameOf(store.meId)
      a.verifiedOn = on
      a.needsReview = false
    }
    if (left.length) touch(tableId, 'verified a column')
    return { verified: left.length, twoAnswers: inColumn.length - left.length }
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
): Promise<ReviewTableComment | null> {
  return held(() => {
    if (tableIsGone(tableId)) return null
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

export async function setInstruction(tableId: string, text: string): Promise<ReviewTableInstruction | null> {
  return held(() => {
    if (tableIsGone(tableId)) return null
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

/** The words a remove message names an instruction by, without the words that only ask for the remove. */
const NOT_A_RULE_WORD = new Set([
  'a', 'an', 'the', 'of', 'to', 'for', 'as', 'and', 'is', 'are', 'it', 'its', 'this', 'that', 'our',
  'in', 'on', 'from', 'with', 'please', 'remove', 'delete', 'drop', 'stop', 'following', 'follow',
  'rule', 'rules', 'instruction', 'instructions',
])

function words(said: string): string[] {
  return said
    .toLowerCase()
    .split(/[^a-z0-9/]+/)
    .filter((w) => w.length > 2 && !NOT_A_RULE_WORD.has(w))
}

/** A word as a match reads it: its plural and singular are the same word (dates matches date). */
function stem(word: string): string {
  return word.length > 3 ? word.replace(/s$/, '') : word
}

/**
 * The instruction a remove message names, by its number ("remove instruction 2") or by its words
 * ("stop following the date rule"), or null when it names none of them
 * (legal-review-instruction.f.number). The number counts the table's instructions in their saved
 * order; the words match one instruction's own words, the fuller match winning.
 */
export function instructionFor(
  instructions: ReviewTableInstruction[],
  message: string,
): ReviewTableInstruction | null {
  const number = /instruction\D{0,12}?(\d+)/i.exec(message)?.[1]
  if (number) return instructions[Number(number) - 1] ?? null
  const said = new Set(words(message).map(stem))
  let best: ReviewTableInstruction | null = null
  let bestHits = 0
  for (const i of instructions) {
    const hits = words(i.text).filter((w) => said.has(stem(w))).length
    if (hits > bestHits) {
      best = i
      bestHits = hits
    }
  }
  return best
}

/** What a remove of an instruction answered: the rule it took, or why it took none. */
export interface InstructionRemoveResult {
  /** archived: an archived table is answered from and never changed */
  kind: 'removed' | 'not-found' | 'not-allowed' | 'archived'
  /** the instruction the remove took, its own words in {rule} of the reply */
  instruction?: ReviewTableInstruction
}

/**
 * Remove one of a table's instructions at once, by its number or by its words, with no card and no
 * Undo: the answers already in the table stay as they are, and later readings no longer follow it
 * (legal-review-instruction.remove.r.answers-already-in-the-table-dont-change). The instructions
 * after it number again, so the list always reads 1, 2, 3 — the numbering is their saved order in
 * listInstructions. Who may is legal-review-table.c.may-change-columns.
 */
export async function removeInstruction(
  tableId: string,
  message: string,
  personId = store.meId,
): Promise<InstructionRemoveResult | null> {
  return held(() => {
    const table = store.tables.find((t) => t.id === tableId)
    if (!table) return null
    // an archived table is answered from, never changed
    // (conv.review-table-chat.r.archived-owner-legal-admins-clavia-still)
    if (table.status === 'archived') return { kind: 'archived' }
    if (!mayChangeColumns(tableId, personId)) return { kind: 'not-allowed' }
    const found = instructionFor(
      store.instructions.filter((i) => i.tableId === tableId),
      message,
    )
    if (!found) return { kind: 'not-found' }
    store.instructions = store.instructions.filter((i) => i.id !== found.id)
    // No history row and no table write: saving, changing and removing an instruction shows only in
    // the chat's messages, which are part-1's, and no record is written
    // (legal-review-instruction.history.none).
    return { kind: 'removed', instruction: { ...found } }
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

/* ── the table's chat (LB-1989, feat.review-table-chat) ───────────────────── */

/**
 * The chat's turns, oldest first: every turn the chat draws, from the one store, so the chat and
 * the table never disagree about the table a person just changed (hp.one-store). The intro turn's
 * counts are filled in from the store's own counts for that table.
 */
export async function listChatTurns(tableId: string): Promise<ChatTurn[]> {
  const counts = store.chatCounts[tableId]
  return (store.chatTurns[tableId] ?? []).map((t) => ({
    ...t,
    answer: t.answer ? (t.answer.intro && counts ? fillChatCounts(t.answer, counts) : { ...t.answer }) : undefined,
  }))
}

/**
 * The intro turn's words with the table's counts in them: {documents}, {columns}, {verified},
 * {needReview}, {flagged} and {newDocuments}, with "answer is"/"answers are" and "is"/"are" for a
 * count of one. The 3-new-documents sentence goes when no new document arrived (the design's own
 * `newd() ? … : ''`).
 */
export function fillChatCounts(answer: ChatAnswer, counts: ReviewTableChatCounts): ChatAnswer {
  const words: Record<string, string> = {
    documents: String(counts.documents),
    columns: String(counts.columns),
    verified: String(counts.verified),
    needReview: String(counts.needReview),
    flagged: String(counts.flagged),
    newDocuments: String(counts.newDocuments),
    verifiedIsOne: counts.verified === 1 ? 'answer is' : 'answers are',
    flaggedIsOne: counts.flagged === 1 ? 'is' : 'are',
  }
  const fill = (s: string) => s.replace(/\{(\w+)\}/g, (m, key: string) => words[key] ?? m)
  // the new-documents sentence is drawn only while new documents have arrived (the design's own
  // `RVAPI.newd() ? … : ''`); its paragraph is dropped before the counts are filled in
  const body = answer.body
    .filter((para) => counts.newDocuments > 0 || !para.some((seg) => typeof seg === 'string' && seg.includes('{newDocuments}')))
    .map((para) => para.map((seg) => (typeof seg === 'string' ? fill(seg) : seg)))
  return { ...answer, body, suggestions: [...answer.suggestions] }
}

/** What a table's chat says its table holds; the intro turn and a chat change read it. */
export async function chatCounts(tableId: string): Promise<ReviewTableChatCounts | null> {
  const c = store.chatCounts[tableId]
  return c ? { ...c } : null
}

/** One document a citation opens, with the passage it highlights. */
export async function chatDocument(documentId: string): Promise<ChatDocument | null> {
  const d = SAMPLE_CHAT_DOCUMENTS.find((x) => x.id === documentId)
  return d ? { ...d, paragraphs: [...d.paragraphs] } : null
}

/**
 * Which fixed answer a message gets, in the order the book tests a message in
 * (feat.review-table-chat.scope.message-order): a sync, a column asked for, the review questions,
 * a question about the documents, then the fallback. The chat answers from the sample; no model runs.
 */
export function chatAnswerIdFor(text: string): string {
  const t = text.toLowerCase()
  if (/sync/.test(t)) return 'sync'
  // a draft asked for — a notice or an email to a counterparty, or a renewal reminder — tested before
  // the generic column words it also carries, since "add" would otherwise catch it
  // (legal-review-chat.draft, hp.answer-order)
  if (isDraftAsk(t)) return 'draft'
  // a remove of one of the table's instructions (legal-review-instruction.remove), before the column
  // words it also carries, since it names a rule and not a column
  // and it says so: "instruction" or "rule", which a column, a row or a document named in the same
  // words does not ("remove the Termination column" stays a column change)
  if (/\b(remove|delete|drop)\b/.test(t) && /instruction|\brule\b/.test(t)) return 'remove-instruction'
  if (/stop following/.test(t)) return 'remove-instruction'
  // documents named, rather than a column: the confirm card first
  // (kind.review-chat-change.adds-documents-by-name)
  if (/add .*(documents|msas|contracts)|from the repository/.test(t)) return 'confirm-add'
  if (/column|add/.test(t)) return 'add-column'
  if (/review|check|unsure|sure/.test(t)) return 'review'
  if (/end|walk|terminat|acquir|buy|control|consent/.test(t)) return 'change-of-control'
  if (/non-compete|noncompete|insurance|governing law/.test(t)) return 'offer-card'
  return 'table-read'
}

/** One fixed answer written as Clavia's turn, with the change it made on the table. */
export interface ChatReply {
  answer: ChatAnswer
  /** what its change did, for the line that offers Undo; null when it changed nothing */
  done: ChatChangeDone | null
}

/** Fill the {placeholders} of an answer's words with the values the store has for them. */
function fillWords(body: ChatBody, fill: Record<string, string> = {}): ChatBody {
  const put = (s: string) => s.replace(/\{(\w+)\}/g, (m, key: string) => fill[key] ?? m)
  return body.map((para) => para.map((seg) => (typeof seg === 'string' ? put(seg) : { ...seg })))
}

/** Write one fixed sample answer as Clavia's turn, under the person's last message. */
async function sayChatAnswer(
  tableId: string,
  answerId: string,
  fill: Record<string, string> = {},
): Promise<ChatReply | null> {
  const answer = SAMPLE_CHAT_ANSWERS[answerId]
  if (!answer) return null
  const said = { ...answer, body: fillWords(answer.body, fill) }
  await held(() => {
    const turns = store.chatTurns[tableId] ?? (store.chatTurns[tableId] = [])
    turns.push({ id: nextId('ans'), who: 'clavia', answer: said })
  })
  const done = said.effect ? await applyChatChange(tableId, said.effect) : null
  return { answer: said, done }
}

/** Write the person's message as their own turn. */
export async function sayInChat(tableId: string, text: string): Promise<ChatTurn | null> {
  if (!store.tables.some((t) => t.id === tableId)) return null
  return held(() => {
    const turns = store.chatTurns[tableId] ?? (store.chatTurns[tableId] = [])
    const turn: ChatTurn = { id: nextId('msg'), who: 'me', text: text.trim() }
    turns.push(turn)
    return { ...turn }
  })
}

/**
 * Write the answer a message gets, under the person's last turn. A remove of one of the table's
 * instructions goes through the store's own write first, so the reply carries the instruction it
 * took, or why it took none (legal-review-instruction.remove). Otherwise a which-ones question is
 * counted from the table's own cells (legal-review-chat.answer-which-ones); anything else gets the
 * fixed sample answer its words fit (feat.review-table-chat.scope.message-order).
 */
export async function answerInChat(tableId: string, text: string): Promise<ChatReply | null> {
  if (!store.tables.some((t) => t.id === tableId)) return null
  const answerId = chatAnswerIdFor(text)
  if (answerId === 'draft') {
    const req = draftRequestFor(tableId, text)
    if (req) return writeDrafts(tableId, req, termIn(text))
  }
  if (answerId === 'remove-instruction') {
    const removed = await removeInstruction(tableId, text)
    if (!removed) return null
    if (removed.kind === 'archived') return sayChatAnswer(tableId, 'instruction-archived')
    if (removed.kind === 'not-allowed') return sayChatAnswer(tableId, 'instruction-not-allowed')
    if (removed.kind === 'not-found') return sayChatAnswer(tableId, 'instruction-not-found')
    return sayChatAnswer(tableId, 'instruction-removed', { rule: removed.instruction?.text ?? '' })
  }
  const q = whichOnesFor(tableId, text)
  // an option of a Single select, Multi-select or Yes / No column, an amount, a clause's presence or
  // a column's answers across the table are counted shapes the fixed sample answers cannot be, so
  // they are asked of the cells first — their words name the column's own options, and a column name
  // like "Change of control" or an option like "Buyer" also fits a sample answer's own words
  // (legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option)
  if (q && q.kind !== 'value') return sayWhichOnes(tableId, whichOnesAnswerFrom(q), q)
  // the sample's own kinds are tested first (feat.review-table-chat.scope.message-order); a question
  // that fits none of them is asked of the table's cells, which is what a which-ones question is
  // (legal-review-chat.answer-which-ones). table-read is a question answered from the table;
  // offer-card is a question needing a column the table has not, and a question about a column the
  // table does have stays a which-ones question, counted from its cells; one about a column it has
  // not stays the offer card (legal-review-column.offer-from-a-question)
  if (answerId === 'table-read' || answerId === 'offer-card') {
    if (q) return sayWhichOnes(tableId, whichOnesAnswerFrom(q), q)
  }
  return sayChatAnswer(tableId, answerId)
}

/**
 * Send a message in a table's chat: it is written as the person's turn, the fixed sample answer is
 * written under it, and the change the answer makes is made through this module's own writes, so the
 * table shows it in the same session (kind.review-chat-change, hp.one-store). An answer that waits
 * on a card changes nothing until the card is answered. Returns the answer and what its change did.
 */
export async function askInChat(tableId: string, text: string): Promise<ChatReply | null> {
  const said = await sayInChat(tableId, text)
  if (!said) return null
  return answerInChat(tableId, text)
}

/** What a chat change did, so its line can offer Undo (kind.review-chat-change). */
export interface ChatChangeDone {
  kind: ChatEffect['kind']
  /** what to undo with: the column or the rows the change made */
  columnId?: string
  rowIds?: string[]
  /** a filter change's own words, and the rule it set (legal-review-view.change-from-chat) */
  label?: string
  total?: number
}

/**
 * Make the change an answer carries, through the same writes the table's own controls use, and move
 * the chat's own counts with it, so the chat and the table say the same thing (hp.one-store).
 */
export async function applyChatChange(tableId: string, effect: ChatEffect): Promise<ChatChangeDone> {
  if (effect.kind === 'add-column') {
    const column = await addColumn(tableId, effect.name, effect.question, 'text')
    await held(() => {
      const counts = store.chatCounts[tableId]
      if (counts) counts.columns += 1
    })
    return { kind: 'add-column', columnId: column?.id }
  }
  if (effect.kind === 'filter') {
    // a view change by chat is the asker's own, at once, with Undo, and replaces their rules
    // (legal-review-view.change-from-chat.r.everyone-chat-change-only-asker-view, .r.a-chat-filter-…)
    const total = store.rows.filter((r) => r.tableId === tableId).length
    return held(() => {
      chatFilters[tableId] = { tableId, rowIds: [...effect.rowIds], label: effect.label, total }
      return { kind: 'filter', rowIds: [...effect.rowIds], label: effect.label, total }
    })
  }
  const rowIds: string[] = []
  for (const name of SYNCED_DOCUMENT_NAMES.slice(0, effect.documents)) {
    const row = await addRow(tableId, name, 'Repository')
    if (row) rowIds.push(row.id)
  }
  await held(() => {
    const counts = store.chatCounts[tableId]
    if (counts) {
      counts.documents += rowIds.length
      counts.newDocuments = 0
    }
  })
  return { kind: 'sync', rowIds }
}

/** Undo a chat change: the column goes with its answers, the synced rows go, the filter is cleared. */
export async function undoChatChange(tableId: string, done: ChatChangeDone): Promise<boolean> {
  if (done.kind === 'add-column') return done.columnId ? (await removeColumn(tableId, done.columnId)) !== null : false
  if (done.kind === 'filter') return clearChatViewFilter(tableId)
  for (const rowId of done.rowIds ?? []) await removeRow(tableId, rowId)
  return true
}

/* ── which ones answers (LB-1854, legal-review-chat.answer-which-ones) ──────── */

/**
 * One document a which-ones answer matched, with the value it matched and the cell it sits in, so
 * its chip can open that cell (legal-review-chat.answer-which-ones.t.these-n: "each a chip that
 * selects its cell").
 */
export interface WhichOnesHit {
  rowId: string
  columnId: string
  name: string
  value: string
}

/**
 * A which-ones question worked out from the person's words, and what the table's own cells answer
 * (legal-review-chat.answer-which-ones): a value, an amount over or under a figure, an option of a
 * Single select, Multi-select or Yes / No column, whether a clause is there at all, or a column's
 * answers across the table.
 */
export interface WhichOnes {
  column: ReviewTableColumn
  kind: 'value' | 'amount' | 'option' | 'presence' | 'across'
  /** the value asked for, in the person's own words */
  asked: string
  /** how an amount is compared, when kind is amount */
  compare?: 'over' | 'under'
  /** the figure asked for, when kind is amount */
  amount?: number
  hits: WhichOnesHit[]
  /** answers that cannot be compared (a rule in words, another currency), each with its value */
  leftOut: WhichOnesHit[]
  /** for option and across: every option with its count, the one asked about first */
  counts: { value: string; n: number }[]
  /** documents with no answer at all for the column (Not found and Not applicable) */
  notFound: number
  /** every document of the table */
  total: number
}

/** How many matches are listed in the chat before the card asks (5 or fewer are listed). */
export const WHICH_ONES_LIST_LIMIT = 5
/** How many matches a List them message numbers before it says how many more there are. */
export const WHICH_ONES_NUMBER_LIMIT = 50

const LOWERCASE = (s: string) => s.toLowerCase().replace(/[’‘]/g, "'")
const WORDY = (s: string) => LOWERCASE(s).replace(/[^a-z0-9$.,'%]+/g, ' ').replace(/\s+/g, ' ').trim()

/** The words a question may use for a column instead of its name (sample columns and the book's). */
const COLUMN_SYNONYMS: Record<string, string[]> = {
  'notice period': ['notice', 'days notice', 'days'],
  'notice to stop': ['notice'],
  'liability cap': ['cap', 'liability cap'],
  'cap amount': ['cap', 'cap amount'],
  'change of control': ['change of control', 'consent', 'acquired', 'acquisition', 'buy'],
  'assignment needs consent': ['assign', 'assignment', 'consent'],
  'auto-renewal': ['renew', 'renewal', 'auto renewal'],
  'auto-renews?': ['renew', 'renewal', 'auto renewal'],
  'governing law': ['governing law', 'law'],
  'our side': ['side', 'buyer', 'seller'],
  'exit without cause': ['end early', 'exit', 'walk away', 'without cause'],
  'renewal date': ['renewal date', 'expiry', 'expires'],
  counterparty: ['counterparty', 'other party'],
}

/** The words of a question that carry no value of their own. */
const QUESTION_FILLER = new Set([
  'which', 'ones', 'one', 'documents', 'document', 'contracts', 'contract', 'the', 'a', 'an', 'of',
  'for', 'to', 'in', 'on', 'is', 'are', 'was', 'were', 'that', 'with', 'have', 'has', 'do',
  'does', 'what', 'it', 'their', 'there', 'at', 'least', 'most', 'more', 'less', 'than', 'over',
  'under', 'above', 'below', 'give', 'gives', 'given', 'as', 'rule', 'words', 'answer', 'answers',
  'tell', 'me', 'show', 'all', 'across', 'table', 'please', 'whose', 'who', 'any',
])

/**
 * The column a question is about: the one whose name, or whose own synonyms, the question's words
 * carry most of; null when the question names no column of the table.
 */
function columnFor(tableId: string, text: string): ReviewTableColumn | null {
  const words = ` ${WORDY(text)} `
  let best: { column: ReviewTableColumn; score: number } | null = null
  for (const column of store.columns.filter((c) => c.tableId === tableId)) {
    const name = WORDY(column.name)
    let score = 0
    const nameWords = name.split(' ').filter((w) => w.length > 2)
    for (const w of nameWords) if (words.includes(` ${w} `)) score += 2
    if (name.length > 3 && words.includes(` ${name} `)) score += 4
    for (const syn of COLUMN_SYNONYMS[name] ?? []) if (words.includes(` ${syn} `)) score += 3
    if (score > 0 && (!best || score > best.score)) best = { column, score }
  }
  return best?.column ?? null
}

/** The number and unit a question's amount carries, as "$1m" → 1,000,000 and "60 days" → 60. */
function amountIn(text: string): number | null {
  const m = /\$?\s*([0-9][0-9,]*\.?[0-9]*)\s*(m|million|k|thousand|bn|billion)?/i.exec(text)
  if (!m) return null
  const n = Number(m[1]!.replace(/,/g, ''))
  if (Number.isNaN(n)) return null
  const unit = (m[2] ?? '').toLowerCase()
  if (unit === 'm' || unit === 'million') return n * 1_000_000
  if (unit === 'k' || unit === 'thousand') return n * 1_000
  if (unit === 'bn' || unit === 'billion') return n * 1_000_000_000
  return n
}

/** The currency a value carries, as "USD 3,000,000" → USD and "$1m" → USD; null when it carries none. */
function currencyIn(text: string): string | null {
  const code = /\b(usd|eur|gbp|jpy|chf|aud|cad)\b/i.exec(text)
  if (code) return code[1]!.toUpperCase()
  if (/\$/.test(text)) return 'USD'
  if (/£/.test(text)) return 'GBP'
  if (/€/.test(text)) return 'EUR'
  return null
}

/** Every answer a column holds, one per row, with the row and document it belongs to. */
function columnAnswers(tableId: string, columnId: string): { rowId: string; name: string; value: string; empty: boolean }[] {
  const rows = store.rows.filter((r) => r.tableId === tableId)
  return rows.map((row) => {
    const answer = store.answers.find((a) => a.rowId === row.id && a.columnId === columnId)
    const name = store.documents.find((d) => d.id === row.documentId)?.name ?? ''
    // an answer with no value, or one marked Not found or Not applicable, is no answer at all
    const empty = !answer || !answer.value.trim() || answer.emptyKind === 'not-found' || answer.emptyKind === 'not-applicable'
    return { rowId: row.id, name, value: answer?.value ?? '', empty }
  })
}

/** The options a column's answers carry, in the order first met (a Multi-select answer is its parts). */
function optionsOf(tableId: string, columnId: string): string[] {
  const seen: string[] = []
  for (const a of columnAnswers(tableId, columnId)) {
    if (a.empty) continue
    for (const part of a.value.split(', ')) if (part && !seen.includes(part)) seen.push(part)
  }
  return seen
}

/**
 * Work out a which-ones question from the person's words against the table's own cells: the column
 * it names and what it asks of it (legal-review-chat.answer-which-ones). Null when the words name
 * no column of the table, or ask nothing a which-ones answer can count.
 */
export function whichOnesFor(tableId: string, text: string): WhichOnes | null {
  if (!store.tables.some((t) => t.id === tableId)) return null
  const column = columnFor(tableId, text)
  if (!column) return null
  const words = WORDY(text)
  const answers = columnAnswers(tableId, column.id)
  const total = answers.length
  const notFound = answers.filter((a) => a.empty).length
  const hit = (a: { rowId: string; name: string; value: string }): WhichOnesHit => ({
    rowId: a.rowId,
    columnId: column.id,
    name: a.name,
    value: a.value,
  })

  // what are the notice periods? — a column's answers across the table
  if (/^(what|which) (are|is) the /.test(words) && !/ (have|has|with|need|needs|require|requires) /.test(words)) {
    const byValue = new Map<string, number>()
    for (const a of answers) if (!a.empty) byValue.set(a.value, (byValue.get(a.value) ?? 0) + 1)
    const counts = [...byValue.entries()].map(([value, n]) => ({ value, n })).sort((x, y) => y.n - x.n || x.value.localeCompare(y.value))
    return { column, kind: 'across', asked: column.name, hits: [], leftOut: [], counts, notFound, total }
  }

  // the words the question puts after the column, in the person's own case, with the filler gone
  const nameWords = WORDY(column.name).split(' ')
  const askedWords = text
    .replace(/[?!.]+$/, '')
    .split(/\s+/)
    .filter((w) => {
      const l = WORDY(w)
      return l.length > 0 && !QUESTION_FILLER.has(l) && !nameWords.includes(l)
    })
    .join(' ')
    .trim()

  // an amount over or under a figure
  const compare = /\b(over|above|more than|at least|greater than|higher than)\b/.test(words)
    ? 'over'
    : /\b(under|below|less than|at most|lower than|fewer than)\b/.test(words)
      ? 'under'
      : null
  const amount = amountIn(askedWords)
  if (compare && amount !== null && /(cap|amount|fee|price|days|months|years|notice)/.test(`${WORDY(column.name)} ${words}`)) {
    const wanted = currencyIn(askedWords) ?? (column.type === 'currency' ? currencyIn(answers.find((a) => !a.empty)?.value ?? '') : null)
    const hits: WhichOnesHit[] = []
    const leftOut: WhichOnesHit[] = []
    for (const a of answers) {
      if (a.empty) continue
      const n = amountIn(a.value)
      const cur = currencyIn(a.value)
      // an answer that is a rule in words, or in another currency, is never converted: it is left out.
      // A currency column's answer with no currency is a rule in words ("12 months of fees")
      const comparable = n !== null && (column.type === 'currency' ? cur !== null : true) && (wanted === null || cur === null || cur === wanted)
      if (!comparable) {
        leftOut.push(hit(a))
        continue
      }
      if ((compare === 'over' && n > amount) || (compare === 'under' && n < amount)) hits.push(hit(a))
    }
    return {
      column,
      kind: 'amount',
      asked: `${compare === 'over' ? 'over' : 'under'} ${askedWords}`.trim(),
      compare,
      amount,
      hits,
      leftOut,
      counts: [],
      notFound,
      total,
    }
  }

  // an option of a Single select, Multi-select or Yes / No column, counted by option
  // (legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option)
  const pickList = column.type === 'single' || column.type === 'multi' || column.type === 'yes-no'
  const options = column.type === 'yes-no' ? ['Yes', 'No'] : pickList ? optionsOf(tableId, column.id) : []
  const askedOption = options.find((o) => words.includes(` ${WORDY(o)} `)) ?? options.find((o) => WORDY(askedWords) === WORDY(o))
  if (askedOption) {
    const counts = new Map<string, number>()
    for (const o of options) counts.set(o, 0)
    const hits: WhichOnesHit[] = []
    for (const a of answers) {
      if (a.empty) continue
      for (const part of a.value.split(', ')) counts.set(part, (counts.get(part) ?? 0) + 1)
      if (a.value.split(', ').includes(askedOption)) hits.push(hit(a))
    }
    const counted = [...counts.entries()].map(([value, n]) => ({ value, n }))
    // the option asked about first, then the rest by count
    counted.sort((x, y) => (x.value === askedOption ? -1 : y.value === askedOption ? 1 : y.n - x.n || x.value.localeCompare(y.value)))
    return { column, kind: 'option', asked: askedOption, hits, leftOut: [], counts: counted, notFound, total }
  }

  // whether a clause is there at all: the question names only the column, and asks for no value
  if (askedWords.length === 0) {
    const hits = answers.filter((a) => !a.empty).map(hit)
    return { column, kind: 'presence', asked: column.name, hits, leftOut: [], counts: [], notFound, total }
  }
  // a value: the answer's own words, with the filler both sides carry taken out ("England and Wales"
  // answers "which have England and Wales in Governing law?")
  const content = (s: string) => WORDY(s).split(' ').filter((w) => !QUESTION_FILLER.has(w) && w !== 'and').join(' ').trim()
  const wanted = content(askedWords)
  const hits = answers.filter((a) => !a.empty && content(a.value) === wanted).map(hit)
  return { column, kind: 'value', asked: askedWords, hits, leftOut: [], counts: [], notFound, total }
}

/**
 * The answer a which-ones question gets, or null when the words are not one (the chat then falls
 * back to its fixed sample answers). Its words and shape are the book's own
 * (legal-review-chat.answer-which-ones.r.* and t.*).
 */
export function whichOnesAnswer(tableId: string, text: string): ChatAnswer | null {
  const q = whichOnesFor(tableId, text)
  return q ? whichOnesAnswerFrom(q) : null
}

/** The answer a worked-out which-ones question gets, from the counts its cells gave. */
function whichOnesAnswerFrom(q: WhichOnes): ChatAnswer {
  const m = q.total
  const n = q.hits.length

  if (q.kind === 'presence') {
    const others = q.total - q.hits.length
    return {
      step: 'Read the review table',
      body: [
        [`${q.hits.length} of the ${m} documents have an answer for ${q.column.name}:`],
        q.hits.slice(0, WHICH_ONES_NUMBER_LIMIT).map((h) => ({ text: h.name, value: h.value, rowId: h.rowId, columnId: q.column.id })),
        [`The other ${others} don’t mention it.`],
      ],
      suggestions: [],
    }
  }

  if (q.kind === 'across') {
    const top = q.counts.slice(0, 3)
    const rest = q.counts.slice(3)
    const body: ChatBody = [
      [`${q.column.name} across ${m} documents: ${top.map((c) => `${c.value} in ${c.n}`).join(', ')}. Not found in ${q.notFound}.`],
    ]
    if (rest.length) {
      body.push([
        `and ${rest.length} others, for example: `,
        ...rest.slice(0, 5).map((c) => ({ text: `${c.value} · ${c.n}` })),
      ])
    }
    return { step: 'Read the review table', body, suggestions: [] }
  }

  if (q.kind === 'option') {
    // counted by option, the option asked about first (…r.pick-lists-yes-no-counted-option, t.counted-by-option)
    const parts = q.counts.map((c) => (c.value === q.asked ? `${c.n} of the ${m}: ${c.value}.` : `${c.value}: ${c.n}.`))
    return { step: 'Read the review table', body: [[parts.join(' ')]], suggestions: [] }
  }

  // an amount answer adds the ones left out, with chips to them
  // (…r.comparisons-amounts-cap-over-more-days, t.left-out-in-words)
  const leftOutBody: ChatBody = q.leftOut.length
    ? [[`${q.leftOut.length} give the ${q.column.name.toLowerCase()} as a rule in words, so I left them out: `, ...q.leftOut.slice(0, WHICH_ONES_LIST_LIMIT).map((h) => ({ text: h.name, value: h.value, rowId: h.rowId, columnId: q.column.id }))]]
    : []

  // no match at all: said with the column and the value, and nothing is filtered
  if (n === 0) {
    return {
      step: 'Read the review table',
      body: [[`None of the ${m} documents has a ${q.column.name} that is ${q.asked}.`], ...leftOutBody],
      suggestions: [],
    }
  }

  // 5 or fewer: These N, each a chip with its value
  if (n <= WHICH_ONES_LIST_LIMIT) {
    return {
      step: 'Read the review table',
      body: [
        [`These ${n}:`],
        q.hits.map((h) => ({ text: h.name, value: h.value, rowId: h.rowId, columnId: q.column.id })),
        ...leftOutBody,
      ],
      suggestions: [],
    }
  }

  // more than 5: the count, then the card List them here, or filter the table?
  return {
    step: 'Read the review table',
    body: [[`${q.column.name} is ${q.asked} for ${n} of the ${m} documents.`], ...leftOutBody],
    suggestions: [],
    card: {
      id: 'list-them-or-filter',
      question: 'List them here, or filter the table?',
      options: [{ label: 'List them' }, { label: 'Filter the table', recommended: true }],
    },
  }
}

/** The which-ones question a turn waits on the card for, by table. */
const pendingWhichOnes: Record<string, WhichOnes> = {}

/** Write Clavia's turn for a which-ones answer, with the change its filter effect makes. */
async function sayWhichOnes(tableId: string, answer: ChatAnswer, q: WhichOnes | null): Promise<ChatReply> {
  const said: ChatAnswer = { ...answer, body: answer.body.map((p) => [...p]), suggestions: [...answer.suggestions] }
  if (q && said.card) pendingWhichOnes[tableId] = q
  await held(() => {
    const turns = store.chatTurns[tableId] ?? (store.chatTurns[tableId] = [])
    turns.push({ id: nextId('ans'), who: 'clavia', answer: said })
  })
  const done = said.effect ? await applyChatChange(tableId, said.effect) : null
  return { answer: said, done }
}

/**
 * The words a List them reply carries: These N, up to 50 numbered with their values, then and N
 * more in the table with Filter the table when there are more
 * (legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter).
 */
function listThemAnswer(q: WhichOnes): ChatAnswer {
  const shown = q.hits.slice(0, WHICH_ONES_NUMBER_LIMIT)
  const more = q.hits.length - shown.length
  const body: ChatBody = [
    [`These ${q.hits.length}:`],
    ...shown.map((h, i) => [`${i + 1}. `, { text: h.name, value: h.value, rowId: h.rowId, columnId: q.column.id }] as ChatSeg[]),
  ]
  if (more > 0) body.push([`and ${more} more in the table with Filter the table`])
  return { step: 'Read the review table', body, suggestions: [] }
}

/** The words a Filter the table reply carries, with Show all clearing the asker's own filter. */
function filteredAnswer(q: WhichOnes): ChatAnswer {
  return {
    step: 'Read the review table',
    body: [
      [
        `Filtered the table to the ${q.hits.length}. `,
        { text: `Show all ${q.total}`, showAll: true },
      ],
    ],
    suggestions: [],
  }
}

/* ── drafts (LB-1793, legal-review-chat.draft) ─────────────────────────────── */

/**
 * How many drafts are written at once. Up to this many go straight into the chat; more than this
 * asks first on the confirm card (legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due).
 */
export const DRAFTS_ASK_FIRST_OVER = 5

/** A message asking for a draft, worked out from its words (legal-review-chat.draft). */
export interface DraftRequest {
  kind: DraftKind
  /** the counterparties to draft to; empty when none was named (Clavia then asks which contract) */
  counterparties: string[]
  /** true when the ask is for the ones due in a window rather than one named counterparty */
  several: boolean
}

/** Whether a message asks for a draft: it drafts or writes a notice or an email, or asks for a reminder. */
function isDraftAsk(t: string): boolean {
  if (/\brenewal reminders?\b/.test(t)) return true
  if (!/\b(draft|write)\b/.test(t)) return false
  return /\b(notice|email|non-renewal|nonrenewal)\b/.test(t)
}

/** The counterparty in a document's name, as the sample names it. */
function counterpartyOf(documentName: string): string {
  const base = documentName.replace(/\.[a-z]+$/i, '')
  const dash = base.indexOf('—') >= 0 ? '—' : base.indexOf('–') >= 0 ? '–' : ''
  if (!dash) return base.trim()
  const [before, after] = base.split(dash, 2).map((s) => s.trim())
  if (!before) return after ?? ''
  // an amendment names its counterparty after the dash ("Amendment 1 – Thornfield IT")
  return /^amendment/i.test(before) ? (after ?? before) : before
}

/** The counterparty a message names, as the sample knows it; null when it names none. */
function counterpartyIn(tableId: string, text: string): string | null {
  const words = ` ${WORDY(text)} `
  const known = [
    ...SAMPLE_DRAFT_CONTRACTS.map((c) => c.counterparty),
    ...store.documents.filter((d) => d.tableId === tableId).map((d) => counterpartyOf(d.name)),
    ...store.rows.filter((r) => r.tableId === tableId).map((r) => counterpartyOf(r.file ?? '')),
  ]
  let best: { name: string; at: number } | null = null
  for (const name of known) {
    if (!name) continue
    const first = WORDY(name).split(' ')[0] ?? ''
    if (!first || !words.includes(` ${first} `)) continue
    const at = words.indexOf(` ${first} `)
    if (!best || at < best.at) best = { name, at }
  }
  return best?.name ?? null
}

/**
 * The draft a message asks for, or null when it is not a draft ask: a notice or an email to one
 * counterparty, a renewal reminder for several, or nothing named at all
 * (legal-review-chat.draft, which then asks which contract).
 */
export function draftRequestFor(tableId: string, text: string): DraftRequest | null {
  const t = LOWERCASE(text)
  if (!isDraftAsk(t)) return null
  // the words say which draft: an email when it says email, otherwise a notice of non-renewal
  // (a renewal reminder is a notice)
  const kind: DraftKind = /\bemail\b/.test(t) ? 'email' : 'notice'
  const named = counterpartyIn(tableId, text)
  if (named) return { kind, counterparties: [named], several: false }
  // several counterparties, none named: the ones due in a window ("a renewal reminder for the ones
  // due in December") — one draft each, and the card first when there are more than DRAFTS_ASK_FIRST_OVER
  if (/\brenewal reminders?\b|\bones due\b|\bthey are due\b|\bdue in\b/.test(t)) {
    return { kind, counterparties: [...SAMPLE_DRAFTS_DUE_IN_DECEMBER], several: true }
  }
  return { kind, counterparties: [], several: false }
}

/** The term an email asks about, as the ask's own words have it ("the liability cap"). */
function termIn(text: string): string {
  const m = /\babout the ([a-z0-9’' -]+?)\s*(?:[.?!]|$)/i.exec(text)
  return (m?.[1] ?? 'liability cap').trim().toLowerCase()
}

/** The title-case name of a term, as a column would be named ("liability cap" → "Liability cap"). */
function titleCase(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

/** The counterparty's contract facts, from the sample; a table's own document names the type. */
function contractFor(tableId: string, counterparty: string): DraftContract {
  const want = LOWERCASE(counterparty)
  const first = (s: string) => WORDY(s).split(' ')[0] ?? ''
  const known =
    SAMPLE_DRAFT_CONTRACTS.find((c) => LOWERCASE(c.counterparty) === want) ??
    SAMPLE_DRAFT_CONTRACTS.find((c) => first(c.counterparty) === first(counterparty))
  if (known) return known
  // a counterparty the sample does not name (a table's own document): its type comes from the
  // document's name, and every other fact is read from the document itself, so the draft is honest
  // about what it does not know
  const doc = store.documents.find((d) => d.tableId === tableId && LOWERCASE(d.name).includes(want))
  const kind = doc ? (doc.name.split(/[—–]/)[1] ?? '').replace(/\.[a-z]+$/i, '').trim() : ''
  return {
    counterparty,
    type: kind || 'Agreement',
    start: '',
    clause: '',
    renewalDate: '',
    renewalClause: '',
    noticeDays: 0,
    noticeClause: '',
    term: 'liability cap',
    termValue: '',
    termClause: '',
  }
}

/** The row in the table that belongs to a counterparty, or undefined when the table has none. */
function rowForCounterparty(tableId: string, counterparty: string): ReviewTableRow | undefined {
  const name = LOWERCASE(counterparty)
  const first = WORDY(counterparty).split(' ')[0] ?? name
  const fileOf = (r: ReviewTableRow) => LOWERCASE(r.file ?? store.documents.find((d) => d.id === r.documentId)?.name ?? '')
  const rows = store.rows.filter((r) => r.tableId === tableId)
  return rows.find((r) => fileOf(r).includes(name)) ?? rows.find((r) => fileOf(r).includes(first))
}

/** The table's column named after a term, or null when the table has none. */
function columnNamed(tableId: string, name: string): ReviewTableColumn | null {
  const want = WORDY(name)
  const cols = store.columns.filter((c) => c.tableId === tableId)
  return (
    cols.find((c) => WORDY(c.name) === want) ??
    cols.find((c) => WORDY(c.name).includes(want) || want.includes(WORDY(c.name))) ??
    null
  )
}

/** What one answer a draft is filled from says, and where it was read (legal-review-chat.draft). */
export interface DraftRead {
  /** the term, as the draft names it */
  name: string
  value: string
  /** the clause it was read at, as "14.2", when one is known */
  clause?: string
  verified: boolean
  /** read from the counterparty's document: the table has no column for it, or no answer in that row */
  fromDocument: boolean
}

/** The clause inside a citation, as "p. 14, §14.4" → "14.4". */
function clauseOf(citation: string | undefined): string | undefined {
  const m = citation ? /§\s*([0-9]+(?:\.[0-9]+)*)/.exec(citation) : null
  return m?.[1]
}

/** The answer a table's own cell holds for a term, or null when the table has no column or no answer. */
function cellReadFor(tableId: string, rowId: string, name: string): DraftRead | null {
  const column = columnNamed(tableId, name)
  if (!column) return null
  const answer = store.answers.find((a) => a.rowId === rowId && a.columnId === column.id)
  if (!answer || !answer.value.trim() || answer.emptyKind) return null
  return { name: column.name, value: answer.value, clause: clauseOf(answer.citation), verified: answer.verified, fromDocument: false }
}

/** An answer read straight from the counterparty's document, at its clause, with nobody's verification. */
function documentRead(name: string, value: string, clause: string | undefined): DraftRead {
  return { name, value, clause, verified: false, fromDocument: true }
}

/**
 * The answers a draft is filled from: for a notice its Renewal date and Notice period; for an email
 * the column for the term asked about (the cap for a liability cap). Each is read from the table's
 * own row, and for any the table lacks it is read from the counterparty's document, citing the
 * clause — no column is added and none is offered
 * (legal-review-chat.draft.r.draft-counterparty-table-draft-non-renewal,
 * legal-review-chat.draft.r.table-chat-draft-reads-answers-needs).
 */
function draftReads(
  tableId: string,
  kind: DraftKind,
  contract: DraftContract,
  row: ReviewTableRow | undefined,
  term: string,
): DraftRead[] {
  const wanted = kind === 'notice' ? ['Renewal date', 'Notice period'] : [titleCase(term)]
  const out: DraftRead[] = []
  for (const name of wanted) {
    const fromCell = row ? cellReadFor(tableId, row.id, name) : null
    if (fromCell) {
      out.push(fromCell)
      continue
    }
    if (kind === 'notice') {
      out.push(
        /renewal date/i.test(name)
          ? documentRead(name, contract.renewalDate, contract.renewalClause)
          : documentRead(name, `${contract.noticeDays} days`, contract.noticeClause),
      )
    } else {
      out.push(documentRead(name, contract.termValue, contract.termClause))
    }
  }
  return out
}

/**
 * The sentences a draft adds for an answer nobody has verified: one for each answer read from the
 * table that is not verified, with the clause to check, and one for each term read straight from
 * the document with no column (legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says).
 * Nothing is said when every answer it drafts from is verified.
 */
function draftChecks(reads: DraftRead[]): ChatBody {
  const out: ChatBody = []
  for (const r of reads) {
    const name = r.name.toLowerCase()
    if (r.fromDocument) {
      out.push([
        r.clause
          ? `I read ${name} from clause ${r.clause}; it isn’t in the table, so nobody has verified it.`
          : `I read ${name} from the document; it isn’t in the table, so nobody has verified it.`,
      ])
      continue
    }
    if (!r.verified) {
      out.push([`The ${name} isn’t verified yet${r.clause ? `; check clause ${r.clause}` : ''} before you send it.`])
    }
  }
  return out
}

/** The notice: the lead line, then the letter, filled from the answers and signed with the asker's name. */
function noticeAnswer(contract: DraftContract, reads: DraftRead[], me: string, onHome: boolean): ChatAnswer {
  const renewal = reads.find((r) => /renewal date/i.test(r.name))
  const clause = renewal?.clause || contract.renewalClause
  const renewalDate = renewal?.value || contract.renewalDate
  const under = clause ? `under clause ${clause}` : 'under the renewal clause'
  const dated = contract.start ? ` dated ${contract.start}` : ''
  const on = renewalDate ? `, on ${renewalDate}` : ''
  return {
    step: onHome ? `Read the documents: ${contract.counterparty}` : 'Read the review table',
    body: [
      [
        `Here is a notice of non-renewal to ${contract.counterparty}, ${under}. If you meant to confirm the renewal instead, say so and I’ll redraft it. Edit it before you send it.`,
      ],
      [`Subject: Notice of non-renewal – ${contract.type}`],
      [`Dear ${contract.counterparty} team,`],
      [
        `We refer to the ${contract.type} between us and ${contract.counterparty}${dated}. In accordance with ${clause ? `clause ${clause}` : 'the renewal clause'}, we give notice that we do not wish the agreement to renew at the end of the current term${on}.`,
      ],
      ['Please confirm that you have received this notice.'],
      [`Kind regards, ${me}`],
      ...draftChecks(reads),
    ],
    suggestions: [],
  }
}

/** The email: the lead line, then Subject, greeting, the points with their clauses and a closing. */
function emailAnswer(contract: DraftContract, reads: DraftRead[], term: string, me: string, onHome: boolean): ChatAnswer {
  const read = reads[0]
  const clause = read?.clause ?? contract.termClause
  const value = read?.value || contract.termValue
  return {
    step: onHome ? `Read the documents: ${contract.counterparty}` : 'Read the review table',
    body: [
      [`Here is a draft to ${contract.counterparty}. Edit it before you send it.`],
      [`Subject: ${contract.type} – ${titleCase(term)}`],
      [`Dear ${contract.counterparty} team,`],
      [`On the ${term}: ${value}${clause ? `, under clause ${clause}` : ''}.`],
      ['Please tell us if you would like anything else in it.'],
      [`Kind regards, ${me}`],
      ...draftChecks(reads),
    ],
    suggestions: [],
  }
}

/** The asker's own name, as the sample prints it; the draft is signed with it. */
function meName(): string {
  return store.people.find((p) => p.id === store.meId)?.name ?? ''
}

/**
 * Write one draft per counterparty as Clavia's turns, nothing else: no column is added, nothing is
 * sent, and no history row is written (legal-review-chat.draft, legal-review-chat.history.none).
 */
async function sayDraftsFor(
  tableId: string,
  kind: DraftKind,
  names: string[],
  term: string,
): Promise<ChatReply[]> {
  const me = meName()
  const out: ChatReply[] = []
  for (const name of names) {
    const contract = contractFor(tableId, name)
    const row = rowForCounterparty(tableId, name)
    const reads = draftReads(tableId, kind, contract, row, term)
    const answer = kind === 'notice' ? noticeAnswer(contract, reads, me, false) : emailAnswer(contract, reads, term, me, false)
    await held(() => {
      const turns = store.chatTurns[tableId] ?? (store.chatTurns[tableId] = [])
      turns.push({ id: nextId('ans'), who: 'clavia', answer })
    })
    out.push({ answer, done: null })
  }
  return out
}

/**
 * Write the drafts a message asks for: none and the Which contract reply when no counterparty is
 * named, the confirm card first when more than DRAFTS_ASK_FIRST_OVER are asked for, and one draft
 * per counterparty otherwise (legal-review-chat.draft.r.no-counterparty-…, .r.draft-several-…).
 */
export async function writeDrafts(tableId: string, req: DraftRequest, term = 'liability cap'): Promise<ChatReply | null> {
  if (!store.tables.some((t) => t.id === tableId)) return null
  if (req.counterparties.length === 0) return sayChatAnswer(tableId, 'which-contract')
  if (req.counterparties.length > DRAFTS_ASK_FIRST_OVER) return sayDraftsCard(tableId, req)
  return (await sayDraftsFor(tableId, req.kind, req.counterparties, term))[0] ?? null
}

/** The confirm card asked before more than DRAFTS_ASK_FIRST_OVER drafts are written (kind.review-table-card). */
async function sayDraftsCard(tableId: string, req: DraftRequest): Promise<ChatReply> {
  const n = req.counterparties.length
  const answer: ChatAnswer = {
    step: 'Read the review table',
    body: [[`That’s ${n} drafts. I’ll write them one per counterparty in this chat. Go ahead?`]],
    suggestions: [],
    card: {
      id: 'write-drafts',
      question: `That’s ${n} drafts. I’ll write them one per counterparty in this chat. Go ahead?`,
      names: [...req.counterparties],
      kind: req.kind,
      options: [{ label: `Write ${n} drafts`, recommended: true }, { label: 'Cancel' }],
    },
  }
  await held(() => {
    const turns = store.chatTurns[tableId] ?? (store.chatTurns[tableId] = [])
    turns.push({ id: nextId('ans'), who: 'clavia', answer })
  })
  return { answer, done: null }
}

/**
 * A draft asked on Home: drafted from that counterparty's Repository document, with no table and no
 * column (legal-review-chat.draft.r.draft-non-renewal-notice-kestrel-freight). Nothing is written to
 * the store — the reply is handed back for the chat that asked, and the person edits and sends it.
 */
export function draftOnHome(counterparty: string, kind: DraftKind, term = 'liability cap'): ChatAnswer | null {
  const name = counterparty.trim()
  if (!name) return null
  const contract = contractFor('', name)
  const reads = draftReads('', kind, contract, undefined, term)
  return kind === 'notice' ? noticeAnswer(contract, reads, meName(), true) : emailAnswer(contract, reads, term, meName(), true)
}

/* ── the asker's own view filter (legal-review-view.change-from-chat) ───────── */

/** One person's own view filter, set by a chat answer and cleared by Show all or Undo. */
export interface ChatViewFilter {
  tableId: string
  /** the rows the asker's view is filtered to */
  rowIds: string[]
  /** the rule, in the words the message carries */
  label: string
  /** every document of the table, for Show all M */
  total: number
}

const chatFilters: Record<string, ChatViewFilter> = {}

/** The asker's own view filter on a table, or null (legal-review-view.change-from-chat). */
export function chatViewFilter(tableId: string): ChatViewFilter | null {
  const f = chatFilters[tableId]
  return f ? { ...f, rowIds: [...f.rowIds] } : null
}

/** Show all, or Undo: the asker's own view filter goes (legal-review-view.change-from-chat.r.show-all-…). */
export async function clearChatViewFilter(tableId: string): Promise<boolean> {
  return held(() => {
    if (!chatFilters[tableId]) return false
    delete chatFilters[tableId]
    return true
  })
}

/** The 3 documents the sample's sync brings in (the design's own names). */
export const SYNCED_DOCUMENT_NAMES = [
  'Halden Freight – Master Agreement',
  'Amendment 1 – Thornfield IT',
  'Kestrel Data – Master Agreement',
] as const

/* ── readings, so the chat can draw a running one (feat.review-table-reading) ─ */

/** A reading of a table that runs, for the chat's reading row. N of M counts documents. */
export async function startChatReading(tableId: string): Promise<ReviewTableReading | null> {
  return held(() => {
    const t = store.tables.find((x) => x.id === tableId)
    if (!t) return null
    const running = store.readings.find((r) => r.tableId === tableId && r.status === 'running')
    if (running) return { ...running }
    // N of M counts documents (legal-review-reading.r.progress-counts-documents), and a reading of a
    // chat change reads every document of the table
    const rows = store.rows.filter((r) => r.tableId === tableId).map((r) => r.id)
    const columns = store.columns.filter((c) => c.tableId === tableId).map((c) => c.id)
    const reading: ReviewTableReading = {
      id: nextId('rd'),
      tableId,
      status: 'running',
      done: 0,
      total: Math.max(1, rows.length),
      rows,
      columns,
    }
    store.readings.push(reading)
    return { ...reading }
  })
}

/** The reading of a table that is running, or the last one that ended. */
export async function aReading(tableId: string): Promise<ReviewTableReading | null> {
  const mine = store.readings.filter((r) => r.tableId === tableId)
  const running = mine.find((r) => r.status === 'running')
  const last = running ?? mine[mine.length - 1]
  return last ? { ...last } : null
}

/** Read one more document of a running reading; the reading is Done once every document is read. */
export async function advanceChatReading(readingId: string): Promise<ReviewTableReading | null> {
  return held(() => {
    const r = store.readings.find((x) => x.id === readingId)
    if (!r || r.status !== 'running') return r ? { ...r } : null
    r.done = Math.min(r.total, r.done + 1)
    if (r.done >= r.total) r.status = 'done'
    return { ...r }
  })
}

/** Stop a running reading: it keeps what it read (legal-review-reading.stop.r.stop-keeps-what-was-read). */
export async function stopChatReading(readingId: string): Promise<ReviewTableReading | null> {
  return held(() => {
    const r = store.readings.find((x) => x.id === readingId)
    if (!r || r.status !== 'running') return r ? { ...r } : null
    r.status = 'stopped'
    return { ...r }
  })
}

/* ── Read the other N, the rest a Stop leaves (feat.review-table-reading.scope.stop) ─ */

/** What the chat draws on a stopped reading's row (screen.review-chat-reading-row.read-the-rest). */
export interface ReadingRest {
  /** The document count on Read the other N, as the rows stand at this press. */
  count: number
  /** False once its rest is read (Done), so no button is drawn for that stopped reading. */
  offered: boolean
}

/** The rest taken for a stopped reading, if one is already being read or read. */
function restTakenFor(stoppedReadingId: string): ReviewTableReading | undefined {
  // "already being read or read": a rest that is Running or Done holds the rest of that stopped
  // reading, so a second press starts nothing
  // (legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice)
  return store.readings.find(
    (r) => r.kind === 'read-the-rest' && r.continuesReadingId === stoppedReadingId && r.status !== 'stopped',
  )
}

/**
 * The rows a stopped reading left, as they stand at the press
 * (legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since): the rows it did not
 * reach, less the rows removed since the Stop and less the cells another reading has written since.
 */
function rowsLeftOf(stopped: ReviewTableReading): ReviewTableRow[] {
  const here = new Set(store.rows.filter((r) => r.tableId === stopped.tableId).map((r) => r.id))
  const readSince = new Set<string>()
  for (const r of store.readings) {
    if (r.id === stopped.id || r.tableId !== stopped.tableId) continue
    for (const id of (r.rows ?? []).slice(0, r.done)) readSince.add(id)
  }
  return (stopped.rows ?? [])
    .slice(stopped.done)
    .filter((id) => here.has(id) && !readSince.has(id))
    .map((id) => store.rows.find((r) => r.id === id)!)
}

/**
 * The columns a stopped reading left, less the columns removed since the Stop
 * (legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since).
 */
function columnsLeftOf(stopped: ReviewTableReading): string[] {
  const here = new Set(store.columns.filter((c) => c.tableId === stopped.tableId).map((c) => c.id))
  return (stopped.columns ?? []).filter((id) => here.has(id))
}

/**
 * What a stopped reading's row offers: N on Read the other N, and whether the button is still drawn.
 * A rest already being read or read is not offered again; the button goes once its rest is read
 * (legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice).
 */
export async function readTheRestOf(stoppedReadingId: string): Promise<ReadingRest | null> {
  const stopped = store.readings.find((r) => r.id === stoppedReadingId)
  if (!stopped || stopped.status !== 'stopped') return null
  const taken = restTakenFor(stoppedReadingId)
  // while the rest runs, its own count is what was started; once it is read the button goes
  if (taken) return { count: taken.total, offered: taken.status !== 'done' }
  // nothing left to read: no reading and no button
  // (legal-review-reading.start.r.a-reading-with-nothing-to-read, the action's k.numeric-range)
  const left = rowsLeftOf(stopped).length
  return { count: left, offered: left > 0 }
}

/**
 * Press Read the other N: start ONE reading of kind read-the-rest of the stopped reading's columns
 * for the documents it did not reach, as they stand at the press
 * (legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left). A second press for a
 * stopped reading whose rest is already being read or read starts no second reading; the stopped
 * reading itself stays Stopped (legal-review-reading.stop.r.stop-keeps-what-was-read).
 */
export async function startReadTheRest(stoppedReadingId: string): Promise<ReviewTableReading | null> {
  return held(() => {
    const stopped = store.readings.find((r) => r.id === stoppedReadingId)
    // only a Stopped reading has a rest: any other id starts nothing
    if (!stopped || stopped.status !== 'stopped') return null
    const taken = restTakenFor(stoppedReadingId)
    if (taken) return { ...taken }
    const left = rowsLeftOf(stopped)
    // nothing left to read: no reading is made
    // (legal-review-reading.start.r.a-reading-with-nothing-to-read, the action's k.numeric-range)
    if (left.length === 0) return null
    const reading: ReviewTableReading = {
      id: nextId('rd'),
      tableId: stopped.tableId,
      status: 'running',
      done: 0,
      total: left.length,
      kind: 'read-the-rest',
      continuesReadingId: stoppedReadingId,
      rows: left.map((r) => r.id),
      columns: columnsLeftOf(stopped),
    }
    store.readings.push(reading)
    return { ...reading }
  })
}

/* ── the chat's cards (kind.review-table-card) ────────────────────────────── */

/**
 * Answer the card a turn waits on: the offer card's Add column adds the column through the table's
 * own write and reads it; Not now adds nothing (legal-review-column.offer-from-a-question). The
 * confirm card's Add N documents brings the synced documents in and answers. Both write Clavia's
 * follow-up turn, so the chat reads back the change it made.
 */
export async function answerChatCard(
  tableId: string,
  card: ChatCard,
  choice: number,
): Promise<ChatChangeDone | null> {
  const label = card.options[choice]?.label ?? ''
  const adding = /^add/i.test(label)
  // the several-drafts card: Write N drafts writes one draft per counterparty, Cancel writes none
  // (legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due)
  if (card.id === 'write-drafts') {
    if (/^write/i.test(label) && card.names?.length) {
      await sayDraftsFor(tableId, card.kind ?? 'notice', card.names, 'liability cap')
      return null
    }
    await sayChatAnswer(tableId, 'drafts-cancelled')
    return null
  }
  if (card.id === 'add-a-column') {
    if (!adding) return null
    const name = card.name ?? 'New column'
    const column = await addColumn(tableId, name, card.prompt ?? '', 'text')
    await sayChatAnswer(tableId, 'add-column')
    return { kind: 'add-column', columnId: column?.id }
  }
  // the which-ones card: List them numbers them; Filter the table filters the asker's own view
  // (legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter)
  if (card.id === 'list-them-or-filter') {
    const q = pendingWhichOnes[tableId]
    delete pendingWhichOnes[tableId]
    if (!q) return null
    if (/^list/i.test(label)) {
      await sayWhichOnes(tableId, listThemAnswer(q), null)
      return null
    }
    const done = await applyChatChange(tableId, { kind: 'filter', label: q.asked, rowIds: q.hits.map((h) => h.rowId) })
    await sayWhichOnes(tableId, filteredAnswer(q), null)
    return done
  }
  if (!adding) return null
  const rowIds: string[] = []
  for (const doc of SYNCED_DOCUMENT_NAMES) {
    const row = await addRow(tableId, doc, 'Repository')
    if (row) rowIds.push(row.id)
  }
  await held(() => {
    const counts = store.chatCounts[tableId]
    if (counts) {
      counts.documents += rowIds.length
      counts.newDocuments = 0
    }
  })
  await sayChatAnswer(tableId, 'synced')
  return { kind: 'sync', rowIds }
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
