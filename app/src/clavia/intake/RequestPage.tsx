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
import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import PopMenu, { type MenuEntry } from '@/clavia/chat/PopMenu'
import { ClaviaQuill } from '@/clavia/Quill'
import type { DocVersion, IntakeDocument } from '@/clavia/data/intake'
import { pbWhen } from '@/clavia/data/playbookStore'
import { Face } from '@/clavia/shared/Face'
import { Tile, extOf } from '@/clavia/shared/cells'
import { ListFrom, PeopleMenu, useMenuAnchor } from '@/clavia/shared/Menus'
import {
  AssigneeButton,
  Due,
  DueField,
  FieldPicker,
  FollowButton,
  StatusButton,
  daysUntil,
  dueSourceSaid,
  isOpen,
  statusOf,
  useEditField,
} from '@/clavia/intake/common'
import {
  ENTITY,
  HANDLING_LABEL,
  PAPER_LABEL,
  REQUEST_STAGE_LABEL,
  REQUEST_STATUS_LABEL,
  REQUEST_TYPE_LABEL,
  SOURCE_LABEL,
  TEAM_LABEL,
  WAITING_ON_LABEL,
  failureMessage,
  labelOf,
  memberName,
  toIso,
  toLegalFile,
  toLegalType,
  useAddLegalDocument,
  useAddRequestNote,
  useChangeDealTeam,
  useCheckDetails,
  useDocumentVersions,
  useIntakeUpload,
  useMemberIndex,
  useRefresh,
  useRequest,
  useRequestActivity,
  useRequestDocuments,
  useRouteRequest,
  type CheckDetailsResult,
  type DocumentVersionRow,
  type MemberIndex,
  type RequestActivityRow,
  type RequestDocumentRow,
} from '@/data'
import word from '@/clavia/icons/brand/word.svg'
import outlook from '@/clavia/icons/brand/outlook.svg'

type Tab = 'summary' | 'docs' | 'details' | 'team' | 'activity'

/** A Deal Team row, and what its ⋯ Remove does: a deal-team remove, an unassign, or nothing. */
type TeamRow = { name: string; role: string; remove: { userId: string } | 'assignee' | null }
const TABS: [Tab, string][] = [
  ['summary', 'Overview'],
  ['docs', 'Documents'],
  ['details', 'Details'],
  ['team', 'Deal Team'],
  ['activity', 'Activity'],
]

/** What the composer is about to post, and who will be able to see it. */
const SAY_KINDS = [
  {
    k: 'reply' as const,
    label: 'Reply to the requester',
    who: 'The requester sees this in their own view of the request.',
    placeholder: 'Write a reply the requester will see…',
  },
  {
    k: 'note' as const,
    label: 'Internal note',
    who: 'Only people in legal see this. The requester is never shown a note.',
    placeholder: 'Note for legal only…',
  },
]

const S = ({ d, vb = '0 0 16 16', w = 1.4, size = 12 }: { d: string; vb?: string; w?: number; size?: number }) => (
  <svg width={size} height={size} viewBox={vb} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: d }} />
)
const CHEV_D = '<path d="M4.5 6.5 8 10l3.5-3.5"/>'
const CHEV_R = '<path d="M6 3.5 10.5 8 6 12.5"/>'
const BACK_D = '<path d="M10 3.5 5.5 8l4.5 4.5"/>'
const DOTS = <svg viewBox="0 0 16 16" fill="currentColor"><circle cx="3.5" cy="8" r="1.2" /><circle cx="8" cy="8" r="1.2" /><circle cx="12.5" cy="8" r="1.2" /></svg>
const DOWN_D = '<path d="M8 2.5v8M4.5 7 8 10.5 11.5 7"/><path d="M3 13.5h10"/>'
const FOLD_D = '<rect x="2" y="2.5" width="12" height="11" rx="2"/><path d="M9.8 2.5v11"/>'
const PLUS_D = '<path d="M8 3.5v9M3.5 8h9"/>'

const plural = (n: number, one: string) => `${n} ${n === 1 ? one : `${one}s`}`
const titleOf = (d: IntakeDocument) => d.title.replace(/\.(docx?|pdf|txt|md)$/i, '')
/* the counterparty's name leads a document's title; the rows say what it is */
const shortTitle = (d: IntakeDocument, cp?: string | null) =>
  cp ? titleOf(d).replace(new RegExp(`^${cp.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*—\\s*`), '') : titleOf(d)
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
      : new Date(epoch).toLocaleDateString('en-GB', { weekday: diff > -7 ? 'long' : undefined, day: 'numeric', month: 'long' })
}

/** An activity row, with every id already resolved to something a person can read. */
interface Said {
  id: string
  who: string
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
}

const SAID_KINDS = ['reply', 'note']

/** A version as the pane reads it, with the stored file's address when it has one. */
type LiveVersion = DocVersion & { url?: string }

function readActivity(rows: RequestActivityRow[], index: MemberIndex): Said[] {
  return rows.map((row) => {
    const member = row.who ? index.byId.get(row.who) : undefined
    const who = member?.full_name ?? row.who_label ?? (row.who ? row.who : 'Clavia')
    return {
      id: row.id,
      who,
      isClavia: /^clavia$/i.test(who),
      isLegal: member?.side === 'legal' || /^clavia$/i.test(who),
      what: row.what ?? '',
      body: row.message_body ?? undefined,
      kind: row.kind ?? 'event',
      at: row.at ?? 0,
      toName: row.to_name ?? undefined,
      via: row.via ?? undefined,
      portal: row.portal,
    }
  })
}

/** Live document rows and their versions, in the shape the document pane reads. */
function readDocuments(
  docs: RequestDocumentRow[],
  versions: DocumentVersionRow[],
  index: MemberIndex,
): IntakeDocument[] {
  return docs.map((d) => {
    const mine = versions
      .filter((v) => v.document === d.id)
      .sort((a, b) => (a.number ?? 0) - (b.number ?? 0))
    const asVersion = (v: DocumentVersionRow): LiveVersion => ({
      name: v.name ?? `Version ${v.number ?? 1}`,
      by: (v.by ? index.byId.get(v.by)?.full_name : undefined) ?? v.by_label ?? 'Clavia',
      when: toIso(v.created_at) || new Date(0).toISOString(),
      file: v.file_name,
      url: v.file_url,
      note: v.note,
      // The stored text, as paragraphs. It is tenant content, so it is rendered as TEXT
      // (see the document pane) and never as markup.
      blocks: (v.content ?? '')
        .split(/\n{2,}/)
        .map((part) => part.trim())
        .filter(Boolean)
        .map((part) => ({ t: 'p' as const, v: part })),
    })
    return {
      id: d.id,
      title: d.title ?? d.document_key,
      source: d.source_template,
      versions: mine.length ? mine.map(asVersion) : [],
    }
  })
}

/* ── an event on Activity ── */
function Event({ e, last }: { e: Said; last: boolean }) {
  const said = SAID_KINDS.includes(e.kind)
  const cls = said ? `is-said is-${e.kind}` : `is-${e.kind}`
  const body = said ? e.body || e.what : e.body
  const didWhat = said
    ? e.kind === 'reply'
      ? e.toName
        ? `replied to ${e.toName}`
        : 'replied to the requester'
      : e.kind === 'note'
        ? 'added an internal note'
        : 'commented'
    : e.what
  return (
    <div className={`rqx${last ? ' is-last' : ''} ${cls}`}>
      <span className="rqx-face">
        {e.isClavia ? (
          <span className="peer-av rqx-av rqx-av--clavia">
            <ClaviaQuill tone="paper" />
          </span>
        ) : (
          <Face name={e.who} className="mx-ini rqx-av" />
        )}
      </span>
      <div className="rqx-b">
        <div className="rqx-h">
          <span className="rqx-who">{e.who}</span> <span className="rqx-what">{didWhat}</span>
          {e.via && <span className="rqx-what"> via {e.via}</span>}
          <span className="rqx-time">{e.at ? hm(e.at) : ''}</span>
        </div>
        {body && (
          <div className={`rqx-t${e.kind === 'note' ? ' is-note' : !e.isLegal ? ' is-them' : ''}`}>{body}</div>
        )}
      </div>
    </div>
  )
}

function ActivityList({ events }: { events: Said[] }) {
  // newest first for reading, from a list the SERVER ordered by (seq, at)
  const list = [...events].reverse()
  return (
    <div className="rqa">
      {list.map((e, i) => {
        const day = dayLabel(e.at)
        const prevDay = i ? dayLabel(list[i - 1]!.at) : null
        const next = list[i + 1]
        const last = !next || dayLabel(next.at) !== day || next.who !== e.who
        return (
          <Fragment key={e.id}>
            {day !== prevDay && <div className="rqa-day">{day}</div>}
            <Event e={e} last={last} />
          </Fragment>
        )
      })}
    </div>
  )
}

/* ── a document row ── */
function DocRow({ d, cpName, on, onOpen }: { d: IntakeDocument; cpName: string | null; on: boolean; onOpen: () => void }) {
  const v = d.versions[d.versions.length - 1]
  return (
    <div className={`rqp-dc${on ? ' is-on' : ''}`} data-doc={d.id} onClick={onOpen}>
      <Tile kind="file" ext={/\.pdf$/i.test(d.title) ? 'pdf' : 'doc'} />
      <span className="rqp-person-t">
        <span className="rqp-pc-n">{shortTitle(d, cpName)}</span>
        <span className="rqp-pc-r">{v ? pbWhen(v.when) : 'No version yet'}</span>
      </span>
      {d.versions.length > 0 && <button className="rqp-dc-ver" type="button">v{d.versions.length}</button>}
    </div>
  )
}

export default function RequestPage() {
  const { requestId } = useParams()
  const navigate = useNavigate()
  const index = useMemberIndex()
  const refresh = useRefresh()

  const { data: found, loading, error } = useRequest(requestId)
  const r = found?.[0]

  const { data: docRows, loading: docsLoading } = useRequestDocuments(r?.id)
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
  } = useRequestActivity(r?.id, activityPages)
  const { addNote, isPending: posting } = useAddRequestNote()
  const { addDocument, isPending: addingDoc } = useAddLegalDocument()
  const upload = useIntakeUpload('intake-request-page-documents')

  // Add-a-stakeholder (LB-92). `Legal Intake | Change Deal Team` identifies a person by
  // PLATFORM user id, so only a member row carrying one can be offered — see `teamCandidates`.
  // Picked from the same mx-ap popover Clavia's prototype opens off its own "Add a
  // stakeholder" pill (proto:src/modules-work.js:2349-2358) — `title`/`side` ride along
  // from the member's own row, exactly as the prototype's pool carries them, rather than
  // asking for them again on this screen.
  const { changeDealTeam, isPending: teamPending } = useChangeDealTeam()
  const addTeam = useMenuAnchor()
  const { assign, isPending: assigning } = useAssign()

  // Check again (LB-86). `checked` holds the LAST run's reply, kept only so the labels it
  // could not test can be shown — the stored row does not keep them.
  const { checkDetails, isPending: checking } = useCheckDetails()
  const [checked, setChecked] = useState<CheckDetailsResult | null>(null)

  // THROWN AWAY WHEN THE REQUEST CHANGES. `/intake/:requestId` keeps the SAME component
  // instance when only the param moves, so without this a check run on one request leaves
  // its `notChecked` labels on screen for the next one — labels belonging to a different
  // request, under its heading, reading as its own. The row's own fields re-read and are
  // fine; this is the one piece of per-request state the row does not carry.
  useEffect(() => setChecked(null), [r?.id])

  const runCheck = async () => {
    if (!r) return
    try {
      const result = await checkDetails({ id: r.id })
      setChecked(result)
      // Only refresh when the run actually wrote. On the `checkedNothing` path it wrote
      // nothing, so there is nothing to re-read.
      if (result.stored) refresh(ENTITY.legalRequest, ENTITY.legalActivity)
      // THE TWO OUTCOMES MUST NOT READ ALIKE. `checkedNothing` means the run could test
      // nothing and LEFT THE STORED LIST ALONE — so its `missing` is what was already
      // there, and an empty one means "we could not look", not "nothing is missing".
      // Saying "nothing is missing" there is the exact misreading the decided rule
      // `…r.a-check-that-checked-nothing-leaves-the-list` was written to prevent.
      toast.success(
        result.checkedNothing
          ? result.message || 'Nothing could be checked, so what was recorded is unchanged.'
          : result.message ||
              ((result.missing?.length ?? 0) === 0
                ? 'Nothing is missing.'
                : `${result.missing!.length} still missing.`),
      )
    } catch (failure) {
      toast.error(failureMessage(failure, 'The details could not be checked.'))
    }
  }

  /**
   * Who can be offered as a stakeholder.
   *
   * ONLY members carrying a `platform_user_id`, because that id is what `Change Deal Team`
   * takes — a member row without one cannot be added at all, so offering it would be
   * offering a choice that always fails. On this tenant that leaves 4 of 24 rows, which is
   * why the empty case says what is missing rather than just showing nothing.
   *
   * Anyone already on the deal team is dropped: an `add` on someone already there is not
   * something this screen should be asking for.
   *
   * DECLARED HERE, above the loading and not-found returns, because it is a hook and the
   * order hooks run in cannot depend on a branch. `r` is read with `?.` for the same reason.
   */
  const teamCandidates = useMemo(() => {
    const already = new Set((r?.deal_team ?? []).flatMap((p) => (p.user_id ? [p.user_id] : [])))
    return index.members.filter(
      (m) => !!m.platform_user_id?.trim() && !already.has(m.platform_user_id.trim()),
    )
  }, [index.members, r?.deal_team])

  // Editing the Details fields (LB-125). One hook for every field, so every change writes
  // its Activity line the same way and a failure reads the automation's own words.
  const { set: setField, isPending: editing } = useEditField()

  // Re-route (LB-87). Nothing re-routed a request before this: LB-72 retired
  // `route_request` and the request's own menu offered nothing in its place.
  const { routeRequest, isPending: routing } = useRouteRequest()

  const reroute = async () => {
    // The menu closes on select, so nothing on screen is disabled while this runs — the
    // guard has to live here. Re-opening the menu and clicking again mid-run would
    // otherwise start a second route of the same request.
    if (!r || routing) return
    try {
      // `again: true` is REQUIRED, not optional politeness. The decided rule
      // `…r.refuses-a-second-run-on-a-triaged-request` refuses a triaged request and writes
      // nothing unless the caller asks on purpose — and every request that has ever been
      // routed is triaged, so without this the control would refuse almost every time.
      const result = await routeRequest({ id: r.id, again: true })
      refresh(ENTITY.legalRequest, ENTITY.legalActivity)
      // `fell` is a real OUTCOME, not a failure: no rule fitting leaves the request for a
      // lawyer and the answer still carries a rule name, which
      // `feat.intake-triage.scope.no-rule-fits` requires the screen to be able to say. So it
      // reports as a success, in the automation's own sentence, never as an error.
      toast.success(result.say || (result.fell ? 'No routing rule fits.' : 'Routed.'))
      // What the run could NOT read is its own message. It does not make the answer wrong —
      // it makes it worth less, and dropping it would present a partial reading of the rules
      // as a complete one.
      if (result.warnings?.length) toast.warning(result.warnings.filter(Boolean).join(' · '))
    } catch (failure) {
      toast.error(failureMessage(failure, 'This request could not be routed.'))
    }
  }

  const [tab, setTab] = useState<Tab>('summary')
  const [docId, setDocId] = useState<string | null>(null)
  const [vi, setVi] = useState<number | null>(null)
  const [docHidden, setDocHidden] = useState(false)
  const [aiOpen, setAiOpen] = useState(true)
  const [note, setNote] = useState('')
  const [sayKind, setSayKind] = useState<'reply' | 'note'>('reply')
  const [ask, setAsk] = useState('')
  const [menu, setMenu] = useState<{ anchor: HTMLElement; kind: 'doc' | 'ver' | 'dots' | 'team'; row?: TeamRow } | null>(null)

  const docs = useMemo(
    () => readDocuments(docRows ?? [], versionRows ?? [], index),
    [docRows, versionRows, index],
  )
  const events = useMemo(() => readActivity(activityRows ?? [], index), [activityRows, index])

  if (loading) {
    return (
      <div className="rqp-host">
        <p className="pb-empty mx-alt">Loading this request…</p>
      </div>
    )
  }
  if (error) {
    return (
      <div className="rqp-host">
        <p className="pb-empty mx-alt">
          This request could not be loaded. Try again in a moment.
          <br />
          <button className="mx-link" type="button" onClick={() => navigate('/intake')}>
            Back to Intake
          </button>
        </p>
      </div>
    )
  }
  if (!r) {
    return (
      <div className="rqp-host">
        <p className="pb-empty mx-alt">
          There is no request called “{requestId}”.
          <br />
          <button className="mx-link" type="button" onClick={() => navigate('/intake')}>
            Back to Intake
          </button>
        </p>
      </div>
    )
  }

  const status = statusOf(r)
  const submitter = memberName(index, r.submitter) ?? r.submitter_name ?? null
  const assignee = memberName(index, r.assignee) ?? r.assignee_name ?? null
  // counterparty and deal are kept ON the legal request, not looked up
  const cp = r.counterparty_info
  const deal = r.deal_info
  const cpName = cp?.name ?? null
  const missing = r.missing_details ?? []

  const doc = docs.find((d) => d.id === docId) ?? docs[0] ?? null
  const latestI = doc ? doc.versions.length - 1 : 0
  const at = doc ? Math.min(vi ?? latestI, Math.max(0, latestI)) : 0
  const ver: LiveVersion | null = doc ? (doc.versions[at] ?? null) : null
  const paperless = docs.length === 0
  const openDoc = (id: string, v?: number) => {
    setDocId(id)
    setVi(v != null ? v - 1 : null)
    setDocHidden(false)
  }

  const say = async () => {
    const body = note.trim()
    if (!body) return
    try {
      const result = await addNote({ id: r.id, kind: sayKind, text: body })
      refresh(ENTITY.legalActivity, ENTITY.legalRequest)
      setNote('')
      toast.success(
        result.activity?.internal === false
          ? 'Posted. The requester can see this.'
          : 'Posted. This stays inside legal.',
      )
    } catch (failure) {
      toast.error(failureMessage(failure, 'This could not be posted.'))
    }
  }

  /**
   * Upload their paper and add it to this request through Legal Document | Add. The
   * automation's own reason is shown when it says no — never a success it did not give.
   */
  const addTheirPaper = async (picked: File[]) => {
    if (!picked.length) return
    let results
    try {
      results = await upload.addFiles(picked)
    } catch (failure) {
      toast.error(failureMessage(failure, 'These files could not be uploaded.'))
      return
    }
    for (const f of results) {
      if (f.status !== 'success' || !f.url) {
        toast.error(`${f.name} could not be uploaded`, { description: f.error })
        continue
      }
      try {
        const added = await addDocument({ requestId: r.id, file: toLegalFile(f), whose: 'theirs' })
        toast.success(`${added.title ?? f.name} is on ${r.request_key}`)
      } catch (failure) {
        toast.error(`${f.name} could not be added to ${r.request_key}`, {
          description: failureMessage(failure, 'Legal Document | Add did not finish.'),
          duration: 12000,
        })
      }
      upload.removeFile(f.id)
    }
    refresh(ENTITY.legalDocument, ENTITY.legalActivity, ENTITY.legalRequest)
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
    navigate(`/intake/${r.request_key}/ask?q=${encodeURIComponent(t)}`)
  }

  const download = (d: IntakeDocument, v: LiveVersion) => {
    // the stored file, when the version has one; its text otherwise
    if (v.url) {
      window.open(v.url, '_blank', 'noopener')
      return
    }
    const text = (v.blocks ?? []).map((b) => b.v).join('\n\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }))
    a.download = v.file ?? `${titleOf(d)}.txt`
    document.body.append(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(a.href), 4000)
    toast.success(`“${a.download}” is downloading`)
  }

  /* ── Details: every field, in groups ── */
  const cell = (label: string, value: ReactNode | null) => (
    <div className="rqd-c" key={label}>
      <span className="rqd-l">{label}</span>
      <span className="rqd-v">{value ?? <span className="rqv-none">—</span>}</span>
    </div>
  )
  const who = (name: string | null, sub?: string) =>
    name ? (
      <span className="rqv-who">
        <Face name={name} className="mx-ini pb-av rqv-av" />
        <span>{name}</span>
        {sub && <span className="rqv-faint">{sub}</span>}
      </span>
    ) : (
      <span className="rqv-none">Unassigned</span>
    )
  const dueDays = daysUntil(r.due)
  const details = (
    <>
      <section className="rqv">
        <h3 className="rqv-h">Request</h3>
        <div className="rqv-rows">
          {/* EDITABLE (LB-125). Every control below writes through Legal Intake | Update
              Field, so each change also lands in Activity saying who made it. Only the
              fields that automation accepts are editable — the rest stay read-only, and the
              ones a person might expect to edit say why just below. */}
          {cell(
            'Type',
            <FieldPicker
              value={r.type}
              options={Object.entries(REQUEST_TYPE_LABEL).map(([code, label]) => ({ code, label }))}
              disabled={editing}
              placeholder="Set a type"
              onPick={(code) =>
                void setField(r, 'type', toLegalType(code) ?? code, `Type is ${labelOf(REQUEST_TYPE_LABEL, code)}`)
              }
            />,
          )}
          {cell('Status', <StatusButton r={r} index={index} chev />)}
          {/* NOT editable yet, deliberately. `legal_request.stage` is an INTEGER index into
              the request's `pipe`, while this screen and the book both speak in named rungs,
              and the two ladders do not line up — the book models 9 names plus a separate
              index, and the status alphabet is 4 in the book against 8 in the store. Offering
              a picker here would mean guessing which rung an index means, and a wrong guess
              writes a real request into the wrong stage. LB-88 settles the model first. */}
          {cell('Stage', labelOf(REQUEST_STAGE_LABEL, r.stage) || null)}
          {cell(
            'Priority',
            <FieldPicker
              value={r.urgent ? 'urgent' : 'normal'}
              options={[
                { code: 'normal', label: 'Normal' },
                { code: 'urgent', label: 'Urgent' },
              ]}
              disabled={editing}
              onPick={(code) =>
                // a BOOLEAN on the automation side — never the string 'true'
                void setField(r, 'urgent', code === 'urgent', code === 'urgent' ? 'Marked urgent' : 'Back to normal priority')
              }
            />,
          )}
          {cell(
            'Due',
            longDate(r.due) ? (
              <span className="rqv-who">
                {longDate(r.due)}
                <span className="rqv-faint">
                  {dueDays === null
                    ? ''
                    : dueDays === 0
                      ? 'today'
                      : dueDays === 1
                        ? 'tomorrow'
                        : dueDays > 1
                          ? `in ${dueDays} days`
                          : `${-dueDays} ${dueDays === -1 ? 'day' : 'days'} late`}
                </span>
              </span>
            ) : null,
          )}
          {/* The date itself is editable; the "in 4 days" reading above stays as the quick
              read. Setting it by hand makes `due_source` a hand-set date rather than a rule's
              — which is why the row below is worth keeping beside it. */}
          {cell(
            'Change the due date',
            <DueField
              due={r.due}
              disabled={editing}
              onPick={(epochMs) =>
                void setField(r, 'due', epochMs, `Due ${longDate(epochMs) ?? 'date set'}`)
              }
            />,
          )}
          {cell('Where the date came from', dueSourceSaid(r.due_source))}
          {cell('Assignee', <AssigneeButton r={r} index={index} />)}
          {/* Read-only: `handling` is not one of the fields Update Field accepts, so there
              is no way to write it from here. It is set by routing — "Run the routing rules
              again" on the menu above is how it changes. */}
          {cell('Handled by', labelOf(HANDLING_LABEL, r.handling) || null)}
          {cell(
            'Waiting on',
            <FieldPicker
              value={r.waiting_on}
              options={Object.entries(WAITING_ON_LABEL).map(([code, label]) => ({ code, label }))}
              disabled={editing}
              placeholder="Nobody"
              // Clearing is a real state here — a request stops waiting on anyone — which is
              // why this picker offers it and the others do not.
              onClear={() => void setField(r, 'waitingOn', '', 'No longer waiting on anyone')}
              onPick={(code) =>
                void setField(r, 'waitingOn', code, `Waiting on ${labelOf(WAITING_ON_LABEL, code).toLowerCase()}`)
              }
            />,
          )}
          {cell('Submitted by', who(submitter, r.team ? labelOf(TEAM_LABEL, r.team) : undefined))}
          {cell('Submitted on', longDate(r.created_at))}
          {cell('Came in on', r.source_where ? `${labelOf(SOURCE_LABEL, r.source)} · ${r.source_where}` : labelOf(SOURCE_LABEL, r.source) || null)}
        </div>
      </section>
      {cp && (
        <section className="rqv">
          <h3 className="rqv-h">Counterparty</h3>
          <div className="rqv-rows">
            {cell('Name', cp.legal_name || cp.name || null)}
            {cell('Company type', cp.company_type ?? null)}
            {cell('Registered in', cp.registered_in ?? null)}
            {cell('Company no.', cp.registration_no ?? null)}
            {cell('Registered office', r.address ?? cp.registered_office ?? null)}
            {cell('Governing law', r.governing_law ?? null)}
          </div>
        </section>
      )}
      {deal && (
        <section className="rqv">
          <h3 className="rqv-h">Deal</h3>
          <div className="rqv-rows">
            {cell('Name', deal.name ?? null)}
            {cell('Value', deal.value_text ?? null)}
          </div>
        </section>
      )}
      <section className="rqv">
        <h3 className="rqv-h">Paper</h3>
        <div className="rqv-rows">
          {cell('Whose paper', labelOf(PAPER_LABEL, r.paper) || null)}
          {cell('Routed by', r.rule_name ?? null)}
          {cell(
            'Documents',
            docs.length ? (
              <button className="mx-link" type="button" onClick={() => setTab('docs')}>
                {plural(docs.length, 'document')}
              </button>
            ) : null,
          )}
        </div>
      </section>
    </>
  )

  const docList = (list: IntakeDocument[]) => (
    <div className="rqp-docs rqp-docs--flat">
      {list.map((d) => (
        <DocRow key={d.id} d={d} cpName={cpName} on={doc?.id === d.id && !docHidden} onOpen={() => openDoc(d.id)} />
      ))}
    </div>
  )

  const missingBlock = (
    <section className="rqv">
      <div className="rqv-hrow">
        <h3 className="rqv-h">What legal still needs</h3>
        {/* Check again (LB-86). The list is written by `Legal Intake | Check Details`
            against the workspace's checklist for this request's type; before this there
            was no way to ask for it at all. */}
        <button
          className="rqv-all"
          type="button"
          disabled={checking}
          onClick={() => void runCheck()}
        >
          {checking ? 'Checking…' : 'Check again'}
        </button>
      </div>
      {missing.length > 0 ? (
        <ul className="rqp-ai-pts">
          {/* the settings' own labels, verbatim */}
          {missing.map((label) => (
            <li key={label}>{label}</li>
          ))}
        </ul>
      ) : (
        <p className="pb-empty mx-alt">
          Nothing recorded as missing.
        </p>
      )}
      {/* WHAT THE LAST CHECK COULD NOT TEST. Not missing and not satisfied — a person has
          to look. Flattening these into the list above would report a guess as a fact, and
          dropping them would be the silence the decided rule exists to prevent. Shown only
          after a check, because the stored row does not keep them. */}
      {checked?.notChecked && checked.notChecked.length > 0 && (
        <p className="rqcv-note">
          Not checked automatically — someone needs to look: {checked.notChecked.join(', ')}
        </p>
      )}
    </section>
  )

  // Every row reads as Clavia's teamOf() does — name, then title — and every row has a ⋯.
  // What its Remove can do differs, because the store keeps the three kinds apart:
  //   * a deal-team row with a `user_id` → `Change Deal Team` remove
  //   * the assignee → unassign, as Clavia's Remove does for the attorney
  //     (proto:src/modules-work.js:2369 "removed … as assignee")
  //   * the submitter, or a deal-team row stored without an id → nothing can remove it, so
  //     Remove is shown but not pickable, with the reason as its tooltip
  const memberTitle = (ref?: string | null) => (ref ? (index.byId.get(ref) ?? index.byKey.get(ref))?.title : undefined)
  const teamNames: TeamRow[] = [
    ...(assignee ? [{ name: assignee, role: memberTitle(r.assignee) || 'Has this request', remove: 'assignee' as const }] : []),
    ...(submitter
      ? [{ name: submitter, role: memberTitle(r.submitter) || `Asked for it${r.team ? ` · ${labelOf(TEAM_LABEL, r.team)}` : ''}`, remove: null }]
      : []),
    ...(r.deal_team ?? [])
      .filter((p) => p.name !== assignee && p.name !== submitter)
      .map((p) => ({
        name: p.name,
        role: p.title || (p.side === 'legal' ? 'Legal' : p.side === 'business' ? 'Business' : 'Deal team'),
        remove: p.user_id ? { userId: p.user_id } : null,
      })),
  ]

  const changeTeam = async (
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
    if (row.remove === 'assignee') return { ...base, run: () => void assign(r, null) }
    if (row.remove) {
      const { userId } = row.remove
      return { ...base, run: () => void changeTeam('remove', userId) }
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
      <div className="mx-rq-composer rqx-compose rqx-compose--rich">
        <div className="rqx-c-row flex-wrap gap-2">
          {SAY_KINDS.map((k) => (
            <button
              key={k.k}
              type="button"
              className={`pb-btn${sayKind === k.k ? ' pb-btn--primary' : ''}`}
              aria-pressed={sayKind === k.k}
              onClick={() => setSayKind(k.k)}
            >
              {k.label}
            </button>
          ))}
        </div>
        <p className={`rqx-t my-1.5 ${sayKind === 'reply' ? 'is-them' : 'is-note'}`}>
          {SAY_KINDS.find((k) => k.k === sayKind)!.who}
        </p>
        <div className="rqx-c-row">
          <textarea
            className="mx-reply-in"
            rows={1}
            placeholder={SAY_KINDS.find((k) => k.k === sayKind)!.placeholder}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                void say()
              }
            }}
          />
          <button
            className="mx-rq-send"
            type="button"
            disabled={!note.trim() || posting}
            aria-label={sayKind === 'reply' ? 'Send the reply' : 'Post it'}
            onClick={() => void say()}
          >
            <S d='<path d="M8 12.5v-9M4.5 7 8 3.5 11.5 7"/>' w={1.6} />
          </button>
        </div>
      </div>
      {activityError ? (
        <p className="pb-empty mx-alt">The activity on this request could not be loaded.</p>
      ) : activityLoading ? (
        <p className="pb-empty mx-alt">Loading the activity…</p>
      ) : events.length === 0 ? (
        <p className="pb-empty mx-alt">Nothing has happened on this request yet.</p>
      ) : (
        <>
          {/* Only shown when something IS older — the point of the control is that a
              shortened thread stops looking like a complete one, so offering it when
              there is nothing more to fetch would put the doubt back.

              KNOWN DEFECT: pressing this shifts whatever you were reading DOWN the page.
              The older entries arrive at the TOP of the list and the scroll offset does not
              move with them, so the reading position jumps by the height of what was added.
              The fix is to restore the offset by the change in scroll height once the read
              lands. Not done here: no request on this tenant has more than
              `ACTIVITY_PAGE_SIZE` entries, so `hasMore` is false everywhere and this button
              never renders — and scroll arithmetic that cannot be exercised against real
              data is worse than a defect written down. Tracked as LB-107. */}
          {moreActivity && (
            <button
              className="pb-btn"
              type="button"
              disabled={activityLoading}
              onClick={() => setActivityPages((p) => p + 1)}
            >
              {activityLoading ? 'Loading earlier activity…' : 'Show earlier activity'}
            </button>
          )}
          <ActivityList events={events} />
        </>
      )}
    </>
  )

  const body: Record<Tab, ReactNode> = {
    summary: (
      <>
        {r.ai_summary_intro && (
          <section className="rqp-ai">
            <button className="rqp-ai-h" type="button" aria-expanded={aiOpen} onClick={() => setAiOpen((o) => !o)}>
              <span>AI Summary</span>
              <span className="rqp-ai-chev">
                <S d={CHEV_D} />
              </span>
            </button>
            <div className="rqp-ai-body" hidden={!aiOpen}>
              <div className="rqp-ai-t">
                <p className="rqp-ai-intro">{r.ai_summary_intro}</p>
                <ul className="rqp-ai-pts">
                  {(r.ai_summary_points ?? []).map((p, i) => (
                    <li key={`${p.lead ?? ''}-${i}`}>
                      {p.lead && <b>{p.lead}</b>} {p.text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}
        {missingBlock}
        {docsLoading ? (
          <p className="pb-empty mx-alt">Loading the documents…</p>
        ) : docs.length > 0 ? (
          <section className="rqv rqv-recent">
            <div className="rqv-hrow">
              <h3 className="rqv-h">Recent Documents</h3>
              <button className="rqv-all" type="button" onClick={() => setTab('docs')}>
                View all
                <span>
                  <S d={CHEV_R} />
                </span>
              </button>
            </div>
            {docList(docs.slice(0, 3))}
          </section>
        ) : null}
        <section className="rqv rqv-recent">
          <div className="rqv-hrow">
            <h3 className="rqv-h">Recent Activity</h3>
            <button className="rqv-all" type="button" onClick={() => setTab('activity')}>
              View all
              <span>
                <S d={CHEV_R} />
              </span>
            </button>
          </div>
          {activityError ? (
            <p className="pb-empty mx-alt">The activity on this request could not be loaded.</p>
          ) : activityLoading ? (
            <p className="pb-empty mx-alt">Loading the activity…</p>
          ) : events.length === 0 ? (
            <p className="pb-empty mx-alt">Nothing has happened on this request yet.</p>
          ) : (
            <ActivityList events={events.slice(-4)} />
          )}
        </section>
      </>
    ),
    docs: (
      <>
        {docsLoading ? (
          <p className="pb-empty mx-alt">Loading the documents…</p>
        ) : docs.length === 0 ? (
          <p className="pb-empty mx-alt">No document has come in on this request yet.</p>
        ) : (
          docList(docs)
        )}
        <label className="rqp-addsh" aria-disabled={upload.isUploading || addingDoc}>
          <span className="rqp-addsh-ic">
            <S d={PLUS_D} />
          </span>
          {upload.isUploading ? 'Uploading…' : addingDoc ? 'Adding…' : 'Upload a document'}
          <input
            type="file"
            hidden
            multiple
            accept=".docx,.doc,.pdf,.rtf,.txt,.odt"
            disabled={upload.isUploading || addingDoc}
            onChange={(e) => {
              const picked = [...(e.target.files ?? [])]
              e.target.value = ''
              void addTheirPaper(picked)
            }}
          />
        </label>
      </>
    ),
    details,
    team: (
      <>
        <div className="rqp-people rqp-people--flat">
          {teamNames.map((p) => (
            <div key={p.name} className="rqp-pc">
              <Face name={p.name} className="mx-ini pb-av rqp-pc-av" />
              <span className="rqp-person-t">
                <span className="rqp-pc-n">{p.name}</span>
                <span className="rqp-pc-r">{p.role}</span>
              </span>
              <button
                className="br-dots rqp-pc-dots"
                type="button"
                aria-label={`More for ${p.name}`}
                disabled={teamPending || assigning}
                onClick={(e) => setMenu({ anchor: e.currentTarget, kind: 'team', row: p })}
              >
                {DOTS}
              </button>
            </div>
          ))}
          {teamNames.length === 0 && <p className="pb-empty mx-alt">Nobody is on this request yet.</p>}
        </div>
        {/* The prototype's own stakeholder control (proto:src/modules-work.js:2349): a pill
            that opens the mx-ap people card, one click to add. Not a failure when nobody
            qualifies — most member rows carry no platform user id, the id the automation
            takes — so the pill still opens and says that instead of listing nobody. */}
        <button className="rqp-addsh" type="button" aria-haspopup="dialog" disabled={teamPending} onClick={addTeam.toggle}>
          <span className="rqp-addsh-ic">
            <S d={PLUS_D} />
          </span>
          Add a stakeholder
        </button>
        {addTeam.anchor && (
          <PeopleMenu
            anchor={addTeam.anchor}
            onClose={addTeam.close}
            label="Add a stakeholder"
            search="Find someone…"
            empty={
              index.loading
                ? 'Loading the team…'
                : 'Nobody else in the workspace has a platform user id, so there is nobody who can be added. An administrator sets that on a member record.'
            }
            rows={teamCandidates.map((m) => {
              const n = m.full_name || m.email || m.member_key
              return { key: m.platform_user_id!, name: n, sub: m.title, face: <Face name={n} className="pb-av mx-ap-av" /> }
            })}
            onPick={(id) => {
              const m = teamCandidates.find((c) => c.platform_user_id === id)
              void changeTeam('add', id, { title: m?.title, side: m?.side === 'legal' ? 'legal' : 'business' })
            }}
          />
        )}
      </>
    ),
    activity: activityBody,
  }

  return (
    <div className="rqp-host">
      <div className={`rqp${docHidden ? ' is-doc-hidden' : ''}${paperless ? ' is-paperless' : ''}`}>
        <div className="rqp-left">
          <div className="br-panes rqp-panes">
            <button className="br-pane rqp-doc-open" type="button" aria-label="Show the document" title="Show Document" onClick={() => setDocHidden(false)}>
              <span className="br-pane-ic">
                <S d={FOLD_D} w={1.3} size={15} />
              </span>
            </button>
          </div>
          <div className="rqp-left-in">
            <div className="br-top">
              <button className="br-back" type="button" onClick={() => navigate('/intake')}>
                <span className="br-back-a">
                  <S d={BACK_D} w={1.6} size={15} />
                </span>
                Intake
              </button>
              <div className="br-top-r">
                <StatusButton r={r} index={index} className="rqp-stage" chev />
                {/* No "Ask Clavia" button here on purpose. The dock's ask bar below already
                    reads "Ask about RQ-…", already collects the question, and is where a
                    person looks for it — so LB-81 repointed THAT at the real agent instead
                    of adding a second control beside this one. Two ask affordances a lawyer
                    could not tell apart, one real and one simulated, is worse than either. */}
                <button className="br-dots" type="button" aria-label="More" onClick={(e) => setMenu({ anchor: e.currentTarget, kind: 'dots' })}>
                  {DOTS}
                </button>
              </div>
            </div>
            <h1 className="br-title rqp-title">{r.title ?? 'Untitled request'}</h1>
            <div className="br-meta rqp-meta">
              <span className="rqp-id">{r.request_key}</span>
              <span className="mt-sep">·</span>
              <span className="rqp-from">From {submitter ?? 'someone in the business'}</span>
              <span className="mt-sep">·</span>
              <span className="rqp-due" title={dueSourceSaid(r.due_source)}>
                Due <Due due={r.due} done={!isOpen(r)} />
              </span>
              <span className="mt-sep">·</span>
              <span className="rqp-from">{dueSourceSaid(r.due_source)}</span>
            </div>
            <div className="rqp-ctl">
              <AssigneeButton r={r} index={index} />
              {/* Follow (LB-90). Beside the assignee because the two answer neighbouring
                  questions — who owns this, and who is watching it. Renders nothing at all
                  for a person with no platform user id to record, rather than a button that
                  could only ever refuse. */}
              <FollowButton r={r} index={index} />
            </div>
            <div className="br-tabs" role="tablist">
              {TABS.map(([k, label]) => (
                <button key={k} className="br-tab" type="button" role="tab" data-k={k} aria-selected={tab === k} onClick={() => setTab(k)}>
                  {label}
                </button>
              ))}
            </div>
            <div className="rqp-body" data-tab={tab}>
              {body[tab]}
            </div>
          </div>
          <div className="rqp-dock">
            <div className="mt-ask rqp-ask-bar">
              <span className="rqp-ask-ic">
                <S d={PLUS_D} />
              </span>
              <input
                className="mt-ask-in"
                placeholder={`Ask about ${r.request_key}`}
                value={ask}
                onChange={(e) => setAsk(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && askClavia()}
              />
            </div>
          </div>
        </div>

        {doc && ver && (
          <section className="rqp-right">
            <header className="rqp-bar">
              <div className="rqp-bar-l">
                <button className="rqp-docsw" type="button" onClick={(e) => setMenu({ anchor: e.currentTarget, kind: 'doc' })}>
                  <span className="rqp-doc-n">{shortTitle(doc, cpName)}</span>
                  <span className="rqp-ver-c">
                    <S d={CHEV_D} />
                  </span>
                </button>
                <button className="rqp-ver" type="button" onClick={(e) => setMenu({ anchor: e.currentTarget, kind: 'ver' })}>
                  v{at + 1}
                  <span className="rqp-ver-c">
                    <S d={CHEV_D} />
                  </span>
                </button>
              </div>
              <div className="rqp-bar-r">
                <button className="rqp-tool rqp-tool--icon" type="button" aria-label="Download" title="Download" onClick={() => download(doc, ver)}>
                  <span>
                    <S d={DOWN_D} w={1.3} size={15} />
                  </span>
                  <span className="rqp-tool-t">Download</span>
                </button>
                <button className="rqp-tool rqp-tool--icon" type="button" aria-label="Email with Outlook" title="Email with Outlook" onClick={() => toast.info('Sending from Outlook comes with the connector, in a later phase.')}>
                  <img src={outlook} alt="" />
                  <span className="rqp-tool-t">Email with Outlook</span>
                </button>
                <button className="rqp-tool rqp-tool--word" type="button" onClick={() => download(doc, ver)}>
                  <img src={word} alt="" />
                  <span className="rqp-tool-t">Open in Word</span>
                </button>
                <button className="rqp-fold" type="button" aria-label="Hide the document" title="Hide Document" onClick={() => setDocHidden(true)}>
                  <S d={CHEV_R} w={1.6} size={16} />
                </button>
              </div>
            </header>
            <div className="rqp-docbody">
              <div className="rqp-scroll">
                {at !== latestI && (
                  <div className="rqp-old">
                    <span>
                      You are looking at v{at + 1}, {ver.name.charAt(0).toLowerCase() + ver.name.slice(1)}.
                    </span>
                    <button className="mx-link" type="button" onClick={() => setVi(null)}>
                      Back to v{latestI + 1}
                    </button>
                  </div>
                )}
                <div className="doc-page rqp-page">
                  {/* stored text, rendered AS TEXT: a document's content is tenant data */}
                  {(ver.blocks ?? []).map((b, i) => (
                    <p key={i} className="doc-p">
                      {b.v}
                    </p>
                  ))}
                  {!ver.blocks?.length && (
                    <p className="doc-p">
                      {ver.note ??
                        (ver.file
                          ? `This version is the file “${ver.file}”. Download it to read it.`
                          : 'This version has no text to show.')}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}
      </div>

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
            sub: d.versions.length ? `v${d.versions.length} · ${pbWhen(d.versions[d.versions.length - 1]!.when)}` : undefined,
            run: () => openDoc(d.id),
          }))}
        />
      )}
      {menu?.kind === 'ver' && doc && (
        <ListFrom
          anchor={menu.anchor}
          label="Versions"
          onClose={() => setMenu(null)}
          rows={doc.versions
            .map((v, i) => ({
              key: String(i),
              on: i === at,
              lead: <span className="rqp-ver-v">v{i + 1}</span>,
              name: `${v.name}${i === latestI ? ' · Latest' : ''}`,
              sub: `${pbWhen(v.when)} · ${v.by}`,
              run: () => setVi(i === latestI ? null : i),
            }))
            .reverse()}
        />
      )}
      {menu?.kind === 'team' && menu.row && (
        <PopMenu
          anchor={menu.anchor}
          onClose={() => setMenu(null)}
          items={[teamRemove(menu.row)]}
        />
      )}
      {menu?.kind === 'dots' && (
        <PopMenu
          anchor={menu.anchor}
          onClose={() => setMenu(null)}
          items={[
            { label: 'Open requester view', run: () => navigate(`/intake/${r.request_key}/requester`) },
            // Re-route (LB-87). Nothing could re-route a request before this. The label
            // says "again" because the automation refuses a triaged request unless the
            // caller asks on purpose, and this control is that asking.
            //
            // NO PENDING LABEL HERE, deliberately: the menu closes on select, so a
            // "Running…" label would never be on screen to read. The toast is the
            // feedback, and `reroute` guards on `routing` so a second click cannot start a
            // second run.
            { label: 'Run the routing rules again', run: () => void reroute() },
            { label: 'Copy link', run: () => navigator.clipboard?.writeText(location.href).then(() => toast.success('Link copied.')) },
          ]}
        />
      )}
    </div>
  )
}
