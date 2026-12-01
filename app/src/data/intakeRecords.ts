// Intake's records, read live. One wrapper per read, all of them here so the Data panel
// shows each as a named function (a `useData` call inside a component surfaces only as an
// anonymous entry, and a read that goes around `useData` is invisible there).
//
// LB-72: requests, their activity and their documents are read from the agent team's
// `legal_request` / `legal_activity` / `legal_document` objects, and the intake settings
// from `legal_intake_settings`. Routing rules, connectors, counterparties and deals stay on
// our OBJ_lb_* objects. The screens were written against our row shapes, so
// this file is an ADAPTER: it reads the legal rows and hands the screens `RequestRow`,
// `RequestActivityRow`, `RequestDocumentRow` and `DocumentVersionRow` as before. Every
// mapping between the two vocabularies is declared ONCE, below, in both directions.
//
// Four things about this data decide how the screens are written:
//
//   1. CODES ARE SHOWN THROUGH LABELS. Our UI keeps its codes (`nda`, `progress`, `first`);
//      the legal object stores its own (`NDA`, `drafting`, `ai_then_lawyer`). The maps
//      below translate both ways, and a value with no entry renders as itself.
//   2. PEOPLE ARE EMBEDDED, NOT LOOKED UP. A legal request holds `submitter: {userId, name,
//      email, team}`, `assignee` (a platform USER id) and `assigneeName`. They are platform
//      users and nothing else — no member record is matched (see "People" below).
//   3. COUNTERPARTY AND DEAL ARE EMBEDDED objects on the request, not lookups.
//   4. FILTERS AND SORTS USE THE WIRE PATH (`properties.status`) while the record that
//      comes back is FLAT (`row.status`).
//
// Timestamps are epoch milliseconds throughout. `toIso` is what the Clavia screens, which
// were written against ISO strings, read them through.

import { useMemo } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { appHeaders } from './appHeaders'

import type { LegalUpdateFieldName } from './automationTypes'
import { ENTITY, gte, lt } from './bindings'
import type { LeafFilter } from './bindings'
import { useSignedInUser, type SignedInUser } from './signedInUser'
import { lookupPages, usersOf, type PlatformUser } from './users'
import { isLegalSide, roleMappingKey, roleMappingsOf, rolesOf } from './access'
import { useCallableReadChunks, useCreateRecord, useData, useUpdateRecord } from '@/lib/data'
import type { StorageBinding, UseDataResult } from '@/lib/data'
import { GATED_READS } from './gatedReads'
import type { CallableBinding } from './callable'
import { findQuote } from '@/clavia/intake/quoteRange'
import { SHARING, type SharingConfig } from './sharingConfig'

// ─── The legal rows, as they come back flattened ─────────────────────────────

/** A person as the legal objects embed one. */
export interface LegalPerson {
  userId?: string
  name?: string
  email?: string
  team?: string
  /** Clavia acting on someone's behalf */
  agent?: boolean
  onBehalfOf?: LegalPerson
  /** someone outside the workspace: a counterparty who replied to an email */
  external?: boolean
}

export interface LegalFileRef {
  name?: string
  source?: string
  sourceType?: string
  fileType?: string
  mimeType?: string
  size?: number
  url?: string
  /** the platform's signed download link, which a file an automation wrote carries instead of `url` */
  link?: string
}

/**
 * `legal_request.view`: the whole request card, worked out by `Legal Intake | Show Request`
 * each time the agent saves the draft (update_draft) and again on Submit. The status line,
 * title, summary, the rows each request type shows, what legal still needs, and the button.
 * The card beside a Submit with AI chat draws it as given and words nothing of its own.
 * Only `schemaVersion: 1` is read; a later shape is left undrawn rather than guessed at.
 */
export interface IntakeCardView {
  schemaVersion: 1
  requestId: string
  state: 'draft' | 'submitted' | string
  status?: { kind?: string; text?: string }
  title?: string
  summary?: string
  sections?: Array<{
    id: string
    title?: string
    rows?: Array<{
      key: string
      label?: string
      value?: unknown
      text?: string
      empty?: boolean
      /** where a filled value came from: `register`, `web` or `crm`, with its words */
      source?: { kind?: string; label?: string }
    }>
  }>
  /** the one thing that holds the submit back (their document), with its words; null when nothing does */
  need?: { kind?: string; title?: string; text?: string } | null
  /** the details the agent still asks about, as labels; the agent's list, not drawn on the card */
  missing?: string[]
  ready?: boolean
  submit?: {
    label?: string
    enabled?: boolean
    /** the platform automation Submit calls (LEGAL_INTAKE_CREATE_REQUEST) with `params` */
    platformAutomation?: string
    params?: Record<string, unknown>
    /** after Submit: the request to open */
    open?: { requestId?: string; number?: string }
  }
  /** before the request has a type (`state: 'empty'`): the empty card's words */
  empty?: { title?: string; text?: string } | null
}

export interface LegalRequestRow {
  id: string
  createdTime?: number
  number?: string
  title?: string
  /** a LABEL: NDA | Contract review | … */
  type?: string
  pipe?: string
  /** an index into the pipe's stages */
  stage?: number
  status?: string
  urgent?: boolean
  due?: number
  received?: number
  source?: string
  where?: string
  thread?: Record<string, unknown>
  submitter?: LegalPerson
  /** a platform USER id */
  assignee?: string
  assigneeName?: string
  handling?: string
  /** that Clavia has the work and how far: `clavia` end to end, `clavia_first_pass` a first
   *  pass before a lawyer (legal-request.f.delegated-to). Giving it to a person clears `clavia`. */
  delegatedTo?: string
  ruleName?: string
  waitingOn?: string
  followers?: string[]
  dealTeam?: (LegalPerson & { title?: string; side?: string })[]
  detail?: string
  counterparty?: {
    name?: string
    legalName?: string
    kind?: string
    registeredIn?: string
    number?: string
    address?: string
  }
  counterpartyName?: string
  governingLaw?: string
  proposedIn?: string
  deal?: {
    name?: string
    value?: number
    currency?: string
    stage?: string
    /** epoch ms */
    expectedClose?: number
    /** a platform USER id */
    ownerUserId?: string
    crmId?: string
  }
  /** the counterparty's own person — `contact` on the object, singular */
  contact?: { name?: string; role?: string; email?: string; crmId?: string }
  playbookId?: string
  dealName?: string
  paper?: string
  templateIds?: string[]
  purpose?: string
  missing?: string[]
  /** the agent's own verdict on the draft: nothing left that blocks a submit */
  ready?: boolean
  /** the request card, worked out whole by `Legal Intake | Show Request` (see IntakeCardView) */
  view?: IntakeCardView
  /** the card artifact (e_artifact_detail, type INTAKE) Show Request keeps for this request */
  artifactId?: string
  submittedAt?: number
  lastActivityAt?: number
  removed?: boolean
  triaged?: boolean
  dueSource?: string
  /** the one line Clavia wrote about where the request stands */
  gist?: string
  /** epoch ms the gist was written */
  gistAt?: number
  contractId?: string
  /** every signature request sent on this ask (legal-request.f.envelopes) */
  envelopes?: LegalEnvelope[]
}

export interface LegalActivityRow {
  id: string
  requestId?: string
  who?: LegalPerson
  ev?: string
  what?: string
  internal?: boolean
  via?: string
  to?: string
  /**
   * What the line points at. An email line (`ev: "email"`, `via: "outlook"`) also carries the
   * email's row id, the Outlook message id, and — on a reply — its subject, whether it came
   * with files, and the documents the email attached.
   */
  ref?: {
    docId?: string
    v?: number
    emailId?: string
    messageId?: string
    subject?: string
    hasAttachments?: boolean
    docIds?: string[]
  }
  /**
   * A mail's subject and body; on a channel line, its delivery. A second ask Clavia joined to
   * this request (legal-request.join-channel-ask) names the hidden draft it came from in
   * `joinedFrom`; once it is lifted out (legal-request.lift-out-joined-ask), `liftedTo` names the
   * new request (`'pending'` while the lift runs) and `liftedNumber` its number.
   */
  msg?: { subject?: string; body?: string; channel?: string; joinedFrom?: string; liftedTo?: string; liftedNumber?: string }
  rule?: string
  attachments?: LegalFileRef[]
  /**
   * The people the line names, each an id and a name
   * (`dec.2026-10-31.a-mention-is-an-id-and-a-name`).
   *
   * `string` is in this type because it is what the store really returns today, not because a
   * mention is ever meant to be one: the object still declares a list of plain strings, so each
   * object written is stringified on the way in. `readMentions` takes both. Once the declaration
   * is fixed the string arm goes unused, and may then be dropped from this type.
   */
  mentions?: (LegalPerson | string)[]
  /**
   * The id of the line this one answers (LB-326, Add Note v6 `replyTo`): a reply from a person a
   * note named, written from their requester view. It keeps that line's visibility, so a reply to
   * an internal note is internal too.
   */
  replyTo?: string
  at?: number
}

export interface LegalDocumentVersion {
  n?: number
  name?: string
  whose?: string
  by?: LegalPerson
  file?: LegalFileRef
  note?: string
  /** the file's text, kept only when no editable doc could be made for it */
  text?: string
  redline?: unknown[]
  /** a PDF: never made into Word, and opened in Word read only */
  pdf?: boolean
  /** the signed copy, once the version is signed */
  signedCopy?: unknown
  /** DocuSign's certificate of completion, kept beside the signed PDF it came with
   *  (legal-request.r.the-certificate-stays-beside-the-signed-copy) */
  certificate?: LegalFileRef
  /** set when the version is approved; any version may be emailed (legal-email.create.r.any-version-may-be-attached) */
  approval?: { state?: string }
  /** the approval as `Legal Document | Approval` writes it: under `ap`, with who approves at each level */
  ap?: {
    state?: string
    days?: number
    rules?: unknown[]
    asked?: number
    by?: string
    levels?: { rule?: string; who?: ({ who?: string; state?: string } | string)[] }[]
  }
  /** the live doc's revision this version froze (Save Version, Document Add) */
  revision?: number
  /**
   * the people who typed into this version on the page while its approval waited and were not
   * asked yet whether to restart it (LB-561, legal-document.edit-in-place.r.restart-approval-after-
   * a-closed-tab): their platform user ids. `Legal Document | Approval` adds the saver on a page
   * save (`clear`), drops them on `asked`, and drops every mark once the approval stops waiting or
   * is asked again.
   */
  askRestart?: unknown[]
  /**
   * words typed in place into this version before the next was uploaded (LB-459), kept by
   * `Legal Document | Add` as a snapshot of the live doc: its own version number there, the
   * revision, who typed, and when. Read with `versionEdits`.
   */
  edits?: unknown
  /** the editable doc's own version number for this version: none means it has no text to compare */
  docVersion?: number
  /**
   * a comparison whose differences are tracked changes in its doc (Compare, LB-492 B1): Open in
   * Word and Download make its Word file from that doc, not from its stored redline file (LB-837)
   */
  docMarks?: boolean
  /**
   * LB-561: the handle of this version's own editable doc, kept on every version added once every
   * version is editable (legal-document.f.artifact-id; the key is the developers'). A version stored
   * before has none, except the last one, which keeps the row's old live doc here once a newer one comes.
   */
  artifactId?: string
  /**
   * PM ruling 5 of 2026-11-09 (legal-document.r.the-signing-lock-covers-the-version-sent): this
   * version's own signing, once Legal Intake | Signing keeps it per version. Out or signed, it is
   * locked; declined or voided, it is not. Read with `versionLockedOf`.
   */
  signing?: { state?: string; envelopeId?: string } | string
  /** this version's own lock flag, beside its `signing` (the same reading as SharePoint's `lockedOf`) */
  locked?: boolean
  at?: number
}

export interface LegalDocumentRow {
  id: string
  createdTime?: number
  requestId?: string
  title?: string
  kind?: string
  /** whose it is: ours | theirs | clavia */
  source?: string
  shared?: boolean
  currentVersion?: number
  removed?: boolean
  /** out for signature or signed */
  locked?: boolean
  /** where it stands with the signers, as Legal Intake | Signing keeps it: absent when it has
   *  never gone out (legal-document.f.signing) */
  signing?: {
    state?: 'out' | 'signed' | 'declined' | 'voided' | string
    envelopeId?: string
    /** the version the envelope carried, by its place from 1: the document-level lock then locks only it (PM ruling 5) */
    v?: number | string
    /** the versions the envelope carried, when more than one (PM ruling 5) */
    versions?: (number | string)[]
  }
  /** the document's working copy in SharePoint, set by Legal Document | SharePoint */
  editorFile?: LegalEditorFile
  /** the editable doc the platform keeps for it (`/api/doc/<artifactId>`); empty when none was made */
  artifactId?: string
  versions?: LegalDocumentVersion[]
}

/** `legal_document.editorFile`: where Open in Word's one SharePoint file is, and who opened it. */
export interface LegalEditorFile {
  folder?: string
  fileName?: string
  webUrl?: string
  viewUrl?: string
  desktopUrl?: string
  /** the version the file holds */
  version?: number
  /** the file's SharePoint id; set once the file is up */
  uniqueId?: string
  openedBy?: { userId?: string; name?: string; at?: number }[]
  /** epoch ms */
  openedAt?: number
  syncedAt?: number
  /** when Word's text last came back */
  reclaimedAt?: number
  /** the file was deleted in SharePoint; the next open makes it again */
  gone?: boolean
  /** a hash of the file's text as last brought in (or as made at open); moves each time Word's text lands */
  textHash?: string
  /** the live doc's revision the file is in step with: set at open and by each Word write (LB-493) */
  liveRev?: number
  /** why Word's edits are not coming back (an upload newer than the file, or repeated failures); cleared when they do (LB-493) */
  syncError?: string
  /** the file does not have every word on the page yet: it catches up at the next open after everyone closes it (LB-514) */
  behind?: boolean
  /** why the last open did not make the file again from the page (Word's copy has tracked changes the page lacks, or SharePoint did not take it) (LB-514) */
  rebuildError?: string
  /** epoch ms: when an open last made the file again from the page; the file is then a fresh one (LB-514) */
  rebuiltAt?: number
  /**
   * paragraphs Word and the page both changed: the page's words stayed, Word's wait here
   * (`word` empty when Word took the paragraph out) until legal settles each (LB-507)
   */
  clashes?: { blockId?: string; word?: string; by?: string; at?: number }[]
  /**
   * LB-561: when SharePoint's sync met an expired or revoked sign-in (epoch ms): the session is
   * paused, keeping what changed on either side, until Check again catches it up (legal-document.reconnect-editor)
   */
  pausedAt?: number
  /** LB-535: when a Clavia pane in Word last called in for this file, and when the server last saw it (epoch ms) */
  addinAt?: number
  addinSeenAt?: number
  /**
   * LB-561: the Word session of each version that has its own working file, by version number
   * (`editorFile.versions["<n>"]`, the PM's 9 Nov ruling 6): the same fields as the document's one
   * session (openedAt, openedBy, addinAt, addinSeenAt, …); a session opened before LB-561 stays at
   * the top for the version `version` names
   * (legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file)
   */
  versions?: Record<string, LegalEditorFile>
}

/** One reply inside a thread's `replies[]`. The automation ids them `r<epoch-ms>`. */
export interface LegalCommentReply {
  id?: string
  author?: LegalPerson
  text?: string
  /** epoch ms */
  at?: number
  edited?: boolean
  /** `Change Comment`'s `deleteReply` sets it and KEEPS the text (Sujal Aggarwal, 2026-11-02,
   *  LB-278): a deleted reply is hidden from every reader, as a `removed` thread is. */
  deleted?: boolean
  /** epoch ms, set with `deleted` */
  deletedAt?: number
  /** who deleted it, shaped like `author` */
  deletedBy?: LegalPerson
}

/**
 * The replies a reader may show: every one except those `deleteReply` marked `deleted`. Their
 * words stay stored (legal-comment.r.a-deleted-thread-is-kept-and-hidden, applied to a reply by
 * Sujal Aggarwal's decision of 2026-11-02, LB-278) — they are just never drawn or counted.
 */
export function shownReplies<T extends Pick<LegalCommentReply, 'deleted'>>(
  replies: readonly (T | null | undefined)[] | null | undefined,
): T[] {
  return (replies ?? []).filter((rep): rep is T => !!rep && rep.deleted !== true)
}

/**
 * A comment thread on one version of one document (LB-162).
 *
 * `version` is THE VERSION IT WAS MADE ON and the row never moves off it: `Change Comment`
 * writes it once on `op: 'add'` and no op rewrites it. A reader on another version is shown
 * the thread with a line naming its version rather than being given a migrated anchor the
 * data cannot support.
 *
 * `blockId` is declared because the object has it, and is LEFT UNSET by this app — see
 * `LegalChangeCommentInput.blockId` for why an index into client-split paragraphs must not
 * be stored as one.
 */
export interface LegalCommentRow {
  id: string
  createdTime?: number
  requestId?: string
  documentId?: string
  version?: number
  /** the words it is about; absent for a comment on the version as a whole */
  quote?: string
  blockId?: string
  clause?: string
  author?: LegalPerson
  text?: string
  /** `said`: on a mention read from Word, the words Word shows for it ("@Riya" for Riya Sen) */
  mentions?: (LegalPerson & { said?: string })[]
  /** a platform USER id */
  assignee?: string
  assigneeName?: string
  /** open | replied | resolved */
  status?: string
  replies?: LegalCommentReply[]
  /** epoch ms */
  at?: number
  editedAt?: number
  removed?: boolean
  /**
   * Set on a thread read from a Word file (Legal Document | Word Comments). Only what the app reads
   * is declared: `mentionsOutside`, the people its Word tags name who were off the deal team at the
   * last read, which the gated read gives legal only.
   */
  word?: { mentionsOutside?: LegalPerson[] }
}

export interface LegalSigningSettings {
  /** clavia | docusign | adobe */
  provider?: string
  /** sequential | parallel */
  order?: string
  levels?: { side?: string; rule?: string; who?: unknown[] }[]
}

/** One signer inside a stored envelope (`legal_request.envelopes[].signers[]`). */
export interface LegalEnvelopeSigner {
  who?: string
  title?: string
  email?: string
  /** them | us */
  side?: string
  level?: number
  /** sent | signed | declined | skipped */
  state?: string
  /** epoch ms: when they signed or declined */
  at?: number
  /** epoch ms: when they first opened it in DocuSign (the sync's `deliveredDateTime`) */
  openedAt?: number
  /** epoch ms: the last reminder */
  reminded?: number
  /** DocuSign could not deliver their email (`autoresponded`) */
  bounced?: boolean
}

/** One signature request as Legal Intake | Signing keeps it (legal-request.f.envelopes). */
export interface LegalEnvelope {
  id?: string
  /** draft | out | signed | declined | voided | expired | discarded */
  state?: string
  sent?: number
  /** epoch ms: when it stopped being out */
  ended?: number
  /** the decline's or the void's reason */
  reason?: string
  by?: { userId?: string; name?: string; email?: string }
  provider?: string
  docs?: { documentId?: string; v?: number }[]
  /** LB-616: a draft's documents while it waits in DocuSign; `docs` takes them once it is sent */
  handoff?: { docs?: { documentId?: string; v?: number }[]; at?: number }
  signers?: LegalEnvelopeSigner[]
  /** the DocuSign side, kept by Legal Intake | DocuSign: its envelope, its status, and when the
   *  signed PDF and the certificate were kept (`keptAt`), when the sync found it changed inside
   *  DocuSign (`editedAt`), and when its own void of that edit was refused by DocuSign (`voidTriedAt`) */
  docusign?: { envelopeId?: string; status?: string; sentAt?: number; lastSyncAt?: number; keptAt?: number; editedAt?: number; voidTriedAt?: number }
}

export interface LegalIntakeSettingsRow {
  id: string
  key?: string
  ack?: boolean
  ackText?: string
  split?: boolean
  ignore?: boolean
  ask?: boolean
  updates?: { picked?: boolean; waiting?: boolean; done?: boolean }
  whoMayAsk?: string
  cutoff?: string
  timezone?: string
  workingDays?: string[]
  holidays?: string[]
  currency?: string
  defaultDueIn?: number
  detailsByType?: { type?: string; fields?: string[] }[]
  channels?: Record<string, unknown>
  company?: unknown
  /** where every template is edited, `word` or `clavia`; empty until a Legal Admin picks one
   *  (legal-intake-settings.f.template-edit-mode). Read strictly by `storedEditMode`
   *  (clavia/templates/settings/editModeView.ts). */
  templateEditMode?: unknown
  /** the workspace's signing defaults (legal-request.f.envelopes names the provider): the
   *  service, the order, and one level per side, `who` naming people or `@contact` */
  signing?: LegalSigningSettings
  /** the Outlook mailbox Email with Outlook hands drafts to — for now one test mailbox */
  outlook?: { name?: string; mailbox?: string; connectionId?: string; mode?: string }
  /** LB-768: the app's playbook-sharing switch, read by the screens and by the agent's own
   *  tools (`Clavia | Read playbooks`, `Ask Clavia | Get playbook by name`) alike, so one
   *  switch turns sharing off for both. Same keys as `SharingConfig` (`sharingConfig.ts`); a
   *  key this row does not hold counts as on, same as that file's own defaults. */
  playbookSharing?: SharingConfig
  /** this tenant's side and level role ids (legal-intake-settings.f.legal-access,
   *  dec.2026-11-19.side-and-level-roles-given-by-six-teams). Read strictly by
   *  `parseLegalAccess` (./access) through `useSignedInUser`; never a fallback id. */
  legalAccess?: unknown
  /** LB-1048: release switches set by hand on each tenant's row (legal-intake-settings.f.features).
   *  Read strictly by `deploymentsSwitchOn` (./featureSwitches); an object or JSON text. */
  features?: unknown
}

// ─── Rows, as the screens read them ──────────────────────────────────────────

export interface RequestRow {
  id: string
  /** the human key, `RQ-<n>` — legal_request.number */
  request_key: string
  title?: string
  /** our CODE (`nda`), mapped from the legal LABEL */
  type?: string
  pipeline?: string
  /** the stage's NAME on the request's path ("Negotiation") */
  stage?: string
  stage_index?: number
  /** our UI status — see `fromLegalStatus` */
  status?: string
  /** the legal status as stored (`negotiation`, `signature`, `cancelled`, …) */
  legal_status?: string
  address?: string
  team?: string
  submitter_name?: string
  submitter_email?: string
  submitter_user_id?: string
  assignee_name?: string
  /** the platform USER id the legal row holds */
  assignee_user_id?: string
  /** epoch ms */
  due?: number
  /** rule | type_default | manual | agent — ABSENT means unknown */
  due_source?: string
  /** epoch ms */
  created_at?: number
  /** epoch ms */
  updated_at?: number
  urgent?: boolean
  detail?: string
  source?: string
  source_where?: string
  paper?: string
  purpose?: string
  governing_law?: string
  waiting_on?: string
  /** our CODE: clavia | first | lawyer */
  handling?: string
  /** `legal_request.delegatedTo` as stored: clavia | clavia_first_pass, absent when nobody
   *  handed it to Clavia or a person took it on (legal-request.f.delegated-to) */
  delegated_to?: string
  rule_name?: string
  triaged?: boolean
  /** settings LABELS, verbatim — render as given, never re-case or map them */
  missing_details?: string[]
  /**
   * `legal_request.ready` as stored — the agent's flag that a DRAFT can be submitted.
   * ABSENT is not false: every request made before the agent wrote drafts carries none.
   * It is the agent's own verdict and is NOT derived from `missing_details`; the two can
   * disagree on a real row, and both are shown as stored rather than reconciled here.
   */
  ready?: boolean
  /** the request card as Show Request stored it: draw it as given, never rework it */
  view?: IntakeCardView
  /** names the realtime topic `intake_changed_<artifactId>` Show Request sends on each change */
  artifact_id?: string
  counterparty_info?: {
    name?: string
    legal_name?: string
    company_type?: string
    registered_in?: string
    registration_no?: string
    registered_office?: string
  }
  /**
   * The deal, as the store holds it. `stage`, `expected_close` and `owner` come straight off
   * `legal_request.deal` and were never adapted through before — the Details tab showed a
   * name and a value while the row carried five facts.
   */
  deal_info?: {
    name?: string
    value_text?: string
    stage?: string
    /** epoch ms */
    expected_close?: number
    /** a platform USER id — `deal.ownerUserId` */
    owner_user_id?: string
  }
  /** `proposedIn`: our_template | our_draft | their_paper | their_redline */
  proposed_in?: string
  /** `contact` — the counterparty's person, not ours */
  contact?: { name?: string; role?: string; email?: string }
  /** the signature requests sent on it, as stored — the Send dialog's counterparty signers
   *  start from the last one (spec 10.1) */
  envelopes?: LegalEnvelope[]
  /** the templates the request started from */
  template_ids?: string[]
  /** the playbook a review of this request runs against */
  playbook_id?: string
  /**
   * The stakeholders on this request, as `legal_request.dealTeam` stores them.
   *
   * `title` and `side` are kept APART (LB-92). They were collapsed into one `role` field,
   * which lost the distinction the store draws and the automation writes: `title` is what a
   * person does on this deal ("Account Executive"), `side` is which side they are on
   * (`business` | `legal`). One field could hold either, so a screen could not tell which it
   * had, and `Legal Intake | Change Deal Team` takes them as two separate parameters.
   *
   * `user_id` is kept because it is the HANDLE: `Change Deal Team` identifies a person by
   * platform user id, so dropping it meant a stakeholder could be listed and never removed.
   */
  deal_team?: { user_id?: string; email?: string; name: string; title?: string; side?: string }[]
  removed?: boolean
  /** `gist` — the "Where it stands" line Refresh Summary stored. The Overview's box comes
   *  whole from `Legal Intake | Request Summary` (`useRequestSummary`), not from the row. */
  gist?: string
  gist_at?: number
  thread_ref?: Record<string, unknown>
}

export interface RequestActivityRow {
  id: string
  activity_key: string
  /** the legal_request row id */
  request?: string
  /**
   * NOT SET for a legal row: who did it is `who_user_id` and `who_label`. Only a contract's
   * own seeded activity, drawn beside a request's, carries a platform user id here (a member
   * key until dec 2026-11-02).
   */
  who?: string
  /** who it was, as the legal row names them — "Clavia", a counterparty's name */
  who_label?: string
  who_user_id?: string
  who_email?: string
  what?: string
  /** our kind — see `ACTIVITY_KIND_OF` */
  kind?: string
  /** the legal `ev` as stored */
  ev?: string
  via?: string
  /** epoch ms */
  at?: number
  to_name?: string
  message_subject?: string
  message_body?: string
  rule_text?: string
  links?: string[]
  /** true when the requester can see it: the row is marked `internal: false` */
  portal?: boolean
  /** the people the line names, so the thread can draw a mention apart from the words (LB-96) */
  mentions?: { user_id?: string; name?: string }[]
  /** the id of the line this one answers (`replyTo`), so the reply is drawn under it (LB-318) */
  reply_to?: string
  /** the person Clavia wrote the line for (`who.onBehalfOf.userId`) */
  who_for_user_id?: string
  /** someone outside the workspace wrote it: an email reply from the counterparty */
  who_external?: boolean
  /** an email line's ids: what "Add as new version" under a reply is sent */
  email?: { email_id: string; message_id?: string; has_attachments: boolean; doc_ids: string[] }
  /** the document version the line is about (`ref.docId` and `ref.v`): the "on v2" chip */
  doc_ref?: { doc_id: string; v: number }
  /**
   * A second ask Clavia joined to this request (LB-944), and where it went if it was lifted
   * out (LB-945): `lifted_to` is the new request's id, `'pending'` while the lift runs.
   */
  joined?: { channel?: string; lifted_to?: string; lifted_number?: string }
}

export interface RequestDocumentRow {
  id: string
  document_key: string
  /** the legal_request row id */
  request?: string
  title?: string
  tag?: string
  /** whose it is: ours | theirs | clavia */
  side?: string
  source_template?: string
  /** epoch ms */
  created_at?: number
  current_version?: number
  doc_order?: number
  /** shared with the requester */
  shared?: boolean
  /** opens in Word read only: the server's own test (`lockedOf`), see `opensReadOnly` */
  locked?: boolean
  /** `signing.state` as stored: out | signed | declined | voided, absent when never sent */
  signing_state?: string
  /**
   * The document-level signing lock as stored (`locked`, or `signing.state` out or signed), and the
   * versions it names (`signing.v` / `signing.versions`, by place from 1): read per version by
   * `versionLockedOf` (PM ruling 5, legal-document.r.the-signing-lock-covers-the-version-sent).
   */
  signing_lock?: { on: boolean; versions: number[] }
  editorFile?: LegalEditorFile
  /** the editable doc behind it, what editing in place reads and writes (LB-76) */
  artifact_id?: string
  /** the versions as the legal row keeps them — read through `documentVersionsOf` */
  versions?: LegalDocumentVersion[]
}

export interface DocumentVersionRow {
  id: string
  version_key: string
  /** the legal_document row id */
  document?: string
  number?: number
  /** where it sits in the document's stored `versions` list, from 1: what the automations index by */
  position?: number
  name?: string
  /** who made it, as the legal row names them — "Clavia", the counterparty */
  by_label?: string
  side?: string
  /** epoch ms */
  created_at?: number
  note?: string
  file_name?: string
  file_url?: string
  /** DocuSign's certificate of completion, on the version that holds the signed PDF */
  certificate_url?: string
  /** the version's own text: set only when no editable doc holds it */
  content?: string
  is_redline?: boolean
  /** a saved comparison's paragraphs as stored (`{ t, v }`, marks in `v`): read with `redlineRows` */
  redline?: unknown[]
  /** `approval.state` is `approved`: the only versions Email with Outlook may attach */
  approved?: boolean
  /** an approval is waiting on this version, and who it asked, level by level (LB-76) */
  approval_pending?: {
    days?: number
    levels: { rule: 'any' | 'all'; who: string[] }[]
    /** who it is waiting on now: the people not yet answered at the first level not done */
    waiting?: string[]
    /** the rules the ask was made under, kept so asking again asks the same way */
    rules?: string[]
    /** when it was asked (epoch ms) */
    asked?: number
    /** who asked: the decision goes back to them */
    by?: string
  }
  /** the live doc's revision this version froze */
  revision?: number
  /** the user ids of who typed into it while its approval waited and is still to be asked to restart it (LB-561) */
  ask_restart?: string[]
  /** has an editable doc behind it (`docVersion`): a side Compare can read */
  has_text?: boolean
  /** a comparison whose Word file is made from its doc (`docMarks`), as Open in Word and Download make it (LB-837) */
  doc_marks?: boolean
  /** LB-561: the version's own editable doc (`versions[].artifactId`), absent for one stored before */
  artifact_id?: string
  /** words typed in place into this version before the next was uploaded (LB-459) */
  edits?: VersionEdits
  /** out for signature or signed: this version alone is read only (PM ruling 5, `versionLockedOf`) */
  locked?: boolean
}

/** A reply as a card draws it. */
export interface CommentReplyRow {
  /** the automation's own reply id — what `editReply` / `deleteReply` are sent */
  id: string
  /** who said it, as the legal row names them — "Clavia", or a person's stored name */
  who_label?: string
  who_user_id?: string
  /** whose words these are, as `Change Comment`'s `isMine` decides it: the author's user id, or —
   *  for something Clavia wrote for somebody — the person it wrote for (`author.onBehalfOf`) */
  owner_user_id?: string
  text: string
  /** epoch ms */
  at?: number
  edited?: boolean
}

/** A comment thread as the pane draws it. */
export interface CommentRow {
  id: string
  comment_key: string
  /** the legal_request row id */
  request?: string
  /** the legal_document row id */
  document?: string
  /** 1-based, and the version the thread BELONGS TO for good */
  version?: number
  /** the words it is about; absent for a comment on the version as a whole */
  quote?: string
  clause?: string
  /** who wrote it, as the legal row names them — "Clavia", or a person's stored name */
  who_label?: string
  /** the author's platform user id; absent for something Clavia wrote */
  who_user_id?: string
  /** whose words these are, as `Change Comment`'s `isMine` decides it: the author's user id, or —
   *  for something Clavia wrote for somebody — the person it wrote for (`author.onBehalfOf`) */
  owner_user_id?: string
  text: string
  /** `said`: the words Word shows for a mention read from Word, drawn as the name */
  mentions: { user_id?: string; name?: string; said?: string }[]
  /** the thread came from Word (`author.external`); no tag is drawn for it (LB-423) */
  external?: boolean
  /** who its Word tags named off the deal team at the last read of the file (legal only, `word.mentionsOutside`) */
  word_tags_outside?: { user_id?: string; name?: string }[]
  /** a platform USER id */
  assignee?: string
  assignee_name?: string
  status: CommentStatus
  replies: CommentReplyRow[]
  /** epoch ms */
  at?: number
  edited_at?: number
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
  /** a platform USER id (was a member key until dec 2026-11-02; "" when cleared) */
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

/**
 * The eight statuses `legal_request.status` stores, by their stored value, in the order the
 * status menu offers them. These ARE the stored values: the screens used to show four words over
 * them, collapsing drafting, negotiation and signature into an invented `progress` that the store
 * has never held, and this map is now the book's own list
 * (legal-request.s.draft, .new, .drafting, .negotiation, .waiting, .signature, .done, .cancelled).
 *
 * `done` reads **Signed** here, the word for the agreement ladders. On ONE request the finished
 * status is named by that request's own ladder: Answered on an advice ask, Sent on a notice,
 * Signed on everything else (`statusLabel`, LB-324) — so wherever a screen names the status of a
 * request it has in hand, it goes through `statusLabel`, never this map's `done` alone.
 *
 * `draft` is last because it is never offered: only the assistant's draft run writes it, and a
 * request that has gone to legal can never be put back to it
 * (legal-activity.legal-intake-update-field.r.the-status-map-holds-seven-of-the-eight-stored-values).
 */
export const REQUEST_STATUS_LABEL = {
  new: 'New',
  drafting: 'Drafting',
  negotiation: 'Negotiation',
  waiting: 'Waiting',
  signature: 'Out for signature',
  done: 'Signed',
  cancelled: 'Cancelled',
  draft: 'Draft',
} as const satisfies Record<string, string>

/**
 * A comment thread's status (LB-162). The SAME three words the legal object stores and
 * `Change Comment` accepts, so there is no vocabulary to bridge here — unlike a request's
 * status, which has one set on each side.
 */
export const COMMENT_STATUS_LABEL = {
  open: 'Open',
  replied: 'Replied',
  resolved: 'Resolved',
} as const satisfies Record<string, string>

export type CommentStatus = keyof typeof COMMENT_STATUS_LABEL
export const COMMENT_STATUSES = ['open', 'replied', 'resolved'] as const satisfies readonly CommentStatus[]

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
  form: 'Form',
  manual: 'Manual',
  chat: 'Chat',
} as const satisfies Record<string, string>

/**
 * The stored sources that say Manual on screen: a request made in the app, by hand, through
 * the form or in a chat with Clavia (asked 2026-11-02). The words stay as they are stored;
 * the label, the Source filter's one Manual choice and its read all go through this list.
 */
export const MANUAL_SOURCES = ['manual', 'form', 'chat'] as const
export const isManualSource = (code?: string | null) => !code || (MANUAL_SOURCES as readonly string[]).includes(code)
export const sourceLabel = (code?: string | null) => (isManualSource(code) ? SOURCE_LABEL.manual : labelOf(SOURCE_LABEL, code))

export const PAPER_LABEL = {
  ours: 'Our paper',
  theirs: 'Their paper',
} as const satisfies Record<string, string>

/** `legal_request.proposedIn` — whose paper the request starts from, in more detail than
 *  `paper` says. The object declares exactly these four. */
export const PROPOSED_IN_LABEL = {
  our_template: 'Our template',
  our_draft: 'Our draft',
  their_paper: 'Their paper',
  their_redline: 'Their redline',
} as const satisfies Record<string, string>

/** The deal stages, as the prototype's Details tab offers them (modules-work.js:1986). The
 *  store holds this as free text on `deal.stage`, so these are the offered set, not a
 *  constraint the object enforces — a CRM-set value outside the list still displays. */
export const DEAL_STAGE_LABEL = {
  Discovery: 'Discovery',
  Pilot: 'Pilot',
  Proposal: 'Proposal',
  Negotiation: 'Negotiation',
  Closing: 'Closing',
  Renewal: 'Renewal',
  'Closed won': 'Closed won',
  'Closed lost': 'Closed lost',
} as const satisfies Record<string, string>

export const WAITING_ON_LABEL = {
  requester: 'the requester',
  counterparty: 'the counterparty',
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

/**
 * The finished status's word on a request's own ladder (LB-324): "the word the thread records for
 * the finished status is the ladder's: answered on an advice ask, sent on a notice, and signed on
 * everything else" (legal-activity.legal-intake-update-field.r.done-with-unsigned-documents-is-refused).
 * Update Field names it the same way in its thread line and its refusals.
 */
export function doneLabel(pipeline: string | undefined): string {
  return pipeline === 'advice' ? 'Answered' : pipeline === 'notice' ? 'Sent' : REQUEST_STATUS_LABEL.done
}

/** A request's status in words, the finished one in its own ladder's word (LB-324). */
export function statusLabel(status: string | undefined | null, pipeline: string | undefined): string {
  return status === 'done' ? doneLabel(pipeline) : labelOf(REQUEST_STATUS_LABEL, status)
}

/**
 * Update Field's refusal of a move into the finished status while fewer of the request's documents
 * are signed than are needed, in plain words with the way forward (LB-324). The run's own words
 * ("unsigned documents; pass force=true to mark it signed anyway") speak to a programmer; a person
 * reads that the papers are not all signed yet and what to do. Any other refusal is kept as it is.
 */
export function statusRefusalInWords(
  message: string,
  r: { request_key: string; pipeline?: string },
): string {
  // a cancel the screen did not know had signature requests out: Update Field asks first
  // (legal-request.r.cancelling-asks-first-then-voids-every-live-envelope); the screen re-reads,
  // so picking Cancelled again shows the question
  if (/confirm to go ahead \(confirmed=true\)/i.test(message))
    return `${r.request_key} has a signature request out, so it was not cancelled. Pick Cancelled again to void it and cancel.`
  if (!/^unsigned documents\b/i.test(message.trim())) return message
  const word = doneLabel(r.pipeline).toLowerCase()
  return `${r.request_key} cannot be marked ${word} yet: fewer of its documents are signed than are needed. Get the rest signed, then mark it ${word}.`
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
//
// NO MEMBER RECORD (dec.2026-10-31.intake-people-are-platform-users). Who you are is the
// platform session, and everybody a screen names or offers is a platform user: the legal
// rows already embed people by platform user id with their name beside it, `Update Field`
// takes a user id for `assignee`, and `Change Deal Team` takes one for a
// stakeholder. So nothing here reads `OBJ_lb_member`, and nobody needs a row there to
// follow, be assigned, be filtered on or be offered — the way playbooks name their owner
// (dec.2026-10-31.playbook-owner-is-the-signed-in-user).

const PEOPLE_LIMIT = 200

const API_BASE = import.meta.env.VITE_ENTITY_API_BASE || ''
const FETCH_CREDENTIALS: RequestCredentials = API_BASE ? 'include' : 'same-origin'

/**
 * The users of this app, by name — every person a picker or a filter can offer. The
 * platform's USER lookup answers only for users of this app, which is exactly who can be
 * assigned, follow or join a deal team. Each user's teams come with them: they find the
 * person's ROLE_MAPPING rows (`useLegalSide`), never a gate of their own.
 */
function useAppUsers() {
  return useQuery({
    queryKey: ['intake-app-users'],
    queryFn: async () => {
      const response = await fetch(`${API_BASE}/api/lookup`, {
        method: 'POST',
        // the app's id goes with it: without it the platform answers for the whole tenant,
        // and `Change Deal Team` refuses anyone who is not a user of this app (LB-479)
        headers: { 'Content-Type': 'application/json', ...appHeaders() },
        credentials: FETCH_CREDENTIALS,
        body: JSON.stringify({ type: 'ByQuery', lookupType: 'USER', page: { limit: PEOPLE_LIMIT, offset: 0 } }),
      })
      if (!response.ok) throw new Error('Could not read the people of this app.')
      const answer = await response.json()
      return {
        users: usersOf(answer).sort((a, b) => a.name.localeCompare(b.name)),
        teamsOf: teamsOfUsers(answer),
      }
    },
    staleTime: 5 * 60_000,
  })
}

/** Each user's team ids, from the USER lookup's own answer. */
function teamsOfUsers(answer: unknown): Map<string, string[]> {
  const objects = (answer as { response?: { objects?: unknown } } | undefined)?.response?.objects
  const rows = Array.isArray(objects) ? objects : objects && typeof objects === 'object' ? Object.values(objects) : []
  const out = new Map<string, string[]>()
  for (const row of rows) {
    const u = row as { id?: unknown; userGroups?: unknown }
    if (u?.id == null) continue
    // the platform's placeholder ids ('', '0', '-1') name no team, as usersOf skips them for users
    const teams = Array.isArray(u.userGroups) ? u.userGroups.filter((t): t is string => typeof t === 'string' && !PLACEHOLDER_IDS.has(t.trim())) : []
    out.set(String(u.id), teams)
  }
  return out
}

const PLACEHOLDER_IDS = new Set(['', '0', '-1'])

/** The build's own app: only when the settings' `legalAccess` names none, as the server falls back too. */
const BUILD_APP_ID = import.meta.env.VITE_APPLICATION_ID || ''

interface RoleRows {
  rows: Map<string, string[]>
  /** some team rows this caller may not read: their roles are not counted, so someone may be missing */
  partial: boolean
}

/** One page of ROLE_MAPPING rows by key. A person's own row this caller may not read is a failed
 *  read, never a person with no roles. A team's row it may not read (a tenant-wide team, say)
 *  leaves that team's roles out and marks the answer partial, so one unrelated team cannot
 *  empty the picker. */
async function roleRowsPage(keys: string[]): Promise<RoleRows> {
  const response = await fetch(`${API_BASE}/api/lookup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...appHeaders() },
    credentials: FETCH_CREDENTIALS,
    body: JSON.stringify({ type: 'ByKeys', lookupType: 'ROLE_MAPPING', keys }),
  })
  if (!response.ok) throw new Error('Could not read who is on the legal side.')
  const answer = await response.json()
  const refusedRaw = (answer as { response?: { inaccessibleObjects?: unknown } } | undefined)?.response?.inaccessibleObjects
  const refused = (Array.isArray(refusedRaw) ? refusedRaw : []).map((x) =>
    typeof x === 'string' ? x : String((x as { key?: unknown; id?: unknown } | null)?.key ?? (x as { id?: unknown } | null)?.id ?? ''),
  )
  if (refused.some((k) => !k.startsWith('ug_'))) throw new Error('Could not read who is on the legal side.')
  return { rows: roleMappingsOf(answer), partial: refused.length > 0 }
}

/**
 * The users of this app on the Legal side (a Legal access role, any level), by id: the only
 * people a request may be given to (obj-lb-request.assign.r.only-the-legal-side-may-be-picked).
 * A person's roles are their own ROLE_MAPPING row's and their teams' rows' (`rolesOf`), read
 * against `legalAccess`. Read only while the assign picker is open, so nobody else's screen
 * asks for anyone's roles. Empty while it is read, on an error, or with no `legalAccess`.
 */
export function useLegalSide(): {
  legalSide: ReadonlySet<string>
  loading: boolean
  error: unknown
  /** some team rows could not be read, so someone on the Legal side may be missing */
  partial: boolean
} {
  const me = useSignedInUser()
  const { data, error } = useAppUsers()
  // the same app id Update Field reads roles under, so the picker and the server agree
  const appId = me.accessLoading ? '' : me.access?.applicationId || BUILD_APP_ID
  const keys = useMemo(() => {
    if (!data || !appId) return []
    const teams = new Set(data.users.flatMap((u) => data.teamsOf.get(u.id) ?? []))
    return [
      ...data.users.map((u) => roleMappingKey('u', u.id, appId)),
      ...[...teams].map((id) => roleMappingKey('ug', id, appId)),
    ].sort()
  }, [data, appId])
  const roles = useQuery({
    queryKey: ['intake-role-rows', keys],
    enabled: keys.length > 0,
    queryFn: async (): Promise<RoleRows> => {
      const pages = await Promise.all(lookupPages(keys).map(roleRowsPage))
      return { rows: new Map(pages.flatMap((p) => [...p.rows])), partial: pages.some((p) => p.partial) }
    },
    placeholderData: keepPreviousData,
    // a refused read is not a network blip: show it now, not after three backed-off retries
    retry: false,
    staleTime: 5 * 60_000,
  })
  return useMemo(() => {
    if (!me.accessLoading && !appId)
      return { legalSide: NOBODY, loading: false, error: new Error('This build names no app.'), partial: false }
    const users = data?.users ?? []
    const legalSide =
      data && roles.data
        ? new Set(users.filter((u) => isLegalSide(rolesOf(u.id, data.teamsOf.get(u.id) ?? [], roles.data!.rows, appId), me.access)).map((u) => u.id))
        : NOBODY
    return {
      legalSide,
      // the users, their roles and what the roles mean on this tenant: all three are needed. A
      // read with no answer and no error is still waiting, also when react-query has paused it
      // (a hidden tab's retry, offline): it never reads as nobody on the legal side
      loading: (!data && !error) || (keys.length > 0 && !roles.data && !roles.error) || me.accessLoading,
      error: error ?? roles.error ?? me.accessError,
      partial: !!roles.data?.partial,
    }
  }, [data, error, keys, appId, me.access, me.accessLoading, me.accessError, roles.data, roles.error])
}

const NOBODY: ReadonlySet<string> = new Set()

export interface People {
  /** the signed-in user, from the platform session */
  me: SignedInUser
  /** the users of this app, by name */
  users: PlatformUser[]
  byId: Map<string, PlatformUser>
  loading: boolean
  error: unknown
}

/** Who is signed in, and everybody else who uses the app. */
export function usePeople(): People {
  const me = useSignedInUser()
  const { data, isLoading, error } = useAppUsers()
  return useMemo(() => {
    const users = data?.users ?? []
    return {
      me,
      users,
      byId: new Map(users.map((u) => [u.id, u])),
      // the session and the people are two reads and a caller cares about both: reporting
      // ready while the session is still in flight would show an empty "mine" for a moment
      loading: isLoading || me.loading,
      error: error ?? me.error,
    }
  }, [data, isLoading, error, me])
}

/**
 * The name to show for a platform user id: the name the row stored beside it first (it is
 * what the person was called when it was written, and it reads without a lookup), then the
 * app's own user list. `null` when neither knows — never the raw id.
 */
export function personName(people: Pick<People, 'byId'>, userId: string | undefined | null, stored?: string | null) {
  const s = stored?.trim()
  if (s) return s
  const v = userId?.trim()
  return (v && people.byId.get(v)?.name) || null
}

/**
 * The signed-in person's platform user id: the same id `Update Field` stamps on everything
 * they do, and what `assignee` and `dealTeam[].userId` hold. So it is what the "mine" and
 * "following" views compare against.
 *
 * `undefined` only when the session names nobody.
 */
export function followerId(me: Pick<SignedInUser, 'userId'>): string | undefined {
  const id = me.userId?.trim()
  return id && !['0', '-1'].includes(id) ? id : undefined
}

/**
 * The Following view's filter: the requests where the signed-in user is on the deal team
 * and is not the one it is assigned to (LB-90).
 *
 * FOLLOWING IS BEING A STAKEHOLDER. The PM ruled there is no Follow control and no follower
 * list of its own: "Add a stakeholder is the Follow control, and the Following view is the
 * requests where you are on the deal team and are not the owner" (pm:answers.md:89,
 * `legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both`). So this reads
 * `legal_request.dealTeam`, which `Legal Intake | Change Deal Team` writes, and never
 * `followers`, which nothing on screen writes any more.
 *
 * `NOT_EQUAL` keeps an unassigned request, whose `assignee` is absent. An empty id matches
 * no row rather than every row: the view narrows to nothing instead of widening to everyone.
 */
export function followingWhere(myId: string): LeafFilter[] {
  return [
    { property: 'properties.dealTeam.userId', filter: { operator: 'IN', value: [myId] } },
    ...(myId ? [{ property: 'properties.assignee', filter: { operator: 'NOT_EQUAL' as const, value: myId } }] : []),
  ]
}

// ─── Our vocabulary ⇄ the legal objects', declared once, both ways ───────────

/**
 * The status needs no bridge: the screens speak the stored vocabulary now
 * (REQUEST_STATUS_LABEL is keyed by the stored value). These two stay as the one seam a read and
 * a write go through, so a stored value this build has never heard of is carried through rather
 * than silently turned into something else.
 */
export const fromLegalStatus = (status: string | undefined) => status || undefined
export const toLegalStatus = (status: string) => status

/**
 * Would moving `r` to `to` send it BACK (LB-88,
 * legal-activity.legal-intake-update-field.r.a-move-backwards-warns-first)? The screen warns first;
 * the automation still allows the move.
 *
 * Back means an earlier status or an earlier stage. New is the earliest status, so any move to New
 * from another status is back, whatever the stage. Otherwise the stage decides, because the stage
 * follows the status where the path has that step (r.status-and-stage-keep-in-step), so the rung is
 * read off the request's OWN ladder: Out for signature is rung 3 of the drafting ladder but rung 1
 * of the signing one. A status whose stage is not on this request's ladder moves no stage and is
 * never back, which is Waiting, Cancelled, and Drafting or Negotiation on an advice ask. The
 * finished status is the last rung, so it is never back either.
 */
const STATUS_STAGE: Record<string, string> = {
  new: 'Intake',
  drafting: 'Drafting',
  negotiation: 'Negotiation',
  signature: 'Signing',
}

export function movesBack(
  r: { legal_status?: string; stage_index?: number; pipeline?: string },
  to: string,
): boolean {
  const from = r.legal_status ?? ''
  if (to === 'new') return from !== '' && from !== 'new'
  const stage = STATUS_STAGE[to]
  if (!stage) return false
  const rung = stagePath(r.pipeline).indexOf(stage)
  return rung >= 0 && rung < (r.stage_index ?? 0)
}

/**
 * The statuses a request is still live in — what "Open" means on the list, filtered server-side.
 * A working status missing here would make a live request vanish from Open. `draft` is not open:
 * it has not reached legal yet, and the list never shows it.
 */
export const OPEN_STATUSES = ['new', 'drafting', 'negotiation', 'waiting', 'signature']

/**
 * The stored statuses one menu choice covers. One each now that the screens are keyed by the
 * stored value; it stays a list because the list's filter builds an `IN` from it.
 */
export const legalStatusesFor = (ui: string) => [ui]

/** The type: legal stores the LABEL, our UI and routing rules use the CODE. */
export const toLegalType = (code: string | undefined) =>
  code ? (REQUEST_TYPE_LABEL[code as keyof typeof REQUEST_TYPE_LABEL] ?? code) : undefined
export const fromLegalType = (label: string | undefined) => {
  if (!label) return undefined
  const found = Object.entries(REQUEST_TYPE_LABEL).find(
    ([, l]) => l.toLowerCase() === label.toLowerCase(),
  )
  return found?.[0] ?? label
}

/** Handling: legal ai · ai_then_lawyer · lawyer ⇄ ours clavia · first · lawyer. */
const LEGAL_TO_UI_HANDLING: Record<string, string> = {
  ai: 'clavia',
  ai_then_lawyer: 'first',
  lawyer: 'lawyer',
}
export const fromLegalHandling = (h: string | undefined) =>
  h ? (LEGAL_TO_UI_HANDLING[h] ?? h) : undefined
export const toLegalHandling = (h: string | undefined): 'ai' | 'ai_then_lawyer' | 'lawyer' =>
  h === 'clavia' ? 'ai' : h === 'first' ? 'ai_then_lawyer' : 'lawyer'

/** legal_activity.ev → the kind our Activity list draws. */
export const ACTIVITY_KIND_OF: Record<string, string> = {
  submit: 'event',
  clavia: 'clavia',
  assign: 'assign',
  version: 'version',
  status: 'status',
  email: 'email',
  team: 'event',
  event: 'event',
  reply: 'reply',
  note: 'note',
  field: 'event',
}

/** Each path's stages, as Legal Intake | Update Field names them. `stage` indexes these. */
const PIPE_STAGES: Record<string, string[]> = {
  draft: ['Intake', 'Drafting', 'Negotiation', 'Signing', 'Signed'],
  review: ['Intake', 'Review', 'Negotiation', 'Signing', 'Signed'],
  advice: ['Intake', 'Research', 'Answered'],
  notice: ['Intake', 'Drafting', 'Notice Sent'],
  sign: ['Intake', 'Signing', 'Signed'],
}
/** Every stage of a request's own path, in order, as the requester's tracker draws them. */
export const stagePath = (pipe: string | undefined): readonly string[] =>
  PIPE_STAGES[pipe ?? 'draft'] ?? PIPE_STAGES.draft!
const stageName = (pipe: string | undefined, index: number | undefined) =>
  typeof index === 'number' ? stagePath(pipe)[index] : undefined

const lc = (s: string | undefined) => (s ?? '').trim().toLowerCase()

/** A legal person who is Clavia (or Clavia acting for someone) reads as Clavia. */
const personLabel = (p: LegalPerson | undefined) =>
  p?.agent ? 'Clavia' : (p?.name ?? undefined)

/** Whether two people are the same: by user id, else by email. */
export function samePerson(
  a: { userId?: string; email?: string },
  b: { userId?: string; email?: string },
) {
  if (a.userId && b.userId) return a.userId === b.userId
  if (a.email && b.email) return lc(a.email) === lc(b.email)
  return false
}

/** What `maySeeRequesterView` needs to know about the person asking. */
export interface Asker {
  userId?: string
  email?: string
  /**
   * Whether they work requests for legal. There are no roles yet, so the caller says true for
   * every signed-in user of the app (dec.2026-10-31.intake-people-are-platform-users): the
   * request page itself, which shows strictly more than this view, is open to all of them.
   * When roles come this is where a lawyer is told apart from a requester.
   */
  legal?: boolean
}

/**
 * Whether this person may see a request's REQUESTER VIEW (LB-85).
 *
 * The view shows one request's replies and documents at `/intake/<RQ-…>/requester`,
 * outside the app shell. Until now it had no authority check at all — `actor.link-guesser`
 * exists in the book precisely because anyone holding the address could read it.
 *
 * Two ways in, and only two:
 *
 *   * someone who works requests for LEGAL (`asker.legal`), because legal needs to check
 *     what the requester is being shown — "Open requester view" on the request page is
 *     exactly that; and
 *   * the SUBMITTER themselves.
 *
 * Anyone else, and anyone the app cannot identify at all, is refused.
 *
 * WHY THIS DOES NOT USE `samePerson`, which sits just above and compares the same shape.
 * `samePerson` is id-exclusive: when both sides carry a `userId` it compares those and never
 * looks at the email. That is right where it is used — deciding whether a thread entry was
 * written by the requester — because two different ids there mean two different actors.
 *
 * It is wrong for an authority grant on this tenant, where one human legitimately has two
 * ids: a session can carry `87133` while the request stores `submitter.userId: 106758` for
 * the same person, because the second belongs to a different app. Id-exclusive matching
 * would refuse the actual requester their own request.
 *
 * So this matches on id OR email. That is a WIDENING, and it is safe because an email
 * identifies one human: it is unique among platform users. It cannot let a stranger in — only the same person arriving under their other id.
 */
export function maySeeRequesterView(
  asker: Asker,
  request: {
    submitter_user_id?: string
    submitter_email?: string
    deal_team?: { user_id?: string; email?: string }[]
  },
): boolean {
  if (asker.legal) return true

  const is = (userId?: string, email?: string) =>
    (!!asker.userId && !!userId && asker.userId === userId) ||
    (!!asker.email && !!email && lc(asker.email) === lc(email))

  if (is(request.submitter_user_id, request.submitter_email)) return true
  // A STAKEHOLDER IS NOT A STRANGER. The decided rule
  // `obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own`, on a PM
  // answer, says someone on the deal team may "read and post on the rows marked for the
  // requester's side as freely as the person who asked". Letting only the submitter in
  // refused people the product says may look — which is what the first version of this
  // function did.
  //
  // It grants no more than that: this gate guards ONE screen, and that screen shows only
  // `internal: false` rows, plus the request's documents, which everyone on a request sees
  // (legal-document.r.everyone-on-the-request-sees-every-document). So a stakeholder sees
  // the requester's side and nothing else, which is exactly what the rule asks for — it does
  // not make them an owner and does not widen what leaves legal.
  return (request.deal_team ?? []).some((p) => is(p?.user_id, p?.email))
}

/**
 * What one Details edit sends, and what the screen says when it lands (LB-125).
 *
 * PURE AND SEPARATE FROM THE CONTROL, because this is where an edit goes wrong and none of
 * the ways are visible on screen:
 *
 *   * the WRONG TYPE. `urgent` is a boolean and `due` an integer. `String(true)` typechecks,
 *     reaches the field as text, and fails inside the run — a 500 that builds green.
 *   * a LABEL WHERE A CODE BELONGS. The screen says `nda`; the object stores `NDA`.
 *   * the WRONG FIELD NAME. `waitingOn`, not the `waiting_on` the row reads back through the
 *     adapter.
 *
 * Returning the sentence beside the value keeps the two from drifting: a control cannot
 * report "Marked urgent" while sending something else.
 *
 * The field name is spelt out rather than imported as `LegalField` — that type lives in
 * ./intakeActions, which imports FROM this file, so reaching back for it would close a cycle.
 */
export type DetailEdit = {
  field: LegalUpdateFieldName
  value: unknown
  said: string
}

/* ── the counterparty and the deal (LB-135) ──────────────────────────────────
 *
 * These read as a backend gap and were not one. `Legal Intake | Update Field` has always
 * taken `counterpartyName`, `governingLaw`, `proposedIn`, `dealName`, `counterparty` and
 * `deal`; only the app's `LegalField` alias was short, so the hook refused to type them.
 *
 * `counterparty` and `deal` are a PARTIAL MERGE on the automation side —
 * `asMap(pr.counterparty) + asMap(value)` — so one key can be sent without reading the rest
 * of the object first. That matters: a read-modify-write here would race the CRM sync that
 * also writes these, and would drop whatever it had not read.
 *
 * THE KEYS BELOW ARE THE STORED ONES, not the adapted ones. The row a screen reads is
 * snake_case (`company_type`, `expected_close`, `owner_user_id`) because the adapter renames
 * them; the object itself holds camelCase (`kind`, `expectedClose`, `ownerUserId`). Sending
 * an adapted name would write a second, ignored key beside the real one and look like it
 * worked.
 */

export function proposedInEdit(code: string): DetailEdit {
  return { field: 'proposedIn', value: code, said: `Proposed in is ${labelOf(PROPOSED_IN_LABEL, code)}` }
}

export function governingLawEdit(text: string): DetailEdit {
  return { field: 'governingLaw', value: text, said: `Governing law is ${text}` }
}

/** Writes BOTH `counterpartyName` and `counterparty.name` — the automation keeps the two in
 *  step itself, which is why this is its own op rather than a `counterparty` merge. */
export function counterpartyNameEdit(text: string): DetailEdit {
  return { field: 'counterpartyName', value: text, said: `Counterparty is ${text}` }
}

/** One key of the stored `counterparty`, merged. `said` is passed in because only the caller
 *  knows which row was edited — the patch alone cannot name itself readably. */
export function counterpartyEdit(patch: Record<string, unknown>, said: string): DetailEdit {
  return { field: 'counterparty', value: patch, said }
}

export function dealNameEdit(text: string): DetailEdit {
  return { field: 'dealName', value: text, said: `Deal is ${text}` }
}

/** One key of the stored `deal`, merged. Same reason for `said` as `counterpartyEdit`. */
export function dealEdit(patch: Record<string, unknown>, said: string): DetailEdit {
  return { field: 'deal', value: patch, said }
}

/** `deal.expectedClose` is epoch ms and an INTEGER — never a formatted string. */
export function expectedCloseEdit(epochMs: number): DetailEdit {
  return {
    field: 'deal',
    value: { expectedClose: epochMs },
    said: `Expected close is ${new Date(epochMs).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`,
  }
}

/** `deal.ownerUserId` is a platform USER id, not a member row id. An empty string clears it,
 *  which is how "nobody" is stored rather than by deleting the key. */
export function dealOwnerEdit(userId: string, name: string): DetailEdit {
  return { field: 'deal', value: { ownerUserId: userId }, said: userId ? `Deal owner is ${name}` : 'Deal owner cleared' }
}

export function typeEdit(code: string): DetailEdit {
  // the LABEL the legal object stores, not our code
  return {
    field: 'type',
    value: toLegalType(code) ?? code,
    said: `Type is ${labelOf(REQUEST_TYPE_LABEL, code) || code}`,
  }
}

export function urgentEdit(urgent: boolean): DetailEdit {
  // a BOOLEAN, never String(b)
  return {
    field: 'urgent',
    value: urgent,
    said: urgent ? 'Marked urgent' : 'Back to normal priority',
  }
}

export function waitingOnEdit(code: string): DetailEdit {
  return {
    field: 'waitingOn',
    value: code,
    said: code
      ? `Waiting on ${labelOf(WAITING_ON_LABEL, code) || code}`
      : 'No longer waiting on anyone',
  }
}

export function paperEdit(code: string): DetailEdit {
  return {
    field: 'paper',
    value: code,
    said: `Starts from ${(labelOf(PAPER_LABEL, code) || code).toLowerCase()}`,
  }
}

export function dueEdit(epochMs: number): DetailEdit {
  // an INTEGER on the automation side
  return { field: 'due', value: epochMs, said: 'Due date set' }
}

// ─── The adapter ─────────────────────────────────────────────────────────────

const valueText = (deal: LegalRequestRow['deal']) => {
  if (!deal || typeof deal.value !== 'number') return undefined
  try {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: deal.currency || 'GBP',
      maximumFractionDigits: 0,
    }).format(deal.value)
  } catch {
    return `${deal.currency ?? ''} ${deal.value}`.trim()
  }
}

export function adaptRequest(row: LegalRequestRow): RequestRow {
  const sub = row.submitter
  const cp = row.counterparty
  const cpName = row.counterpartyName || cp?.name
  const dealName = row.dealName || row.deal?.name
  return {
    id: row.id,
    request_key: row.number ?? row.id,
    title: row.title,
    type: fromLegalType(row.type),
    pipeline: row.pipe,
    stage: stageName(row.pipe, row.stage),
    stage_index: row.stage,
    status: fromLegalStatus(row.status),
    legal_status: row.status,
    address: cp?.address,
    team: sub?.team,
    submitter_name: sub?.name,
    submitter_email: sub?.email,
    submitter_user_id: sub?.userId,
    assignee_name: row.assigneeName,
    assignee_user_id: row.assignee,
    due: row.due,
    due_source: row.dueSource,
    created_at: row.submittedAt ?? row.received ?? row.createdTime,
    updated_at: row.lastActivityAt,
    urgent: row.urgent,
    detail: row.detail,
    source: row.source,
    source_where: row.where,
    paper: row.paper,
    purpose: row.purpose,
    governing_law: row.governingLaw,
    waiting_on: row.waitingOn,
    handling: fromLegalHandling(row.handling),
    delegated_to: row.delegatedTo,
    rule_name: row.ruleName,
    triaged: row.triaged,
    missing_details: row.missing,
    gist: row.gist?.trim() || undefined,
    gist_at: row.gistAt,
    ready: row.ready,
    view: row.view?.schemaVersion === 1 ? row.view : undefined,
    artifact_id: row.artifactId,
    counterparty_info:
      cpName || cp
        ? {
            name: cpName,
            legal_name: cp?.legalName,
            company_type: cp?.kind,
            registered_in: cp?.registeredIn,
            registration_no: cp?.number,
            registered_office: cp?.address,
          }
        : undefined,
    deal_info:
      dealName || row.deal
        ? {
            name: dealName,
            value_text: valueText(row.deal),
            stage: row.deal?.stage,
            expected_close: row.deal?.expectedClose,
            owner_user_id: row.deal?.ownerUserId,
          }
        : undefined,
    proposed_in: row.proposedIn,
    contact: row.contact,
    envelopes: row.envelopes,
    template_ids: row.templateIds,
    playbook_id: row.playbookId,
    // Every field the store holds, kept as the store holds it — see `deal_team`'s note.
    // A row with neither a name nor a user id is nothing a screen can draw or act on, so it
    // is dropped; a row with only a user id is kept, since it can still be removed.
    deal_team: (row.dealTeam ?? []).flatMap((p) =>
      p?.name || p?.userId
        ? [{ user_id: p.userId, email: p.email, name: p.name ?? p.userId ?? '', title: p.title, side: p.side }]
        : [],
    ),
    removed: row.removed,
    thread_ref: row.thread,
  }
}

/**
 * The people an activity line names, read back whatever shape the store hands over (LB-96).
 *
 * TWO SHAPES, AND THE SECOND ONE IS NOT A GUESS. `dec.2026-10-31.a-mention-is-an-id-and-a-name`
 * settles that a mention is an id and a name, and `Legal Intake | Add Note` sends it as an object.
 * But `legal_activity` still DECLARES `mentions` as a list of plain strings, and the platform
 * honours that declaration by stringifying each object on the way in — a write of
 * `{userId: '116065', name: 'Zoe Park'}` is stored as the 38-character string
 * `{"userId":"116065","name":"Zoe Park"}`. Read on orbit UAT on 2026-10-31, row
 * `e_6ae5d3c87a5baa53a9a028d5`. The write is not refused and nothing warns; the value simply comes
 * back as text, and reading `.name` off it gives `undefined`.
 *
 * So every entry is taken either as the object it should be or as the JSON string the store makes
 * of it. The declaration cannot be changed in place — the platform refuses an `items` change on an
 * object that holds rows (error 5008) and the only route is to drop the field and re-add it, which
 * is a delete and nobody's to do unasked — so this reader is what makes the mention path work in
 * the meantime. It keeps working unchanged once the declaration is fixed, because the object arm
 * is the one that then runs. `legal-activity.conflict.mentions-is-a-list-of-people` is the gap.
 */
export function readMentions(mentions: LegalActivityRow['mentions']): { user_id?: string; name?: string }[] {
  return (mentions ?? []).flatMap((entry) => {
    const m = typeof entry === 'string' ? parsePerson(entry) : entry
    // An entry with neither half names nobody, which is how both automations that write the
    // field treat theirs.
    return m && (m.userId || m.name) ? [{ user_id: m.userId, name: m.name }] : []
  })
}

/** A stringified person back into one, or null when the text is not one. */
function parsePerson(text: string): LegalPerson | null {
  const trimmed = text.trim()
  if (!trimmed.startsWith('{')) return null
  try {
    const parsed: unknown = JSON.parse(trimmed)
    if (!parsed || typeof parsed !== 'object') return null
    const { userId, name } = parsed as Record<string, unknown>
    return {
      ...(typeof userId === 'string' && userId ? { userId } : {}),
      ...(typeof name === 'string' && name ? { name } : {}),
    }
  } catch {
    return null
  }
}

/**
 * The line the routing step writes at submit: "routed this request" or "could not route this
 * request" (`ev: 'assign'`, `Legal Intake | Route Request`). Part 1 ships with the routing rules
 * switched off (pm:answers.md q.intake-part-1-ships-with-the-rules-switched-off), so the line
 * only ever said no rule fits. It is kept on the record and left off the timeline (LB-440). A
 * person's own Assign writes different words and is still shown.
 */
const ROUTING_TRACE = new Set(['routed this request', 'could not route this request'])
export function isRoutingTrace(row: Pick<LegalActivityRow, 'ev' | 'what'>): boolean {
  return row.ev === 'assign' && ROUTING_TRACE.has((row.what ?? '').trim())
}

/** Whether the line names this person: a mention with their platform user id. */
export function namesUser(a: Pick<RequestActivityRow, 'mentions'>, userId: string | undefined): boolean {
  if (!userId) return false
  return (a.mentions ?? []).some((m) => !!m.user_id && String(m.user_id) === String(userId))
}

/**
 * Whether this person may answer a line under Messages with its own Reply: exactly the lines
 * `Legal Intake | Add Note` v7 takes a `replyTo` for (LB-523,
 * legal-activity.legal-intake-add-note.r.the-person-who-asked-may-answer-legals-message).
 *
 * Two kinds. A line that names them, as before (LB-318). And legal's message to the person who
 * asked: a `reply` marked for the requester (`internal: false`) that answers no line of its own,
 * when the reader is the request's submitter and did not write it. A stakeholder, the line's own
 * author (Clavia writing for them included) and anyone else get no Reply, because Add Note refuses
 * them ("You can reply only to a line that names you").
 */
export function mayAnswerLine(
  a: Pick<RequestActivityRow, 'mentions' | 'ev' | 'portal' | 'reply_to' | 'who_user_id' | 'who_for_user_id'>,
  viewerId: string | undefined,
  submitterUserId: string | undefined,
): boolean {
  if (!viewerId) return false
  if (namesUser(a, viewerId)) return true
  const wrote = a.who_user_id === viewerId || a.who_for_user_id === viewerId
  return a.ev === 'reply' && a.portal === true && !a.reply_to && submitterUserId === viewerId && !wrote
}

/**
 * Whether a line is a message for this person under Messages in the requester view (LB-318,
 * legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names, pm:answers.md "A note
 * that @mentions the requester or a non-legal stakeholder is shown to that person in the requester
 * view under Messages").
 *
 * Three kinds of line, and no other: a line marked for the requester (`internal: false`, a reply);
 * a note or reply that names them; and their own reply to a line that named them (`replyTo`), which
 * stays internal because the line it answers is. A note that names somebody else is never theirs,
 * "Anyone not mentioned never sees it". List Activity (gated) v5 already leaves the rest out for
 * anyone outside legal; this is the second line of defence, and what narrows legal's preview.
 */
export function reachesViewer(
  a: Pick<RequestActivityRow, 'portal' | 'ev' | 'mentions' | 'reply_to' | 'who_user_id' | 'who_for_user_id'>,
  viewerId: string | undefined,
): boolean {
  if (a.portal === true) return true
  if (!viewerId || (a.ev !== 'note' && a.ev !== 'reply')) return false
  if (namesUser(a, viewerId)) return true
  const wrote = a.who_user_id === viewerId || a.who_for_user_id === viewerId
  return wrote && !!a.reply_to
}

export function adaptActivity(row: LegalActivityRow): RequestActivityRow {
  const ev = row.ev ?? 'event'
  const said = ev === 'reply' || ev === 'note'
  return {
    id: row.id,
    activity_key: row.id,
    request: row.requestId,
    who_label: personLabel(row.who) ?? (ev === 'clavia' ? 'Clavia' : undefined),
    who_user_id: row.who?.userId,
    who_for_user_id: row.who?.onBehalfOf?.userId,
    who_email: row.who?.email,
    // what was done; for a reply or note, Add Note keeps the TEXT in `what`. A status move is
    // kept word for word: Update Field writes "moved this to <its own label>", and the badge now
    // says that same label, so there is nothing to rewrite (LB-124 rewrote Drafting, Negotiation
    // and Out for signature to "In progress"; with the statuses granular that would be a lie).
    what: said ? '' : (row.what ?? ''),
    kind: ACTIVITY_KIND_OF[ev] ?? 'event',
    ev,
    via: row.via,
    at: row.at,
    to_name: row.to,
    message_subject: row.msg?.subject,
    message_body: said ? row.what : row.msg?.body,
    rule_text: row.rule,
    links: (row.attachments ?? []).flatMap((a) => (a?.name ? [a.name] : [])),
    // A line of the requester portal's message thread: only a row marked `internal: false`
    // (a reply to them). Which rows a requester's Activity tab lists is decided on the
    // server by List Activity (gated): these plus the safe kinds with no flag.
    portal: row.internal === false,
    // The people the line names, in whichever shape the store hands them over (LB-96).
    mentions: readMentions(row.mentions),
    reply_to: row.replyTo || undefined,
    who_external: row.who?.external === true || undefined,
    doc_ref: row.ref?.docId && typeof row.ref.v === 'number' ? { doc_id: row.ref.docId, v: row.ref.v } : undefined,
    email: row.ref?.emailId
      ? {
          email_id: row.ref.emailId,
          message_id: row.ref.messageId,
          has_attachments: row.ref.hasAttachments === true,
          doc_ids: (row.ref.docIds ?? []).filter((id): id is string => typeof id === 'string' && !!id),
        }
      : undefined,
    joined: row.msg?.joinedFrom
      ? {
          channel: row.msg.channel || row.via || undefined,
          lifted_to: row.msg.liftedTo || undefined,
          lifted_number: row.msg.liftedNumber || undefined,
        }
      : undefined,
  }
}

export function adaptDocument(row: LegalDocumentRow): RequestDocumentRow {
  return {
    id: row.id,
    document_key: row.id,
    request: row.requestId,
    title: row.title,
    side: row.source,
    created_at: row.createdTime,
    current_version: row.currentVersion,
    shared: row.shared,
    locked: opensReadOnly(row),
    signing_state: row.signing?.state || undefined,
    signing_lock: documentSigningLock(row),
    editorFile: row.editorFile,
    artifact_id: row.artifactId || undefined,
    versions: row.versions,
  }
}

/**
 * Out for signature or signed, so Open in Word gives a view link: the document is locked, or its
 * current version is signed or a PDF — the same test as Legal Document | SharePoint's `lockedOf`
 * (legal-document.open-in-editor.r.a-locked-document-opens-read-only).
 */
export function opensReadOnly(row: Pick<LegalDocumentRow, 'locked' | 'versions'>): boolean {
  const current = row.versions?.at(-1)
  return row.locked === true || (current?.signedCopy != null && current.signedCopy !== '') || current?.pdf === true
}

const signingState = (sg: unknown): string =>
  String(sg && typeof sg === 'object' ? ((sg as { state?: unknown }).state ?? '') : (sg ?? '')).trim().toLowerCase()

const placeOf = (x: unknown): number | null => {
  const k = typeof x === 'number' ? x : typeof x === 'string' && /^\d+$/.test(x.trim()) ? Number(x.trim()) : NaN
  return Number.isInteger(k) && k >= 1 ? k : null
}

/**
 * The document-level signing lock (`locked`, or `signing.state` out or signed) and the versions it
 * names (`signing.v`, `signing.versions`, by place from 1). One that names none was written before
 * the lock was per version, and still locks every version (the fallback of PM ruling 5).
 */
export function documentSigningLock(row: Pick<LegalDocumentRow, 'locked' | 'signing'>): { on: boolean; versions: number[] } {
  const sg = row.signing
  const named = [...(Array.isArray(sg?.versions) ? sg.versions : []), ...(sg?.v != null ? [sg.v] : [])].flatMap((x) => {
    const k = placeOf(x)
    return k ? [k] : []
  })
  const on = row.locked === true || String(row.locked) === 'true' || ['out', 'signed'].includes(signingState(sg))
  return { on, versions: [...new Set(named)] }
}

/**
 * Whether the version at `position` (its place from 1) is locked: PM ruling 5 of 2026-11-09, the
 * signing lock covers only the version sent (legal-document.r.the-signing-lock-covers-the-version-sent).
 * Locked while its own envelope is out or once signed (`versions[n].signing`, `versions[n].locked`),
 * when it is a signed copy or a PDF, or under a document-level lock that names it; a document-level
 * lock naming no version still locks every version. Declined or voided is unlocked. The same
 * reading as Legal Document | SharePoint's `lockedOf`.
 */
export function versionLockedOf(lock: { on: boolean; versions: number[] } | undefined, v: LegalDocumentVersion | undefined, position: number): boolean {
  if (lock?.on && (lock.versions.length ? lock.versions.includes(position) : true)) return true
  if (!v) return false
  return v.locked === true || ['out', 'signed'].includes(signingState(v.signing)) || (v.signedCopy != null && v.signedCopy !== '') || v.pdf === true
}

/**
 * Whether `v` is the document's newest version, by identity or by its stored number. (Before
 * LB-561 this decided which version Open in Word's one shared file held; since the PM's 9 Nov
 * ruling 3 every version opens as its own file, so it only names the newest.)
 */
export const isLatestVersion = <V extends { n?: number }>(versions: readonly V[], v: V): boolean => {
  const last = versions[versions.length - 1]
  // by its stored number too, so a copy of the latest version (a re-read, a remap) still counts
  return !!last && (last === v || (last.n != null && last.n === v.n))
}

/** When the file was last opened in Word: every open, a second person's too, re-stamps `openedAt`. */
export const lastOpenedAt = (f: LegalEditorFile): number =>
  Math.max(f.openedAt ?? 0, ...(f.openedBy ?? []).map((p) => p.at ?? 0))

/**
 * An editor session that is live: the file is up (`uniqueId`), not gone, and it was opened after the
 * session was last closed (`openedAt` later than `reclaimedAt`, or never closed). The same one test
 * Signing, Editor Sync and SharePoint `sync` use (prd: legal-document/reclaim-as-version.md), so the
 * screen shows a session exactly while sending for signature is refused for it. No time window: the
 * timer closes an idle session by stamping `reclaimedAt`.
 */
export const liveEditorFile = (f: LegalEditorFile | undefined): f is LegalEditorFile => {
  if (!f || !f.uniqueId || String(f.gone).toLowerCase() === 'true') return false
  return !f.reclaimedAt || (f.openedAt ?? 0) > f.reclaimedAt
}

/** `editorFile.behind`, read as the stored flag may come back: `true` or the string "true" (LB-514). */
export const editorFileBehind = (f: LegalEditorFile | undefined): boolean => String(f?.behind).toLowerCase() === 'true'

// The automation keeps a version's text as the markdown its file was read into; the pane
// draws plain paragraphs, so the heading, emphasis and list marks are taken off here.
export function markdownAsPlainText(md: string): string {
  return md
    .split('\n')
    .map((line) =>
      line
        .replace(/^\s{0,3}#{1,6}\s+/, '')
        .replace(/^\s*[-*+]\s+/, '• ')
        .replace(/(\*\*|__)(.+?)\1/g, '$2')
        .replace(/(^|[^\w*])\*(?!\s)(.+?)(?<!\s)\*(?!\w)/g, '$1$2'),
    )
    .join('\n')
}

/** Every version of the given documents, from each document's own `versions` list. */
/** Words typed in place into a version before the next one was uploaded (LB-459). */
export interface VersionEdits {
  /** the live doc's own version number of the snapshot (`entityVersion` in the Doc API) */
  docVersion: number
  revision?: number
  byName?: string
  byUserId?: string
  /** epoch ms */
  at?: number
}

/**
 * A version's `edits`, as `Legal Document | Add` stores it, or undefined when it has none or it
 * cannot be read. The snapshot number has to be a whole number (it goes into an address); the
 * rest is kept only when it is the right shape.
 */
export function versionEdits(raw: unknown): VersionEdits | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined
  const e = raw as { docVersion?: unknown; revision?: unknown; by?: unknown; at?: unknown }
  const whole = (x: unknown) =>
    typeof x === 'number' && Number.isInteger(x) && x >= 0 ? x : typeof x === 'string' && /^\d{1,12}$/.test(x) ? Number(x) : undefined
  const docVersion = whole(e.docVersion)
  if (docVersion === undefined) return undefined
  const by = e.by && typeof e.by === 'object' ? (e.by as { name?: unknown; userId?: unknown }) : {}
  const byName = typeof by.name === 'string' && by.name.trim() ? by.name.trim().slice(0, 120) : undefined
  const byUserId = typeof by.userId === 'string' && /^\d{1,20}$/.test(by.userId) ? by.userId : undefined
  const revision = whole(e.revision)
  const at = whole(e.at)
  return {
    docVersion,
    ...(revision !== undefined ? { revision } : {}),
    ...(byName ? { byName } : {}),
    ...(byUserId ? { byUserId } : {}),
    ...(at ? { at } : {}),
  }
}

/** The approval waiting on a version, with who it asked at each level; undefined when none waits. */
export function pendingApproval(v: LegalDocumentVersion): DocumentVersionRow['approval_pending'] {
  if (v.ap?.state !== 'pending') return undefined
  const read = (v.ap.levels ?? []).map((l) => ({
    rule: (l.rule === 'any' ? 'any' : 'all') as 'any' | 'all',
    people: (l.who ?? [])
      .map((w) => (typeof w === 'string' ? { who: w, state: 'waiting' } : { who: w.who ?? '', state: w.state ?? 'waiting' }))
      .filter((w) => w.who),
  }))
  const levels = read.map((l) => ({ rule: l.rule, who: l.people.map((w) => w.who) })).filter((l) => l.who.length)
  if (!levels.length) return undefined
  // the level being asked now: the first not done, as `Legal Document | Approval` reads it
  const done = (l: (typeof read)[number]) => (l.rule === 'any' ? l.people.some((w) => w.state === 'approved') : l.people.every((w) => w.state === 'approved'))
  const now = read.find((l) => l.people.length && !done(l))
  const waiting = now?.people.filter((w) => w.state === 'waiting').map((w) => w.who)
  const rules = Array.isArray(v.ap.rules) ? v.ap.rules.filter((x) => x != null && x !== '').map(String) : []
  const asked = typeof v.ap.asked === 'number' ? v.ap.asked : undefined
  const by = typeof v.ap.by === 'string' && v.ap.by.trim() ? v.ap.by.trim() : undefined
  return {
    days: v.ap.days,
    levels,
    ...(waiting?.length ? { waiting } : {}),
    ...(rules.length ? { rules } : {}),
    ...(asked != null ? { asked } : {}),
    ...(by ? { by } : {}),
  }
}

/** The stored "ask at next open" marks on a version (LB-561): the user ids, each once. */
export function restartMarks(raw: unknown): DocumentVersionRow['ask_restart'] {
  if (!Array.isArray(raw)) return undefined
  const out = [...new Set(raw.flatMap((m) => (typeof m === 'string' && m ? [m] : typeof m === 'number' ? [String(m)] : [])))]
  return out.length ? out : undefined
}

export function documentVersionsOf(docs: RequestDocumentRow[]): DocumentVersionRow[] {
  return docs.flatMap((d) =>
    (d.versions ?? [])
      .map((v, i) => {
        const n = typeof v.n === 'number' ? v.n : i + 1
        return {
          id: `${d.id}:v${n}`,
          version_key: `${d.id}:v${n}`,
          document: d.id,
          number: n,
          position: i + 1,
          name: v.name,
          by_label: personLabel(v.by),
          side: v.whose,
          created_at: v.at,
          note: v.note,
          file_name: v.file?.name,
          file_url: v.file?.url ?? v.file?.link,
          certificate_url: v.certificate?.url ?? v.certificate?.link,
          content: typeof v.text === 'string' ? markdownAsPlainText(v.text) : undefined,
          is_redline: Array.isArray(v.redline) && v.redline.length > 0,
          redline: Array.isArray(v.redline) ? v.redline : undefined,
          approved: (v.ap ?? v.approval)?.state === 'approved',
          // LB-561: who is still to be asked to restart its approval
          ask_restart: restartMarks(v.askRestart),
          approval_pending: pendingApproval(v),
          revision: typeof v.revision === 'number' ? v.revision : undefined,
          has_text: typeof v.docVersion === 'number',
          doc_marks: v.docMarks === true || undefined,
          artifact_id: typeof v.artifactId === 'string' && v.artifactId ? v.artifactId : undefined,
          edits: versionEdits(v.edits),
          // PM ruling 5: only the version sent is locked
          locked: versionLockedOf(d.signing_lock ?? { on: d.locked === true, versions: [] }, v, i + 1),
        } satisfies DocumentVersionRow
      })
      .sort((a, b) => (a.number ?? 0) - (b.number ?? 0)),
  )
}

// ─── Comments on a document (LB-162) ─────────────────────────────────────────

/**
 * A stored `status` read as one of the three the app draws.
 *
 * An absent or unrecognised value reads as `open`, which matches the automation: it writes
 * `'open'` on every `op: 'add'` and refuses an off-list value on `op: 'status'`, so a row
 * holding anything else is a row nothing this app wrote — and "open" is the reading that
 * keeps it visible and actionable rather than hiding it among the resolved.
 */
export function commentStatus(status: string | undefined | null): CommentStatus {
  const key = (status ?? '').trim()
  return key === 'replied' || key === 'resolved' ? key : 'open'
}

export function adaptComment(row: LegalCommentRow): CommentRow {
  // People are platform users (dec.2026-10-31.intake-people-are-platform-users): an author is
  // their stored name and platform user id, and no member row is looked up.
  return {
    id: row.id,
    comment_key: row.id,
    request: row.requestId,
    document: row.documentId,
    version: typeof row.version === 'number' ? row.version : undefined,
    // An empty stored quote is NOT an anchor. The automation writes `str(p.quote)`, which is
    // `''` for a comment on the version as a whole, and `''` would be found at index 0 of
    // every document — so the whole-version thread would highlight the first character.
    quote: row.quote?.trim() ? row.quote : undefined,
    clause: row.clause?.trim() ? row.clause : undefined,
    who_label: personLabel(row.author),
    who_user_id: row.author?.userId,
    owner_user_id: row.author?.userId || row.author?.onBehalfOf?.userId,
    text: row.text ?? '',
    external: row.author?.external === true || undefined,
    mentions: (row.mentions ?? []).flatMap((m) =>
      m?.userId || m?.name ? [{ user_id: m.userId, name: m.name, ...(m.said?.trim() ? { said: m.said } : {}) }] : [],
    ),
    ...(row.word?.mentionsOutside?.length
      ? {
          word_tags_outside: row.word.mentionsOutside.flatMap((m) =>
            m?.userId ? [{ user_id: m.userId, name: m.name }] : [],
          ),
        }
      : {}),
    assignee: row.assignee?.trim() || undefined,
    assignee_name: row.assigneeName?.trim() || undefined,
    status: commentStatus(row.status),
    // `replies` is written whole by the automation on every reply op, so the stored order IS
    // the order they were said in and nothing here re-sorts it. A reply with no id is dropped:
    // `editReply` / `deleteReply` are addressed BY id, so a card could draw it and then be
    // unable to act on it — which is the dead-control shape this repo removes. A reply marked
    // `deleted` is dropped here, the one place every reader (the pane, its counts, the
    // playbook threads) gets replies from, so none of them draws or counts it (LB-278).
    replies: shownReplies(row.replies).flatMap((rep) =>
      rep.id
        ? [
            {
              id: rep.id,
              who_label: personLabel(rep.author),
              who_user_id: rep.author?.userId,
              owner_user_id: rep.author?.userId || rep.author?.onBehalfOf?.userId,
              text: rep.text ?? '',
              at: rep.at,
              edited: rep.edited === true,
            },
          ]
        : [],
    ),
    at: row.at ?? row.createdTime,
    edited_at: row.editedAt,
  }
}

/**
 * Where a thread's words sit in the rendered text, so the pane reads top to bottom like the
 * document — the prototype's `posIn`.
 *
 * A quote that is not in this text answers `Infinity` rather than `-1`, so it sorts to the
 * BOTTOM instead of to the top. That is not cosmetic: a quote goes missing whenever the
 * version was edited under the comment, and `-1` would push exactly those unanchorable
 * threads above every thread the reader can actually see in the page.
 */
export function quotePosition(text: string, quote: string | undefined): number {
  // found the way the page marks it (`findQuote`), so the order and the mark never disagree
  const at = findQuote(text, quote)
  return at ? at[0] : Number.POSITIVE_INFINITY
}

/**
 * This request's threads, split the way the pane shows them (LB-162).
 *
 *   * `here` — made on the version being read, in the order their words appear in it.
 *     A thread with no quote (a comment on the version as a whole, which is the only kind a
 *     PDF-only version can carry) has no position, so it sorts after the anchored ones,
 *     newest first among themselves.
 *   * `elsewhere` — every other version of the SAME document, newest version first. These
 *     are shown with a line naming their version and are never highlighted: a comment stays
 *     bound to the version it was made on.
 *
 * Threads on another DOCUMENT are left out entirely — the pane sits beside one document, and
 * the Comments tab (LB-160) is where the other documents' threads belong.
 *
 * `text` is the rendered text of the version on screen. An empty string is the honest value
 * for a version with nothing to render, and it makes every `quotePosition` `Infinity`, so
 * `here` falls back to newest-first rather than to an arbitrary order.
 */
export function splitCommentsByVersion(
  comments: readonly CommentRow[],
  documentId: string | undefined,
  version: number | undefined,
  text: string,
): { here: CommentRow[]; elsewhere: CommentRow[] } {
  if (!documentId) return { here: [], elsewhere: [] }
  const mine = comments.filter((c) => c.document === documentId)
  const newestFirst = (a: CommentRow, b: CommentRow) => (b.at ?? 0) - (a.at ?? 0)
  const here = mine
    .filter((c) => c.version === version)
    .sort((a, b) => {
      const d = quotePosition(text, a.quote) - quotePosition(text, b.quote)
      // `Infinity - Infinity` is NaN, which a comparator must never answer: a NaN compare
      // leaves the order up to the engine's sort. Two unanchored threads tie here instead.
      return Number.isNaN(d) || d === 0 ? newestFirst(a, b) : d
    })
  const elsewhere = mine
    .filter((c) => c.version !== version)
    .sort((a, b) => (b.version ?? 0) - (a.version ?? 0) || newestFirst(a, b))
  return { here, elsewhere }
}

/** How many threads stand in each status — what the pane's filter row shows. */
export function commentCounts(comments: readonly CommentRow[]): Record<CommentStatus, number> {
  const counts: Record<CommentStatus, number> = { open: 0, replied: 0, resolved: 0 }
  for (const c of comments) counts[c.status] += 1
  return counts
}

/**
 * The count a document row and the pane's button carry: threads still wanting an answer.
 *
 * `replied` COUNTS. A thread someone answered is not finished — only `resolved` is — so a
 * count of `open` alone would report zero on a document in the middle of a conversation.
 */
export const unresolvedComments = (comments: readonly CommentRow[]) =>
  comments.filter((c) => c.status !== 'resolved').length

/**
 * A read whose rows go through the adapter, with the states passed through. The adapted
 * rows are kept for as long as the rows read are the same.
 */
function useMapped<R, T>(result: UseDataResult<R[]>, fn: (rows: R[]) => T[], deps: unknown[]): UseDataResult<T[]> {
  const rows = result.data
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const data = useMemo(() => (rows ? fn(rows) : undefined), [rows, ...deps])
  return { ...result, data }
}

// ─── Requests ────────────────────────────────────────────────────────────────

export const REQUESTS_PAGE_SIZE = 25

/** Which slice of intake the list is looking at. Each one is a SERVER filter. */
export type RequestView = 'open' | 'unassigned' | 'mine' | 'following' | 'all'

/** The Due filter's windows, as the PM's list names them (pm:request-2026-10-28.md:35). */
export const DUE_WINDOWS = ['overdue', 'today', 'week', 'next', 'later'] as const
export type DueWindow = (typeof DUE_WINDOWS)[number]
export const DUE_WINDOW_LABEL: Record<DueWindow, string> = {
  overdue: 'Overdue',
  today: 'Today',
  week: 'This week',
  next: 'Next week',
  later: 'Later',
}

/**
 * A due window as [from, to) in epoch ms, `undefined` for an open end. Weeks end on
 * Sunday, as the reference's buckets do: "This week" is tomorrow to Sunday, "Next week"
 * the seven days after.
 */
export function dueWindowRange(w: DueWindow, now = new Date()): [number | undefined, number | undefined] {
  const t0 = new Date(now)
  t0.setHours(0, 0, 0, 0)
  const day = (n: number) => {
    const d = new Date(t0)
    d.setDate(d.getDate() + n)
    return d.getTime()
  }
  const toSunday = (7 - t0.getDay()) % 7
  switch (w) {
    case 'overdue':
      return [undefined, day(0)]
    case 'today':
      return [day(0), day(1)]
    case 'week':
      return [day(1), day(toSunday + 1)]
    case 'next':
      return [day(toSunday + 1), day(toSunday + 8)]
    case 'later':
      return [day(toSunday + 8), undefined]
  }
}

/**
 * The Due filter's choice for a request with NO due date, offered last, after the windows
 * (dec.2026-11-16.intake-due-filter-has-no-due-date-last, Atlas LB-900). The five windows have
 * no gaps and no overlaps, so with this one every request in a view fits exactly one Due option
 * and the Due counts add up to the view's own count.
 */
export const NO_DUE_DATE = 'none'
/** The Due filter's options, in the order the menu lists them: the windows, then No due date. */
export const DUE_OPTIONS = [...DUE_WINDOWS, NO_DUE_DATE] as const
export type DueOption = (typeof DUE_OPTIONS)[number]
export const DUE_OPTION_LABEL: Record<DueOption, string> = { ...DUE_WINDOW_LABEL, [NO_DUE_DATE]: 'No due date' }

/**
 * The `where` leaves one Due option narrows to. A window is a range on `due`, which a request
 * with no due date never falls in; No due date is `due` MISSING, an operator the gated read
 * (`Legal Intake | List Requests (gated)`, its `OPS` list) accepts. One option at a time: the
 * read's leaves only AND, so "Overdue or No due date"
 * cannot be asked for, and the screen ticks one Due option at a time.
 */
export function dueWhere(due: DueOption, now = new Date()): LeafFilter[] {
  if (due === NO_DUE_DATE) return [{ property: 'properties.due', filter: { operator: 'MISSING', value: true } }]
  const [from, to] = dueWindowRange(due, now)
  const where: LeafFilter[] = []
  if (from !== undefined) where.push(gte('properties.due', from))
  if (to !== undefined) where.push(lt('properties.due', to))
  return where
}

/** The assignee filter's "nobody has it" choice, beside the platform user ids. */
export const UNASSIGNED = 'unassigned'

/**
 * A name with something in it besides spaces: the store looks for the pattern anywhere in the
 * value, so `\S` passes "Ana" and fails "", "   " and no name at all. The row trims the stored name (`personName`),
 * so a blank one names nobody there either; the filters test the name the same way (on UAT, 2026-11-16,
 * `\S` and `.+` split the 157 open requests the same: 44 and 113, the 20 with no name included).
 */
const NAME_HAS_A_CHARACTER = '\\S'

/**
 * The leaf for "nobody has it": the Unassigned view and the Assigned to filter's Unassigned
 * choice. A request nobody has carries no assignee name at all (Update Field unsets it) OR an
 * empty one: Route Request stores `assigneeName: ''` when no rule fits
 * (obj-lb-request.lb-intake-route-request.r.no-rule-fits-waits-for-a-lawyer), and the row says
 * Unassigned for both. `MISSING` matched only the first, so on UAT 93 of 157 open requests fitted
 * neither Unassigned nor any person (Atlas LB-900). The read's leaves only AND, so the two cases
 * are one `NOT_REGEX '\S'`: no name, or a blank one.
 */
export const NOBODY_HAS_IT: LeafFilter = { property: 'properties.assigneeName', filter: { operator: 'NOT_REGEX', value: NAME_HAS_A_CHARACTER } }

/**
 * The Assigned to and Submitted by filters' last choice: the requests held or submitted by someone
 * who is NOT one of the app's users (dec.2026-11-16.intake-people-filters-end-with-other-people,
 * Atlas LB-900) — a builder account saved with an email for a name, a sample person, a name with
 * no user id. The menus offer only the app's users, so before it those requests fitted no choice
 * and the counts fell short of the view. With it every request in a view fits exactly one choice
 * of each filter. It is a value in the address like a person's id (`assignee=others`).
 */
export const OTHER_PEOPLE = 'others'

/** Someone holds it: the opposite of NOBODY_HAS_IT, so the two never overlap. */
export const SOMEONE_HAS_IT: LeafFilter = { property: 'properties.assigneeName', filter: { operator: 'REGEX', value: NAME_HAS_A_CHARACTER } }

/** A leaf no request passes (`where` already sends `removed NOT_EQUAL true`): a filter that cannot be asked yet lists nothing. */
const NO_REQUEST: LeafFilter = { property: 'properties.removed', filter: { operator: 'EQUAL', value: true } }

/**
 * The leaves for Other people on one person field: its id is none of the app's users' ids. The
 * read's leaves only AND, so it is one `NOT_IN` (which a missing id also passes), and in Assigned
 * to it is ANDed with SOMEONE_HAS_IT, which keeps out the requests nobody has (Unassigned's).
 *
 * NEVER `NOT_IN []`, which every request passes: until the app's users have loaded there is no
 * list to leave out, so it asks for nothing rather than for everything. The screen does not offer
 * the choice until then; this guards a link that opens with it ticked.
 */
export function otherPeopleWhere(field: 'assignee' | 'submitter', appUserIds: readonly string[] | undefined): LeafFilter[] {
  const ids = [...new Set((appUserIds ?? []).map((id) => id.trim()).filter(Boolean))]
  if (ids.length === 0) return [NO_REQUEST]
  if (field === 'submitter') return [{ property: 'properties.submitter.userId', filter: { operator: 'NOT_IN', value: ids } }]
  return [SOMEONE_HAS_IT, { property: 'properties.assignee', filter: { operator: 'NOT_IN', value: ids } }]
}

export interface RequestFilters {
  view: RequestView
  /** UI status codes (new, progress, waiting, done, cancelled) */
  statuses?: string[]
  /** one Due option, a window or NO_DUE_DATE; they do not combine, because a read's filters only AND */
  due?: DueOption
  /** request type CODES */
  types?: string[]
  /** source codes */
  sources?: string[]
  /** platform user ids, or UNASSIGNED or OTHER_PEOPLE on its own */
  assignees?: string[]
  /** platform user ids, or OTHER_PEOPLE on its own */
  submitters?: string[]
  /** the app's users' ids, which OTHER_PEOPLE leaves out; sent only when a filter picks it */
  appUserIds?: string[]
}

/**
 * The filter leaves one view and its narrowing come to.
 *
 * People are filtered by PLATFORM USER ID — `assignee`, `submitter.userId` and
 * `dealTeam[].userId` all hold one — and "mine" and "following" are the signed-in user's own id.
 * A session that names nobody narrows those two views to nothing rather than widening them
 * to everyone's.
 */
export function requestWhere(filters: RequestFilters, me: Pick<SignedInUser, 'userId'>): LeafFilter[] {
  // never a deleted request, never an unsubmitted draft
  const where: LeafFilter[] = [
    { property: 'properties.removed', filter: { operator: 'NOT_EQUAL', value: true } },
  ]
  const open: LeafFilter = {
    property: 'properties.status',
    filter: { operator: 'IN', value: OPEN_STATUSES },
  }
  const myId = followerId(me) ?? ''
  // A picked status replaces the view's open-status test, so Signed is found from Open
  // (dec.2026-11-15.every-picked-status-replaces-the-open-test); drafts stay out either way.
  const openView = filters.view === 'open' || filters.view === 'unassigned' || filters.view === 'mine'
  if (openView && !filters.statuses?.length) {
    where.push(open)
  } else {
    where.push({ property: 'properties.status', filter: { operator: 'NOT_EQUAL', value: 'draft' } })
  }
  if (filters.view === 'unassigned') {
    where.push(NOBODY_HAS_IT)
  }
  if (filters.view === 'mine') {
    where.push({ property: 'properties.assignee', filter: { operator: 'EQUAL', value: myId } })
  }
  if (filters.view === 'following') {
    // on the deal team and not the owner — see `followingWhere`
    where.push(...followingWhere(myId))
  }
  if (filters.types?.length) {
    where.push({
      property: 'properties.type',
      filter: { operator: 'IN', value: filters.types.map((t) => toLegalType(t) ?? t) },
    })
  }
  if (filters.sources?.length) {
    // Manual covers every stored word that says Manual on screen (MANUAL_SOURCES)
    const sources = filters.sources.some(isManualSource) ? [...new Set([...filters.sources, ...MANUAL_SOURCES])] : filters.sources
    where.push({ property: 'properties.source', filter: { operator: 'IN', value: sources } })
  }
  if (filters.statuses?.length) {
    where.push({
      property: 'properties.status',
      filter: { operator: 'IN', value: filters.statuses.flatMap(legalStatusesFor) },
    })
  }
  if (filters.due) where.push(...dueWhere(filters.due))
  if (filters.assignees?.includes(UNASSIGNED)) {
    // Nobody, on its own: the screen clears the people when it is picked, and the other way
    // round, since "nobody or Grace" would need an OR the read cannot send.
    where.push(NOBODY_HAS_IT)
  } else if (filters.assignees?.includes(OTHER_PEOPLE)) {
    // on its own too, for the same reason: "not an app user or Grace" would need an OR
    where.push(...otherPeopleWhere('assignee', filters.appUserIds))
  } else if (filters.assignees?.length) {
    // and someone holds it by name: Unassigned tests the name, so a request stored with a person's
    // id and no name (UAT RQ-1391) is Unassigned's alone and every Assigned to choice is disjoint
    where.push(SOMEONE_HAS_IT, { property: 'properties.assignee', filter: { operator: 'IN', value: filters.assignees } })
  }
  if (filters.submitters?.includes(OTHER_PEOPLE)) {
    where.push(...otherPeopleWhere('submitter', filters.appUserIds))
  } else if (filters.submitters?.length) {
    where.push({ property: 'properties.submitter.userId', filter: { operator: 'IN', value: filters.submitters } })
  }
  return where
}

/**
 * One read of a `legal_*` object: through its gated automation when that exists (LB-109,
 * ./gatedReads), else the generic FETCH it has always used. Same rows either way — the
 * automation returns the stored row — so every adapter below is unchanged.
 *
 * `storage` is the read as the generic FETCH would send it; `parameters` the same read as
 * the gated automation names it. The automation always ANDs its own test on top, so the
 * browser's half can only narrow.
 */
function useLegalRead<T>(
  id: string,
  gated: CallableBinding | null,
  storage: StorageBinding,
  parameters: Record<string, unknown>,
) {
  return useData<T>(
    id,
    gated ? 'callable' : 'storage',
    gated
      ? { binding: storage.object ? gated : null, object: storage.object, parameters, limit: storage.limit, offset: storage.offset }
      : storage,
  )
}

/** The Intake list's columns that sort, and the stored field the server sorts each by. */
export const REQUEST_SORT_FIELD = {
  id: 'properties.number',
  title: 'properties.title',
  status: 'properties.status',
  assignee: 'properties.assigneeName',
  submitter: 'properties.submitter.name',
  created: 'createdTime',
  due: 'properties.due',
  source: 'properties.source',
} as const
export type RequestSort = { key: keyof typeof REQUEST_SORT_FIELD; dir: 1 | -1 }

/** The storage sort for a pressed column; none pressed, newest first. Ties go by id. */
export function requestSortBinding(sort: RequestSort | null | undefined): StorageBinding['sort'] {
  if (!sort) return [
    { field: 'createdTime', order: 'DESC' },
    { field: 'id', order: 'DESC' },
  ]
  const order = sort.dir === 1 ? 'ASC' : 'DESC'
  return [
    { field: REQUEST_SORT_FIELD[sort.key], order },
    { field: 'id', order },
  ]
}

/** The fields one word of the search box is looked for in. */
const REQUEST_SEARCH_FIELDS = ['properties.title', 'properties.number', 'properties.detail']
/** A word that is a request number (`RQ-1107`), looked for in the number, not the title. */
const REQUEST_NUMBER_WORD = /^rq-\d+$/i
/** Quotes and punctuation around a word; a hyphen inside it (`RQ-1107`) stays. */
const WORD_EDGES = /^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu
/**
 * The most words one search sends. Each word is its own filter on the server, so a pasted
 * paragraph would make one read with hundreds of them; past 8 words a search has already
 * narrowed to the request, and the rest are left out.
 */
const MAX_SEARCH_WORDS = 8

/**
 * What the Intake search box sends (feat.intake-list.scope.search, LB-899).
 *
 * Each word is taken without the quotes and punctuation around it ("Acme", -> Acme).
 *
 * ONE WORD goes as the server search, as it always has: the backend ORs `ICONTAINS` of the
 * whole text across title, number and detail.
 *
 * TWO OR MORE WORDS cannot go that way: the server looks for the whole text as one run of
 * letters, so "Master Acme" never found "Master Services Agreement Acme". Every word must
 * match, in any order (a two-way door: the book is silent on word order). The server search
 * takes one text and cannot AND words, and the gated read's `where` takes only single
 * `{property, filter}` leaves, ANDed, with no OR group, so each word is its own `ICONTAINS`
 * leaf: on the number when it is a request number (`RQ-1107`), on the title otherwise — the
 * two fields the book names. A bare number (`1107`) is looked for in the title only, for the
 * same reason: "number OR title" needs an OR the read does not take.
 */
export function requestSearch(query: string | undefined): {
  search?: { fields: string[]; expression: string }
  where: LeafFilter[]
} {
  const words = (query ?? '')
    .split(/\s+/)
    .map((w) => w.replace(WORD_EDGES, ''))
    .filter(Boolean)
    .slice(0, MAX_SEARCH_WORDS)
  if (words.length === 0) return { where: [] }
  if (words.length === 1) return { search: { fields: REQUEST_SEARCH_FIELDS, expression: words[0]! }, where: [] }
  return {
    where: words.map((w) => ({
      property: REQUEST_NUMBER_WORD.test(w) ? 'properties.number' : 'properties.title',
      filter: { operator: 'ICONTAINS', value: w },
    })),
  }
}

/** The whole filter one Intake read sends: the view and its filters, then each searched word. */
export function requestReadWhere(
  filters: RequestFilters,
  me: Pick<SignedInUser, 'userId'>,
  query: string | undefined,
): LeafFilter[] {
  return [...requestWhere(filters, me), ...requestSearch(query).where]
}

/**
 * One batch of intake, newest first by when the row was made (the Created on column), with
 * `id` last so a tie never repeats or skips a row across batches (asked 2026-11-02).
 *
 * The search box is a SERVER search over title, number and detail; see `requestSearch`.
 */
export function useRequestsPage(args: {
  filters: RequestFilters
  page: number
  query?: string
  /** a column's head pressed; left out, newest first */
  sort?: RequestSort | null
}): UseDataResult<RequestRow[]> {
  const { filters, page, query } = args
  const me = useSignedInUser()
  const where = useMemo(() => requestReadWhere(filters, me, query), [filters, me, query])
  const search = requestSearch(query).search
  const sort = requestSortBinding(args.sort)
  const result = useLegalRead<LegalRequestRow[]>(
    'intake-requests',
    GATED_READS.requests,
    { object: ENTITY.legalRequest, where, search, sort, limit: REQUESTS_PAGE_SIZE, offset: page * REQUESTS_PAGE_SIZE },
    // `where` and `sort` go as LISTS. The automation's start step declares them as arrays,
    // and a JSON string there arrives as nothing: every view, filter and sort was dropped on
    // the server, so each count said the whole total and the rows came back unordered.
    // `search` is declared as an object and the text form reaches the code, which parses it.
    { where, sort, search: JSON.stringify(search ?? {}), offset: page * REQUESTS_PAGE_SIZE, limit: REQUESTS_PAGE_SIZE, count_only: false },
  )
  return useMapped(result, (rows) => rows.map(adaptRequest), [])
}

/**
 * How many requests one set of filters would list — the count beside each view and each
 * filter option. One row is read; the number is the total the read states.
 */
export function useRequestCount(filters: RequestFilters, enabled = true): number | null | undefined {
  const me = useSignedInUser()
  const where = useMemo(() => requestWhere(filters, me), [filters, me])
  const result = useLegalRead<LegalRequestRow[]>(
    'intake-request-count',
    GATED_READS.requests,
    { object: enabled ? ENTITY.legalRequest : '', where, limit: 1 },
    // lists, not text — see useRequestsPage
    { where, sort: [], search: '{}', offset: 0, limit: 1, count_only: true },
  )
  // undefined while it is read; null when the read failed, so a failure never reads as busy
  return result.loading ? undefined : result.error ? null : result.total
}

/** One request, by the number its page is routed on (`RQ-1107`). */
export function useRequest(requestKey: string | undefined): UseDataResult<RequestRow[]> {
  const result = useLegalRead<LegalRequestRow[]>('intake-request', GATED_READS.request, {
    object: requestKey ? ENTITY.legalRequest : '',
    where: [
      // A DELETED REQUEST IS NOT RETURNED (LB-138). The soft delete sets `removed`, and until
      // now only the list filtered it — so a "deleted" request still opened in full from its
      // address, from the requester portal and from a contract. Hiding it in one read and not
      // the others is not a delete, it is a filter.
      { property: 'properties.removed', filter: { operator: 'NOT_EQUAL', value: true } },
      { property: 'properties.number', filter: { operator: 'EQUAL', value: requestKey ?? '' } },
    ],
    limit: 1,
  }, { request_key: requestKey ?? '' })
  return useMapped(result, (rows) => rows.map(adaptRequest), [])
}

/**
 * One request by its platform ROW id — the handle a DRAFT has, and the only one.
 *
 * `useRequest` above cannot answer this. It filters on `properties.number`, and a draft
 * carries no number until `Legal Intake | Create Request` allocates one, so a draft is
 * invisible to it. The row id is what the Intake agent pushes to its canvas
 * (`/assistant/draft/<id>`), so this read filters on the RECORD id — spelt `id`, never
 * `properties.id`: the filter contract reserves that path for the row, and a schema field
 * of the same name does not shadow it (see `andFilter` in ./bindings).
 *
 * Everything else is `useRequest`'s: `adaptRequest`, so a caller gets the same `RequestRow`
 * every other intake screen reads.
 */
export function useLegalRequestById(id: string | undefined): UseDataResult<RequestRow[]> {
  const result = useLegalRead<LegalRequestRow[]>('intake-draft', GATED_READS.request, {
    object: id ? ENTITY.legalRequest : '',
    where: [
      // deleted requests are not returned here either — see `useRequest` (LB-138)
      { property: 'properties.removed', filter: { operator: 'NOT_EQUAL', value: true } },
      { property: 'id', filter: { operator: 'EQUAL', value: id ?? '' } },
    ],
    limit: 1,
  }, { id: id ?? '' })
  return useMapped(result, (rows) => rows.map(adaptRequest), [])
}

/**
 * The draft a Submit with AI chat is building, by the chat's own id.
 *
 * `Legal Intake | Update Draft` makes the draft on the agent's first call and stamps it with
 * `draftCaseId`, the copilot conversation's id; it finds the draft again by the same filter.
 * Before that first call there is no row, and the card beside the chat shows its empty state.
 * The row keeps its `draftCaseId` after Submit, so the card can then say which number it got.
 */
export function useDraftForChat(caseId: string | undefined): UseDataResult<RequestRow[]> {
  const result = useLegalRead<LegalRequestRow[]>('intake-chat-draft', GATED_READS.request, {
    object: caseId ? ENTITY.legalRequest : '',
    where: [
      { property: 'properties.removed', filter: { operator: 'NOT_EQUAL', value: true } },
      { property: 'properties.draftCaseId', filter: { operator: 'EQUAL', value: caseId ?? '' } },
    ],
    limit: 1,
  }, { draft_case_id: caseId ?? '' })
  return useMapped(result, (rows) => rows.map(adaptRequest), [])
}

/** How many more thread entries each "Show earlier" press asks the server for. */
export const ACTIVITY_PAGE_SIZE = 50
/** The most rows `Legal Intake | List Activity (gated)` answers in one call (`if (limit > 100) limit = 100`). */
const ACTIVITY_READ_MAX = 100
/** How far each older read reaches back into the one before it, so a row written meanwhile is not lost. */
const ACTIVITY_READ_OVERLAP = 10

/**
 * Where the reads past the first ACTIVITY_READ_MAX rows start, to cover the newest `want` rows.
 * Each starts ACTIVITY_READ_OVERLAP rows before the previous read ended.
 */
export function olderActivityOffsets(want: number): number[] {
  const offsets: number[] = []
  for (let end = ACTIVITY_READ_MAX; end < want; ) {
    const offset = end - ACTIVITY_READ_OVERLAP
    offsets.push(offset)
    end = offset + ACTIVITY_READ_MAX
  }
  return offsets
}

/** The first read and the older ones as one newest-first list: each row once, at most `want`. */
export function mergeActivityReads<R extends { id?: unknown }>(head: R[], older: R[], want: number): R[] {
  const seen = new Set<string>()
  return [...head, ...older]
    .filter((row) => {
      const id = String(row.id ?? '')
      if (seen.has(id)) return false
      seen.add(id)
      return true
    })
    .slice(0, want)
}

/**
 * A request's activity, oldest first on screen, `at` ordering with `id` as the tiebreak.
 *
 * READ NEWEST-FIRST, SHOWN OLDEST-FIRST, and the two are not in tension — that pairing is
 * the whole point of this hook.
 *
 * The read before this one took the first 200 rows ASCENDING. On a long request that is the
 * wrong 200: the thread grows at the newest end, so the rows that fall off a 200-row cap are
 * the most recent ones — including a reply the requester is waiting on. The cap was silent
 * too, so a truncated thread looked exactly like a complete one.
 *
 * So the server is asked for the most recent `ACTIVITY_PAGE_SIZE * pages` rows (DESC), and
 * the adapted array is then reversed for display. The newest entry is therefore always
 * present at page 1, and `pages` grows backwards into the history.
 *
 * Growing one read's `limit` rather than accumulating pages in component state is deliberate:
 * an entry posted between two presses cannot be skipped or shown twice, which a
 * `limit`+`offset` pager over a list that is being appended to cannot promise.
 *
 * `hasMore` on the result says whether anything older exists, so a caller can offer the
 * control — and, just as importantly, can stay silent when nothing is being hidden.
 */
export function useRequestActivity(
  requestRowId: string | undefined,
  pages = 1,
  /**
   * ASK THE SERVER FOR ONLY WHAT THE REQUESTER MAY SEE (LB-85).
   *
   * The requester view used to read every entry and hide the internal ones in the browser,
   * so an internal note was fetched into the requester's machine and merely not drawn. It was
   * in the page's memory, in the network tab, and one devtools glance from being read. The
   * duty `duty.intake-note-never-reaches-requester` is about reaching them, not about being
   * rendered.
   *
   * `internal EQUAL false` matches the adapter's own reading exactly — `portal` is
   * `row.internal === false`, so a row whose `internal` is ABSENT is not shown either. Using
   * `NOT_EQUAL true` here would widen it and start sending rows the screen then hides, which
   * is the bug this closes.
   */
  portalOnly = false,
  /**
   * WHOSE MESSAGES (LB-318). With `portalOnly`, the gated read also keeps the notes that name this
   * person and their own replies to them (`reachesViewer`): List Activity (gated) v5 sends a
   * requester or a stakeholder those lines, and nothing else that is internal. Legal previewing
   * the requester view passes the person who asked. The direct store read is unchanged: it asks
   * for `internal: false` alone.
   */
  viewerId?: string,
): UseDataResult<RequestActivityRow[]> {
  const want = ACTIVITY_PAGE_SIZE * Math.max(1, pages)
  // The gated read answers at most ACTIVITY_READ_MAX rows a call; past that the older rows
  // come from more reads at real offsets (see below). The storage fallback has no such cap.
  const gated = GATED_READS.activity
  const limit = gated ? Math.min(want, ACTIVITY_READ_MAX) : want
  const result = useLegalRead<LegalActivityRow[]>('intake-request-activity', gated, {
    object: requestRowId ? ENTITY.legalActivity : '',
    where: [
      { property: 'properties.requestId', filter: { operator: 'EQUAL', value: requestRowId ?? '' } },
      ...(portalOnly
        ? [{ property: 'properties.internal', filter: { operator: 'EQUAL' as const, value: false } }]
        : []),
    ],
    sort: [
      { field: 'properties.at', order: 'DESC' },
      { field: 'id', order: 'DESC' },
    ],
    limit,
  }, { request_id: requestRowId ?? '', offset: 0, limit })
  // `.reverse()` is safe here: `.map()` has already produced a fresh array, so the rows the
  // read holds are never mutated.
  //
  // Through the gated read the SERVER already holds back internal lines from anyone outside
  // legal. `portalOnly` still narrows here for legal previewing the requester's view, who may
  // read everything and is only choosing to see less.
  //
  // PAST THE CAP (LB-133). Growing one read's limit stops at the automation's 100: asked for
  // 150 it answered 100, the page looked short, and "Show earlier activity" went away with
  // every older entry out of reach. So beyond the first 100 the older rows are read in more
  // calls at real offsets. Each starts ACTIVITY_READ_OVERLAP rows before the last one ended
  // and the rows are matched by id, so an entry written between two reads (which pushes every
  // older row down by one) is neither skipped nor shown twice.
  const offsets = gated && requestRowId ? olderActivityOffsets(want) : []
  const older = useCallableReadChunks<LegalActivityRow>(
    offsets.length ? { binding: gated, object: ENTITY.legalActivity, parameters: { request_id: requestRowId ?? '' } } : null,
    offsets,
    ACTIVITY_READ_MAX,
  )
  const head = result.data
  const merged = useMemo(() => {
    if (!offsets.length || !head) return head
    if (!older.rows) return undefined
    return mergeActivityReads(head, older.rows, want)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [head, older.rows, offsets.length, want])
  const total = result.total
  const combined: UseDataResult<LegalActivityRow[]> = offsets.length
    ? {
        data: merged,
        loading: result.loading || (!!head && !older.rows && !older.error),
        error: result.error ?? older.error,
        refetch: () => {
          result.refetch()
          older.refetch()
        },
        total,
        hasMore: merged === undefined ? undefined : total !== undefined ? total > merged.length : older.lastFull,
      }
    : result
  // `.reverse()` is safe here: `.map()` has already produced a fresh array, so the rows the
  // read holds are never mutated.
  //
  // Through the gated read the SERVER already holds back from anyone outside legal every
  // internal line that does not name them. `portalOnly` still narrows here, to the lines that
  // reach `viewerId`: a second line of defence for them, and for legal previewing the
  // requester's view, who may read everything and is only choosing to see less.
  return useMapped(
    combined,
    (rows) =>
      rows
        .filter((r) => !isRoutingTrace(r))
        .map(adaptActivity)
        .filter((a) => !portalOnly || !GATED_READS.activity || reachesViewer(a, viewerId))
        .reverse(),
    [portalOnly, viewerId],
  )
}

const DOCUMENT_LIMIT = 50

/** A request's documents (not deleted ones), oldest first. Their versions ride along. */
export function useRequestDocuments(requestRowId: string | undefined): UseDataResult<RequestDocumentRow[]> {
  const result = useLegalRead<LegalDocumentRow[]>('intake-request-documents', GATED_READS.documents, {
    object: requestRowId ? ENTITY.legalDocument : '',
    where: [
      { property: 'properties.requestId', filter: { operator: 'EQUAL', value: requestRowId ?? '' } },
      { property: 'properties.removed', filter: { operator: 'NOT_EQUAL', value: true } },
    ],
    sort: [{ field: 'id', order: 'ASC' }],
    limit: DOCUMENT_LIMIT,
  }, { request_id: requestRowId ?? '' })
  return useMapped(result, (rows) => rows.map(adaptDocument), [])
}

/** How many threads one read takes. A request with more than this has an older one hidden. */
export const COMMENT_LIMIT = 200

/**
 * Every comment thread on a request (LB-162) — the first reader of `legal_comment`.
 *
 * ONE READ FOR THE WHOLE REQUEST, not one per document or per version, and that is what the
 * pane's two groups need: "elsewhere" is by definition the threads on versions the reader is
 * NOT looking at, so a read scoped to the current version could not produce it. Switching
 * document or version then re-splits rows already in hand instead of refetching.
 *
 * `removed` IS FILTERED AT THE SERVER, as `useRequestDocuments` filters deleted documents.
 * `Change Comment`'s `op: 'delete'` sets that flag, so a deleted thread must not reach the
 * browser at all — filtering it here in JavaScript would fetch someone's withdrawn words into
 * the reader's machine and merely not draw them. `NOT_EQUAL true` rather than `EQUAL false`
 * because the automation writes `removed: false` on `add` but an older row may carry no
 * `removed` key, and `EQUAL false` would drop it.
 *
 * READ NEWEST-FIRST, for `COMMENT_LIMIT`'s sake — the same reasoning as
 * `useRequestActivity`. Threads accumulate at the newest end, so an ASC read that hits the
 * cap drops the most recent ones, which are the ones someone is waiting on. The pane sorts
 * each group itself (`splitCommentsByVersion`), so the read's order is free to serve the cap.
 */
export function useRequestComments(requestRowId: string | undefined): UseDataResult<CommentRow[]> {
  const result = useLegalRead<LegalCommentRow[]>('intake-request-comments', GATED_READS.comments, {
    object: requestRowId ? ENTITY.legalComment : '',
    where: [
      { property: 'properties.requestId', filter: { operator: 'EQUAL', value: requestRowId ?? '' } },
      { property: 'properties.removed', filter: { operator: 'NOT_EQUAL', value: true } },
    ],
    sort: [
      { field: 'properties.at', order: 'DESC' },
      { field: 'id', order: 'DESC' },
    ],
    limit: COMMENT_LIMIT,
  }, { request_id: requestRowId ?? '' })
  return useMapped(result, (rows) => rows.map(adaptComment), [])
}

/**
 * Every version of the given documents. The legal object keeps versions INSIDE each
 * document (`versions[]`), so this reads nothing: it unpacks the rows already loaded.
 */
export function useDocumentVersions(docs: RequestDocumentRow[] | undefined) {
  const data = useMemo(() => documentVersionsOf(docs ?? []), [docs])
  return { data }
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

/**
 * The intake settings — legal_intake_settings, the one row keyed `default`. Channels and
 * Request details read it directly.
 *
 * They are READ-ONLY for now (LB-72): Legal Intake | Settings saves a part into
 * `design.<part>` on this row, while Create Request reads `ack`, `ackText`, `updates` and
 * `detailsByType` from the row's own top-level fields — so a save through it would not
 * change what intake does. Writing those fields directly is not ours to do.
 */
export function useIntakeSettings(): UseDataResult<LegalIntakeSettingsRow[]> {
  return useData<LegalIntakeSettingsRow[]>('intake-settings', 'storage', {
    object: ENTITY.legalIntakeSettings,
    where: [{ property: 'properties.key', filter: { operator: 'EQUAL', value: 'default' } }],
    limit: 1,
  })
}

/**
 * The merge `useSharingConfig` runs, pulled out so it is testable with no read in play: the
 * stored `playbookSharing` object, each of its keys falling back to `sharingConfig.ts`'s own
 * `SHARING` default when the row does not hold it (missing counts as on); and, while the read
 * is `loading`, has `error`red, or the row holds no `playbookSharing` at all, `SHARING`
 * whole — the same defaults, so sharing never flickers off for a read that has not landed.
 */
export function mergeSharingConfig(stored: SharingConfig | undefined, loading: boolean, error: unknown): SharingConfig {
  if (loading || error || !stored) return SHARING
  return {
    enableArtifactSharing: stored.enableArtifactSharing ?? SHARING.enableArtifactSharing,
    publishDefaultScope: stored.publishDefaultScope ?? SHARING.publishDefaultScope,
    workspaceUserGroupId: stored.workspaceUserGroupId ?? SHARING.workspaceUserGroupId,
  }
}

/**
 * The app's playbook-sharing settings (LB-768), read from the intake settings row's
 * `playbookSharing` instead of the fixed copy `sharingConfig.ts` used to be the only source
 * of — the same switch the agent's own tools read, so turning it off there turns it off here
 * too. See `mergeSharingConfig` for exactly how the row and the fallback combine.
 */
export function useSharingConfig(): SharingConfig {
  const { data, loading, error } = useIntakeSettings()
  return mergeSharingConfig(data?.[0]?.playbookSharing, loading, error)
}

/**
 * The company name, from the intake settings row's `company` (LB-629). It is the one home of
 * the name: each environment sets it on its own row, and no screen edits it. Blank, not a
 * made-up name, while the read runs or when the row holds none.
 */
export function companyName(row: LegalIntakeSettingsRow | undefined): string {
  return typeof row?.company === 'string' ? row.company.trim() : ''
}

export function useCompanyName(): string {
  const { data } = useIntakeSettings()
  return companyName(data?.[0])
}

/** The workspace — one row, `main`. Its JSON columns are TEXT; parse them to read. */
export function useWorkspace() {
  return useData<WorkspaceRow[]>('workspace', 'storage', {
    object: ENTITY.workspace,
    limit: 1,
  })
}

/** The routing rules, in the order they are tried. */
/**
 * How many routing rules one read takes.
 *
 * TWO HUNDRED, because that is the number the decided rule
 * `obj-lb-request.…r.reads-at-most-two-hundred-rules` states. The cap moved into the browser
 * during LB-72 and HALVED on the way, to 100, which is the regression this restores.
 *
 * Why a cap and not a pager: the rules are tried in `rule_order` and the first fit wins, so
 * reading the first N in order is the correct answer whenever any of them fits — an unread
 * rule sorts after one that already won and could not have changed the outcome. A pager
 * would add pages to a screen that has 8 rows and would not make routing more correct.
 * Routing itself is the server's since LB-113 (`Legal Intake | Route Request`, run by
 * `Legal Intake | Create Request (gated)` on every submission); these rows are what the
 * Settings and Channels screens show.
 */
export const ROUTING_RULE_LIMIT = 200

export function useRoutingRules() {
  return useData<RoutingRuleRow[]>('routing-rules', 'storage', {
    object: ENTITY.routingRule,
    sort: [
      { field: 'properties.rule_order', order: 'ASC' },
      { field: 'id', order: 'ASC' },
    ],
    limit: ROUTING_RULE_LIMIT,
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
