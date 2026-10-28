// Intake's records, read live. One wrapper per read, all of them here so the Data panel
// shows each as a named function (a `useData` call inside a component surfaces only as an
// anonymous entry, and a read that goes around `useData` is invisible there).
//
// Three things about this data decide how the screens are written:
//
//   1. CODES ARE STORED, LABELS ARE SHOWN. Every single-select field holds a short code
//      (`nda`, `ours`, `slack`, `marketing`) and the label is the object's own title for
//      it. The maps below are the one place those labels are declared, so a label never
//      drifts between screens — and nothing ever writes a label back.
//   2. LOOKUPS HOLD RECORD IDS, not names. `submitter`, `assignee` and `assign_to` carry
//      an `OBJ_lb_member` row id, so a screen resolves them through `useMemberIndex()`
//      rather than printing the raw key.
//   3. FILTERS AND SORTS USE THE WIRE PATH (`properties.status`) while the record that
//      comes back is FLAT (`row.status`). The filter runs on the backend against the
//      stored shape; the flattening happens after the response arrives.
//
// Timestamps are epoch milliseconds throughout. `toIso` is what the Clavia screens, which
// were written against ISO strings, read them through.

import { useMemo } from 'react'

import type { MemberRow } from './members'
import { ENTITY } from './bindings'
import type { LeafFilter } from './bindings'
import { useCreateRecord, useData, useUpdateRecord } from '@/lib/data'
import type { UseDataResult } from '@/lib/data'

// ─── Rows, as they come back flattened ───────────────────────────────────────

export interface RequestRow {
  id: string
  request_key: string
  title?: string
  type?: string
  pipeline?: string
  stage?: string
  stage_index?: number
  status?: string
  /** an OBJ_lb_counterparty row id */
  counterparty?: string
  /** an OBJ_lb_deal row id */
  deal?: string
  address?: string
  team?: string
  /** an OBJ_lb_member row id */
  submitter?: string
  /** an OBJ_lb_member row id */
  assignee?: string
  /** epoch ms */
  due?: number
  /** `requester` | `rule` | `default` — ABSENT on older requests, which means unknown */
  due_source?: string
  /** epoch ms */
  created_at?: number
  /** epoch ms */
  updated_at?: number
  urgent?: boolean
  detail?: string
  source?: string
  source_where?: string
  template_key?: string
  paper?: string
  purpose?: string
  governing_law?: string
  followed?: boolean
  waiting_on?: string
  handling?: string
  /** an OBJ_lb_routing_rule row id */
  rule?: string
  triaged?: boolean
  /** workspace LABELS, verbatim — render as given, never re-case or map them */
  missing_details?: string[]
  /** epoch ms */
  completed_at?: number
  ai_summary_intro?: string
  ai_summary_points?: { lead?: string; text?: string }[]
  thread_ref?: Record<string, unknown>
}

export interface RequestActivityRow {
  id: string
  activity_key: string
  /** an OBJ_lb_request row id */
  request?: string
  seq?: number
  /** an OBJ_lb_member row id */
  who?: string
  /** who it was, when it was not a member — "Clavia", a counterparty's name */
  who_label?: string
  what?: string
  kind?: string
  via?: string
  /** an OBJ_lb_document_version row id */
  version_ref?: string
  /** epoch ms */
  at?: number
  to_name?: string
  message_subject?: string
  message_body?: string
  rule_text?: string
  links?: string[]
  /** true when the requester can see it */
  portal?: boolean
  first_pass?: boolean
}

export interface RequestDocumentRow {
  id: string
  document_key: string
  /** an OBJ_lb_request row id */
  request?: string
  title?: string
  tag?: string
  side?: string
  source_template?: string
  /** epoch ms */
  created_at?: number
  current_version?: number
  doc_order?: number
}

export interface DocumentVersionRow {
  id: string
  version_key: string
  /** an OBJ_lb_request_document row id */
  document?: string
  number?: number
  name?: string
  /** an OBJ_lb_member row id */
  by?: string
  /** who made it, when it was not a member — "Clavia", the counterparty */
  by_label?: string
  side?: string
  /** epoch ms */
  created_at?: number
  note?: string
  file_name?: string
  content?: string
  is_redline?: boolean
  compared_from?: number
  compared_to?: number
}


export interface CounterpartyRow {
  id: string
  counterparty_key: string
  name?: string
  legal_name?: string
  company_type?: string
  registered_in?: string
  registration_no?: string
  registered_office?: string
  governing_law?: string
  law_from?: string
  contact_name?: string
  contact_title?: string
  contact_email?: string
}

export interface DealRow {
  id: string
  deal_key: string
  name?: string
  counterparty?: string
  value_text?: string
  value_amount?: number
  stage?: string
}

export interface WorkspaceRow {
  id: string
  workspace_key: string
  name?: string
  company?: string
  email_domain?: string
  legal_mailbox?: string
  time_zone?: string
  working_days?: string
  /** JSON held as TEXT — parse it to read, write the whole string back */
  channels_json?: string
  /** JSON held as TEXT — parse it to read, write the whole string back */
  request_details_json?: string
  delivery_json?: string
}

export interface RoutingRuleCondition {
  field?: string
  /** picklist CODES of OBJ_lb_request, free text for where/mentions, a number for value */
  values?: string[]
}

export interface RoutingRuleRow {
  id: string
  rule_key: string
  name?: string
  rule_order?: number
  conditions?: RoutingRuleCondition[]
  /** an OBJ_lb_member row id */
  assign_to?: string
  handling?: string
  due_days?: number
  on?: boolean
}

export interface ConnectorRow {
  id: string
  connector_key: string
  name?: string
  connector_order?: number
  group?: string
  what_for?: string
  uses?: string[]
  can_see?: string[]
  connection_state?: string
  connected?: boolean
  /** an OBJ_lb_member row id */
  connected_by?: string
  /** epoch ms */
  connected_at?: number
  health_label?: string
  who_can_use?: string
  state_note?: string
  asked_label?: string
}

// ─── Codes and their labels, declared once ───────────────────────────────────
// Each map is the object's own set of options. A code with no entry renders as itself
// (`labelOf`), which is what an added option should look like — never a blank cell.

export const REQUEST_TYPE_LABEL = {
  nda: 'NDA',
  contract_review: 'Contract review',
  drafting: 'Drafting',
  advice: 'Advice',
  termination: 'Termination',
  privacy: 'Privacy',
  signature: 'Signature',
} as const satisfies Record<string, string>

export const REQUEST_STATUS_LABEL = {
  new: 'New',
  progress: 'In progress',
  waiting: 'Waiting',
  done: 'Done',
} as const satisfies Record<string, string>

/** The statuses a request is still live in — what "Open" means on the list. */
export const OPEN_STATUSES = ['new', 'progress', 'waiting'] as const

export const REQUEST_STAGE_LABEL = {
  intake: 'Intake',
  drafting: 'Drafting',
  review: 'Review',
  research: 'Research',
  negotiation: 'Negotiation',
  signing: 'Signing',
  notice_sent: 'Notice Sent',
  answered: 'Answered',
  signed: 'Signed',
} as const satisfies Record<string, string>

export const TEAM_LABEL = {
  sales: 'Sales',
  procurement: 'Procurement',
  partnerships: 'Partnerships',
  marketing: 'Marketing',
  finance: 'Finance',
  product: 'Product',
  people: 'People',
  legal: 'Legal',
} as const satisfies Record<string, string>

export const SOURCE_LABEL = {
  teams: 'Teams',
  slack: 'Slack',
  outlook: 'Outlook',
  gmail: 'Gmail',
  jira: 'Jira',
  servicenow: 'ServiceNow',
  salesforce: 'Salesforce',
  manual: 'Manual',
} as const satisfies Record<string, string>

export const PAPER_LABEL = {
  ours: 'Our paper',
  theirs: 'Their paper',
} as const satisfies Record<string, string>

export const WAITING_ON_LABEL = {
  requester: 'the requester',
  legal: 'legal',
} as const satisfies Record<string, string>

export const HANDLING_LABEL = {
  clavia: 'Clavia, end to end',
  first: 'Clavia first, then a lawyer',
  lawyer: 'A lawyer',
} as const satisfies Record<string, string>

export const CONNECTOR_STATE_LABEL = {
  on: 'Connected',
  wait: 'Waiting on IT',
  fix: 'Reconnect',
  off: 'Set up',
} as const satisfies Record<string, string>

/** Where a routing rule's condition looks. The rule stores the field's own name. */
export const RULE_FIELD_LABEL = {
  type: 'Type',
  team: 'Team',
  paper: 'Paper',
  source: 'Came in on',
  value: 'Deal value',
  where: 'Where it came from',
  mentions: 'Mentions',
  counterparty: 'Counterparty',
  urgent: 'Urgent',
} as const satisfies Record<string, string>

/** Which label map reads a rule condition's values, by the field it looks at. */
const RULE_VALUE_LABELS: Record<string, Record<string, string>> = {
  type: REQUEST_TYPE_LABEL,
  team: TEAM_LABEL,
  paper: PAPER_LABEL,
  source: SOURCE_LABEL,
}

/**
 * The label for a stored code, or the code itself when the set has grown past this map.
 * Never blank: an unmapped code is a fact about the data, and hiding it hides the fact.
 */
export function labelOf(map: Record<string, string>, code: string | undefined | null) {
  if (!code) return ''
  return map[code] ?? code
}

/** A rule condition in words: "Type is NDA or Contract review". */
export function conditionInWords(condition: RoutingRuleCondition) {
  const field = condition.field ?? ''
  const name = labelOf(RULE_FIELD_LABEL, field) || field
  const values = condition.values ?? []
  const map = RULE_VALUE_LABELS[field]
  const said = map ? values.map((v) => labelOf(map, v)) : values
  if (said.length === 0) return name
  return `${name} is ${said.join(' or ')}`
}

/** An epoch-millisecond stamp as the ISO string the Clavia screens read. */
export function toIso(epoch: number | undefined | null) {
  return typeof epoch === 'number' && Number.isFinite(epoch)
    ? new Date(epoch).toISOString()
    : ''
}

// ─── People ──────────────────────────────────────────────────────────────────

const MEMBER_LIMIT = 200

/** Everyone in the workspace — the source every member lookup is resolved against. */
/**
 * Member rows for the index below. Deliberately NOT exported and not named
 * `useMembers`: `./members` already exports one for the playbook screens, and two
 * exports of that name collide in the `@/data` barrel. This one differs only in its
 * sort and limit.
 */
function useMemberRows() {
  return useData<MemberRow[]>('members', 'storage', {
    object: ENTITY.member,
    sort: [{ field: 'properties.full_name', order: 'ASC' }],
    limit: MEMBER_LIMIT,
  })
}

export interface MemberIndex {
  byId: Map<string, MemberRow>
  byKey: Map<string, MemberRow>
  /** the signed-in person's member row, when the workspace marks one */
  current?: MemberRow
  members: MemberRow[]
  loading: boolean
  error: unknown
}

/**
 * Members by row id AND by member key, because the two reach this app from different
 * places: a request's `submitter` is a row id, while an automation's `actor_member_key`
 * is the member key. `nameOf` reads either.
 */
export function useMemberIndex(): MemberIndex {
  const { data, loading, error } = useMemberRows()
  return useMemo(() => {
    const members = data ?? []
    return {
      byId: new Map(members.map((m) => [m.id, m])),
      byKey: new Map(members.map((m) => [m.member_key, m])),
      current: members.find((m) => m.is_current_user === true),
      members,
      loading,
      error,
    }
  }, [data, loading, error])
}

/** A member's name from a row id or a member key, falling back to the raw value. */
export function memberName(index: MemberIndex, ref: string | undefined | null) {
  if (!ref) return null
  const row = index.byId.get(ref) ?? index.byKey.get(ref)
  return row?.full_name ?? ref
}

// ─── Requests ────────────────────────────────────────────────────────────────

export const REQUESTS_PAGE_SIZE = 25

/** Which slice of intake the list is looking at. Each one is a SERVER filter. */
export type RequestView = 'open' | 'unassigned' | 'mine' | 'following' | 'all'

export interface RequestFilters {
  view: RequestView
  /** request type codes */
  types?: string[]
  /** source codes */
  sources?: string[]
  /** OBJ_lb_member row ids */
  assignees?: string[]
  /** OBJ_lb_member row ids */
  submitters?: string[]
  /** the signed-in member's row id, for the "mine" view */
  meId?: string
}

/** The filter leaves one view and its narrowing come to. */
function requestWhere(filters: RequestFilters): LeafFilter[] {
  const where: LeafFilter[] = []
  const open: LeafFilter = {
    property: 'properties.status',
    filter: { operator: 'IN', value: [...OPEN_STATUSES] },
  }
  if (filters.view === 'open' || filters.view === 'unassigned') where.push(open)
  if (filters.view === 'unassigned') {
    where.push({ property: 'properties.assignee', filter: { operator: 'MISSING', value: true } })
  }
  if (filters.view === 'mine') {
    where.push(open)
    // No signed-in member row means nothing can be "mine" — filter to nothing rather
    // than quietly widening the view to everyone's.
    where.push({
      property: 'properties.assignee',
      filter: { operator: 'EQUAL', value: filters.meId ?? '' },
    })
  }
  if (filters.view === 'following') {
    where.push({ property: 'properties.followed', filter: { operator: 'EQUAL', value: true } })
  }
  if (filters.types?.length) {
    where.push({ property: 'properties.type', filter: { operator: 'IN', value: filters.types } })
  }
  if (filters.sources?.length) {
    where.push({ property: 'properties.source', filter: { operator: 'IN', value: filters.sources } })
  }
  if (filters.assignees?.length) {
    where.push({
      property: 'properties.assignee',
      filter: { operator: 'IN', value: filters.assignees },
    })
  }
  if (filters.submitters?.length) {
    where.push({
      property: 'properties.submitter',
      filter: { operator: 'IN', value: filters.submitters },
    })
  }
  return where
}

/**
 * One page of intake, by (status, due) as the object's `status_due` index orders it, with
 * `id` last so a tie never repeats or skips a row across pages.
 *
 * The search box is a SERVER search over title, key and detail — one `ICONTAINS` leaf
 * would search one column, and filtering the page in the browser would only ever search
 * the 25 rows already on screen.
 */
export function useRequestsPage(args: {
  filters: RequestFilters
  page: number
  query?: string
}): UseDataResult<RequestRow[]> {
  const { filters, page, query } = args
  const where = useMemo(() => requestWhere(filters), [filters])
  return useData<RequestRow[]>('intake-requests', 'storage', {
    object: ENTITY.request,
    where,
    search: query?.trim()
      ? {
          fields: ['properties.title', 'properties.request_key', 'properties.detail'],
          expression: query.trim(),
        }
      : undefined,
    sort: [
      { field: 'properties.status', order: 'ASC' },
      { field: 'properties.due', order: 'ASC' },
      { field: 'id', order: 'ASC' },
    ],
    limit: REQUESTS_PAGE_SIZE,
    offset: page * REQUESTS_PAGE_SIZE,
  })
}

/** One request, by the key its page is routed on. */
export function useRequest(requestKey: string | undefined) {
  return useData<RequestRow[]>('intake-request', 'storage', {
    object: requestKey ? ENTITY.request : '',
    where: [
      { property: 'properties.request_key', filter: { operator: 'EQUAL', value: requestKey ?? '' } },
    ],
    limit: 1,
  })
}

const ACTIVITY_LIMIT = 200

/**
 * A request's activity, oldest first, by `seq` with `at` as the tiebreak.
 *
 * `seq` is max+1 from a read, so two simultaneous writes can land on the same number
 * (LB-52 covers the index that closes it). Sorting on `at` second is what keeps the
 * order stable when they do.
 */
export function useRequestActivity(requestRowId: string | undefined) {
  return useData<RequestActivityRow[]>('intake-request-activity', 'storage', {
    object: requestRowId ? ENTITY.requestActivity : '',
    where: [
      { property: 'properties.request', filter: { operator: 'EQUAL', value: requestRowId ?? '' } },
    ],
    sort: [
      { field: 'properties.seq', order: 'ASC' },
      { field: 'properties.at', order: 'ASC' },
      { field: 'id', order: 'ASC' },
    ],
    limit: ACTIVITY_LIMIT,
  })
}

const DOCUMENT_LIMIT = 50

/** A request's documents, in the order the request keeps them. */
export function useRequestDocuments(requestRowId: string | undefined) {
  return useData<RequestDocumentRow[]>('intake-request-documents', 'storage', {
    object: requestRowId ? ENTITY.requestDocument : '',
    where: [
      { property: 'properties.request', filter: { operator: 'EQUAL', value: requestRowId ?? '' } },
    ],
    sort: [
      { field: 'properties.doc_order', order: 'ASC' },
      { field: 'id', order: 'ASC' },
    ],
    limit: DOCUMENT_LIMIT,
  })
}

const VERSION_LIMIT = 200

/**
 * Every version of the given documents, in one read. One request per document would be a
 * read per row, and the request page draws them all together anyway.
 */
export function useDocumentVersions(documentRowIds: string[]) {
  const ids = useMemo(() => [...documentRowIds].sort(), [documentRowIds])
  return useData<DocumentVersionRow[]>('intake-document-versions', 'storage', {
    object: ids.length ? ENTITY.documentVersion : '',
    where: [{ property: 'properties.document', filter: { operator: 'IN', value: ids } }],
    sort: [
      { field: 'properties.document', order: 'ASC' },
      { field: 'properties.number', order: 'ASC' },
    ],
    limit: VERSION_LIMIT,
  })
}

/** The parties, for a request's Counterparty block and the list's search. */
export function useCounterparties() {
  return useData<CounterpartyRow[]>('counterparties', 'storage', {
    object: ENTITY.counterparty,
    sort: [{ field: 'properties.name', order: 'ASC' }],
    limit: 200,
  })
}

/** The deals a request can belong to. */
export function useDeals() {
  return useData<DealRow[]>('deals', 'storage', {
    object: ENTITY.deal,
    sort: [{ field: 'properties.name', order: 'ASC' }],
    limit: 200,
  })
}

// ─── Settings › Intake ───────────────────────────────────────────────────────

/** The workspace — one row, `main`. Its JSON columns are TEXT; parse them to read. */
export function useWorkspace() {
  return useData<WorkspaceRow[]>('workspace', 'storage', {
    object: ENTITY.workspace,
    limit: 1,
  })
}

/** The routing rules, in the order they are tried. */
export function useRoutingRules() {
  return useData<RoutingRuleRow[]>('routing-rules', 'storage', {
    object: ENTITY.routingRule,
    sort: [
      { field: 'properties.rule_order', order: 'ASC' },
      { field: 'id', order: 'ASC' },
    ],
    limit: 100,
  })
}

/** The connectors, newest group order first. `group` picks the slice a screen shows. */
export function useConnectors(group?: string) {
  return useData<ConnectorRow[]>('connectors', 'storage', {
    object: ENTITY.connector,
    where: group ? [{ property: 'properties.group', filter: { operator: 'EQUAL', value: group } }] : [],
    sort: [
      { field: 'properties.connector_order', order: 'ASC' },
      { field: 'id', order: 'ASC' },
    ],
    limit: 100,
  })
}

/**
 * Save the workspace. The endpoint REPLACES the properties map, so the payload is the
 * WHOLE row — `toPayload` spread, then the edit on top. Anything left out is blanked,
 * and a required field left out refuses the write outright.
 */
export function useUpdateWorkspace() {
  return useUpdateRecord<WorkspaceRow>(ENTITY.workspace)
}

/** Save a routing rule. Same whole-row rule: spread `toPayload(rule)`, then the edit. */
export function useUpdateRoutingRule() {
  return useUpdateRecord<RoutingRuleRow>(ENTITY.routingRule)
}

/** Add a routing rule. It is tried in `rule_order`, so a new one needs its place. */
export function useCreateRoutingRule() {
  return useCreateRecord<RoutingRuleRow>(ENTITY.routingRule)
}

// ─── The JSON the workspace holds as text ────────────────────────────────────

/**
 * `channels_json` and `request_details_json` are TEXT columns holding JSON. Parsing can
 * fail on a row someone edited by hand, and that is an error the screen must show rather
 * than a quiet fall back to a default — a Channels page silently showing built-in values
 * is the one failure that looks exactly like success.
 */
export function parseJsonColumn<T>(text: string | undefined | null): {
  value?: T
  error?: string
} {
  if (text === undefined || text === null || text.trim() === '') return {}
  try {
    return { value: JSON.parse(text) as T }
  } catch {
    return { error: 'This setting is stored as JSON and could not be read.' }
  }
}

/** What the workspace asks for, per request type: a label and the details it needs. */
export interface RequestDetailsEntry {
  /**
   * The type as the workspace keys it. On this tenant that is the type's LABEL — `NDA`,
   * `Contract review` — not its code, so never compare it to `r.type` directly: read it
   * through `requestTypeLabel` / `requestTypeCode`.
   */
  type: string
  /** the LABELS the automations hand back in `missing_details`, verbatim */
  fields: string[]
}

const asLabels = (value: unknown) =>
  Array.isArray(value) ? value.filter((f): f is string => typeof f === 'string') : null

/** A plain `{type: [labels]}` map — the wrapper-less shape, read as a fallback. */
function readDetailsMap(value: unknown): RequestDetailsEntry[] {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return []
  return Object.entries(value as Record<string, unknown>).flatMap(([type, fields]) => {
    const labels = asLabels(fields)
    return labels ? [{ type, fields: labels }] : []
  })
}

/**
 * `request_details_json` read into rows.
 *
 * The real column on this tenant is `{"details": {"<type label>": ["<detail label>", …]},
 * "options": [...]}` — the details sit under a `details` WRAPPER, beside the catalogue
 * `readRequestDetailOptions` reads. Two older shapes are still accepted as fallbacks: a
 * bare `{type: [labels]}` map, and a list of `{type, fields}`.
 *
 * Every label comes back untouched. `LB | intake.check_details` matches on these exact
 * strings and puts them in `missing_details`, so a tidied apostrophe in
 * `What it’s for` would stop a request page from recognising what came back.
 */
export function readRequestDetails(parsed: unknown): RequestDetailsEntry[] {
  if (Array.isArray(parsed)) {
    return parsed.flatMap((item) => {
      if (!item || typeof item !== 'object') return []
      const row = item as Record<string, unknown>
      const type = row.type ?? row.key ?? row.name
      const fields = asLabels(row.fields ?? row.details ?? row.needs)
      if (typeof type !== 'string' || !fields) return []
      return [{ type, fields }]
    })
  }
  if (parsed && typeof parsed === 'object') {
    const base = parsed as Record<string, unknown>
    if (base.details !== undefined) return readDetailsMap(base.details)
    return readDetailsMap(base)
  }
  return []
}

/**
 * The catalogue a detail is chosen from — the column's `options`.
 *
 * It is what makes an edit safe: a detail PICKED from this list is byte-identical to
 * what `check_details` matches on, where one typed by hand only looks the same. With no
 * `options` stored, the labels already in use are the next best catalogue.
 */
export function readRequestDetailOptions(parsed: unknown): string[] {
  if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
    const stored = asLabels((parsed as Record<string, unknown>).options)
    if (stored?.length) return stored
  }
  const used = readRequestDetails(parsed).flatMap((row) => row.fields)
  return [...new Set(used)]
}

/**
 * `request_details_json` written back in the shape it was read in, keeping every key
 * this app does not read — `options` above all, which nothing here edits and which a
 * `{details}`-only save would delete on a successful write.
 */
export function writeRequestDetails(original: unknown, rows: RequestDetailsEntry[]): string {
  const details: Record<string, string[]> = {}
  for (const row of rows) details[row.type] = row.fields

  if (Array.isArray(original)) {
    return JSON.stringify(rows.map((r) => ({ type: r.type, fields: r.fields })))
  }
  if (original && typeof original === 'object') {
    const base = { ...(original as Record<string, unknown>) }
    // the wrapper shape: replace `details`, leave `options` and anything else alone
    if (base.details !== undefined) {
      base.details = details
      return JSON.stringify(base)
    }
    // a bare map of type → labels: keep it bare rather than wrapping it
    if (readDetailsMap(base).length > 0) return JSON.stringify(details)
  }
  return JSON.stringify({ details })
}

/**
 * The type's label, whichever way the workspace keyed it: a code (`nda`) reads as `NDA`,
 * and a label already stored as a label is handed back untouched.
 */
export function requestTypeLabel(type: string) {
  return REQUEST_TYPE_LABEL[type as keyof typeof REQUEST_TYPE_LABEL] ?? type
}

/**
 * The type's CODE for a key that may be either — so a label-keyed setting can still be
 * matched against a request's `type`, which is always a code.
 */
export function requestTypeCode(type: string) {
  if (type in REQUEST_TYPE_LABEL) return type
  const found = Object.entries(REQUEST_TYPE_LABEL).find(
    ([, label]) => label.toLowerCase() === type.toLowerCase(),
  )
  return found?.[0] ?? type
}

/** What Channels keeps: the acknowledgement, and which updates go back to the requester. */
export interface ChannelSettings {
  acknowledge: boolean
  acknowledgeText: string
  updatePicked: boolean
  updateWaiting: boolean
  updateDone: boolean
}

const CHANNEL_DEFAULTS: ChannelSettings = {
  acknowledge: true,
  acknowledgeText: 'Thanks {first}. This is {id}, with legal now. You can follow it here: {link}',
  updatePicked: true,
  updateWaiting: true,
  updateDone: true,
}

const asBool = (v: unknown, fallback: boolean) => (typeof v === 'boolean' ? v : fallback)
const asText = (v: unknown, fallback: string) => (typeof v === 'string' ? v : fallback)

/**
 * What the acknowledgement text may be keyed as, the REAL key first.
 *
 * `ackText` is what the column holds on this tenant and what the intake automations
 * read. The others are older spellings, kept so a row written before this still reads —
 * and the write below puts the value back under the key it FOUND, because adding
 * `acknowledge_text` beside a live `ackText` would leave the automations on the old
 * sentence while the screen showed the new one.
 */
const ACK_TEXT_KEYS = ['ackText', 'ack_text', 'acknowledge_text', 'acknowledgement'] as const
const ACK_KEYS = ['ack', 'acknowledge'] as const

const firstKey = (row: Record<string, unknown>, keys: readonly string[]) =>
  keys.find((key) => key in row)

/**
 * `channels_json` read into the five things the Channels page edits. The column also
 * holds `split`, `ignore`, `ask` and `who`, which this screen does not touch and
 * `writeChannels` puts back untouched.
 *
 * `{first}`, `{id}` and `{link}` in the acknowledgement are placeholders the sender
 * fills in; they are carried through as written.
 */
export function readChannels(parsed: unknown): ChannelSettings {
  if (!parsed || typeof parsed !== 'object') return CHANNEL_DEFAULTS
  const row = parsed as Record<string, unknown>
  const updates = (row.updates && typeof row.updates === 'object' ? row.updates : row) as Record<
    string,
    unknown
  >
  const ackKey = firstKey(row, ACK_KEYS)
  const textKey = firstKey(row, ACK_TEXT_KEYS)
  return {
    acknowledge: asBool(ackKey ? row[ackKey] : undefined, CHANNEL_DEFAULTS.acknowledge),
    acknowledgeText: asText(
      textKey ? row[textKey] : undefined,
      CHANNEL_DEFAULTS.acknowledgeText,
    ),
    updatePicked: asBool(updates.picked, CHANNEL_DEFAULTS.updatePicked),
    updateWaiting: asBool(updates.waiting, CHANNEL_DEFAULTS.updateWaiting),
    updateDone: asBool(updates.done, CHANNEL_DEFAULTS.updateDone),
  }
}

/** The placeholders the acknowledgement may carry, and what each one becomes. */
export const ACK_PLACEHOLDERS: [string, string][] = [
  ['{first}', 'the requester’s first name'],
  ['{id}', 'the request’s number'],
  ['{link}', 'the link to their view of it'],
]

/**
 * The channel settings back as text, keeping every key this app did not read.
 *
 * That is deliberate: this column is written by the intake automations as well, and a
 * save that serialised only the five fields above would delete whatever else they keep
 * there — silently, on a successful write.
 */
export function writeChannels(original: unknown, next: ChannelSettings): string {
  const base =
    original && typeof original === 'object' && !Array.isArray(original)
      ? { ...(original as Record<string, unknown>) }
      : {}
  const updatesHeld = base.updates && typeof base.updates === 'object' ? base.updates : null
  const updates = {
    ...(updatesHeld as Record<string, unknown> | null),
    picked: next.updatePicked,
    waiting: next.updateWaiting,
    done: next.updateDone,
  }
  if (updatesHeld || !('picked' in base)) {
    base.updates = updates
  } else {
    base.picked = next.updatePicked
    base.waiting = next.updateWaiting
    base.done = next.updateDone
  }
  // back under the key it was found under — never beside it
  base[firstKey(base, ACK_KEYS) ?? 'ack'] = next.acknowledge
  base[firstKey(base, ACK_TEXT_KEYS) ?? 'ackText'] = next.acknowledgeText
  return JSON.stringify(base)
}
