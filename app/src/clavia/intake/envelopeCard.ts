// The Signatures tab's envelope card (LB-286): what each envelope on a request says, row by row,
// and which of Remind, Void and Send again it offers. Kept apart from the card so each rule has
// a test.
//
// From the book (prd/part-4-requests/legal-request/00-about.md) and spec §10.4–10.5:
//   * one card per envelope, a row per signer, with where each stands
//     (legal-request.r.the-app-carries-the-prototypes-signing-surface);
//   * no Sign and no Record signature anywhere: only DocuSign marks anyone signed
//     (legal-request.r.only-docusign-marks-anyone-signed, legal-request.r.everyone-signs-in-docusign-from-its-email);
//   * nothing promises an order (legal-request.r.no-signing-order-and-all-signers-must-sign);
//   * a decline shows its reason (legal-request.r.a-decline-unlocks-and-goes-back-to-negotiation);
//   * a bounced email names the address (legal-request.r.a-bounce-tells-the-assignee-and-offers-change-signer);
//   * an expired envelope stays locked and offers Send again (spec §10.4 "Out for signature, with Resend");
//   * Void needs a reason the signers see (legal-request.r.void-needs-a-reason-signers-see);
//   * the assignee and legal admins alone manage it (legal-request.r.the-assignee-and-legal-admins-send-and-manage);
//   * everything signed prompts the assignee, and never moves the status itself
//     (legal-request.r.legal-closes-a-signed-request-by-hand).
import type { IntakeDocument } from '@/clavia/data/intake'
import type { LegalEnvelope, LegalEnvelopeSigner } from '@/data/intakeRecords'

export type EnvelopeState = 'out' | 'partial' | 'signed' | 'declined' | 'voided' | 'expired'
/** the dot and word on a row or the card's chip */
export type Tone = 'wait' | 'done' | 'stop' | 'faint'

/** Where an envelope stands, as spec §10.4 names it: Partial once anyone has signed. */
export function envelopeState(e: LegalEnvelope): EnvelopeState {
  const st = e.state ?? 'out'
  if (st === 'out') return (e.signers ?? []).some((s) => s.state === 'signed') ? 'partial' : 'out'
  if (st === 'signed' || st === 'declined' || st === 'voided' || st === 'expired') return st
  return 'out'
}

const DAY = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' })
/** "4 Nov", or "today" for today */
export function day(ms: number | undefined, now = Date.now()): string {
  if (!ms) return ''
  const a = new Date(ms)
  const b = new Date(now)
  return a.toDateString() === b.toDateString() ? 'today' : DAY.format(a)
}

/** The chip on the card: spec §10.4's "What the document shows" column. */
export function envelopeChip(e: LegalEnvelope): { label: string; tone: Tone } {
  const signers = e.signers ?? []
  const n = signers.filter((s) => s.state === 'signed').length
  switch (envelopeState(e)) {
    case 'partial':
      return { label: `Out for signature, ${n} of ${signers.length} signed`, tone: 'wait' }
    case 'signed':
      return { label: 'Signed', tone: 'done' }
    case 'declined':
      return { label: 'Declined', tone: 'stop' }
    case 'voided':
      return { label: 'Voided', tone: 'faint' }
    case 'expired':
      return { label: 'Expired', tone: 'stop' }
    default:
      return { label: 'Out for signature', tone: 'wait' }
  }
}

export interface SignerRow {
  key: string
  /** "For Acme Corp" or "For us": the side, never an order */
  role: string
  who: string
  email: string
  status: string
  tone: Tone
  bounced: boolean
}

/** One signer's row: where they stand, in the envelope's terms. */
export function signerRow(e: LegalEnvelope, s: LegalEnvelopeSigner, i: number, counterparty: string, now = Date.now()): SignerRow {
  const st = envelopeState(e)
  const base = {
    key: `${e.id ?? 'e'}:${i}`,
    role: s.side === 'them' ? `For ${counterparty || 'them'}` : 'For us',
    who: s.who || 'Not named',
    email: s.email ?? '',
    bounced: !!s.bounced && (st === 'out' || st === 'partial'),
  }
  if (s.state === 'signed') return { ...base, status: s.at ? `Signed ${day(s.at, now)}` : 'Signed', tone: 'done' }
  if (s.state === 'declined') return { ...base, status: 'Declined', tone: 'stop' }
  if (st === 'voided') return { ...base, status: 'Voided', tone: 'faint' }
  if (st === 'declined') return { ...base, status: 'Not needed', tone: 'faint' }
  if (st === 'expired') return { ...base, status: 'Expired', tone: 'stop' }
  if (base.bounced) return { ...base, status: 'Email bounced', tone: 'stop' }
  if (s.reminded) return { ...base, status: `Reminded ${day(s.reminded, now)}`, tone: 'wait' }
  if (s.openedAt) return { ...base, status: `Opened ${day(s.openedAt, now)}`, tone: 'wait' }
  return { ...base, status: e.sent ? `Sent ${day(e.sent, now)}` : 'Sent', tone: 'wait' }
}

/** The line under a declined or voided envelope: who and why, the reason in quotes (spec §10.5). */
export function endedLine(e: LegalEnvelope): string | null {
  const st = envelopeState(e)
  const why = e.reason?.trim() ? ` “${e.reason.trim()}”` : ''
  if (st === 'declined') {
    const who = (e.signers ?? []).find((s) => s.state === 'declined')?.who
    return `${who ?? 'A signer'} declined to sign.${why} The documents are unlocked, so a new version can be made and sent again.`
  }
  if (st === 'voided') return `Voided.${why} The documents are unlocked.`
  if (st === 'expired') return 'The signing link expired before everyone signed. Send it again to restart it.'
  return null
}

/** The bounce lines, one per address DocuSign could not deliver to. */
export const bounceLines = (e: LegalEnvelope): string[] =>
  ['out', 'partial'].includes(envelopeState(e))
    ? (e.signers ?? []).filter((s) => s.bounced && s.state !== 'signed').map((s) => `The email to ${s.email || s.who} bounced, so ${s.who || 'they'} cannot sign yet.`)
    : []

/**
 * An envelope the sync found changed inside DocuSign while it is out: its signers there are no longer
 * the ones sent from here. The rule voids it; this environment's DocuSign connector cannot, so the
 * card says so and points to Void and Send again (legal-request.r.an-edit-inside-docusign-voids-the-envelope).
 */
export const editedLine = (e: LegalEnvelope): string | null =>
  e.docusign?.editedAt && ['out', 'partial'].includes(envelopeState(e))
    ? 'This envelope was changed inside DocuSign, so its signers there are no longer the ones sent from here. Void it and send it again.'
    : null

/** What the card offers, for someone who may manage it (the assignee or a legal admin). */
export function envelopeActions(e: LegalEnvelope, may: boolean): { remind: boolean; void: boolean; sendAgain: boolean } {
  const st = envelopeState(e)
  const live = st === 'out' || st === 'partial'
  return { remind: may && live, void: may && live, sendAgain: may && st === 'expired' }
}

/** Void's reason: required, and the signers see it (S-22). */
export const voidBlock = (reason: string): string | null => (reason.trim() ? null : 'Write a reason. The signers are sent it.')

/** Newest first: the one out now leads. */
export const envelopesNewestFirst = (envelopes: LegalEnvelope[] | undefined): LegalEnvelope[] =>
  [...(envelopes ?? [])].sort((a, b) => (b.sent ?? 0) - (a.sent ?? 0))

/** The envelopes still out, which a cancel voids (legal-request.r.cancelling-asks-first-then-voids-every-live-envelope). */
export const liveEnvelopes = (envelopes: LegalEnvelope[] | undefined): LegalEnvelope[] =>
  (envelopes ?? []).filter((e) => (e.state ?? 'out') === 'out' && !!e.id)

/** A document that is a comparison, never sent for signature. */
const isComparison = (d: Pick<IntakeDocument, 'versions'>) => d.versions.length > 0 && d.versions.every((v) => !!v.cmp)

/**
 * Every document that needs signing is signed: the moment the assignee is prompted to mark the
 * request completed. Comparisons don't count; at least one signed document must exist. Only
 * while the request is still open — Done and Cancelled are final.
 */
export function readyToComplete(status: string | undefined, docs: Pick<IntakeDocument, 'signing' | 'versions'>[]): boolean {
  if (status === 'done' || status === 'cancelled') return false
  const toSign = docs.filter((d) => !isComparison(d))
  return toSign.length > 0 && toSign.every((d) => d.signing === 'signed')
}

/** The newest version of a signed document: the signed PDF DocuSign gave back, with its certificate. */
export function signedVersion<V extends { name?: string; certificate?: string }>(d: { signing?: string; versions: V[] }): V | null {
  if (d.signing !== 'signed' || !d.versions.length) return null
  return d.versions[d.versions.length - 1]
}

/**
 * What the requester sees of the signing: a chip, Out for signature or Signed, and one line on
 * who it waits on — never the per-signer rows, which stay legal's view
 * (legal-request.r.the-requester-sees-chips-and-a-signing-line). Null when nothing is out or signed.
 */
export function requesterSigning(status: string | undefined, envelopes: LegalEnvelope[] | undefined): { chip: 'Out for signature' | 'Signed'; line: string } | null {
  const list = envelopes ?? []
  const live = list.filter((e) => (e.state ?? 'out') === 'out')
  const signed = list.some((e) => e.state === 'signed')
  if (live.length) {
    const waiting = [...new Set(live.flatMap((e) => (e.signers ?? []).filter((s) => s.state !== 'signed' && s.state !== 'skipped').map((s) => s.who || 'a signer')))]
    const names = waiting.length > 1 ? `${waiting.slice(0, -1).join(', ')} and ${waiting.at(-1)}` : waiting[0]
    return { chip: 'Out for signature', line: names ? `Waiting on ${names} to sign.` : 'Waiting on DocuSign to confirm the signatures.' }
  }
  if (signed && status !== 'cancelled') return { chip: 'Signed', line: 'Everyone has signed.' }
  return null
}
