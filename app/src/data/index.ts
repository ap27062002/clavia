// Data layer — ALL data access lives in this folder. Components import from '@/data'
// and never call a data hook directly.
//
// APP CODE MUST NOT USE THE PLATFORM ENTITY API. Not `/api/entity`, not
// `/api/aggregation`, and NONE of the entity hooks — useSearchEntities,
// useFindEntityById, useCreateEntity, useUpdateEntity, useDeleteEntity from
// '@unifyapps/app-builder-sdk/hooks/object'. Those exist for the AGENT at BUILD TIME
// (its create_object / create_record / query_records tools go the same way), authorized
// as the person running the build. A deployed app calling them is unauthorized, and its
// requests are invisible to the platform as things this app does.
//
// Reads:  useData(id, 'storage', { object, where, sort, limit }) from '@/lib/data'.
//         It executes the app's FETCH dataSource binding for you — whole stored input
//         set, filter shape, paging, envelope. Call it ONLY inside a wrapper here
//         (`export function useTickets() { return useData('tickets', 'storage', …) }`):
//         the Data panel shows each exported wrapper as a named function. A useData
//         call inside a component shows only as an anonymous `useData('obj_…')`, and a
//         read that goes around useData entirely is invisible there.
// Writes: the shipped useCreateRecord / useUpdateRecord / useDeleteRecord hooks from
//         '@/lib/data' (re-exported below). Wrap them one-per-object here, same as reads.
//         They own the response envelope (a create hands back the row's real id at
//         response.id) and the cache refresh — never call useExecuteWorkflowNodeMutation
//         yourself for a storage write.
//
// The bindings are OBJECT-AGNOSTIC — the object is passed per call — so the five cover
// every object this app has. `provision_data_sources` mints them and writes their ids
// into ./bindings.ts; never type an id in by hand.
//
// One wrapper per object is defined HERE (useTickets, useUsers, … plus the mutation
// helpers). See the `object-data` skill.
//
// SEED rows — demo data the app ships with — go in ./seed.ts, which is a worked example to
// REPLACE with this app's own model. Copy its TYPES, not its domain: content fields are
// `string` and render AS-IS (a seed row stands in for what a backend would return, and the
// app does not translate data — seeded or fetched alike); ids/slugs/urls/codes are `string`;
// money and measurements are `number`s formatted at the edge. The one `TKey` in a data file
// is a closed-set token's UI LABEL (`STATUS_LABELS`-style lookup) — the token is data, the
// label a screen shows for it is frontend copy. It is not re-exported here on purpose —
// replacing the file must not mean editing this one.

export * from './bindings'
// The input types of every automation this app calls, as the AUTOMATION declares them —
// its own parameter names, each value in its declared type. A wrapper hands one to
// `useCallable` as its second type argument (or builds it as a typed local), which is what
// makes a value in the wrong type a compile error instead of a 500 that built green.
// Read the file's header before regenerating it: most of its closed sets came from the
// automations' bodies, not from their schemas, and a naive rebuild widens them to `string`.
// `LegalFileRef` is NOT re-exported here: './intakeRecords' already owns that name for the
// records' own copy of the same shape, and two `export *` of one name reach neither.
export type {
  ArchivePlaybookInput,
  CompleteReviewInput,
  CreateCopilotCaseInput,
  CreatePlaybookInput,
  DecideClauseInput,
  DuplicatePlaybookInput,
  EditPlaybookInput,
  EditPlaybookOp,
  ImportPlaybooksFromEbInput,
  LegalAddNoteInput,
  LegalChangeCommentInput,
  LegalChangeCommentResult,
  LegalCommentOp,
  LegalCommentPerson,
  LegalCommentStatus,
  LegalCreateRequestInput,
  LegalDocumentAddInput,
  LegalHandling,
  LegalPaper,
  LegalRequestType,
  LegalSource,
  LegalStatus,
  LegalTemplateKey,
  LegalUpdateFieldInput,
  LegalUpdateFieldName,
  LegalWaitingOn,
  LegalWhose,
  MatchContractInput,
  OpenContractFromRequestInput,
  PublishPlaybookInput,
  RestorePlaybookVersionInput,
  ReviewClauseDecision,
  SavePlaybookChatIdInput,
  ReviewClauseStatus,
  StartReviewInput,
} from './automationTypes'
// The one place a callable automation is called from, and the one place its outcome is
// decided: every wrapper below goes through it, and it throws on `success: false` so the
// line after a component's `await` can be trusted — a refused publish or a downgraded
// delete comes back as a 200 otherwise. `failureMessage` / `failureResult` read a throw.
export * from './callable'
// Opening a copilot conversation ourselves (LB-81), so the Clavia Intake agent can be
// asked about ONE existing request. The odd wrapper out: it calls a PLATFORM automation
// (`create_case_automation`) with no dataSource behind it, because that is how the
// platform's own copilot calls it — see the file header for why `./callable` does not fit.
export * from './copilotCase'
// The playbook automations, one wrapper each.
export * from './playbookActions'
// The stored records, one wrapper per object.
export * from './playbooks'
// Who may see and change a playbook, and its public link name.
export * from './playbookAccess'
// The app's settings for sharing: on or off, the first audience, the workspace group.
export * from './sharingConfig'
// A person's side and level, read from their app roles against the settings' `legalAccess`.
export { NO_ACCESS, parseLegalAccess, type LegalAccess } from './access'
export * from './members'
// Platform users by id: the names behind a row's ownerUserId and lastModifiedBy.
export * from './users'
// The review and contract automations (start, decide, complete, match, open from a
// request), one wrapper each.
export * from './reviewActions'
// The intake automations — the agent team's Legal Intake | Create Request, Update Field and
// Add Note, and Legal Document | Add (LB-72) — plus our import from EB, one wrapper each.
// Each decides its own automation's outcome (`error`, `ok: false`) and throws, so the
// screen shows the automation's own message.
export * from './intakeActions'
// Intake's records — requests, their activity and documents (read from the legal_* objects
// through an adapter into the screens' row shapes), the intake settings, routing rules and
// connectors — one named read per wrapper, plus the code→label maps the screens show.
export * from './intakeRecords'
// A change made by hand on the request card beside a Submit with AI chat (LB-425).
export * from './draftCardEdit'
export * from './signedInUser'
// What we CALL the signed-in person, which has an answer when no member row matches them.
export * from './signedInName'
// Contracts and their review clauses (LB-40) — the contract, its documents, text and own
// activity, and the review clauses by (contract, n). Reads only; writes go through
// ./reviewActions.
export * from './contracts'
// Clavia in Slack and Gmail: the one named exception to the entity rule above (see its header)
export * from './channelDeploy'
export {
  useData,
  useRefresh,
  useRefreshCached,
  useForgetFailed,
  useCreateRecord,
  useUpdateRecord,
  useDeleteRecord,
} from '@/lib/data'
export type { StorageBinding, UseDataResult, WriteOptions } from '@/lib/data'
export * from './liveDoc'
export * from './liveSync'
