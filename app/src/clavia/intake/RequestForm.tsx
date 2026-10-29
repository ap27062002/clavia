// Fill in a form (the reference's requestForm): the four things legal asks
// before anything else — a title, the paper it starts from (our templates,
// their documents, or both), and who it is with.
//
// LB-72: Submit routes the request by Settings › Routing rules HERE (OBJ_lb_routing_rule,
// `routeByRules`), sends it to Legal Intake | Create Request with that `route`, then adds
// each template and each uploaded file through Legal Document | Add — one call each, so a
// document that fails is reported by name with the automation's own reason.
import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import {
  ENTITY,
  TEAM_LABEL,
  failureMessage,
  labelOf,
  routeByRules,
  toLegalFile,
  toLegalType,
  useAddLegalDocument,
  useCreateRequest,
  useIntakeUpload,
  useMemberIndex,
  useRefresh,
  useRoutingRules,
  type UploadedFile,
} from '@/data'
import { useTemplateStore } from '@/clavia/data/templateStore'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import { Tile, extOf } from '@/clavia/shared/cells'

const PLUS = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="M8 3.5v9M3.5 8h9" />
  </svg>
)
const X = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
    <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
  </svg>
)
const UP = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 15V4M7.5 8.5 12 4l4.5 4.5" />
    <path d="M4.5 14.5v4A1.5 1.5 0 0 0 6 20h12a1.5 1.5 0 0 0 1.5-1.5v-4" />
  </svg>
)
const TICK = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3.5 8.3 2.8 2.8 6.2-6.4" />
  </svg>
)

/** The template picker: find one by name, tick as many as the work needs, Done. */
function TemplatePicker({ anchor, chosen, onToggle, onClose }: { anchor: HTMLElement; chosen: string[]; onToggle: (id: string) => void; onClose: () => void }) {
  const all = useTemplateStore((s) => s.templates)
  const templates = useMemo(() => all.filter((t) => t.status === 'live'), [all])
  const [q, setQ] = useState('')
  const el = useRef<HTMLDivElement>(null)
  const box = (anchor.closest('.mx-rqf-f') ?? anchor).getBoundingClientRect()
  const r = anchor.getBoundingClientRect()
  useEffect(() => {
    const out = (e: MouseEvent) => !el.current?.contains(e.target as Node) && !anchor.contains(e.target as Node) && onClose()
    addEventListener('mousedown', out, true)
    return () => removeEventListener('mousedown', out, true)
  }, [anchor, onClose])
  const shown = templates.filter((t) => !q.trim() || `${t.name} ${t.kind}`.toLowerCase().includes(q.trim().toLowerCase()))
  return createPortal(
    <div className="cv-app mx-tpk mx-tpk--multi" ref={el} style={{ position: 'fixed', width: box.width, left: box.left, top: r.bottom + 6, zIndex: 300 }}>
      <div className="mx-tpk-head">
        <span className="mx-tpk-glass">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-5.2-5.2" />
          </svg>
        </span>
        <input className="mx-tpk-q" type="text" placeholder="Find a template…" aria-label="Find a template" autoComplete="off" autoFocus value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="mx-tpk-list" role="listbox" aria-multiselectable="true">
        {shown.map((t) => {
          const on = chosen.includes(t.id)
          return (
            <button key={t.id} className={`mx-tpk-row${on ? ' is-on' : ''}`} type="button" role="option" aria-selected={on} onClick={() => onToggle(t.id)}>
              <span className={`mx-tpk-box${on ? ' is-on' : ''}`}>{on && TICK}</span>
              <Tile kind="tpl" />
              <span className="mx-rqf-pick-t">
                <span className="mx-rqf-pick-n">{t.name}</span>
                <span className="mx-rqf-pick-s">
                  {t.kind} · v{t.version}
                </span>
              </span>
            </button>
          )
        })}
        {!shown.length && <div className="mx-tpk-none">No template called “{q.trim()}”</div>}
      </div>
      <div className="mx-tpk-foot">
        <span className="mx-tpk-n">{chosen.length ? `${chosen.length} ${chosen.length === 1 ? 'template' : 'templates'} chosen` : 'Choose one or more'}</span>
        <button className="pb-btn pb-btn--primary mx-tpk-done" type="button" onClick={onClose}>
          Done
        </button>
      </div>
    </div>,
    document.body,
  )
}

export default function RequestForm({ onClose }: { onClose: () => void }) {
  const all = useTemplateStore((s) => s.templates)
  const templates = useMemo(() => all.filter((t) => t.status === 'live'), [all])
  const { createRequest, isPending: creating } = useCreateRequest()
  const { addDocument, isPending: adding } = useAddLegalDocument()
  // `hasMore` is handed on to `routeByRules`. It cannot change WHICH rule wins — the first
  // fit in `rule_order` wins and an unread rule sorts after it — but it does change what a
  // "nothing fitted" answer is allowed to claim. See the `truncated` note on that function.
  const { data: rules, loading: rulesLoading, hasMore: moreRules } = useRoutingRules()
  const index = useMemberIndex()
  const upload = useIntakeUpload('intake-request-form-their-paper')
  const refresh = useRefresh()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [tpls, setTpls] = useState<string[]>([])
  // their paper, as finished uploads — an upload that failed is never listed here
  const [files, setFiles] = useState<UploadedFile[]>([])
  const isPending = creating || adding
  const [cp, setCp] = useState('')
  const [address, setAddress] = useState('')
  const [picker, setPicker] = useState<HTMLElement | null>(null)
  const fileIn = useRef<HTMLInputElement>(null)
  const can =
    !!title.trim() && (tpls.length > 0 || files.length > 0) && !upload.isUploading && !rulesLoading

  /**
   * Submit the request: route it by the rules, create it, then add its documents.
   *
   * Create Request decides the number and the due date; the route (who has it, how it is
   * handled, in how many working days) is what the rules here decided. The counterparty
   * goes by the name typed — the legal request keeps it as text, not as a lookup.
   */
  const submit = async (close: () => void) => {
    if (!can || isPending) return
    const chosen = tpls.map((id) => templates.find((t) => t.id === id)!).filter(Boolean)
    // our type CODE, for the rules; the legal object gets its label
    const type = !chosen.length
      ? 'contract_review'
      : chosen.every((t) => /nda|non-?disclosure/i.test(`${t.id} ${t.name}`)) && !files.length
        ? 'nda'
        : 'drafting'
    const paper = files.length ? 'theirs' : 'ours'
    const me = index.current
    const route = routeByRules(
      rules ?? [],
      index,
      {
        type,
        team: me?.team,
        paper,
        source: 'form',
        title: title.trim(),
      },
      moreRules === true,
    )
    let created
    try {
      created = await createRequest({
        title: title.trim(),
        type: toLegalType(type),
        source: 'form',
        paper,
        team: me?.team ? labelOf(TEAM_LABEL, me.team) : undefined,
        counterpartyName: cp.trim() || undefined,
        address: address.trim() || undefined,
        route,
      })
    } catch (failure) {
      toast.error(failureMessage(failure, 'This request could not be submitted.'))
      return
    }
    const number = created.number!
    // Each document is its own call, so one that fails is named with its reason and the
    // rest still land. The request itself is already submitted either way.
    const failed: string[] = []
    for (const t of chosen) {
      try {
        await addDocument({ requestId: created.id, templateKey: t.id, whose: 'clavia', name: 'First draft' })
      } catch (failure) {
        failed.push(`${t.name}: ${failureMessage(failure, 'could not be added')}`)
      }
    }
    for (const f of files) {
      try {
        await addDocument({ requestId: created.id, file: toLegalFile(f), whose: 'theirs' })
      } catch (failure) {
        failed.push(`${f.name}: ${failureMessage(failure, 'could not be added')}`)
      }
    }
    refresh(ENTITY.legalRequest, ENTITY.legalDocument, ENTITY.legalActivity)
    close()
    navigate(`/intake/${number}`)
    toast.success(`${number} is submitted`, {
      description: route.assigneeName ? `${route.assigneeName} has it.` : 'It waits in Unassigned.',
    })
    if (failed.length) {
      toast.error(
        `${failed.length === 1 ? 'A document' : `${failed.length} documents`} could not be added to ${number}`,
        { description: failed.join(' · '), duration: 12000 },
      )
    }
  }

  const items = [
    ...tpls.map((id) => templates.find((t) => t.id === id)!).filter(Boolean).map((t) => ({ key: t.id, tile: <Tile kind="tpl" />, n: t.name, s: `${t.kind} · v${t.version}`, x: () => setTpls((x) => x.filter((y) => y !== t.id)) })),
    ...files.map((f) => ({ key: f.id, tile: <Tile kind="file" ext={extOf(f.name)} />, n: f.name, s: 'Uploaded, ready to send', x: () => (upload.removeFile(f.id), setFiles((x) => x.filter((y) => y.id !== f.id))) })),
  ]

  return (
    <ClaviaDialog label="Submit New Request" className="mx-rqf" onClose={onClose}>
      {(close) => (
        <>
          <header className="mx-rqf-head">
            <h2 className="pb-dlg-t">Submit New Request</h2>
            <button className="pbv-icon mx-rqf-x" type="button" aria-label="Close" onClick={close}>
              {X}
            </button>
          </header>
          <div className="mx-rqf-body">
            <label className="mx-rqf-f">
              <span className="mx-rqf-l">Request Title</span>
              <input className="mx-rqf-in" type="text" placeholder="e.g. Fleetwise Mobility — Enterprise MNDA" value={title} autoFocus onChange={(e) => setTitle(e.target.value)} />
            </label>
            <div className="mx-rqf-f">
              <span className="mx-rqf-l">Documents</span>
              <div className={`mx-rqf-stack${items.length ? ' has-items' : ''}`}>
                {items.length > 0 && (
                  <div className="mx-rqf-list">
                    {items.map((it) => (
                      <div key={it.key} className="mx-rqf-item">
                        {it.tile}
                        <span className="mx-rqf-pick-t">
                          <span className="mx-rqf-pick-n">{it.n}</span>
                          <span className="mx-rqf-pick-s">{it.s}</span>
                        </span>
                        <button className="mx-rqf-file-x" type="button" aria-label={`Remove ${it.n}`} onClick={it.x}>
                          {X}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <div className="mx-rqf-tiles">
                  <button className="mx-rqf-tile" type="button" aria-haspopup="listbox" onClick={(e) => setPicker(e.currentTarget)}>
                    <span className="mx-rqf-tile-ic is-tpl">
                      <Tile kind="tpl" />
                    </span>
                    <span className="mx-rqf-tile-t">
                      <b>{tpls.length ? 'Add a template' : 'Our templates'}</b>
                      <span>{tpls.length ? `${tpls.length} chosen` : `${templates.length} approved, ready to fill`}</span>
                    </span>
                    <span className="mx-rqf-tile-go">{PLUS}</span>
                  </button>
                  <button className="mx-rqf-tile" type="button" onClick={() => fileIn.current?.click()}>
                    <span className="mx-rqf-tile-ic is-up">{UP}</span>
                    <span className="mx-rqf-tile-t">
                      <b>Their paper</b>
                      <span>Drop or upload Word or PDF</span>
                    </span>
                    <span className="mx-rqf-tile-go">{PLUS}</span>
                  </button>
                </div>
                <input
                  ref={fileIn}
                  type="file"
                  hidden
                  multiple
                  accept=".docx,.doc,.pdf,.rtf,.txt"
                  onChange={(e) => {
                    const picked = [...(e.target.files ?? [])]
                    e.target.value = ''
                    if (!picked.length) return
                    // uploads start now; only the ones that finished are listed
                    void upload
                      .addFiles(picked)
                      .then((results) => {
                        const ok = results.filter((f) => f.status === 'success' && f.url)
                        results
                          .filter((f) => f.status === 'error')
                          .forEach((f) => toast.error(`${f.name} could not be uploaded`, { description: f.error }))
                        setFiles((x) => [...x, ...ok.filter((f) => !x.some((y) => y.id === f.id))])
                      })
                      .catch((failure) => toast.error(failureMessage(failure, 'These files could not be uploaded.')))
                  }}
                />
              </div>
            </div>
            <label className="mx-rqf-f">
              <span className="mx-rqf-l">Counterparty Name</span>
              <input className="mx-rqf-in" type="text" placeholder="e.g. Northwind EV Infrastructure" value={cp} onChange={(e) => setCp(e.target.value)} />
            </label>
            <label className="mx-rqf-f">
              <span className="mx-rqf-l">
                Counterparty Address<span className="mx-rqf-hint">Optional</span>
              </span>
              <input className="mx-rqf-in" type="text" placeholder="e.g. 14 Calder Street, Leeds LS1 4AB" value={address} onChange={(e) => setAddress(e.target.value)} />
            </label>
          </div>
          <footer className="mx-rqf-foot">
            <button className="pb-btn" type="button" onClick={close}>
              Cancel
            </button>
            <button className="pb-btn pb-btn--primary" type="button" disabled={!can || isPending} onClick={() => void submit(close)}>
              {isPending ? 'Submitting…' : upload.isUploading ? 'Uploading…' : 'Submit Request'}
            </button>
          </footer>
          {picker && <TemplatePicker anchor={picker} chosen={tpls} onToggle={(id) => setTpls((x) => (x.includes(id) ? x.filter((y) => y !== id) : [...x, id]))} onClose={() => setPicker(null)} />}
        </>
      )}
    </ClaviaDialog>
  )
}
