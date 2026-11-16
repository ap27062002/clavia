// Email with Outlook (legal-email.create): hand one or more of the request's documents to an
// Outlook draft, each at any version you pick (legal-email.create.r.any-version-may-be-attached).
// One page: what goes, then "Open in Outlook". The modal asks for nothing else; the person adds
// To, the subject and the body in Outlook and sends from there
// (legal-email.create.r.the-modal-picks-documents).
//
// `create` (Legal Email | Create) puts a draft in Outlook and answers its link. Clavia never sends
// (legal-email.r.never-sends-only-drafts). The server checks every rule again, so nothing built
// here can get past it.
import { useRef, useState } from 'react'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import { ListFrom } from '@/clavia/shared/Menus'
import { Tile, extOf } from '@/clavia/shared/cells'
import { pbWhen } from '@/clavia/data/pbFormat'
import type { IntakeDocument } from '@/clavia/data/intake'
import type { EmailAttachment, EmailCreateResult, EmailRecipient } from '@/data'
import outlook from '@/clavia/icons/brand/outlook.svg'
import { openWaitingTab } from '@/lib/waitingTab'
import { emailRefusalText } from '@/data/ownConnection'

const titleOf = (d: IntakeDocument) => d.title.replace(/\.(docx?|pdf|txt|md)$/i, '')

/** A version's stored number (`n`), what the automations name it by; its place, from 1, when it has none. */
export const numberOf = (doc: IntakeDocument, v: number) => doc.versions[v]?.n ?? v + 1

/**
 * The version a document goes at before anyone picks one: `at` (the one on screen) when it is one
 * of its versions, else its latest, else none (a document with no version has nothing to attach).
 * Approval does not count (legal-email.create.r.any-version-may-be-attached).
 */
export function defaultVersion(d: IntakeDocument, at?: number): number | undefined {
  if (at !== undefined && d.versions[at]) return at
  return d.versions.length ? d.versions.length - 1 : undefined
}

const X = (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)
const TICK = (
  <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3.5 8.3 2.8 2.8 6.2-6.4" />
  </svg>
)
const CHEV = (
  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="m7 10 5 5 5-5" />
  </svg>
)
const Logo = () => <img className="mx-em-ol" src={outlook} alt="" />

export default function EmailWithOutlook({
  requestKey,
  docs,
  docId,
  at,
  create,
  onDone,
  onClose,
}: {
  /** the request's key (RQ-1234): Outlook's tab waits on its page until the draft exists (LB-863) */
  requestKey: string
  docs: IntakeDocument[]
  /** the document being read, and the version on screen: what goes first */
  docId: string
  at: number
  create: (email: { to: EmailRecipient[]; subject: string; message: string; attachments: EmailAttachment[] }) => Promise<EmailCreateResult>
  /** the draft is in Outlook: the toast to show */
  onDone: (toast: string) => void
  onClose: () => void
}) {
  // what goes: document id → version place, in the order they were ticked
  const [sel, setSel] = useState<Map<string, number>>(() => {
    const d = docs.find((x) => x.id === docId)
    const v = d ? defaultVersion(d, at) : undefined
    return new Map(d && v !== undefined ? [[d.id, v]] : [])
  })
  // the version last picked for each document, kept through an untick until the dialog closes (G8)
  const picked = useRef(new Map<string, number>())
  const [menu, setMenu] = useState<{ anchor: HTMLElement; d: IntakeDocument } | null>(null)
  const [asking, setAsking] = useState(false)
  const [error, setError] = useState('')
  // the draft is in Outlook but the browser blocked its tab: a link the person opens themselves
  const [draftLink, setDraftLink] = useState('')

  const attachments: EmailAttachment[] = [...sel].flatMap(([id, v]) => {
    const doc = docs.find((d) => d.id === id)
    return doc ? [{ docId: doc.id, version: numberOf(doc, v) }] : []
  })

  const toggle = (d: IntakeDocument) => {
    if (sel.has(d.id)) {
      setSel((m) => {
        const n = new Map(m)
        n.delete(d.id)
        return n
      })
      return
    }
    const remembered = picked.current.get(d.id)
    const v = remembered !== undefined && d.versions[remembered] ? remembered : defaultVersion(d)
    if (v === undefined) return
    setSel((m) => new Map(m).set(d.id, v))
  }
  const pickVersion = (d: IntakeDocument, v: number) => {
    picked.current.set(d.id, v)
    setSel((m) => new Map(m).set(d.id, v))
  }

  const openInOutlook = async () => {
    if (asking) return
    setError('')
    // opened inside the click, or the browser blocks it; pointed at the draft once it exists
    const win = openWaitingTab('outlook', requestKey)
    setAsking(true)
    let res: EmailCreateResult | undefined
    try {
      res = await create({
        // the person addresses it, titles it and writes it in Outlook
        to: [],
        subject: '',
        message: '',
        attachments,
      })
    } catch {
      res = undefined
    }
    setAsking(false)
    if (res?.ok) {
      // the draft exists from here on: never offer to make it again
      onDone(res.toast || 'Opened in Outlook as a draft')
      const shown = !!res.webLink && win.go(res.webLink)
      if (!shown) win.close()
      // a blocked tab cannot be opened after the call; keep the dialog open on a link instead
      if (!shown && res.webLink) setDraftLink(res.webLink)
      else onClose()
    } else {
      win.close()
      setError(emailRefusalText(res, 'Could not open it in Outlook. Try again.'))
    }
  }

  return (
    <ClaviaDialog
      label="Email with Outlook"
      className="mx-rqf mx-em"
      onClose={onClose}
      busy={asking}
      // a click outside does nothing: only Cancel, × or Esc close it (G3)
      backdrop={false}
    >
      {(close) => (
        <>
          <header className="mx-rqf-head">
            <h2 className="pb-dlg-t mx-em-t">
              <Logo />
              Email with Outlook
            </h2>
            <button className="pbv-icon mx-rqf-x" type="button" aria-label="Close" onClick={close}>
              {X}
            </button>
          </header>
          <div className="mx-rqf-body mx-em-bd">
            <div className="mx-rqf-f">
              <span className="mx-rqf-l">
                Attach<span className="mx-rqf-hint">{`${attachments.length} of ${docs.length}`}</span>
              </span>
              <div className="mx-em-docs">
                {docs.map((d) => {
                  const on = sel.has(d.id)
                  const k = sel.get(d.id) ?? picked.current.get(d.id) ?? defaultVersion(d)
                  const v = k !== undefined ? d.versions[k] : undefined
                  return (
                    <div className={`mx-em-doc${on ? ' is-on' : ''}`} key={d.id}>
                      <button
                        className="mx-em-check"
                        type="button"
                        role="checkbox"
                        aria-checked={on}
                        aria-label={`Attach ${titleOf(d)}`}
                        disabled={asking || !!draftLink}
                        onClick={() => toggle(d)}
                      >
                        {on && TICK}
                      </button>
                      <Tile kind="file" ext={extOf(v?.file || d.title)} />
                      <span className="mx-em-doc-t">
                        <span className="mx-em-doc-n">{titleOf(d)}</span>
                        <span className="mx-em-doc-s">{v?.name ?? ''}</span>
                      </span>
                      {k !== undefined && (
                        <button
                          className="mx-em-ver"
                          type="button"
                          title="Choose the version to send"
                          disabled={!on || asking || !!draftLink}
                          onClick={(e) => setMenu({ anchor: e.currentTarget, d })}
                        >
                          v{numberOf(d, k)}
                          {CHEV}
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
            {error && (
              <div className="mx-em-err" role="alert">
                {error}
              </div>
            )}
            {draftLink && (
              <div className="mx-em-warn" role="status">
                <span>The draft is in Outlook. Your browser blocked the new tab.</span>
                <a className="mx-em-link" href={draftLink} target="_blank" rel="noopener noreferrer">
                  Open the draft
                </a>
              </div>
            )}
          </div>
          <footer className="mx-rqf-foot">
            <button className="pb-btn" type="button" disabled={asking} onClick={close}>
              Cancel
            </button>
            <button className="pb-btn pb-btn--primary mx-em-go" type="button" disabled={asking || !!draftLink || !attachments.length} onClick={() => void openInOutlook()}>
              <Logo />
              {asking ? 'Opening…' : 'Open in Outlook'}
            </button>
          </footer>
          {menu && (
            <ListFrom
              anchor={menu.anchor}
              label="Versions"
              onClose={() => setMenu(null)}
              rows={menu.d.versions
                .map((v, i) => ({
                  key: String(i),
                  on: sel.get(menu.d.id) === i,
                  lead: <span className="rqp-ver-v">v{numberOf(menu.d, i)}</span>,
                  name: v.name,
                  sub: [v.by, v.when ? pbWhen(v.when) : ''].filter(Boolean).join(' · '),
                  run: () => pickVersion(menu.d, i),
                }))
                .reverse()}
            />
          )}
        </>
      )}
    </ClaviaDialog>
  )
}
