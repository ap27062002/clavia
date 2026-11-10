// What each envelope on a request says, signer by signer, and which signing actions it offers
// (LB-286). Since LB-540 there is no Signatures tab: a document's row carries the chip, the
// signers on hover and the warnings, and its ⋯ menu the actions (`docSigning`, `docSigningMenu`).
// Kept apart from the screen so each rule has a test.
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
import { signerProblem } from './sendSignature'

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

/** The bounce lines, one per address DocuSign could not deliver to, with the signer's place in
 *  `envelope.signers` so the line can offer Change signer for them (S-26). */
export const bounceLines = (e: LegalEnvelope): { i: number; line: string }[] =>
  ['out', 'partial'].includes(envelopeState(e))
    ? (e.signers ?? []).flatMap((s, i) =>
        s.bounced && s.state !== 'signed' ? [{ i, line: `The email to ${s.email || s.who} bounced, so ${s.who || 'they'} cannot sign yet.` }] : [],
      )
    : []

/**
 * An envelope the sync found changed inside DocuSign while it is out: its signers there are no longer
 * the ones sent from here. The sync voids it by itself at its next look, at least 2 minutes after the
 * first, and DocuSign tells every signer why; once voided, the card is the normal Voided card with
 * that reason (legal-request.r.an-edit-inside-docusign-voids-the-envelope). When that void failed in
 * DocuSign (`voidTriedAt`), the line asks a person to void it instead.
 */
export function editedLine(e: LegalEnvelope): string | null {
  if (!e.docusign?.editedAt || !['out', 'partial'].includes(envelopeState(e))) return null
  if (e.docusign.voidTriedAt) return 'This envelope was changed inside DocuSign, and Clavia could not cancel it there. Void it and send it again.'
  return 'This envelope was changed inside DocuSign. Clavia cancels it at its next check, within about 15 minutes. Then send it again.'
}

/** What the card offers, for someone who may manage it (the assignee or a legal admin). */
export function envelopeActions(e: LegalEnvelope, may: boolean): { remind: boolean; void: boolean; sendAgain: boolean } {
  const st = envelopeState(e)
  const live = st === 'out' || st === 'partial'
  return { remind: may && live, void: may && live, sendAgain: may && st === 'expired' }
}

/**
 * The envelope a document's ⋯ menu offers Remind signers for (LB-521): the newest one carrying that
 * document that is out or part signed, for the assignee or a legal admin. None, and the item is
 * not drawn.
 */
export const remindableEnvelopeFor = (envelopes: LegalEnvelope[] | undefined, documentId: string, may: boolean): LegalEnvelope | undefined =>
  envelopesNewestFirst(envelopes).find((e) => !!e.id && e.docs?.some((x) => x.documentId === documentId) && envelopeActions(e, may).remind)

/**
 * Whether a signer's row offers Change signer: the assignee or a legal admin, on an envelope still
 * out, for someone who has not signed or declined (S-21, S-26).
 */
export function canChangeSigner(e: LegalEnvelope, s: LegalEnvelopeSigner, may: boolean): boolean {
  const st = envelopeState(e)
  return may && (st === 'out' || st === 'partial') && !['signed', 'declined', 'skipped'].includes(s.state ?? 'sent')
}

/** DocuSign takes names of this many characters at most. */
export const SIGNER_NAME_MAX = 100

/** What stops a Change signer, or null: a name (100 characters at most) and an email, and not the same person. */
export function changeSignerBlock(to: { name: string; email: string }, was?: LegalEnvelopeSigner): string | null {
  const bad = signerProblem(to)
  if (bad) return bad
  if (to.name.trim().length > SIGNER_NAME_MAX) return `A name of ${SIGNER_NAME_MAX} characters at most`
  if (was && to.name.trim() === (was.who ?? '').trim() && to.email.trim().toLowerCase() === (was.email ?? '').trim().toLowerCase()) return 'That is who signs already'
  return null
}

/** Void's reason: required, and the signers see it (S-22). */
export const voidBlock = (reason: string): string | null => (reason.trim() ? null : 'Write a reason. The signers are sent it.')

/** Newest first: the one out now leads. */
export const envelopesNewestFirst = (envelopes: LegalEnvelope[] | undefined): LegalEnvelope[] =>
  [...(envelopes ?? [])].sort((a, b) => (b.sent ?? 0) - (a.sent ?? 0))

/** The envelopes still out, which a cancel voids (legal-request.r.cancelling-asks-first-then-voids-every-live-envelope). */
export const liveEnvelopes = (envelopes: LegalEnvelope[] | undefined): LegalEnvelope[] =>
  (envelopes ?? []).filter((e) => (e.state ?? 'out') === 'out' && !!e.id)

/** The envelopes a cancel voids first: those out, and those expired but not yet closed, as
 *  Update Field counts them (legal-request.r.cancelling-asks-first-then-voids-every-live-envelope). */
export const envelopesACancelVoids = (envelopes: LegalEnvelope[] | undefined): LegalEnvelope[] =>
  (envelopes ?? []).filter((e) => ['out', 'expired'].includes(e.state ?? 'out') && !!e.id)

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

/** The newest envelope carrying a document, in any state: the one its row and its ⋯ menu speak for (LB-540). */
export const envelopeForDoc = (envelopes: LegalEnvelope[] | undefined, documentId: string): LegalEnvelope | undefined =>
  envelopesNewestFirst(envelopes).find((e) => !!e.id && e.docs?.some((x) => x.documentId === documentId))

/** A warning under a document row: its words, and the signer it offers Change signer for, if any. */
export interface RowWarning {
  line: string
  changeSigner?: number
}

/** What a document row shows of its signing (LB-540): the chip, one hover line per signer, and the warnings. */
export interface DocSigning {
  /** null on a declined envelope: its documents are unlocked, and only its warning shows */
  chip: { label: string; tone: Tone } | null
  /** "Laura Chen (laura@acme.com), for Acme Corp: Signed 4 Nov", one per signer, for the chip's hover */
  signers: string[]
  warnings: RowWarning[]
}

/**
 * The signing a document row shows (LB-540, the PM's choice on LB-540): a chip only while its newest
 * envelope is out, part signed, signed or expired ("Out for signature, 1 of 2 signed" / Signed /
 * Expired), the signers on hover, and a warning for a bounced email (with Change signer for the
 * assignee or a legal admin), an envelope changed inside DocuSign, a decline or an expiry. A voided
 * envelope shows nothing: its documents are unlocked and its reason is in Activity.
 */
export function docSigning(envelopes: LegalEnvelope[] | undefined, documentId: string, counterparty: string, may: boolean, now = Date.now()): DocSigning | null {
  const e = envelopeForDoc(envelopes, documentId)
  if (!e) return null
  const st = envelopeState(e)
  if (st === 'voided') return null
  const warnings: RowWarning[] = [
    ...bounceLines(e).map(({ i, line }) => ({ line, ...(may && canChangeSigner(e, (e.signers ?? [])[i], may) ? { changeSigner: i } : {}) })),
    ...[editedLine(e), st === 'declined' || st === 'expired' ? endedLine(e) : null].flatMap((line) => (line ? [{ line }] : [])),
  ]
  if (st === 'declined') return { chip: null, signers: [], warnings }
  const signers = (e.signers ?? []).map((s, i) => {
    const row = signerRow(e, s, i, counterparty, now)
    return `${row.who}${row.email ? ` (${row.email})` : ''}, ${row.role.replace(/^For /, 'for ')}: ${row.status}`
  })
  return { chip: envelopeChip(e), signers, warnings }
}

/** What a document's ⋯ menu offers for the envelope carrying it (LB-540), beside Remind signers. */
export interface DocSigningMenu {
  envelope: LegalEnvelope
  /** the signers Change signer… may pick, by their place in `envelope.signers` */
  changeSigners: number[]
  sendAgain: boolean
  void: boolean
  /** Download certificate: drawn once the envelope is signed; `certificate` is its file, if kept */
  certificate: { url: string | null } | null
}

/**
 * The menu items a document's newest envelope offers (LB-540), with the same who-may as the old
 * Signatures tab: Change signer…, Send again and Void signature request for the assignee or a legal
 * admin (legal-request.r.the-assignee-and-legal-admins-send-and-manage), Download certificate for
 * anyone who can see the request (legal-request.r.the-certificate-stays-beside-the-signed-copy).
 * Null when no envelope carries the document.
 */
export function docSigningMenu(
  envelopes: LegalEnvelope[] | undefined,
  d: { id: string; signing?: string; versions: { certificate?: string }[] },
  may: boolean,
): DocSigningMenu | null {
  const e = envelopeForDoc(envelopes, d.id)
  if (!e) return null
  const can = envelopeActions(e, may)
  const sv = envelopeState(e) === 'signed' ? signedVersion(d) : null
  return {
    envelope: e,
    changeSigners: (e.signers ?? []).flatMap((s, i) => (canChangeSigner(e, s, may) ? [i] : [])),
    sendAgain: can.sendAgain,
    void: can.void,
    certificate: sv ? { url: sv.certificate ?? null } : null,
  }
}
