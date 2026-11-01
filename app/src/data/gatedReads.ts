// THE GATED READS (LB-109): every read of a request, its thread, its documents and its
// comments, through an automation that decides on the SERVER who may see what.
//
// Why: the generic FETCH binding (./bindings) takes the object name and the whole filter
// from the browser, so a hand-sent call reads any row whatever the screens do. A filter
// written in the browser is a convenience, never a boundary. The PM's rule
// (dec.2026-10-31.simple-request-accessibility):
//
//   * legal (the app's Legal role) reads every request, its whole thread and every document;
//   * the person who asked and the deal team read only the requests they are on — a
//     stakeholder sees only the requester-visible lines, and a comment only when mentioned;
//   * anyone else reads nothing, and "not yours" answers exactly like "not found".
//
// Each automation applies that test from the signed-in user (RUN.userId), never from
// anything the browser sends, and returns `{ success, message, rows | row, total, hasMore }`.
//
// A binding left `null` keeps that read on the generic FETCH, so this file can land before
// the automations do. Each one is the block `create_datasource` writes into ./callables.ts;
// point the entry here at it once it exists.
import type { CallableBinding } from './callable'
import {
  LEGAL_INTAKE_GET_REQUEST_GATED,
  LEGAL_INTAKE_LIST_ACTIVITY_GATED,
  LEGAL_INTAKE_LIST_COMMENTS_GATED,
  LEGAL_INTAKE_LIST_DOCUMENTS_GATED,
  LEGAL_INTAKE_LIST_REQUESTS_GATED,
} from './callables'

export const GATED_READS: {
  /** Legal Intake | List Requests (gated): `where`, `sort`, `search`, `offset`, `limit`, `count_only` */
  requests: CallableBinding | null
  /** Legal Intake | Get Request (gated): one of `request_key`, `id`, `draft_case_id` */
  request: CallableBinding | null
  /** Legal Intake | List Activity (gated): `request_id`, `offset`, `limit` */
  activity: CallableBinding | null
  /** Legal Intake | List Documents (gated): `request_id` */
  documents: CallableBinding | null
  /** Legal Intake | List Comments (gated): `request_id` */
  comments: CallableBinding | null
} = {
  requests: LEGAL_INTAKE_LIST_REQUESTS_GATED,
  request: LEGAL_INTAKE_GET_REQUEST_GATED,
  activity: LEGAL_INTAKE_LIST_ACTIVITY_GATED,
  documents: LEGAL_INTAKE_LIST_DOCUMENTS_GATED,
  comments: LEGAL_INTAKE_LIST_COMMENTS_GATED,
}
