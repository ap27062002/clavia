// What the Send for signature dialog decides before anything is handed to DocuSign (LB-286,
// LB-616): which documents may go, at which version, and what stops the button. Kept apart from
// the dialog so each rule has a test.
//
// Since the DocuSign handoff (legal-request.r.the-send-dialog-picks-documents-alone) the dialog
// names nobody: who signs, in what order and where the fields go are set on DocuSign's prepare page.
//   * a document already out for signature or signed is not offered;
//   * open comments warn and never block (legal-request.r.open-comments-warn-and-do-not-block);
//   * the service is Settings › Signing's, DocuSign by default (pm:answers.md:85).
import type { IntakeDocument } from '@/clavia/data/intake'
import type { LegalEnvelope, LegalSigningSettings } from '@/data/intakeRecords'
import { versionLocked } from './versionDoc'

export interface SignatureDoc {
  docId: string
  /** the version sent, as the automations take it (`numberAt`) */
  v: number
  /** nobody picked a version and it started at the latest: it follows a version added meanwhile */
  latest?: boolean
}

type SendDoc = Pick<IntakeDocument, 'versions' | 'locked' | 'signing'>

/**
 * A version's number as the automations take it: its place in the stored `versions` list, from 1
 * (they read `vs[v - 1]`). The live row carries that place as `position`; the list here is sorted
 * by the stored number `n`, which can differ from it, so `position` comes first, as Compare and
 * Open in Word send it; then `n`, then the place here.
 */
export const numberAt = (d: Pick<IntakeDocument, 'versions'>, i: number) => {
  const v = d.versions[i] as IntakeDocument['versions'][number] & { position?: number }
  return v.position ?? v.n ?? i + 1
}

/** The number a version is shown by ("v3"): its stored number, else its place here. */
export function shownNumber(d: Pick<IntakeDocument, 'versions'>, v: number): number {
  const i = d.versions.findIndex((_, j) => numberAt(d, j) === v)
  return i < 0 ? v : (d.versions[i].n ?? i + 1)
}

/**
 * A version that may go: not itself out for signature or signed. Only the version sent is locked
 * (PM ruling 5 of 2026-11-09, legal-document.r.the-signing-lock-covers-the-version-sent), so
 * sending v3 leaves v1 and v2 free to go on their own; a lock that names no version still holds
 * every one (`versionLocked`).
 */
const freeAt = (d: SendDoc, i: number) => !versionLocked(d, i)

/**
 * Every version legal may pick on the dialog's version pill, newest first: the older ones and the
 * comparisons as well as the latest (legal-request.r.a-send-offers-every-version), each on its
 * own, the ones locked for signing left out.
 */
export const sendableVersions = (d: SendDoc): number[] =>
  d.versions.flatMap((_, i) => (freeAt(d, i) ? [numberAt(d, i)] : [])).reverse()

/**
 * The version a document starts at in the dialog, as Email does: the one on screen (`at`, its
 * place in `versions`) when given and free, else the latest that is free. Null when none may go.
 */
export function sendableVersion(d: SendDoc, at?: number): number | null {
  if (at != null && d.versions[at] && freeAt(d, at)) return numberAt(d, at)
  for (let i = d.versions.length - 1; i >= 0; i--) if (freeAt(d, i)) return numberAt(d, i)
  return null
}

/**
 * The version this pick sends: the latest free one when nobody picked one and it started there,
 * so a version added meanwhile is the one sent; else the one picked while the document still has
 * it free, else the latest free one.
 */
export function pickedVersion(d: SendDoc, p: Pick<SignatureDoc, 'v' | 'latest'>): number | null {
  if (!p.latest && sendableVersions(d).includes(p.v)) return p.v
  return sendableVersion(d)
}

/**
 * A document with a version that may go. Every version locked (out for signature or signed, or a
 * document-level lock naming none): not offered again (spec §10.2, "Locked documents aren't offered").
 */
export const isSendable = (d: SendDoc) => sendableVersion(d) != null

/**
 * The document opened with: the one on screen when it may go, at the version on screen (`at`)
 * when that version is free, else the first that may, at its latest free one.
 */
export function firstPick(docs: IntakeDocument[], onScreen?: string | null, at?: number): SignatureDoc[] {
  const here = docs.find((x) => x.id === onScreen && isSendable(x))
  const d = here ?? docs.find(isSendable)
  if (!d) return []
  const shown = here && at != null && d.versions[at] && at < d.versions.length - 1 && freeAt(d, at) ? at : undefined
  return [{ docId: d.id, v: sendableVersion(d, shown)!, latest: shown == null }]
}

/**
 * A send starts on any open request (legal-request.r.a-send-starts-two-places-on-any-open-request):
 * not on a requester's draft, and never once the request is Done or Cancelled, which are final.
 */
export const canSendOn = (status: string | undefined) => !!status && !['draft', 'done', 'cancelled'].includes(status)

/** The header's Select docs for signature: only while the request is Out for signature (LB-487). Each document's ⋯ menu still sends on any open request (canSendOn). */
export const headerSendOn = (status: string | undefined) => status === 'signature'

/**
 * The warning over picked documents that still have open comments, or null. It never blocks the
 * send (legal-request.r.open-comments-warn-and-do-not-block).
 */
export function openCommentsWarning(picked: { name: string; open: number }[]): string | null {
  const open = picked.filter((p) => p.open > 0)
  if (!open.length) return null
  const total = open.reduce((n, p) => n + p.open, 0)
  const where = open.length === 1 ? ` on ${open[0].name}` : ''
  return `${total} open ${total === 1 ? 'comment' : 'comments'}${where}. You can still send.`
}

/** The service: Settings › Signing's, DocuSign when it names none (pm:answers.md:85). */
export const providerOf = (settings: LegalSigningSettings | undefined) => settings?.provider?.trim() || 'docusign'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** What is wrong with one signer, in the spec's words, or null. */
export function signerProblem(s: { name: string; email: string }): string | null {
  if (!s.name.trim()) return 'Add a name'
  if (!s.email.trim()) return 'Add an email address'
  if (!EMAIL.test(s.email.trim())) return 'That email address does not look right'
  return null
}

/**
 * LB-616: why the dialog's button is off, or null when the draft may be made. The dialog picks
 * the documents only; who signs and where is set in DocuSign, on the draft it opens.
 */
export function draftBlock(args: { docs: SignatureDoc[]; connected: boolean }): string | null {
  if (!args.docs.length) return 'Add a document to send'
  if (!args.connected) return 'Sending for signature is not connected in this app yet.'
  return null
}

/** LB-616: the dialog's button. The envelope is made as a DocuSign draft and opened there. */
export const draftLabel = (n: number) => (n > 1 ? `Open ${n} in DocuSign` : 'Open in DocuSign')

/** LB-616: the toast once the draft is open in its own tab. */
export const draftSaid = 'The draft is open in DocuSign. Add the signers, place the fields and send it there.'

/** LB-616: the toast when the browser refused the tab: the draft is made, and its link is on the toast. */
export const draftReadySaid = 'The DocuSign draft is ready. Open it to add the signers, place the fields and send it.'

/**
 * LB-620: DocuSign's send-page link works once and for 10 minutes, so the toast that carries it
 * goes after 9, and after its one click. Send for signature again reopens the same draft.
 */
export const DOCUSIGN_LINK_LIFE_MS = 9 * 60_000

/**
 * LB-620: what the request page says when DocuSign's send page sends its tab back here, by the
 * `event` DocuSign adds to the address (Send, Save, Cancel, SessionEnd, Error), compared without
 * case. `read` says whether the page reads DocuSign for it: only a send has anything new to read.
 */
export function docusignReturn(event: string): { said: string; read: boolean; reopen: boolean } | null {
  switch (event.trim().toLowerCase()) {
    case '':
      return null
    case 'send':
      return { said: 'Sent from DocuSign. It shows as out for signature in a moment. You can close this tab.', read: true, reopen: false }
    case 'save':
      return { said: 'Saved in DocuSign as a draft. Send it there, or open it again.', read: false, reopen: true }
    case 'cancel':
      return { said: 'Closed in DocuSign without sending. It is still a draft there.', read: false, reopen: true }
    default:
      return { said: 'DocuSign closed before the draft was sent. Open it again to send it.', read: false, reopen: true }
  }
}

/** What stops a document whose envelope expired: it stays locked, and Send again restarts it. */
const EXPIRED = 'The signing link expired, so it stays locked. Use Send again in the document’s ⋯ menu.'

/** The version of a document the newest envelope carrying it sent, or null when none did. */
export function sentVersion(envelopes: LegalEnvelope[] | undefined, docId: string): number | null {
  const last = [...(envelopes ?? [])]
    .filter((e) => e.docs?.some((x) => x.documentId === docId))
    .sort((a, b) => (a.sent ?? 0) - (b.sent ?? 0))
    .at(-1)
  return last?.docs?.find((x) => x.documentId === docId)?.v ?? null
}

/**
 * Why a document takes no new version, or null when it may: one out for signature waits for its
 * envelope to be voided (legal-request.r.an-envelope-out-blocks-delete-and-new-versions), and a
 * signed one stays as it was signed (legal-request.r.a-signed-document-stays-locked-for-good).
 */
export function newVersionBlock(d: Pick<IntakeDocument, 'id' | 'signing'>, envelopes: LegalEnvelope[] | undefined): string | null {
  if (d.signing === 'out') {
    const v = sentVersion(envelopes, d.id)
    return `Signers sign exactly ${v ? `v${v}` : 'the version sent'}. To change it, void the signature request first.`
  }
  if (d.signing === 'signed') return 'A signed document stays as it was signed. Add a new document for any change.'
  // an expired envelope keeps its documents locked and offers Send again (spec §10.4)
  if (d.signing === 'expired') return EXPIRED
  return null
}

/** Why a document may not be deleted, or null: not while an envelope carrying it is out (S-29),
 *  nor while an expired one keeps it locked for Send again. */
export const deleteBlock = (d: Pick<IntakeDocument, 'signing'>): string | null =>
  d.signing === 'out' ? 'It is out for signature. Void the signature request first.' : d.signing === 'expired' ? EXPIRED : null

/**
 * Why Send for Signature in a document's menu is off, or null when the document may go: while one
 * version is out or signed another may still go on its own (PM ruling 5), so it is off only once
 * no version is free.
 */
export function sendMenuBlock(d: SendDoc): string | null {
  if (isSendable(d)) return null
  if (d.signing === 'out') return 'It is out for signature already.'
  if (d.signing === 'signed') return 'It is signed already.'
  if (d.signing === 'expired') return EXPIRED
  return 'It has no version that can be sent.'
}

/**
 * LB-839: how long the request page waits, after a `legal_request_changed_<id>` message, before it
 * reads again: until the messages have been quiet for 1.5 seconds, so two changes a second apart
 * make one read, and never later than 3 seconds after the first message of the run.
 */
export function readAgainDelay(firstAt: number, now: number): number {
  return Math.min(1500, Math.max(0, firstAt + 3000 - now))
}
