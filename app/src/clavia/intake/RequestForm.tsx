// Fill in a form (the reference's requestForm): the four things legal asks
// before anything else — a title, the paper it starts from (our templates,
// their documents, or both), and who it is with.
//
// Submit sends the request to Legal Intake | Create Request (gated), which routes it on the
// server by Settings › Routing rules (Legal Intake | Route Request, LB-113) — the screen no
// longer routes anything. Each template and each uploaded file goes with the submit, and the
// submit run adds them itself (LB-561), answering per paper, so a document that fails is
// reported by name with the automation's own reason.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import {
  ENTITY,
  PAPER_LABEL,
  failureMessage,
  toLegalFile,
  toLegalType,
  useAddLegalDocument,
  useCreateRequest,
  useIntakeUpload,
  useRefresh,
  type SubmitPaper,
  type UploadedFile,
} from '@/data'
import { DOCX_ACCEPT, splitDocx } from '@/data/docxOnly'
import { goneLine } from '@/clavia/templates/api/use'
import { useTemplateCalls } from '@/data/templateCall'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import { Tile, extOf } from '@/clavia/shared/cells'
import { AddMenu } from '@/clavia/shared/Menus'
import { useOneAtATime } from '@/clavia/shared/oneAtATime'
import { namedAsPicked, uploadWhy } from '@/clavia/shared/waitCards'
import { paperOf, papersNotAdded } from './requestPaper'
import { pickerTop } from './requestFormPicker'
import { choicesOnTheForm, offerLine, useOfferedTemplates, type OfferedTemplate } from './requestFormTemplates'
import { submittedTo } from './submittedTo'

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
const TEMPLATE = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="3" width="14" height="18" rx="2.5" />
    <path d="M8.5 8h7M8.5 12h3.5M14 12h1.5M8.5 16h2M12.5 16h3" />
  </svg>
)
const TICK = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3.5 8.3 2.8 2.8 6.2-6.4" />
  </svg>
)

/**
 * The template picker: find one by name, tick as many as the work needs, Done. It lists the Published templates
 * the form read, and opens only once that read has answered.
 */
function TemplatePicker({
  anchor,
  templates,
  chosen,
  onToggle,
  onClose,
}: {
  anchor: HTMLElement
  templates: OfferedTemplate[]
  chosen: string[]
  onToggle: (id: string) => void
  onClose: () => void
}) {
  const [q, setQ] = useState('')
  const el = useRef<HTMLDivElement>(null)
  // Measured once, as it opens. Ticking the first template swaps the control it hangs from for
  // + Add, and each tick lengthens the list above it: read on every render, the picker would
  // walk down off the screen, where nothing can scroll to its Done (LB-566).
  const [at] = useState(() => {
    const box = (anchor.closest('.mx-rqf-f') ?? anchor).getBoundingClientRect()
    const r = anchor.getBoundingClientRect()
    return { left: box.left, width: box.width, top: r.top, bottom: r.bottom }
  })
  const [top, setTop] = useState(at.bottom + 6)
  useLayoutEffect(() => {
    if (el.current) setTop(pickerTop(at, el.current.offsetHeight, innerHeight))
  }, [at])
  useEffect(() => {
    const out = (e: MouseEvent) => !el.current?.contains(e.target as Node) && !anchor.contains(e.target as Node) && onClose()
    addEventListener('mousedown', out, true)
    return () => removeEventListener('mousedown', out, true)
  }, [anchor, onClose])
  const shown = templates.filter((t) => !q.trim() || `${t.name} ${t.typeName}`.toLowerCase().includes(q.trim().toLowerCase()))
  return createPortal(
    <div className="cv-app mx-tpk mx-tpk--multi" ref={el} style={{ position: 'fixed', width: at.width, left: at.left, top, zIndex: 300 }}>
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
              </span>
            </button>
          )
        })}
        {!templates.length ? (
          // the book gives the picker no words of its own for an empty library: the Templates list's are used
          <div className="mx-tpk-none">No templates yet.</div>
        ) : (
          !shown.length && <div className="mx-tpk-none">No template called “{q.trim()}”</div>
        )}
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
  // the Templates caller, bound here: the form is opened from Intake, where no Templates screen binds it
  useTemplateCalls()
  // every Published template, read from the server as the form opens (LB-1580)
  const offer = useOfferedTemplates()
  const templates = offer.templates
  const { createRequest, isPending: creating } = useCreateRequest()
  const { addDocument, isPending: adding } = useAddLegalDocument()
  const upload = useIntakeUpload('intake-request-form-their-paper')
  const refresh = useRefresh()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [tpls, setTpls] = useState<string[]>([])
  // each chosen template's name as it was picked, so one deleted since can still be named (feat.use-template.scope.intake)
  const [tplNames, setTplNames] = useState<Record<string, string>>({})
  // their paper, as finished uploads — an upload that failed is never listed here
  const [files, setFiles] = useState<UploadedFile[]>([])
  // one submission at a time (dec.2026-10-29.one-call-at-a-time-per-control): the gate is set
  // before the call, so a double click inside one frame cannot submit twice
  const gate = useOneAtATime()
  // a submit that landed stays Submitting… until the form has gone: the gate opens again as the
  // run ends, a moment before the dialog unmounts, and a second press there would send it twice
  const [sent, setSent] = useState(false)
  const isPending = creating || adding || gate.busy || sent
  const [cp, setCp] = useState('')
  const [address, setAddress] = useState('')
  const [picker, setPicker] = useState<HTMLElement | null>(null)
  // A press held while the templates are read opens the picker once they answer. If the read fails, the press
  // is dropped and the person told: the tile it hung from is swapped for the failed tile, so there is nothing
  // left to open it under (legal-request.r.the-request-form-before-its-templates-are-read).
  const held = useRef(false)
  held.current = !!picker
  useEffect(() => {
    if (offer.state !== 'failed' || !held.current) return
    setPicker(null)
    toast.error(offerLine('failed', 0))
  }, [offer.state])
  const [addMenu, setAddMenu] = useState<HTMLElement | null>(null)
  const fileIn = useRef<HTMLInputElement>(null)
  // The uploader is shared by the whole app and outlives this form. A file left in it makes the
  // same file, picked again on the next form, resolve as nothing new: never listed, no message
  // (LB-574). Each is removed one by one, as the request page does: `clearFiles` also cancels
  // every other surface's uploads.
  const uploads = useRef(upload)
  uploads.current = upload
  useEffect(
    () => () => {
      uploads.current.files.forEach((f) => uploads.current.removeFile(f.id))
    },
    [],
  )
  // the live templates behind the chosen ids. One resolved list, so the rows the screen
  // lists and the paper Submit sends are counted from the same thing.
  // `gone`: chosen, then archived or deleted; the form says each is no longer available and raises nothing
  // until it is taken off (legal-request.r.a-picked-template-that-is-gone)
  const { live: picked, gone } = useMemo(() => choicesOnTheForm(tpls, templates, tplNames), [tpls, templates, tplNames])
  // GATES ON `picked`, NOT `tpls`. `picked` is the chosen ids that still resolve to a live
  // template; `tpls` is the raw ids. If one leaves the store between choosing and submitting,
  // the two disagree — Submit would enable while `paperOf` and the add-documents loop, which
  // both read `picked`, saw nothing, and the request would be made with no document and no
  // paper. Reading the same list everywhere makes that disagreement impossible rather than
  // unlikely.
  const can =
    !!title.trim() && (picked.length > 0 || gone.length > 0 || files.length > 0) && !upload.isUploading

  /**
   * Submit the request: create it (the server numbers and routes it), then add its documents.
   *
   * Create Request decides the number; Route Request, run by the gated wrapper, decides who
   * has it, how it is handled and the due date, by Settings › Routing rules — except for a
   * request somebody on the legal team raises, which is theirs and is not routed (LB-867). The
   * counterparty goes by the name typed — the legal request keeps it as text, not as a lookup.
   */
  const submit = (close: () => void) => gate.run(() => submitOnce(close))

  const submitOnce = async (close: () => void) => {
    if (!can || creating || adding) return
    if (gone.length) {
      toast.error(goneLine(gone))
      return
    }
    // the choices again against what the server offers now: one archived or deleted since the form read its
    // templates is marked no longer available and nothing is raised (legal-request.r.a-picked-template-that-is-gone).
    // A read that fails here checks against the last answer, and the submit run still answers per paper.
    if (tpls.length) {
      const now = choicesOnTheForm(tpls, (await offer.readAgain()) ?? templates, tplNames)
      if (now.gone.length) {
        toast.error(goneLine(now.gone))
        return
      }
    }
    // our type CODE; the legal object gets its label
    const type = !picked.length
      ? 'contract_review'
      : picked.every((t) => /nda|non-?disclosure/i.test(`${t.id} ${t.name}`)) && !files.length
        ? 'nda'
        : 'drafting'
    // the two routes decide it, not the presence of an upload (LB-189). Counted from the
    // resolved templates, so an id whose template has gone cannot claim our paper for a
    // document that will never be added. Undefined when neither route was taken: the key is
    // dropped and Create Request reads the type, which is all that is left to read.
    const paper = paperOf({ templates: picked.length, theirFiles: files.length })
    // LB-561 (legal-document.add.k.asker-still-submitting): the papers go WITH the submit, and the
    // submit run adds them in the run that makes the request, so the asker never calls Legal
    // Document | Add, which refuses everyone but legal (legal-document.add.r.who-may-add)
    const papers: SubmitPaper[] = [
      ...picked.map((t): SubmitPaper => ({ templateKey: t.id, whose: 'clavia', name: t.name })),
      ...files.map((f): SubmitPaper => ({ file: toLegalFile(f), whose: 'theirs', name: f.name })),
    ]
    let created
    try {
      created = await createRequest({
        title: title.trim(),
        type: toLegalType(type),
        source: 'form',
        paper,
        // no team is sent: the submitter is the signed-in platform user, and nothing of the
        // app's own says which team they are on (dec.2026-10-31.intake-people-are-platform-users)
        counterpartyName: cp.trim() || undefined,
        address: address.trim() || undefined,
        papers,
      })
    } catch (failure) {
      toast.error(failureMessage(failure, 'This request could not be submitted.'))
      return
    }
    const number = created.number!
    // A paper the submit could not add is named with its reason; the request itself is already
    // submitted either way.
    let failed = papersNotAdded(papers, created.papers)
    if (failed === null) {
      // a submit run from before LB-561 takes no papers: each is added on its own, as before
      failed = []
      for (const p of papers) {
        try {
          await addDocument('templateKey' in p ? { requestId: created.id, templateKey: p.templateKey, whose: p.whose } : { requestId: created.id, file: p.file, whose: p.whose })
        } catch (failure) {
          failed.push(`${p.name}: ${failureMessage(failure, 'could not be added')}`)
        }
      }
    }
    refresh(ENTITY.legalRequest, ENTITY.legalDocument, ENTITY.legalActivity)
    setSent(true)
    close()
    navigate(`/intake/${number}`)
    // a request legal raised comes back with its raiser on the row, not from routing (LB-867)
    const owner = submittedTo(created)
    toast.success(`${number} is submitted`, {
      description: owner ? `${owner} has it.` : 'It waits in Unassigned.',
    })
    if (failed.length) {
      toast.error(
        `${failed.length === 1 ? 'A document' : `${failed.length} documents`} could not be added to ${number}`,
        { description: failed.join(' · '), duration: 12000 },
      )
    }
  }

  // Each chosen item says whose paper it is, in the labels the object declares for the two
  // values, so the list shows which route it came down and not only what it is called.
  const items = [
    ...picked.map((t) => ({ key: t.id, tile: <Tile kind="tpl" />, n: t.name, s: PAPER_LABEL.ours, x: () => setTpls((x) => x.filter((y) => y !== t.id)) })),
    ...gone.map((g) => ({ key: g.id, tile: <Tile kind="tpl" />, n: g.name, s: 'No longer available', x: () => setTpls((x) => x.filter((y) => y !== g.id)) })),
    ...files.map((f) => ({ key: f.id, tile: <Tile kind="file" ext={extOf(f.name)} />, n: f.name, s: `${PAPER_LABEL.theirs} · Uploaded, ready to send`, x: () => (upload.removeFile(f.id), setFiles((x) => x.filter((y) => y.id !== f.id))) })),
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
                {items.length > 0 ? (
                  <>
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
                    <button className="mx-rqf-more" type="button" aria-haspopup="menu" onClick={(e) => { const el = e.currentTarget; setPicker(null); setAddMenu((a) => (a ? null : el)) }}>
                      <span className="mx-rqf-more-ic">{PLUS}</span>
                      Add
                    </button>
                  </>
                ) : (
                  <div className="mx-rqf-tiles">
                    {offer.state === 'failed' ? (
                      // the read failed: the tile says so with Try again, and Their paper still works
                      <div className="mx-rqf-tile is-failed" role="group" aria-label="Our templates">
                        <span className="mx-rqf-tile-ic is-tpl">
                          <Tile kind="tpl" />
                        </span>
                        <span className="mx-rqf-tile-t">
                          <b>Our templates</b>
                          <span>{offerLine(offer.state, 0)}</span>
                        </span>
                        <button className="mx-rqf-retry" type="button" onClick={offer.retry}>
                          Try again
                        </button>
                      </div>
                    ) : (
                      // while the read is out a press is held, and the picker opens once it has answered
                      <button className="mx-rqf-tile" type="button" aria-haspopup="listbox" aria-busy={offer.state === 'loading'} onClick={(e) => setPicker(e.currentTarget)}>
                        <span className="mx-rqf-tile-ic is-tpl">
                          <Tile kind="tpl" />
                        </span>
                        <span className="mx-rqf-tile-t">
                          <b>Our templates</b>
                          <span>{offerLine(offer.state, templates.length)}</span>
                        </span>
                        <span className="mx-rqf-tile-go">{PLUS}</span>
                      </button>
                    )}
                    <button className="mx-rqf-tile" type="button" onClick={() => fileIn.current?.click()}>
                      <span className="mx-rqf-tile-ic is-up">{UP}</span>
                      <span className="mx-rqf-tile-t">
                        <b>Their paper</b>
                        <span>Upload a Word .docx</span>
                      </span>
                      <span className="mx-rqf-tile-go">{PLUS}</span>
                    </button>
                  </div>
                )}
                <input
                  ref={fileIn}
                  type="file"
                  hidden
                  multiple
                  accept={DOCX_ACCEPT}
                  onChange={(e) => {
                    const all = [...(e.target.files ?? [])]
                    e.target.value = ''
                    // LB-192: only Word .docx files are added; the rest are named and never uploaded
                    const { ok: picked, message: refusedDocx } = splitDocx(all)
                    if (refusedDocx) toast.error(refusedDocx)
                    if (!picked.length) return
                    // uploads start now; only the ones that finished are listed
                    void upload
                      .addFiles(picked)
                      .then((results) => {
                        // each row named as the person named its file: the uploader's name has "_" for
                        // each space, and the list and Legal Document | Add both read it (LB-1305)
                        const named = namedAsPicked(results, picked)
                        const ok = named.filter((f) => f.status === 'success' && f.url)
                        // one that failed leaves the uploader too, or trying the same file again resolves as nothing new
                        named
                          .filter((f) => f.status !== 'success' || !f.url)
                          .forEach((f) => {
                            toast.error(`${f.name} could not be uploaded`, { description: uploadWhy(f.error) })
                            upload.removeFile(f.id)
                          })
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
          {addMenu && (
            <AddMenu
              anchor={addMenu}
              items={[
                {
                  key: 'template',
                  label: 'A template',
                  icon: TEMPLATE,
                  // after a failed read the templates are read again first; the picker opens once they answer
                  run: () => {
                    if (offer.state === 'failed') offer.retry()
                    setPicker(addMenu)
                  },
                },
                { key: 'theirs', label: 'Their paper', icon: UP, run: () => fileIn.current?.click() },
              ]}
              onClose={() => setAddMenu(null)}
            />
          )}
          {picker && offer.state === 'ready' && <TemplatePicker anchor={picker} templates={templates} chosen={tpls} onToggle={(id) => {
                const name = templates.find((t) => t.id === id)?.name
                if (name) setTplNames((n) => ({ ...n, [id]: name }))
                setTpls((x) => (x.includes(id) ? x.filter((y) => y !== id) : [...x, id]))
              }} onClose={() => setPicker(null)} />}
        </>
      )}
    </ClaviaDialog>
  )
}
