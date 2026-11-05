// The Signatures tab (LB-286): one card per envelope sent on the request, newest first, with a
// row per signer saying where they stand — the envelope management the book owes
// (legal-request.r.the-app-carries-the-prototypes-signing-surface), drawn after the prototype's
// signatures card (proto src/modules-work.js `sgRow`) and changed where the PM ruled otherwise:
//   * no Sign, no Mark as signed, no Mark as declined: only DocuSign marks anyone
//     (legal-request.r.only-docusign-marks-anyone-signed);
//   * no "Sign in this order": no order is promised (legal-request.r.no-signing-order-and-all-signers-must-sign);
//   * Void asks for a reason the signers are sent (legal-request.r.void-needs-a-reason-signers-see);
//   * an expired envelope offers Send again (spec §10.4).
// Remind, Void and Send again are for the request's assignee and legal admins alone; anyone else
// reads the card (legal-request.r.the-assignee-and-legal-admins-send-and-manage).
//
// The rules are in ./envelopeCard.ts; Remind and Void are `useEnvelopeAction`.
import { useState } from 'react'
import { toast } from 'sonner'
import type { IntakeDocument } from '@/clavia/data/intake'
import PopMenu, { type MenuEntry } from '@/clavia/chat/PopMenu'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import type { LegalEnvelope, LegalEnvelopeSigner } from '@/data/intakeRecords'
import { useEnvelopeAction } from '@/data/signing'
import { failureMessage } from '@/data/callable'
import { safeFileName, saveFromUrl } from '@/lib/saveFile'
import { bounceLines, canChangeSigner, changeSignerBlock, editedLine, endedLine, envelopeActions, envelopeChip, envelopesNewestFirst, SIGNER_NAME_MAX, signedVersion, signerRow, voidBlock } from './envelopeCard'

const DOTS = (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
    <circle cx="6" cy="12" r="1.5" />
    <circle cx="12" cy="12" r="1.5" />
    <circle cx="18" cy="12" r="1.5" />
  </svg>
)
const WARN = (
  <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
    <path d="M8 1.8 15 14H1z" fill="#C26A12" />
    <path d="M8 6v3.6" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="8" cy="11.6" r=".9" fill="#fff" />
  </svg>
)

type CardDoc = IntakeDocument & { versions: (IntakeDocument['versions'][number] & { certificate?: string })[] }

export interface SignaturesTabProps {
  requestId: string
  envelopes: LegalEnvelope[] | undefined
  docs: CardDoc[]
  counterparty: string
  /** the request's assignee or a legal admin */
  may: boolean
  /** read the request, its documents and Activity again */
  onChanged: () => void
  /** open a document at a version on the right */
  onOpen: (docId: string, v?: number) => void
  /** send an expired envelope's documents to the same signers again */
  onSendAgain: (e: LegalEnvelope) => Promise<void>
}

/**
 * Remind, with its toasts: the Signatures tab's button and the document ⋯ menu's Remind signers
 * (LB-521) both call it. DocuSign re-sends to everyone still to sign.
 */
export function useRemindSigners(requestId: string, onChanged: () => void) {
  const { run, isPending } = useEnvelopeAction()
  const remind = async (e: LegalEnvelope) => {
    const id = toast.loading('Reminding the signers…')
    try {
      await run({ op: 'remind', requestId, envelopeId: e.id!, provider: e.provider })
      toast.success('Reminded everyone still to sign', { id })
      onChanged()
    } catch (failure) {
      toast.error(failureMessage(failure, 'The reminder could not be sent.'), { id })
    }
  }
  return { remind, isPending }
}

export default function SignaturesTab({ requestId, envelopes, docs, counterparty, may, onChanged, onOpen, onSendAgain }: SignaturesTabProps) {
  const { run, isPending } = useEnvelopeAction()
  const [menu, setMenu] = useState<{ anchor: HTMLElement; e: LegalEnvelope } | null>(null)
  const [voiding, setVoiding] = useState<LegalEnvelope | null>(null)
  // Change signer (S-21, S-26): the envelope and the row being changed
  const [changing, setChanging] = useState<{ e: LegalEnvelope; i: number } | null>(null)
  const [rowMenu, setRowMenu] = useState<{ anchor: HTMLElement; e: LegalEnvelope; i: number } | null>(null)
  // the envelope being sent again, so only its own card says so
  const [sendingAgain, setAgain] = useState<string | null>(null)
  const list = envelopesNewestFirst(envelopes)
  const titleOf = (id?: string) => (docs.find((d) => d.id === id)?.title ?? 'A removed document').replace(/\.\w+$/, '')

  const { remind, isPending: reminding } = useRemindSigners(requestId, onChanged)
  const again = async (e: LegalEnvelope) => {
    setAgain(e.id ?? '')
    try {
      await onSendAgain(e)
    } finally {
      setAgain(null)
    }
  }

  if (!list.length) return <p className="rqg-none">Nothing has been sent for signature on this request yet.</p>

  return (
    <>
      {list.map((e) => {
        const chip = envelopeChip(e)
        const can = envelopeActions(e, may)
        const ended = endedLine(e)
        const bounced = bounceLines(e)
        const edited = editedLine(e)
        return (
          <section className="rqg-env" key={e.id}>
            <h3 className="rqc-title rqg-head">
              <span className="rqg-env-t">
                {(e.docs ?? []).map((x, i) => (
                  <span key={`${x.documentId}-${i}`}>
                    {i > 0 && ', '}
                    <button className="rqg-doc" type="button" onClick={() => x.documentId && onOpen(x.documentId, x.v)}>
                      {titleOf(x.documentId)} <span className="rqg-doc-v">v{x.v}</span>
                    </button>
                  </span>
                ))}
                <span className={`rqg-chip is-${chip.tone}`}>{chip.label}</span>
              </span>
              <span className="rqg-head-r">
                {can.remind && (
                  <button className="rqg-act" type="button" disabled={isPending || reminding} onClick={() => void remind(e)}>
                    Remind
                  </button>
                )}
                {can.sendAgain && (
                  <button className="rqg-act" type="button" disabled={sendingAgain != null} onClick={() => void again(e)}>
                    {sendingAgain === (e.id ?? '') ? 'Sending…' : 'Send again'}
                  </button>
                )}
                {can.void && (
                  <button className="rqi-more-btn" type="button" aria-haspopup="menu" aria-label="More" title="More" onClick={(ev) => setMenu({ anchor: ev.currentTarget, e })}>
                    {DOTS}
                  </button>
                )}
              </span>
            </h3>
            <div className="rqc rqg-tbl">
              {(e.signers ?? []).map((s, i) => {
                const row = signerRow(e, s, i, counterparty)
                return (
                  <div className={`rqg-tr is-${row.tone}`} key={row.key}>
                    <span className="rqg-tr-dot" aria-hidden="true" />
                    <span className="rqg-tr-role">{row.role}</span>
                    <span className="rqg-tr-who" title={row.email}>
                      {row.who}
                      {row.email && <span className="rqg-tr-mail"> · {row.email}</span>}
                    </span>
                    <span className="rqg-tr-st">{row.status}</span>
                    {/* the row's ⋯, as the prototype's signer row has it (proto src/modules-work.js:2307) */}
                    {canChangeSigner(e, s, may) ? (
                      <button className="rqi-more-btn rqg-tr-more" type="button" aria-haspopup="menu" aria-label={`More for ${row.who}`} title="More" onClick={(ev) => setRowMenu({ anchor: ev.currentTarget, e, i })}>
                        {DOTS}
                      </button>
                    ) : (
                      <span className="rqg-tr-more" aria-hidden="true" />
                    )}
                  </div>
                )
              })}
            </div>
            {/* A BOUNCE names the address and offers Change signer, so a typo costs one correction
                (legal-request.r.a-bounce-tells-the-assignee-and-offers-change-signer) */}
            {bounced.map(({ i, line }) => (
              <div className="rqg-warn" key={i}>
                <span className="rqg-warn-ic">{WARN}</span>
                <span className="rqg-warn-t">{line}</span>
                {may && (
                  <button className="rqg-act rqg-warn-act" type="button" onClick={() => setChanging({ e, i })}>
                    Change signer
                  </button>
                )}
              </div>
            ))}
            {edited && (
              <div className="rqg-warn">
                <span className="rqg-warn-ic">{WARN}</span>
                <span>{edited}</span>
              </div>
            )}
            {ended && (
              <div className="rqg-warn">
                <span className="rqg-warn-ic">{WARN}</span>
                <span>{ended}</span>
              </div>
            )}
            {/* SIGNED: each document's signed copy, and DocuSign's certificate of completion beside
                it, for anyone who can see the request (legal-request.r.the-certificate-stays-beside-the-signed-copy) */}
            {e.state === 'signed' &&
              (e.docs ?? []).map((x, i) => {
                const d = docs.find((y) => y.id === x.documentId)
                const sv = d ? signedVersion(d) : null
                if (!d || !sv) return null
                const n = d.versions.length
                return (
                  <div className="rqg-signed" key={`${x.documentId}-${i}`}>
                    <span>{titleOf(d.id)}: signed in DocuSign</span>
                    <span className="rqg-head-r">
                      <button className="rqg-act" type="button" onClick={() => onOpen(d.id, n)}>
                        Open signed copy
                      </button>
                      {sv.certificate ? (
                        <button
                          className="rqg-act"
                          type="button"
                          onClick={() =>
                            void saveFromUrl(sv.certificate!, safeFileName(`${titleOf(d.id)} certificate of completion.pdf`, 'Certificate')).then(
                              (name) => name && toast.success(`“${name}” is downloading`),
                            )
                          }
                        >
                          Download certificate
                        </button>
                      ) : (
                        <span className="rqg-faint" title="This envelope completed before certificates were kept">No certificate kept</span>
                      )}
                    </span>
                  </div>
                )
              })}
          </section>
        )
      })}
      {menu && (
        <PopMenu
          anchor={menu.anchor}
          onClose={() => setMenu(null)}
          items={
            [
              { label: 'Void the signature request', icon: 'trash', danger: true, run: () => setVoiding(menu.e) },
            ] satisfies MenuEntry[]
          }
        />
      )}
      {rowMenu && (
        <PopMenu
          anchor={rowMenu.anchor}
          onClose={() => setRowMenu(null)}
          items={[{ label: 'Change signer', icon: 'rename', run: () => setChanging({ e: rowMenu.e, i: rowMenu.i }) }] satisfies MenuEntry[]}
        />
      )}
      {changing && (
        <ChangeSignerDialog
          signer={changing.e.signers?.[changing.i] ?? {}}
          provider={changing.e.provider}
          onClose={() => setChanging(null)}
          onChange={async (to) => {
            await run({ op: 'change_signer', requestId, envelopeId: changing.e.id!, provider: changing.e.provider, signer: changing.i, to })
            toast.success(`${to.name} signs instead, and was sent the email`)
            onChanged()
          }}
        />
      )}
      {voiding && (
        <VoidDialog
          envelope={voiding}
          onClose={() => setVoiding(null)}
          onVoid={async (reason) => {
            await run({ op: 'void', requestId, envelopeId: voiding.id!, provider: voiding.provider, reason })
            toast.success('The signature request is voided, and the signers were told why')
            onChanged()
          }}
        />
      )}
    </>
  )
}

/**
 * Void: a reason is required before it runs, and the signers are sent it (S-22). Used by the
 * card's ⋯ and by a document's Void and edit, which goes on to the new version once it is voided.
 */
export function VoidDialog({
  envelope,
  onClose,
  onVoid,
  action = 'Void',
  lead,
}: {
  envelope: LegalEnvelope
  onClose: () => void
  onVoid: (reason: string) => Promise<void>
  action?: string
  lead?: string
}) {
  const [reason, setReason] = useState('')
  const [tried, setTried] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const names = (envelope.signers ?? []).map((s) => s.who).filter(Boolean)
  const problem = tried ? voidBlock(reason) : null
  return (
    <ClaviaDialog label="Void the signature request" className="mx-rqf rqg-void" onClose={onClose} busy={sending} role="alertdialog">
      {(close) => (
        <>
          <header className="mx-rqf-head">
            <h2 className="pb-dlg-t">Void the signature request?</h2>
          </header>
          <div className="mx-rqf-body">
            <p className="rqg-void-lead">
              {lead ?? 'Nobody can sign what went out, and any signatures already given stop counting. The documents unlock.'}
              {names.length > 0 && ` ${names.join(' and ')} ${names.length > 1 ? 'are' : 'is'} sent your reason.`}
            </p>
            <label className="mx-rqf-f">
              <span className="mx-rqf-l">Reason</span>
              <textarea
                className={`mx-rqf-in mx-rqf-ta${problem ? ' is-bad' : ''}`}
                rows={3}
                autoFocus
                placeholder="Say why, for the signers"
                value={reason}
                onChange={(ev) => setReason(ev.target.value)}
              />
            </label>
            {problem && <p className="sig-warn">{problem}</p>}
            {error && <p className="sig-err">{error}</p>}
          </div>
          <footer className="mx-rqf-foot">
            <button className="pb-btn" type="button" disabled={sending} onClick={close}>
              Keep it out
            </button>
            <button
              className="pb-btn pb-btn--danger"
              type="button"
              disabled={sending}
              onClick={async () => {
                setTried(true)
                if (voidBlock(reason)) return
                setSending(true)
                setError(null)
                try {
                  await onVoid(reason.trim())
                  setSending(false)
                  onClose()
                } catch (failure) {
                  setSending(false)
                  setError(failureMessage(failure, 'It could not be voided.'))
                }
              }}
            >
              {sending ? 'Voiding…' : action}
            </button>
          </footer>
        </>
      )}
    </ClaviaDialog>
  )
}

/**
 * Change signer (S-21, S-26): a new name (100 characters at most, as DocuSign takes), an email and
 * an optional title. DocuSign swaps the person and emails the new address at once; the others are
 * left as they are, signatures already given included.
 */
function ChangeSignerDialog({
  signer,
  provider,
  onClose,
  onChange,
}: {
  signer: LegalEnvelopeSigner
  provider?: string
  onClose: () => void
  onChange: (to: { name: string; email: string; title?: string }) => Promise<void>
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [title, setTitle] = useState('')
  const [tried, setTried] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const problem = changeSignerBlock({ name, email }, signer)
  const service = provider === 'clavia' ? 'Clavia e-sign' : 'DocuSign'
  const was = signer.who || 'this signer'
  return (
    <ClaviaDialog label="Change signer" className="mx-rqf rqg-void" onClose={onClose} busy={saving}>
      {(close) => (
        <>
          <header className="mx-rqf-head">
            <h2 className="pb-dlg-t">Change signer</h2>
          </header>
          <div className="mx-rqf-body">
            <p className="rqg-void-lead">
              {was}
              {signer.email ? ` (${signer.email})` : ''} no longer signs. {service} sends the new signer its email straight away; everyone else is left as they are.
            </p>
            <label className="mx-rqf-f">
              <span className="mx-rqf-l">Name</span>
              <input className={`mx-rqf-in${tried && !name.trim() ? ' is-bad' : ''}`} autoFocus maxLength={SIGNER_NAME_MAX} value={name} onChange={(ev) => setName(ev.target.value)} />
            </label>
            <label className="mx-rqf-f">
              <span className="mx-rqf-l">Email</span>
              <input className="mx-rqf-in" type="email" value={email} onChange={(ev) => setEmail(ev.target.value)} />
            </label>
            <label className="mx-rqf-f">
              <span className="mx-rqf-l">
                Title <span className="mx-rqf-hint">Optional</span>
              </span>
              <input className="mx-rqf-in" value={title} onChange={(ev) => setTitle(ev.target.value)} />
            </label>
            {tried && problem && <p className="sig-warn">{problem}</p>}
            {error && <p className="sig-err">{error}</p>}
          </div>
          <footer className="mx-rqf-foot">
            <button className="pb-btn" type="button" disabled={saving} onClick={close}>
              Cancel
            </button>
            <button
              className="pb-btn pb-btn--primary"
              type="button"
              disabled={saving}
              onClick={async () => {
                setTried(true)
                if (problem) return
                setSaving(true)
                setError(null)
                try {
                  await onChange({ name: name.trim(), email: email.trim(), title: title.trim() || undefined })
                  setSaving(false)
                  onClose()
                } catch (failure) {
                  setSaving(false)
                  setError(failureMessage(failure, 'The signer could not be changed.'))
                }
              }}
            >
              {saving ? 'Changing…' : 'Change signer'}
            </button>
          </footer>
        </>
      )}
    </ClaviaDialog>
  )
}
