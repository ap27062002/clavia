// Fill in a form (the reference's requestForm): the four things legal asks
// before anything else — a title, the paper it starts from (our templates,
// their documents, or both), and who it is with.
import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useIntakeStore } from '@/clavia/data/intakeStore'
import { useTemplateStore } from '@/clavia/data/templateStore'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import { Tile, extOf } from '@/clavia/shared/cells'
import { CURRENT_USER } from '@/clavia/shared/Face'
import { draftBlocks, nextId, stagesFor } from '@/clavia/intake/requestDraft'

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
  const requests = useIntakeStore((s) => s.requests)
  const add = useIntakeStore((s) => s.add)
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [tpls, setTpls] = useState<string[]>([])
  const [files, setFiles] = useState<string[]>([])
  const [cp, setCp] = useState('')
  const [address, setAddress] = useState('')
  const [picker, setPicker] = useState<HTMLElement | null>(null)
  const fileIn = useRef<HTMLInputElement>(null)
  const can = !!title.trim() && (tpls.length > 0 || files.length > 0)

  const submit = (close: () => void) => {
    if (!can) return
    const chosen = tpls.map((id) => templates.find((t) => t.id === id)!).filter(Boolean)
    const type = !chosen.length ? 'Contract review' : chosen.every((t) => /nda|non-?disclosure/i.test(`${t.id} ${t.name}`)) && !files.length ? 'NDA' : 'Drafting'
    const due = new Date(Date.now() + 5 * 864e5)
    due.setHours(17, 0, 0, 0)
    const now = new Date().toISOString()
    const id = nextId(requests.map((r) => r.id))
    add({
      id,
      title: title.trim(),
      type,
      counterparty: cp.trim() || null,
      address: address.trim() || null,
      deal: null,
      team: '',
      submitter: CURRENT_USER,
      urgent: false,
      due: due.toISOString(),
      attorney: null,
      status: 'new',
      template: chosen[0]?.id,
      detail: '',
      updated: now,
      created: now,
      // their documents as uploaded, and each of our templates as a first draft, filled where the form says
      documents: [
        ...files.map((f, i) => ({ id: `d${i + 1}`, title: f, versions: [{ name: 'Uploaded', by: CURRENT_USER, when: now, file: f, note: `${f}, as uploaded. The text of an uploaded file is read in a later phase.` }] })),
        ...chosen.map((t, i) => ({
          id: `d${files.length + i + 1}`,
          title: `${cp.trim() || 'Draft'} — ${t.name}.docx`,
          source: t.id,
          versions: [{ name: 'First draft', by: 'Clavia', when: now, file: `${cp.trim() || 'Draft'} — ${t.name}.docx`, blocks: draftBlocks(t, { counterparty: cp.trim(), counterparty_address: address.trim() }) }],
        })),
      ],
      activity: [{ who: CURRENT_USER, ev: 'submit', what: 'submitted the request', when: now }],
      stages: stagesFor(type, files.length > 0),
      stage: 0,
      comments: [],
    })
    close()
    navigate(`/intake/${id}`)
    toast(`${id} is submitted`)
  }

  const items = [
    ...tpls.map((id) => templates.find((t) => t.id === id)!).filter(Boolean).map((t) => ({ key: t.id, tile: <Tile kind="tpl" />, n: t.name, s: `${t.kind} · v${t.version}`, x: () => setTpls((x) => x.filter((y) => y !== t.id)) })),
    ...files.map((f) => ({ key: f, tile: <Tile kind="file" ext={extOf(f)} />, n: f, s: 'Ready to send', x: () => setFiles((x) => x.filter((y) => y !== f)) })),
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
                    const names = [...(e.target.files ?? [])].map((f) => f.name)
                    setFiles((x) => [...x, ...names.filter((n) => !x.includes(n))])
                    e.target.value = ''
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
            <button className="pb-btn pb-btn--primary" type="button" disabled={!can} onClick={() => submit(close)}>
              Submit Request
            </button>
          </footer>
          {picker && <TemplatePicker anchor={picker} chosen={tpls} onToggle={(id) => setTpls((x) => (x.includes(id) ? x.filter((y) => y !== id) : [...x, id]))} onClose={() => setPicker(null)} />}
        </>
      )}
    </ClaviaDialog>
  )
}
