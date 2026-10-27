// A request (the reference's intakePage): on the left what was asked and what
// has happened — Overview (Clavia's read of it, the newest documents, the
// latest activity), Documents, Comments, Details, Deal Team and Activity —
// with a box to ask about it; on the right the document being worked on, at
// any of its versions, with its comments, download and Open in Word.
import { Fragment, useRef, useState, type ReactNode } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useChatStore } from '@/clavia/chat/chatStore'
import PopMenu from '@/clavia/chat/PopMenu'
import { ClaviaQuill } from '@/clavia/Quill'
import { COUNTERPARTIES, INTAKE_STATUS, STAFF, type DocVersion, type IntakeDocument, type IntakeEvent, type IntakeRequest, type WordComment } from '@/clavia/data/intake'
import { useIntakeStore } from '@/clavia/data/intakeStore'
import { pbWhen } from '@/clavia/data/playbookStore'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { CURRENT_USER, Face } from '@/clavia/shared/Face'
import { Tile } from '@/clavia/shared/cells'
import { AssigneeButton, Due, LEGAL, StatusButton, daysFrom } from '@/clavia/intake/common'
import CompareDialog, { type Side } from '@/clavia/intake/CompareDialog'
import { compare, type Comparison } from '@/clavia/intake/compare'
import word from '@/assets/clavia/brand/word.svg'
import outlook from '@/assets/clavia/brand/outlook.svg'

type Tab = 'summary' | 'docs' | 'comments' | 'details' | 'team' | 'activity'
const TABS: [Tab, string][] = [
  ['summary', 'Overview'],
  ['docs', 'Documents'],
  ['comments', 'Comments'],
  ['details', 'Details'],
  ['team', 'Deal Team'],
  ['activity', 'Activity'],
]

const S = ({ d, vb = '0 0 16 16', w = 1.4, size = 12 }: { d: string; vb?: string; w?: number; size?: number }) => (
  <svg width={size} height={size} viewBox={vb} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: d }} />
)
const CHEV_D = '<path d="M4.5 6.5 8 10l3.5-3.5"/>'
const CHEV_R = '<path d="M6 3.5 10.5 8 6 12.5"/>'
const BACK_D = '<path d="M10 3.5 5.5 8l4.5 4.5"/>'
const DOTS = <svg viewBox="0 0 16 16" fill="currentColor"><circle cx="3.5" cy="8" r="1.2" /><circle cx="8" cy="8" r="1.2" /><circle cx="12.5" cy="8" r="1.2" /></svg>
const BUBBLE_D = '<path d="M13.5 8a5.5 5.5 0 0 1-8 4.9L2.5 13.5l.8-2.9A5.5 5.5 0 1 1 13.5 8z"/>'
const STAR_D = '<path d="M8 2.2c.4 3 2.3 4.9 5.3 5.3-3 .4-4.9 2.3-5.3 5.3-.4-3-2.3-4.9-5.3-5.3 3-.4 4.9-2.3 5.3-5.3z"/>'
const DOWN_D = '<path d="M8 2.5v8M4.5 7 8 10.5 11.5 7"/><path d="M3 13.5h10"/>'
const FOLD_D = '<rect x="2" y="2.5" width="12" height="11" rx="2"/><path d="M9.8 2.5v11"/>'

const plural = (n: number, one: string) => `${n} ${n === 1 ? one : `${one}s`}`
const titleOf = (d: IntakeDocument) => d.title.replace(/\.(docx?|pdf|txt|md)$/i, '')
/* the counterparty's name leads a document's title; the rows say what it is */
const shortTitle = (d: IntakeDocument, cp?: string | null) => (cp ? titleOf(d).replace(new RegExp(`^${cp.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*—\\s*`), '') : titleOf(d))
/* "Yesterday, 17:30" or "24 Oct, 12:15" */
const stamp = (iso: string) => {
  const w = pbWhen(iso)
  return /,/.test(w) ? w : `${w}, ${hm(iso)}`
}
const hm = (iso: string) => new Date(iso).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
const dayLabel = (iso: string) => {
  const diff = daysFrom(iso)
  return diff === 0 ? 'Today' : diff === -1 ? 'Yesterday' : new Date(iso).toLocaleDateString('en-GB', { weekday: diff > -7 ? 'long' : undefined, day: 'numeric', month: 'long' })
}
const roleOf = (name: string) => LEGAL.find((p) => p.name === name)?.role ?? STAFF.find((p) => p.name === name)?.role ?? ''

/* Clavia's read of the request, in a line and a few points (mxSummary) */
function summaryOf(r: IntakeRequest) {
  const what: Record<string, string> = {
    NDA: 'an NDA',
    'Contract review': 'a contract reviewed',
    Drafting: 'an agreement drafted',
    Advice: 'an answer to a question',
    Termination: 'an agreement ended',
    Privacy: 'privacy terms agreed',
    Signature: 'an agreement signed',
  }
  const days = daysFrom(r.due)
  const who = r.attorney ? (r.attorney === CURRENT_USER ? 'You have it' : `${r.attorney} has it`) : 'Nobody on legal has picked it up yet'
  const due = r.status === 'done' ? 'Done' : days < 0 ? `Was due ${days === -1 ? 'yesterday' : `${-days} days ago`}` : days === 0 ? 'Due today' : days === 1 ? 'Due tomorrow' : `Due in ${days} days`
  const latest = r.documents
    .map((d) => ({ d, v: d.versions[d.versions.length - 1]! }))
    .filter((x) => !x.v.cmp)
    .sort((a, b) => b.v.when.localeCompare(a.v.when))[0]
  const said = latest && pbWhen(latest.v.when)
  const when = said && (/^today/i.test(said) ? 'today' : /^yesterday/i.test(said) ? 'yesterday' : `on ${said}`)
  const last = [...r.activity].reverse().find((a) => a.kind === 'reply' || a.kind === 'note')
  const ask = r.detail.trim()
  const points: [string, string][] = [
    ...(r.type === 'Advice' && ask ? [['Question', ask.length > 160 ? `${ask.slice(0, 157).replace(/\s+\S*$/, '')}…` : ask] as [string, string]] : []),
    ['Timing', `${due}. ${who}.`],
    ...(latest
      ? [['Latest', `${titleOf(latest.d)} v${latest.d.versions.length}, ${/^(uploaded|new version)/i.test(latest.v.name) ? 'uploaded' : `from ${latest.v.by}`} ${when}.${r.documents.length > 1 ? ` ${r.documents.length} documents in all.` : ''}`] as [string, string]]
      : r.type === 'Advice'
        ? []
        : [['Latest', 'No document has come in yet.'] as [string, string]]),
    ...(r.negotiation ? [['Negotiation', r.negotiation] as [string, string]] : []),
    ...(last ? [['Last word', `${last.who === CURRENT_USER ? 'You' : last.who.split(' ')[0]}: “${last.what.length > 120 ? `${last.what.slice(0, 118).replace(/\s+\S*$/, '')}…` : last.what}”`] as [string, string]] : []),
  ]
  const intro = `${r.submitter}${r.team ? ` in ${r.team}` : ''} needs ${what[r.type] ?? 'help'}${r.counterparty ? ` with ${r.counterparty}` : ''}${r.deal ? ` for the ${r.deal.split(' — ')[1] ?? r.deal} deal` : ''}.`
  return { intro, points }
}

/* ── an event on Activity ── */
function Event({ e, last, onRef, r }: { e: IntakeEvent; last: boolean; onRef: (doc: string, v: number) => void; r: IntakeRequest }) {
  const said = e.kind === 'reply' || e.kind === 'note' || e.kind === 'ask'
  const cls = said ? `is-said is-${e.kind}` : e.ev ? `is-${e.ev}` : ''
  const doc = e.ref ? r.documents.find((d) => d.id === e.ref!.doc) : null
  const legal = LEGAL.some((p) => p.name === e.who) || e.who === 'Clavia'
  const body = said ? e.what : e.msg?.body
  return (
    <div className={`rqx${last ? ' is-last' : ''}${cls ? ` ${cls}` : ''}`}>
      <span className="rqx-face">
        {e.who === 'Clavia' ? (
          <span className="peer-av rqx-av rqx-av--clavia">
            <ClaviaQuill tone="paper" />
          </span>
        ) : (
          <Face name={e.who} className="mx-ini rqx-av" />
        )}
      </span>
      <div className="rqx-b">
        <div className="rqx-h">
          <span className="rqx-who">{e.who === CURRENT_USER ? 'You' : e.who}</span>{' '}
          <span className="rqx-what">{said ? (e.kind === 'note' ? 'commented' : e.to ? `replied to ${e.to}` : 'replied') : e.what}</span>
          {doc && e.ref && (
            <button className="rqp-ref" type="button" onClick={() => onRef(doc.id, e.ref!.v)}>
              <span className="rqp-ref-v">v{e.ref.v}</span>
              <span className="rqp-ref-t">{titleOf(doc)}</span>
            </button>
          )}
          <span className="rqx-time">{hm(e.when)}</span>
        </div>
        {body && <div className={`rqx-t${e.kind === 'note' ? ' is-note' : !legal ? ' is-them' : ''}`}>{body}</div>}
      </div>
    </div>
  )
}

function ActivityList({ events, r, onRef }: { events: IntakeEvent[]; r: IntakeRequest; onRef: (doc: string, v: number) => void }) {
  // newest first, by day; a run by one person closes on its last line
  const list = [...events].sort((a, b) => b.when.localeCompare(a.when))
  return (
    <div className="rqa">
      {list.map((e, i) => {
        const day = dayLabel(e.when)
        const prevDay = i ? dayLabel(list[i - 1]!.when) : null
        const next = list[i + 1]
        const last = !next || dayLabel(next.when) !== day || next.who !== e.who
        return (
          <Fragment key={`${e.when}-${i}`}>
            {day !== prevDay && <div className="rqa-day">{day}</div>}
            <Event e={e} last={last} r={r} onRef={onRef} />
          </Fragment>
        )
      })}
    </div>
  )
}

/* ── a document row ── */
function DocRow({ d, cpName, on, comments, onOpen, onMenu }: { d: IntakeDocument; cpName: string | null; on: boolean; comments: number; onOpen: () => void; onMenu: (a: HTMLElement) => void }) {
  const v = d.versions[d.versions.length - 1]!
  return (
    <div className={`rqp-dc${on ? ' is-on' : ''}`} data-doc={d.id} onClick={onOpen}>
      <Tile kind="file" ext={/\.pdf$/i.test(d.title) ? 'pdf' : 'doc'} />
      <span className="rqp-person-t">
        <span className="rqp-pc-n">{shortTitle(d, cpName)}</span>
        <span className="rqp-pc-r">{stamp(v.when)}</span>
      </span>
      {comments > 0 && (
        <button className="rqp-dc-cmt is-ic" type="button">
          <span className="rqp-dc-cmt-ic">
            <S d={BUBBLE_D} w={1.25} size={15} />
          </span>
          {comments}
        </button>
      )}
      <button className="rqp-dc-ver" type="button">
        v{d.versions.length}
        <span className="rqp-dc-chev">
          <S d={CHEV_D} />
        </span>
      </button>
      <button
        className="br-dots rqp-dc-dots"
        type="button"
        aria-label="More"
        onClick={(e) => {
          e.stopPropagation()
          onMenu(e.currentTarget)
        }}
      >
        {DOTS}
      </button>
    </div>
  )
}

/* ── a Word comment, as a card ── */
function CommentCard({ c, open, onOpen, onReply, onStatus }: { c: WordComment; open: boolean; onOpen: () => void; onReply: (t: string) => void; onStatus: (s: WordComment['status']) => void }) {
  const [reply, setReply] = useState('')
  return (
    <div className={`wd-card is-${c.status}${open ? ' is-open' : ''}`} data-cid={c.id} onClick={onOpen}>
      <div className="wd-top">
        <Face name={c.by} className="mx-ini pb-av wd-av" />
        <div className="wd-mh">
          <b>{c.by}</b>
          <span className="wd-when">{pbWhen(c.when)}</span>
        </div>
        <span className="pb-grow" />
      </div>
      <div className="wd-t">
        <span className="wd-at">@{c.to === CURRENT_USER ? 'You' : c.to}</span> {c.text}
      </div>
      {!open && c.thread.length > 0 && <div className="wd-ctx">{plural(c.thread.length, 'reply')}</div>}
      {open && (
        <div className="wd-thread" onClick={(e) => e.stopPropagation()}>
          <div className="wd-ctx">
            {c.clause} · “{c.quote}”
          </div>
          {c.thread.map((t, i) => (
            <div key={i} className="wd-top" style={{ marginTop: 10 }}>
              <Face name={t.who} className="mx-ini pb-av wd-av" />
              <div className="wd-mh">
                <b>{t.who === CURRENT_USER ? 'You' : t.who}</b>
                <span className="wd-when">{pbWhen(t.when)}</span>
                <div className="wd-t" style={{ marginTop: 2 }}>
                  {t.text}
                </div>
              </div>
            </div>
          ))}
          <div className="rqx-c-row" style={{ marginTop: 10 }}>
            <textarea
              className="mx-reply-in"
              rows={1}
              placeholder="Reply"
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey && reply.trim()) {
                  e.preventDefault()
                  onReply(reply.trim())
                  setReply('')
                }
              }}
            />
            <button className="mx-rq-send" type="button" disabled={!reply.trim()} aria-label="Reply" onClick={() => (onReply(reply.trim()), setReply(''))}>
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 12.5v-9M4.5 7 8 3.5 11.5 7" />
              </svg>
            </button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
            <button className="mx-link" type="button" onClick={() => onStatus(c.status === 'closed' ? 'open' : 'closed')}>
              {c.status === 'closed' ? 'Reopen' : 'Resolve'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default function RequestPage() {
  const { requestId } = useParams()
  const r = useIntakeStore((s) => s.requests.find((x) => x.id === requestId))
  const update = useIntakeStore((s) => s.update)
  const log = useIntakeStore((s) => s.log)
  const templates = useTemplateStore((s) => s.templates)
  const start = useChatStore((s) => s.start)
  const navigate = useNavigate()
  const [tab, setTab] = useState<Tab>('summary')
  const [docId, setDocId] = useState<string | null>(null)
  const [vi, setVi] = useState<number | null>(null)
  const [docHidden, setDocHidden] = useState(false)
  const [aiOpen, setAiOpen] = useState(true)
  const [cmtFilter, setCmtFilter] = useState<'all' | 'open' | 'replied' | 'closed'>('all')
  const [note, setNote] = useState('')
  const [ask, setAsk] = useState('')
  const [menu, setMenu] = useState<{ anchor: HTMLElement; kind: 'doc' | 'ver' | 'row' | 'dots' | 'cfilter'; doc?: string } | null>(null)
  const [comparing, setComparing] = useState(false)
  const [openCmt, setOpenCmt] = useState<string | null>(null)
  const [cmpAt, setCmpAt] = useState(0)
  const scrollEl = useRef<HTMLDivElement>(null)

  if (!r) return <Navigate to="/intake" replace />

  const docs = [...r.documents].sort((a, b) => b.versions[b.versions.length - 1]!.when.localeCompare(a.versions[a.versions.length - 1]!.when))
  const doc = docs.find((d) => d.id === docId) ?? docs[0] ?? null
  const latestI = doc ? doc.versions.length - 1 : 0
  const at = doc ? Math.min(vi ?? latestI, latestI) : 0
  const ver: DocVersion | null = doc ? doc.versions[at]! : null
  const paperless = !docs.length
  const comments = r.comments
  const docComments = (id: string) => comments.filter((c) => c.doc === id && c.status !== 'closed').length
  const openDoc = (id: string, v?: number) => {
    setDocId(id)
    setVi(v != null ? v - 1 : null)
    setDocHidden(false)
    setCmpAt(0)
  }
  const cpName = r.counterparty
  /* the comparison kept: a new document, or the document's next version */
  const runCompare = (A: Side, B: Side, asVersion: boolean, name: string) => {
    const da = docs[A.di]!
    const db = docs[B.di]!
    const res = compare(da.versions[A.k]!, A.k + 1, db.versions[B.k]!, B.k + 1)
    if (!res) return toast('Compare works on Word documents and text. One of these could not be read as text.')
    const now = new Date().toISOString()
    if (asVersion && da.id === db.id) {
      const n = db.versions.length + 1
      update(r.id, (x) => {
        x.documents.find((d) => d.id === db.id)!.versions.push({ name, by: CURRENT_USER, when: now, file: `${titleOf(db)} v${n}.docx`, blocks: res.blocks, cmp: { ...res.cmp, asVersion: true } })
      })
      log(r.id, { ev: 'version', what: `compared v${A.k + 1} and v${B.k + 1} of ${titleOf(db)} and saved the redline as v${n}`, ref: { doc: db.id, v: n } })
      openDoc(db.id)
      toast(`Saved as v${n} of ${shortTitle(db, cpName)}`)
      return
    }
    const id = `d${Math.max(0, ...r.documents.map((d) => Number(d.id.slice(1)) || 0)) + 1}`
    update(r.id, (x) =>
      x.documents.push({
        id,
        title: `${name}.docx`,
        versions: [{ name: 'Comparison', by: 'Clavia', when: now, file: `${name}.docx`, note: `What changed from v${A.k + 1} (${da.versions[A.k]!.name}) to v${B.k + 1} (${db.versions[B.k]!.name})`, blocks: res.blocks, cmp: res.cmp }],
      }),
    )
    log(r.id, { ev: 'version', what: da.id === db.id ? `compared v${A.k + 1} and v${B.k + 1} of ${titleOf(db)}` : `compared ${titleOf(da)} v${A.k + 1} with ${titleOf(db)} v${B.k + 1}`, ref: { doc: id, v: 1 } })
    openDoc(id)
    toast(res.cmp.changes ? `${plural(res.cmp.changes, 'change')} found · kept for reference` : 'No changes between them · kept for reference')
  }
  /* stepping through a redline's changes */
  const goChange = (n: number) => {
    setCmpAt(n)
    const page = scrollEl.current
    if (!page) return
    page.querySelectorAll('.is-at').forEach((x) => x.classList.remove('is-at'))
    const hit = [...page.querySelectorAll(`[data-c="${n}"]`)]
    hit.forEach((x) => x.classList.add('is-at'))
    hit[0]?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }
  const summary = summaryOf(r)
  const cp = r.counterparty ? { ...(COUNTERPARTIES[r.counterparty] ?? { legal: r.counterparty }) } : null
  const tpl = r.template ? templates.find((t) => t.id === r.template) : null
  const team = (r.people?.filter((p) => p.side !== 'counterparty') ?? [])
    .map((p) => p.name)
    .concat(r.attorney ? [r.attorney] : [], [r.submitter])
  const teamNames = [...new Set([...(r.attorney ? [r.attorney] : []), ...team])]

  const addNote = () => {
    const t = note.trim()
    if (!t) return
    log(r.id, { kind: 'note', what: t })
    setNote('')
  }
  const askClavia = () => {
    const t = ask.trim()
    if (!t) return
    navigate(`/chat/${start(`${r.id} (${r.title}): ${t}`)}`)
  }
  const download = (d: IntakeDocument, v: DocVersion) => {
    const html = `<html><head><meta charset="utf-8"><title>${titleOf(d)}</title></head><body>${(v.blocks ?? [])
      .map((b) => (b.t === 'h1' ? `<h1>${b.v}</h1>` : b.t === 'h2' ? `<h2>${b.v}</h2>` : `<p>${b.v}</p>`))
      .join('')}</body></html>`
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob(['﻿' + html], { type: 'application/msword' }))
    a.download = v.file ?? `${titleOf(d)}.doc`
    document.body.append(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(a.href), 4000)
    toast(`“${a.download}” is downloading`)
  }

  /* ── Details: every field, in groups ── */
  const cell = (label: string, value: ReactNode | null, act = false) => (
    <div className="rqd-c" key={label}>
      <span className="rqd-l">{label}</span>
      <span className={`rqd-v${act ? ' is-act' : ''}`}>{value ?? <span className="rqv-none">—</span>}</span>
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
  const dueDays = daysFrom(r.due)
  const details = (
    <>
      <section className="rqv">
        <h3 className="rqv-h">Request</h3>
        <div className="rqv-rows">
          {cell('Type', r.type)}
          {cell(
            'Status',
            <span className="rqv-who">
              <span className="rqv-ring mx-st-mi" style={{ color: INTAKE_STATUS[r.status].color }} dangerouslySetInnerHTML={{ __html: INTAKE_STATUS[r.status].svg }} />
              {INTAKE_STATUS[r.status].label}
            </span>,
          )}
          {cell(
            'Priority',
            <button className={`rqd-pri${r.urgent ? ' is-urgent' : ''}`} type="button" onClick={() => update(r.id, (x) => void (x.urgent = !x.urgent))}>
              {r.urgent ? 'Urgent' : 'Normal'}
            </button>,
            true,
          )}
          {cell(
            'Due',
            <span className="rqv-who">
              {new Date(r.due).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
              <span className="rqv-faint">{dueDays === 0 ? 'today' : dueDays === 1 ? 'tomorrow' : dueDays > 1 ? `in ${dueDays} days` : `${-dueDays} ${dueDays === -1 ? 'day' : 'days'} late`}</span>
            </span>,
          )}
          {cell('Assignee', who(r.attorney))}
          {cell('Submitted by', who(r.submitter, r.team))}
          {cell('Submitted on', new Date(r.created).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }))}
        </div>
      </section>
      {cp && (
        <section className="rqv">
          <h3 className="rqv-h">Counterparty</h3>
          <div className="rqv-rows">
            {cell('Name', cp.legal)}
            {cell('Company type', cp.kind ?? null)}
            {cell('Registered in', cp.where ?? null)}
            {cell('Company no.', cp.no ? cp.no.replace(/^(Company no\.|File no\.|Licence no\.|NIPC)\s*/i, '') : null)}
            {cell('Registered office', r.address ?? cp.addr ?? null)}
            {cell('Governing law', r.law ?? cp.law ?? null)}
            {cell('Proposed in', cp.lawFrom ? cp.lawFrom.replace(/^\w/, (c) => c.toUpperCase()) : null)}
          </div>
        </section>
      )}
      {r.deal && (
        <section className="rqv">
          <h3 className="rqv-h">Deal</h3>
          <div className="rqv-rows">{cell('Name', r.deal)}</div>
        </section>
      )}
      <section className="rqv">
        <h3 className="rqv-h">Paper</h3>
        <div className="rqv-rows">
          {cell('Template', tpl ? <button className="mx-link" type="button" onClick={() => navigate(`/templates/${tpl.id}`)}>{tpl.name}</button> : null, !!tpl)}
          {cell('Documents', docs.length ? <button className="mx-link" type="button" onClick={() => setTab('docs')}>{plural(docs.length, 'document')}</button> : null, docs.length > 0)}
        </div>
      </section>
    </>
  )

  const docList = (list: IntakeDocument[]) => (
    <div className="rqp-docs rqp-docs--flat">
      {list.map((d) => (
        <DocRow key={d.id} d={d} cpName={cpName} on={doc?.id === d.id && !docHidden} comments={docComments(d.id)} onOpen={() => openDoc(d.id)} onMenu={(a) => setMenu({ anchor: a, kind: 'row', doc: d.id })} />
      ))}
    </div>
  )

  const shownComments = comments.filter((c) => (!doc || c.doc === doc.id) && (cmtFilter === 'all' || c.status === cmtFilter))

  const body: Record<Tab, ReactNode> = {
    summary: (
      <>
        <section className="rqp-ai">
          <button className="rqp-ai-h" type="button" aria-expanded={aiOpen} onClick={() => setAiOpen((o) => !o)}>
            <span className="rqp-ai-star">
              <S d={STAR_D} w={1.25} size={15} />
            </span>
            <span>AI Summary</span>
            <span className="rqp-ai-chev">
              <S d={CHEV_D} />
            </span>
          </button>
          <div className="rqp-ai-body" hidden={!aiOpen}>
            <div className="rqp-ai-t">
              <p className="rqp-ai-intro">{summary.intro}</p>
              <ul className="rqp-ai-pts">
                {summary.points.map(([k, v]) => (
                  <li key={k}>
                    <b>{k}</b> {v}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        {docs.length > 0 && (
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
        )}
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
          <ActivityList events={[...r.activity].sort((a, b) => b.when.localeCompare(a.when)).slice(0, 4)} r={r} onRef={openDoc} />
        </section>
      </>
    ),
    docs: (
      <>
        {docList(docs)}
        <button className="rqp-addsh" type="button" onClick={() => toast('Uploading to a request comes with file storage, in a later phase.')}>
          <span className="rqp-addsh-ic">
            <S d='<path d="M8 3.5v9M3.5 8h9"/>' />
          </span>
          Upload a document
        </button>
      </>
    ),
    comments: (
      <div className="rqp-cpanel rqp-cpanel--tab">
        <div className="rqp-cp-tools">
          <div className="rqp-cp-row rqp-cp-row1">
            {doc && (
              <button className="rqp-cp-doc" type="button" onClick={(e) => setMenu({ anchor: e.currentTarget, kind: 'doc' })}>
                <Tile kind="file" ext="doc" />
                <span className="rqp-cp-doc-n">{shortTitle(doc, cpName)}</span>
                <span className="rqp-cp-doc-v">v{doc.versions.length}</span>
              </button>
            )}
            <span className="pb-grow" />
            <span className="rqp-cp-fg">
              <button className="rqp-cp-f" type="button" onClick={(e) => (e.stopPropagation(), setMenu({ anchor: e.currentTarget, kind: 'cfilter' }))}>
                {cmtFilter === 'all' ? 'All statuses' : cmtFilter[0]!.toUpperCase() + cmtFilter.slice(1)}
                <span className="rqp-cp-fc">
                  <S d={CHEV_D} />
                </span>
              </button>
            </span>
          </div>
        </div>
        <div className="rqp-cp-list">
          {shownComments.map((c) => (
            <CommentCard
              key={c.id}
              c={c}
              open={openCmt === c.id}
              onOpen={() => (setOpenCmt(openCmt === c.id ? null : c.id), openDoc(c.doc, c.v))}
              onReply={(t) =>
                update(r.id, (x) => {
                  const y = x.comments.find((z) => z.id === c.id)!
                  y.thread.push({ who: CURRENT_USER, text: t, when: new Date().toISOString() })
                  if (y.status === 'open') y.status = 'replied'
                })
              }
              onStatus={(st) => update(r.id, (x) => void (x.comments.find((z) => z.id === c.id)!.status = st))}
            />
          ))}
          {!shownComments.length && <p className="pb-empty">No comments on this document yet.</p>}
        </div>
      </div>
    ),
    details,
    team: (
      <div className="rqp-people rqp-people--flat">
        {teamNames.map((n) => (
          <div key={n} className="rqp-pc">
            <Face name={n} className="mx-ini pb-av rqp-pc-av" />
            <span className="rqp-person-t">
              <span className="rqp-pc-n">{n}</span>
              <span className="rqp-pc-r">{roleOf(n) || r.people?.find((p) => p.name === n)?.role}</span>
            </span>
          </div>
        ))}
        <button className="rqp-addsh" type="button" onClick={() => toast('Adding people to a request comes in a later phase.')}>
          <span className="rqp-addsh-ic">
            <S d='<path d="M8 3.5v9M3.5 8h9"/>' />
          </span>
          Add a stakeholder
        </button>
      </div>
    ),
    activity: (
      <>
        <div className="mx-rq-composer rqx-compose rqx-compose--rich">
          <div className="rqx-c-row">
            <textarea
              className="mx-reply-in"
              rows={1}
              placeholder="Add a comment"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  addNote()
                }
              }}
            />
            <button className="mx-rq-send" type="button" disabled={!note.trim()} aria-label="Send" onClick={addNote}>
              <S d='<path d="M8 12.5v-9M4.5 7 8 3.5 11.5 7"/>' w={1.6} />
            </button>
          </div>
        </div>
        <ActivityList events={r.activity} r={r} onRef={openDoc} />
      </>
    ),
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
                <StatusButton r={r} className="rqp-stage" chev />
                <button className="br-dots" type="button" aria-label="More" onClick={(e) => setMenu({ anchor: e.currentTarget, kind: 'dots' })}>
                  {DOTS}
                </button>
              </div>
            </div>
            <h1
              className="br-title rqp-title"
              contentEditable
              suppressContentEditableWarning
              spellCheck={false}
              data-empty="Untitled request"
              onBlur={(e) => {
                const t = e.currentTarget.textContent?.trim() ?? ''
                if (t && t !== r.title) update(r.id, (x) => void (x.title = t))
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  e.currentTarget.blur()
                }
              }}
            >
              {r.title}
            </h1>
            <div className="br-meta rqp-meta">
              <span className="rqp-id">{r.id}</span>
              <span className="mt-sep">·</span>
              <span className="rqp-from">From {r.submitter}</span>
              <span className="mt-sep">·</span>
              <span className="rqp-due">
                Due <Due iso={r.due} done={r.status === 'done'} />
              </span>
            </div>
            <div className="rqp-ctl">
              <AssigneeButton r={r} />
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
                <S d='<path d="M8 3.5v9M3.5 8h9"/>' />
              </span>
              <input
                className="mt-ask-in"
                placeholder={`Ask about ${r.id}`}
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
                <button className="rqp-tool rqp-tool--icon rqp-cmt-btn" type="button" aria-label="Comments" title="Comments" onClick={() => setTab('comments')}>
                  <S d={BUBBLE_D} w={1.25} size={15} />
                  {docComments(doc.id) > 0 && <span className="rqp-cmt-n">{docComments(doc.id)}</span>}
                </button>
                <button className="rqp-tool rqp-tool--icon" type="button" aria-label="Download" title="Download" onClick={() => download(doc, ver)}>
                  <span>
                    <S d={DOWN_D} w={1.3} size={15} />
                  </span>
                  <span className="rqp-tool-t">Download</span>
                </button>
                <button className="rqp-tool rqp-tool--icon" type="button" aria-label="Email with Outlook" title="Email with Outlook" onClick={() => toast('Sending from Outlook comes with the connector, in a later phase.')}>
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
              <div className="rqp-scroll" ref={scrollEl}>
                {ver.cmp ? (
                  <div className="rqp-cmp">
                    <div className="rqp-cmp-l">
                      <span className="rqp-cmp-k">Redline</span>
                      <span className="rqp-cmp-v is-old" title={`Original: v${(ver.cmp as Comparison).from.v} ${(ver.cmp as Comparison).from.name}`}>
                        v{(ver.cmp as Comparison).from.v}
                      </span>
                      <span className="rqp-cmp-ar">
                        <S d='<path d="M3 8h10M9 4l4 4-4 4"/>' size={13} />
                      </span>
                      <span className="rqp-cmp-v is-new" title={`Compared against: v${(ver.cmp as Comparison).to.v} ${(ver.cmp as Comparison).to.name}`}>
                        v{(ver.cmp as Comparison).to.v}
                      </span>
                    </div>
                    <div className="rqp-cmp-r">
                      <span className="rqp-cmp-n">
                        {(ver.cmp as Comparison).changes ? (cmpAt ? `${cmpAt} of ${(ver.cmp as Comparison).changes}` : plural((ver.cmp as Comparison).changes, 'change')) : 'No changes'}
                      </span>
                      {(ver.cmp as Comparison).changes > 0 && (
                        <>
                          <button className="rqp-cmp-b" type="button" aria-label="Previous change" title="Previous Change" onClick={() => { const c = (ver.cmp as Comparison).changes; goChange(((cmpAt - 2 + c) % c) + 1) }}>
                            <S d='<path d="M10 3.5 5.5 8l4.5 4.5"/>' size={14} />
                          </button>
                          <button className="rqp-cmp-b" type="button" aria-label="Next change" title="Next Change" onClick={() => goChange((cmpAt % (ver.cmp as Comparison).changes) + 1)}>
                            <S d={CHEV_R} size={14} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ) : null}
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
                <div className={`doc-page rqp-page${ver.cmp ? ' rqp-rl-page' : ''}`}>
                  {(ver.blocks ?? []).map((b, i) =>
                    b.t === 'h1' ? (
                      <h1 key={i} className={`doc-h1${ver.cmp ? ' rqp-rl' : ''}`} dangerouslySetInnerHTML={{ __html: b.v }} />
                    ) : b.t === 'h2' ? (
                      <h2 key={i} className={`doc-h2${ver.cmp ? ' rqp-rl' : ''}`} dangerouslySetInnerHTML={{ __html: b.v }} />
                    ) : b.t === 'meta' ? (
                      <p key={i} className="doc-meta rqp-meta-line" dangerouslySetInnerHTML={{ __html: b.v }} />
                    ) : (
                      <p key={i} className={`doc-p${ver.cmp ? ' rqp-rl' : ''}`} dangerouslySetInnerHTML={{ __html: b.v }} />
                    ),
                  )}
                  {!ver.blocks?.length && <p className="doc-p">{ver.note ?? 'This version has no text to show.'}</p>}
                </div>
              </div>
            </div>
          </section>
        )}
      </div>

      {comparing && doc && (
        <CompareDialog docs={docs} start={{ di: docs.indexOf(doc), k: at }} short={(d) => shortTitle(d, cpName)} onRun={runCompare} onClose={() => setComparing(false)} />
      )}
      {menu?.kind === 'doc' && (
        <PopMenu anchor={menu.anchor} onClose={() => setMenu(null)} items={docs.map((d) => ({ label: `${shortTitle(d, cpName)} · v${d.versions.length}`, run: () => openDoc(d.id) }))} />
      )}
      {menu?.kind === 'ver' && doc && (
        <PopMenu
          anchor={menu.anchor}
          onClose={() => setMenu(null)}
          items={[
            ...doc.versions.map((v, i) => ({ label: `v${i + 1} · ${v.name} · ${v.by}, ${pbWhen(v.when)}`, run: () => setVi(i === latestI ? null : i) })).reverse(),
            { rule: true as const },
            { label: 'Compare…', run: () => setComparing(true) },
          ]}
        />
      )}
      {menu?.kind === 'row' && menu.doc && (
        <PopMenu
          anchor={menu.anchor}
          onClose={() => setMenu(null)}
          items={[
            { label: 'Open', run: () => openDoc(menu.doc!) },
            {
              label: 'Download',
              run: () => {
                const d = docs.find((x) => x.id === menu.doc)!
                download(d, d.versions[d.versions.length - 1]!)
              },
            },
          ]}
        />
      )}
      {menu?.kind === 'cfilter' && (
        <PopMenu
          anchor={menu.anchor}
          onClose={() => setMenu(null)}
          items={(['all', 'open', 'replied', 'closed'] as const).map((k) => ({ label: k === 'all' ? 'All statuses' : k[0]!.toUpperCase() + k.slice(1), run: () => setCmtFilter(k) }))}
        />
      )}
      {menu?.kind === 'dots' && (
        <PopMenu
          anchor={menu.anchor}
          onClose={() => setMenu(null)}
          items={[
            ...(r.attorney !== CURRENT_USER ? [{ label: r.followed ? 'Unfollow' : 'Follow', run: () => update(r.id, (x) => void (x.followed = !x.followed)) }] : []),
            {
              label: 'Mark as Completed',
              run: () => {
                update(r.id, (x) => void (x.status = 'done'))
                log(r.id, { ev: 'status', what: 'moved this to Completed' })
              },
            },
            ...(docs.length ? [{ label: 'Compare versions…', run: () => setComparing(true) }] : []),
            { label: 'Open requester view', run: () => navigate(`/intake/${r.id}/requester`) },
            { label: 'Copy link', run: () => navigator.clipboard?.writeText(location.href).then(() => toast('Link copied.')) },
          ]}
        />
      )}
    </div>
  )
}
