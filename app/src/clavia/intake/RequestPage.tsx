// A request (the reference's intakePage), read live: on the left what was asked and what
// has happened — Overview (Clavia's read of it, the newest documents, the latest
// activity), Documents, Details, Deal Team and Activity — with a box to ask about it; on
// the right the document being worked on, at any of its versions.
//
// LB-72: read from legal_request / legal_activity / legal_document through the data
// layer's adapter; written through Legal Intake | Update Field, Add Note and Legal
// Document | Add.
//
// Four things this screen owes the data behind it:
//
//   * ACTIVITY IS ORDERED BY `at` (the `request_at` index), `id` the tiebreak. Nothing
//     here re-sorts it.
//   * SAYING SOMETHING IS AN AUTOMATION, and its kind decides who can see it. A `reply`
//     goes to the requester; a `note` never leaves legal. The composer makes that choice
//     before the text, and the row the automation wrote (`internal`) is what the
//     confirmation reports — not what the composer intended.
//   * `missing_details` HOLDS THE SETTINGS' OWN LABELS. They are rendered as they arrive.
//   * `due_source` SAYS WHERE THE DATE CAME FROM, and a request that carries none is
//     unknown, not the default.
import UploadVersionDialog from '@/clavia/intake/UploadVersionDialog'
import CompareDialog, { comparableVersions, isComparisonDoc, isRedlineVersion, type Side } from '@/clavia/intake/CompareDialog'
import { compareBusyLine, compareInput, compareWork, showsPendingRow, type CompareWork } from '@/clavia/intake/compareRun'
import { ComparePendingRow, CompareWorkCard, PaneWorkCard } from '@/clavia/intake/CompareWork'
import { ReadingCard } from '@/clavia/intake/ReadingCard'
import { WAIT, namedAsPicked, pickedFor, readWork, uploadDocWork, uploadWhy, type Work } from '@/clavia/shared/waitCards'
import type { UploadedFile } from '@unifyapps/app-builder-sdk/hooks/upload'
import { FINISH_GONE_MS, failRun, finishRun, retryRun, startRun, type WorkRun } from '@/clavia/shared/workingSteps'
import { useMqttSubscribe } from '@unifyapps/app-builder-sdk'
import type { LiveDocHandle } from '@/clavia/intake/LiveDocEditor'
// the editor's parts load only with DOCUMENT_EDITING on (./editorParts)
import { DocxPreview, LiveDocEditor, SnapshotView, preloadEditorParts, useEditorPartsReady } from '@/clavia/intake/editorParts'
import { useBlankMarks } from '@/clavia/intake/docBlanks'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import VersionDocxView from '@/clavia/intake/VersionDocxView'
import { SignedDraftLine } from '@/clavia/intake/SignedDocumentCard'
import { anchorableFor, makesOwnDocOnOpen, viewPane, wantsWords } from '@/clavia/intake/documentPane'
import { DOCUMENT_EDITING } from '@/clavia/intake/documentEditing'
import { useDismissedWordTags } from '@/clavia/intake/wordTagPrompt'
import { COMMENTS_POLL_MS, SIDE_PANE, pollReads, pollsComments, rowCommentsOpen, rowCommentsTab, selectionStartsComment } from '@/clavia/intake/commentWriting'
import { readOnReturn } from '@/clavia/intake/readOnReturn'
import { marksToAsk, restartQuestion, shouldAskRestart, type EditedVersion, type PendingAsk } from '@/data/restartApproval'
import { docsView } from '@/clavia/intake/docsView'
import { wordVersionOf } from '@/clavia/intake/commentWays'
import { documentDeleteLead, documentDeleteTitle } from '@/clavia/intake/documentDelete'
import { requestDeleteLead, requestDeleteTitle } from '@/clavia/intake/requestDelete'
import RoundReview from '@/clavia/intake/RoundReview'
import { canReview, roundFromVersions, sideOf, type Decision, type Round } from '@/clavia/intake/reviewRound'
import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import PopMenu, { type MenuEntry } from '@/clavia/chat/PopMenu'
import ClaviaConfirm from '@/clavia/shared/ClaviaConfirm'
import RoomNote from './RoomNote'
import MessageRequesterDialog from './MessageRequesterDialog'
import { hasChannelThread, roomConfirmAsk, roomView, tagsTheAsker, type RoomView } from './channelRoom'
import { joinedLabel, LIFT_OUT_CONFIRM, LIFT_OUT_FAILED, liftOutOutcome } from './joinedAsk'
import RenameVersionDialog from '@/clavia/intake/RenameVersionDialog'
import { ClaviaQuill } from '@/clavia/Quill'
import type { IntakeDocument } from '@/clavia/data/intake'
import { useTrailing } from '@/clavia/intake/useTrailing'
import { docPaneFr, docPaneVars, useDocPaneStore } from '@/clavia/intake/docPaneWidth'
import { dragSplit } from '@/clavia/shared/splitDrag'
import { pbWhen } from '@/clavia/data/pbFormat'
import EmptyState from '@/clavia/shared/EmptyState'
import PageLoader from '@/clavia/shared/PageLoader'
import type { DocxState } from '@/clavia/shared/DocxPreview'
import { Face } from '@/clavia/shared/Face'
import { isImeKey } from '@/lib/ime'
import { Tile, extOf } from '@/clavia/shared/cells'
import { isTall } from './composerHeight'
import { measureCaret } from './caretPoint'
import { Words } from './mentionWords'
import WordPausedDialog from './WordPausedDialog'
import { PAUSE_POPUP_START, WORD_PAUSED_BAND_ACT, closePausePopup, pausePopupShows, pausedDocuments, reopenPausePopup } from './wordPause'
import {
  dealTeamAsk,
  dealTeamRefusal,
  insertMention,
  keptMentions,
  mentionCaret,
  mentionGate,
  mentionRows,
  scanMention,
  type Mention,
  type MentionPerson,
  type MentionScan,
  wordTagsToAsk,
} from './mentions'
import { gistToShow } from './summary'
import { notePostedToast, noteReaches } from './noteReach'
import { tidyLine } from './activityLine'
import { backToList as backAddress, keepFrom, listFrom, readRequestUrl, writeRequestUrl, type RequestUrlState } from './intakeUrl'
import { ListFrom, PeopleMenu, useMenuAnchor } from '@/clavia/shared/Menus'
import { captureAnchor, restoreAnchor, type ScrollAnchor } from '@/clavia/intake/scrollAnchor'
import DocPlaybook from '@/clavia/intake/DocPlaybook'
import DocAsk from '@/clavia/intake/DocAsk'
import {
  CommentsEmpty,
  CommentsPane,
  SelectionButton,
  pageText,
  useSelectionComment,
  type CommentDraft,
} from '@/clavia/intake/CommentsPane'
import { useOneAtATime } from '@/clavia/shared/oneAtATime'
import {
  AssigneeButton,
  CELL_CHEV,
  CellWho,
  Due,
  FieldPicker,
  FieldText,
  DealOwnerButton,
  STATUS_STYLE,
  channelByKey,
  useAssign,
  StatusButton,
  daysUntil,
  DUE_SOURCE_KNOWN,
  dueSourceSaid,
  isOpen,
  statusOf,
  useDatePicker,
  useEditField,
  useStatusMove,
  ManualMark,
} from '@/clavia/intake/common'
import {
  ENTITY,
  HANDLING_LABEL,
  PAPER_LABEL,
  PROPOSED_IN_LABEL,
  REQUEST_STAGE_LABEL,
  REQUEST_STATUS_LABEL,
  REQUEST_TYPE_LABEL,
  isManualSource,
  sourceLabel,
  TEAM_LABEL,
  WAITING_ON_LABEL,
  failureMessage,
  followerId,
  labelOf,
  personName,
  samePerson,
  toIso,
  toLegalFile,
  typeEdit,
  urgentEdit,
  waitingOnEdit,
  paperEdit,
  dueEdit,
  useAddLegalDocument,
  useAddRequestNote,
  useChannelRoom,
  useChangeDealTeam,
  useDocumentVersions,
  useIntakeUpload,
  usePeople,
  useRefresh,
  useForgetFailed,
  useRefreshSummary,
  useRequestSummary,
  useRequest,
  isLegalUser,
  isLegalAdmin,
  canEmail,
  canWorkRequest,
  requestView,
  useIntakeSettings,
  useEmailCreate,
  useEmailReplyToVersion,
  useLiftOutJoinedAsk,
  liftOutReady,
  useSignedInUser,
  useRequestActivity,
  useRequestComments,
  useRequestDocuments,
  useDeleteRequest,
  useChangeDocument,
  useCompareDocuments,
  useRestartApproval,
  editBlockedBy,
  snapshotDocOf,
  unresolvedComments,
  counterpartyEdit,
  counterpartyNameEdit,
  governingLawEdit,
  dealEdit,
  dealNameEdit,
  dealOwnerEdit,
  expectedCloseEdit,
  proposedInEdit,
  DEAL_STAGE_LABEL,
  type RequestActivityRow,
  type RequestRow,
} from '@/data'
import { DOCX_ACCEPT, splitDocx } from '@/data/docxOnly'
import { VersionText } from './VersionText'
import { isDocxFailure } from '@/clavia/shared/docxView/DocxView'
import { NO_WORD_FOR_REDLINE, pdfComparison, readDocuments, shortTitle, showsSignedCard, SIGNED_NO_WORD, titleOf, useDocumentFiles, wordLabel, wordOffForSigned, type LiveVersion } from './requestDocuments'
import { versionInWord, wordLines } from './wordSessions'
import word from '@/clavia/icons/brand/word.svg'
import outlook from '@/clavia/icons/brand/outlook.svg'
import EmailWithOutlook from './EmailWithOutlook'
import SendForSignatureDialog, { showDocuSign } from './SendForSignatureDialog'
import { safeFileName, saveFromUrl } from '@/lib/saveFile'
import { ChangeSignerDialog, useRemindSigners, VoidDialog } from './SigningDialogs'
import { docSigning, docSigningMenu, envelopeForDoc, liveEnvelopes, remindableEnvelopeFor, type DocSigning } from './envelopeCard'
import { canSendOn, deleteBlock, docusignReturn, readAgainDelay, headerSendOn, firstPick, isSendable, newVersionBlock, sendMenuBlock, providerOf, type SignatureDoc } from './sendSignature'
import { lookingAt } from './versionName'
import { versionLocked, withVersionDoc } from './versionDoc'
import { needsOwnDoc, ownDocLine, useVersionDocs } from './ownVersionDoc'
import { useVersionWords } from './versionWords'
import { remoteDocs, type RemoteDocs } from './remoteDocs'
import { LEGAL_INTAKE_DOCUSIGN_CALL, openDocuSignTab, sendBindingFor, useDocuSignHandoff, useEnvelopeAction, useEnvelopeSync, useSendForSignature } from '@/data/signing'
import type { LegalEnvelope } from '@/data/intakeRecords'
import { Tip } from '@/clavia/shared/Tip'
import { RingNote } from '@/clavia/shared/Ring'
import OpeningNote from '@/clavia/shared/OpeningNote'
import { useEmailOutlookButton } from './useEmailOutlookButton'
import { withoutDeleted } from './deletedDocs'
import { dealTeamPowers } from './dealTeamAccess'

type Tab = 'summary' | 'docs' | 'comments' | 'details' | 'team' | 'activity'

/** A Deal Team row, and what its ⋯ Remove does: a deal-team remove, an unassign, or nothing. */
type TeamRow = { name: string; role: string; remove: { userId: string } | 'assignee' | null }
const TABS: [Tab, string][] = [
  ['summary', 'Overview'],
  ['docs', 'Documents'],
  // only once some document has a thread (proto src/modules-work.js:1743)
  ['comments', 'Comments'],
  ['details', 'Details'],
  ['team', 'Deal Team'],
  ['activity', 'Activity'],
]
const TAB_KEYS: readonly Tab[] = TABS.map(([k]) => k)
// NO SIGNATURES TAB (LB-540, dec.2026-11-10.signing-moves-to-the-document-row-and-menu): a document's
// signing is on its row and in its ⋯ menu, so an old ?tab=sign link opens Documents
const TAB_ALIASES: Readonly<Record<string, Tab>> = { sign: 'docs' }

const S = ({ d, vb = '0 0 16 16', w = 1.4, size = 12 }: { d: string; vb?: string; w?: number; size?: number }) => (
  <svg width={size} height={size} viewBox={vb} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: d }} />
)
/** A line icon on the reference's 24 grid, as its ICON() draws one. */
const I = ({ d, size = 16 }: { d: string; size?: number }) => <S d={d} vb="0 0 24 24" w={1.7} size={size} />
const SPARK_ONE = (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.6l1.9 6 6 1.9-6 1.9-1.9 6-1.9-6-6-1.9 6-1.9z" />
  </svg>
)
const DOWN = '<path d="m7 10 5 5 5-5"/>'
const RIGHT = '<path d="M9 6l6 6-6 6"/>'
const BACK = '<path d="M19 12H5M11 6l-6 6 6 6"/>'
const PLUS = '<path d="M12 6v12M6 12h12"/>'
const SEND = '<path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/>'
// the reference's own Mention someone glyph (proto src/modules-work.js:2712)
const AT = '<circle cx="12" cy="12" r="3.6"/><path d="M15.6 12v1.4a2.6 2.6 0 0 0 5.2 0V12a8.8 8.8 0 1 0-3.5 7"/>'
const PAGE = '<path d="M14 3.5H7A1.5 1.5 0 0 0 5.5 5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3.5V8h4.5"/><path d="M8.5 13h7M8.5 16.5h4.5"/>'
const CHEV_D = '<path d="M4.5 6.5 8 10l3.5-3.5"/>'
const BACK_D = '<path d="M19 12H5M11 6l-6 6 6 6"/>'
/** " · 2 open comments" after a version's date in its menu; nothing when it has none (proto verBtn) */
const commentCount = (n: number) => (n ? ` · ${n} open ${n === 1 ? 'comment' : 'comments'}` : '')
/** a document row's open-comment count: the prototype's own bubble (MX_TAB_ICONS.comments) */
const ROW_CMT_D = '<path d="M20 11.5a7.5 7.5 0 0 1-10.9 6.7L4.5 19.5l1.3-4.6A7.5 7.5 0 1 1 20 11.5z"/>'
const CMT_D =
  '<path d="M6.5 4.5h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11l-4.2 3.3a.5.5 0 0 1-.8-.4v-2.9h.5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"/><path d="M8.5 9h7M8.5 12.3h4.5"/>'
const X_D = '<path d="M6 6l12 12M18 6 6 18"/>'
const DOTS = <svg viewBox="0 0 16 16" fill="currentColor"><circle cx="3.5" cy="8" r="1.2" /><circle cx="8" cy="8" r="1.2" /><circle cx="12.5" cy="8" r="1.2" /></svg>
const DOWN_D = '<path d="M8 2.5v8M4.5 7 8 10.5 11.5 7"/><path d="M3 13.5h10"/>'

const plural = (n: number, one: string) => `${n} ${n === 1 ? one : `${one}s`}`
/** Open in Word opens the version the row shows, exactly (PM ruling 3). A comparison is saved as a
 *  Word file now (LB-194); one saved before that is a PDF, with no Word file behind it, so Word is not offered for it */
const pdfAt = (d: IntakeDocument, i: number) => {
  const v = d.versions[i]
  return !!v && pdfComparison(v)
}
/** A menu's Open in Word, off for an old PDF comparison, says why on hover (LB-194). */
const wordWhy = (d: IntakeDocument, i: number, items: MenuEntry[]): MenuEntry[] =>
  pdfAt(d, i) ? items.map((e) => ('label' in e && e.label === wordLabel(d, d.versions[i] as LiveVersion) ? { ...e, why: NO_WORD_FOR_REDLINE } : e)) : items
const hm = (epoch: number) => new Date(epoch).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
const longDate = (epoch?: number) =>
  typeof epoch === 'number' && Number.isFinite(epoch)
    ? new Date(epoch).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : null
const dayLabel = (epoch: number) => {
  const diff = daysUntil(epoch) ?? 0
  return diff === 0
    ? 'Today'
    : diff === -1
      ? 'Yesterday'
      : new Date(epoch).toLocaleDateString('en-GB', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          // a day from another year says which (LB-133), or last November reads as this one
          ...(new Date(epoch).getFullYear() !== new Date().getFullYear() ? { year: 'numeric' } : {}),
        })
}

/** An activity row, with every id already resolved to something a person can read. */
interface Said {
  id: string
  who: string
  /** who did it, as a platform user id — how "you" is told apart from a namesake */
  whoId?: string
  isClavia: boolean
  isLegal: boolean
  /** what was done, in the automation's words */
  what: string
  /** what was said, when something was said */
  body?: string
  kind: string
  at: number
  toName?: string
  via?: string
  portal?: boolean
  subject?: string
  rule?: string
  links?: string[]
  /** the people the line names, so the words can be drawn with the mention marked (LB-96) */
  mentions?: { name?: string }[]
  /** several people added to (or taken off) the deal team in one go, read as one line */
  team?: { verb: string; names: string[] }
  /** someone outside the workspace wrote it: an email reply from the counterparty */
  external?: boolean
  /** an email line's ids (ev: "email", via: "outlook") */
  email?: RequestActivityRow['email']
  /** the document version the line is about: drawn as "on v2", a click opens it on the right */
  ref?: { docId: string; v: number }
  /** words read after the chip: who an email went to, "to Apoorva Ankit" (LB-630) */
  after?: string
  /** a second ask Clavia joined to this request, and where it went once lifted out (LB-944, LB-945) */
  joined?: RequestActivityRow['joined']
}

const SAID_KINDS = ['reply', 'note']


/**
 * The thread, with names. A line is LEGAL'S unless the requester's side wrote it — the
 * person who asked, or a business stakeholder on the deal team. There is no member record
 * to say which side somebody is on (dec.2026-10-31.intake-people-are-platform-users), so the
 * request itself says who its requester side is.
 */
/** `docIds`: the documents on the request now. A line's "on v2" is left to its chip only when the
 *  chip can be drawn; for a document that is gone the words keep it. */
function readActivity(rows: RequestActivityRow[], r: RequestRow | undefined, docIds: Set<string>): Said[] {
  const requesterSide = [
    { userId: r?.submitter_user_id, email: r?.submitter_email },
    ...(r?.deal_team ?? [])
      .filter((p) => p.side !== 'legal')
      .map((p) => ({ userId: p.user_id, email: p.email })),
  ]
  return rows.map((row) => {
    const ref = row.doc_ref ? { docId: row.doc_ref.doc_id, v: row.doc_ref.v } : undefined
    const line = tidyLine(row.what ?? '', row.message_body ?? undefined, ref && docIds.has(ref.docId) ? ref : undefined)
    const who = row.who_label ?? 'Clavia'
    const isClavia = /^clavia$/i.test(who)
    const fromRequester = requesterSide.some((p) => samePerson({ userId: row.who_user_id, email: row.who_email }, p))
    // a counterparty who replied to an email is neither legal nor the requester's side
    const external = row.who_external === true
    return {
      id: row.id,
      who,
      whoId: row.who_user_id,
      isClavia,
      isLegal: isClavia || (!fromRequester && !external),
      what: line.what,
      body: line.body,
      kind: row.kind ?? 'event',
      at: row.at ?? 0,
      toName: row.to_name ?? undefined,
      via: row.via ?? undefined,
      portal: row.portal,
      subject: row.message_subject ?? undefined,
      rule: row.rule_text ?? undefined,
      links: row.links?.length ? row.links : undefined,
      mentions: row.mentions?.length ? row.mentions : undefined,
      external: external || undefined,
      email: row.email,
      ref,
      after: line.after,
      joined: row.joined,
    }
  })
}


/* ── an event on Activity: a face, who and what, when; what someone said underneath ── */
const quiet = (e: Said) => !SAID_KINDS.includes(e.kind) && !e.isClavia

/**
 * Whether two lines were written by the same person: by platform user id when both carry
 * one, so two colleagues who share a name are never read as one (LB-133); by name otherwise.
 */
const sameWriter = (a: Said, b: Said) => (a.whoId && b.whoId ? a.whoId === b.whoId : a.who === b.who)

/** Several people added (or taken off) by one person on one day read as one line. */
function gather(list: Said[]): Said[] {
  const out: Said[] = []
  for (const e of list) {
    const m = /^(added|removed) (.+?) (?:to|from) the deal team$/.exec(e.what)
    const p = out[out.length - 1]
    if (m && p?.team && sameWriter(p, e) && p.team.verb === m[1] && dayLabel(p.at) === dayLabel(e.at)) {
      p.team = { ...p.team, names: [...p.team.names, m[2]!] }
      continue
    }
    out.push(m ? { ...e, team: { verb: m[1]!, names: [m[2]!] } } : e)
  }
  return out
}

/* `Words` — the renderer for a line that names somebody — moved to `mentionWords.tsx` when the
   comments pane needed the same thing (LB-162). One renderer, one place. */

function Event({
  e,
  cont,
  last,
  fresh,
  time,
  ctx,
}: {
  e: Said
  cont: boolean
  last: boolean
  /** arrived while the page was open: it slides in once, as the prototype's `is-new` */
  fresh?: boolean
  time: string
  ctx: {
    me?: string
    first: string
    here: string
    go: (key: string) => void
    /** "Add as new version" under an email reply that came with a file; legal only */
    addVersion?: (e: Said, anchor: HTMLElement) => void
    adding?: boolean
    /** the title of a document on this request, for a line's "on v2" chip; none when it is gone */
    docTitle?: (docId: string) => string | undefined
    openRef?: (docId: string, v: number) => void
    /** Lift out into its own request, on a joined line: the assignee and legal admins only (LB-945) */
    liftOut?: (e: Said) => void
    /** the line being lifted out from this page, while the call runs */
    lifting?: string | null
    /** lines this page lifted out, by line id, with the new request's number, until the read catches up */
    liftedHere?: Record<string, string>
  }
}) {
  const said = SAID_KINDS.includes(e.kind)
  // an email reply: Legal Email | Check writes "replied: <the reply's first 400 characters>"
  const replied = e.kind === 'email' ? /^replied: ([\s\S]*)$/.exec(e.what) : null
  const mine = !!ctx.me && e.whoId === ctx.me
  const name = e.isClavia ? 'Clavia' : mine ? 'You' : e.who
  const fromThem = said && !mine && !e.isLegal
  const mv = !said && /^moved this to (.+)$/.exec(e.what)
  const what = said
    ? e.kind === 'reply'
      ? fromThem
        ? 'replied'
        : `wrote to ${e.toName ?? ctx.first}`
      : 'commented'
    : e.team
      ? `${e.team.verb} ${e.team.names.length === 1 ? e.team.names[0] : `${e.team.names.length} people`} ${e.team.verb === 'added' ? 'to' : 'from'} the deal team`
      : mv
        ? 'moved this to'
        : replied
          ? 'replied'
          : e.what
  const ch = channelByKey(e.via)
  // a status move draws the status's own glyph before its name, as the badge does (the
  // prototype's stage ring); a label the screen does not know is said without one
  // the finished status is recorded in its ladder's word, Answered, Sent or Signed (LB-324), and
  // each of the three draws the finished glyph; a stage move onto a notice's last rung is recorded
  // as the rung's own name, Notice Sent, and draws it too
  const moved = mv
    ? (Object.keys(STATUS_STYLE) as (keyof typeof STATUS_STYLE)[]).find(
        (k) =>
          labelOf(REQUEST_STATUS_LABEL, k) === mv[1] || (k === 'done' && ['Answered', 'Sent', 'Notice Sent'].includes(mv[1] ?? '')),
      )
    : undefined
  const refTitle = e.ref ? ctx.docTitle?.(e.ref.docId) : undefined
  const kind = said ? e.kind : e.team ? 'team' : mv ? 'status' : e.isClavia ? 'clavia' : e.kind
  return (
    // `data-anchor` is the row id "Show earlier activity" keeps the reader on (scrollAnchor.ts)
    <div className={`rqx${fresh ? ' is-new' : ''}${cont ? ' is-cont' : ''}${last ? ' is-last' : ''}${said ? ' is-said' : ''} is-${kind}`} data-anchor={e.id}>
      <span className="rqx-face">
        {cont ? (
          <span className="rqx-pip" />
        ) : e.isClavia ? (
          <span className="rqx-av rqx-av--clavia">
            <ClaviaQuill tone="paper" className="rqx-q" />
          </span>
        ) : (
          <Face name={e.who} className="rqx-av" />
        )}
      </span>
      <div className="rqx-b">
        <div className="rqx-h">
          <span className="rqx-who">{name}</span>
          {e.external && <span className="rqx-ext">External</span>} <span className="rqx-what">{what}</span>
          {ch ? <img className="rqx-via" src={ch.logo} alt="" /> : e.via ? <span className="rqx-what"> via {e.via}</span> : null}
          {mv && (
            <span className="rqx-stage">
              {moved && <span className="rqx-stage-ic" style={{ color: STATUS_STYLE[moved].color }} dangerouslySetInnerHTML={{ __html: STATUS_STYLE[moved].svg }} />}
              {mv[1]}
            </span>
          )}
          {e.team && e.team.names.length > 1 && (
            <span className="rqx-faces" title={e.team.names.join(', ')}>
              {e.team.names.slice(0, 5).map((n) => (
                <Face key={n} name={n} className="rqx-fc" />
              ))}
            </span>
          )}
          {e.ref && refTitle && (
            <button className="rqp-ref" type="button" title="Open on the right" onClick={() => ctx.openRef?.(e.ref!.docId, e.ref!.v)}>
              <span className="rqp-ver-v">v{e.ref.v}</span>
              <span className="rqp-ref-t">{refTitle}</span>
            </button>
          )}
          {e.after && <span className="rqx-what">{e.after}</span>}
          {e.links && (
            <span className="rqx-links">
              {e.links.map((id, i) => (
                <Fragment key={id}>
                  {i > 0 && <span className="rqx-links-sep">·</span>}
                  {id === ctx.here ? (
                    <span className="rqx-link is-here">{id} (this one)</span>
                  ) : (
                    <button className="rqx-link" type="button" onClick={() => ctx.go(id)}>
                      {id}
                    </button>
                  )}
                </Fragment>
              ))}
            </span>
          )}
          <span className="rqx-time">{time}</span>
        </div>
        {said ? (
          <div className={`rqx-t${e.kind === 'note' ? ' is-note' : fromThem ? ' is-them' : ''}`}>
            <Words text={e.body || e.what} mentions={e.mentions} />
          </div>
        ) : replied ? (
          <div className="rqx-t is-them">{replied[1]}</div>
        ) : e.subject || e.body ? (
          <div className="rqx-t is-them rqx-msg">
            {e.subject && <div className="rqx-msg-s">{e.subject}</div>}
            {e.body}
          </div>
        ) : null}
        {e.rule && <span className="rqx-rule">{e.rule}</span>}
        {e.joined && <JoinedLine e={e} ctx={ctx} />}
        {replied && e.email?.has_attachments && e.email.message_id && ctx.addVersion && (
          <button className="pb-btn rqx-addver" type="button" disabled={ctx.adding} onClick={(ev) => ctx.addVersion?.(e, ev.currentTarget)}>
            Add as new version
          </button>
        )}
      </div>
    </div>
  )
}

/**
 * Under a second ask Clavia joined to this request (legal-request.join-channel-ask, LB-944): a
 * label saying so, then where it stands with Lift out (legal-request.lift-out-joined-ask, LB-945).
 * Lift out shows only on a line not lifted out yet, to those `ctx.liftOut` is given to (the
 * assignee and legal admins; the server checks again). `lifted_to` is `'pending'` while a lift
 * runs, from this page or another; once done the line names the new request and offers nothing.
 */
function JoinedLine({ e, ctx }: { e: Said; ctx: Parameters<typeof Event>[0]['ctx'] }) {
  const j = e.joined!
  const ch = channelByKey(j.channel)
  // a lift this page just made counts as done before the activity read brings `lifted_to` back,
  // so the button never shows again in between
  const here = ctx.liftedHere?.[e.id]
  const pending = ctx.lifting === e.id || (here === undefined && j.lifted_to === 'pending')
  const lifted = !pending && (!!j.lifted_to || here !== undefined)
  const number = j.lifted_number || here
  return (
    <div className="rqx-joined">
      <span className="rqx-ext">{joinedLabel(ch?.name)}</span>
      {pending ? (
        <span className="rqx-what">Lifting out…</span>
      ) : lifted ? (
        number ? (
          <span className="rqx-what">
            Lifted out as{' '}
            <button className="rqx-link" type="button" onClick={() => ctx.go(number)}>
              {number}
            </button>
          </span>
        ) : (
          <span className="rqx-what">Lifted out into its own request</span>
        )
      ) : ctx.liftOut ? (
        <button className="pb-btn rqx-addver" type="button" disabled={!!ctx.lifting} onClick={() => ctx.liftOut?.(e)}>
          Lift out into its own request
        </button>
      ) : null}
    </div>
  )
}

/**
 * The thread, newest first. In full (Activity) it is said day by day, the line broken only
 * between days; `recent` (Overview) is the newest five with no day headings and each time
 * said in full.
 */
function ActivityList({ events, ctx, recent }: { events: Said[]; ctx: Parameters<typeof Event>[0]['ctx']; recent?: boolean }) {
  // newest first for reading, from a list the SERVER ordered by (at, id)
  const all = gather([...events].reverse())
  const list = recent ? all.slice(0, 5) : all
  // What was here when the thread was first drawn, and the newest moment it reached. A line
  // newer than that is one that just happened, and slides in; an earlier page that "Show
  // earlier activity" brings in is older, so it does not.
  const seen = useRef<{ ids: Set<string>; newest: number } | null>(null)
  if (!seen.current && events.length) seen.current = { ids: new Set(events.map((e) => e.id)), newest: Math.max(...events.map((e) => e.at ?? 0)) }
  const isFresh = (e: Said) => !!seen.current && !seen.current.ids.has(e.id) && (e.at ?? 0) > seen.current.newest
  return (
    <div className={`rqa${recent ? ' rqv-acts' : ''}`}>
      {list.map((e, i) => {
        const day = dayLabel(e.at)
        const prev = list[i - 1]
        const next = list[i + 1]
        const newDay = !recent && (!prev || dayLabel(prev.at) !== day)
        const cont = !!prev && !newDay && sameWriter(prev, e) && quiet(prev) && quiet(e)
        const last = recent ? !next : !next || dayLabel(next.at) !== day
        const time = !e.at ? '' : recent ? pbWhen(new Date(e.at).toISOString()) : hm(e.at)
        return (
          <Fragment key={e.id}>
            {newDay && <div className="rqa-day">{day}</div>}
            <Event e={e} cont={cont} last={last} fresh={isFresh(e)} time={time} ctx={ctx} />
          </Fragment>
        )
      })}
    </div>
  )
}

/* ── a document row: its tile, name and when, the version (a click lists the others), ⋯ ── */
function DocRow({
  d,
  cpName,
  on,
  shown,
  openComments,
  onOpen,
  onComments,
  onVersions,
  onMore,
  signing,
  onChangeSigner,
  onPauseHelp,
  busy = null,
}: {
  d: IntakeDocument
  cpName: string | null
  on: boolean
  /** its threads that are not resolved, counted as the pane's badge counts them (`unresolvedComments`) */
  openComments: number
  /** the version on screen for the open document, its latest for any other (the reference's docRow): the pill says it */
  shown: number
  onOpen: () => void
  /** opens the document with its comments beside it */
  onComments: () => void
  onVersions: (anchor: HTMLElement) => void
  onMore: (anchor: HTMLElement) => void
  /** its newest envelope's chip, signers and warnings (LB-540), or null when none is shown */
  signing: DocSigning | null
  /** Change signer for a bounced signer, by their place in the envelope; absent for anyone else */
  onChangeSigner?: (signer: number) => void
  /** LB-561: reopens the Word sync paused popup from the row's band; absent for anyone who may not open it in Word */
  onPauseHelp?: () => void
  /** a comparison being made as its next version: the line says so, with the ring turning */
  busy?: string | null
}) {
  const v = d.versions[d.versions.length - 1]
  const when = v ? pbWhen(v.when) : null
  // LB-561: one line per version open in Word, and a band per paused one (./wordSessions)
  const word = wordLines(
    d.wordSessions ?? [],
    v?.n ?? d.versions.length,
    (n) => `v${Math.max(0, d.versions.findIndex((x) => (x.n ?? 0) === n)) + 1}`,
    (ms) => pbWhen(new Date(ms).toISOString()),
  )
  const editing = word.filter((l) => !l.paused)
  return (
    <div
      className={`rqp-dc${on ? ' is-on' : ''}${busy ? ' is-busy' : ''}`}
      role="button"
      tabIndex={0}
      data-doc={d.id}
      aria-busy={busy ? true : undefined}
      onClick={onOpen}
      onKeyDown={(e) => {
        // the row's own key only: Enter on a button inside it (comments, version, ⋯) is that
        // button's press, which preventDefault here would swallow
        if (e.target !== e.currentTarget) return
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen()
        }
      }}
    >
      <Tile kind="file" ext={extOf(v?.file || d.title)} />
      <span className="rqp-person-t" title={titleOf(d)}>
        <span className="rqp-pc-n">{shortTitle(d, cpName)}</span>
        <span className="rqp-pc-r" title={editing.find((l) => l.error)?.error}>
          {busy
            ? busy
            : editing.length
            ? // Open in Word's SharePoint files are live: Word's changes come back on their own, unless
              // the sync says they cannot (LB-493: its reason is the tooltip); one line per version (LB-561)
              editing.map((l, i) => (
                <span key={l.version}>
                  {i > 0 && <br />}
                  {l.text}
                </span>
              ))
            : when
              ? /,/.test(when)
                ? when
                : `${when}, ${hm(new Date(v!.when).getTime())}`
              : 'No version yet'}
        </span>
        {/* LB-561: a Word file whose sync is paused on the workspace's expired SharePoint sign-in:
            "Word sync paused", whose action reopens the popup (legal-document.reconnect-editor) */}
        {word
          .filter((l) => l.paused)
          .map((l) => (
            <span key={`word-${l.version}`} className="rqp-dc-warn" role="note">
              <span className="rqp-dc-warn-t">{l.text}</span>
              {onPauseHelp && (
                <button
                  className="rqp-dc-warn-act"
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    onPauseHelp()
                  }}
                >
                  {WORD_PAUSED_BAND_ACT}
                </button>
              )}
            </span>
          ))}
        {/* THE ROW'S SIGNING WARNINGS (LB-540): a bounced email, with Change signer for the assignee
            or a legal admin (legal-request.r.a-bounce-tells-the-assignee-and-offers-change-signer),
            an envelope changed inside DocuSign, a decline or an expiry */}
        {signing?.warnings.map((w, i) => (
          <span key={i} className="rqp-dc-warn" role="note">
            <span className="rqp-dc-warn-t">{w.line}</span>
            {w.changeSigner != null && onChangeSigner && (
              <button
                className="rqp-dc-warn-act"
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onChangeSigner(w.changeSigner!)
                }}
              >
                Change signer
              </button>
            )}
          </span>
        ))}
      </span>
      {/* THE SIGNING CHIP (LB-540): Out for signature, 1 of 2 signed / Signed / Expired, with each
          signer, their side and where they stand on hover */}
      {signing?.chip && (
        <Tip label={signing.signers.join('\n')} lines>
          <span className={`rqg-chip rqp-dc-sign is-${signing.chip.tone}`} tabIndex={0} aria-label={`${signing.chip.label}. ${signing.signers.join('. ')}`}>
            {signing.chip.label}
          </span>
        </Tip>
      )}
      {/* the row is a button, so its line already says it to a screen reader; the ring is only seen */}
      {busy && <span className="rqp-dc-ring" aria-hidden="true" />}
      {/* its open comments, left of the version, as the prototype's docRow draws them (LB-439);
          a click opens the document with them beside it */}
      {openComments > 0 && (
        <Tip label={plural(openComments, 'open comment')}>
          <button
            className="rqp-dc-cmt is-ic"
            type="button"
            aria-label={`${plural(openComments, 'open comment')} on ${d.title}`}
            onClick={(e) => {
              e.stopPropagation()
              onComments()
            }}
          >
            <span className="rqp-dc-cmt-ic">
              <S d={ROW_CMT_D} vb="0 0 24 24" w={1.6} size={16} />
            </span>
            {openComments}
          </button>
        </Tip>
      )}
      {d.versions.length > 0 && (
        <button
          className="rqp-dc-ver"
          type="button"
          aria-haspopup="menu"
          aria-label={`Versions of ${d.title}`}
          onClick={(e) => {
            e.stopPropagation()
            onVersions(e.currentTarget)
          }}
        >
          v{shown + 1}
          <span className="rqp-dc-chev">
            <I d={DOWN} size={12} />
          </span>
        </button>
      )}
      <button
        className="br-dots rqp-dc-dots"
        type="button"
        aria-label={`More for ${d.title}`}
        onClick={(e) => {
          e.stopPropagation()
          onMore(e.currentTarget)
        }}
      >
        {DOTS}
      </button>
    </div>
  )
}

/** Compare in the version menu and the document's ⋯ menu (LB-194). `Legal Document | Compare`
 *  reads both sides' text through `/api/doc`, which orbit UAT serves since 2026-11-03 (LB-76). */
const COMPARE_IN_VERSION_MENU = true
/** Review v{n} as {side}’s Changes in the version menu: hidden until compare is available
 *  (asked 2026-11-02). It needs both versions' text, which only a compare can give today. */
const REVIEW_IN_VERSION_MENU = false
const EYE13 = (
  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)
const COMPARE13 = (
  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3" />
  </svg>
)

// How long a fold keeps what it folds away mounted: `--rqp-fold` in clavia.css (340ms) plus a frame.
const FOLD_MS = 360
/** How long the editor's reports of someone else's change are gathered into one documents read (LB-580): a sync round and a little. */
const REMOTE_DOCS_WAIT_MS = 3000

export default function RequestPage() {
  const { requestId } = useParams()
  const navigate = useNavigate()
  // BACK TO THE LIST IT WAS OPENED FROM (LB-898): the Intake list hands over its address, so
  // ← Intake keeps the view, filters and search (legal-request.r.the-intake-list-loads-in-three-reads).
  // A request opened from a link, a new tab or a chat has none, and goes back to plain /intake.
  // Every move that stays on the request carries it (`wayBack`): a move with no state wipes it.
  const from = listFrom(useLocation().state)
  const backToList = backAddress({ from })
  const wayBack = useMemo(() => keepFrom({ from }), [from])
  const people = usePeople()
  // a platform user id's name, for the names on the paragraphs of an open document (LB-507)
  const nameOf = useCallback((userId: string) => personName(people, userId), [people])
  // the Legal or Admin app role: Open in Word is theirs only (legal-document.open-in-editor.r.who-may)
  const signedIn = useSignedInUser()
  const legal = isLegalUser(signedIn)
  const refreshNow = useRefresh()
  // the editor's parts, fetched as the page opens when DOCUMENT_EDITING is on, so the editor draws
  // in the same render as the page around it (./editorParts); nothing with the switch off
  useEffect(() => {
    void preloadEditorParts()
  }, [])
  // one documents read per upload (LB-580, ./remoteDocs): the editor's reports of someone else's
  // change are gathered into one read, and the page's own read answers those that came with it
  const ownDocWork = useRef(false)
  const remote = useRef<RemoteDocs | null>(null)
  remote.current ??= remoteDocs({
    wait: REMOTE_DOCS_WAIT_MS,
    busy: () => ownDocWork.current,
    read: () => void refreshNow(ENTITY.legalDocument),
  })
  useEffect(() => () => remote.current?.stop(), [])
  const refresh = useCallback(
    (...objects: string[]) => {
      if (objects.includes(ENTITY.legalDocument)) remote.current?.asked()
      return refreshNow(...objects)
    },
    [refreshNow],
  )
  const onRemoteChange = useCallback(() => remote.current?.report(), [])
  const forgetFailed = useForgetFailed()
  // the status control's own move, with its guards and toast
  const { move } = useStatusMove()

  // A key is read in any case, as Atlas reads lb-176 as LB-176 (LB-176): /intake/rq-1138 opens
  // RQ-1138, and the address is put back in the form the app links to.
  const requestKey = requestId && /^[a-z]+-\d+$/i.test(requestId) ? requestId.toUpperCase() : requestId
  useEffect(() => {
    if (requestKey && requestKey !== requestId)
      navigate({ pathname: `/intake/${requestKey}`, search: window.location.search }, { replace: true, state: wayBack })
  }, [requestKey, requestId, navigate, wayBack])
  const { data: found, loading, error } = useRequest(requestKey)
  const r = found?.[0]

  // THE SIDE PICKS THE VIEW (LB-442, legal-request.r.roles-widen-who-may-read): the Legal side
  // (the Legal access role, `legalAccess`) gets this legal view, Non-Legal the requester view.
  // Anyone not on the Legal side is sent there, and
  // nothing of this page is drawn for them meanwhile (see the loader below). The server's reads
  // are the boundary; this only decides which view a person is shown.
  // A failed session read is an error, not Non-Legal: nobody is sent away on it (`requestView`).
  const view = requestView(signedIn)
  const legalView = view === 'legal'
  const whoUnknown = view === 'unknown'
  const toRequesterView = view === 'requester' && !!requestKey
  useEffect(() => {
    if (toRequesterView) navigate(`/intake/${requestKey}/requester`, { replace: true, state: wayBack })
  }, [toRequesterView, requestKey, navigate, wayBack])

  // LB-342: the read's error is read too. A refused or failed documents read is not "No
  // documents yet" — see `docsView`.
  const { data: readDocRows, loading: docsLoading, error: docsError, refetch: refetchDocs } = useRequestDocuments(r?.id)
  // a document whose delete answered is gone at once, whatever the next read says (LB-1020, ./deletedDocs)
  const [deletedDocIds, setDeletedDocIds] = useState<ReadonlySet<string>>(() => new Set())
  const docRows = useMemo(() => withoutDeleted(readDocRows, deletedDocIds), [readDocRows, deletedDocIds])
  const docsShown = docsView({ loading: docsLoading, error: docsError, rows: docRows })
  const { data: versionRows } = useDocumentVersions(docRows)
  // How far back the thread has been asked for. 1 is the most recent page; each press of
  // "Show earlier" asks the server for one more page of history. See `useRequestActivity` —
  // it reads newest-first and reverses, so growing this reaches BACKWARDS in time and the
  // newest entry is always on screen.
  const [activityPages, setActivityPages] = useState(1)
  const {
    data: activityRows,
    loading: activityLoading,
    error: activityError,
    hasMore: moreActivity,
    refetch: refetchActivity,
  } = useRequestActivity(r?.id, activityPages)
  // Comments on this request's documents (LB-162). ONE read for the whole request, not one
  // per document or per version: the pane's "On other versions" group is by definition the
  // threads on versions nobody is looking at, so a narrower read could not produce it.
  const { data: commentRows, loading: commentsLoading, error: commentsError } = useRequestComments(r?.id)

  const { addNote, isPending: posting } = useAddRequestNote()
  const { addDocument, isPending: addingDoc } = useAddLegalDocument()
  const upload = useIntakeUpload('intake-request-page-documents')

  // Add-a-stakeholder (LB-92). `Legal Intake | Change Deal Team` identifies a person by
  // PLATFORM user id, and every user of the app has one — see `teamCandidates`. Picked from
  // the same mx-ap popover Clavia's prototype opens off its own "Add a stakeholder" pill
  // (proto:src/modules-work.js:2349-2358). No title or side is sent: nothing of the app's
  // own says what a user does, so the automation's default (`business`) stands.
  const { changeDealTeam, isPending: teamPending } = useChangeDealTeam()
  const addTeam = useMenuAnchor()
  const { isPending: assigning } = useAssign()

  // One call at a time per control (LB-127, dec.2026-10-29.one-call-at-a-time-per-control, and
  // for the composer dec.2026-10-29.one-send-is-one-row): each control keeps its own busy state,
  // and its handler goes through a gate set before the call starts, so a second press while the
  // first call runs is dropped rather than sent. Declared here, above the early returns.
  const teamGate = useOneAtATime()
  const sayGate = useOneAtATime()
  const msgGate = useOneAtATime()

  // THE COMPOSER SQUARES OFF ONCE IT GROWS. Its radius is a full pill, which is right for the
  // one line it usually is and wrong the moment it is three — the ends balloon. No selector
  // can ask "is this taller than a line", because the box grows by `field-sizing: content`
  // and `:has()` matches structure, not size, so the measurement is made here.
  const [tallBox, setTallBox] = useState(false)
  const deleteGate = useOneAtATime()

  // DELETE (legal-request.delete, dec.2026-10-28.delete-is-a-hard-delete). The dialog's open
  // state lives HERE, not in the menu's item array: `PopMenu` unmounts on select, so a dialog
  // owned by the item would be torn down in the same tick it was asked for.
  const { deleteRequest, isPending: deleting } = useDeleteRequest()
  const [confirmDelete, setConfirmDelete] = useState(false)

  // MESSAGE THE REQUESTER (LB-177). The composer's open state and its words live HERE for the
  // same reason the delete dialog's do: `PopMenu` unmounts on select, so anything the item
  // owned would be torn down in the tick it was asked for.
  const [msgOpen, setMsgOpen] = useState(false)
  const [msg, setMsg] = useState('')

  // DOCUMENT MENU (LB-134): rename, a new version, and a delete that asks first and is permanent (LB-329).
  const { changeDocument, isPending: changingDoc } = useChangeDocument()
  const docGate = useOneAtATime()
  // Try again on a wait's red step: one press, one call (dec.2026-10-29.one-call-at-a-time-per-control)
  const addGate = useOneAtATime()
  // PM ruling 2 of 2026-11-09: a version stored before every version was editable gets its own doc
  // before its first edit or open for editing (`op: "ownDoc"`), once, however it is reached (./ownVersionDoc)
  const versionDocs = useVersionDocs()
  // Download and Open in Word, one Word file at a time (dec.2026-10-29.one-call-at-a-time-per-control)
  const { download, openWord, busy: wordBusy } = useDocumentFiles(versionDocs.ensure, requestKey ?? '')
  const [confirmDeleteDoc, setConfirmDeleteDoc] = useState<IntakeDocument | null>(null)
  // THE ONE RENAME renames the version on show, never the document's title (LB-348): QA's
  // answer, and the prototype's renameVersion. Held here because the ⋯ menu that opened it has
  // unmounted by then — `PopMenu` closes on select.
  const [renameVer, setRenameVer] = useState<{ d: IntakeDocument; n: number; name: string } | null>(null)
  // Which document a picked file becomes the next version OF. One hidden input is shared by
  // every row rather than one per row, so the count does not grow with the document list.
  // The document a picked file becomes the next version of. Both ways in (the ⋯ menu and the
  // version menu) are Upload a New Version, whose dialog names the version and says whose paper
  // it is before anything is uploaded (LB-319)
  const newVersionFor = useRef<{ d: IntakeDocument } | null>(null)
  // the file picked for Upload a New Version, while its dialog is open
  const [versionUp, setVersionUp] = useState<{ d: IntakeDocument; file: File } | null>(null)
  // COMPARE (LB-194), behind COMPARE_IN_VERSION_MENU: the side the dialog opens on, while open
  const [compareFrom, setCompareFrom] = useState<Side | null>(null)
  const { compareDocuments } = useCompareDocuments()
  const compareGate = useOneAtATime()
  // THE COMPARE BEING MADE (LB-481), from the press to the answer: a pending row in the lists,
  // and the steps card in the pane when the pane showed a version as it began (`pane`, as
  // docId:place). Kept with its request, as this page is not drawn again for another request.
  // LB-559: `run` is the card's steps; a failure keeps the card, red, with Try again (`retry`)
  // when it is on show, and the hold after the answer ticks every step before it goes.
  const [comparing, setComparing] = useState<{ requestId: string; work: CompareWork; pane: string | null; run: WorkRun; retry: () => void } | null>(null)
  // whether a wait's card is on screen as its call ends: a failure the person cannot see is a
  // toast, as before; one on show turns the card's step red (LB-559, PM question 2)
  const compareShown = useRef(false)
  // the document work this page runs itself, whose own read follows it (LB-580, ./remoteDocs). A
  // comparison counts while it runs, not while its failed or finished card is still on show.
  const docWork = addingDoc || changingDoc || (!!comparing && !comparing.run.failed && !comparing.run.done)
  ownDocWork.current = docWork
  const hadDocWork = useRef(false)
  useEffect(() => {
    if (!hadDocWork.current && docWork) remote.current?.workStarted()
    if (hadDocWork.current && !docWork) remote.current?.workEnded()
    hadDocWork.current = docWork
  }, [docWork])
  const comparingRun = useRef<WorkRun | null>(null)
  // A FILE PUT ON THE REQUEST AS A NEW DOCUMENT (LB-559): its working card stands in the pane
  // while the pane is open, as the prototype's takeFile does; with the pane shut the Upload
  // control's own words say it, and a failure is a toast.
  const [adding, setAdding] = useState<{ requestId: string; work: Work; run: WorkRun; retry?: () => void; drop?: () => void } | null>(null)
  const addingShown = useRef(false)
  // the hold after an answer, cleared if the page goes first, so no card outlives the page
  const holds = useRef<Set<ReturnType<typeof setTimeout>>>(new Set())
  useEffect(() => {
    const live = holds.current
    return () => live.forEach(clearTimeout)
  }, [])
  const later = useCallback((fn: () => void, ms: number) => {
    const t = setTimeout(() => {
      holds.current.delete(t)
      fn()
    }, ms)
    holds.current.add(t)
  }, [])
  const newVersionInput = useRef<HTMLInputElement>(null)
  // Review as their changes: the rounds made on this page, by document, the one open, and the
  // decisions on its points (by `docId:v`). On the page only — where a round is stored is a
  // data-shape decision not made yet, so leaving the request drops them (reviewRound.ts)
  const [rounds, setRounds] = useState<Record<string, Round[]>>({})
  const [openRound, setOpenRound] = useState<{ docId: string; v: number } | null>(null)
  const [decisions, setDecisions] = useState<Record<string, Record<number, Decision>>>({})
  // WHO SEES DELETE: a legal admin, or the person the request is assigned to whatever their level,
  // and nobody else sees it (legal-request.delete.r.only-a-legal-admin-may-delete,
  // dec.2026-11-23.the-assignee-may-delete-the-request-assigned-to-them). `Legal Intake | Delete Request`
  // refuses everyone else, with the same test.
  const mayDelete = isLegalAdmin(signedIn) || (!!r?.assignee_user_id && r.assignee_user_id === followerId(people.me))

  /*
   * THE AI SUMMARY BOX (LB-129, LB-174) IS THE SERVER'S. `Legal Intake | Request Summary`
   * writes the intro, the points and the stored gist for the signed-in reader, and re-runs
   * whenever the page re-reads the request, its thread or its documents after a change.
   * Nothing in the box is composed here.
   *
   * THE GIST is the one model-written line. `Legal Intake | Refresh Summary` rewrites it, and
   * is called at most ONCE PER OPEN, and only when Request Summary says the stored line is
   * stale (`gistStale`, the server's one rule for it). Never again after an edit in the same
   * visit: the facts are redrawn by Request Summary alone, and each Refresh writes the request.
   *
   * KEYED BY REQUEST ID RATHER THAN CLEARED, because `/intake/:requestId` keeps this component
   * instance when only the param moves. Storing the id the line came from means a reply that
   * arrives after the reader has moved on cannot show up under a different request.
   */
  const { summary, fetching: summaryFetching, failed: summaryFailed, refused: summaryRefused, refetch: refetchSummary } = useRequestSummary(r?.id)
  const { refreshSummary } = useRefreshSummary()
  const [gist, setGist] = useState<{ id: string; text: string; at?: number } | null>(null)
  // which request has been DECIDED: on the first FRESH summary that comes for it (never a cached
  // one still being re-read), stale or not. A later answer that turns stale (after a note in
  // this visit) must not ask again.
  const gistDecided = useRef<string | null>(null)
  const gistStale = summary?.gistStale === true

  useEffect(() => {
    const id = r?.id
    if (!id || !summary || summaryFetching || gistDecided.current === id) return
    gistDecided.current = id
    if (!gistStale) return
    // NOT cancelled on cleanup: under StrictMode the effect runs twice, and a cleanup that
    // dropped the first reply would leave the second run short-circuited by the ref above,
    // so the line would never arrive in development. A late reply is already harmless
    // because it carries the id it was asked for.
    void refreshSummary({ id })
      .then((res) => {
        if (res.gist) setGist({ id, text: res.gist, at: res.gistAt ?? undefined })
        // the cached summary still says stale with the old line: read it again, so a later
        // visit to this request neither shows the old line nor asks a second time
        void refetchSummary()
      })
      // A REFUSAL IS NOT AN ERROR HERE. `busy`, `fresh`, `failed` and `not_found` all carry
      // the stored line, which Request Summary already gave.
      .catch(() => {})
  }, [r?.id, summary, summaryFetching, gistStale, refreshSummary, refetchSummary])

  // THE DELETE DIALOG CLOSES WHEN THE REQUEST CHANGES. `/intake/:requestId` keeps
  // this component instance when only the param moves, so a dialog opened for one request
  // would still be standing over the next one — reading its key, and deleting it. Closing it
  // means a navigation under an open dialog loses the press, which is the right way to lose.
  useEffect(() => setConfirmDelete(false), [r?.id])

  // AND THE DOCUMENT POPOVERS, for the same reason. `/intake/:requestId` keeps this component
  // instance when only the param moves, so a rename left open over one request would still be
  // standing over the next — naming a document that belongs to a different request, and
  // writing to it. Closing them loses the press, which is the right way to lose it.
  //
  // AND THE MESSAGE COMPOSER, WORDS AND ALL. It is addressed to one named person: words
  // written to the requester of RQ-1041, left in the box while the reader moved to RQ-1052,
  // would post to a different person under a different request. The draft goes with it.
  //
  // AND THE ACTIVITY BOX, for the same reason (LB-133): its words, the people picked for it
  // belong to the request they were written on. Enter on
  // RQ-1052 must never post what was typed on RQ-1041. How far back the thread was opened
  // belongs to that request too, so the next one starts at its newest page.
  useEffect(() => {
    setConfirmDeleteDoc(null)
    setRenameVer(null)
    setMsgOpen(false)
    setMsg('')
    setNote('')
    setPicked([])
    setMentionAt(null)
    setAddFirst(null)
    setActivityPages(1)
    setEarlierFailed(false)
    anchorRef.current = null
  }, [r?.id])


  /**
   * Who can be offered as a stakeholder.
   *
   * The app's users, by platform user id — the id `Change Deal Team` takes.
   *
   * Anyone already on the deal team is dropped: an `add` on someone already there is not
   * something this screen should be asking for.
   *
   * DECLARED HERE, above the loading and not-found returns, because it is a hook and the
   * order hooks run in cannot depend on a branch. `r` is read with `?.` for the same reason.
   */
  const teamCandidates = useMemo(() => {
    const already = new Set((r?.deal_team ?? []).flatMap((p) => (p.user_id ? [p.user_id] : [])))
    return people.users.filter((u) => !already.has(u.id))
  }, [people.users, r?.deal_team])

  // DELETE, the hard one. There is no undo, so the dialog below is the only thing between a
  // press and permanent loss — `deleteOnce` is never called straight from the menu item.
  // THE ID AND KEY ARE PINNED BY THE CALLER, not read inside. `runDelete` takes what the
  // dialog was showing when it was answered, so even if `r` moved between the press and the
  // call there is no way to delete a request other than the one named on screen. The effect
  // above closes the dialog on such a move, so this is the second of two guards, not the only
  // one — but a permanent delete is worth both.
  const runDelete = (target: { id: string; key: string }) =>
    deleteGate.run(() => deleteOnce(target))

  const deleteOnce = async (target: { id: string; key: string }) => {
    if (deleting) return
    const key = target.key
    try {
      await deleteRequest({ id: target.id })
      // The request is GONE, so there is nothing on this screen left to show. Navigate before
      // refreshing: `useRequest` keys on the number alone, so staying would re-render a request
      // that no longer exists until the refetch failed. No Undo: the delete is permanent.
      navigate(backToList)
      refresh(ENTITY.legalRequest, ENTITY.legalActivity, ENTITY.legalDocument)
      toast.success(`${key} is deleted.`)
    } catch (failure) {
      // The automation's own words, deliberately. A refusal names the contract that blocks it
      // or says the caller may not delete; a part-way failure says what has already gone for
      // good. A generic message would hide both.
      toast.error(failureMessage(failure, `${key} could not be deleted.`))
    }
  }

  /** Rename ONE version's name — `version` is 1-based and sending it at all is what switches
   *  the automation from renaming the document's title to renaming that version (LB-130).
   *  Worth having because version names are machine-written: "Our revision",
   *  "<Counterparty>'s markup". The automation composes them, so relabelling is the only way
   *  to say what a version actually is. */
  const doRenameVersion = (d: IntakeDocument, n: number, name: string) =>
    docGate.run(async () => {
      try {
        await changeDocument({ documentId: d.id, op: 'rename', version: n, name })
        refresh(ENTITY.legalDocument, ENTITY.legalActivity)
        toast.success(`v${n} is now “${name}”`)
      } catch (failure) {
        toast.error(failureMessage(failure, `v${n} could not be renamed.`))
      }
    })

  /**
   * Delete a document, once `confirmDeleteDoc` has asked (LB-329). The server's delete is
   * permanent and refuses `op: 'restore'` (legal-document.delete.r.nothing-brings-a-deleted-document-back),
   * so the toast offers no Undo.
   */
  const doDeleteDoc = (d: IntakeDocument) =>
    docGate.run(async () => {
      const title = d.title || 'This document'
      try {
        await changeDocument({ documentId: d.id, op: 'delete' })
        setDeletedDocIds((ids) => new Set(ids).add(d.id))
        // the request too: the delete clears its main document when it named this one
        refresh(ENTITY.legalDocument, ENTITY.legalActivity, ENTITY.legalComment, ENTITY.legalRequest)
        toast.success(`${title} deleted`)
      } catch (failure) {
        toast.error(failureMessage(failure, `${title} could not be deleted.`))
      }
    })

  /** A picked file becomes the NEXT VERSION of `newVersionFor`, not a new document — that is
   *  the whole difference between this and the tab's "Upload a document", and it is the
   *  `documentId` on the call that decides it. */
  const addNewVersion = async (picked: File[]) => {
    const target = newVersionFor.current
    newVersionFor.current = null
    if (!r || !target || !picked.length) return
    // LB-192: a new version is a Word .docx too; anything else is named and never uploaded
    const { ok: docx, message: refusedDocx } = splitDocx(picked)
    if (refusedDocx) toast.error(refusedDocx)
    if (!docx.length) return
    // Upload a New Version names the version first, in its dialog; one file is one version
    setVersionUp({ d: target.d, file: docx[0]! })
  }

  /** Upload the file and add it as the next version of `d` (Legal Document | Add); a comment
   *  from the Upload a New Version dialog goes on that version in Activity. LB-342: a failed
   *  upload or a refused Add throws its reason, which keeps the dialog open with the typed name
   *  and comment. LB-559: `reached(1)` once the file is up, and a Try again after a refused Add
   *  adds the file already uploaded, not a second upload. */
  const versionUploaded = useRef<{ file: File; up: UploadedFile } | null>(null)
  const uploadVersion = async (
    d: IntakeDocument,
    file: File,
    v: { whose: 'ours' | 'theirs'; name?: string; comment?: string },
    reached: (step: number) => void,
  ): Promise<void> => {
    if (!r) throw new Error('This request is no longer open.')
    const { whose } = v
    let f = versionUploaded.current?.file === file ? versionUploaded.current.up : null
    if (!f) {
      let results
      try {
        results = await upload.addFiles([file])
      } catch (failure) {
        throw new Error(failureMessage(failure, 'That file could not be uploaded.'))
      }
      const up = results[0]
      if (!up || up.status !== 'success' || !up.url) {
        if (up) upload.removeFile(up.id)
        throw new Error(uploadWhy(up?.error))
      }
      // named as the person named the file, not with the uploader's "_" for each space (LB-1305)
      f = { ...up, name: file.name }
      versionUploaded.current = { file, up: f }
    }
    reached(1)
    let added
    try {
      added = await addDocument({ documentId: d.id, file: toLegalFile(f), whose, name: v.name || undefined })
    } catch (failure) {
      throw new Error(failureMessage(failure, 'Legal Document | Add did not finish.'))
    } finally {
      // An uploaded .docx's own comments are stored before Add Document answers, so they are
      // read again too — or the pane says "No comments yet" until a reload.
      refresh(ENTITY.legalDocument, ENTITY.legalActivity, ENTITY.legalRequest, ENTITY.legalComment)
    }
    versionUploaded.current = null
    upload.removeFile(f.id)
    toast.success(`${f.name} is now the latest version of ${d.title ?? 'this document'}`)
    // the comment goes on the version the automation wrote, as it numbered it
    if (v.comment && added.versionN != null) {
      try {
        await addNote({ id: r.id, kind: 'note', text: v.comment, ref: { docId: d.id, v: added.versionN } })
      } catch (failure) {
        toast.error(failureMessage(failure, 'The version is in, but its comment could not be posted.'))
      }
    }
  }

  /** Compare from a document's menu: with fewer than two versions to pick from, the
   *  reference's sentence instead of a dialog that has nothing to offer. */
  const openCompare = (d: IntakeDocument, k: number) => {
    if (comparableVersions(docs).length < 2) return void toast('Upload another version or document to compare.')
    // by id: the ⋯ menu keeps the document it opened on, and the list may have been rebuilt since
    const di = docs.findIndex((x) => x.id === d.id)
    if (di < 0) return void toast('That document is no longer on this request.')
    setCompareFrom({ di, k })
  }

  /** One Compare (LB-194): the redline lands as a new document or the next version, and the
   *  documents and Activity are read again so it shows without a reload. Try again on the red
   *  step runs the same compare again, from the step that failed (LB-559). */
  const runCompare = async (a: Side, b: Side, asVersion: boolean, name: string, after?: WorkRun) => {
    const input = compareInput(docs, a, b, asVersion, name)
    if ('refused' in input) {
      setComparing(null)
      return void toast.error(input.refused)
    }
    const work = compareWork(docs, a, b, asVersion, name, (d) => shortTitle(d, cpName))
    const retry = () => void compareGate.run(() => runCompare(a, b, asVersion, name, comparingRun.current ?? undefined))
    const run = after ? retryRun(after, Date.now()) : startRun(Date.now())
    comparingRun.current = run
    if (r && work)
      setComparing((was) => ({ requestId: r.id, work, pane: after && was ? was.pane : doc && !docHidden ? `${doc.id}:${at}` : null, run, retry }))
    try {
      const made = await compareDocuments(input)
      // the redline is read before the pending row goes, so the list does not lose a row and
      // then gain one; a failed read leaves the list as it was, and the page reads again later
      await refresh(ENTITY.legalDocument, ENTITY.legalActivity).catch(() => undefined)
      const title = made.title ?? 'the document'
      toast.success(
        asVersion
          ? made.versionN != null
            ? `The redline is v${made.versionN} of ${title}`
            : `The redline is the latest version of ${title}`
          : `${made.title ?? 'The redline'} is now beside the other documents`,
      )
      // every step ticked, with its counts, a moment before the card goes
      setComparing((c) => (c && c.run === run ? { ...c, run: finishRun(run) } : c))
      later(() => setComparing((c) => (c && c.run.done ? null : c)), FINISH_GONE_MS)
    } catch (failure) {
      const why = failureMessage(failure, 'Legal Document | Compare did not finish.')
      // a version added before editing was ready has no editable text to compare
      const said = /no text|editable|no doc|artifact/i.test(why)
        ? 'One of these versions was added before editing was ready, so it has no text to compare. Upload it again as a new version to compare it.'
        : why
      void refresh(ENTITY.legalDocument, ENTITY.legalActivity)
      if (compareShown.current && work) {
        // the card is on show: its running step turns red and says why, with Try again
        const failed = failRun(run, Date.now(), work.steps.length, WAIT.compare.beatMs, said)
        comparingRun.current = failed
        setComparing((c) => (c ? { ...c, run: failed } : c))
      } else {
        toast.error('These versions could not be compared', { description: said, duration: 12000 })
        setComparing(null)
      }
    }
  }

  // Editing the Details fields (LB-125). One hook for every field, so each change writes its
  // Activity line the same way and a failure reads the automation's own words.
  const { set: setField, isPending: editing } = useEditField()
  // the hidden date input the Due row's value opens
  const duePicker = useDatePicker(r?.due, (ms) => void setField(r!, dueEdit(ms)))
  // The deal's expected close gets its own picker instance. One shared picker would need to
  // know which field opened it, and two anchors cannot be open at once anyway.
  const closePicker = useDatePicker(r?.deal_info?.expected_close, (ms) => void setField(r!, expectedCloseEdit(ms)))

  // THE TAB, THE OPEN DOCUMENT AND ITS VERSION LIVE IN THE ADDRESS (LB-176), as Atlas keeps an
  // issue's tab in its own: /intake/RQ-1138?tab=docs&doc=<id>&v=2. A reload, Back/Forward or a
  // shared link opens the same screen, and a different request is a different address, so all
  // three reset on their own when the reader moves on.
  const [params, setParams] = useSearchParams()
  const at0 = readRequestUrl(params, TAB_KEYS, 'summary', TAB_ALIASES)
  const tab = at0.tab
  const docId = at0.doc ?? null
  const vi = at0.v != null ? at0.v - 1 : null
  // LB-460: the version this person typed into during this visit, and what leaving it does
  // (`leaveRef`, set below once the documents are read): ask to restart its waiting approval
  const editedRef = useRef<EditedVersion | null>(null)
  const leaveRef = useRef<(proceed: () => void) => void>((proceed) => proceed())
  const go = (patch: Partial<RequestUrlState<Tab>>, replace = false) =>
    setParams(
      (p) =>
        writeRequestUrl(
          p,
          // another document or version is that version as uploaded, unless "with edits" is asked for (LB-459)
          { ...readRequestUrl(p, TAB_KEYS, 'summary', TAB_ALIASES), ...('doc' in patch || 'v' in patch ? { edits: undefined } : {}), ...patch },
          'summary',
        ),
      { replace, state: wayBack },
    )
  // switching to another document or version leaves the one typed into: that may ask first
  const moveTo = (patch: Partial<RequestUrlState<Tab>>, replace = false) => {
    // against what is on screen: no doc in the address is the first one, and no version the latest
    const shown = shownRef.current
    const leaving =
      (patch.doc != null && patch.doc !== shown.docId) ||
      ('v' in patch && (patch.v ?? shown.latest) !== shown.index) ||
      // v<n> and "v<n> with edits" are two views of one version: going between them leaves it too (LB-459)
      ('edits' in patch && !!patch.edits !== !!at0.edits)
    if (leaving && editedRef.current) leaveRef.current(() => go(patch, replace))
    else go(patch, replace)
  }
  const setTab = (t: Tab) => moveTo({ tab: t })
  const setVi = (i: number | null) => moveTo({ v: i == null ? undefined : i + 1 }, true)
  const [docHidden, setDocHidden] = useState(false)
  // on a narrow page the document opens OVER the details instead of beside them (the
  // prototype's `show-doc`, proto src/modules-work.js:3981); "Details" takes it away again
  const [docOver, setDocOver] = useState(false)
  // narrow is the page's own width against the 960px container query on `.rqp-host`, not a guess
  // from what the stylesheet happens to hide; widening takes the document off the details
  const [host, setHost] = useState<HTMLDivElement | null>(null)
  const [narrow, setNarrow] = useState(false)
  useEffect(() => {
    if (!host) return
    const watch = new ResizeObserver(([e]) => setNarrow((e?.contentRect.width ?? Infinity) <= 960))
    watch.observe(host)
    return () => watch.disconnect()
  }, [host])
  useEffect(() => {
    if (!narrow) setDocOver(false)
  }, [narrow])
  // the document menu's Add another document: a file of their paper, as the Documents tab's own
  const newDocInput = useRef<HTMLInputElement>(null)
  // The comments pane, open beside the document (LB-162), and the comment being written.
  // `draft` lives HERE rather than inside the pane because the selection gesture that starts
  // one happens in the document, which is the pane's sibling, not its child.
  const [cmtPane, setCmtPane] = useState(false)
  // Show changes in the live doc (LB-76): its list sits where the comments do, one at a time
  const [chgPane, setChgPane] = useState(false)
  useEffect(() => {
    if (cmtPane) setChgPane(false)
  }, [cmtPane])
  const [chgSlot, setChgSlot] = useState<HTMLElement | null>(null)
  const [draft, setDraft] = useState<CommentDraft | null>(null)
  // The page element the quote is searched in, and the box it scrolls inside. Two refs because
  // the highlight is measured in one and scrolled in the other.
  const pageRef = useRef<HTMLDivElement>(null)
  const docScrollRef = useRef<HTMLDivElement>(null)
  const [aiFold, setAiFold] = useState(false)
  const [note, setNote] = useState('')
  // Naming a colleague (LB-96). `picked` is everybody chosen from the list while this note has
  // been written; `keptMentions` cuts it back to the ones still named in the words at send time,
  // so picking somebody and then deleting them does not store a mention of them. `mentionAt` is
  // the at sign token the list is open on, and is null when it is shut.
  const [picked, setPicked] = useState<MentionPerson[]>([])
  const [mentionAt, setMentionAt] = useState<MentionScan | null>(null)
  // A post that names people outside the deal team, held while the writer is asked to add them
  // first (LB-430). The words and mentions are PINNED at the ask, so what is added and posted on
  // a yes is exactly what the dialog named, whatever happens to the box meanwhile.
  const [addFirst, setAddFirst] = useState<{
    id: string
    text: string
    mentions: Mention[]
    outside: (Mention & { email?: string })[]
  } | null>(null)
  // WHO IS IN THE ROOM (LB-953, legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room).
  // A message to the asker on a request joined to a channel thread goes out into that thread:
  // legal's note that tags them, or Message [Requester]. Before it goes, the composer shows how
  // many others are in the channel and their names, read fresh while the message is being written,
  // and a room with anybody outside the request asks for a confirm press first. Send Reply To
  // Channel holds the send until that confirm (`roomConfirmed`), so the press is not decoration.
  const joined = hasChannelThread(r?.thread_ref)
  const askerTagged = legal && joined && tagsTheAsker(keptMentions(note, picked), r?.submitter_user_id)
  const msgToRoom = msgOpen && joined
  // Read once per message being written, not again each time the tag is typed or taken out:
  // the read stays on while the box holds words, so the count does not change under the writer.
  const [roomRead, setRoomRead] = useState(false)
  if (askerTagged && !roomRead) setRoomRead(true)
  if (roomRead && !note.trim()) setRoomRead(false)
  const channelRoom = useChannelRoom(r?.id, roomRead || msgToRoom)
  const room = roomView(channelRoom.failed ? { ok: false, error: channelRoom.failed } : channelRoom.room, people.me?.name)
  // A note held on the room's confirm, pinned like `addFirst` so the yes posts what was asked
  // about, with the room as it was shown: a yes holds only while the room still reads the same.
  const [roomAsk, setRoomAsk] = useState<{ id: string; text: string; mentions: Mention[]; view: RoomView } | null>(null)
  // Message [Requester]: its first press on a room with an outsider asks, and the second sends.
  // Holds the room's `key` at the ask, so a room that changed in between is asked about again.
  const [msgRoomAsk, setMsgRoomAsk] = useState<string | null>(null)
  const msgAsked = !!room?.confirm && msgRoomAsk === room.key
  const mentionBtnRef = useRef<HTMLButtonElement>(null)
  /**
   * Where the list opens: under the CARET (LB-162), not under the button that can open it.
   *
   * LB-96 hung it off the button, reasoning that the card then sits in one place however it was
   * opened. On this composer the button is in the bottom-right corner, so the card opened in the
   * corner — and on the request page that corner is over the document. An autocomplete belongs
   * where the word is being typed.
   *
   * The button stays the ANCHOR, which is not the same thing as the placement: the anchor owns
   * `aria-expanded` and decides what counts as an outside press, and a press on the button has
   * to keep toggling the list rather than closing it as an outsider and reopening it in the same
   * breath. Only the point moved.
   */
  const [mentionPoint, setMentionPoint] = useState<{ left: number; top: number; bottom: number } | null>(null)
  const [ask, setAsk] = useState('')
  // the Ask bar is a capsule for one line and a box once the question wraps (measured as tallBox)
  const askRef = useRef<HTMLTextAreaElement>(null)
  const [tallAsk, setTallAsk] = useState(false)
  // the Email with Outlook dialog (prd-work/pm/request-2026-10-31-email-with-outlook.md)
  const [emailing, setEmailing] = useState(false)
  // without an Outlook connection of the person's own, a click offers Connect in a snackbar
  // (legal-email.create.r.off-without-an-own-outlook-connection); read only for those who may email
  const openEmailing = useCallback(() => setEmailing(true), [])
  const emailButton = useEmailOutlookButton(!!r && canEmail(signedIn, r.assignee_user_id), openEmailing)
  // Email with Outlook's calls (legal-email.create) and the mailbox drafts go to (settings.outlook)
  const { emailCreate } = useEmailCreate()
  const { replyToVersion } = useEmailReplyToVersion()
  const replyGate = useOneAtATime()
  // Lift out into its own request on a joined line (LB-945): the line asked about, then the one running
  const { liftOut } = useLiftOutJoinedAsk()
  const [liftAsk, setLiftAsk] = useState<Said | null>(null)
  const [lifting, setLifting] = useState<string | null>(null)
  const [liftedHere, setLiftedHere] = useState<Record<string, string>>({})
  useEffect(() => {
    setLiftAsk(null)
    setLifting(null)
    setLiftedHere({})
  }, [r?.id])
  // "Add as new version" under a reply that attached several documents: which one
  const [replyPick, setReplyPick] = useState<{ anchor: HTMLElement; e: Said } | null>(null)
  const { data: settingsRows } = useIntakeSettings()
  // Send for signature (LB-286): open from "Select docs for signature" in the header, or from
  // Send for Signature in a document's ⋯ menu with that document picked, on any open request
  // (legal-request.r.a-send-starts-two-places-on-any-open-request). The service comes from
  // Settings › Signing; who signs is named in DocuSign after the handoff (LB-616).
  const signing = settingsRows?.[0]?.signing
  // null: closed; otherwise the document it opens with, '' for the one on screen
  const [sigOpen, setSigOpen] = useState<string | null>(null)
  const { send: sendForSignature } = useSendForSignature()
  // LB-616, the handoff: the picked documents go to DocuSign as one draft, and its send page opens in
  // the tab opened at the click (LB-620). DocuSign is read when that page sends its tab back (below)
  // and by its events; never before Send, which would find the draft and hold the real read for
  // DocuSign's 15 minutes. This tab re-reads our records only (the 45-second read below).
  const { handoff: handToDocuSign } = useDocuSignHandoff()
  const syncEnvelope = useEnvelopeSync()
  // LB-620: after Send, Save or Cancel on DocuSign's send page, DocuSign sends that tab back here
  // with our envelope (dsEnv), its own (envelopeId) and what happened (event). A send is read from
  // DocuSign once, which confirms it and keeps its signers; the backend takes the state from
  // DocuSign's answer, never from the address. The three are taken out of the address first, so a
  // reload or Back does not read again.
  const returnedFrom = useRef('')
  useEffect(() => {
    const back = docusignReturn(params.get('event') ?? '')
    const dsEnv = params.get('dsEnv') ?? ''
    // once the address is clean, the same draft saved or closed again later is a new return
    if (!back) returnedFrom.current = ''
    if (!back || !r?.id) return
    const key = `${r.id}:${dsEnv}:${params.get('event')}`
    if (returnedFrom.current === key) return
    returnedFrom.current = key
    setParams(
      (p) => {
        const next = new URLSearchParams(p)
        for (const k of ['event', 'dsEnv', 'envelopeId']) next.delete(k)
        return next
      },
      { replace: true, state: wayBack },
    )
    if (back.read && dsEnv) {
      toast.success(back.said)
      syncEnvelope(r.id, dsEnv)
        .catch(() => {
          // DocuSign's events and the scheduled read still bring it; nothing to tell the person
        })
        .finally(() => refresh(ENTITY.legalRequest, ENTITY.legalActivity, ENTITY.legalDocument))
      return
    }
    // still a draft: nothing to read. Open it again hands the same documents over once more, and
    // the backend reopens that draft with a fresh link rather than making a second one
    const draft = (r.envelopes ?? []).find((e) => e.id === dsEnv && e.state === 'draft')
    const documents = (draft?.handoff?.docs ?? []).flatMap((x) => (x.documentId && x.v ? [{ documentId: x.documentId, v: x.v }] : []))
    const requestId = r.id
    toast(back.said, {
      duration: Infinity,
      ...(back.reopen && documents.length
        ? {
            action: {
              label: 'Open DocuSign again',
              onClick: () => {
                // the tab opens inside this click, before the handoff is awaited
                const tab = openDocuSignTab(requestKey ?? '')
                handToDocuSign({ requestId, documents })
                  .then(({ prepareUrl }) => showDocuSign(tab, prepareUrl))
                  .catch((e: unknown) => {
                    tab.close()
                    toast.error(e instanceof Error && e.message ? e.message : 'DocuSign could not be opened again.')
                  })
              },
            },
          }
        : {}),
    })
  }, [params, r?.id, r?.envelopes, requestKey, setParams, syncEnvelope, handToDocuSign, refresh, wayBack])
  // LB-620: signatures, declines and the signed copy reach our records from DocuSign's events with
  // nobody on the page. While an envelope here is a draft or out, a visible page also re-reads our
  // records every 45 seconds; never DocuSign itself.
  // LB-1349: whenever the window gets focus again or the tab comes back into view, the request,
  // its activity and its documents are read again — envelope or not, once a second at most — so a
  // note or a change made in another tab shows as soon as the person looks.
  const envelopePending = (r?.envelopes ?? []).some((e) => e.state === 'draft' || e.state === 'out')
  const lastEnvelopeRead = useRef(0)
  const readEnvelopesAgain = useCallback(() => {
    // the 45-second timer and DocuSign's hint both land while the tab may be hidden; a hidden tab is
    // not a read, and readOnReturn's listener reads once for the two when it is back in view
    if (document.visibilityState !== 'visible') return
    if (Date.now() - lastEnvelopeRead.current < 1000) return
    lastEnvelopeRead.current = Date.now()
    refresh(ENTITY.legalRequest, ENTITY.legalActivity, ENTITY.legalDocument)
  }, [refresh])
  useEffect(() => {
    const timer = envelopePending ? setInterval(readEnvelopesAgain, 45_000) : undefined
    const stop = readOnReturn(readEnvelopesAgain)
    return () => {
      clearInterval(timer)
      stop()
    }
  }, [envelopePending, readEnvelopesAgain])
  // LB-839: once it has recorded a DocuSign change, DocuSign Event Apply sends
  // `legal_request_changed_<requestId>` on this app's realtime channel. It is a hint, not the data:
  // it says "read again", and the read keeps its own access. DocuSign often posts two changes about
  // a second apart, so the page reads once they have been quiet for 1.5 seconds (one read with
  // both), and never later than 3 seconds after the first, however many follow. A message is never
  // sent again, so one that comes while the tab is hidden is read when it is back in view, even
  // with no envelope pending yet; the 45-second read stays as the fallback for one that never comes.
  const changedTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const changedSince = useRef(0)
  useEffect(() => () => clearTimeout(changedTimer.current), [])
  useMqttSubscribe(r?.id ? `legal_request_changed_${r.id}` : undefined, () => {
    const now = Date.now()
    if (!changedSince.current) changedSince.current = now
    clearTimeout(changedTimer.current)
    changedTimer.current = setTimeout(
      () => {
        changedSince.current = 0
        readEnvelopesAgain()
      },
      readAgainDelay(changedSince.current, now),
    )
  })
  const { run: envelopeAction } = useEnvelopeAction()
  // Remind signers in a document's ⋯ menu (LB-521)
  const { remind: remindSigners, isPending: reminding } = useRemindSigners(r?.id ?? '', () => refresh(ENTITY.legalRequest, ENTITY.legalActivity, ENTITY.legalDocument))
  // Void and edit (spec §10.5): the document whose envelope is being voided, then its new version
  const [voidEdit, setVoidEdit] = useState<{ d: IntakeDocument; e: LegalEnvelope } | null>(null)
  // THE SIGNATURES TAB'S ACTIONS, NOW IN A DOCUMENT'S ⋯ MENU AND ON ITS ROW (LB-540): the envelope
  // being voided, the envelope whose signer is being changed (and which signers may be picked), and
  // the envelope being sent again. The assignee or a legal admin only, as the tab had it
  // (legal-request.r.the-assignee-and-legal-admins-send-and-manage).
  const mayManageSigning = !!r && canWorkRequest(signedIn, r.assignee_user_id)
  const [changing, setChanging] = useState<{ e: LegalEnvelope; choices: number[] } | null>(null)
  const [sendingAgain, setSendingAgain] = useState(false)
  /** Send again, for an expired envelope (spec §10.4 "with Resend"): the same documents at the
   *  same versions to the same signers, as a new envelope with a new link. */
  const sendAgain = async (e: LegalEnvelope) => {
    setSendingAgain(true)
    try {
      await sendForSignature({
        requestId: r!.id,
        provider: e.provider || providerOf(signing),
        documents: (e.docs ?? []).flatMap((x) => (x.documentId && x.v ? [{ documentId: x.documentId, v: x.v }] : [])),
        signers: (e.signers ?? []).map((s) => ({
          name: s.who ?? '',
          title: s.title || undefined,
          email: s.email ?? '',
          side: s.side === 'them' ? ('them' as const) : ('us' as const),
          level: s.side === 'them' ? 0 : 1,
        })),
        levels: [
          { side: 'them', rule: 'all' },
          { side: 'us', rule: 'all' },
        ],
        order: signing?.order === 'parallel' ? 'parallel' : 'sequential',
      })
      toast.success('Sent for signature again')
    } catch (failure) {
      toast.error(failureMessage(failure, 'It could not be sent again.'))
    } finally {
      setSendingAgain(false)
      refresh(ENTITY.legalRequest, ENTITY.legalActivity, ENTITY.legalDocument)
    }
  }
  // While an email this request handed to Outlook is still watched (a draft, or replies for 30
  // days after sending), its "emailed" and "replied" lines arrive from the server's own sync
  // within about 2 minutes: read the thread again when the window comes back, and once a minute.
  // Only the thread: the sync writes lines, never documents (a reply's file becomes a version
  // through "Add as new version", which reads the documents again itself).
  const watching = (activityRows ?? []).some((row) => row.ev === 'email' && (row.at ?? 0) > Date.now() - 30 * 86_400_000)
  useEffect(() => {
    if (!watching) return
    const again = () => refresh(ENTITY.legalActivity)
    const id = setInterval(again, 60_000)
    addEventListener('focus', again)
    return () => {
      clearInterval(id)
      removeEventListener('focus', again)
    }
  }, [watching, refresh])
  const [menu, setMenu] = useState<{
    anchor: HTMLElement
    kind: 'doc' | 'ver' | 'dots' | 'team' | 'docdots' | 'cmtdoc'
    row?: TeamRow
    d?: IntakeDocument
  } | null>(null)
  // the rule under the tab you are on, and the soft edge once the tabs hold at the top
  const tabsRef = useRef<HTMLDivElement>(null)
  const boxRef = useRef<HTMLTextAreaElement>(null)
  // The caret's point, re-measured on the text as well as on the token: the caret travels along
  // the line as the name is typed, and the list has to follow it. See `mentionPoint` above.
  useLayoutEffect(() => {
    const el = boxRef.current
    // Measured at the TOKEN's end, not the box's `selectionStart`: the button's way in changes
    // the value, which parks the DOM caret at the end of the text for a frame.
    setMentionPoint(mentionAt && el ? measureCaret(el, mentionCaret(mentionAt)) : null)
  }, [mentionAt, note])
  // Measured against the box's OWN line-height so it holds at any type scale. `useLayoutEffect`
  // rather than `useEffect`: the class decides the radius, and reading it a frame late would
  // show the pill ends for one paint on every keystroke that wraps.
  //
  // A RESIZE OBSERVER, not just the typed value. Text re-wraps when the window or the dock
  // changes width, so the same words are two lines at one width and one line at another —
  // and typing is not involved, so a `[note]` dependency never fires. Without this, widening
  // the window leaves a one-line box still square.
  useLayoutEffect(() => {
    const box = boxRef.current
    if (!box) return
    const measure = () => setTallBox(isTall(box.scrollHeight, parseFloat(getComputedStyle(box).lineHeight)))
    measure()
    // Observing the box itself rather than the window catches the dock and the sidebar too,
    // which change its width without changing the window's.
    const ro = new ResizeObserver(measure)
    ro.observe(box)
    return () => ro.disconnect()
  }, [note])
  useLayoutEffect(() => {
    const el = askRef.current
    if (!el) return
    const measure = () => {
      const cs = getComputedStyle(el)
      const words = el.scrollHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)
      setTallAsk(isTall(words, parseFloat(cs.lineHeight)))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [ask])
  const inkRef = useRef<HTMLSpanElement>(null)
  const [stuck, setStuck] = useState(false)
  useLayoutEffect(() => {
    const on = tabsRef.current?.querySelector<HTMLElement>(`[data-k="${tab}"]`)
    if (!on?.offsetWidth || !inkRef.current) return
    inkRef.current.style.setProperty('--w', `${on.offsetWidth}px`)
    inkRef.current.style.setProperty('--x', `${on.offsetLeft}px`)
  })

  const docs = useMemo(
    () => readDocuments(docRows ?? [], versionRows ?? []),
    [docRows, versionRows],
  )
  const events = useMemo(() => readActivity(activityRows ?? [], r, new Set(docs.map((d) => d.id))), [activityRows, r, docs])
  // LB-561: while Word sync is paused, a popup says what to do, once per paused document (./wordPause)
  const [pausePopup, setPausePopup] = useState(PAUSE_POPUP_START)
  const pausedIds = pausedDocuments(docs).map((d) => d.id)

  // WHILE A DOCUMENT IS OPEN IN WORD, Word's edits and comments come back on their own (the
  // SharePoint sync, every minute: comments at once, the text once the file has been idle). The
  // text lands on the newest version's live doc and adds no version (LB-493,
  // legal-document.reclaim-as-version). Re-read the documents and comments once a minute, so they
  // show without a reload. Whenever the window gets focus or the tab comes back into view they are
  // read too, Word session or not: a session that closed while Word stayed open (its tab hidden)
  // opens again from Word, and the page must see it open without a reload (LB-535).
  // any version's Word session, not only the newest's (LB-561, r.the-page-re-reads-while-word-has-the-file)
  const editingInWord = docs.some((d) => d.editor || d.wordSessions?.length)
  // PHASE 1 (./commentWriting): while the Comments tab is on screen its threads are read once a
  // minute too, so a status or a reply made elsewhere (Word, another person) shows without a
  // reload; never while the browser tab is hidden, and once more the moment it is back in view
  const commentsTab = tab === 'comments'
  useEffect(() => {
    let last = 0
    // a tab switch fires both focus and visibilitychange: one read for the two
    const again = () => {
      if (Date.now() - last < 1000) return
      last = Date.now()
      refresh(ENTITY.legalDocument, ENTITY.legalComment)
    }
    const onView = () => {
      if (document.visibilityState === 'visible') again()
    }
    // the minute's read: the Comments tab's alone takes the comments only (its counts come from
    // them); a Word session's takes the documents too (pollReads)
    const tick = () => {
      if (!pollsComments({ editingInWord, commentsTab, visible: document.visibilityState === 'visible' })) return
      const reads = pollReads({ editingInWord })
      refresh(...(reads.includes('documents') ? [ENTITY.legalDocument, ENTITY.legalComment] : [ENTITY.legalComment]))
    }
    const timer = editingInWord || commentsTab ? setInterval(tick, COMMENTS_POLL_MS) : undefined
    window.addEventListener('focus', again)
    document.addEventListener('visibilitychange', onView)
    return () => {
      clearInterval(timer)
      window.removeEventListener('focus', again)
      document.removeEventListener('visibilitychange', onView)
    }
  }, [editingInWord, commentsTab, refresh])

  // WHICH DOCUMENT AND VERSION IS ON SCREEN, derived above the early returns below because
  // the comments pane's hooks need it and a hook cannot be called conditionally.
  const doc = docs.find((d) => d.id === docId) ?? docs[0] ?? null
  const latestI = doc ? doc.versions.length - 1 : 0
  const at = doc ? Math.min(vi ?? latestI, Math.max(0, latestI)) : 0
  const ver: LiveVersion | null = doc ? (doc.versions[at] ?? null) : null
  // LB-561: the editable doc of the version on show, older ones too (legal-document.edit-in-place.
  // r.every-version-added-since-is-typed-into); for a version stored before then, the one `op:
  // "ownDoc"` made for it on this page (PM ruling 2 of 2026-11-09), before the row is read again
  const verDoc = doc && ver ? versionDocs.docOf(doc, at) : undefined
  // only the version sent for signature is locked (PM ruling 5, legal-document.r.the-signing-lock-covers-the-version-sent)
  const verLocked = doc && ver ? versionLocked(doc, at) : false
  // Why the version on show cannot be typed into, or null when it can (legal-document.edit-in-place)
  const editWhy = doc && ver ? editBlockedBy({ legal, artifactId: verDoc, locked: verLocked }) : null
  // A VERSION TYPED INTO BEFORE THE NEXT UPLOAD (LB-459, LB-590): it is shown with the words typed
  // into it, read only, from the snapshot `Legal Document | Add` kept. Only an upload makes a
  // version (pm:answers.md "a new version comes only from a user's own act"), so those words are
  // that version, not a second v<n> beside it.
  // "Show as uploaded" in the version's banner reads the file as it came in, for this document and
  // version only; any other version opens with its typed words again
  const [asUploadedAt, setAsUploadedAt] = useState<string | null>(null)
  const verKey = doc ? `${doc.id}:${at}` : ''
  const asUploaded = !!verKey && asUploadedAt === verKey
  // leaving the version forgets the choice: coming back opens it with its typed words again
  useEffect(() => {
    if (asUploadedAt && asUploadedAt !== verKey) setAsUploadedAt(null)
  }, [verKey, asUploadedAt])
  // the snapshot is read from the live doc every version stored before shared (LB-561: the last of
  // them keeps it as its own, so it is no longer the row's `artifactId`)
  const snapDoc = doc ? snapshotDocOf(doc) : undefined
  const snapEdits = ver?.edits && snapDoc && !asUploaded ? ver.edits : undefined
  // A VERSION WITH NO DOC OF ITS OWN IS MADE ONE AS LEGAL OPENS IT (PM ruling 2): the page then
  // types into that version's own doc. While it is made the page says so; when it cannot be, why,
  // with Try again, and the version stays read only. Not while its typed words are on show (read
  // only, LB-590; Show as uploaded is the version that is typed into) nor an old PDF comparison
  // (no words to make it from)
  const ownDocState = doc && ver ? versionDocs.stateOf(doc, at) : undefined
  // not while the document is view only (DOCUMENT_EDITING off): opening a version makes nothing
  const makeOwnDoc = makesOwnDocOnOpen(!!doc && !!ver && !snapEdits && !pdfComparison(ver) && needsOwnDoc(doc, at, { legal, state: ownDocState }))
  useEffect(() => {
    if (makeOwnDoc && doc) void versionDocs.ensure(doc, at).catch(() => undefined)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [makeOwnDoc, doc?.id, at])
  const ownLine = legal && !verDoc && !verLocked ? ownDocLine(ownDocState ?? (makeOwnDoc ? { making: true } : undefined), `v${at + 1}`) : null
  const ownFailed = !!ownDocState && 'error' in ownDocState
  // the side pane's Playbook and Ask Clavia work on the version's doc just made, too
  const paneDoc = useMemo(() => (doc ? withVersionDoc(doc, at, verDoc) : null), [doc, at, verDoc])
  // v=<n>e on a version with no edits (an old link, a removed snapshot): the address drops the e
  useEffect(() => {
    if (at0.edits && !docsLoading && docRows && ver && !ver.edits) go({ edits: undefined }, true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at0.edits, docsLoading, docRows, ver])
  // the editor is drawn only with DOCUMENT_EDITING on (./documentEditing); off, the pane is view only
  const typesHere = DOCUMENT_EDITING && !snapEdits && !!verDoc && !!ver && editWhy === null
  // EVERYONE SEES THE TRACKED CHANGES (LB-76 step 1). The marks live in the live doc, not in
  // the Word file, so a reader outside legal is shown the version's live doc, read only, instead
  // of the Word preview: the newest, and since LB-561 any version with its own doc, whose marks
  // are its own (legal-document.track-changes.r.each-version-keeps-its-own-marks). A live doc
  // that cannot be read falls back to the preview.
  const [liveUnreadable, setLiveUnreadable] = useState<Set<string>>(() => new Set())
  const readsLive =
    DOCUMENT_EDITING &&
    !legal &&
    !signedIn.loading &&
    !snapEdits &&
    !!verDoc &&
    !!ver &&
    !isComparisonDoc(doc) &&
    !isRedlineVersion(ver) &&
    !liveUnreadable.has(verDoc)
  // THE DOCUMENT IS VIEW ONLY while DOCUMENT_EDITING is off (request 2026-11-11,
  // q.legal-document-view-only-docx-preview): the version's Word file, drawn by docx-preview
  // (VersionDocxView). Nothing is typed into here; Word is where the document is edited (Open in
  // Word). `pane.choice` says which file the version shows; with the switch on, `pane` is null.
  const pane = viewPane({ doc, ver, latest: at === latestI, withEdits: !!snapEdits })
  // the version is drawn as its Word file; otherwise its stored text (or why there is none) is shown
  const drawsWord = !!pane?.drawsWord
  // the view-only pane's key; its Word file that could not be fetched or drawn (LB-580, below)
  const paneKey = doc && ver ? `${doc.id}:${at}:${snapEdits ? 'e' : ''}` : ''
  const [docxFailedAt, setDocxFailedAt] = useState<string | null>(null)

  // ASK TO RESTART AN APPROVAL AFTER EDITING (LB-460, legal-document.edit-in-place.r.leaving-after-
  // edits-asks-to-restart-an-approval). A save that wrote words marks the version typed into, by
  // its stored place in the document's list, and when. Leaving it (closing the pane, switching
  // document or version) first saves what is typed, and when that version has an approval that
  // was asked before those words were saved, asks "v<n> is waiting for approval from <names>. You
  // edited it. Restart the approval?". One question at a time: while one is open (or being
  // decided) nothing starts another. Any version, older ones too (LB-561).
  // A CLOSED TAB ASKS AT THE NEXT OPEN (LB-561, legal-document.edit-in-place.r.restart-approval-
  // after-a-closed-tab): a save into a version whose approval waits keeps a mark of this person on
  // that version entry (`versions[i].askRestart`, written by the server as Record Edit records the
  // save), so when the page cannot ask (the tab closed, a reload, another page of the app, which
  // this router cannot hold back) it is asked the next time this person opens the request
  // (`marksToAsk`). Their pick drops it (`Legal Document | Approval` op `asked`), as does the
  // approval being answered; nothing goes to the approvers until Restart approval.
  const liveHandle = useRef<LiveDocHandle>(null)
  const { restartApproval, askedRestart } = useRestartApproval()
  type RestartQuestion = { e: EditedVersion; pending: PendingAsk; label: string; then?: () => void; busy?: boolean; error?: string }
  const [restart, setRestartShown] = useState<RestartQuestion | null>(null)
  // read at once by leaving and by a late save, which run between renders
  const restartRef = useRef<RestartQuestion | null>(null)
  const setRestart = (q: RestartQuestion | null) => {
    restartRef.current = q
    setRestartShown(q)
  }
  const deciding = useRef(false)
  const forget = (e: EditedVersion) => {
    const cur = editedRef.current
    if (cur && cur.docId === e.docId && cur.version === e.version) editedRef.current = null
  }
  /** Asked, and they picked: their stored mark on that version goes (a failure leaves it, and the
   *  server drops it once the approval is answered or asked again). */
  const pickedRestart = (e: EditedVersion) => {
    forget(e)
    void askedRestart(e.docId, e.version).catch(() => undefined)
  }
  /** A version by its stored place in its document's list, and how the page names it ("v3"). */
  const versionAt = (e: Pick<EditedVersion, 'docId' | 'version'>) => {
    const d = docs.find((x) => x.id === e.docId)
    const i = d ? d.versions.findIndex((v, j) => ((v as LiveVersion).position ?? j + 1) === e.version) : -1
    return d && i >= 0 ? { v: d.versions[i] as LiveVersion, label: `v${i + 1}` } : null
  }
  // what is on screen now, for leaving and for a save that lands after the version was left
  const shownRef = useRef({ docId: '', index: 0, position: 0, latest: 0, hidden: false })
  shownRef.current = { docId: doc?.id ?? '', index: at + 1, position: ver ? (ver.position ?? at + 1) : 0, latest: doc?.versions.length ?? 0, hidden: docHidden }
  leaveRef.current = (proceed) => {
    // a question open, or one being decided: that is the one (a late save does not start another)
    if (restartRef.current || deciding.current) return
    deciding.current = true
    void (async () => {
      // what is typed and not saved yet is saved first: it may be the first edit
      try {
        await liveHandle.current?.flush()
      } catch {
        // a failed save says so on the page; leaving goes on
      }
      deciding.current = false
      const e = editedRef.current
      const found = e ? versionAt(e) : null
      const pending = found?.v.pending
      if (!e || !found || !pending || !shouldAskRestart({ legal, edited: e, docId: e.docId, version: e.version, pending })) {
        if (e) forget(e)
        proceed()
        return
      }
      setRestart({ e, pending, label: found.label, then: proceed })
    })()
  }
  const wroteInto = (e: EditedVersion) => {
    editedRef.current = e
    // the save landed after the reader had already left that version (Back, say): ask now
    const s = shownRef.current
    if (s.hidden || s.docId !== e.docId || s.position !== e.version) leaveRef.current(() => undefined)
  }
  // Back or Forward to another document or version goes past `moveTo`: asked once it has happened
  useEffect(() => {
    const e = editedRef.current
    if (!e) return
    const s = shownRef.current
    if (s.hidden || s.docId !== e.docId || s.position !== e.version) leaveRef.current(() => undefined)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doc?.id, at, docHidden])
  // marks kept from an earlier visit (the tab was closed after editing): decided once the
  // documents and their versions are read, and asked on opening
  const keptDone = useRef(false)
  useEffect(() => {
    // asked with the switch off too: a save made in Word can mark a version whose approval waits
    if (keptDone.current || !legal || !signedIn.userId || docsLoading || !docRows || restartRef.current) return
    keptDone.current = true
    const ask = marksToAsk(
      docs.flatMap((d) =>
        d.versions.map((v, i) => ({
          docId: d.id,
          version: (v as LiveVersion).position ?? i + 1,
          label: `v${i + 1}`,
          pending: v.pending,
          askRestart: v.askRestart,
        })),
      ),
      signedIn.userId,
      legal,
      Date.now(),
    )
    if (ask) setRestart(ask)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [docs, docsLoading, docRows, legal, signedIn.userId])
  /** The answer: Restart approval withdraws the waiting ask and asks the same people again; Keep it changes nothing. */
  const answerRestart = async (again: boolean) => {
    const q = restartRef.current
    if (!q || q.busy) return
    if (again) {
      setRestart({ ...q, busy: true, error: undefined })
      try {
        await restartApproval(q.e.docId, q.e.version, q.pending, q.label)
        refresh(ENTITY.legalDocument, ENTITY.legalActivity)
        toast.success(`The approval of ${q.label} was asked again`)
      } catch (failure) {
        setRestart({ ...q, busy: false, error: failureMessage(failure, 'The approval could not be restarted.') })
        return
      }
    }
    pickedRestart(q.e)
    setRestart(null)
    q.then?.()
  }
  /** After a failed restart: leave (or close) without it, the failure already said. */
  const leaveWithoutRestart = () => {
    const q = restartRef.current
    if (!q) return
    pickedRestart(q.e)
    setRestart(null)
    q.then?.()
  }

  const comments = useMemo(() => commentRows ?? [], [commentRows])
  // the Word tags this reader dismissed: the Comments tab's count leaves them out (./wordTagPrompt)
  const dismissedWordTags = useDismissedWordTags(signedIn.userId)
  // A .docx version is drawn from the ORIGINAL FILE (LB-140), never from text taken out of it:
  // the preview has to be the document, to the space. Its stored text is only the fallback when
  // the file cannot be fetched or drawn.
  // a comparison is drawn from its marks (RedlineLine), not through the Word preview of its file,
  // wherever the live editor is not on show (LB-480: legal types into the newest one like any document)
  // not while "v<n> with edits" is on show: its words come from the snapshot, not the file (LB-459)
  const docxUrl = !snapEdits && ver?.url && /\.docx$/i.test(ver.file ?? '') && !(ver as LiveVersion).redline?.length ? ver.url : undefined
  const [docx, setDocx] = useState<{ url: string; state: DocxState } | null>(null)
  // the editor's "Saving…" / "Saved", shown in the document's header bar
  const [saveLine, setSaveLine] = useState('')
  const docxState = docxUrl && docx?.url === docxUrl ? docx.state : docxUrl ? 'loading' : undefined
  const showDocx = !!docxUrl && docxState !== 'failed'
  // WHEN THE WORD PREVIEW FAILS, THE WORDS ARE READ THEN (LB-580). The documents list no longer
  // sends a .docx version's words, since the page draws it from its file; a preview that cannot
  // fetch or draw the file falls back to the version's words, read at that moment from its named
  // revision of the live doc. Until they land, or if they cannot be read, the page says the
  // version is a file to download, as it did before.
  // View only (DOCUMENT_EDITING off): read when the viewer cannot fetch or draw the Word file, and
  // shown under the viewer's line, tracked changes and all (VersionText)
  const wordsWanted = wantsWords({ typesHere, readsLive, docxUrl, docxState, drawsWord, viewFailed: docxFailedAt === paneKey, hasBlocks: !!ver?.blocks?.length })
  const fallbackWords = useVersionWords(doc?.artifactId, ver?.revision, wordsWanted)
  const verBlocks = ver?.blocks?.length ? ver.blocks : fallbackWords.blocks
  // The version's rendered text, which is what a quote is searched in. Read back from the page
  // itself after it is drawn, so it matches what the reader sees whichever way it was drawn.
  const [verText, setVerText] = useState('')
  // read after every render: the page's words change with no prop or state to name (a version drawn
  // into the pane, an edit applied), so there is no dependency list that would not go stale
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useLayoutEffect(() => {
    const t = pageRef.current ? pageText(pageRef.current) : ''
    setVerText((prev) => (prev === t ? prev : t))
  })
  // A VERSION WITH NO TEXT TAKES COMMENTS, BUT NOT ANCHORED ONES. One document on this tenant
  // is PDF-only and the pane renders "Download it to read it": there is nothing to select, so
  // the selection gesture is not armed rather than armed and silently doing nothing.
  // "v<n> with edits" takes no comments: a comment is filed against the version as uploaded (LB-459)
  // View only (DOCUMENT_EDITING off): a version drawn as its Word file is not anchorable either: its
  // words are in a sandboxed frame the page cannot read or select in
  // (q.legal-comment-view-only-anchored-comments); a thread is still started from the pane
  const anchorable = anchorableFor({
    snapEdits: !!snapEdits,
    typesHere,
    readsLive,
    showDocx,
    docxState,
    hasText: !!verBlocks?.length,
    drawsWord,
    hasBlocks: !!ver?.blocks?.length,
  })
  // Armed whenever the version HAS text, not only while the pane is open: selecting words is
  // how the feature is discovered, and the prototype opens the pane from the button rather
  // than requiring it open first.
  // Only legal starts a thread (`only legal can start a comment thread`), so for anyone else
  // selecting words offers nothing.
  // with DOCUMENT_EDITING on, armed only once the editor's parts have landed: armed earlier, the
  // editor's element would not exist yet and the selection would never be armed (./editorParts)
  const partsReady = useEditorPartsReady()
  const { selected, clear: clearSelection } = useSelectionComment(
    pageRef,
    docScrollRef,
    // Phase 1 (./commentWriting): selecting words starts nothing while the side pane or comment writing is off
    selectionStartsComment() && anchorable && (legal || signedIn.loading) && partsReady,
  )
  // a template's unfilled blanks are marked on the page, whichever way it is drawn (LB-464)
  useBlankMarks(host, '.rqp-scroll')
  // A DRAFT DOES NOT FOLLOW THE READER TO ANOTHER VERSION. Its quote is words from the version
  // it was started on, and `op: 'add'` is always sent the version on screen — so carrying the
  // draft across would store a quote that is nowhere in the version it was filed against, and
  // the thread would arrive already unanchorable.
  useEffect(() => {
    setDraft(null)
  }, [docId, vi])
  // the bar's badge counts the version on screen only, as the pane beside it lists (LB-441)
  const openComments = unresolvedComments(comments.filter((c) => c.document === doc?.id && c.version === at + 1))
  // THE COMMENTS TAB'S DOCUMENT. Picked with its switcher; until then the document in the
  // address when it has threads (a shared link), else the one with the most threads, as the
  // prototype opens it (src/modules-work.js:1917).
  const [cmtDocId, setCmtDocId] = useState<string | null>(null)
  const threadsByDoc = useMemo(() => {
    const m = new Map<string, typeof comments>()
    for (const c of comments) if (c.document) m.set(c.document, [...(m.get(c.document) ?? []), c])
    return m
  }, [comments])
  const threadsOn = (id: string) => threadsByDoc.get(id) ?? []
  // a document row counts the version it shows, the one its comments button opens (LB-441)
  const threadsOnVersion = (id: string, v: number) => threadsOn(id).filter((c) => c.version === v)
  // the open threads on each version of the document on show, for the version menu: counted
  // the way the bar's badge counts (`unresolvedComments`). A thread with no version belongs to
  // none of the rows, so it is in the badge and in no row
  const openByVersion = useMemo(() => {
    const m = new Map<number, number>()
    for (const c of (doc && threadsByDoc.get(doc.id)) ?? [])
      if (c.status !== 'resolved' && c.version != null) m.set(c.version, (m.get(c.version) ?? 0) + 1)
    return m
  }, [threadsByDoc, doc])
  const cmtDoc =
    docs.find((d) => d.id === cmtDocId) ??
    (docId && doc?.id === docId && threadsOn(docId).length ? doc : null) ??
    docs.reduce<IntakeDocument | null>((best, d) => (!best || threadsOn(d.id).length > threadsOn(best.id).length ? d : best), null)
  // the tab's document is the one open beside it, so its version and words are the ones on screen
  const cmtBeside = !!cmtDoc && cmtDoc.id === doc?.id

  // "Show earlier activity" keeps the reader on the row they were reading (LB-107).
  //
  // Two things moved them before. A bigger page is a new read, so while it ran `activityRows`
  // was empty and the whole thread was swapped for "Loading the activity…": the scroll box
  // collapsed and the place was lost. And rows can land on either side of the reader's row.
  // So the thread last drawn for THIS request stays on screen while the bigger page loads,
  // and once it lands the scroll box is moved by however far the reader's row moved.
  const leftRef = useRef<HTMLDivElement>(null)
  const anchorRef = useRef<ScrollAnchor | null>(null)
  const [kept, setKept] = useState<{ id: string | undefined; events: Said[]; pages: number }>({ id: undefined, events: [], pages: 1 })
  if (activityRows && (kept.events !== events || kept.id !== r?.id || kept.pages !== activityPages)) {
    setKept({ id: r?.id, events, pages: activityPages })
  }
  // a thread for THIS request is already on screen
  const held = kept.id === r?.id && kept.events.length > 0
  const morePending = activityLoading && activityPages > 1 && held
  // A FAILED READ DOES NOT TAKE THE THREAD AWAY (LB-133). A bigger page is a new read, so when
  // it fails there are no rows at all, and swapping the whole thread (and Overview's Recent
  // Activity) for an error box loses what the reader already had. The last thread drawn for
  // this request stays, and the failure is said beside the control that caused it.
  const shownEvents = (activityLoading || activityError) && held ? kept.events : events
  // "Show earlier activity" failed. The page count goes back to the last one that loaded, so
  // every later read (a refresh after a post) asks for what worked rather than repeating the
  // failure; the button then reads Try again and asks for the bigger page once more.
  const [earlierFailed, setEarlierFailed] = useState(false)
  useEffect(() => {
    if (activityError && held && activityPages > kept.pages) {
      setEarlierFailed(true)
      setActivityPages(kept.pages)
    }
  }, [activityError, held, activityPages, kept.pages])
  useLayoutEffect(() => {
    if (!anchorRef.current || activityLoading) return
    restoreAnchor(leftRef.current, anchorRef.current)
    anchorRef.current = null
  }, [activityRows, activityLoading])

  /**
   * Working through comments folds the request away (LB-162, proto `showPanelNow`
   * src/modules-work.js:3411).
   *
   * Three panes do not fit: nav rail, request, document AND comments leaves the document too
   * narrow to read, which is what the pane is beside. The reference answers it by collapsing the
   * request column to nothing while the comments are up — the window becomes document plus
   * comments — and putting it back when they close. Nothing unmounts, so the tab, the scroll
   * position and anything half-typed in the request survive the round trip; the column is a
   * zero-width grid track, exactly as `is-doc-hidden` already collapses the other side.
   *
   * GUARDED ON `docHidden` because the two collapses are opposite ends of the same grid: both at
   * once is two zero tracks, an empty page. Hiding the document wins — it is the more recent
   * press, and the comments live inside the pane it hides. `docs.length > 0` is `!paperless`,
   * written out because this runs above the early returns, before `paperless` is declared.
   */
  // Show changes folds the request away the same way, so the document has the room
  const chgOpen = chgPane && (typesHere || readsLive)
  const cmtFocus = (cmtPane || chgOpen) && !docHidden && docs.length > 0
  // The fold, as motion (clavia.css "the comments fold, as one motion"). The pane stays mounted
  // until its close has played, and the request keeps the width it had while it slides out and
  // back, so its text never re-wraps on the way. The width is read in a layout effect because
  // the class that starts the fold is already on: reading `offsetWidth` makes the browser start
  // the grid's transition, and a transition starts at its FROM value, the width before the fold.
  // A resize while folded makes that width wrong, so the pin is dropped and read again next time.
  const cmtShown = useTrailing(cmtPane, FOLD_MS)
  const chgShown = useTrailing(chgOpen, FOLD_MS)
  const leftPinned = useTrailing(cmtFocus, FOLD_MS)
  const [leftWidth, setLeftWidth] = useState<number | null>(null)
  // The document's share of the page, once its line is dragged: kept for every request until the
  // page is reloaded, as the canvas's width is (canvas.set-width)
  const docFr = useDocPaneStore((s) => s.fr)
  const setDocFr = useDocPaneStore((s) => s.setFr)
  const dragDoc = (e: React.PointerEvent<HTMLDivElement>) => {
    const grid = e.currentTarget.parentElement
    if (!grid) return
    dragSplit(e, grid, {
      move: (w) => {
        grid.dataset.docW = ''
        for (const [k, v] of Object.entries(docPaneVars(docPaneFr(w, grid.clientWidth)))) grid.style.setProperty(k, v)
      },
      end: (w, total) => setDocFr(docPaneFr(w, total)),
    })
  }
  useLayoutEffect(() => {
    if (!cmtFocus) return
    setLeftWidth(leftRef.current?.offsetWidth ?? null)
    const unpin = () => setLeftWidth(null)
    window.addEventListener('resize', unpin)
    return () => window.removeEventListener('resize', unpin)
  }, [cmtFocus])

  // A circular loader in the middle of the page until the request is read (asked 2026-11-02);
  // the words stay as its label, for a screen reader
  if (loading || (!legalView && !whoUnknown)) {
    return <PageLoader label="Loading this request…" />
  }
  if (error || whoUnknown) {
    return (
      <div className="rqp-host">
        <EmptyState size="page" tone="error" title="This request could not be loaded" line="Try again in a moment." actions={[{ label: 'Back to Intake', onClick: () => navigate(backToList) }]} />
      </div>
    )
  }
  if (!r) {
    return (
      <div className="rqp-host">
        <EmptyState size="page" icon="search" title="Request not found" line={<>There is no request called “{requestId}”.</>} actions={[{ label: 'Back to Intake', onClick: () => navigate(backToList) }]} />
      </div>
    )
  }

  // Word tags off the deal team still to be asked about, one per thread (legal admins and the
  // assignee only, ./wordTagPrompt)
  const wordTagThreads = comments.filter(
    (c) => wordTagsToAsk({ ...signedIn, rolesKnown: !signedIn.loading }, c, r, dismissedWordTags, people.users).length > 0,
  ).length
  const submitter = personName(people, r.submitter_user_id, r.submitter_name)
  const assignee = personName(people, r.assignee_user_id, r.assignee_name)
  const channel = channelByKey(r.source)
  // The requester's first name, said the one way the whole page says it — the composer's
  // switch, the Waiting pill and the thread all read it from here (`eventCtx.first`).
  // the first name, or the whole of "the requester" when nobody is named (LB-133: it read "Reply to the")
  const first = submitter ? submitter.split(/\s+/)[0]! : 'the requester'
  // WHO MAY BE MESSAGED. Somebody has to be there to write to, and it must not be you: a
  // lawyer who submitted the request themselves has nobody to message, and the reference
  // gates on exactly that (proto:src/modules-work.js:2772 `r.submitter !== USER.name`).
  //
  // Matched on the PLATFORM USER (dec.2026-10-31.intake-people-are-platform-users), with the
  // name winning a contradiction, as LB-137 has it: seeded requests carry the id of whoever
  // ran the seed (109625) beside the real requester's name, and that account did not ask them.
  const meId = followerId(people.me)
  const said = (n: string | undefined | null) => (n ?? '').trim().toLowerCase()
  const submittedByMe =
    !!meId &&
    r.submitter_user_id?.trim() === meId &&
    (!said(r.submitter_name) || said(r.submitter_name) === said(people.me.name))
  const mayMessage = !!submitter && !submittedByMe
  // counterparty and deal are kept ON the legal request, not looked up
  const cp = r.counterparty_info
  const deal = r.deal_info
  const cpName = cp?.name ?? null

  // a round, opened, takes the request page's place (the prototype's mxRoundPage)
  const roundDoc = openRound ? docs.find((d) => d.id === openRound.docId) : undefined
  const round = roundDoc && rounds[roundDoc.id]?.find((x) => x.v === openRound!.v)
  if (openRound && roundDoc && round) {
    const key = `${roundDoc.id}:${round.v}`
    return (
      <RoundReview
        round={round}
        side={sideOf(cpName)}
        title={shortTitle(roundDoc, cpName)}
        decisions={decisions[key] ?? {}}
        onDecide={(row, d) =>
          setDecisions((all) => {
            const mine = { ...all[key] }
            if (d) mine[row] = d
            else delete mine[row]
            return { ...all, [key]: mine }
          })
        }
        onBack={() => setOpenRound(null)}
        // the response's text is responseBlocks(round, decisions); making it a .docx and adding
        // it as the next version waits on the document automations
        onRespond={() => toast('Creating our response is not available yet.')}
      />
    )
  }

  const paperless = docs.length === 0
  // Show the document: unfolded beside the page, and laid OVER it only when the page is narrow
  // — the panel is `display: none` there until `show-doc` (clavia.css @container 960px). On a
  // wide page `docOver` stays false, so a later narrowing does not cover the details unasked.
  const showDoc = () => {
    setDocHidden(false)
    setDocOver(narrow)
  }
  const openDoc = (id: string, v?: number) => {
    moveTo({ doc: id, v: v ?? undefined })
    showDoc()
  }

  const say = () => sayGate.run(sayOnce)
  // Legal posts an internal note, always: there is no Reply / Internal note switch (LB-318,
  // pm:answers.md "yes, remove the switch and the line, and every post from this box is an
  // internal note"). Anyone else on this page writes a reply, which is the one kind their own
  // view can show them (LB-133).
  const sayAs: 'reply' | 'note' = legal ? 'note' : 'reply'

  const sayOnce = async () => {
    const text = note.trim()
    if (!text) return
    // The words go as they were typed (legal-activity.legal-intake-add-note: "holding the words
    // as they were typed"; LB-133 took out the raised first letter). Mentions are read off the
    // words SENT, so a name is only stored while it stands in the text being written (LB-96).
    const mentions = keptMentions(text, picked)
    // A TAG OUTSIDE THE DEAL TEAM (LB-430,
    // legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them).
    // Legal is asked to add the person first and the tag lands only once they are on it; anyone
    // else is refused. Nothing is posted until that is settled, and the words stay in the box.
    const named = mentions.map((m) => ({ ...m, email: picked.find((p) => p.id === m.userId)?.email }))
    const gate = mentionGate(named, r, { legal: legalView })
    if (gate.kind === 'refuse') {
      toast.error(dealTeamRefusal(gate.outside))
      return
    }
    if (gate.kind === 'offer') {
      setAddFirst({ id: r.id, text, mentions, outside: gate.outside })
      return
    }
    await postSeen(r.id, text, mentions)
  }

  /**
   * Post once the room has been shown (LB-953): a note that tags the asker on a joined request
   * waits for the room to be read, and asks for the confirm when anybody there is outside.
   */
  const postSeen = async (id: string, text: string, mentions: Mention[]) => {
    if (legal && joined && tagsTheAsker(mentions, r.submitter_user_id)) {
      if (channelRoom.loading || (!channelRoom.room && !channelRoom.failed)) {
        toast('Checking who is in the channel. Send again in a moment.')
        return
      }
      if (room?.confirm) {
        setRoomAsk({ id, text, mentions, view: room })
        return
      }
    }
    await post(id, text, mentions)
  }

  /** The yes to the room's confirm: posted only if the room still reads as it was shown. */
  const postConfirmed = (held: NonNullable<typeof roomAsk>) =>
    sayGate.run(async () => {
      if (!room || room.key !== held.view.key) {
        setRoomAsk(room?.confirm ? { ...held, view: room } : null)
        toast(room?.confirm ? 'Who is in the channel changed. Check the names and confirm again.' : 'Who is in the channel changed. Send again.')
        return
      }
      await post(held.id, held.text, held.mentions, true)
    })

  /**
   * The yes to the add-first dialog: each person goes onto the deal team through the same
   * `Change Deal Team` add the Deal Team tab's Add a stakeholder makes, and only then is the line
   * posted. A failed add stops there — nothing is posted, the words stay in the box, and the
   * toast says who could not be added and why. Anyone added before the failure stays added: the
   * add was asked for and made, and the next post offers only the people still missing.
   */
  const addThenPost = (held: NonNullable<typeof addFirst>) =>
    sayGate.run(async () => {
      for (const person of held.outside) {
        try {
          await changeDealTeam({ id: held.id, userId: person.userId, op: 'add' })
        } catch (failure) {
          refresh(ENTITY.legalRequest, ENTITY.legalActivity)
          toast.error(
            `${person.name} could not be added to the deal team, so nothing was posted. ${failureMessage(failure, '')}`.trim(),
          )
          return
        }
      }
      refresh(ENTITY.legalRequest, ENTITY.legalActivity)
      await postSeen(held.id, held.text, held.mentions)
    })

  const post = async (id: string, text: string, mentions: Mention[], roomConfirmed?: boolean) => {
    try {
      const result = await addNote({ id, kind: sayAs, text, mentions, roomConfirmed })
      refresh(ENTITY.legalActivity, ENTITY.legalRequest)
      setNote('')
      setPicked([])
      setMentionAt(null)
      // On the request but not in the thread: `sentToThread` says so, in place of this toast.
      if (!sentToThread(result.delivery)) return
      // A note that names the person who asked or a stakeholder reaches them under Messages
      // (LB-318, legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names), so
      // the toast names them; a note that names nobody on the request stays inside legal.
      // Add Note sends legal's note that tags the asker out to their thread (v50, askerTag).
      toast.success(
        result.delivery?.status === 'sent'
          ? 'Posted, and sent to the requester in their thread.'
          : result.activity?.internal === false
          ? 'Posted. The requester can see this.'
          : notePostedToast(noteReaches(mentions, r)),
      )
    } catch (failure) {
      toast.error(failureMessage(failure, 'This could not be posted.'))
    }
  }

  /**
   * Say so when the line is on the request but did not reach the channel thread (LB-953): held
   * for the room's confirm (the room changed after it was shown), or the send failed. False when
   * it said so, so the caller's own success toast is not shown as well.
   */
  const sentToThread = (delivery: { status?: string; error?: string } | undefined) => {
    if (delivery?.status === 'held') {
      toast.error(`Posted on ${r.request_key}, but held from the thread until who is in the channel is confirmed. ${delivery.error ?? ''}`.trim())
      return false
    }
    if (delivery?.status === 'failed') {
      toast.error(`Posted on ${r.request_key}, but not sent to the thread. ${delivery.error ?? ''}`.trim())
      return false
    }
    return true
  }

  /**
   * Naming a colleague (LB-96, the reference's Mention someone).
   *
   * Who the list offers is the app's PLATFORM USERS, under
   * `dec.2026-10-31.intake-people-are-platform-users` — the same `people.users` that Assign and
   * Add a stakeholder offer, not `OBJ_lb_member` rows. You are left out of your own list.
   *
   * NOBODY IS TOLD. The mention is stored and drawn, and no notification exists anywhere in the
   * app or in any `Legal Intake` automation to tell the person they were named. The PM settled
   * that they are told (`pm:answers.md:69`); that half is owed and belongs with LB-42. Nothing
   * here says otherwise.
   */
  const mentionCandidates = mentionRows(people.users, {
    meId: followerId(people.me),
    query: mentionAt?.query ?? '',
  })

  /** Open the list on the at sign the caret is in, or shut it when the caret has left one. */
  const scanForMention = (value: string, caret: number) => setMentionAt(scanMention(value, caret))

  /** The button's way in: put an at sign at the caret, then it is the same token as a typed one. */
  const openMentions = () => {
    const box = boxRef.current
    const caret = box?.selectionStart ?? note.length
    const lead = caret > 0 && !/\s$/.test(note.slice(0, caret)) ? ' ' : ''
    setNote(note.slice(0, caret) + lead + '@' + note.slice(caret))
    setMentionAt({ from: caret + lead.length, query: '' })
    box?.focus()
  }

  const pickMention = (id: string) => {
    const person = mentionCandidates.find((u) => u.id === id)
    if (!person || !mentionAt) return
    const next = insertMention(note, mentionAt, person.name)
    setNote(next.value)
    setPicked((was) => (was.some((p) => p.id === person.id) ? was : [...was, person]))
    setMentionAt(null)
    // The caret belongs after the name that was just written, not where React left it.
    requestAnimationFrame(() => {
      const box = boxRef.current
      box?.focus()
      box?.setSelectionRange(next.caret, next.caret)
    })
  }

  /**
   * Message the requester (LB-177): one `reply` on the thread, addressed to them and tagged
   * with the channel the request came in on.
   *
   * On a request joined to a channel thread it GOES OUT (LB-953): Add Note hands the reply to
   * Send Reply To Channel, which posts it into the asker's thread once legal has seen who is in
   * the room. On any other request it is recorded on the request and read in the requester view.
   * The toast says which, from the run's own `delivery`.
   */
  const sendMessage = () => msgGate.run(sendMessageOnce)

  const sendMessageOnce = async () => {
    const body = msg.trim()
    if (!body || !submitter) return
    // WHO IS IN THE ROOM (LB-953): shown above the button while writing; a room with anybody
    // outside the request takes a second press, the confirm, and only then goes out.
    if (msgToRoom) {
      if (channelRoom.loading || (!channelRoom.room && !channelRoom.failed)) {
        toast('Checking who is in the channel. Send again in a moment.')
        return
      }
      if (room?.confirm && !msgAsked) {
        setMsgRoomAsk(room.key)
        return
      }
    }
    const roomConfirmed = msgToRoom && msgAsked
    // A QUESTION PARKS THE REQUEST ON THEM, tested on the question mark as the reference tests
    // it (proto:src/modules-work.js:2754). Read BEFORE the post, because the post clears the box.
    const asked = body.includes('?')
    try {
      const result = await addNote({
        id: r.id,
        kind: 'reply',
        // As typed, like the Activity box (LB-133), so one thread holds one convention.
        text: body,
        // The NAME, not the member id. `to` is stored as plain text and the thread row draws
        // it straight back as words ("wrote to Priya"), so an id would be read as a name.
        to: submitter,
        // The stored source KEY, not its label: the thread row looks the channel up by key
        // (`channelByKey`) to draw its logo, and a label would match nothing. A request that
        // came in with no source sends nothing rather than an empty channel.
        via: r.source || undefined,
        roomConfirmed: roomConfirmed || undefined,
      })
      refresh(ENTITY.legalActivity, ENTITY.legalRequest)
      setMsg('')
      setMsgOpen(false)
      setMsgRoomAsk(null)
      // The line is on the thread, so show the thread. It is the one claim this control makes,
      // and this makes it checkable in a glance rather than on trust.
      setTab('activity')
      if (sentToThread(result.delivery))
        toast.success(
          result.delivery?.status === 'sent'
            ? `Sent to ${first} in ${channel?.name ?? sourceLabel(r.source)}.`
            : `Recorded on ${r.request_key} for ${first}, who reads it on the request or in their requester view.`,
        )
      // After the line, and only after it: the message is the point and the status follows it.
      // Each of these two writes reports itself, so nothing here reports for them.
      // Only the assignee or a legal admin may move the status (canWorkRequest): for anyone
      // else Update Field refuses the move, so it is not sent and the dialog said so.
      if (asked && canWorkRequest(signedIn, r.assignee_user_id)) await waitOnRequester()
    } catch (failure) {
      toast.error(failureMessage(failure, `This could not be posted to ${first}.`))
    }
  }

  /**
   * Mark the request as waiting on the person who asked — the genuinely useful half of LB-177.
   *
   * THE STATUS IS MOVED RATHER THAN THE REFUSAL SURFACED, and that is a choice. `Legal Intake
   * | Update Field` refuses a named side outright unless the request is ALREADY Waiting ("a
   * side to wait on needs the Waiting status"), while a move INTO Waiting from any other
   * status sets `waitingOn: 'requester'` itself
   * (legal-activity.legal-intake-update-field.r.status-and-stage-keep-in-step). So:
   *
   *   * already Waiting → write the side. It is accepted there, and it is a real change on a
   *     request parked on the counterparty or on legal.
   *   * open, not Waiting → move the status, and the automation parks it on the requester.
   *
   * Sending the side either way instead would mean the useful half refused on every request
   * that was not already paused — a control that mostly reports failure. The move is safe to
   * make from here: `movesBack` is false for every move into Waiting, so no backwards-move
   * warning is being skipped, and asking the person who asked a question IS the request
   * waiting on them.
   *
   * DONE AND CANCELLED ARE LEFT ALONE. Done is the end
   * (legal-activity.legal-intake-update-field.r.done-is-the-end-and-nothing-reopens-it), so a
   * move could only be refused; the message is still on the thread and the dialog said the
   * status would not move.
   */
  const waitOnRequester = async () => {
    if (statusOf(r) === 'waiting') {
      // A SIDE ALREADY SET TO THEM IS NOT WRITTEN AGAIN. Every Update Field call writes an
      // Activity line too, so re-sending the same side would put a second, identical "Waiting
      // on the requester" on the thread for no change — the rule `TextMenu` holds every field
      // editor to. `move` makes the same test for the status itself.
      if (r.waiting_on !== 'requester') await setField(r, waitingOnEdit('requester'))
    } else if (isOpen(r)) await move(r, 'waiting')
  }

  /** A file input's pick, for the Documents tab and the document menu alike: their paper, added. */
  const pickTheirPaper = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = [...(e.target.files ?? [])]
    e.target.value = ''
    void addTheirPaper(picked)
  }
  /**
   * Upload their paper and add it to this request through Legal Document | Add. The
   * automation's own reason is shown when it says no — never a success it did not give.
   *
   * LB-559: while the pane is open the working card stands in it, file by file: Uploading
   * ticks when the upload answers, then the Add's two steps are paced until it answers. A
   * failure the card is on show for turns its step red, with Try again: the same upload, or
   * the same Add of the file already uploaded, from that file on. Close ends the run there,
   * and the files after it are not added. With the pane shut, a failure is a toast, as before.
   */
  const addTheirPaper = async (picked: File[]) => {
    if (!picked.length || !r) return
    // LB-192: only Word .docx files are added; the rest are named and never uploaded
    const { ok: docx, message: refusedDocx } = splitDocx(picked)
    if (refusedDocx) toast.error(refusedDocx)
    if (!docx.length) return
    const side = sideOf(cpName, '')
    const workOf = (f: { name: string; size: number }) => uploadDocWork(f, side || null, cpName, r.governing_law || null)
    const count = 3
    const show = (work: Work, run: WorkRun, retry?: () => void, drop?: () => void) => setAdding({ requestId: r.id, work, run, retry, drop })
    // a failure: red on the card when it is on show (and the run stops there), else a toast
    const fail = (work: Work, run: WorkRun, title: string, why: string, retry: (red: WorkRun) => void, drop?: () => void) => {
      if (addingShown.current) {
        const red = failRun(run, Date.now(), count, WAIT.upload.beatMs, why)
        show(work, red, () => retry(red), drop)
        return true
      }
      toast.error(title, { description: why, duration: 12000 })
      return false
    }
    // Close on a red step: the files not added leave the uploader, so they can be picked again,
    // and the person is told about any the run never reached
    const dropLeft = (left: UploadedFile[], failedOne = 1) => {
      left.forEach((x) => upload.removeFile(x.id))
      if (left.length > failedOne) toast.error(`${plural(left.length - failedOne, 'more file')} not added.`)
    }
    const addEach = async (results: UploadedFile[], picks: (File | undefined)[], from = 0, after?: WorkRun): Promise<void> => {
      for (let i = from; i < results.length; i++) {
        const f = results[i]!
        const work = workOf(picks[i] ?? f)
        if (f.status !== 'success' || !f.url) {
          const run = startRun(Date.now(), 0, true)
          const left = results.slice(i)
          const rest = picks.slice(i).filter((x): x is File => !!x)
          upload.removeFile(f.id)
          // Try again uploads these afresh, and the uploader takes no file it still holds
          const retry = (red: WorkRun) => {
            left.slice(1).forEach((x) => upload.removeFile(x.id))
            void addGate.run(() => uploadAll(rest, red))
          }
          if (fail(work, run, `${f.name} could not be uploaded`, uploadWhy(f.error), retry, () => dropLeft(left.slice(1), 0))) {
            refresh(ENTITY.legalDocument, ENTITY.legalActivity, ENTITY.legalRequest, ENTITY.legalComment)
            return
          }
          continue
        }
        // the upload answered: Uploading is ticked, and the Add's steps run from here
        const run = i === from && after ? retryRun(after, Date.now()) : startRun(Date.now(), 1)
        show(work, run)
        try {
          const added = await addDocument({ requestId: r.id, file: toLegalFile(f), whose: 'theirs' })
          toast.success(`${added.title ?? f.name} is on ${r.request_key}`)
        } catch (failure) {
          const why = failureMessage(failure, 'Legal Document | Add did not finish.')
          if (fail(work, run, `${f.name} could not be added to ${r.request_key}`, why, (red) => void addGate.run(() => addEach(results, picks, i, red)), () => dropLeft(results.slice(i)))) {
            refresh(ENTITY.legalDocument, ENTITY.legalActivity, ENTITY.legalRequest, ENTITY.legalComment)
            return
          }
        }
        upload.removeFile(f.id)
      }
      // every file in: each step ticked a moment, then the card goes
      setAdding((a) => (a ? { ...a, run: finishRun(a.run) } : a))
      later(() => setAdding((a) => (a?.run.done ? null : a)), FINISH_GONE_MS)
      // An uploaded .docx's own comments are stored before Add Document answers, so they are
      // read again too — or the pane says "No comments yet" until a reload.
      refresh(ENTITY.legalDocument, ENTITY.legalActivity, ENTITY.legalRequest, ENTITY.legalComment)
    }
    const uploadAll = async (files: File[], after?: WorkRun) => {
      const work = workOf(files[0]!)
      const run = after ? retryRun(after, Date.now()) : startRun(Date.now(), 0, true)
      show(work, run)
      let results: UploadedFile[]
      try {
        results = await upload.addFiles(files)
      } catch (failure) {
        if (!fail(work, run, 'These files could not be uploaded.', failureMessage(failure, 'The upload did not finish.'), (red) => void addGate.run(() => uploadAll(files, red))))
          setAdding(null)
        return
      }
      // the uploader answers nothing for a file it already holds: never tick an empty run
      if (!results.length) {
        setAdding(null)
        toast.error('That file is already being added.')
        return
      }
      await addEach(namedAsPicked(results, files), pickedFor(files, results))
    }
    // with the document pane shut (or a compare's card in it) the card has no place to stand:
    // a toast says the reading began, as the prototype's takeFile does
    if (!doc || docHidden || compareShown.current) docx.forEach((f) => toast(`Reading ${f.name}…`))
    await uploadAll(docx)
  }

  /**
   * The dock's ask bar, now wired to the REAL Clavia Intake agent (LB-81).
   *
   * It used to call `start(…)` and route to `/chat`, the prototype's simulated assistant —
   * which answered from a local script and could not see this request at all. The bar is
   * the right place for this (it reads "Ask about RQ-…" and is where a person looks), so
   * LB-81 repointed it rather than adding a second control to the header.
   *
   * The question rides along as `?q=`, because it is the one thing the real path needs and
   * cannot invent: a copilot case is created BY sending its first message, so the chat
   * cannot exist until something has been asked. Collecting it here means the person asks
   * once and lands on the answer, rather than being asked again on the next screen.
   */
  const askClavia = () => {
    const t = ask.trim()
    if (!t) return
    navigate(`/intake/${r.request_key}/ask?q=${encodeURIComponent(t)}`, { state: wayBack })
  }

  /* ── Details: every field, in groups ── */
  // a fact we do not have is left out, not dashed (the reference's cell)
  const cell = (label: string, value: ReactNode | null, run?: (e: React.SyntheticEvent<HTMLElement>) => void) =>
    value == null || value === '' ? null : (
      <div className="rqd-c" key={label}>
        <span className="rqd-l">{label}</span>
        {run ? (
          <span
            className="rqd-v is-act"
            role="button"
            tabIndex={0}
            onClick={run}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                run(e)
              }
            }}
          >
            {value}
          </span>
        ) : (
          <span className="rqd-v">{value}</span>
        )}
      </div>
    )
  const who = (name: string | null, sub?: string, waiting?: boolean) => <CellWho name={name} sub={sub} none="Unassigned" waiting={waiting} />
  const dueDays = daysUntil(r.due)
  // the assignee or a legal admin (dec.2026-11-02.who-may-change-a-request), as DueButton
  const mayChangeDue = !editing && canWorkRequest(signedIn, r.assignee_user_id)
  const details = (
    <>
      <section className="rqv">
        <h3 className="rqv-h">Request</h3>
        <div className="rqv-rows">
          {/* EDITABLE (LB-125). Each control writes through Legal Intake | Update Field, so
              every change also lands in Activity naming who made it. Only the fields that
              automation accepts are editable; the rest are read-only and say why. */}
          {cell(
            'Type',
            <FieldPicker
              cell
              value={r.type}
              options={Object.entries(REQUEST_TYPE_LABEL).map(([code, label]) => ({ code, label }))}
              disabled={editing}
              placeholder="Set a type"
              onPick={(code) => void setField(r, typeEdit(code))}
            />,
          )}
          {/* EDITABLE. `StatusButton` is the control the list rows and the page header
              already use, so a status moves the same way wherever it is moved from — and it
              carries the guards that come with it (Done is the end, a backwards move asks
              first). A second status control of this tab's own would be a second set of
              rules to keep in step. */}
          {cell('Status', <StatusButton r={r} cell />)}
          {/* NOT editable, deliberately. `legal_request.stage` is an INTEGER index into the
              request's `pipe`, while this screen and the book speak in named rungs and the
              ladders do not line up — the book models 9 names plus a separate index. The status
              no longer adds to that gap: the screens speak the store's own eight values. But a
              picker would still mean guessing which rung an index is, and a wrong guess writes a
              real request into the wrong stage. LB-88 settles the model first. */}
          {cell('Stage', labelOf(REQUEST_STAGE_LABEL, r.stage) || null)}
          {cell(
            'Priority',
            <FieldPicker
              cell
              value={r.urgent ? 'urgent' : 'normal'}
              display={<span className={`rqd-pri${r.urgent ? ' is-urgent' : ''}`}>{r.urgent ? 'Urgent' : 'Normal'}</span>}
              options={[
                { code: 'normal', label: 'Normal' },
                { code: 'urgent', label: 'Urgent' },
              ]}
              disabled={editing}
              onPick={(code) => void setField(r, urgentEdit(code === 'urgent'))}
            />,
          )}
          {cell(
            'Due',
            longDate(r.due) ? (
              <>
                <span className="rqv-who">
                  {longDate(r.due)}
                  {dueDays !== null && isOpen(r) && (
                    <span className={`rqv-faint${dueDays < 0 ? ' is-late' : ''}`}>
                      {dueDays === 0
                        ? 'today'
                        : dueDays === 1
                          ? 'tomorrow'
                          : dueDays > 1
                            ? `in ${dueDays} days`
                            : `${-dueDays} ${dueDays === -1 ? 'day' : 'days'} late`}
                    </span>
                  )}
                  {/* our own calendar, anchored to this value — see `useDatePicker` */}
                  {duePicker.picker}
                </span>
                {mayChangeDue && CELL_CHEV}
              </>
            ) : null,
            // Clicking the DATE picks a new one, as the prototype does. There is no second
            // "change it" row: one fact, one row, and the row is the control.
            mayChangeDue ? duePicker.open : undefined,
          )}
          {/* ONLY WHEN IT IS ACTUALLY RECORDED. `dueSourceSaid` answers "where this date
              came from is not recorded" for an absent value, and on this tenant that is 13
              requests out of 15 — every one of which carries a `ruleName` and a `due`, so a
              rule plainly set the date and simply did not write the field. A row that says
              "not recorded" on nearly every request is noise, and `cell()` drops a null, so
              it is only built when there is a real value.

              It is also kept out of the header for the same reason: it used to render as a
              visible line beside "Due Tomorrow", which is where most people met it.

              WORTH KNOWING: `dueSource` is NOT on Update Field's contract, so setting the
              date by hand on this tab cannot record `manual`. A hand-edited date therefore
              keeps whatever source it had — which is why showing a stale "set by a routing
              rule" beside a date a person just changed would be worse than showing nothing.
              Writing it on a hand edit is a backend change. */}
          {cell(
            'Where the date came from',
            r.due_source && DUE_SOURCE_KNOWN.has(r.due_source) ? dueSourceSaid(r.due_source) : null,
          )}
          {/* EDITABLE, same reasoning: `AssigneeButton` is the control the list and the
              header use. */}
          {cell('Assignee', <AssigneeButton r={r} people={people} cell />)}
          {cell('Handled by', labelOf(HANDLING_LABEL, r.handling) || null)}
          {cell(
            'Waiting on',
            <FieldPicker
              cell
              value={r.waiting_on}
              options={Object.entries(WAITING_ON_LABEL).map(([code, label]) => ({ code, label }))}
              disabled={editing}
              placeholder="Nobody"
              // Clearing is a real state here — a request stops waiting on anyone — which is
              // why this picker offers it and the others do not.
              onClear={() => void setField(r, waitingOnEdit(''))}
              onPick={(code) => void setField(r, waitingOnEdit(code))}
            />,
          )}
          {cell('Submitted by', who(submitter, r.team ? labelOf(TEAM_LABEL, r.team) : undefined, !!r.submitter_user_id && people.loading))}
          {cell('Submitted on', longDate(r.created_at))}
          {cell('Came in on', r.source_where ? `${sourceLabel(r.source)} · ${r.source_where}` : sourceLabel(r.source) || null)}
          {/* SEVEN FIELDS THE STORE ALREADY HELD AND NOTHING READ (LB-125). Each is on
              `legal_request` and was simply never adapted through, so the tab showed less
              than the request knew about itself.

              All read-only, and not by choice: none of them is on `Legal Intake | Update
              Field`'s contract, so there is no way to write them from here at all. Four come
              off the CRM deal and would be changed there; `proposedIn` is set at intake. */}
          {/* EDITABLE (LB-135): `proposedIn` has always been on Update Field's contract. It sits
              in Request rather than in Counterparty, where the prototype has it, because it
              describes what WE are starting from — `paper` is its coarse twin two rows up, and
              splitting the pair across two sections would hide that they can disagree. */}
          {cell(
            'Proposed in',
            <FieldPicker
              cell
              value={r.proposed_in}
              options={Object.entries(PROPOSED_IN_LABEL).map(([code, label]) => ({ code, label }))}
              placeholder="Set"
              disabled={editing}
              onPick={(code) => void setField(r, proposedInEdit(code))}
            />,
          )}
          {cell(
            'Their contact',
            r.contact?.name
              ? `${r.contact.name}${r.contact.role ? ` · ${r.contact.role}` : ''}${r.contact.email ? ` · ${r.contact.email}` : ''}`
              : null,
          )}
          {cell('Template', r.template_ids?.length ? plural(r.template_ids.length, 'template') : null)}
          {cell('Playbook review', r.playbook_id ?? null)}
        </div>
      </section>
      {cp && (
        <section className="rqv">
          <h3 className="rqv-h">Counterparty</h3>
          <div className="rqv-rows">
            {/* EDITABLE (LB-135). These read as a backend gap and were not one: Update Field
                has always taken `counterpartyName`, `governingLaw` and a partial `counterparty`
                merge, and only the app's own `LegalField` alias was short.

                NAME SHOWS `name` FIRST NOW, where it used to prefer `legal_name`. The row has
                to display the field it writes — `counterpartyName` is the canonical name the
                list screens and the routing rules read, and the automation keeps
                `counterparty.name` in step with it. Preferring `legal_name` would have made a
                successful edit look lost on any counterparty that carries both. */}
            {cell(
              'Name',
              <FieldText
                value={cp.name || cp.legal_name || ''}
                label="Counterparty name"
                placeholder="Who the other side is"
                busy={editing}
                onSave={(v) => void setField(r, counterpartyNameEdit(v))}
              />,
            )}
            {cell(
              'Company type',
              <FieldText
                value={cp.company_type ?? ''}
                label="Company type"
                placeholder="Ltd, Inc, GmbH…"
                busy={editing}
                // `kind` is the STORED key; `company_type` is the adapter's rename of it.
                // Sending the adapted name would write a second, ignored key beside the real
                // one and look like it had worked.
                onSave={(v) => void setField(r, counterpartyEdit({ kind: v }, `Company type is ${v}`))}
              />,
            )}
            {cell(
              'Registered in',
              <FieldText
                value={cp.registered_in ?? ''}
                label="Registered in"
                placeholder="Where it is incorporated"
                busy={editing}
                onSave={(v) => void setField(r, counterpartyEdit({ registeredIn: v }, `Registered in ${v}`))}
              />,
            )}
            {cell(
              'Company no.',
              <FieldText
                value={cp.registration_no?.replace(/^(Company no\.|File no\.|Licence no\.|NIPC)\s*/i, '') ?? ''}
                label="Company number"
                placeholder="Its registration number"
                busy={editing}
                // The display strips a leading "Company no." and the like, so what is edited is
                // the stripped form — writing the prefix back would double it on the next read.
                onSave={(v) => void setField(r, counterpartyEdit({ number: v }, `Company no. is ${v}`))}
              />,
            )}
            {cell(
              'Registered office',
              <FieldText
                value={r.address ?? cp.registered_office ?? ''}
                label="Registered office"
                placeholder="Its registered address"
                multiline
                busy={editing}
                onSave={(v) => void setField(r, counterpartyEdit({ address: v }, 'Registered office updated'))}
              />,
            )}
            {cell(
              'Governing law',
              <FieldText
                value={r.governing_law ?? ''}
                label="Governing law"
                placeholder="Which law governs it"
                busy={editing}
                onSave={(v) => void setField(r, governingLawEdit(v))}
              />,
            )}
          </div>
        </section>
      )}
      {deal && (
        <section className="rqv">
          <h3 className="rqv-h">Deal</h3>
          <div className="rqv-rows">
            {cell(
              'Name',
              <FieldText
                value={deal.name ?? ''}
                label="Deal name"
                placeholder="What the deal is called"
                busy={editing}
                onSave={(v) => void setField(r, dealNameEdit(v))}
              />,
            )}
            {/* VALUE STAYS READ-ONLY, and not because the contract refuses it. `value_text` is
                not a stored field: the adapter FORMATS it from `deal.value` (a number) and
                `deal.currency`. A free-text box over it would have to parse "£2.5m" back into
                those two, and a parser that silently reads 2.5 as 2.5 rather than 2,500,000
                writes a wrong number into a deal field where nobody would question it. Doing
                this properly means two controls, an amount and a currency, which is a
                different row from this one. */}
            {cell('Value', deal.value_text ?? null)}
            {cell(
              'Deal stage',
              <FieldPicker
                cell
                value={deal.stage}
                options={Object.entries(DEAL_STAGE_LABEL).map(([code, label]) => ({ code, label }))}
                placeholder="Set a stage"
                disabled={editing}
                // The offered set comes from the prototype's own list. The store holds this as
                // free text, so a CRM-set value outside the list still displays — `FieldPicker`
                // simply shows no tick against it rather than hiding it.
                onPick={(code) => void setField(r, dealEdit({ stage: code }, `Deal stage is ${code}`))}
              />,
            )}
            {cell(
              'Expected close',
              <>
                {longDate(deal.expected_close) || <span className="rqv-none">Set a date</span>}
                {closePicker.picker}
                {!editing && CELL_CHEV}
              </>,
              // quiet while a save is out, as the pickers beside it are
              editing ? undefined : closePicker.open,
            )}
            {/* the deal's owner is a platform USER id, named from the app's users */}
            {cell(
              'Owner',
              <DealOwnerButton
                cell
                r={r}
                people={people}
                userId={deal.owner_user_id}
                busy={editing}
                onPick={(id, name) => void setField(r, dealOwnerEdit(id, name))}
              />,
            )}
          </div>
        </section>
      )}
      <section className="rqv">
        <h3 className="rqv-h">Paper</h3>
        <div className="rqv-rows">
          {/* EDITABLE: `paper` is on Update Field's contract, so unlike the rest of this
              card it can be written from here. The prototype edits it too. */}
          {cell(
            'Starts from',
            <FieldPicker
              cell
              value={r.paper}
              options={Object.entries(PAPER_LABEL).map(([code, label]) => ({ code, label }))}
              disabled={editing}
              placeholder="Set whose paper"
              onPick={(code) => void setField(r, paperEdit(code))}
            />,
          )}
          {cell('Routed by', r.rule_name ?? null)}
          {cell('Documents', docs.length ? plural(docs.length, 'document') : null, () => setTab('docs'))}
        </div>
      </section>
    </>
  )

  // the documents most recently worked on, newest version first
  const latestAt = (d: IntakeDocument) => d.versions[d.versions.length - 1]?.when ?? ''
  const byLatest = [...docs].sort((x, y) => (latestAt(y) > latestAt(x) ? 1 : latestAt(y) < latestAt(x) ? -1 : 0))
  // a document getting a comparison as its next version is being worked on now, so it is among them
  // (its row says so), even when its last version is older than the three newest
  const busyId = comparing && comparing.requestId === r.id && !comparing.run.failed && !comparing.run.done && comparing.work.asVersion ? comparing.work.docId : null
  const busyDoc = busyId ? byLatest.find((d) => d.id === busyId) : undefined
  const top = byLatest.slice(0, 3)
  // rows already shown keep their place; the busy one takes the last place only when it is not among them
  const recentDocs = busyDoc && !top.includes(busyDoc) ? [...top.slice(0, 2), busyDoc] : top
  // This visit's answer if it came back for THIS request, else the stored line Request
  // Summary gave. The id check and the fallback are both in `gistToShow`, where they are tested.
  const gistLine = summary ? gistToShow(r.id, { gist: summary.gist ?? undefined, gist_at: summary.gistAt ?? undefined }, gist) : null

  /** The reply's Word file as the next version of `documentId` (or of the one document the email attached). */
  const addReplyVersion = (e: Said, documentId?: string) =>
    void replyGate.run(async () => {
      if (!e.email?.message_id) return
      try {
        const res = await replyToVersion({ emailId: e.email.email_id, messageId: e.email.message_id, documentId })
        if (!res?.ok) {
          toast.error(res?.error || 'Could not add the reply as a new version.')
          return
        }
        const d = docs.find((x) => x.id === res.documentId)
        toast.success(`Added as ${d ? `${shortTitle(d, cpName)} ` : ''}v${res.versionN ?? ''}`.trim())
        refresh(ENTITY.legalDocument, ENTITY.legalActivity)
      } catch {
        toast.error('Could not add the reply as a new version.')
      }
    })
  /** Lift the joined line `e` out, once the confirm has asked (legal-request.lift-out-joined-ask). */
  const doLiftOut = async (e: Said) => {
    setLiftAsk(null)
    if (lifting) return
    setLifting(e.id)
    try {
      const res = await liftOut({ requestId: r.id, lineId: e.id })
      const out = liftOutOutcome(res)
      if (out.done) setLiftedHere((m) => ({ ...m, [e.id]: res.number ?? '' }))
      if (out.done) toast.success(out.text)
      else toast.error(out.text)
    } catch (err) {
      toast.error(failureMessage(err, LIFT_OUT_FAILED))
    } finally {
      setLifting(null)
      refresh(ENTITY.legalActivity, ENTITY.legalRequest)
    }
  }
  const eventCtx = {
    me: followerId(people.me),
    first,
    here: r.request_key,
    go: (key: string) => navigate(`/intake/${key}`, { state: wayBack }),
    // "Add as new version" under an email reply: legal only (Legal Email | Reply To Version refuses the rest)
    addVersion: legal ? (e: Said, anchor: HTMLElement) => (e.email && e.email.doc_ids.length > 1 ? setReplyPick({ anchor, e }) : addReplyVersion(e)) : undefined,
    adding: replyGate.busy,
    docTitle: (id: string) => {
      const d = docs.find((x) => x.id === id)
      return d ? shortTitle(d, cpName) : undefined
    },
    openRef: (id: string, v: number) => openDoc(id, v),
    // the lawyer the request is assigned to, or a legal admin (dec.2026-11-21.the-assignee-or-a-legal-admin-lifts-out)
    // and only once its data source is bound (liftOutReady)
    liftOut: liftOutReady && canWorkRequest(signedIn, r.assignee_user_id) ? (e: Said) => setLiftAsk(e) : undefined,
    lifting,
    liftedHere,
  }
  // the compare being made, on this request only
  const pendingCompare = comparing && comparing.requestId === r.id ? comparing : null
  // its card stands in the pane only on the version that was on show as it began
  const workHere = pendingCompare && doc && !docHidden && pendingCompare.pane === `${doc.id}:${at}` ? pendingCompare : null
  compareShown.current = !!workHere
  // a new document's card, in the pane while it is open (LB-559)
  const addingHere = adding && adding.requestId === r.id && doc && !docHidden && !workHere ? adding : null
  addingShown.current = !!addingHere
  // why the version on show is read only (legal-document.edit-in-place.r.a-read-only-document-says-why),
  // one line: the signing line on the version sent for signature or signed alone (PM ruling 5). No
  // older-version line: every version is editable (PM ruling 2); one stored before says while its
  // own doc is made, or why it could not be, with Try again. Not on a version shown with its typed
  // words (LB-590), whose own line says what it is
  const readOnlyLine =
    doc && (ownLine || editWhy) && !snapEdits ? (
      <div className="rqp-live-bar is-ro" role={ownFailed ? 'alert' : 'note'} aria-busy={ownLine && !ownFailed ? true : undefined}>
        <span>{ownLine ?? editWhy}</span>
        {ownLine && ownFailed && (
          <button className="mx-link" type="button" onClick={() => versionDocs.retry(doc, at)}>
            Try again
          </button>
        )}
      </div>
    ) : null
  // the line over an older version: what it is, Show as uploaded / with edits, and Back to the latest (LB-590).
  // Under a signed document (LB-862, legal-document.r.a-draft-under-a-signed-document-says-it-is-
  // not-the-signed-one) it is the design's banner instead: "This is draft v1, not the signed
  // version.", with "The signed copy is in the Repository." once it is filed, and Open signed copy
  // goes to the card that is, not just "the latest"
  const oldLine =
    doc && ver ? (
      <div className={doc.signing === 'signed' ? 'rqp-old is-signed' : 'rqp-old'}>
        {/* the same words as any older version: the header's pill already says "edited in place · read only", and
            Download, Open in Word and Compare use these typed words too (Compare, Export and Word Comments,
            LB-590 follow-up); Show as uploaded is the file as it came in */}
        {doc.signing === 'signed' ? (
          <SignedDraftLine n={at + 1} documentId={doc.id} envelope={envelopeForDoc(r.envelopes, doc.id)} legal={legal} />
        ) : (
          <span>{lookingAt(at + 1, ver.name)}</span>
        )}
        {/* the typed words and the file as uploaded are one version, read two ways (LB-590) */}
        {DOCUMENT_EDITING && ver.edits && snapDoc && (
          <button className="mx-link" type="button" onClick={() => setAsUploadedAt(snapEdits ? verKey : null)}>
            {snapEdits ? 'Show as uploaded' : 'Show with edits'}
          </button>
        )}
        {/* a new history entry, as other version moves are: Back returns to this version */}
        {/* under a signed document, the design's banner button (outlined), not a link */}
        <button className={doc.signing === 'signed' ? 'pb-btn rqp-old-btn' : 'mx-link'} type="button" onClick={() => moveTo({ v: undefined })}>
          {doc.signing === 'signed' ? (
            'Open signed copy'
          ) : (
            <>Back to v{latestI + 1}</>
          )}
        </button>
      </div>
    ) : null
  const compareRunning = pendingCompare && !pendingCompare.run.failed && !pendingCompare.run.done ? pendingCompare : null
  const docList = (list: IntakeDocument[]) => (
    <div className="rqp-docs rqp-docs--flat">
      {/* the row goes with a failure, and in the moment the redline is already in the list */}
      {/* a row of its own only for a new document; a new version is said on its document's row */}
      {compareRunning && showsPendingRow(compareRunning.work) && <ComparePendingRow work={compareRunning.work} />}
      {list.map((d) => {
        const shown = doc?.id === d.id ? at : d.versions.length - 1
        return (
        <DocRow
          key={d.id}
          d={d}
          cpName={cpName}
          on={doc?.id === d.id && !docHidden}
          openComments={unresolvedComments(threadsOnVersion(d.id, shown + 1))}
          onOpen={() => openDoc(d.id)}
          // the version the row counted is the one that opens, so the pane lists what the count said
          onComments={() => {
            // with the side pane off (Phase 1, ./commentWriting) the count opens the request's
            // Comments tab on this document and the version it counted, instead of the pane beside it
            if (rowCommentsOpen() === 'tab') {
              setCmtDocId(d.id)
              moveTo(rowCommentsTab(d.id, shown))
              return
            }
            openDoc(d.id, shown + 1)
            setCmtPane(true)
          }}
          shown={shown}
          busy={compareRunning ? compareBusyLine(compareRunning.work, d.id) : null}
          onVersions={(anchor) => setMenu({ anchor, kind: 'ver', d })}
          onMore={(anchor) => setMenu({ anchor, kind: 'docdots', d })}
          signing={docSigning(r.envelopes, d.id, cpName ?? 'the other side', mayManageSigning)}
          onChangeSigner={(i) => {
            const e = envelopeForDoc(r.envelopes, d.id)
            if (e) setChanging({ e, choices: [i] })
          }}
          onPauseHelp={legal ? () => setPausePopup(reopenPausePopup) : undefined}
        />
        )
      })}
    </div>
  )

  // Every row reads as Clavia's teamOf() does — name, then title — and every row has a ⋯.
  // What its Remove can do differs, because the store keeps the three kinds apart:
  //   * a deal-team row with a `user_id` → `Change Deal Team` remove
  //   * the assignee → `Change Deal Team` remove, which unassigns them, as Clavia's Remove does for
  //     the attorney (proto:src/modules-work.js:2369 "removed … as assignee")
  //   * the submitter, or a deal-team row stored without an id → nothing can remove it, so
  //     Remove is shown but not pickable, with the reason as its tooltip
  // who may add and remove here (LB-1021, ./dealTeamAccess); Change Deal Team refuses the same callers
  const teamPowers = dealTeamPowers(
    { userId: followerId(people.me), email: people.me.email, legal: isLegalUser(signedIn) },
    r,
  )
  // words await the PM (f.2026-11-23-remove-tooltip-names-the-wrong-gate)
  const noRemoveWhy = 'Only the person this request is assigned to, or a legal requester, can remove people.'
  const noAddWhy = 'Only the person this request is assigned to, or someone on its deal team, can add people.'
  const teamNames: TeamRow[] = [
    // the assignee and the submitter carry no line under the name: the "Has this request" and
    // "Asked for it" lines are gone at the PM's ask (LB-429)
    ...(assignee ? [{ name: assignee, role: '', remove: 'assignee' as const }] : []),
    ...(submitter ? [{ name: submitter, role: '', remove: null }] : []),
    ...(r.deal_team ?? [])
      // the assignee's own entry folds into their row by id too, so they are listed once (LB-995)
      .filter(
        (p) =>
          p.name !== assignee &&
          p.name !== submitter &&
          !(assignee && r.assignee_user_id && p.user_id === r.assignee_user_id),
      )
      .map((p) => ({
        name: p.name,
        // the person's own title only: a member added without one shows none, not a made-up
        // "Business" (LB-317); legal keeps its word, so a lawyer on the team still reads as one
        role: p.title || (p.side === 'legal' ? 'Legal' : ''),
        remove: p.user_id ? { userId: p.user_id } : null,
      })),
  ]

  const changeTeam = async (
    op: 'add' | 'remove',
    userId: string,
    added?: { title?: string; side?: 'business' | 'legal' },
  ) => teamGate.run(() => changeTeamOnce(op, userId, added))

  const changeTeamOnce = async (
    op: 'add' | 'remove',
    userId: string,
    added?: { title?: string; side?: 'business' | 'legal' },
  ) => {
    if (!r || !userId) return
    try {
      await changeDealTeam({
        id: r.id,
        userId,
        op,
        // `title` and `side` belong to an add; sending them on a remove would be noise the
        // automation has no use for.
        ...(op === 'add' ? added : {}),
      })
      refresh(ENTITY.legalRequest, ENTITY.legalActivity)
      toast.success(op === 'add' ? 'Added to the deal team.' : 'Removed from the deal team.')
    } catch (failure) {
      toast.error(
        failureMessage(
          failure,
          op === 'add'
            ? 'They could not be added to the deal team.'
            : 'They could not be removed from the deal team.',
        ),
      )
    }
  }

  const teamRemove = (row: TeamRow): MenuEntry => {
    const base = { label: 'Remove', icon: 'trash' as const, danger: true }
    // the assignee's row and a deal-team row both remove through Change Deal Team, which also unassigns
    // the assignee (r.removing-the-assignee-unassigns); only the assignee or a legal requester may
    const removing = row.remove === 'assignee' ? r.assignee_user_id : row.remove?.userId
    if (removing && row.name !== submitter)
      return teamPowers.mayRemove
        ? { ...base, run: () => void changeTeam('remove', removing) }
        : {
            ...base,
            disabled: true,
            // no reason while the session loads: someone who may is not told no
            why: signedIn.loading ? undefined : noRemoveWhy,
            run: () => {},
          }
    return {
      ...base,
      disabled: true,
      why:
        row.name === submitter
          ? 'They asked for this request, so they stay on it.'
          : 'This person was saved without a user id, so they cannot be removed here.',
      run: () => {},
    }
  }

  const activityBody = (
    <>
      {/* No Reply / Internal note switch above the box and no who-sees-it line under it
          (LB-318): legal's post is always an internal note (see `sayAs`). The at sign is the
          reference's own button in the same row (proto src/modules-work.js:2709) and opens on a
          typed `@` as well. What a mention stores is settled by
          dec.2026-10-31.a-mention-is-an-id-and-a-name. */}
      {askerTagged && <RoomNote view={room} loading={channelRoom.loading} />}
      <div className={`mx-rq-composer rqx-compose rqx-compose--rich${tallBox ? ' is-tall' : ''}`}>
        <div className="rqx-c-row">
          <textarea
            ref={boxRef}
            className="mx-reply-in"
            rows={1}
            placeholder={sayAs === 'reply' ? `Write to ${eventCtx.first}` : 'Add a comment'}
            aria-label={sayAs === 'reply' ? `Reply to ${eventCtx.first}` : 'Add an internal note'}
            value={note}
            readOnly={posting || sayGate.busy}
            aria-busy={posting || sayGate.busy}
            onChange={(e) => {
              setNote(e.target.value)
              scanForMention(e.target.value, e.target.selectionStart ?? e.target.value.length)
            }}
            // The caret can move without the text changing, which takes it out of a token or
            // into one, so the list is rescanned on a click and on an arrow key too.
            onClick={(e) => scanForMention(note, e.currentTarget.selectionStart ?? note.length)}
            onKeyUp={(e) => {
              if (e.key.startsWith('Arrow') || e.key === 'Home' || e.key === 'End') {
                scanForMention(note, e.currentTarget.selectionStart ?? note.length)
              }
            }}
            onKeyDown={(e) => {
              // A key that ends a word being composed (Japanese, Chinese, Korean input) belongs
              // to the input method: Enter there picks the word, it is not a send (LB-133).
              // Safari says so only by keyCode 229 — see `isImeKey`.
              if (isImeKey(e)) return
              // While the list is open it owns Enter and Escape: Enter would otherwise post a
              // half-typed name, and Escape should shut the list before it clears anything.
              // With nobody to pick (no match, or the people still loading) Enter does nothing:
              // the half-typed name stays in the box rather than being posted (LB-133).
              if (mentionAt && (e.key === 'Escape' || (e.key === 'Enter' && !e.shiftKey))) {
                e.preventDefault()
                if (e.key === 'Escape') setMentionAt(null)
                else if (mentionCandidates.length) pickMention(mentionCandidates[0]!.id)
                return
              }
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                void say()
              }
            }}
          />
          <button
            ref={mentionBtnRef}
            className="rqx-c-b"
            type="button"
            aria-label="Mention someone"
            aria-haspopup="dialog"
            aria-expanded={!!mentionAt}
            data-tip="Mention someone"
            disabled={posting || sayGate.busy}
            onClick={() => (mentionAt ? setMentionAt(null) : openMentions())}
          >
            <I d={AT} size={15} />
          </button>
          <button className="mx-rq-send" type="button" disabled={!note.trim() || posting || sayGate.busy} aria-label="Send" onClick={() => void say()}>
            <I d={SEND} size={13} />
          </button>
        </div>
      </div>
      {/* The button is the ANCHOR and the caret is the PLACEMENT — see `mentionPoint` for why
          those are two different things. No `search` prop: what is typed in the note IS the
          search, and a second box inside the card would be a second place to type the same
          thing. */}
      {mentionAt && mentionBtnRef.current && (
        <PeopleMenu
          anchor={mentionBtnRef.current}
          at={mentionPoint ?? undefined}
          label="Mention someone"
          head="Mention someone"
          sub="They are named in the note. Nobody is notified yet."
          rows={mentionCandidates.map((u) => ({
            key: u.id,
            name: u.name,
            sub: u.email,
            face: <Face name={u.name} className="pb-av mx-ap-av" />,
          }))}
          empty="Nobody to name here."
          loading={people.loading ? 'Loading people…' : undefined}
          onPick={pickMention}
          onClose={() => setMentionAt(null)}
        />
      )}
      {activityError && !held ? (
        <EmptyState
          size="box"
          tone="error"
          line="The activity on this request could not be loaded."
          actions={[{ label: 'Try again', onClick: () => refetchActivity() }]}
        />
      ) : activityLoading && !held ? (
        <RingNote label="Loading the activity…" />
      ) : shownEvents.length === 0 ? (
        <EmptyState size="box" icon="chat" title="No activity yet" line="Nothing has happened on this request yet. Replies, notes and changes will show here." />
      ) : (
        <>
          {/* Only shown when something IS older — the point of the control is that a
              shortened thread stops looking like a complete one, so offering it when
              there is nothing more to fetch would put the doubt back.

              The press notes the row the reader is on before asking for more, and the
              layout effect beside `kept` puts that row back where it was once the bigger
              page is drawn (LB-107). The thread stays on screen meanwhile, so this button
              is what says it is loading. */}
          {!!activityError && !earlierFailed && activityPages <= kept.pages && (
            <div className="rqx-fail">
              <EmptyState size="inline" tone="error" line="The newest activity could not be loaded." />
              <button className="pb-btn" type="button" disabled={activityLoading} onClick={() => refetchActivity()}>
                Try again
              </button>
            </div>
          )}
          {earlierFailed && !activityLoading && <EmptyState size="inline" tone="error" line="Earlier activity could not be loaded." />}
          {(moreActivity || morePending || earlierFailed) && (
            <button
              className="pb-btn rqa-more"
              type="button"
              disabled={activityLoading}
              onClick={() => {
                anchorRef.current = captureAnchor(leftRef.current)
                // a page that failed is cached as a failure: forget it so Try again reads it
                if (earlierFailed) forgetFailed(ENTITY.legalActivity)
                setEarlierFailed(false)
                setActivityPages((p) => p + 1)
              }}
            >
              {activityLoading ? 'Loading earlier activity…' : earlierFailed ? 'Try again' : 'Show earlier activity'}
            </button>
          )}
          <ActivityList events={shownEvents} ctx={eventCtx} />
        </>
      )}
    </>
  )

  const body: Record<Tab, ReactNode> = {
    summary: (
      <>
        {/* LB-559: the first read, as the working card in the summary's place, until it answers */}
        {/* LB-571: while it reads, the box is the prototype's: is-busy runs the hairline along its
            foot (modules.css .rqp-ai.is-busy, brRun) under the same folding head */}
        {!summary && !summaryRefused && (summaryFetching || summaryFailed) && (
          <section className={`rqp-ai${summaryFetching && !summaryFailed ? ' is-busy' : ''}${aiFold ? ' is-folded' : ''}`}>
            <button className="rqp-ai-h" type="button" aria-expanded={!aiFold} onClick={() => setAiFold((f) => !f)}>
              <span className="rqp-ai-star">{SPARK_ONE}</span>
              <span>AI Summary</span>
              <span className="rqp-ai-chev">
                <I d={DOWN} size={14} />
              </span>
            </button>
            <div className="rqp-ai-body">
          <ReadingCard
            key={r.id}
            work={readWork({
              key: r.request_key,
              first,
              channel: channel?.name ?? null,
              type: r.type ? (REQUEST_TYPE_LABEL[r.type as keyof typeof REQUEST_TYPE_LABEL] ?? null) : null,
              doc: docs[0] ? { name: shortTitle(docs[0], cpName), versions: docs[0].versions.length } : null,
              docCount: docs.length,
            })}
            fetching={summaryFetching}
            failed={summaryFailed}
            onRetry={() => void refetchSummary()}
          />
            </div>
          </section>
        )}
        {summary?.intro && (
          <section className={`rqp-ai${aiFold ? ' is-folded' : ''}`}>
            <button className="rqp-ai-h" type="button" aria-expanded={!aiFold} onClick={() => setAiFold((f) => !f)}>
              <span className="rqp-ai-star">{SPARK_ONE}</span>
              <span>AI Summary</span>
              <span className="rqp-ai-chev">
                <I d={DOWN} size={14} />
              </span>
            </button>
            <div className="rqp-ai-body">
              <div className="rqp-ai-t">
                <p className="rqp-ai-intro">{summary.intro}</p>
                <ul className="rqp-ai-pts">
                  {summary.points.map((p, i) => (
                    <li key={`${p.lead}-${i}`}>
                      {p.lead && <b>{p.lead}</b>} {p.text}
                    </li>
                  ))}
                </ul>
                {/* THE ONE MODEL-WRITTEN LINE, attributed and dated so the reader can weigh it.
                    No "Updating…" state while a stale line is rewritten: the box is already
                    readable without it. */}
                {gistLine && (
                  <p className="rqp-ai-gist">
                    <b>Where it stands</b> {gistLine.text}
                    {/* `gistAt` is stored as epoch ms and `pbWhen` reads an ISO string. The
                        conversion goes through `toIso` rather than `new Date(at)` inline
                        because `toIso` answers '' for anything that is not a finite number:
                        a stamp that arrives as a string or a null then shows no attribution
                        instead of throwing a RangeError out of the render and taking the
                        whole page down over a line of small print. */}
                    {toIso(gistLine.at) && <span className="rqp-ai-by"> · Clavia, {pbWhen(toIso(gistLine.at))}</span>}
                  </p>
                )}
              </div>
            </div>
          </section>
        )}
        {/* No What legal still needs and no Check again (LB-426): what is still missing is the
            AI summary's Needed point, which Request Summary writes from the stored list */}
        {recentDocs.length > 0 && (
          <section className="rqv rqv-recent">
            <div className="rqv-hrow">
              <h3 className="rqv-h">Recent Documents</h3>
              <button className="rqv-all" type="button" onClick={() => setTab('docs')}>
                View all
                <span>
                  <I d={RIGHT} size={12} />
                </span>
              </button>
            </div>
            {docList(recentDocs)}
          </section>
        )}
        {/* NOTHING YET (LB-185): with no documents and no activity both sections step out,
            and the tab would end at the summary with no word on why */}
        {/* a documents read that failed is not "nothing" (LB-342): it says why */}
        {docsShown.kind === 'error' && <EmptyState size="inline" tone="error" line={docsShown.reason} />}
        {!activityError && !activityLoading && docsShown.kind === 'empty' && recentDocs.length === 0 && shownEvents.length === 0 && (
          <EmptyState size="box" icon="inbox" title="Nothing here yet" line="Documents and activity on this request will show here as they come in." />
        )}
        {/* the thread already drawn stays when a later read fails, as on the Activity tab */}
        {activityError && !held ? (
          <EmptyState
            size="box"
            tone="error"
            line="The activity on this request could not be loaded."
            actions={[{ label: 'Try again', onClick: () => refetchActivity() }]}
          />
        ) : shownEvents.length > 0 ? (
          <section className="rqv rqv-recent">
            <div className="rqv-hrow">
              <h3 className="rqv-h">Recent Activity</h3>
              <button className="rqv-all" type="button" onClick={() => setTab('activity')}>
                View all
                <span>
                  <I d={RIGHT} size={12} />
                </span>
              </button>
            </div>
            {!!activityError && <EmptyState size="inline" tone="error" line="The newest activity could not be loaded." />}
            {/* Lift out is offered on the Activity tab only (screen.request-page.lift-out-joined-ask) */}
            <ActivityList events={shownEvents} ctx={{ ...eventCtx, liftOut: undefined }} recent />
          </section>
        ) : null}
      </>
    ),
    docs: (
      <>
        {docsShown.kind === 'loading' ? (
          <RingNote label="Loading the documents…" />
        ) : docsShown.kind === 'error' ? (
          <EmptyState size="box" tone="error" line={docsShown.reason} actions={[{ label: 'Try again', onClick: () => refetchDocs() }]} />
        ) : docsShown.kind === 'empty' ? (
          <EmptyState size="box" icon="doc" title="No documents yet" line="Upload the first one below. Drafts, their paper and every version will be kept here." />
        ) : (
          <>
            {docsShown.reason && <EmptyState size="inline" tone="error" line={docsShown.reason} />}
            {docList(docs)}
          </>
        )}
        <label className="rqp-addsh rqp-addsh--drop" aria-disabled={upload.isUploading || addingDoc}>
          <span className="rqp-addsh-ic">
            <I d={PLUS} size={14} />
          </span>
          <span>{upload.isUploading ? 'Uploading…' : addingDoc ? 'Adding…' : 'Upload a document'}</span>
          <input
            type="file"
            hidden
            multiple
            accept={DOCX_ACCEPT}
            disabled={upload.isUploading || addingDoc}
            onChange={pickTheirPaper}
          />
        </label>
      </>
    ),
    // THE COMMENTS TAB (proto src/modules-work.js:1914): the comments pane itself, for one
    // document at a time, with a switcher at the top. Its version is the one the document pane
    // shows when that is this document, so an opened thread is marked in the page beside it.
    comments: cmtDoc ? (
      <CommentsPane
        documentId={cmtDoc.id}
        version={cmtBeside ? at + 1 : cmtDoc.versions.length}
        comments={comments}
        loading={commentsLoading}
        people={people}
        pageRef={pageRef}
        scrollRef={docScrollRef}
        text={cmtBeside ? verText : ''}
        anchorable={cmtBeside ? anchorable : true}
        wordVersion={wordVersionOf(cmtDoc)}
        request={r}
        draft={null}
        onDraft={setDraft}
        error={commentsError ? failureMessage(commentsError, 'The comments could not be read.') : undefined}
        tab={{
          head: (
            <button
              className="rqp-cp-doc"
              type="button"
              aria-haspopup="menu"
              onClick={(e) => setMenu({ anchor: e.currentTarget, kind: 'cmtdoc' })}
            >
              <Tile kind="file" ext={extOf(cmtDoc.title)} />
              <span className="rqp-cp-doc-n">{shortTitle(cmtDoc, cpName)}</span>
              {/* the version the tab lists as this one's: the one beside it when it is this document */}
              <span className="rqp-cp-doc-v">v{cmtBeside ? at + 1 : cmtDoc.versions.length}</span>
              <span className="wd-asg-c">
                <S d={CHEV_D} />
              </span>
            </button>
          ),
          // in the Comments tab a thread opens in place and its words are found in the
          // document beside it, marked, scrolled to (proto src/modules-work.js:3467). The pane
          // beside the document shuts, so the words are marked once.
          onOpenComment: (c) => {
            setCmtPane(false)
            const d = docs.find((x) => x.id === c.document)
            if (!d) return
            // replace: going from thread to thread is one stop in the history, not one per thread
            moveTo({ doc: d.id, v: c.version != null && c.version < d.versions.length ? c.version : undefined }, true)
            showDoc()
          },
        }}
      />
    ) : (
      <aside className="rqp-cpanel rqp-cpanel--tab" aria-label="Comments">
        {/* the documents the comments sit on are still being read (LB-571) */}
        {docsShown.kind === 'loading' ? <RingNote label="Loading the comments…" /> : <CommentsEmpty anchorable={false} canStart={false} />}
      </aside>
    ),
    details,
    team: (
      <>
        <div className="rqp-people rqp-people--flat">
          {/* keyed by place as well as name: the assignee and the submitter can be one person,
              and that name then has two rows */}
          {teamNames.map((p, i) => (
            <div key={`${i}:${p.name}`} className="rqp-pc">
              <Face name={p.name} className="mx-ini pb-av rqp-pc-av" />
              <span className="rqp-person-t">
                <span className="rqp-pc-n">{p.name}</span>
                {p.role ? <span className="rqp-pc-r">{p.role}</span> : null}
              </span>
              <button
                className="br-dots rqp-pc-dots"
                type="button"
                aria-label={`More for ${p.name}`}
                disabled={teamPending || assigning || teamGate.busy}
                onClick={(e) => setMenu({ anchor: e.currentTarget, kind: 'team', row: p })}
              >
                {DOTS}
              </button>
            </div>
          ))}
          {teamNames.length === 0 && <EmptyState size="box" icon="people" title="No one on the deal team" line="Nobody is on this request yet. Add the people working on it below." />}
        </div>
        {/* The prototype's own stakeholder control (proto:src/modules-work.js:2349): a pill
            that opens the mx-ap people card, one click to add. */}
        <button
          className="rqp-addsh"
          type="button"
          aria-haspopup="dialog"
          disabled={teamPending || teamGate.busy || !teamPowers.mayAdd}
          title={!teamPowers.mayAdd && !signedIn.loading ? noAddWhy : undefined}
          onClick={addTeam.toggle}
        >
          <span className="rqp-addsh-ic">
            <I d={PLUS} size={14} />
          </span>
          <span>Add a stakeholder</span>
        </button>
        {addTeam.anchor && (
          <PeopleMenu
            anchor={addTeam.anchor}
            onClose={addTeam.close}
            label="Add a stakeholder"
            search="Find someone…"
            empty="Everybody who uses the app is already on this request."
            loading={people.loading ? 'Loading people…' : undefined}
            rows={teamCandidates.map((u) => ({ key: u.id, name: u.name, sub: u.email, face: <Face name={u.name} className="pb-av mx-ap-av" /> }))}
            onPick={(id) => void changeTeam('add', id)}
          />
        )}
      </>
    ),
    activity: activityBody,
  }


  return (
    <div className="rqp-host" ref={setHost}>
      <div
        className={`rqp${docHidden ? ' is-doc-hidden' : ''}${docOver && !docHidden ? ' show-doc' : ''}${paperless ? ' is-paperless' : ''}${cmtFocus ? ' is-cmt-focus' : ''}${leftPinned && leftWidth ? ' is-left-pinned' : ''}`}
        style={leftWidth || docFr ? ({ ...(leftWidth ? { '--rqp-left-w': `${leftWidth}px` } : {}), ...(docFr ? docPaneVars(docFr) : {}) } as CSSProperties) : undefined}
        data-doc-w={docFr ? '' : undefined}
      >
        <div className="rqp-left">
          <div className="br-panes rqp-panes">
            <button className="br-pane rqp-doc-open" type="button" aria-label="Show document" title="Show document"
              onClick={showDoc}
            >
              <span className="br-pane-ic">
                <I d={PAGE} size={16} />
              </span>
            </button>
          </div>
          <div
            className="rqp-left-in"
            ref={leftRef}
            onScroll={(e) => {
              const box = e.currentTarget
              const t = tabsRef.current
              if (!t) return
              setStuck(t.getBoundingClientRect().top - box.getBoundingClientRect().top <= 0.5 && box.scrollTop > 0)
            }}
          >
            <div className="br-top">
              <button className="br-back" type="button" onClick={() => navigate(backToList)}>
                <span className="br-back-a">
                  <I d={BACK} size={15} />
                </span>
                Intake
              </button>
              <div className="br-top-r">
                <StatusButton r={r} className="rqp-stage" chev />
                {/* LB-286: beside the status, as the PM's artifact has it — the way to pick what
                    goes to the signers, only while the request is Out for signature (LB-487; a
                    document's ⋯ menu still sends on any open request). The assignee or a legal admin
                    only (legal-request.r.the-assignee-and-legal-admins-send-and-manage), and only
                    while a document may still go. */}
                {headerSendOn(r.legal_status) && canWorkRequest(signedIn, r.assignee_user_id) && docs.some(isSendable) && (
                  <button className="rqp-sigsel" type="button" onClick={() => setSigOpen('')}>
                    <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M10.5 2.5l3 3L6 13H3v-3l7.5-7.5z" />
                    </svg>
                    Select docs for signature
                  </button>
                )}
                {/* No "Ask Clavia" button here on purpose. The dock's ask bar below already
                    reads "Ask about RQ-…", already collects the question, and is where a
                    person looks for it — so LB-81 repointed THAT at the real agent instead
                    of adding a second control beside this one. Two ask affordances a lawyer
                    could not tell apart, one real and one simulated, is worse than either. */}
                <button className="br-dots" type="button" aria-label="More actions" title="More Actions" onClick={(e) => setMenu({ anchor: e.currentTarget, kind: 'dots' })}>
                  {DOTS}
                </button>
              </div>
            </div>
            <h1 className="br-title rqp-title">{r.title ?? 'Untitled request'}</h1>
            <div className="br-meta rqp-meta">
              <span className="rqp-id">{r.request_key}</span>
              <span className="mt-sep">·</span>
              <span className="rqp-from">From {submitter ?? 'someone in the business'}</span>
              {/* WHERE IT CAME IN, as the prototype's header has it ("From Priya Shah via
                  Outlook"), set off with its own dot like the other parts (asked 2026-11-02), and
                  said as the list's Source column says it: the channel's logo, the quill for one
                  made in the app (Manual), or the source's name alone */}
              {(channel || sourceLabel(r.source)) && (
                <>
                  <span className="mt-sep">·</span>
                  <span className="rqp-from">
                    {'via '}
                    {channel ? (
                      <img className="rqp-via" src={channel.logo} alt="" />
                    ) : (
                      isManualSource(r.source) && <ManualMark className="rqp-via-q" />
                    )}
                    {channel ? channel.name : sourceLabel(r.source)}
                  </span>
                </>
              )}
              <span className="mt-sep">·</span>
              <span className="rqp-due" title={dueSourceSaid(r.due_source)}>
                Due <Due due={r.due} done={!isOpen(r)} />
              </span>
              {r.waiting_on === 'requester' && isOpen(r) && (
                <span className="rqp-wait-w">
                  <span className="mt-sep">·</span>
                  <span className="rqp-wait">Waiting on {eventCtx.first}</span>
                </span>
              )}
            </div>
            <div className="rqp-ctl">
              <AssigneeButton r={r} people={people} />
{/* NO FOLLOW BUTTON (LB-90). Following is being a stakeholder, so Add a
                  stakeholder on the Deal Team tab is the Follow control (pm:answers.md:89). */}
            </div>
            <div ref={tabsRef} className={`br-tabs${stuck ? ' is-stuck' : ''}`} role="tablist">
              {TABS.filter(([k]) => k !== 'comments' || comments.length > 0 || tab === 'comments').map(([k, label]) => (
                <button key={k} className="br-tab" type="button" role="tab" data-k={k} aria-selected={tab === k} onClick={() => setTab(k)}>
                  {label}
                  {/* legal only: the threads whose Word tags name someone off the deal team, still to be asked about */}
                  {k === 'comments' && wordTagThreads > 0 && (
                    <span className="rqp-tab-n rqp-tab-n--ask" title={`${wordTagThreads} Word ${wordTagThreads === 1 ? 'tag needs' : 'tags need'} a deal-team decision`}>
                      {wordTagThreads}
                    </span>
                  )}
                </button>
              ))}
              <span ref={inkRef} className="br-ink" aria-hidden="true" />
            </div>
            <div className="rqp-body" data-tab={tab}>
              {body[tab]}
            </div>
          </div>
          <div className="rqp-dock" hidden={tab === 'activity' || tab === 'comments'}>
            <div className={`mt-ask rqp-ask-bar${tallAsk ? ' is-tall' : ''}`}>
              <span className="rqp-ask-ic">{SPARK_ONE}</span>
              {/* one line that grows with the question, up to the chat box's cap, then scrolls */}
              <textarea
                ref={askRef}
                className="mt-ask-in"
                rows={1}
                aria-label={`Ask about ${r.request_key}`}
                placeholder={`Ask about ${r.request_key}`}
                value={ask}
                // fetch the chat screen's code while they type, so Enter opens it at once
                onFocus={() => void import('@/clavia/assistant/AskAboutRequest')}
                onChange={(e) => setAsk(e.target.value)}
                onKeyDown={(e) => {
                  // Enter asks, Shift+Enter is a new line, as in every chat box; an Enter that picks a
                  // word being composed is the input method's (`isImeKey`, LB-133)
                  if (e.key !== 'Enter' || e.shiftKey || isImeKey(e)) return
                  e.preventDefault()
                  askClavia()
                }}
              />
            </div>
          </div>
        </div>

        {/* the address names a document, and the documents are still being read (LB-571) */}
        {!doc && docId && docsShown.kind === 'loading' && (
          <section className="rqp-right">
            <OpeningNote text="Opening the document…" />
          </section>
        )}
        {doc && ver && (
          <section className={`rqp-right${cmtPane || chgOpen ? ' has-cmts' : ''}`}>
            <header className="rqp-bar">
              <div className="rqp-bar-l">
                {/* shown only on a narrow page, where the document lies over the details */}
                <button className="rqp-doc-back" type="button" onClick={() => setDocOver(false)}>
                  <span>
                    <I d={BACK_D} size={15} />
                  </span>
                  Details
                </button>
                <Tip label={shortTitle(doc, cpName)}>
                  <button className="rqp-docsw" type="button" aria-haspopup="listbox" onClick={(e) => setMenu({ anchor: e.currentTarget, kind: 'doc' })}>
                    <span className="rqp-doc-n">{shortTitle(doc, cpName)}</span>
                    <span className="rqp-ver-c">
                      <S d={CHEV_D} />
                    </span>
                  </button>
                </Tip>
                <Tip label={[ver.name, ver.by].filter(Boolean).join(' · ') || `Version ${at + 1}`}>
                  <button className="rqp-ver" type="button" aria-haspopup="listbox" onClick={(e) => setMenu({ anchor: e.currentTarget, kind: 'ver' })}>
                    {snapEdits ? `v${at + 1} · edited in place · read only` : `v${at + 1}`}
                    <span className="rqp-ver-c">
                      <S d={CHEV_D} />
                    </span>
                  </button>
                </Tip>
              </div>
              <div className="rqp-bar-r">
                {/* the editor's save line (LB-76): Saving… or Saved, left of the comments */}
                {typesHere && saveLine && (
                  <span className="rqp-save-line" aria-live="polite">
                    {saveLine}
                  </span>
                )}
                {/* Comments beside the document (LB-162). The badge counts the threads on THIS
                    document that are not resolved — a replied thread is not finished, so it
                    counts too (`unresolvedComments`). First in the bar, as the reference
                    puts it (proto:src/modules-work.js:3944). */}
                {/* Phase 1 (./commentWriting): no side pane, so no button that opens it */}
                {SIDE_PANE && (
                <Tip label="Comment">
                  <button
                    className="rqp-tool rqp-tool--icon rqp-cmt-btn"
                    type="button"
                    aria-label={cmtPane ? 'Hide the comments' : 'Show the comments'}
                    aria-pressed={cmtPane}
                    onClick={() => setCmtPane((on) => !on)}
                  >
                    <I d={CMT_D} />
                    <span className="rqp-cmt-n" hidden={!openComments}>
                      {openComments || ''}
                    </span>
                  </button>
                </Tip>
                )}
                {/* the signed copy is its PDF: the design's tooltip says so (LB-862) */}
                <Tip label={showsSignedCard(doc, at === latestI) ? 'Download signed PDF' : 'Download'}>
                  <button
                    className="rqp-tool rqp-tool--icon"
                    type="button"
                    aria-label={showsSignedCard(doc, at === latestI) ? 'Download signed PDF' : 'Download'}
                    disabled={wordBusy}
                    onClick={() => download(doc, ver)}
                  >
                    <span>
                      <S d={DOWN_D} w={1.3} size={15} />
                    </span>
                    <span className="rqp-tool-t">Download</span>
                  </button>
                </Tip>
                {/* the request's assignee or a legal admin only (legal-email.create.r.who-may); Create refuses the rest */}
                {canEmail(signedIn, r.assignee_user_id) && (
                  <Tip label={emailButton.tip}>
                    <button className="rqp-tool rqp-tool--icon" type="button" aria-label="Email with Outlook" disabled={emailButton.disabled} onClick={emailButton.onClick}>
                      <img src={outlook} alt="" />
                      <span className="rqp-tool-t">Email with Outlook</span>
                    </button>
                  </Tip>
                )}
                {/* Legal only: Word's file is one shared copy holding every thread, so it is kept
                    to legal (Legal Document | SharePoint refuses the rest) */}
                {legal && (
                  <Tip label={wordOffForSigned(doc) ? SIGNED_NO_WORD : pdfComparison(ver) ? NO_WORD_FOR_REDLINE : wordLabel(doc, ver)}>
                    <button
                      className="rqp-tool rqp-tool--word"
                      type="button"
                      aria-label={wordOffForSigned(doc) ? 'Open in Word' : wordLabel(doc, ver)}
                      disabled={wordBusy || pdfComparison(ver) || wordOffForSigned(doc)}
                      onClick={() => openWord(doc, ver)}
                    >
                      <img src={word} alt="" />
                      <span className="rqp-tool-t">{wordOffForSigned(doc) ? 'Open in Word' : wordLabel(doc, ver)}</span>
                    </button>
                  </Tip>
                )}
                {/* the document folds away, and the request takes the whole page; open comments close with it
                    (proto:src/modules-work.js:3949) */}
                <Tip label="Close">
                  <button
                    className="rqp-fold"
                    type="button"
                    aria-label="Close the document"
                    onClick={() =>
                      // closing the pane leaves the version typed into: that may ask first (LB-460)
                      leaveRef.current(() => {
                        setCmtPane(false)
                        setChgPane(false)
                        setDocHidden(true)
                      })
                    }
                  >
                    <I d={X_D} />
                  </button>
                </Tip>
              </div>
            </header>
            <div className="rqp-docbody">
              <div className={`rqp-scroll${workHere || addingHere ? ' is-working' : drawsWord ? ' is-frame' : ''}`} ref={docScrollRef}>
                {workHere ? (
                  // the version on show as the compare began: its steps in its place (LB-481)
                  <CompareWorkCard work={workHere.work} run={workHere.run} onRetry={workHere.retry} onClose={() => setComparing(null)} />
                ) : addingHere ? (
                  // a file being put on the request: its steps where it will open (LB-559)
                  <PaneWorkCard
                    work={addingHere.work}
                    run={addingHere.run}
                    beatMs={WAIT.upload.beatMs}
                    slow={WAIT.upload.slow}
                    onRetry={addingHere.retry}
                    onClose={() => {
                      addingHere.drop?.()
                      setAdding(null)
                    }}
                  />
                ) : DOCUMENT_EDITING ? (
                <>
                {/* no signed card here: it shows only with DOCUMENT_EDITING off, in VersionDocxView (the
                    book's LB-862 not-built note, legal-document.r.a-signed-document-shows-a-card-not-a-preview) */}
                {/* why the version on show is read only, any version (LB-561): above the page, or, in the
                    read-only editor, under its toolbar with the other bars. Above the looking-at line of an older one */}
                {!(readsLive && verDoc) && readOnlyLine}
                {/* an older version's line: above the page, or on the typed words under their toolbar (SnapshotView) */}
                {at !== latestI && !(snapEdits && snapDoc) && oldLine}
                {snapEdits && snapDoc ? (
                  <SnapshotView
                    key={`${doc.id}:${at}:${snapEdits.docVersion}`}
                    artifactId={snapDoc}
                    docVersion={snapEdits.docVersion}
                    // the requester side reads it as it reads the live doc: people's tracked edits not drawn, Clavia's drawn
                    peoplePlain={!legal}
                    notice={at !== latestI ? oldLine : null}
                  />
                ) : typesHere && verDoc ? (
                  <LiveDocEditor
                    // one editor per version's doc (LB-561): switching version draws it again, and the
                    // save waiting on the old one is sent into the version it was typed into as it
                    // closes. A new version (an upload) draws it again too. Word's text landing is
                    // not in the key (LB-507): it reaches the open page paragraph by paragraph
                    key={`${doc.id}:${doc.versions.length}:${at}:${verDoc}`}
                    artifactId={verDoc}
                    documentId={doc.id}
                    version={ver.position ?? at + 1}
                    docxUrl={docxUrl}
                    pageRef={pageRef}
                    onActivity={() => refresh(ENTITY.legalActivity)}
                    onSaveLine={setSaveLine}
                    handle={liveHandle}
                    onWrote={() => {
                      wroteInto({ docId: doc.id, version: ver.position ?? at + 1, editedAt: Date.now() })
                    }}
                    userId={signedIn.userId}
                    userName={signedIn.name}
                    canResolve={legal}
                    showChanges={chgOpen}
                    onShowChanges={(on) => {
                      setChgPane(on)
                      if (on) setCmtPane(false)
                    }}
                    changesSlot={chgSlot}
                    wordClashes={doc.wordClashes}
                    nameOf={nameOf}
                    onRemoteChange={onRemoteChange}
                    // the row's "Editing in Word" line: the page asks for a sync every 2 s (LB-535)
                    // this version's own Word session (`editorFile.versions["<n>"]`, PM ruling 6)
                    wordLive={versionInWord(doc.wordSessions ?? [], ver.n ?? at + 1)}
                    // and the page's sync asks for that version's session (LB-561) while more than one
                    // version is in Word; with one, the sync's own default (the session opened last) is
                    // that one, which also covers a session from before LB-561 that names no version
                    wordVersion={(doc.wordSessions ?? []).length > 1 ? (ver.n ?? at + 1) : undefined}
                  />
                ) : readsLive && verDoc ? (
                  <LiveDocEditor
                    key={`ro:${doc.id}:${doc.versions.length}:${at}:${verDoc}`}
                    readOnly
                    notice={readOnlyLine}
                    artifactId={verDoc}
                    documentId={doc.id}
                    docxUrl={docxUrl}
                    pageRef={pageRef}
                    userId={signedIn.userId}
                    showChanges={chgOpen}
                    onShowChanges={(on) => {
                      setChgPane(on)
                      if (on) setCmtPane(false)
                    }}
                    changesSlot={chgSlot}
                    onUnavailable={() => {
                      const id = verDoc
                      if (id) setLiveUnreadable((s) => new Set(s).add(id))
                    }}
                  />
                ) : showDocx && docxUrl ? (
                  <div className="rqp-docx" ref={pageRef}>
                    <DocxPreview url={docxUrl} onState={(state) => setDocx({ url: docxUrl, state })} />
                  </div>
                ) : (
                <VersionText ver={ver} blocks={verBlocks} loading={fallbackWords.loading} tracked={false} pageRef={pageRef} />
                )}
                </>
                ) : (
                // VIEW ONLY (DOCUMENT_EDITING off): the version's Word file, drawn by docx-preview
                <>
                {/* an older version's line: what it is, and Back to the latest (LB-590) */}
                {at !== latestI && oldLine}
                <VersionDocxView
                  // another document or version is another file; the newest one is looked at again
                  // whenever the documents are read again (Word's sync, Clavia's edits)
                  key={paneKey}
                  choice={pane?.choice}
                  doc={doc}
                  ver={ver}
                  latest={at === latestI}
                  label={`v${at + 1}`}
                  userId={signedIn.userId}
                  withEdits={!!snapEdits}
                  again={docRows}
                  title={shortTitle(doc, cpName)}
                  onState={(k) => setDocxFailedAt(isDocxFailure(k) ? paneKey : null)}
                  // the signed card alone (LB-862): who signed it, Download PDF, and for legal where it is filed
                  envelope={envelopeForDoc(r.envelopes, doc.id)}
                  onDownload={() => download(doc, ver)}
                  downloadBusy={wordBusy}
                  legal={legal}
                  counterparty={cpName}
                  fallback={
                    // its stored text, tracked changes always shown (2026-11-12)
                    <VersionText ver={ver} blocks={verBlocks} loading={fallbackWords.loading} tracked pageRef={pageRef} />
                  }
                />
                </>
                )}
              </div>
              {/* the changes column, filled by the editor (its change cards); in the comments' place */}
              {chgShown && !cmtPane && <aside className="rqp-cpanel rqp-tc-pane" aria-label="Changes" ref={setChgSlot} />}
              {/* the side pane: Comments, Playbook and Ask Clavia, off in Phase 1 (./commentWriting) */}
              {SIDE_PANE && cmtShown && !chgOpen && (
                <CommentsPane
                  documentId={doc.id}
                  version={at + 1}
                  comments={comments}
                  loading={commentsLoading}
                  people={people}
                  pageRef={pageRef}
                  scrollRef={docScrollRef}
                  text={verText}
                  anchorable={anchorable}
                  wordVersion={wordVersionOf(doc, ver.n ?? at + 1)}
                  request={r}
                  draft={draft}
                  onDraft={setDraft}
                  error={commentsError ? failureMessage(commentsError, 'The comments could not be read.') : undefined}
                  // the Playbook tab: the legal side's only (LB-551)
                  playbook={legal ? <DocPlaybook doc={paneDoc ?? doc} request={r} pageRef={pageRef} at={at} /> : undefined}
                  // the Ask Clavia tab: the legal side's only (LB-553)
                  ask={legal ? <DocAsk doc={paneDoc ?? doc} request={r} pageRef={pageRef} at={at} /> : undefined}
                  onClose={() => {
                    setCmtPane(false)
                    setDraft(null)
                  }}
                />
              )}
            </div>
          </section>
        )}
        {/* the line between the request and its document: dragged, it resizes the document as the
            chat's canvas line does (canvas.set-width, LB-584); hidden by the sheet wherever the
            document is not beside the request */}
        <div className="rqp-split" role="separator" aria-orientation="vertical" aria-label="Resize the panes" title="Drag to resize" tabIndex={0} onPointerDown={dragDoc} />
      </div>

      {/* Select words in the document and this appears beside them; pressing it opens the pane
          with a draft on those words. Never offered on a version with no text to select — see
          `anchorable`. */}
      {selected && legal && selectionStartsComment() && (
        <SelectionButton
          at={selected}
          onPick={() => {
            setCmtPane(true)
            setDraft({ quote: selected.quote })
            clearSelection()
            // The words stay marked by the pane's own draft highlight, so the browser's own
            // selection is dropped: two overlapping marks on the same words read as a bug.
            getSelection()?.removeAllRanges()
          }}
        />
      )}

      {voidEdit && (
        <VoidDialog
          envelope={voidEdit.e}
          action="Void and edit"
          lead="Nobody can sign what went out, and any signatures already given stop counting. The documents unlock, and you choose the new version's file next."
          onClose={() => setVoidEdit(null)}
          onVoid={async (reason) => {
            await envelopeAction({ op: 'void', requestId: r.id, envelopeId: voidEdit.e.id!, provider: voidEdit.e.provider, reason })
            refresh(ENTITY.legalRequest, ENTITY.legalActivity, ENTITY.legalDocument)
            const pickFile = () => {
              newVersionFor.current = { d: { ...voidEdit.d, signing: 'voided', locked: false } }
              newVersionInput.current?.click()
            }
            // the browser may refuse a file picker opened this long after the click, so the toast
            // carries the same step as a button of its own
            toast.success('Voided. Choose the new version', { action: { label: 'Choose file', onClick: pickFile } })
            pickFile()
          }}
        />
      )}
      {changing && (
        <ChangeSignerDialog
          envelope={changing.e}
          choices={changing.choices}
          onClose={() => setChanging(null)}
          onChange={async (signer, to) => {
            await envelopeAction({ op: 'change_signer', requestId: r.id, envelopeId: changing.e.id!, provider: changing.e.provider, signer, to })
            toast.success(`${to.name} signs instead, and was sent the email`)
            refresh(ENTITY.legalRequest, ENTITY.legalActivity, ENTITY.legalDocument)
          }}
        />
      )}
      {sigOpen != null && (
        <SendForSignatureDialog
          requestKey={requestKey ?? ''}
          docs={docs}
          // at the version on screen when it opens on the document shown, else at the latest
          start={firstPick(docs, sigOpen || doc?.id, (sigOpen || doc?.id) === doc?.id ? at : undefined)}
          openComments={(id) => unresolvedComments(threadsOn(id))}
          connected={sendBindingFor(providerOf(signing)) === LEGAL_INTAKE_DOCUSIGN_CALL}
          short={(d) => shortTitle(d, cpName)}
          onClose={() => setSigOpen(null)}
          // LB-616: the documents alone go to DocuSign (legal-request.r.the-send-hands-the-documents-to-docusign);
          // nobody is named here (legal-request.r.the-send-dialog-picks-documents-alone)
          onSend={async (picked: SignatureDoc[]) => {
            const { prepareUrl } = await handToDocuSign({
              requestId: r.id,
              documents: picked.map((p) => ({ documentId: p.docId, v: p.v })),
            })
            // the new draft shows here, and the 45-second read starts for it (LB-620)
            refresh(ENTITY.legalRequest, ENTITY.legalActivity, ENTITY.legalDocument)
            return prepareUrl
          }}
        />
      )}
      {/* the Comments tab: which document's comments, and how many are still open on each
          (proto src/modules-work.js:3763) */}
      {menu?.kind === 'cmtdoc' && (
        <PopMenu
          anchor={menu.anchor}
          align="start"
          // a request can hold many documents: past about eight rows the list scrolls
          maxHeight={320}
          onClose={() => setMenu(null)}
          items={docs.map((d) => ({
            label: shortTitle(d, cpName),
            keyHint: String(unresolvedComments(threadsOn(d.id)) || ''),
            tick: d.id === cmtDoc?.id,
            run: () => {
              setCmtDocId(d.id)
              openDoc(d.id)
            },
          }))}
        />
      )}
      {menu?.kind === 'doc' && (
        <ListFrom
          anchor={menu.anchor}
          label="Documents"
          onClose={() => setMenu(null)}
          rows={docs.map((d) => ({
            key: d.id,
            on: d.id === doc?.id,
            lead: <Tile kind="file" ext={extOf(d.title)} />,
            name: shortTitle(d, cpName),
            // a long name ends in … in the list; its whole title on hover (proof.a-long-nda-in-the-view-and-the-panel)
            title: titleOf(d),
            sub: d.versions.length ? `v${d.versions.length} · ${pbWhen(d.versions[d.versions.length - 1]!.when)}` : undefined,
            run: () => openDoc(d.id),
          }))}
          ruled={false}
          actions={[
            {
              key: 'add',
              lead: <span className="rqp-ver-add rqp-ver-add--doc"><I d={PLUS} size={13} /></span>,
              name: upload.isUploading ? 'Uploading…' : addingDoc ? 'Adding…' : 'Add another document',
              // Word only: their paper is .docx (LB-192), whatever the prototype's line says
              sub: 'Word (.docx)',
              run: () => {
                if (!upload.isUploading && !addingDoc) newDocInput.current?.click()
              },
            },
          ]}
        />
      )}
      {renameVer && (
        <RenameVersionDialog
          n={renameVer.n}
          name={renameVer.name}
          busy={changingDoc || docGate.busy}
          onClose={() => setRenameVer(null)}
          onSave={(name) => doRenameVersion(renameVer.d, renameVer.n, name)}
        />
      )}

      {emailing && doc && (
        <EmailWithOutlook
          requestKey={requestKey ?? ''}
          docs={docs}
          docId={doc.id}
          at={at}
          create={(m) => emailCreate({ requestId: r.id, documentId: doc.id, ...m })}
          onDone={(say) => {
            toast.success(say)
            refresh(ENTITY.legalActivity)
          }}
          onClose={() => setEmailing(false)}
        />
      )}
      {replyPick && (
        <PopMenu
          anchor={replyPick.anchor}
          onClose={() => setReplyPick(null)}
          items={(replyPick.e.email?.doc_ids ?? []).map((id) => {
            const d = docs.find((x) => x.id === id)
            return { label: d ? shortTitle(d, cpName) : 'A removed document', run: () => addReplyVersion(replyPick.e, id) }
          })}
        />
      )}
      {menu?.kind === 'ver' && doc && (() => {
        // the menu of the document it was opened from: a row's pill opens its own document's list
        // and changes nothing on screen until a version is picked (the reference's docRow pill)
        // read fresh: the list may have been rebuilt (or the document deleted) since the menu opened
        const md = menu.d ? docs.find((x) => x.id === menu.d!.id) : doc
        if (!md) return null
        const cur = md.id === doc.id
        const mLatest = md.versions.length - 1
        const mAt = cur ? at : mLatest
        return (
        <ListFrom
          anchor={menu.anchor}
          label="Versions"
          onClose={() => setMenu(null)}
          rows={md.versions
            .flatMap((v, i) => {
              const row = {
                key: String(i),
                on: i === mAt,
                lead: <span className="rqp-ver-v">v{i + 1}</span>,
                name: `${v.name}${i === mLatest ? ' · Latest' : ''}`,
                sub: `${pbWhen(v.when)} · ${v.by}${cur ? commentCount(openByVersion.get(i + 1) ?? 0) : ''}`,
                // typed into in place before the next was uploaded (LB-459): said here, and it opens with those words (LB-590)
                note: v.edits ? `Edited in place by ${v.edits.byName ?? 'someone'}` : undefined,
                run: () => {
                  if (!cur) return openDoc(md.id, i === mLatest ? undefined : i + 1)
                  setVi(i === mLatest ? null : i)
                  showDoc()
                },
              }
              // one row per version: its typed words are that version, not a second v<n> (LB-590)
              return [row]
            })
            .reverse()}
          // the prototype's version menu (modules-work.js, docRow): under the versions, a rule,
          // then Upload a New Version and Compare
          actions={[
            // a comparison takes a new version like any document (legal-document.add.r.a-comparison-takes-new-versions)
            {
              key: 'upload',
              lead: <span className="rqp-ver-add"><I d={PLUS} size={13} /></span>,
              name: 'Upload a New Version',
              // the same stop as the ⋯ menu's: none while it is out, none once signed (S-27, S-29)
              disabled: !!newVersionBlock(md, r.envelopes),
              why: newVersionBlock(md, r.envelopes) ?? undefined,
              run: () => {
                newVersionFor.current = { d: md }
                newVersionInput.current?.click()
              },
            },
            // COMPARE (LB-194, on since LB-76): bound to `Legal Document | Compare`. As in the
            // reference, the new side starts on the document's latest version, the old on the one before.
            // the legal side only, as editing is (dec.2026-11-03.only-legal-types-into-a-document)
            ...(COMPARE_IN_VERSION_MENU && legal
              ? [{ key: 'compare', lead: <span className="rqp-ver-add">{COMPARE13}</span>, name: 'Compare', run: () => openCompare(md, mAt) }]
              : []),
            // REVIEW AS THEIR CHANGES, HIDDEN (asked 2026-11-02): the version on show read as the
            // other side's markup of the one before it. Offered on a version that is not a
            // comparison, not v1, and has no round yet (the prototype's canReview)
            ...(REVIEW_IN_VERSION_MENU && canReview(md.versions, mAt, rounds[md.id] ?? [])
              ? [
                  {
                    key: 'review',
                    lead: <span className="rqp-ver-add">{EYE13}</span>,
                    name: `Review v${mAt + 1} as ${sideOf(cpName)}’s Changes`,
                    run: () => {
                      const made = roundFromVersions(md.versions, mAt + 1, mAt)
                      if (!made) return void toast(`v${mAt + 1} cannot be compared yet: its text is not read.`)
                      setRounds((all) => ({ ...all, [md.id]: [...(all[md.id] ?? []), made] }))
                      setOpenRound({ docId: md.id, v: made.v })
                    },
                  },
                ]
              : []),
          ]}
        />
      )
      })()}
      {versionUp && (
        <UploadVersionDialog
          file={versionUp.file}
          d={versionUp.d}
          title={shortTitle(versionUp.d, cpName)}
          counterparty={cpName}
          onClose={() => {
            // a file uploaded for a version that was never added is let go with the dialog
            if (versionUploaded.current) upload.removeFile(versionUploaded.current.up.id)
            versionUploaded.current = null
            setVersionUp(null)
          }}
          // LB-342: the dialog closes only once the version is in; a failure keeps it open
          // with the typed version name and comment
          onUpload={(v, reached) => uploadVersion(versionUp.d, versionUp.file, v, reached)}
        />
      )}
      {compareFrom && (
        <CompareDialog
          docs={docs}
          start={compareFrom}
          short={(d) => shortTitle(d, cpName)}
          onClose={() => setCompareFrom(null)}
          onRun={(a, b, asVersion, name) => {
            setCompareFrom(null)
            void compareGate.run(() => runCompare(a, b, asVersion, name))
          }}
        />
      )}
      {menu?.kind === 'team' && menu.row && (
        <PopMenu
          anchor={menu.anchor}
          onClose={() => setMenu(null)}
          items={[teamRemove(menu.row)]}
        />
      )}
      {menu?.kind === 'docdots' && menu.d && (
        <PopMenu
          anchor={menu.anchor}
          onClose={() => setMenu(null)}
          items={wordWhy(menu.d, doc?.id === menu.d.id ? at : menu.d.versions.length - 1, (() => {
            const d = menu.d
            const last = d.versions[d.versions.length - 1] as LiveVersion | undefined
            // the version this row shows, which Rename renames
            const shownAt = doc?.id === d.id ? at : d.versions.length - 1
            const shownVer = d.versions[shownAt]
            // the version Word opens: the one this row shows, exactly, comparisons included (PM ruling 3);
            // none when it is an old comparison PDF (LB-194)
            const v = shownVer && !pdfAt(d, shownAt) ? (shownVer as LiveVersion) : undefined
            return [
              ...(legal ? [{ label: wordLabel(d, shownVer as LiveVersion | undefined), img: word, disabled: !v || wordBusy, run: () => v && openWord(d, v) }] : []),
              {
                label: 'Download',
                icon: 'download' as const,
                disabled: !last,
                run: () => last && download(d, last),
              },
              // the prototype's menu (modules-work.js docDots, LB-319): Open in Word, Download,
              // Upload a New Version, Rename, then Delete. One Upload a New Version, as in the
              // version menu: its dialog asks whose paper it is, so the menu no longer splits it
              // into Upload Their Markup and Upload Our Revision. Compare follows Upload, for the
              // legal side (feat.intake-documents.scope.compare is in since 2026-11-03).
              // a comparison takes a new version like any document (legal-document.add.r.a-comparison-takes-new-versions)
              // the prototype's circular arrow (icon: 'retry'), as the design draws it (LB-348)
              {
                label: 'Upload a New Version',
                icon: 'retry' as const,
                disabled: !!newVersionBlock(d, r.envelopes),
                why: newVersionBlock(d, r.envelopes) ?? undefined,
                run: () => {
                  newVersionFor.current = { d }
                  newVersionInput.current?.click()
                },
              },
              // VOID AND EDIT (spec §10.5, S-29's one way through): voids the envelope
              // carrying it, with a reason, then opens the new version's file picker
              ...(d.signing === 'out' && canWorkRequest(signedIn, r.assignee_user_id)
                ? (() => {
                    const e = liveEnvelopes(r.envelopes).find((x) => x.docs?.some((y) => y.documentId === d.id))
                    return e ? [{ label: 'Void and Edit', icon: 'rename' as const, run: () => setVoidEdit({ d, e }) }] : []
                  })()
                : []),
              // SEND FOR SIGNATURE (LB-286), the second place a send starts (S-13): the dialog
              // opens with this document picked. Same people and statuses as the header button.
              ...(canSendOn(r.legal_status) && canWorkRequest(signedIn, r.assignee_user_id)
                ? [
                    {
                      label: 'Send for Signature',
                      icon: 'sign' as const,
                      disabled: !!sendMenuBlock(d),
                      why: sendMenuBlock(d) ?? undefined,
                      run: () => setSigOpen(d.id),
                    },
                  ]
                : []),
              // REMIND SIGNERS (LB-521), for the envelope carrying this document while it is out and
              // someone has still to sign; the assignee or a legal admin
              // (legal-request.r.the-assignee-and-legal-admins-send-and-manage)
              ...(() => {
                const e = remindableEnvelopeFor(r.envelopes, d.id, mayManageSigning)
                return e ? [{ label: 'Remind signers', icon: 'sign' as const, disabled: reminding, run: () => void remindSigners(e) }] : []
              })(),
              // THE REST OF THE SIGNATURES TAB (LB-540, the PM's choice): beside Remind signers, for the
              // newest envelope carrying this document, with the tab's own who-may (`docSigningMenu`).
              // No Void signature request (LB-890): Void and Edit above is the menu's one void
              ...(() => {
                const m = docSigningMenu(r.envelopes, { id: d.id, signing: d.signing, versions: d.versions as LiveVersion[] }, mayManageSigning)
                if (!m) return []
                const items: MenuEntry[] = []
                if (m.changeSigners.length) items.push({ label: 'Change signer…', icon: 'rename', run: () => setChanging({ e: m.envelope, choices: m.changeSigners }) })
                if (m.sendAgain) items.push({ label: 'Send again', icon: 'retry', disabled: sendingAgain, run: () => void sendAgain(m.envelope) })
                if (m.certificate) {
                  const url = m.certificate.url
                  items.push({
                    label: 'Download certificate',
                    icon: 'download',
                    disabled: !url,
                    why: url ? undefined : 'This envelope completed before certificates were kept',
                    run: () =>
                      url &&
                      void saveFromUrl(url, safeFileName(`${d.title.replace(/\.\w+$/, '')} certificate of completion.pdf`, 'Certificate')).then(
                        (name) => name && toast.success(`“${name}” is downloading`),
                      ),
                  })
                }
                return items
              })(),
              // COMPARE (LB-194), the reference's place for it, behind the same flag as the version menu
              ...(COMPARE_IN_VERSION_MENU && legal ? [{ label: 'Compare', icon: 'compare' as const, run: () => openCompare(d, d.versions.length - 1) }] : []),
              // RENAME, the only one (LB-348): the version the row shows — the one on screen for
              // the open document, the newest for any other — and never the document's title
              ...(shownVer
                ? [{
                    label: 'Rename',
                    icon: 'rename' as const,
                    run: () => setRenameVer({ d, n: shownAt + 1, name: shownVer.name }),
                  }]
                : []),
              // asks first (LB-329); the dialog runs doDeleteDoc. Off while the document is out for
              // signature or signed (legal-request.r.an-envelope-out-blocks-delete-and-new-versions). A Legal role's only, as the
              // server checks (legal-document.delete.r.only-legal-may-delete).
              ...(legal
                ? ([{ rule: true }, { label: 'Delete', icon: 'trash' as const, danger: true, disabled: !!deleteBlock(d), why: deleteBlock(d) ?? undefined, run: () => setConfirmDeleteDoc(d) }] as MenuEntry[])
                : []),
            ]
          })())}
        />
      )}
      {menu?.kind === 'dots' && (
        <PopMenu
          anchor={menu.anchor}
          onClose={() => setMenu(null)}
          // The PM's menu, in the reference's order (pm:request-2026-10-28.md:90): Open Requester View, Share, Copy Link, then Delete Request below a rule,
          // with the reference's "Message <first name>" above them, where it has it.
          items={[
            // MESSAGE THE REQUESTER (LB-177), first, as the reference has it
            // (proto:src/modules-work.js:2772). It is offered only when there is somebody to
            // write to and that somebody is not you — the reference gates on the same test.
            //
            // IT POSTS NOTHING. The item opens the composer and that is all; the one write is
            // behind the composer's own button, where the words that say what really happens
            // can be read first.
            ...(mayMessage
              ? [{ label: `Message ${first}`, icon: 'ask' as const, run: () => setMsgOpen(true) }]
              : []),
            // NO MARK AS COMPLETED (2026-11-14): "there is no mark as completed"; a fully signed
            // request moves itself to Signed (legal-request.r.a-fully-signed-request-moves-itself)
            { label: 'Open Requester View', icon: 'open', run: () => navigate(`/intake/${r.request_key}/requester`, { state: wayBack }) },
            // Share is the link, said for legal: it grants nothing, anyone in legal can already open it
            { label: 'Share', icon: 'share', run: () => navigator.clipboard?.writeText(location.href).then(() => toast.success('Link copied. Anyone in legal can open it.')) },
            { label: 'Copy Link', icon: 'copy', run: () => navigator.clipboard?.writeText(location.href).then(() => toast.success('Link copied')) },
            // No Run the Routing Rules Again (LB-440, LB-428): routing is not in this phase
            // (pm:answers.md:86 "Part 1 ships with all approvals, routing and signing rules switched off").
            // The rules still run once, at submission; nothing on this page runs them again.
            // DELETE (legal-request.delete.t.menu-item). Offered only to a lawyer or a legal
            // admin — `q.obj-lb-request-delete-who-may` is still open and recommends admins
            // only, so this is the WIDER of the two readings and may have to narrow; the
            // automation refuses independently, so the gate here is about not showing a
            // control that would only refuse, never the boundary itself.
            //
            // Below a rule and marked `danger`, so it does not sit flush against Copy Link.
            // It opens the dialog; it never deletes. The warning is in the dialog, not here.
            ...(mayDelete
              ? ([{ rule: true },
                  {
                    label: 'Delete Request',
                    icon: 'trash',
                    danger: true,
                    // S-29: not while a signature request is out; it is voided first
                    disabled: liveEnvelopes(r.envelopes).length > 0,
                    why: liveEnvelopes(r.envelopes).length > 0 ? 'A signature request is out. Void it from its document’s ⋯ menu first.' : undefined,
                    run: () => setConfirmDelete(true),
                  }] as MenuEntry[])
              : []),
          ]}
        />
      )}

      {/* THE ONLY THING BETWEEN A PRESS AND PERMANENT LOSS. There is no undo: the delete takes
          the request, every line of its thread, every document with all its versions and every
          comment, and `dec.2026-10-28.delete-is-a-hard-delete` is a one-way door.

          The words are the prototype's (LB-577, legal-request.delete.t.menu-item): "Delete
          RQ-…?", then the request's title, that its documents and history are deleted, and that
          the person who asked is not told. */}
      {/* ONE file input for every document row, clicked through a ref. One per row would grow
          with the list and they would all be identical; the row is carried in
          `newVersionFor` instead, set by the menu item just before the click. */}
      <input
        ref={newVersionInput}
        type="file"
        hidden
        accept={DOCX_ACCEPT}
        onChange={(e) => {
          const picked = [...(e.target.files ?? [])]
          e.target.value = ''
          void addNewVersion(picked)
        }}
      />
      {/* the document menu's Add another document: the same pick as the Documents tab's own */}
      <input ref={newDocInput} type="file" hidden multiple accept={DOCX_ACCEPT} disabled={upload.isUploading || addingDoc} onChange={pickTheirPaper} />

      {liftAsk && (
        <ClaviaConfirm
          {...LIFT_OUT_CONFIRM}
          tone="primary"
          onConfirm={() => void doLiftOut(liftAsk)}
          onClose={() => setLiftAsk(null)}
        />
      )}

      {confirmDeleteDoc && (
        <ClaviaConfirm
          title={documentDeleteTitle(confirmDeleteDoc.title)}
          lead={documentDeleteLead(r.request_key, confirmDeleteDoc.signing)}
          action="Delete"
          disabled={changingDoc || docGate.busy}
          onConfirm={() => void doDeleteDoc(confirmDeleteDoc)}
          onClose={() => setConfirmDeleteDoc(null)}
        />
      )}

      {/* ADD THEM FIRST (LB-430): the alert the rule gives a Legal writer who tags somebody
          outside the deal team. Cancel posts nothing and leaves the words in the box. */}
      {addFirst && (
        <ClaviaConfirm
          {...dealTeamAsk(addFirst.outside, r.request_key)}
          tone="primary"
          disabled={posting || teamPending || sayGate.busy}
          onConfirm={() => void addThenPost(addFirst)}
          onClose={() => setAddFirst(null)}
        />
      )}

      {/* THE ROOM'S CONFIRM (LB-953): a note to the asker where somebody outside the request is
          in the channel. Cancel posts nothing and leaves the words in the box. */}
      {roomAsk && (
        <ClaviaConfirm
          key={roomAsk.view.key}
          {...roomConfirmAsk(roomAsk.view, r.request_key)}
          tone="primary"
          disabled={posting || sayGate.busy}
          onConfirm={() => void postConfirmed(roomAsk)}
          onClose={() => setRoomAsk(null)}
        />
      )}

      {pausePopupShows(pausePopup, pausedIds, legal) && (
        <WordPausedDialog docs={docs} legalAdmin={isLegalAdmin(signedIn)} onClose={() => setPausePopup((s) => closePausePopup(s, pausedIds))} />
      )}

      {restart && (
        <ClaviaDialog
          label="Restart the approval?"
          className="pb-confirm"
          role="alertdialog"
          busy={restart.busy}
          backdrop={false}
          onClose={() => void answerRestart(false)}
        >
          {() => {
            const words = restartQuestion(restart.label, restart.pending)
            return (
              <>
                <h2 className="pb-dlg-t">{words.ask}</h2>
                <p className="pb-confirm-lead">{words.line}</p>
                {restart.error && (
                  <p className="pb-confirm-lead" role="alert">
                    {restart.error}
                  </p>
                )}
                <footer className="pb-confirm-foot">
                  {restart.error ? (
                    <button className="pb-btn" type="button" onClick={leaveWithoutRestart}>
                      {restart.then ? 'Leave without restarting' : 'Close'}
                    </button>
                  ) : (
                    <button className="pb-btn" type="button" autoFocus disabled={restart.busy} onClick={() => void answerRestart(false)}>
                      Keep it
                    </button>
                  )}
                  <button className="pb-btn pb-btn--primary" type="button" disabled={restart.busy} onClick={() => void answerRestart(true)}>
                    {restart.busy ? 'Restarting…' : restart.error ? 'Try again' : 'Restart approval'}
                  </button>
                </footer>
              </>
            )
          }}
        </ClaviaDialog>
      )}

      {confirmDelete && (
        <ClaviaConfirm
          title={requestDeleteTitle(r.request_key)}
          lead={requestDeleteLead(r.title, submitter)}
          action="Delete"
          disabled={deleting || deleteGate.busy}
          onConfirm={() => void runDelete({ id: r.id, key: r.request_key })}
          onClose={() => setConfirmDelete(false)}
        />
      )}

      {/* THE MESSAGE COMPOSER (LB-177), in the prototype's dialog (`noteDlg`). It says where the
          message goes before the press: out to the asker's thread on a request joined to one
          (LB-953, after showing who else is in that channel and asking a confirm when anybody
          there is outside the request), and recorded on the request, not sent, on any other.
          And it says what the press does to the status when a question moves it. */}
      {msgOpen && (
        <MessageRequesterDialog
          first={first}
          lead={
            joined
              ? `Goes to ${first} in ${channel?.name ?? sourceLabel(r.source)}`
              : `Goes on ${r.request_key} for ${first}, who reads it in their requester view. Nothing is sent.`
          }
          value={msg}
          onChange={setMsg}
          hint={
            isOpen(r) && canWorkRequest(signedIn, r.assignee_user_id) && msg.includes('?')
              ? `It asks a question, so ${r.request_key} is marked as waiting on ${first}.`
              : null
          }
          room={
            msgToRoom && (
              <>
                <RoomNote view={room} loading={channelRoom.loading} />
                {msgAsked && room && <p className="rqp-empty">{roomConfirmAsk(room, r.request_key).lead}</p>}
              </>
            )
          }
          action={msgAsked ? 'Yes, send it' : joined ? 'Send' : 'Post'}
          busy={posting || msgGate.busy}
          canSend={!!msg.trim() && !posting && !msgGate.busy && !(msgToRoom && channelRoom.loading)}
          onSend={() => void sendMessage()}
          onClose={() => {
            setMsgOpen(false)
            setMsgRoomAsk(null)
          }}
        />
      )}
    </div>
  )
}
