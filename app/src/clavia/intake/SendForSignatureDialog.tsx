// Send for signature (LB-286): opened from "Select docs for signature" in the request header or
// from Send for Signature in a document's ⋯ menu, on any open request. Drawn after the PM's
// Clavia artifact as the ticket's recording shows it — a Documents box (each document at the
// version that goes, Add document under them), then the Signers: the other side, with + Signer
// and Edit, then our company, locked with "Signing settings" for everyone but the request's
// assignee, who may change it from the members. No note to signers and no line under the
// signers: the PM took both out (LB-500, legal-request.r.everyone-signs-in-docusign-from-its-email).
// Nothing on screen says who signs first: the PM set no signing order
// (legal-request.r.no-signing-order-and-all-signers-must-sign).
//
// The rules it keeps are in ./sendSignature.ts; the send itself is `useSendForSignature`.
//
// LB-559: while the send runs, the working card stands in the dialog's place, as the
// prototype's send draws it; a failure turns its step red, with Try again (the same send) and
// Close (back to the dialog, with every pick and signer as they were).
import { useEffect, useMemo, useRef, useState } from 'react'
import type { IntakeDocument } from '@/clavia/data/intake'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import { RunCard } from '@/clavia/shared/WorkingCard'
import { WAIT, samePicks, signWork, type Work } from '@/clavia/shared/waitCards'
import { toast } from 'sonner'
import { EnvelopeAlreadyOut } from '@/data/signing'
import { FINISH_HOLD_MS, runWork, type WorkRun } from '@/clavia/shared/workingSteps'
import { Face } from '@/clavia/shared/Face'
import { ListFrom } from '@/clavia/shared/Menus'
import { Tile, extOf } from '@/clavia/shared/cells'
import { pbWhen } from '@/clavia/data/pbFormat'
import {
  type DraftSigner,
  type SignatureDoc,
  isSendable,
  memberSigner,
  membersToAdd,
  openCommentsWarning,
  sendBlock,
  pickedVersion,
  numberAt,
  sendableVersion,
  shownNumber,
  sendLabel,
  signerProblem,
} from './sendSignature'

const X = (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)
const CHEV = (
  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="m4.5 6.5 3.5 3.5 3.5-3.5" />
  </svg>
)
const TRASH = (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5" />
  </svg>
)
const PLUS = (
  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
    <path d="M8 3.5v9M3.5 8h9" />
  </svg>
)
const LOCK = (
  <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" />
    <path d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7" />
  </svg>
)

const versionsSaid = (n: number) => (n === 1 ? '1 version' : `${n} versions`)

type Menu = { kind: 'add' | 'doc' | 'ver' | 'us'; at: number; anchor: HTMLElement } | null

export default function SendForSignatureDialog({
  docs,
  start,
  them: theirStart,
  us: ourStart,
  editUs,
  members,
  openComments,
  counterparty,
  company,
  connected,
  short,
  onSend,
  onClose,
}: {
  /** every document on the request */
  docs: IntakeDocument[]
  /** what is picked when it opens (`firstPick`) */
  start: SignatureDoc[]
  /** their signers to start from (`theirSigners`) */
  them: DraftSigner[]
  /** our signers, as Settings › Signing names them (`ourSigners`) */
  us: DraftSigner[]
  /** the request's assignee alone may change our signers here, for this send (S-04) */
  editUs: boolean
  /** the workspace's members, whom our signers are picked from */
  members: { id: string; name: string; email?: string }[]
  /** how many comments are still open on a document */
  openComments: (docId: string) => number
  /** the other side's name, for their level's heading */
  counterparty: string
  /** our company's name, for our level's heading */
  company: string
  /** false while this app has no way to send with that service */
  connected: boolean
  short: (d: IntakeDocument) => string
  onSend: (picked: SignatureDoc[], them: DraftSigner[], us: DraftSigner[]) => Promise<void>
  onClose: () => void
}) {
  const [chosen, setPicked] = useState<SignatureDoc[]>(start)
  const [them, setThem] = useState<DraftSigner[]>(theirStart)
  const [us, setUs] = useState<DraftSigner[]>(ourStart)
  // the signer being edited: their key, with the words typed so far. A blank signer opens editing.
  const blank = theirStart.find((s) => signerProblem(s))
  const [editing, setEditing] = useState<DraftSigner | null>(blank ? { ...blank } : null)
  const [tried, setTried] = useState(false)
  const [menu, setMenu] = useState<Menu>(null)
  // the working card's run while the send goes, or after it failed (LB-559)
  const [run, setRun] = useState<WorkRun | null>(null)
  const sending = run != null && run.failed == null
  // the card's words, fixed as the send begins: the documents read again after it are no
  // longer sendable, and the card must still name what went
  const [work, setWork] = useState<Work | null>(null)
  // what the card says went, so Try again can tell if the documents have moved on since
  const sentPicks = useRef<SignatureDoc[]>([])
  // the provider sent the envelope before the send failed: no Try again, it would send a second
  const [alreadyOut, setAlreadyOut] = useState(false)
  const hold = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(hold.current), [])
  const newKey = useRef(0)

  const byId = useMemo(() => new Map(docs.map((d) => [d.id, d])), [docs])
  // checked again each time the documents are read: one sent, signed or removed meanwhile drops
  // out, and each goes at the version legal picked while the document still has it (LB-595)
  const picked = chosen.flatMap((p) => {
    const d = byId.get(p.docId)
    const v = d && isSendable(d) ? pickedVersion(d, p) : null
    return v != null ? [{ docId: p.docId, v, latest: p.latest }] : []
  })
  const free = docs.filter((d) => isSendable(d) && !picked.some((p) => p.docId === d.id))
  const block = sendBlock({ docs: picked, them, us, editing: editing != null, company, connected })
  const addable = editUs ? membersToAdd(members, us) : []
  const warning = openCommentsWarning(picked.map((p) => ({ name: byId.get(p.docId) ? short(byId.get(p.docId)!) : '', open: openComments(p.docId) })))

  const finishEdit = () => {
    if (!editing) return
    setTried(true)
    if (signerProblem(editing)) return
    setThem((xs) => (xs.some((x) => x.key === editing.key) ? xs.map((x) => (x.key === editing.key ? editing : x)) : [...xs, editing]))
    setEditing(null)
    setTried(false)
  }
  const cancelEdit = () => {
    // a saved signer keeps what it had; the one being edited goes only if it was never filled in
    if (editing) setThem((xs) => xs.filter((x) => x.key !== editing.key || !signerProblem(x)))
    setEditing(null)
    setTried(false)
  }
  const addSigner = () => {
    if (editing) return
    setEditing({ key: `new${++newKey.current}`, name: '', title: '', email: '' })
  }

  const send = async (close: () => void, after?: WorkRun) => {
    if (block || sending) return
    if (!after) {
      sentPicks.current = picked
      setAlreadyOut(false)
      setWork(
        signWork(
          picked.map((p) => ({ name: byId.get(p.docId) ? short(byId.get(p.docId)!) : '', v: p.v })),
          [...them, ...us].map((x) => x.name || x.email),
        ),
      )
    }
    const end = await runWork(() => onSend(picked, them, us), setRun, {
      count: 3,
      beatMs: WAIT.sign.beatMs,
      after,
      why: (e) => {
        if (e instanceof EnvelopeAlreadyOut) setAlreadyOut(true)
        return e instanceof Error && e.message ? e.message : 'It could not be sent for signature.'
      },
    })
    // sent: every step ticked a moment, then the dialog goes
    if (end.done) hold.current = setTimeout(close, FINISH_HOLD_MS)
  }

  // Try again is the send the card names: if the documents moved on since, or it can no longer
  // go, the form comes back to show why, and nothing is sent
  const tryAgain = (close: () => void, failed: WorkRun) => {
    if (block || !samePicks(sentPicks.current, picked)) {
      toast.error('The documents changed since this send. Check them and send again.')
      setRun(null)
      return
    }
    void send(close, failed)
  }

  const docRow = (p: SignatureDoc, i: number) => {
    const d = byId.get(p.docId)
    if (!d) return null
    return (
      <div className="sig-doc" key={p.docId}>
        <Tile kind="file" ext={extOf(d.title)} />
        <button
          className="sig-doc-pick"
          type="button"
          aria-label="Choose another document"
          disabled={!free.length}
          onClick={(e) => setMenu({ kind: 'doc', at: i, anchor: e.currentTarget })}
        >
          <span className="sig-doc-n">{short(d)}</span>
          {free.length > 0 && <span className="sig-chev">{CHEV}</span>}
        </button>
        <button className="sig-ver" type="button" aria-label={`Version ${shownNumber(d, p.v)}`} onClick={(e) => setMenu({ kind: 'ver', at: i, anchor: e.currentTarget })}>
          v{shownNumber(d, p.v)}
          <span className="sig-chev">{CHEV}</span>
        </button>
        {picked.length > 1 && (
          <button className="sig-icon" type="button" aria-label={`Remove ${short(d)}`} title="Remove" onClick={() => setPicked((xs) => xs.filter((x) => x.docId !== p.docId))}>
            {TRASH}
          </button>
        )}
      </div>
    )
  }

  const editRow = (s: DraftSigner) => {
    const problem = tried ? signerProblem(s) : null
    return (
      <div className="sig-card sig-edit" key={s.key}>
        <div className="sig-edit-grid">
          <input
            className={`mx-rqf-in${problem === 'Add a name' ? ' is-bad' : ''}`}
            placeholder="Name"
            aria-label="Name"
            autoFocus
            value={s.name}
            onChange={(e) => setEditing({ ...s, name: e.target.value })}
            onKeyDown={(e) => e.key === 'Enter' && finishEdit()}
          />
          <input
            className="mx-rqf-in"
            placeholder="Title (optional)"
            aria-label="Title"
            value={s.title}
            onChange={(e) => setEditing({ ...s, title: e.target.value })}
            onKeyDown={(e) => e.key === 'Enter' && finishEdit()}
          />
          <input
            className={`mx-rqf-in sig-edit-mail${problem && problem !== 'Add a name' ? ' is-bad' : ''}`}
            placeholder="Email address"
            aria-label="Email address"
            type="email"
            value={s.email}
            onChange={(e) => setEditing({ ...s, email: e.target.value })}
            onKeyDown={(e) => e.key === 'Enter' && finishEdit()}
          />
        </div>
        <div className="sig-edit-foot">
          <span className="sig-err" role={problem ? 'alert' : undefined}>
            {problem ?? ''}
          </span>
          <button className="pb-btn pb-btn--sm" type="button" onClick={cancelEdit}>
            Cancel
          </button>
          <button className="pb-btn pb-btn--sm pb-btn--primary" type="button" onClick={finishEdit}>
            Done
          </button>
        </div>
      </div>
    )
  }

  const personRow = (s: DraftSigner, edit?: () => void, remove?: () => void) => (
    <div className="sig-person" key={s.key}>
      <Face name={s.name || s.email} className="sig-av" />
      <span className="sig-who">
        <b>{s.name || s.email}</b>
        {/* a signer known only by their address is named by it, so it is not said twice */}
        <span>{[s.title, s.email !== (s.name || s.email) ? s.email : ''].filter(Boolean).join(' · ')}</span>
      </span>
      {edit && (
        <button className="pb-btn pb-btn--sm" type="button" onClick={edit} disabled={editing != null}>
          Edit
        </button>
      )}
      {remove && (
        <button className="sig-icon" type="button" aria-label={`Remove ${s.name || s.email}`} title="Remove" onClick={remove}>
          {TRASH}
        </button>
      )}
    </div>
  )

  // a signer being added is drawn after the others until Done saves it
  const theirRows = editing && !them.some((x) => x.key === editing.key) ? [...them, editing] : them

  return (
    <ClaviaDialog label="Send for signature" className="mx-rqf sig-dlg" onClose={onClose} busy={sending}>
      {(close) =>
        run && work ? (
          <>
            <header className="mx-rqf-head">
              <h2 className="pb-dlg-t sig-t">Send for signature</h2>
              {!sending && (
                <button className="pbv-icon mx-rqf-x" type="button" aria-label="Close" onClick={close}>
                  {X}
                </button>
              )}
            </header>
            <div className="mx-rqf-body sig-body">
              <RunCard
                work={work}
                run={run}
                beatMs={WAIT.sign.beatMs}
                slow={WAIT.sign.slow}
                onRetry={alreadyOut ? undefined : () => tryAgain(close, run)}
                onClose={alreadyOut ? close : () => setRun(null)}
              />
            </div>
          </>
        ) : (
        <>
          <header className="mx-rqf-head">
            <h2 className="pb-dlg-t sig-t">Send for signature</h2>
            <button className="pbv-icon mx-rqf-x" type="button" aria-label="Close" onClick={close}>
              {X}
            </button>
          </header>
          <div className="mx-rqf-body sig-body">
            <section className="sig-sec">
              <span className="sig-h">Documents</span>
              <div className="sig-box">
                {picked.map(docRow)}
                {free.length > 0 ? (
                  <button className="sig-add" type="button" onClick={(e) => setMenu({ kind: 'add', at: -1, anchor: e.currentTarget })}>
                    {PLUS}
                    Add document
                  </button>
                ) : (
                  !picked.length && <p className="sig-none">Every document on this request is out for signature or signed already.</p>
                )}
              </div>
              {warning && <p className="sig-warn">{warning}</p>}
            </section>

            <section className="sig-sec">
              <span className="sig-h">Signers</span>
              <div className="sig-level">
                <div className="sig-level-h">
                  <b>{counterparty}</b>
                  <button className="sig-link" type="button" onClick={addSigner} disabled={editing != null}>
                    + Signer
                  </button>
                </div>
                <div className="sig-card">
                  {theirRows.map((s) =>
                    editing?.key === s.key
                      ? editRow(editing)
                      : personRow(s, () => {
                          setEditing({ ...s })
                          setTried(false)
                        }),
                  )}
                </div>
              </div>
              <div className="sig-level">
                <div className="sig-level-h">
                  <b>{company}</b>
                  {editUs ? (
                    <button
                      className="sig-link"
                      type="button"
                      disabled={!addable.length}
                      title={addable.length ? undefined : 'Every member with an email address is signing already'}
                      onClick={(e) => setMenu({ kind: 'us', at: -1, anchor: e.currentTarget })}
                    >
                      + Signer
                    </button>
                  ) : (
                    <span className="sig-lock" title="Who signs for us comes from Settings › Signing. Only the request's assignee can change it here.">
                      {LOCK}
                      Signing settings
                    </span>
                  )}
                </div>
                <div className="sig-card sig-card--ours">
                  {us.length ? (
                    us.map((s) =>
                      personRow(
                        s,
                        undefined,
                        editUs ? () => setUs((xs) => xs.filter((x) => x.key !== s.key)) : undefined,
                      ),
                    )
                  ) : (
                    <p className="sig-none">Nobody is set to sign for {company} yet.</p>
                  )}
                </div>
              </div>
            </section>
          </div>
          <footer className="mx-rqf-foot sig-foot">
            <span className="sig-why">{block && !(block === 'Finish editing the signer first') ? block : ''}</span>
            <button className="pb-btn" type="button" onClick={close} disabled={sending}>
              Cancel
            </button>
            <button
              className="pb-btn pb-btn--primary"
              type="button"
              disabled={!!block || sending}
              title={block ?? undefined}
              onClick={() => void send(close)}
            >
              {sendLabel(picked.length)}
            </button>
          </footer>

          {menu?.kind === 'add' || menu?.kind === 'doc' ? (
            <ListFrom
              anchor={menu.anchor}
              label="Documents"
              ruled={false}
              onClose={() => setMenu(null)}
              rows={free.map((d) => ({
                key: d.id,
                on: false,
                lead: <Tile kind="file" ext={extOf(d.title)} />,
                name: short(d),
                sub: versionsSaid(d.versions.length),
                run: () =>
                  setPicked((xs) =>
                    menu.kind === 'add'
                      ? [...xs, { docId: d.id, v: sendableVersion(d)!, latest: true }]
                      : xs.map((x) => (x.docId === picked[menu.at]?.docId ? { docId: d.id, v: sendableVersion(d)!, latest: true } : x)),
                  ),
              }))}
            />
          ) : null}
          {menu?.kind === 'us' && (
            <ListFrom
              anchor={menu.anchor}
              label="Members"
              ruled={false}
              onClose={() => setMenu(null)}
              rows={addable.map((m) => ({
                key: m.id,
                on: false,
                lead: <Face name={m.name} className="sig-av" />,
                name: m.name,
                sub: m.email,
                run: () => {
                  const s = memberSigner(m)
                  if (s) setUs((xs) => [...xs, s])
                },
              }))}
            />
          )}
          {menu?.kind === 'ver' &&
            (() => {
              const p = picked[menu.at]
              const d = p && byId.get(p.docId)
              if (!p || !d) return null
              return (
                <ListFrom
                  anchor={menu.anchor}
                  label="Which version"
                  ruled={false}
                  onClose={() => setMenu(null)}
                  // every version may go, comparisons too, newest first (legal-request.r.a-send-offers-every-version)
                  rows={d.versions
                    .map((v, i) => {
                      const n = numberAt(d, i)
                      return {
                        key: String(n),
                        on: p.v === n,
                        lead: <span className="rqp-ver-v">v{shownNumber(d, n)}</span>,
                        name: v.name,
                        sub: [v.by, v.when ? pbWhen(v.when) : ''].filter(Boolean).join(' · '),
                        run: () => setPicked((xs) => xs.map((x) => (x.docId === p.docId ? { docId: x.docId, v: n } : x))),
                      }
                    })
                    .reverse()}
                />
              )
            })()}
        </>
        )
      }
    </ClaviaDialog>
  )
}
