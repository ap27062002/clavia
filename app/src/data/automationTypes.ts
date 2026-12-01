// The input types for every automation this app calls, as the AUTOMATION declares them —
// snake_case or camelCase exactly as the platform names them, each value in its declared
// type. `callables.ts`'s header points developers here; until this file existed, it
// pointed at nothing.
//
// WHY THIS FILE EXISTS. The stored `parameters` in `callables.ts` are `{{ }}` templates, so
// every value looks like a string there. It is not. A number field sent `String(n)` reaches
// the automation as text, the run fails to cast it, and you get a 500 that typechecked and
// built green. These types turn that into a compile error at the one place it can be
// caught — where a wrapper builds its parameter map.
//
// ── READ THIS BEFORE REGENERATING ──
//
// You cannot rebuild this file from `describe_callable_workflow` alone without silently
// destroying most of it. Of the 14 automations here, exactly ONE declares a JSON Schema
// `enum`: `ARCHIVE_PLAYBOOK.action`. Every other closed set below was recovered by reading
// the automation's Groovy body. A naive regeneration widens 15 unions to bare `string`,
// the compile errors stop happening, and nobody notices until a run fails.
//
// So every union carries its provenance:
//
//   [contract enum]  declared in the automation's input schema. Safe.
//   [body]           enforced by Groovy inside the automation; an off-list value is
//                    REJECTED with an error. Recovered by reading the body.
//   [body, lenient]  Groovy looks at it but does NOT reject — an off-list value silently
//                    takes a default. The union is advisory; being wrong is quiet.
//   [described]      named only in the contract's human-readable `description`. Weakest
//                    evidence: enforcement unverified. Two automations are
//                    `not-round-trippable`, so their bodies cannot be read at all.
//   [guide]          named only in the backend team's wiring guide (the Legal Template
//                    automations, LB-1544). Neither the input schema nor the body was read
//                    back: the set is the guide's word, not checked against the contract.
//
// ── WHAT IS DELIBERATELY ABSENT ──
//
// The five retired intake automations (`intake.create_request`, `route_request`,
// `check_details`, `change_status`, `post_activity`) are not here. LB-72 replaced them with
// the Legal Intake set and LB-74 deletes them; typing them would be typing code that is
// going away. The four `LEGAL_*` entries below are what the app calls now.

/* ─────────────────────────── shared vocabularies ─────────────────────────── */

/** Request type, as the LEGAL side stores it: Title Case, compared case-sensitively.
 *  Our own UI uses snake_case codes and maps across — see `toLegalType` in intakeRecords.
 *  [body] for Update Field, [described] for Create Request. */
export type LegalRequestType =
  | 'NDA'
  | 'Contract review'
  | 'Drafting'
  | 'Advice'
  | 'Termination'
  | 'Privacy'
  | 'Signature'

/** The seven legal statuses Update Field accepts. The screens now offer these same seven, by
 *  these same values — see `REQUEST_STATUS_LABEL`. The eighth stored value, `draft`, is not here
 *  because this run refuses it. [body] */
export type LegalStatus =
  | 'new'
  | 'drafting'
  | 'negotiation'
  | 'waiting'
  | 'signature'
  | 'done'
  | 'cancelled'

/** [body] Note `counterparty`, which our own `waiting_on` picklist does not have. `''`
 *  clears it. */
export type LegalWaitingOn = 'requester' | 'counterparty' | 'legal' | ''

/** [body] Empty is REJECTED here, unlike `waitingOn`. */
export type LegalPaper = 'ours' | 'theirs'

/** [described] Create Request only; includes `form` and `chat`, which our own `source`
 *  picklist lacks. */
export type LegalSource =
  | 'slack'
  | 'teams'
  | 'outlook'
  | 'gmail'
  | 'jira'
  | 'servicenow'
  | 'salesforce'
  | 'form'
  | 'manual'
  | 'chat'

/** [described] How the route hands the request on. Our own codes are
 *  `clavia | first | lawyer`; these are the Legal side's names for the same three. */
export type LegalHandling = 'ai' | 'ai_then_lawyer' | 'lawyer'

/** [described] Matched against `legal_template.properties_key`. An unknown key is NOT
 *  rejected — it finds no row and fails later with the misleading
 *  `'nothing to add: give templateKey or file'`. */
export type LegalTemplateKey =
  | 'mutual-nda'
  | 'one-way-nda'
  | 'msa-short'
  | 'dpa'
  | 'order-form'
  | 'non-renewal'

/** [body, lenient] Never validated. An off-list value is stored verbatim and only changes
 *  the default version name. */
export type LegalWhose = 'ours' | 'theirs' | 'clavia'

/** A file as the platform's uploader hands it over. `source` and `name` are load-bearing:
 *  an empty `source` is treated as no file at all, and `name`'s extension picks the reader
 *  (`docx` reads tracked changes; `pdf` and `txt` are stored unread). */
export type LegalFileRef = {
  name?: string
  source?: string
  sourceType?: string
  fileType?: string
  mimeType?: string
  size?: number
}

/* ───────────────────── Legal Intake | Create Request ─────────────────────
 * 6adca356a9322f77ca4a336b · no parameter is required
 * NOTE: this automation is `not-round-trippable`, so its body cannot be read. Every union
 * on it is [described] — enforcement is unverified. Treat the unions as documentation, not
 * as a guarantee. */

export type LegalCreateRequestInput = {
  title?: string
  /** [described] Inferred from `detail` when absent. */
  type?: LegalRequestType
  detail?: string
  team?: string
  /** [described] */
  source?: LegalSource
  where?: string
  /** [described] */
  paper?: LegalPaper
  counterpartyName?: string
  address?: string
  dealName?: string
  governingLaw?: string
  submitterName?: string
  submitterEmail?: string
  /** Submit this existing draft. Omit to create a new request. */
  requestId?: string
  urgent?: boolean
  /** integer, epoch milliseconds — never `String(n)` */
  received?: number
  /** The contract declares these objects wide open (`additionalProperties: true`) with no
   *  typed sub-fields, so the shapes below are the app's own reading of the description,
   *  not something the platform enforces. */
  counterparty?: { name?: string; legalName?: string; address?: string }
  deal?: { name?: string; value?: number; currency?: string }
  /** Settings › Fields values, keyed by field NAME. */
  fields?: Record<string, unknown>
  thread?: Record<string, unknown>
  /** A route the screen already decided, applied as given. */
  route?: {
    rule?: string
    assigneeName?: string
    handling?: LegalHandling
    dueIn?: number
    say?: string
    fell?: boolean
  }
  files?: LegalFileRef[]
  templateIds?: string[]
  /** DO NOT SEND from the app. The platform fills it for the agent; sending it makes this
   *  submit the draft built in that chat. */
  caseId?: never
}

/* ────────────────────── Legal Intake | Update Field ──────────────────────
 * 6adca4097922217b4163b717 · requires `id` and `field`
 *
 * The one type in this file worth the effort. `value` has NO declared type in the contract
 * at all, and what it must be depends entirely on `field`. Modelled as a discriminated
 * union so the compiler knows which is which.
 *
 * The case this exists for: `field: 'stage'` is the ONLY field where a numeric string is
 * rejected outright — the body reads
 * `int i = (value instanceof Number) ? value as int : -1`, so `String(n)` fails every time.
 * `{ field: 'stage', value: '2' }` is now a compile error.
 *
 * `name` is read only for `field: 'assignee'` and `force` only for
 * `field: 'status'` with `value: 'done'`; both are silently ignored everywhere else, so
 * they appear only on the members that use them. */

/** Every `field` Update Field accepts. [body] — the `default:` branch answers
 *  `'field <x> cannot be changed here'`. */
export type LegalUpdateFieldName =
  | 'title'
  | 'status'
  | 'stage'
  | 'assignee'
  | 'urgent'
  | 'due'
  | 'waitingOn'
  | 'paper'
  | 'proposedIn'
  | 'governingLaw'
  | 'counterpartyName'
  | 'counterparty'
  | 'deal'
  | 'dealName'
  | 'type'
  | 'mainDocumentId'
  | 'fields'
  | 'obligations'
  | 'removed'

type UpdateFieldBase = { id: string }

export type LegalUpdateFieldInput = UpdateFieldBase &
  (
    | { field: 'title'; value: string }
    /** `force: true` is required to reach `done` while documents are unsigned. */
    | { field: 'status'; value: LegalStatus; force?: boolean }
    /** A real number. A numeric string is rejected — see the note above. Valid range
     *  depends on the request's pipeline: draft/review 0..4, advice/notice 0..2,
     *  sign 0..2, so the compiler cannot bound it. */
    | { field: 'stage'; value: number }
    /** A platform user id. `''` with a `name` assigns by name; `''` with no `name`
     *  unassigns. */
    | { field: 'assignee'; value: string; name?: string }
    | { field: 'urgent'; value: boolean }
    /** Epoch milliseconds as a number, or a `yyyy-mm-dd` string. Anything else is
     *  rejected with `'due must be epoch ms or yyyy-mm-dd'`. */
    | { field: 'due'; value: number | string }
    | { field: 'waitingOn'; value: LegalWaitingOn }
    | { field: 'paper'; value: LegalPaper }
    | { field: 'proposedIn'; value: string }
    | { field: 'governingLaw'; value: string }
    | { field: 'counterpartyName'; value: string }
    | { field: 'counterparty'; value: Record<string, unknown> }
    | { field: 'deal'; value: Record<string, unknown> }
    | { field: 'dealName'; value: string }
    | { field: 'type'; value: LegalRequestType }
    | { field: 'mainDocumentId'; value: string }
    /** Must be a NON-EMPTY map of field name to value; an empty one is rejected with
     *  `'fields takes {name: value}'`. A key with an empty value removes that field. */
    | { field: 'fields'; value: Record<string, string> }
    | { field: 'obligations'; value: unknown[] }
    /**
     * THE SOFT DELETE. `true` hides the request from every list; `false` is the undo.
     *
     * Dangerous in a way the type cannot prevent: any value that is not `true` (or the
     * string `'true'`) coerces to `false` rather than erroring, so a mistyped value on
     * this field is an accidental RESTORE, not a rejection. The boolean type below is the
     * guard.
     */
    | { field: 'removed'; value: boolean }
  )

/* ─────────────────── Legal Intake | Refresh Summary ───────────────────
 * 6ae500e33687116aedcd57db · requires `id`
 *
 * Writes the request page's one-line gist — "Where it stands" — with a model, and stores it
 * on the request as `gist` / `gistAt`.
 *
 * IT DECIDES FOR ITSELF WHETHER THE GIST IS STALE, which is why the app does not. Its rule is
 * "empty, or older than the newest MEANINGFUL activity: submit, status, assign, new version,
 * a person's reply or note". That is not `lastActivityAt`, which moves on any field edit —
 * changing a due date would otherwise buy a model call. Duplicating that rule in the client
 * would be a second definition of stale, free to drift from the one that actually governs.
 *
 * It claims the job on `gistRefreshingSince` for 60 seconds, so two people opening the same
 * request do not both pay for a model call; the second is answered `busy` with the stored
 * line. It writes no activity row — a summary being rewritten is not a thing that happened
 * to the request.
 */

export interface LegalRefreshSummaryResult {
  /** the line to show, which is the STORED one on every reason except null */
  gist?: string | null
  gistAt?: number | null
  updated?: boolean
  /** null when written just now; otherwise why not */
  reason?: 'busy' | 'fresh' | 'failed' | 'not_found' | null
}

/* ──────────────────── Legal Intake | Request Summary ────────────────────
 * 6ae868b4fbdd550a9a51b0ff · requires `id` (the record id, or the number RQ-1234)
 *
 * THE WHOLE AI SUMMARY BOX, written on the server for the signed-in caller on every call and
 * never stored. The page draws what comes and composes no sentence of its own, so the page and
 * Clavia (Get Request takes its summary from here too) always say the same thing. Same read
 * gate as Get Request: "not yours" answers `ok: false`, "Request not found", like "no such".
 * No model call; the model-written line is `gist`, stored by Refresh Summary.
 */

export interface LegalRequestSummaryPoint {
  /** "Timing", "Latest", "Needed", "Last word"... drawn as given, never hard-coded */
  lead: string
  text: string
}

export interface LegalRequestSummary {
  /** the first sentence of the box, always set */
  intro: string
  /** one bullet each, in the order given; each comes only when it applies */
  points: LegalRequestSummaryPoint[]
  /** the stored "Where it stands" line, attributed to Clavia; null when none */
  gist: string | null
  gistAt: number | null
  /** not drawn: whether to call Refresh Summary once on open */
  gistStale: boolean
}

export interface LegalRequestSummaryResult {
  ok: boolean
  error?: string
  summary?: LegalRequestSummary
}

/* ──────────────────── Legal Intake | Delete Request ────────────────────
 * 6ae43df83687116aedfd403d · requires `id`
 *
 * THE HARD DELETE (legal-request.delete). Not the `removed` flag above — that one hides a
 * request and keeps it, and `q.obj-lb-request-delete-code-soft-deletes` answered that the
 * flag "is not what Delete means". This takes the request, its thread, its documents with
 * their versions, and its comments away for good, and refuses while a contract opened from
 * the request exists. Decided in dec.2026-10-28.delete-is-a-hard-delete, door one-way.
 *
 * NOT TRANSACTIONAL, and the platform offers nothing that would make it so. The automation
 * runs its guards first and writes nothing if either refuses, deletes children before the
 * parent, and establishes what happened by RE-COUNTING rather than by trusting each delete's
 * own answer. If anything is left it keeps the request row — so no row is ever orphaned —
 * and answers `ok: false` naming what has already gone. A caller must therefore read
 * `errors` on a false even though rows may already be irrecoverable; "it failed" does not
 * mean "nothing happened".
 */

export type LegalDeleteRequestResult = {
  ok: boolean
  errors?: string[]
  /** What was actually removed, measured before-minus-after rather than reported by the
   *  delete calls, whose shape the catalogue and the runtime disagree about. */
  deleted?: { activities?: number; documents?: number; versions?: number; comments?: number }
  requestId?: string
  /** the request key, e.g. `RQ-1138`, so a caller can name what went */
  number?: string
}

/* ─────────────────────── Legal Intake | Add Note ───────────────────────
 * 6add009a4c0e205463f23018 · requires `id` */

export type LegalAddNoteInput = {
  id: string
  /** Not required by the contract, but the automation refuses `'an empty note'` unless
   *  `text` or `attachments` carries something. */
  text?: string
  /** [body, lenient] Only the exact string `'reply'` is matched. Everything else,
   *  including a typo or an absent value, silently becomes an internal note — no error is
   *  ever raised for a bad `kind`. */
  kind?: 'note' | 'reply'
  /** Read ONLY when `kind: 'reply'`; silently ignored otherwise. */
  to?: string
  /** Read ONLY when `kind: 'reply'`. Open set — the description names outlook, teams and
   *  slack among others, so it is not closed. */
  via?: string
  /** Items with neither `userId` nor `name` are dropped. */
  mentions?: { userId?: string; name?: string }[]
  /** Ignored entirely unless `docId` is non-empty. `v` is coerced to an integer. */
  ref?: { docId?: string; v?: number }
  /** Items with no `name` are dropped. */
  attachments?: Record<string, unknown>[]
  /** [v6, LB-326] The id of the activity line being answered. Refused unless that line names
   *  the caller and is on the same request; the reply keeps that line's visibility (a reply to
   *  an internal note stays internal) and the run changes nothing else on the request. */
  replyTo?: string
  /** [v34, LB-953] Legal saw who is in the channel and confirmed. Passed to Send Reply To
   *  Channel, which otherwise holds a message to the asker while anybody in the room is outside
   *  the request (the asker, the deal team and legal are inside). */
  roomConfirmed?: boolean
  /** DO NOT SEND from the app. A non-empty `caseId` rewrites the author to
   *  `{name: 'Clavia', agent: true, onBehalfOf: <caller>}`, which would mis-attribute a
   *  person's note to the AI. */
  caseId?: never
}

/* ─────────────────── Legal Intake | Channel Room (gated) ───────────────────
 * 6b018d594116f0432c096093 · `requestId` (LB-953) */

/** Legal Intake | Channel Room (gated)'s answer. */
export interface ChannelRoom {
  ok?: boolean
  error?: string
  /** false: who is there could not be read */
  known?: boolean
  /** the thread's app: `slack`, `teams`, `outlook`… — empty when the request has no thread */
  app?: string
  /** `#deal-acme`, or `Direct message` */
  where?: string
  total?: number
  inside?: { name?: string; why?: string }[]
  outside?: { name?: string; email?: string; otherCompany?: boolean }[]
  /** more than 50 people: the names are not all listed */
  more?: boolean
}

/* ────────────────────── Legal Document | Add ──────────────────────
 * 6add049cf14ba609d4f92000 · no parameter is required
 *
 * NOTE: every path through this automation currently fails — it calls
 * `Legal Document | Doc API`, which hits `POST /api/doc`, and orbit does not serve that
 * route (LB-76). The types are correct; the automation is blocked. */

export type LegalDocumentAddInput = {
  /** For a new document. Effectively required: with neither this nor a `documentId` that
   *  resolves to a request, the automation refuses with
   *  `'which request? give requestId (or the documentId of one of its documents)'`. */
  requestId?: string
  /** For a new version of an existing document. */
  documentId?: string
  /** [described] Takes precedence over `file` — sending both silently ignores the file. */
  templateKey?: LegalTemplateKey
  file?: LegalFileRef
  /** [body, lenient] */
  whose?: LegalWhose
  /** The version name. Defaults applied by the automation: `'First draft'` for a template,
   *  `"<Counterparty>'s markup"` / `'Our revision'` for a file on an existing document, and
   *  `"<Counterparty>'s draft"` / `'Uploaded'` for a file on a new one. */
  name?: string
  /** DO NOT SEND from the app. */
  caseId?: never
}

/* ──────────────────── Legal Document | Change ────────────────────
 * 6add049ef14ba609d4f9200e · requires `documentId`
 *
 * Rename or delete one document. THE DELETE IS PERMANENT (LB-329), like `legal-request.delete`:
 * it removes the comment threads, then the row with every version, and refuses anyone without a
 * Legal role. `op: 'restore'` is refused, so it is not offered here.
 *
 * REFUSES WITH A SINGULAR `error`, not an `errors` list — the shape `Add Note` and
 * `Document Add` use, not the shape `Update Field` uses.
 */

export type LegalDocumentChangeInput = {
  documentId: string
  op: 'rename' | 'delete'
  /** `op: 'rename'` with no `version`: the document's new title. */
  title?: string
  /** `op: 'rename'` WITH `version`: that version's new name. Sending `version` switches the
   *  rename from the document's title to one version's name. */
  name?: string
  /** 1-based, and checked against the stored list — `'no version <n>'` when out of range. */
  version?: number
}

export type LegalDocumentChangeResult = {
  ok?: boolean
  error?: string
}

/* ──────────────────── Legal Document | Compare ────────────────────
 * 6add049d4c0e205463f2d4de · requires `fromDocumentId` and `toDocumentId`
 *
 * A read-only redline between any two versions, kept as a new document beside the others
 * (`saveAs: 'document'`, the default) or as the next version of the one document both sides
 * belong to (`saveAs: 'version'`), with its PDF.
 *
 * IT COMPARES EDITABLE-DOC TEXT ONLY. Its "Which texts" step refuses a version with no
 * editable doc behind it ("v<n> is a file with no text …") and reads both texts through
 * `Legal Document | Doc API` (`/api/doc/<id>` and `…/snapshot`). So on a tenant that does not
 * serve `/api/doc` every compare refuses — the reason the menu item is hidden (LB-194, LB-76).
 *
 * REFUSES WITH A SINGULAR `error` ("old: …", "new: …", "a comparison is saved as a new
 * version only within one document"), the shape `Document Change` uses.
 */

export type LegalDocumentCompareInput = {
  fromDocumentId: string
  toDocumentId: string
  /** 1-based, the stored `n`; checked against the stored list. Absent: the latest. */
  fromVersion?: number
  toVersion?: number
  name?: string
  /** read off the trigger's description: "document (default) | version" */
  saveAs?: 'document' | 'version'
  /** filled in by the platform for the agent; the app never sends it */
  caseId?: never
}

export type LegalDocumentCompareResult = {
  ok?: boolean
  error?: string
  /** the document the redline was written to: a new one, or the one it became a version of */
  documentId?: string
  /** that document's title */
  title?: string
  /** the version the redline is, on that document */
  versionN?: number
  summary?: string
}

/* ──────────────────── Legal Document | Doc API ────────────────────
 * 6adf4d01dc9159704c386e3d · `path` is required
 *
 * The one way the app reaches the platform's editable-docs service (`/api/doc`): it calls
 * the service as the person running it, and hands back the service's own answer in `body`.
 * The service answers a refused edit with HTTP 200 too (`results[].refused`), so `ok` only
 * says the call reached it — see `liveDoc.ts` for how an answer is read.
 */
export type LegalDocumentDocApiInput = {
  /** [described] "GET | POST | PUT" */
  method: 'GET' | 'POST' | 'PUT'
  /** /api/doc, /api/doc/<id>/outline, .../ops, .../versions, .../snapshot?entityVersion=N */
  path: string
  body?: Record<string, unknown>
}

export type LegalDocumentDocApiResult = {
  ok?: boolean
  error?: string
  status?: number
  body?: Record<string, unknown>
}

/* ──────────────────── Legal Document | Save Version ────────────────────
 * 6adf4d0a923f9d23880fb640 · `documentId` is required
 *
 * Freezes the document's editable doc as its next version (`POST /api/doc/<id>/versions`),
 * adds that version to the `legal_document` row and writes an Activity line. It refuses a
 * document it cannot version (no editable doc, out for signature, a comparison).
 */
export type LegalDocumentSaveVersionInput = {
  documentId: string
  /** Absent: the automation names it */
  name?: string
  /** filled in by the platform for the agent; the app never sends it */
  caseId?: never
}

export type LegalDocumentSaveVersionResult = {
  ok?: boolean
  error?: string
  documentId?: string
  artifactId?: string
  versionN?: number
}

/* ──────────────────── Legal Document | Approval ────────────────────
 * 6addd575fabd1f57db8843f2 · `documentId` and `op` are required
 *
 * The approval of one version, kept on it as `ap`. This app uses two ops (LB-76): `replace`
 * stops the approval waiting on an older version ("… replaced it", by `by`), and `ask` asks the
 * same people again on the new one, with `plan` as `{ levels: [{ rule, who: [names] }], days }`.
 * [body] op: ask | approve | changes | remind | reassign | cancel | withdraw | replace
 */
export type LegalDocumentApprovalInput = {
  documentId: string
  /**
   * `withdraw` stops a waiting ask and tells the approvers; `ask` asks on a version with none waiting.
   * LB-561 (legal-document.edit-in-place.r.restart-approval-after-a-closed-tab, builder D's Approval
   * v1): a page save into a version whose approval waits adds the saver to that version's
   * `askRestart` (Record Edit calls `clear`); `asked` drops the caller's mark once the page asked
   * them and they picked Restart approval or Keep it. It names the caller from the platform and
   * sends nothing.
   */
  op: 'ask' | 'replace' | 'withdraw' | 'asked'
  /** 1-based: the version the op is about */
  version: number
  plan?: { levels: { rule: 'any' | 'all'; who: string[] }[]; days?: number; rules?: string[] }
  /** `replace`: what replaced it, said in the Activity line */
  by?: string
}

export type LegalDocumentApprovalResult = {
  ok?: boolean
  error?: string
}

/* ──────────────────── Legal Document | Record Edit ────────────────────
 * 6aea050cad938653b0dc1951 · `documentId` is required
 *
 * Called after every autosave that wrote words (LB-76): sets the document's `lastEdited`
 * ({userId, name, at, n}) and adds at most one Activity line ("edited <title> in place") per
 * person per document per 10 minutes. Refuses a deleted document ("This document was deleted.").
 */
export type LegalDocumentRecordEditInput = {
  documentId: string
  /** the live doc's revision after the save */
  revision?: number
  /**
   * LB-561: the version the save wrote into, by its stored place in the document's list (1-based,
   * as `Legal Document | Approval` names a version). The edited line names and points at it, one
   * line per person per version per 10 minutes, and its approval is cleared. Absent: the newest.
   */
  version?: number
}

export type LegalDocumentRecordEditResult = {
  ok?: boolean
  error?: string
  /** an Activity line was written by this call */
  activity?: boolean
}

/* ──────────────────── Legal Intake | Change Comment ────────────────────
 * 6add009cf14ba609d4f88640 · no parameter is required, but `op` decides everything
 *
 * A comment thread on a document version: start one, reply, resolve, reopen, set a status,
 * edit or delete your own words. The thread it writes is a `legal_comment` row.
 *
 * TWO LIMITS OF THIS AUTOMATION DECIDE WHAT THE SCREENS CAN OFFER, both read off its body:
 *
 *   1. AN EXISTING THREAD IS ASSIGNED ONLY BY REPLYING. `assignTo` is read on `op: 'add'`
 *      and on `op: 'reply'` and NOWHERE ELSE — `resolve`, `reopen`, `status`, `edit` and the
 *      reply ops never touch `assignee`. So handing a live thread to someone needs words.
 *   2. AN ASSIGNMENT CANNOT BE CLEARED. Both branches are guarded by
 *      `if (str(assignTo.userId))`, so an empty `assignTo` is a no-op rather than an unassign,
 *      and no op removes the field. A pane must not draw an "Unassign" control: it would do
 *      nothing and report success.
 *
 * `op` IS NOT VALIDATED BEFORE THE READ. A blank `op` on a call that carries a `commentId`
 * silently becomes `'reply'` (`String op = str(p.op) ?: 'reply'`), so every caller sends one.
 *
 * REFUSES WITH A SINGULAR `error`, like `Document | Change` — not `Update Field`'s `errors`
 * list. Reading the wrong one prints `undefined` as the reason.
 */

/** [body] The ops the automation's `switch` knows. Anything else is refused by name. */
export type LegalCommentOp =
  | 'add'
  | 'reply'
  | 'resolve'
  | 'reopen'
  | 'status'
  | 'edit'
  | 'delete'
  | 'editReply'
  | 'deleteReply'
  /** Hand an existing thread to someone with no reply (Change Comment v15); no `assignTo`, or
   *  an empty `userId`, leaves it with nobody — what Unassign and an Undo of a first hand-over send. */
  | 'assign'

/** [body] What `status` holds, and what `op: 'status'` accepts — an off-list value is refused. */
export type LegalCommentStatus = 'open' | 'replied' | 'resolved'

/** A person as `assignTo` and `mentions` take one. `{userId, name}`, per the contract. */
export type LegalCommentPerson = {
  userId?: string
  name?: string
}

export type LegalChangeCommentInput = {
  op: LegalCommentOp
  /** The thread. Required by every op EXCEPT `add`; `'no such comment'` when it misses. */
  commentId?: string
  /** `op: 'add'`: which document. `'no such document'` when it misses. */
  documentId?: string
  /** `op: 'add'`: which version. An INTEGER — the automation falls back to the document's
   *  `currentVersion` when it is absent, so a comment on an older version MUST send it. */
  version?: number
  /** `op: 'add'`: the words the thread is about, truncated to 400 characters by the
   *  automation. Left out for a comment on the version as a whole. */
  quote?: string
  /** `op: 'add'`: the clause the words sit in, when something knows it. */
  clause?: string
  /**
   * NOT SENT BY THIS APP, and the omission is deliberate rather than an oversight.
   *
   * The document pane manufactures its paragraphs by splitting a version's markdown in the
   * browser and keys them by array index, so any id we could put here would be a DERIVED
   * POSITION, not a stored one: re-split the same text differently and it points at other
   * words. A comment anchors on `documentId` + `version` + `quote` instead, and the quote is
   * found in the rendered text at paint time. Writing an index into `blockId` would be a
   * stored guarantee the data cannot keep.
   */
  blockId?: never
  /** The comment, the reply, or the new text of an edit. Refused when empty on
   *  `add` / `reply` / `edit` / `editReply`. */
  text?: string
  /** `op: 'add'` and `op: 'edit'`: who is named. On an edit, Change Comment adds each one the
   *  comment has not got and removes nobody (LB-434). Naming someone does not hand them the
   *  thread: since LB-282 only `assignTo` does. */
  mentions?: LegalCommentPerson[]
  /** Read on `add` and `reply` only, and only when `userId` is non-empty — see the note
   *  above. `userId` is a PLATFORM user id, as `legal_comment.assignee` stores one. */
  assignTo?: LegalCommentPerson
  /** `op: 'editReply'` / `'deleteReply'`: which reply. `'no such reply'` when it misses. */
  replyId?: string
  /** `op: 'status'` only. */
  status?: LegalCommentStatus
  /** DO NOT SEND from the app. A non-empty `caseId` rewrites the author to
   *  `{name: 'Clavia', agent: true, onBehalfOf: <caller>}`, which would mis-attribute a
   *  person's comment to the AI. */
  caseId?: never
}

/**
 * What the automation answers. Read off its four `return` statements, not guessed:
 *
 *   op add,   ok   → `{ok: true,  error: '', comment: <the row it wrote>, commentId: <its id>}`
 *   op add,   no   → `{ok: false, error: '<why>'}`                       — no `comment`, no id
 *   other op, ok   → `{ok: true,  error: ''}`                            — NEITHER key
 *   other op, no   → `{ok: false, error: '<why>'}`
 *
 * So `commentId` and `comment` are present on a successful `add` and on nothing else, and a
 * caller that needs the id of a thread it just resolved has to re-read it.
 */
export type LegalChangeCommentResult = {
  ok?: boolean
  error?: string
  /** `op: 'add'` only: the new `legal_comment` row id. */
  commentId?: string
  /** `op: 'add'` only: the row as it was written, BEFORE storage — so it carries no `id`. */
  comment?: Record<string, unknown>
}

/* ═══════════════════════════ our own automations ═══════════════════════════
 * The LB set the app still calls. Snake_case, as these automations name their inputs. */

/* ── playbooks ── */

export type PublishPlaybookInput = {
  playbook_key: string
  change_note?: string
  by_member_key?: string
  /** the owner's first publish: the link name, claimed before any version is written; a taken
   *  name refuses the whole publish (LB-1299) */
  link_name?: string
}

export type DuplicatePlaybookInput = {
  source_playbook_key: string
  name?: string
  new_playbook_key?: string
  owner_member_key?: string
  /** integer, 1 or greater. Omitted copies the live clauses; a number copies that
   *  published version's snapshot. Never `String(n)`. */
  from_version?: number
}

export type ArchivePlaybookInput = {
  playbook_key: string
  /** [contract enum] — the only genuine schema enum in this entire file.
   *  A refused `delete` is downgraded to an archive and still answers `success: true`,
   *  with `downgraded_to: 'archive'`. */
  action: 'archive' | 'delete' | 'unarchive'
}

export type RestorePlaybookVersionInput = {
  playbook_key: string
  /** integer, 1 or greater. Never `String(n)`. */
  number: number
  by_member_key?: string
}

/** [body] The ten changes `LB | playbook.edit` makes; any other is refused. */
export type EditPlaybookOp =
  | 'rename'
  | 'set_description'
  | 'add_clause'
  | 'edit_clause'
  | 'remove_clauses'
  | 'rename_section'
  | 'reorder'
  | 'set_audience'
  | 'set_link_name'
  | 'set_source_eb'

/**
 * `LB | playbook.edit`. EVERY input is a string: `fields`, `clause_keys` and `order` are
 * JSON written into a string, never an object or a list. Only the inputs of the op are
 * sent. The owner only; anonymous, not found, not owner and archived are refused first,
 * and nothing is written on any refusal.
 */
export type EditPlaybookInput = {
  playbook_key: string
  op: EditPlaybookOp
  /** rename. Trimmed; blank is refused. */
  name?: string
  /** set_description. */
  description?: string
  /** add_clause (a new key, `<playbook_key>-…`), edit_clause (a key on this playbook). */
  clause_key?: string
  /** add_clause. Blank is refused. */
  section?: string
  /** add_clause: `"^"` first in its section, `""` last in it (or last of all for a new
   *  section), else the key of the clause it goes after. */
  after_key?: string
  /** add_clause, edit_clause: a JSON object of clause words (title, covers, starting_position,
   *  …, fallback_1 … fallback_4 and their _drafting). A fifth fallback is refused. */
  fields?: string
  /** remove_clauses: a JSON list of clause keys. Every key is checked before any delete. */
  clause_keys?: string
  /** rename_section. `to` blank, or another section's name, is refused. */
  from?: string
  to?: string
  /** reorder: a JSON list of `{clause_key, section}`, every clause of the playbook once. */
  order?: string
  /** set_audience: `"restricted"` or `"workspace"`. Owner only; archived refused (LB-765). */
  audience?: 'restricted' | 'workspace'
  /** set_audience: a JSON list of platform user id strings, sent when `audience` is
   *  `"restricted"` (LB-765). */
  shared_with?: string
  /** set_link_name: the playbook's public link name, written to the row's `unique_name`
   *  field. Owner only; blank, or a name another live playbook uses, is refused, and so is
   *  an archived playbook (LB-765). */
  link_name?: string
  /** set_source_eb: the link to the agent's own playbook record. The owner or a chat
   *  Admin/Contributor (LB-765). */
  source_eb_playbook_id?: string
}

/** `LB | playbook.create`. Legal role or Admin only. A blank key gets one made by the
 *  server; a key must match `playbook-[a-z0-9]{1,40}`, and one in use is refused. */
export type CreatePlaybookInput = {
  playbook_key?: string
}

/** `LB | playbook.save_chat_id`. The owner only; the first stored id stays. */
export type SavePlaybookChatIdInput = {
  playbook_key: string
  chat_id: string
}

export type ImportPlaybooksFromEbInput = {
  /** Enterprise Brain `e_artifact_detail` record ids. At least one. Deduplicated, then
   *  capped at 25 per call — ids past the 25th come back as skipped, not as an error. */
  artifact_ids: string[]
  /** Accepts a `member_key` or a member email. */
  owner_member_key?: string
  /** Defaults to `eb-`. */
  key_prefix?: string
}

/* ── contract review ── */

export type MatchContractInput = {
  contract_key: string
  /** Omit to auto-match. */
  playbook_key?: string
}

export type OpenContractFromRequestInput = {
  request_key: string
}

export type StartReviewInput = {
  contract_key: string
  by_member_key?: string
  /** Contract declares `default: false`. A boolean, not a string. */
  replace?: boolean
}

/** [body] Where a clause sits against the playbook. Compared after a trim only — NOT
 *  lowercased, so `'Accepted'` fails where every other enum in this file would forgive it. */
export type ReviewClauseStatus =
  | 'walkaway'
  | 'fallback'
  | 'preferred'
  | 'missing'
  | 'not_in_playbook'
  | 'unscored'

/** [body] What was decided about it. Case-sensitive, as above. */
export type ReviewClauseDecision =
  | 'open'
  | 'tracked'
  | 'clean'
  | 'comment'
  | 'accepted'
  | 'dismissed'

export type DecideClauseInput = {
  /** 1 to 200 items, each 160 characters or fewer. Deduplicated. */
  clause_keys: string[]
  /** REQUIRED here, and here only — every other `*_member_key` in this file is optional.
   *  Easy to make uniformly optional by mistake. Despite the name, every `*_member_key`
   *  input now carries the caller's platform user id (dec 2026-11-02: no member records). */
  by_member_key: string
  /** At least one of `status` or `decision` must be given, or the automation answers
   *  `'Give a status or a decision to set.'` The compiler cannot express that, so it stays
   *  a runtime refusal. */
  status?: ReviewClauseStatus
  decision?: ReviewClauseDecision
  decision_note?: string
}

export type CompleteReviewInput = {
  contract_key: string
  by_member_key?: string
}

/* ── the copilot's own chat ── */

/**
 * `create_case_automation` — the PLATFORM automation that opens a copilot conversation
 * and posts its first message. Not one of ours, and the odd one out in this file.
 *
 * It is here because `./copilotCase.ts` calls it the same way every wrapper above calls a
 * Legal automation, and the same reason applies: a value in the wrong type is a 500 that
 * typechecks and builds green.
 *
 * TWO NEW PROVENANCE TAGS, because none of the four in this file's header fits a platform
 * automation whose Groovy we do not read:
 *
 *   [contract]  declared in the automation's own input schema, read back with
 *               `describe_callable_workflow` on 67bdf597ba32d908560a680f. Stronger than
 *               `[described]` (it is the schema, not prose) but weaker than
 *               `[contract enum]` (the schema declares the TYPE, not a closed set).
 *   [sdk]       the closed set is declared by @unifyapps/app-builder-sdk, which is the
 *               client the platform ships for this automation. Enforcement is the
 *               automation's, unverified — treat as advisory.
 *
 * WHAT THE SCHEMA SAYS AND THE WIRE DOES NOT. `formData` and `messageContentType` are both
 * `required: true` in the contract. The SDK's own copilot sends `messageContentType` and
 * NEVER sends `formData` — verified against the working `/assistant`, which creates cases
 * fine without it. So `formData` is deliberately absent below: typing it would invite
 * someone to start sending it.
 */
export type CreateCopilotCaseInput = {
  /** [sdk] Echoed back to the automation from the copilot config's own `type`; the
   *  automations BRANCH on it, so a call without it is answered for the wrong kind of
   *  copilot. `CopilotConfigType` in the SDK names the set; the contract declares only
   *  `string`, so this stays a string — it is read off the tenant's config record, never
   *  written by us. */
  copilotType?: string
  /** [contract] Which agent answers. `clavia_agent`, unprefixed — see the note on
   *  `AGENT_ID` in clavia/assistant/AssistantScreen.tsx. */
  aiAgentId?: string
  /** [contract] Omit to CREATE a case. Passing one posts into that existing conversation
   *  instead, which is what the copilot's composer does for every message after the
   *  first. */
  caseId?: string
  /** [contract] The first message, as the person typed it. */
  message?: string
  /** [contract] `required: true` in the schema. `'MARKDOWN'` for an AI agent — what the
   *  SDK sends, and what makes the reply render as markdown rather than raw text. */
  messageContentType?: string
  /** [contract] An IANA zone name (`Asia/Calcutta`), not an offset. */
  timezoneId?: string
  /**
   * [contract] type `object`, with NO declared properties — the schema says nothing about
   * what goes in it.
   *
   * [agent] `legalRequestId` is the one key that matters here, and its provenance is
   * neither schema nor Groovy: `Legal Intake | Before Turn`, a step on the Clavia Intake
   * agent, reads it off the case's `additional.runtimeContext` to learn WHICH request is
   * being asked about. So an unknown key is not rejected — it is stored on the case and
   * ignored, which is a silent miss rather than an error.
   *
   * It is the legal_request ROW id (`e_…`), never the `RQ-` number.
   */
  runtimeContext?: { legalRequestId?: string }
}

/* ─────────────────── Legal Document | Word Add-in (LB-535, LB-433) ───────────────────
 * 6af2f21a5fccb60184f194bb · `op` is required · data source WORD_ADDIN_SYNC
 *
 * What the Clavia Word add-in calls while its pane is open in Word. `find` names the document a
 * Word file is; `apply` sends Word's current file onto the page (through Legal Document | Sync
 * Now, source `addin`), with `comments` its comments too; `changes` answers the page's changes
 * Word does not have yet; `comments` answers the comment changes Word does not have yet. The
 * answers' lists (`edits`, `ops`) are read by `src/word/live/protocol.ts`, never trusted as typed.
 */
export type WordAddinComment = {
  /** Word's own comment id */
  id: string
  author: string
  text: string
  /** the words the comment is on, as Word gives them */
  quote: string
  resolved: boolean
  replies: { author: string; text: string }[]
}

/**
 * LB-561: `version` is the version `find` answered for this Word file, the stored number of the
 * version whose working file it is (its session is `editorFile.versions["<n>"]`). Sent on every
 * apply, changes and comments, so Word's file goes into its own version
 * (legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file). Left out when
 * `find` gave none: the automation then takes the session opened last, as before LB-561.
 */
export type WordAddinSyncInput =
  /** [described] Office.context.document.url */
  | { op: 'find'; url: string }
  /** fileB64: the open document as a .docx (getFileAsync Compressed), base64 */
  | { op: 'apply'; documentId: string; fileB64: string; comments?: boolean; version?: number }
  | { op: 'changes'; documentId: string; version?: number }
  /** word: Word's comments as the add-in read them, replies without the comment itself */
  | { op: 'comments'; documentId: string; word: WordAddinComment[]; version?: number }

export type WordAddinSyncResult = {
  ok?: boolean
  error?: string
  /** find */
  documentId?: string
  artifactId?: string
  title?: string
  /** find, changes: out for signature or signed; Word's changes are not taken back */
  readOnly?: boolean
  live?: boolean
  requestId?: string
  /** find: the version whose working file this Word file is (LB-561) */
  version?: number
  /** apply: another sync of this document is running; nothing was done, send again */
  busy?: boolean
  action?: string
  comments?: Record<string, unknown>
  /** changes */
  rev?: number
  needApply?: boolean
  hasEdits?: boolean
  inStep?: boolean
  reason?: string
  edits?: unknown[]
  skipped?: unknown[]
  /** comments */
  ops?: unknown[]
  waits?: unknown[]
  counts?: Record<string, unknown>
  hasOps?: boolean
  at?: number
}

/* ─────────────────────── Legal Document | Sync Now (LB-535) ───────────────────────
 * 6af2b44dbee3263b44ea6eed · `documentId` is required · data source SYNC_DOCUMENT_NOW
 *
 * One sync of a document at a time (a lease on the row). The request page calls it every 2 s
 * while a Word session is live, so Word's text is merged in without waiting for the timer.
 */
export type SyncDocumentNowInput = {
  documentId: string
  /** [described] page (default) | timer | open | addin */
  source?: 'page' | 'timer' | 'open' | 'addin'
  /** take Word's text in on this sync without waiting for the file to be idle */
  mergeEveryChange?: boolean
  /** source addin only */
  fileB64?: string
  /** source addin only */
  withComments?: boolean
  /**
   * LB-561: the stored number of the version whose Word session to sync (`editorFile.versions["<n>"]`);
   * left out, the session opened last
   */
  version?: number
}

export type SyncDocumentNowResult = {
  ok?: boolean
  error?: string
  action?: string
  code?: string
  /** another sync of this document is running, or one ran under 1.5 s ago: nothing was done */
  busy?: boolean
  comments?: Record<string, unknown>
}

/* ─────────────────── Legal Template | Read · Change · Manage · Doc · Comments · Word (LB-1544, LB-1552) ───────────────────
 * Read 6b0c847ea101da58106e0558 · Change 6b0c847ea101da58106e0862 · Manage 6b0c848091f33f70ab72bdf1
 * Doc 6b0c847da101da58106e01ba · Comments 6b0c848091f33f70ab72c337 · Word 6b0d33549e14ed1e16ff2c32
 * · data sources LEGAL_TEMPLATE_*
 *
 * Every closed set here is [guide]: the backend team's wiring guide names it, and nothing in
 * this repo read the input schema or the body back. The one exception is Word's `op`, which is
 * [contract enum]: its data source was made on QA by create_datasource and its input schema read
 * there (LB-1552). Each one answers `{ok, code, error, data}`
 * (Doc: `{ok, body, status, error}`) and goes through `./templateCall`, never `useCallable`.
 * Name a template by `templateId` or `key`; send only what an op takes.
 */

/** [guide] The Read ops. `shares`: the template's share list and the other templates on its chat (LB-1588). */
export type LegalTemplateReadOp = 'list' | 'get' | 'versions' | 'version' | 'activity' | 'words' | 'shares'

/** [guide] The list's status view. */
export type LegalTemplateView = 'all' | 'draft' | 'published' | 'archived'

/** [guide] What Read list sorts by. With no sort, newest updated first. */
export type LegalTemplateSortField =
  | 'name'
  | 'status'
  | 'type'
  | 'owner'
  | 'language'
  | 'jurisdiction'
  | 'version'
  | 'fields'
  | 'lastUpdated'
  | 'createdOn'

/** [guide] One level of grouping. */
export type LegalTemplateGroupBy = 'status' | 'type' | 'owner' | 'language' | 'jurisdiction'

/** [guide] The list's filters. Ticks in one filter are OR; filters AND. Times are epoch ms. */
export type LegalTemplateListFilters = {
  type?: string[]
  /** owner user ids */
  owner?: string[]
  language?: string[]
  jurisdiction?: string[]
  /** one range, both ends epoch ms */
  lastUpdated?: { from?: number; to?: number }
}

export type LegalTemplateReadInput = {
  op: LegalTemplateReadOp
  templateId?: string
  key?: string
  /** version op: the version's number */
  n?: number
  draft?: boolean
  view?: LegalTemplateView
  filters?: LegalTemplateListFilters
  search?: string
  sort?: { field: LegalTemplateSortField; order: 'asc' | 'desc' }
  groupBy?: LegalTemplateGroupBy
  offset?: number
  /** [guide] at most 500 */
  limit?: number
}

/** [guide] The Change ops the guide names (Clavia's tools send more). */
export type LegalTemplateChangeOp =
  | 'rename'
  | 'field-add'
  | 'field-rename'
  | 'field-delete'
  | 'field-delete-undo'
  | 'placeholder-delete'
  | 'placeholder-delete-undo'
  | 'set-style'
  | 'set-detail'
  | 'apply-placeholders'
  | 'save-chat-id'
  /** a field's example, after the field is made: trimmed, an empty one clears it (guide, 30 Nov; LB-1550) */
  | 'field-example'

export type LegalTemplateChangeInput = {
  op: LegalTemplateChangeOp
  templateId?: string
  key?: string
  name?: string
  detail?: string
  value?: string
  style?: string
  example?: string
  suggested?: boolean
  blockId?: string
  nth?: number
  /** sent back exactly as an earlier answer gave it */
  undo?: Record<string, unknown>
  chatId?: string
  /** apply-placeholders: the chat the card was posted in, so the file a template keeps is checked against its attachments */
  caseId?: string
  artifactId?: string
  rows?: unknown[]
  target?: Record<string, unknown>
  replace?: boolean
}

/** [guide] The Manage ops. */
export type LegalTemplateManageOp =
  | 'clone'
  | 'archive'
  | 'archive-undo'
  | 'restore'
  | 'delete'
  | 'delete-undo'
  | 'publish-box'
  | 'publish'
  | 'restore-version'
  | 'accept'
  | 'reject'
  | 'share'

export type LegalTemplateManageInput = {
  op: LegalTemplateManageOp
  templateId?: string
  key?: string
  n?: number
  name?: string
  /** archive-undo: `data.undo` of the archive, sent back unchanged */
  undo?: Record<string, unknown>
  /** accept / reject: the suggestion's author (`data-by`) */
  by?: string
  at?: string
  blockId?: string
  /** share: the person, and their role ('none' takes them off) */
  userId?: string
  role?: 'editor' | 'commenter' | 'none'
}

/** [guide] The same three as LEGAL_DOCUMENT_DOC_API. */
export type LegalTemplateDocInput = {
  method: 'GET' | 'POST'
  path: string
  body?: Record<string, unknown>
}

/** [guide] The Comments ops. */
export type LegalTemplateCommentsOp = 'list' | 'add' | 'reply' | 'resolve' | 'reopen' | 'delete' | 'delete-undo'

export type LegalTemplateCommentsInput = {
  op: LegalTemplateCommentsOp
  templateId?: string
  key?: string
  commentId?: string
  text?: string
  quote?: string
  blockId?: string
  undo?: boolean
  logName?: string
  /** [guide] add and reply: the screen's own id for this send; the same one sent again answers the saved thread or
   *  reply (`data.again`), never a copy (guide, 30 Nov) */
  clientId?: string
}

/** [contract enum] The Word ops: download only (Open in Word and the rest of Word mode are not built). */
export type LegalTemplateWordOp = 'download'

/** Legal Template | Word. Answers `{ok, code, error, data}`, data {fileName, file, layout, which, version, why}. */
export type LegalTemplateWordInput = {
  op: LegalTemplateWordOp
  templateId?: string
  key?: string
}
