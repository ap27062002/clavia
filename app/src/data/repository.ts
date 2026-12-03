// The Repository (part-6-vault): every fully signed document the company keeps, read through
// two callable automations on orbit — `Legal Repository | List` (6af6f0d52b51f02afcc9084b) and
// `Legal Repository | Get` (6af6f0d72b51f02afcc908f1). The contract is the backend's "Repository
// UI asks" page; the behaviour is the book's (feat.repository-list, legal-repository-document).
//
// THE ANSWER IS `{ok, error, ...}`, NOT `{success, message}`. Every Repository callable checks
// the Legal role on the server, and a caller without one gets `{ok: false, forbidden: true}` and
// nothing else. So `unwrap` (which only knows `success`) is not used here: anything but
// `ok === true` is a failure (the `notOk` rule of intakeActions, LB-342).
//
// The two bindings are the data sources on the app's global page (orbit, made 14 Nov). Set one
// to `null` to switch it off: the hook then answers `{available: false}` and makes no request at
// all, and the screen says the Repository is not connected yet (as playbookComments does).
import { useMemo } from 'react'
import { useQueryClient, type Query } from '@tanstack/react-query'
import { useExecuteWorkflowNode, useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'

import { internals, type CallableBinding } from './callable'
import { CONTRACT_TYPE_FULL_LABEL, CONTRACT_TYPE_VALUES, contractTypeLabel, type ContractTypeValue } from './contractTypes'
import { LEGAL_REPOSITORY_DELETE, LEGAL_REPOSITORY_DOWNLOAD, LEGAL_REPOSITORY_GET, LEGAL_REPOSITORY_LIST, LEGAL_REPOSITORY_SHARE, LEGAL_REPOSITORY_UPDATE } from './callables'

/** `Legal Repository | List` (6af6f0d52b51f02afcc9084b), through data source e_6af78154bba6107ebbf1bd88. */
export const REPOSITORY_LIST: CallableBinding | null = LEGAL_REPOSITORY_LIST

/** `Legal Repository | Get` (6af6f0d72b51f02afcc908f1), through data source e_6af78154746b8e003d208eba. */
export const REPOSITORY_GET: CallableBinding | null = LEGAL_REPOSITORY_GET

/** `Legal Repository | Update` (6af6f0d8f3a78544d06d12fe), through data source e_6af78154bba6107ebbf1bd8c. */
export const REPOSITORY_UPDATE: CallableBinding | null = LEGAL_REPOSITORY_UPDATE

/** `Legal Repository | Download` (6af6f0e72b51f02afcc90e53), through data source e_6af78155bba6107ebbf1bd92. */
export const REPOSITORY_DOWNLOAD: CallableBinding | null = LEGAL_REPOSITORY_DOWNLOAD

/** `Legal Repository | Delete` (6af6f0ddf3a78544d06d13b3), through data source e_6af78155bba6107ebbf1bd98. */
export const REPOSITORY_DELETE: CallableBinding | null = LEGAL_REPOSITORY_DELETE

/** The list reads 25 documents at a time, as the Intake list does (feat.repository-list.scope.same-as-intake). */
export const REPOSITORY_PAGE_SIZE = 25

// ─── The closed sets (kinds-legal-repository-type.md, kinds-legal-repository-source.md) ────────

/** The eight stored types and their labels: the one list in `./contractTypes`, which Templates reads too (LB-1654). */
export const REPOSITORY_TYPES = CONTRACT_TYPE_VALUES
export type RepositoryType = ContractTypeValue
export const TYPE_LABEL: Readonly<Record<RepositoryType, string>> = CONTRACT_TYPE_FULL_LABEL

export const REPOSITORY_STATUSES = ['active', 'expired', 'terminated'] as const
export type RepositoryStatus = (typeof REPOSITORY_STATUSES)[number]
export const STATUS_LABEL: Record<RepositoryStatus, string> = { active: 'Active', expired: 'Expired', terminated: 'Terminated' }

export const REPOSITORY_SOURCES = ['device-upload', 'sharepoint', 'google-drive', 'clavia'] as const
export type RepositorySource = (typeof REPOSITORY_SOURCES)[number]
export const SOURCE_LABEL: Record<RepositorySource, string> = {
  'device-upload': 'Device upload',
  sharepoint: 'SharePoint',
  'google-drive': 'Google Drive',
  clavia: 'Clavia',
}

/**
 * The End date windows, in the chip's order, status first (legal-repository-document.r.end-date-windows-count-from-today,
 * since Atlas LB-888). Each document falls into exactly one; Custom range… is not one of these,
 * and is drawn after them (EndDateMenu).
 */
export const END_WINDOWS = ['ended', 'next30', 'next31to90', 'later', 'none'] as const
export type EndWindow = (typeof END_WINDOWS)[number]
export const END_WINDOW_LABEL: Record<EndWindow, string> = {
  ended: 'Already ended',
  next30: 'Next 30 days',
  next31to90: 'Next 31–90 days',
  later: 'Later',
  none: 'No end date',
}

/**
 * The windows LB-888 replaced, read from a bookmarked or shared URL (feat.repository-list.scope.same-as-intake:
 * the URL keeps the chosen windows). `passed` ("Already passed") is the closest of the new five
 * (`ended`, which now also covers a Terminated document whatever its End date) and is kept;
 * `next90` ("In the next 90 days") spanned what are now two windows (`next30` and `next31to90`)
 * with no way to tell which the old tick meant, so it is dropped rather than guessed at.
 */
const LEGACY_END_WINDOW: Partial<Record<string, EndWindow>> = { passed: 'ended' }

export const SORT_FIELDS = ['name', 'counterparty', 'type', 'status', 'endDate', 'signedDate', 'source', 'createdOn', 'lastUpdated'] as const
export type RepositorySortField = (typeof SORT_FIELDS)[number]
export type SortDir = 'asc' | 'desc'
export interface RepositorySort {
  field: RepositorySortField
  dir: SortDir
}
/** Newest first by when the document entered the Repository (legal-repository-document.r.every-heading-sorts-and-blanks-go-last). */
export const DEFAULT_SORT: RepositorySort = { field: 'createdOn', dir: 'desc' }

export const GROUP_BYS = ['counterparty', 'type'] as const
export type RepositoryGroupBy = (typeof GROUP_BYS)[number]

// ─── What List takes ───────────────────────────────────────────────────────────────

export interface RepositoryFilters {
  counterparty: string[]
  type: string[]
  status: string[]
  source: string[]
  endDate: { windows: EndWindow[]; from: string; to: string }
}

/**
 * A counterparty with no letter or digit (blank, or "-") is no counterparty: one "No counterparty"
 * group and one "No counterparty" value in the Counterparty chip, last, sent to List as `''`
 * (legal-repository-document.r.a-value-not-found-stays-blank, LB-848).
 */
export const NO_COUNTERPARTY = 'No counterparty'
export const isNoCounterparty = (v: string) => !/[\p{L}\p{N}]/u.test(v)

export const NO_FILTERS: RepositoryFilters = { counterparty: [], type: [], status: [], source: [], endDate: { windows: [], from: '', to: '' } }

export interface RepositoryListParams {
  mode: 'list'
  /** the browser's own date, YYYY-MM-DD: Status and the End date windows count from it */
  today: string
  filters: RepositoryFilters
  search: string
  sort: RepositorySort
  /** `''` for no grouping */
  groupBy: RepositoryGroupBy | ''
  /** one group's value, to read only that group's rows (`''` is "No counterparty"); left out otherwise */
  group?: string
  /**
   * The grouped page-level read only (`groupBy` set, `group` left out): also read this many of
   * the first groups' own first batch, in `groups` order, in the one call — `groupRows` below
   * (LB-921). Left out (or 0) asks nothing extra; a server that does not know it answers as
   * before, with no `groupRows`.
   */
  firstGroups?: number
  /** rows per group, for `firstGroups` and for one group's own read (`group` set); matches REPOSITORY_PAGE_SIZE */
  groupLimit?: number
  offset: number
  limit: number
}

/**
 * The document switcher: a search over every document, A to Z. It asks List exactly as the main
 * list does, with no filter, no grouping and Name A to Z, so its search is the main list's own
 * match on the server, never a copy of it
 * (legal-repository-document.r.switcher-search-matches-like-the-main-list, LB-884). List's own
 * `switcher` mode matched the name alone, so a counterparty or a type found nothing.
 */
export type RepositorySwitcherParams = RepositoryListParams

// ─── What List answers ─────────────────────────────────────────────────────────────

/** One document as the list draws it. Labels come from the server; the closed sets fill a gap. */
export interface RepositoryRow {
  id: string
  name: string
  /** the first counterparty name, or '' */
  counterparty: string
  /** every counterparty name the document keeps, in its order; [] for none
   * (legal-repository-document.r.read-counterparty-names-are-kept-as-read) */
  counterparties: string[]
  type: string
  typeLabel: string
  status: string
  statusLabel: string
  /** YYYY-MM-DD, or '' when the document states none */
  endDate: string
  source: string
  sourceLabel: string
  fileFormat: string
  /** 'editor' or 'viewer' (legal-repository-document.r.viewer-and-editor) */
  access: string
  /** the owner or a Legal Admin: edits its fields and deletes it. An answer that says nothing is
   * taken as true, as every Legal user could before Share; the server checks every write anyway */
  canEdit: boolean
  /** the owner or a Legal Admin: Share is offered (legal-repository-document.share.r.only-the-owner-and-legal-admin-share).
   * Only an answer that says so offers it */
  canShare: boolean
}

/** One value of one chip, with how many documents have it. */
export interface RepositoryFacet {
  value: string
  label: string
  count: number
}

export type FacetKey = 'counterparty' | 'type' | 'status' | 'source' | 'endDate'
export type RepositoryFacets = Record<FacetKey, RepositoryFacet[]>

export interface RepositoryGroup {
  value: string
  name: string
  count: number
}

/**
 * One group's own first batch, read off the page-level grouped answer (`firstGroups`, LB-921):
 * shaped and filtered exactly like that group's own `group`-set read, offset 0.
 */
export interface RepositoryGroupRowsBatch {
  value: string
  rows: RepositoryRow[]
  hasMore: boolean
}

/** One of the caller's own files still being checked: drawn at the top, counted nowhere. */
export interface InProcessRow {
  importId: string
  fileName: string
  stepLabel: string
}

export interface RepositoryList {
  rows: RepositoryRow[]
  /** how many documents match the filters and search */
  total: number
  /** how many documents the person can see: "All N" */
  all: number
  facets: RepositoryFacets
  groups: RepositoryGroup[]
  /** `firstGroups`'s own answer, in `groups` order: absent when not asked, or from a server
   * that does not know `firstGroups` yet (LB-921) */
  groupRows?: RepositoryGroupRowsBatch[]
  inProcess: InProcessRow[]
  hasMore: boolean
}

/** A refusal: `forbidden` when the caller holds no Legal role; `noAccess` when they may not see
 * this one document (legal-repository-document.r.access-by-source-and-share). */
export interface RepositoryRefusal {
  forbidden: boolean
  noAccess?: boolean
  error: string
}

export type Parsed<T> = ({ ok: true } & T) | ({ ok: false } & RepositoryRefusal)

// ─── What Get answers ──────────────────────────────────────────────────────────────

export interface RepositoryField {
  /** names the field; a document holds each key once */
  key: string
  kind: 'text' | 'date'
  value: string
  /** the value as the file states it */
  read: string
  /** the sentence it was read from, searched for in the rendered document to highlight it */
  sourceSentence: string
  highlight: boolean
  /** a Legal user saved this field down to blank (LB-872): Get keeps it in `fields` with
   * `value: ""`, and the page keeps its row, blank (legal-repository-field.r.a-cleared-pair-still-shows) */
  cleared?: boolean
}

export interface RepositoryDocument {
  id: string
  name: string
  counterparty: string
  /** every counterparty name, in order (see RepositoryRow) */
  counterparties: string[]
  type: string
  typeLabel: string
  status: string
  statusLabel: string
  /** LB-871: the status a person picked by hand ('active' | 'expired'), '' when none. `status`
   * already follows it, server side; the page never works it out again */
  statusSet: string
  /** the day (YYYY-MM-DD) it was picked, '' when none */
  statusSetOn: string
  /** what the dates alone say ('active' | 'expired' | 'terminated'); '' from a server that
   * does not send it yet */
  statusWorkedOut: string
  terminatedOn: string
  endDate: string
  signedDate: string
  lastUpdated: string
  createdOn: string
  source: string
  sourceLabel: string
  fileFormat: string
  fileUrl: string
  /** LB-926: the document keeps its envelope's DocuSign certificate of completion (a Clavia
   * document that landed after the release; no backfill), so the pane's Download offers it
   * (legal-repository-document.r.the-read-says-what-the-request-is) */
  hasCertificate: boolean
  /** LB-925: the Intake request a Clavia document came from, as Get reads it for this person
   * (legal-repository-document.r.the-read-says-what-the-request-is): its number, such as RQ-1042;
   * '' for any other source, and for a Clavia document that landed before 2026-11-19 (no
   * backfill, legal-repository-document.r.an-older-clavia-document-has-no-request) */
  requestNumber: string
  /** the request still exists; false when Get says it is gone, or sends nothing */
  requestExists: boolean
  /** the person reading may open the request (Intake decides, legal-request.r.a-read-asks-who-is-reading) */
  requestCanOpen: boolean
  /** see RepositoryRow: 'editor' or 'viewer', and what they may do */
  access: string
  canEdit: boolean
  canShare: boolean
}

export interface RepositoryGetParams {
  documentId: string
  today: string
}

export interface RepositoryGetAnswer {
  document?: RepositoryDocument
  fields: RepositoryField[]
  /** a deleted, or held, document: the page says so and offers the way back */
  deleted: boolean
  /** an id that never named a document (never a document that was deleted): the page says so,
   * distinctly from `deleted` (LB-876) */
  notFound: boolean
  message: string
}

// ─── What Update takes and answers (`Legal Repository | Update`, op switch) ────────

/** `status` (LB-871): value 'active' | 'expired' picks it by hand. The server keeps it only when
 * it differs from what the dates say (picking the dates' own status clears an earlier hand-pick);
 * on a terminated document it also ends the termination. '' clears a hand-pick too. */
export type RepositoryUpdateOp = 'counterparties' | 'type' | 'terminated' | 'status' | 'endDate' | 'field'

export interface RepositoryUpdateParams {
  documentId: string
  op: RepositoryUpdateOp
  /** the new value: a type code, 'terminated'/'' , a YYYY-MM-DD day or '', or a field's text/date value ('' for op 'counterparties') */
  value: string
  /** only for op 'counterparties': every name the document keeps, in order; [] leaves none
   * (legal-repository-document.set-counterparty) */
  names?: string[]
  /** only for op 'field': the custom field's key */
  key?: string
  today: string
  /** the document's Last updated this page last read, so a stale save is refused and re-read (not sent on the first save of a session) */
  expectedLastUpdated?: number
  /** true once the person has agreed to the retention-erase warning */
  confirm?: boolean
  /** LB-871: true once the person has agreed that the save clears the Status set by hand */
  confirmStatus?: boolean
}

/** What a `needsConfirm` answer asks the person to agree to: 'status' (the save clears the
 * Status set by hand; resend with `confirmStatus`), 'erase' (the 7-year erase; resend with
 * `confirm`), or both at once. */
export type RepositoryConfirmKind = 'status' | 'erase'

export interface RepositoryUpdateAnswer {
  /** the document was deleted, or held for delete: nothing was written */
  deleted: boolean
  /** the page was stale: nothing was written; `document` is the document as it really stands */
  stale: boolean
  /** the edit would make the document newly due for the 7-year erase; ask first, then resend with `confirm: true` */
  needsConfirm: boolean
  /** what `needsConfirm` asks about; [] when it is false. A server older than LB-871 sends no
   * `confirmFor`, and its only warning is the erase one, so that reads as ['erase'] */
  confirmFor: RepositoryConfirmKind[]
  warning: string
  changed: boolean
  document?: RepositoryDocument
  message: string
}

// ─── What Download takes and answers (`Legal Repository | Download`, op switch) ────

export type RepositoryDownloadOp = 'one' | 'group'

export interface RepositoryDownloadParams {
  op: RepositoryDownloadOp
  /** op 'one' */
  documentId?: string
  /** op 'group': the list's own groupBy, group, filters and search, as it shows now */
  groupBy?: RepositoryGroupBy | ''
  group?: string
  filters?: RepositoryFilters
  search?: string
  today: string
  /** op 'one': 'certificate' asks for the document's certificate of completion instead of its
   * file (LB-926, legal-repository-document.download.r.download-offers-the-certificate). Left
   * out, Download gives the document's own file, as before */
  what?: 'document' | 'certificate'
}

export interface RepositoryDownloadAnswer {
  url: string
  fileName: string
  count: number
  message: string
}

/** A download refusal: `deleted` when the one document asked for is already gone. */
export interface RepositoryDownloadRefusal extends RepositoryRefusal {
  deleted: boolean
}

export type RepositoryDownloadResult = ({ ok: true } & RepositoryDownloadAnswer) | ({ ok: false } & RepositoryDownloadRefusal)

/** Download's answer (`legal-repository-document.download`, `.download-group`): anything but
 * `ok === true` is a refusal, same as every other Repository callable. */
export function parseDownloadAnswer(envelope: unknown): RepositoryDownloadResult {
  const out = responseOf(envelope)
  if (out.ok !== true) {
    return { ok: false, forbidden: out.forbidden === true, deleted: out.deleted === true, error: str(out.error).trim() || 'This could not be downloaded.' }
  }
  return { ok: true, url: str(out.url), fileName: str(out.fileName), count: num(out.count), message: str(out.message) }
}

// ─── What Delete takes and answers (`Legal Repository | Delete`, op switch) ───────

export type RepositoryDeleteOp = 'hold' | 'undo' | 'now'

export interface RepositoryDeleteParams {
  documentId: string
  op: RepositoryDeleteOp
  /** 'undo' and 'now': the hold the press made */
  holdId?: string
  /** 'hold': how long the Undo message shows, 3-60 (default 10) */
  holdSeconds?: number
  today: string
}

export interface RepositoryDeleteAnswer {
  /** the document was already gone before this press */
  deleted: boolean
  holdId: string
  message: string
}

export interface RepositoryDeleteRefusal extends RepositoryRefusal {
  deleted: boolean
}

export type RepositoryDeleteResult = ({ ok: true } & RepositoryDeleteAnswer) | ({ ok: false } & RepositoryDeleteRefusal)

/** Delete's answer (`legal-repository-document.delete`): a row still In process (LB-740) or an
 * already-gone document is a refusal with its own words, never silently taken as a success. */
export function parseDeleteAnswer(envelope: unknown): RepositoryDeleteResult {
  const out = responseOf(envelope)
  if (out.ok !== true) {
    return { ok: false, forbidden: out.forbidden === true, deleted: out.deleted === true, error: str(out.error).trim() || 'This could not be deleted.' }
  }
  return { ok: true, deleted: out.deleted === true, holdId: str(out.holdId), message: str(out.message) }
}

// ─── Pure helpers ─────────────────────────────────────────────────────────────────

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** The date in the person's own browser, YYYY-MM-DD (legal-repository-document.r.today-is-the-persons-own-date). */
export function todayIso(now: Date = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

/** What the list shows for a blank (legal-repository-document.r.dates-read-d-mon-yyyy). */
export const BLANK = '—'

/**
 * "2 Jan 2025" (legal-repository-document.r.dates-read-d-mon-yyyy). A bare YYYY-MM-DD is a
 * calendar day and is read as one, never through UTC (which would move it a day west of
 * Greenwich); a timestamp is shown as the person's own day. A blank, or anything unreadable, is "—".
 */
export function formatDay(value: string | number | null | undefined): string {
  if (value === null || value === undefined || value === '') return BLANK
  if (typeof value === 'string') {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim())
    if (m) {
      const month = Number(m[2])
      const day = Number(m[3])
      if (month < 1 || month > 12 || day < 1 || day > 31) return BLANK
      return `${day} ${MONTHS[month - 1]} ${Number(m[1])}`
    }
  }
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return BLANK
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

/** A cell's text, or "—" when the document states nothing. */
export const orBlank = (text: string | null | undefined) => (text && text.trim() ? text : BLANK)

/**
 * The document switcher's own pages, appended in order (legal-repository-document.00-about.md
 * "picking it opens that document's details page in place"; the switcher reads 25 at a time, A
 * to Z): a later page's rows are
 * added after the ones already held, each document once. Returns `prev` itself when `page` adds
 * nothing, so a caller can skip a render.
 */
export function mergeRowsPage(prev: RepositoryRow[], page: RepositoryRow[]): RepositoryRow[] {
  const seen = new Set(prev.map((r) => r.id))
  const extra = page.filter((r) => !seen.has(r.id))
  return extra.length ? [...prev, ...extra] : prev
}

/** The seven Document Fields (legal-repository-document.r.nine-document-fields-in-order;
 * legal-repository-field.00-about.md "never a key that repeats a Document Field"), as
 * RepositoryDocumentPage's own Row labels name them.
 *
 * LB-894: Renewal and Last renewal are gone (dec.2026-11-18.renewal-is-only-a-custom-field): a
 * document that states how it renews gets Renewal as a custom field like any other. Both are left
 * OUT of this list on purpose, so a custom field with either name shows in Custom Fields normally
 * rather than being swallowed as a duplicate of a row that no longer exists. */
export const DOCUMENT_FIELD_NAMES = [
  'Counterparty',
  'Type',
  'Status',
  'End date',
  'Signed date',
  'Last updated',
  'Source',
] as const

/**
 * Only the custom fields "Custom Fields" shows (legal-repository-field.c.shown,
 * legal-repository-field.00-about.md "never one with a blank value, never one key twice, never
 * a key that repeats a Document Field, in the order of the document's list"): a value, its key
 * kept once (the first occurrence, document order), and never the name of a Document Field.
 * A value a Legal user cleared still shows, blank, in its same place
 * (legal-repository-field.r.a-cleared-pair-still-shows, LB-872); a blank the extractor left
 * behind (not `cleared`) stays hidden (legal-repository-field.r.only-pairs-with-a-value-show).
 */
export function shownFields(fields: RepositoryField[]): RepositoryField[] {
  const seen = new Set<string>()
  const out: RepositoryField[] = []
  for (const f of fields) {
    if (!f.value && !f.cleared) continue
    if ((DOCUMENT_FIELD_NAMES as readonly string[]).includes(f.key)) continue
    if (seen.has(f.key)) continue
    seen.add(f.key)
    out.push(f)
  }
  return out
}

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/

// ─── The address (legal-repository-document.r.the-list-loads-as-the-intake-list-does) ──

/**
 * What the list shows, kept in the address as Intake keeps its own (LB-176): a reload, Back,
 * Forward or a shared link opens the same list. Defaults are left out, so a plain /repository
 * stays plain. Each value is its own parameter (`cp=Acme&cp=Birch`), never a comma list: a
 * counterparty's name may hold a comma ("Acme, Inc.").
 */
export interface RepositoryUrlState {
  filters: RepositoryFilters
  q: string
  sort: RepositorySort
  group: RepositoryGroupBy | ''
}

const PARAM = { counterparty: 'cp', type: 'type', status: 'status', source: 'source', end: 'end', from: 'from', to: 'to', q: 'q', sort: 'sort', dir: 'dir', group: 'group' } as const

const uniq = <T,>(xs: T[]) => [...new Set(xs)]
const oneOf = <T extends string>(set: readonly T[]) => (v: string): v is T => (set as readonly string[]).includes(v)

export function readRepositoryUrl(params: URLSearchParams): RepositoryUrlState {
  const all = (name: string) => uniq(params.getAll(name).map((s) => s.trim()).filter(Boolean))
  // `cp=` (an empty value) is the "No counterparty" tick, kept so a reload or a shared link keeps it
  const counterparty = uniq(params.getAll(PARAM.counterparty).map((s) => s.trim()))
  let from = params.get(PARAM.from) ?? ''
  let to = params.get(PARAM.to) ?? ''
  // a range needs both days; a range given backwards is the same range (a-custom-range-includes-both-ends)
  if (!ISO_DAY.test(from) || !ISO_DAY.test(to)) from = to = ''
  else if (from > to) [from, to] = [to, from]
  const field = params.get(PARAM.sort) ?? ''
  const dir = params.get(PARAM.dir)
  const sort: RepositorySort = oneOf(SORT_FIELDS)(field)
    ? { field, dir: dir === 'asc' || dir === 'desc' ? dir : 'asc' }
    : DEFAULT_SORT
  const group = params.get(PARAM.group) ?? ''
  return {
    filters: {
      counterparty,
      type: all(PARAM.type).filter(oneOf(REPOSITORY_TYPES)),
      status: all(PARAM.status).filter(oneOf(REPOSITORY_STATUSES)),
      source: all(PARAM.source).filter(oneOf(REPOSITORY_SOURCES)),
      // a bookmark or shared link from before LB-888 may hold an old window value: map the one
      // that still means something (`passed` -> `ended`) and drop the one that does not (`next90`)
      endDate: { windows: uniq(all(PARAM.end).map((w) => LEGACY_END_WINDOW[w] ?? w)).filter(oneOf(END_WINDOWS)), from, to },
    },
    q: params.get(PARAM.q) ?? '',
    sort,
    group: oneOf(GROUP_BYS)(group) ? group : '',
  }
}

/** The address for a list state; anything not about the list (other params) is kept as it was. */
export function writeRepositoryUrl(base: URLSearchParams, state: RepositoryUrlState): URLSearchParams {
  const next = new URLSearchParams(base)
  const setAll = (name: string, values: string[]) => {
    next.delete(name)
    for (const v of values) next.append(name, v)
  }
  const set = (name: string, value: string | undefined) => (value ? next.set(name, value) : next.delete(name))
  const f = state.filters
  setAll(PARAM.counterparty, f.counterparty)
  setAll(PARAM.type, f.type)
  setAll(PARAM.status, f.status)
  setAll(PARAM.source, f.source)
  setAll(PARAM.end, f.endDate.windows)
  const range = !!f.endDate.from && !!f.endDate.to
  set(PARAM.from, range ? f.endDate.from : undefined)
  set(PARAM.to, range ? f.endDate.to : undefined)
  set(PARAM.q, state.q.trim() || undefined)
  const isDefault = state.sort.field === DEFAULT_SORT.field && state.sort.dir === DEFAULT_SORT.dir
  set(PARAM.sort, isDefault ? undefined : state.sort.field)
  set(PARAM.dir, isDefault ? undefined : state.sort.dir)
  set(PARAM.group, state.group || undefined)
  return next
}

/** How many filter values are on, a custom range counting as one. */
export function activeFilterCount(f: RepositoryFilters): number {
  return f.counterparty.length + f.type.length + f.status.length + f.source.length + f.endDate.windows.length + (f.endDate.from && f.endDate.to ? 1 : 0)
}

/** The List call for what the address asks (legal-repository-document.r.chips-or-within-and-and-across). */
export function listParams(
  state: RepositoryUrlState,
  today: string,
  page: { offset: number; limit?: number; group?: string; firstGroups?: number; groupLimit?: number },
): RepositoryListParams {
  // the grouped PAGE-LEVEL read: grouping is on and this ask does not name one group's own value
  // (LB-921: only this read ever asks for `firstGroups`/`groupLimit` — a single group's own read,
  // below, already names its one group and needs no "first N groups" of its own)
  const groupedPageRead = !!state.group && page.group === undefined
  return {
    mode: 'list',
    today,
    filters: state.filters,
    search: state.q.trim(),
    sort: state.sort,
    groupBy: state.group,
    // only a group's own read names it: '' is "No counterparty" to List, never "no group"
    ...(state.group && page.group !== undefined ? { group: page.group } : {}),
    ...(groupedPageRead && page.firstGroups !== undefined ? { firstGroups: page.firstGroups } : {}),
    ...(groupedPageRead && page.groupLimit !== undefined ? { groupLimit: page.groupLimit } : {}),
    offset: page.offset,
    limit: page.limit ?? REPOSITORY_PAGE_SIZE,
  }
}

/** The switcher's order: Name, A to Z (legal-repository-document.r.what-the-switcher-lists). */
export const SWITCHER_SORT: RepositorySort = { field: 'name', dir: 'asc' }

/** The switcher's List call: the main list's own ask with no filter, no grouping, Name A to Z. */
export function switcherParams(search: string, offset: number, today: string): RepositorySwitcherParams {
  return listParams({ filters: NO_FILTERS, q: search, sort: SWITCHER_SORT, group: '' }, today, { offset })
}

/**
 * The words on a chip: its name alone, or its name, a colon, the first value and " +N" for the
 * rest (legal-repository-document.r.chips-or-within-and-and-across).
 */
export function chipLabel(label: string, values: string[]): string {
  if (!values.length) return label
  return `${label}: ${values[0]}${values.length > 1 ? ` +${values.length - 1}` : ''}`
}

/** A custom range as the chip and its menu say it: "2 Jan 2025 – 5 Feb 2025". */
export const rangeLabel = (from: string, to: string) => `${formatDay(from)} – ${formatDay(to)}`

/** The End date chip's values, windows first and the range last, as words. */
export function endDateValues(f: RepositoryFilters['endDate']): string[] {
  return [...f.windows.map((w) => END_WINDOW_LABEL[w]), ...(f.from && f.to ? [rangeLabel(f.from, f.to)] : [])]
}

// ─── Reading an answer ─────────────────────────────────────────────────────────────

type Raw = Record<string, unknown>
const str = (v: unknown) => (typeof v === 'string' ? v : typeof v === 'number' ? String(v) : '')
const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : 0)
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : [])

/** A stored record comes back either flat or as `{ id, properties }`; read both. */
function flat(raw: unknown): Raw | null {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Raw & { properties?: Raw }
  return r.properties && typeof r.properties === 'object' ? { ...r.properties, id: r.id ?? r.properties.id } : r
}

const labelFrom = <K extends string>(labels: Record<K, string>, value: string, given: unknown) =>
  str(given) || (labels as Record<string, string>)[value] || value

/** The automation's output: the envelope's `response`, or the answer itself when it came bare. */
export function responseOf(envelope: unknown): Raw {
  const e = envelope as { response?: unknown } | null | undefined
  const out = e && typeof e === 'object' && 'response' in e ? e.response : envelope
  return out && typeof out === 'object' ? (out as Raw) : {}
}

/**
 * Anything but `ok === true` is a refusal (the `notOk` rule): an answer with no `ok` at all is
 * not taken as success. `forbidden: true` is the server saying the caller holds no Legal role.
 */
export function refusalOf(out: Raw, fallback: string): RepositoryRefusal | null {
  if (out.ok === true) return null
  return { forbidden: out.forbidden === true, ...(out.noAccess === true ? { noAccess: true } : {}), error: str(out.error).trim() || fallback }
}

export function toRow(raw: unknown): RepositoryRow | null {
  const r = flat(raw)
  if (!r) return null
  const id = str(r.id) || str(r.documentId)
  if (!id) return null
  const type = str(r.type ?? r.documentType)
  const status = str(r.status)
  const source = str(r.source)
  const counterparties = counterpartiesOf(r)
  return {
    id,
    name: str(r.name),
    counterparty: counterparties[0] ?? '',
    counterparties,
    type,
    // a known type reads the app's own label, never the server's short one (LB-1654)
    typeLabel: contractTypeLabel(type, r.typeLabel),
    status,
    statusLabel: labelFrom(STATUS_LABEL, status, r.statusLabel),
    endDate: str(r.endDate),
    source,
    sourceLabel: labelFrom(SOURCE_LABEL, source, r.sourceLabel),
    fileFormat: str(r.fileFormat).toLowerCase(),
    access: str(r.access),
    canEdit: r.canEdit !== false,
    canShare: r.canShare === true,
  }
}

/**
 * Every counterparty name, in order: `counterparties` when the answer has it, else the one
 * `counterparty` of an older answer. A name with no letter or digit ("-", blank) is no name
 * (legal-repository-document.r.a-value-not-found-stays-blank, LB-848).
 */
export function counterpartiesOf(r: Record<string, unknown>): string[] {
  const named = (x: unknown) => str(x).replace(/\s+/g, ' ').trim()
  const list = Array.isArray(r.counterparties) ? r.counterparties.map(named) : [named(r.counterparty ?? r.counterpartyName)]
  return list.filter((n) => !isNoCounterparty(n))
}

/** The list's Counterparty cell: the first name and " +N" for the rest
 * (legal-repository-document.r.several-counterparty-names-on-the-list). */
export function counterpartyCell(names: readonly string[]): string {
  if (!names.length) return ''
  return names.length > 1 ? `${names[0]} +${names.length - 1}` : names[0]
}

function toFacets(raw: unknown): RepositoryFacets {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Raw
  const list = (key: FacetKey) =>
    arr(r[key]).flatMap((x) => {
      const f = x as Raw
      if (!f || typeof f !== 'object') return []
      const value = str(f.value)
      return [{ value, label: str(f.label) || value, count: num(f.count) }]
    })
  // the Source chip lists its sources A to Z by name: Clavia, Device upload, Google Drive, SharePoint
  // (legal-repository-document.r.a-chip-offers-only-values-in-use)
  const name = (f: RepositoryFacet) => (f.label !== f.value ? f.label : ((SOURCE_LABEL as Record<string, string>)[f.value] ?? f.label))
  const source = list('source').sort((a, b) => name(a).localeCompare(name(b), undefined, { sensitivity: 'base' }))
  // "No counterparty" (value '') sits last, after the names A to Z, as the prototype's chip has it (LB-848)
  const counterparty = list('counterparty')
    .map((f) => (isNoCounterparty(f.value) ? { ...f, label: NO_COUNTERPARTY } : f))
    .sort((a, b) => Number(isNoCounterparty(a.value)) - Number(isNoCounterparty(b.value)))
  // a known type reads the app's own label, never the server's short one (LB-1654)
  const type = list('type').map((f) => ({ ...f, label: contractTypeLabel(f.value, f.label) }))
  return { counterparty, type, status: list('status'), source, endDate: list('endDate') }
}

export const NO_FACETS: RepositoryFacets = { counterparty: [], type: [], status: [], source: [], endDate: [] }

/** List's answer in mode `list`. */
export function parseListAnswer(envelope: unknown): Parsed<RepositoryList> {
  const out = responseOf(envelope)
  const refused = refusalOf(out, 'The Repository could not be read.')
  if (refused) return { ok: false, ...refused }
  const rows = arr(out.rows).map(toRow).filter((r): r is RepositoryRow => r !== null)
  // `groupRows` (LB-921): absent entirely, not `undefined` written out, so a caller can tell
  // "the server said nothing about this" from "the server said there are no groups" (groups: [])
  const groupRows = Array.isArray(out.groupRows)
    ? arr(out.groupRows).flatMap((x) => {
        const g = x as Raw
        if (!g || typeof g !== 'object') return []
        return [{ value: str(g.value), rows: arr(g.rows).map(toRow).filter((r): r is RepositoryRow => r !== null), hasMore: g.hasMore === true }]
      })
    : undefined
  return {
    ok: true,
    rows,
    total: num(out.total),
    all: num(out.all),
    facets: toFacets(out.facets),
    groups: arr(out.groups).flatMap((x) => {
      const g = x as Raw
      if (!g || typeof g !== 'object') return []
      return [{ value: str(g.value), name: str(g.name) || str(g.value), count: num(g.count) }]
    }),
    ...(groupRows ? { groupRows } : {}),
    inProcess: arr(out.inProcess).flatMap((x) => {
      const p = x as Raw
      if (!p || typeof p !== 'object' || !str(p.importId)) return []
      return [{ importId: str(p.importId), fileName: str(p.fileName), stepLabel: str(p.stepLabel) }]
    }),
    hasMore: out.hasMore === true,
  }
}

/** Get's answer for one document. */
export function parseGetAnswer(envelope: unknown): Parsed<RepositoryGetAnswer> {
  const out = responseOf(envelope)
  // an id that could never have named a document is not found; a deleted or held document is
  // an answer too, not a refusal: the page says so, with its own words for each (LB-876)
  if (out.notFound === true) return { ok: true, deleted: false, notFound: true, fields: [], message: str(out.message) || str(out.error) || 'Document not found.' }
  if (out.deleted === true) return { ok: true, deleted: true, notFound: false, fields: [], message: str(out.message) || str(out.error) || 'This document was deleted.' }
  const refused = refusalOf(out, 'This document could not be read.')
  if (refused) return { ok: false, ...refused }
  const d = flat(out.document)
  const fields = arr(out.fields).flatMap((x) => {
    const f = x as Raw
    if (!f || typeof f !== 'object' || !str(f.key)) return []
    return [
      {
        key: str(f.key),
        kind: f.kind === 'date' ? ('date' as const) : ('text' as const),
        value: str(f.value),
        read: str(f.read),
        sourceSentence: str(f.sourceSentence),
        highlight: f.highlight === true,
        cleared: f.cleared === true,
      },
    ]
  })
  const document: RepositoryDocument | undefined = d ? documentOf(d) : undefined
  return { ok: true, document, fields, deleted: false, notFound: false, message: str(out.message) }
}

/** Update's answer for one save (`Legal Repository | Update`'s `n_plan` op switch). */
export function parseUpdateAnswer(envelope: unknown): Parsed<RepositoryUpdateAnswer> {
  const out = responseOf(envelope)
  // deleted, stale and needsConfirm are all answers, never refusals: the page reads them and acts
  if (out.deleted === true) return { ok: true, deleted: true, stale: false, needsConfirm: false, confirmFor: [], warning: '', changed: false, message: str(out.message) || str(out.error) || 'This document was deleted.' }
  if (out.stale === true) {
    const d = flat(out.document)
    return {
      ok: true,
      deleted: false,
      stale: true,
      needsConfirm: false,
      confirmFor: [],
      warning: '',
      changed: false,
      document: d ? documentOf(d) : undefined,
      message: str(out.message) || str(out.error) || 'Someone else changed this document a moment ago. It has been read again.',
    }
  }
  if (out.needsConfirm === true) {
    const d = flat(out.document)
    return { ok: true, deleted: false, stale: false, needsConfirm: true, confirmFor: confirmForOf(out.confirmFor), warning: str(out.warning), changed: false, document: d ? documentOf(d) : undefined, message: '' }
  }
  const refused = refusalOf(out, 'This could not be saved.')
  if (refused) return { ok: false, ...refused }
  const d = flat(out.document)
  return {
    ok: true,
    deleted: false,
    stale: false,
    needsConfirm: false,
    confirmFor: [],
    warning: str(out.warning),
    changed: out.changed === true,
    document: d ? documentOf(d) : undefined,
    message: str(out.message),
  }
}

/** `confirmFor` of a needsConfirm answer: the kinds it names, in the order status, erase; none
 * named (a server older than LB-871) means the erase warning, the only one it had. */
export function confirmForOf(v: unknown): RepositoryConfirmKind[] {
  const named = new Set(arr(v).map((x) => str(x)))
  const kinds = (['status', 'erase'] as const).filter((k) => named.has(k))
  return kinds.length ? kinds : ['erase']
}

/** A hand-set status as the server sends it: 'active' or 'expired', anything else ''. */
const statusSetOf = (v: unknown) => (v === 'active' || v === 'expired' ? v : '')

/** `document` as both `parseGetAnswer` and `parseUpdateAnswer` build it from a flat record. */
function documentOf(d: Raw): RepositoryDocument {
  return {
    ...(toRow(d) ?? { id: '', name: '', counterparty: '', counterparties: [], type: '', typeLabel: '', status: '', statusLabel: '', endDate: '', source: '', sourceLabel: '', fileFormat: '', access: '', canEdit: true, canShare: false }),
    statusSet: statusSetOf(d.statusSet),
    statusSetOn: statusSetOf(d.statusSet) ? str(d.statusSetOn) : '',
    statusWorkedOut: str(d.statusWorkedOut),
    terminatedOn: str(d.terminatedOn),
    signedDate: str(d.signedDate),
    lastUpdated: str(d.lastUpdated),
    createdOn: str(d.createdOn),
    fileUrl: str(d.fileUrl),
    // only a plain true counts: a server older than LB-926 sends nothing, and Download stays direct
    hasCertificate: d.hasCertificate === true,
    ...requestOf(d),
  }
}

/** LB-925: the request part of Get's `document`. Only a Clavia document has one; whatever else
 * comes back for another source is dropped, so no other document ever shows a Request line. */
export function requestOf(d: Raw): Pick<RepositoryDocument, 'requestNumber' | 'requestExists' | 'requestCanOpen'> {
  const requestNumber = str(d.source) === 'clavia' ? str(d.requestNumber).trim() : ''
  if (!requestNumber) return { requestNumber: '', requestExists: false, requestCanOpen: false }
  const requestExists = d.requestExists === true
  return { requestNumber, requestExists, requestCanOpen: requestExists && d.requestCanOpen === true }
}

// ─── Calling ───────────────────────────────────────────────────────────────────────

/** One call's request, as every Legal callable takes it (see playbookComments). */
export function callRequest(binding: CallableBinding, parameters: object) {
  return {
    context: binding.context,
    id: binding.id,
    inputs: { ...binding.storedInputs, parameters: { __internals__: internals(), ...parameters } },
    options: {},
  }
}

/** What a screen draws from one read. */
export interface RepositoryRead<T> {
  /** false until the data source exists: nothing is asked */
  available: boolean
  loading: boolean
  /** the server said the caller holds no Legal role */
  forbidden: boolean
  /** the server said the caller may not see this one document */
  noAccess?: boolean
  /** the reason, when the read failed or was refused */
  error?: string
  data?: T
  /** when `data` was read from the server (ms); a cached answer carries its own, older time */
  updatedAt?: number
  refetch: () => unknown
}

const noop = () => undefined
const UNAVAILABLE: RepositoryRead<never> = { available: false, loading: false, forbidden: false, refetch: noop }

/** Folds a query's state and a parsed answer into a read. */
export function readOf<T>(parsed: Parsed<T> | undefined, loading: boolean, failure: unknown, refetch: () => unknown, fallback: string): RepositoryRead<T> {
  if (failure) {
    const payload = (failure as { payload?: { message?: string; errorMessage?: string } })?.payload
    const said = payload?.message || payload?.errorMessage || (failure instanceof Error && !failure.message.startsWith('[') ? failure.message : '')
    return { available: true, loading: false, forbidden: false, error: said || fallback, refetch }
  }
  if (!parsed) return { available: true, loading, forbidden: false, refetch }
  if (!parsed.ok) return { available: true, loading: false, forbidden: parsed.forbidden, ...(parsed.noAccess ? { noAccess: true } : {}), error: parsed.error, refetch }
  const { ok: _ok, ...data } = parsed
  return { available: true, loading: false, forbidden: false, data: data as T, refetch }
}

function useLiveList(params: RepositoryListParams | null): RepositoryRead<RepositoryList> {
  const binding = REPOSITORY_LIST!
  const key = JSON.stringify(params)
  // ONE request object per asked list: a request built fresh each render is a new query each render
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const request = useMemo(() => callRequest(binding, params ?? {}), [binding, key])
  // staleTime 0: an answer the cache still holds from earlier (the app's default keeps one fresh
  // for 30 s) shows at once but is always asked for again, so going back to a grouping or a
  // filter seen a moment ago never leaves that older answer, or its older "All N", on screen (LB-850)
  const { data, dataUpdatedAt, isLoading, error, refetch } = useExecuteWorkflowNode(request, { query: { enabled: !!params, staleTime: 0 } })
  return useMemo(
    () => ({
      ...readOf(data === undefined ? undefined : parseListAnswer(data), isLoading, error, refetch, 'The Repository could not be read.'),
      updatedAt: dataUpdatedAt || undefined,
    }),
    [data, dataUpdatedAt, isLoading, error, refetch],
  )
}

function useLiveDocument(documentId: string | undefined, today: string): RepositoryRead<RepositoryGetAnswer> {
  const binding = REPOSITORY_GET!
  const request = useMemo(() => callRequest(binding, { documentId: documentId ?? '', today } satisfies RepositoryGetParams), [binding, documentId, today])
  const { data, isLoading, error, refetch } = useExecuteWorkflowNode(request, { query: { enabled: !!documentId } })
  return useMemo(
    () => readOf(data === undefined ? undefined : parseGetAnswer(data), isLoading, error, refetch, 'This document could not be read.'),
    [data, isLoading, error, refetch],
  )
}

/** Until the data source exists there is nothing to read, and no query is made at all. */
const useNoList = (_params: RepositoryListParams | null): RepositoryRead<RepositoryList> => UNAVAILABLE
const useNoDocument = (_documentId: string | undefined, _today: string): RepositoryRead<RepositoryGetAnswer> => UNAVAILABLE

/** One page of the list (`null` asks nothing). Chosen once, when the module loads, so every render calls the same hooks. */
export const useRepositoryList: (params: RepositoryListParams | null) => RepositoryRead<RepositoryList> = REPOSITORY_LIST ? useLiveList : useNoList

/** One document, for its details page. Chosen once, as `useRepositoryList` is. */
export const useRepositoryDocument: (documentId: string | undefined, today: string) => RepositoryRead<RepositoryGetAnswer> = REPOSITORY_GET
  ? useLiveDocument
  : useNoDocument

// ─── The switcher (screen.repository-details.switcher) ────────────────────────────

function useLiveSwitcher(params: RepositorySwitcherParams | null): RepositoryRead<RepositoryList> {
  const binding = REPOSITORY_LIST!
  const key = JSON.stringify(params)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const request = useMemo(() => callRequest(binding, params ?? {}), [binding, key])
  const { data, isLoading, error, refetch } = useExecuteWorkflowNode(request, { query: { enabled: !!params } })
  return useMemo(
    () => readOf(data === undefined ? undefined : parseListAnswer(data), isLoading, error, refetch, 'The Repository could not be read.'),
    [data, isLoading, error, refetch],
  )
}
const useNoSwitcher = (_params: RepositorySwitcherParams | null): RepositoryRead<RepositoryList> => UNAVAILABLE

/** The document switcher's own page (the main list's ask, see `switcherParams`), 25 documents at a time, A to Z. */
export const useRepositorySwitcher: (params: RepositorySwitcherParams | null) => RepositoryRead<RepositoryList> = REPOSITORY_LIST
  ? useLiveSwitcher
  : useNoSwitcher

// ─── Saving one edit (`Legal Repository | Update`) ─────────────────────────────────

/** What `useRepositoryUpdate`'s `save` resolves to: the same `{ok, ...}` shape every Repository read uses. */
export type RepositoryUpdateResult = Parsed<RepositoryUpdateAnswer>

/**
 * True for any read of `Legal Repository | List` (the list and its group batches, the
 * switcher). An edit on the details page can change what each of them
 * shows, so a save marks them all out of date.
 */
export function isRepositoryListRead(query: Pick<Query, 'queryKey'>, listId: string | undefined = REPOSITORY_LIST?.id): boolean {
  const req = query.queryKey[1] as { id?: unknown } | undefined
  return !!listId && req?.id === listId
}

function useLiveUpdate() {
  const binding = REPOSITORY_UPDATE!
  const { mutateAsync, isPending } = useExecuteWorkflowNodeMutation()
  const queryClient = useQueryClient()
  const save = async (params: RepositoryUpdateParams): Promise<RepositoryUpdateResult> => {
    try {
      const envelope = await mutateAsync({ data: callRequest(binding, params) })
      // List answers are kept 30 seconds, so going back after a save showed the old End date and
      // chip counts (LB-846, LB-847). Any answer may mean the list is behind: read it again.
      void queryClient.invalidateQueries({ predicate: (q) => isRepositoryListRead(q) })
      return parseUpdateAnswer(envelope)
    } catch (failure) {
      const payload = (failure as { payload?: { message?: string; errorMessage?: string } })?.payload
      const said = payload?.message || payload?.errorMessage || (failure instanceof Error && !failure.message.startsWith('[') ? failure.message : '')
      return { ok: false, forbidden: false, error: said || 'This could not be saved.' }
    }
  }
  return { save, saving: isPending }
}
const useNoUpdate = () => ({
  save: async (_params: RepositoryUpdateParams): Promise<RepositoryUpdateResult> => ({ ok: false, forbidden: false, error: 'The Repository is not connected yet.' }),
  saving: false,
})

/** One save on the details page (Document Fields or a custom field). Chosen once, as the other hooks are. */
export const useRepositoryUpdate: () => { save: (params: RepositoryUpdateParams) => Promise<RepositoryUpdateResult>; saving: boolean } = REPOSITORY_UPDATE
  ? useLiveUpdate
  : useNoUpdate

// ─── Downloading one document or a group (`Legal Repository | Download`) ───────────

function useLiveDownload() {
  const binding = REPOSITORY_DOWNLOAD!
  const { mutateAsync, isPending } = useExecuteWorkflowNodeMutation()
  const run = async (params: RepositoryDownloadParams): Promise<RepositoryDownloadResult> => {
    try {
      const envelope = await mutateAsync({ data: callRequest(binding, params) })
      return parseDownloadAnswer(envelope)
    } catch (failure) {
      const payload = (failure as { payload?: { message?: string; errorMessage?: string } })?.payload
      const said = payload?.message || payload?.errorMessage || (failure instanceof Error && !failure.message.startsWith('[') ? failure.message : '')
      return { ok: false, forbidden: false, deleted: false, error: said || 'This could not be downloaded.' }
    }
  }
  return { run, downloading: isPending }
}
const useNoDownload = () => ({
  run: async (_params: RepositoryDownloadParams): Promise<RepositoryDownloadResult> => ({
    ok: false,
    forbidden: false,
    deleted: false,
    error: 'The Repository is not connected yet.',
  }),
  downloading: false,
})

/** Download, one document or a whole group (`legal-repository-document.download`,
 * `.download-group`). Chosen once, as the other Repository hooks are. */
export const useRepositoryDownload: () => { run: (params: RepositoryDownloadParams) => Promise<RepositoryDownloadResult>; downloading: boolean } =
  REPOSITORY_DOWNLOAD ? useLiveDownload : useNoDownload

// ─── Deleting a document, with Undo (`Legal Repository | Delete`) ──────────────────

function useLiveDelete() {
  const binding = REPOSITORY_DELETE!
  const { mutateAsync, isPending } = useExecuteWorkflowNodeMutation()
  const run = async (params: RepositoryDeleteParams): Promise<RepositoryDeleteResult> => {
    try {
      const envelope = await mutateAsync({ data: callRequest(binding, params) })
      return parseDeleteAnswer(envelope)
    } catch (failure) {
      const payload = (failure as { payload?: { message?: string; errorMessage?: string } })?.payload
      const said = payload?.message || payload?.errorMessage || (failure instanceof Error && !failure.message.startsWith('[') ? failure.message : '')
      return { ok: false, forbidden: false, deleted: false, error: said || 'This could not be deleted.' }
    }
  }
  return { run, deleting: isPending }
}
const useNoDelete = () => ({
  run: async (_params: RepositoryDeleteParams): Promise<RepositoryDeleteResult> => ({
    ok: false,
    forbidden: false,
    deleted: false,
    error: 'The Repository is not connected yet.',
  }),
  deleting: false,
})

/** Delete, with its hold/undo/now ops (`legal-repository-document.delete`). Chosen once, as the
 * other Repository hooks are. */
export const useRepositoryDelete: () => { run: (params: RepositoryDeleteParams) => Promise<RepositoryDeleteResult>; deleting: boolean } = REPOSITORY_DELETE
  ? useLiveDelete
  : useNoDelete

// ─── Share (`Legal Repository | Share`, legal-repository-document.share) ──────────

/**
 * `Legal Repository | Share` (6af9b6f1a8d78841dab06c2b): ops read, invite, remove and access, for
 * the document's owner and Legal Admins only, through data source e_6afabf7cb60d057e62769193.
 */
export const REPOSITORY_SHARE: CallableBinding | null = LEGAL_REPOSITORY_SHARE

export type RepositoryShareOp = 'read' | 'invite' | 'remove' | 'access'
export type RepositoryGeneralAccess = 'restricted' | 'everyone'

export interface RepositoryShareParams {
  documentId: string
  op: RepositoryShareOp
  /** invite: the Legal users to add as Viewers */
  userIds?: string[]
  /** remove: the Viewer to take off */
  userId?: string
  /** access: Restricted, or Everyone at the workspace */
  access?: RepositoryGeneralAccess
}

/** Who has access, as the dialog lists it (legal-repository-document.share.r.the-dialog-lists-who-has-access). */
export interface RepositoryShareAnswer {
  owner: string
  /** the Viewers, in the order they were added; never the owner */
  viewers: string[]
  generalAccess: RepositoryGeneralAccess
  /** invite: the people the server did not add (not Legal users) */
  notAdded: string[]
  /** invite: what the server says about `notAdded`, or '' */
  message: string
}

export interface RepositoryShareRefusal extends RepositoryRefusal {
  deleted: boolean
}

export type RepositoryShareResult = ({ ok: true } & RepositoryShareAnswer) | ({ ok: false } & RepositoryShareRefusal)

/** Share's answer: anything but `ok === true` is a refusal, with the server's own words. */
export function parseShareAnswer(envelope: unknown): RepositoryShareResult {
  const out = responseOf(envelope)
  if (out.ok !== true) {
    return {
      ok: false,
      forbidden: out.forbidden === true,
      ...(out.noAccess === true ? { noAccess: true } : {}),
      deleted: out.deleted === true,
      error: str(out.error).trim() || 'Something went wrong',
    }
  }
  const owner = str(out.owner)
  const viewers = [...new Set(arr(out.viewers).map(str).filter((id) => id && id !== owner))]
  return {
    ok: true,
    owner,
    viewers,
    generalAccess: out.generalAccess === 'everyone' ? 'everyone' : 'restricted',
    notAdded: arr(out.notAdded).map(str).filter(Boolean),
    message: str(out.message),
  }
}

/** The document's own address, for Copy Link (legal-repository-document.r.a-document-has-its-own-address). */
export const repositoryDocumentPath = (documentId: string) => `/repository/${encodeURIComponent(documentId)}`

function useLiveShare() {
  const binding = REPOSITORY_SHARE!
  const { mutateAsync } = useExecuteWorkflowNodeMutation()
  const queryClient = useQueryClient()
  const run = async (params: RepositoryShareParams): Promise<RepositoryShareResult> => {
    try {
      const envelope = await mutateAsync({ data: callRequest(binding, params) })
      // who may see a document changes what List answers for others, and Restricted/Everyone
      // for the person sharing never; still, a write marks the list out of date as an edit does
      if (params.op !== 'read') void queryClient.invalidateQueries({ predicate: (q) => isRepositoryListRead(q) })
      return parseShareAnswer(envelope)
    } catch (failure) {
      const payload = (failure as { payload?: { message?: string; errorMessage?: string } })?.payload
      const said = payload?.message || payload?.errorMessage || (failure instanceof Error && !failure.message.startsWith('[') ? failure.message : '')
      return { ok: false, forbidden: false, deleted: false, error: said || 'Something went wrong' }
    }
  }
  return { available: true, run }
}
const useNoShare = () => ({
  available: false,
  run: async (_params: RepositoryShareParams): Promise<RepositoryShareResult> => ({
    ok: false,
    forbidden: false,
    deleted: false,
    error: 'Share is not connected yet.',
  }),
})

/** Share's four ops, each one call (read on open, then invite, remove, access). Chosen once, as
 * the other Repository hooks are. */
export const useRepositoryShare: () => { available: boolean; run: (params: RepositoryShareParams) => Promise<RepositoryShareResult> } = REPOSITORY_SHARE
  ? useLiveShare
  : useNoShare
