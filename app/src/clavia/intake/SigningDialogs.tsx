// The signing dialogs and the Remind call (LB-286), used by a document's ⋯ menu on the request
// page. Since LB-540 there is no Signatures tab: what it drew per envelope is on the document's row
// (envelopeCard.ts `docSigning`) and its actions are in the document's ⋯ menu (`docSigningMenu`).
// Remind, Void, Change signer and Send again are for the request's assignee and legal admins alone
// (legal-request.r.the-assignee-and-legal-admins-send-and-manage); the who-may is in envelopeCard.ts.
import { useState } from 'react'
import { toast } from 'sonner'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import type { LegalEnvelope, LegalEnvelopeSigner } from '@/data/intakeRecords'
import { useEnvelopeAction } from '@/data/signing'
import { failureMessage } from '@/data/callable'
import { changeSignerBlock, SIGNER_NAME_MAX, voidBlock } from './envelopeCard'

/**
 * Remind, with its toasts: the document ⋯ menu's Remind signers (LB-521). DocuSign re-sends to
 * everyone still to sign.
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

/**
 * Void: a reason is required before it runs, and the signers are sent it (S-22). Used by a
 * document's Void signature request, and by its Void and Edit, which goes on to the new version
 * once it is voided.
 */
export function VoidDialog({
  envelope,
  onClose,
  onVoid,
  action = 'Void',
  lead,
  covers = [],
}: {
  envelope: LegalEnvelope
  onClose: () => void
  onVoid: (reason: string) => Promise<void>
  action?: string
  lead?: string
  /** the titles of the documents the envelope carries: named when there are two or more, since a
   *  void started from one document's row unlocks them all (LB-540) */
  covers?: string[]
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
              {covers.length > 1 && ` It covers all ${covers.length} documents sent together: ${covers.join(', ')}.`}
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
 * Change signer (S-21, S-26): which signer, when more than one may be changed, then a new name (100
 * characters at most, as DocuSign takes), an email and an optional title. DocuSign swaps the person
 * and emails the new address at once; the others are left as they are, signatures already given
 * included. `onChange` makes the call; the dialog says only why it failed.
 */
export function ChangeSignerDialog({
  envelope,
  choices,
  onClose,
  onChange,
}: {
  envelope: LegalEnvelope
  /** the signers that may be changed, by their place in `envelope.signers`; the first is picked */
  choices: number[]
  onClose: () => void
  onChange: (signer: number, to: { name: string; email: string; title?: string }) => Promise<void>
}) {
  const [pick, setPick] = useState(choices[0] ?? 0)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [title, setTitle] = useState('')
  const [tried, setTried] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const signer: LegalEnvelopeSigner = envelope.signers?.[pick] ?? {}
  const problem = changeSignerBlock({ name, email }, signer)
  const service = envelope.provider === 'clavia' ? 'Clavia e-sign' : 'DocuSign'
  const was = signer.who || 'this signer'
  return (
    <ClaviaDialog label="Change signer" className="mx-rqf rqg-void" onClose={onClose} busy={saving}>
      {(close) => (
        <>
          <header className="mx-rqf-head">
            <h2 className="pb-dlg-t">Change signer</h2>
          </header>
          <div className="mx-rqf-body">
            {choices.length > 1 && (
              <label className="mx-rqf-f">
                <span className="mx-rqf-l">Signer to change</span>
                <select className="mx-rqf-in" value={pick} onChange={(ev) => setPick(Number(ev.target.value))}>
                  {choices.map((i) => {
                    const s = envelope.signers?.[i] ?? {}
                    return (
                      <option key={i} value={i}>
                        {s.who || 'Not named'}
                        {s.email ? ` (${s.email})` : ''}
                      </option>
                    )
                  })}
                </select>
              </label>
            )}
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
                  await onChange(pick, { name: name.trim(), email: email.trim(), title: title.trim() || undefined })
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
