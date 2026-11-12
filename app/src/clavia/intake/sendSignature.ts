// What the Send for signature dialog decides before anything is sent (LB-286): which documents
// may go, who signs on each side, and what stops the Send button. Kept apart from the dialog so
// each rule has a test.
//
// From the spec the PM made the target (dec.2026-10-30.the-intake-spec-is-the-target), §10:
//   * a document already out for signature or signed is not offered;
//   * their side starts from the signers of the last envelope, else the request's contact,
//     and every signer needs a name and an email ("Add a name" / "Add an email address");
//   * our side is whoever Settings › Signing names, locked for everyone but the request's
//     assignee, who may change it from the workspace's members for this one send
//     (legal-request.r.the-send-dialog-locks-our-side-except-for-the-assignee);
//   * every signer must sign and no order is promised
//     (legal-request.r.no-signing-order-and-all-signers-must-sign);
//   * open comments warn and never block (legal-request.r.open-comments-warn-and-do-not-block);
//   * the service is Settings › Signing's, DocuSign by default (pm:answers.md:85).
import type { IntakeDocument } from '@/clavia/data/intake'
import type { LegalEnvelope, LegalSigningSettings } from '@/data/intakeRecords'

export interface DraftSigner {
  key: string
  name: string
  title: string
  email: string
}

export interface SignatureDoc {
  docId: string
  /** the version sent, as the automations take it (`numberAt`) */
  v: number
  /** nobody picked a version and it started at the latest: it follows a version added meanwhile */
  latest?: boolean
}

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
 * Every version legal may pick on the dialog's version pill, newest first: the older ones and the
 * comparisons as well as the latest (legal-request.r.a-send-offers-every-version).
 */
export const sendableVersions = (d: Pick<IntakeDocument, 'versions'>): number[] =>
  d.versions.map((_, i) => numberAt(d, i)).reverse()

/**
 * The version a document starts at in the dialog, as Email does: the one on screen (`at`, its
 * place in `versions`) when given, else the latest. Null when it has no version.
 */
export function sendableVersion(d: Pick<IntakeDocument, 'versions'>, at?: number): number | null {
  if (at != null && d.versions[at]) return numberAt(d, at)
  return d.versions.length ? numberAt(d, d.versions.length - 1) : null
}

/**
 * The version this pick sends: the latest when nobody picked one and it started there, so a
 * version added meanwhile is the one sent; else the one picked while the document still has it,
 * else the latest.
 */
export function pickedVersion(d: Pick<IntakeDocument, 'versions'>, p: Pick<SignatureDoc, 'v' | 'latest'>): number | null {
  if (!p.latest && sendableVersions(d).includes(p.v)) return p.v
  return sendableVersion(d)
}

/** Locked, out for signature or signed: not offered again (spec §10.2, "Locked documents aren't offered"). */
export const isSendable = (d: Pick<IntakeDocument, 'signing' | 'versions' | 'locked'>) =>
  !d.locked && d.versions.length > 0 && d.signing !== 'out' && d.signing !== 'signed'

/**
 * The document opened with: the one on screen when it may go, at the version on screen (`at`),
 * else the first that may, at its latest.
 */
export function firstPick(docs: IntakeDocument[], onScreen?: string | null, at?: number): SignatureDoc[] {
  const here = docs.find((x) => x.id === onScreen && isSendable(x))
  const d = here ?? docs.find(isSendable)
  if (!d) return []
  const shown = here && at != null && d.versions[at] && at < d.versions.length - 1 ? at : undefined
  return [{ docId: d.id, v: sendableVersion(d, shown)!, latest: shown == null }]
}

let seq = 0
const keyed = (p: { name?: string; title?: string; email?: string }): DraftSigner => ({
  key: `s${++seq}`,
  name: p.name?.trim() ?? '',
  title: p.title?.trim() ?? '',
  email: p.email?.trim() ?? '',
})

/** Their signers: the last envelope's, else the request's contact, else one blank row to fill. */
export function theirSigners(
  envelopes: LegalEnvelope[] | undefined,
  contact?: { name?: string; role?: string; email?: string },
  /** the envelopes on the counterparty's other requests: their signer is remembered per counterparty (S-05) */
  elsewhere?: LegalEnvelope[],
): DraftSigner[] {
  const newest = (xs: LegalEnvelope[] | undefined) =>
    [...(xs ?? [])]
      .filter((e) => (e.signers ?? []).some((s) => s.side === 'them' && (s.who || s.email)))
      .sort((a, b) => (a.sent ?? 0) - (b.sent ?? 0))
      .at(-1)
  // this request's own last envelope first; else the newest for the same counterparty anywhere
  const last = newest(envelopes) ?? newest(elsewhere)
  const prior = (last?.signers ?? []).filter((s) => s.side === 'them' && (s.who || s.email))
  if (prior.length) return prior.map((s) => keyed({ name: s.who, title: s.title, email: s.email }))
  if (contact?.name || contact?.email) return [keyed({ name: contact.name, title: contact.role, email: contact.email })]
  return [keyed({})]
}

/**
 * Our signers, as Settings › Signing names them on its `us` level. An entry is a person
 * (`{name, email, title}`), or an email address on its own; anything else is not a signer
 * this dialog can send to and is left out.
 */
export function ourSigners(settings: LegalSigningSettings | undefined): DraftSigner[] {
  const us = settings?.levels?.find((l) => l.side === 'us')
  return (us?.who ?? []).flatMap((w) => {
    if (typeof w === 'string') return /^[^\s@]+@[^\s@]+$/.test(w.trim()) ? [keyed({ name: w, email: w })] : []
    if (w && typeof w === 'object') {
      const p = w as { name?: string; title?: string; email?: string }
      return p.email ? [keyed({ name: p.name || p.email, title: p.title, email: p.email })] : []
    }
    return []
  })
}

/**
 * A send starts on any open request (legal-request.r.a-send-starts-two-places-on-any-open-request):
 * not on a requester's draft, and never once the request is Done or Cancelled, which are final.
 */
export const canSendOn = (status: string | undefined) => !!status && !['draft', 'done', 'cancelled'].includes(status)

/** The header's Select docs for signature: only while the request is Out for signature (LB-487). Each document's ⋯ menu still sends on any open request (canSendOn). */
export const headerSendOn = (status: string | undefined) => status === 'signature'

/** A workspace member as one of our signers: only members with an email can sign. */
export const memberSigner = (u: { id: string; name: string; email?: string }): DraftSigner | null =>
  u.email?.trim() ? { ...keyed({ name: u.name, email: u.email }), key: `m:${u.id}` } : null

/** Our signers the members list can still add: anybody not already signing, by email. */
export const membersToAdd = <M extends { id: string; name: string; email?: string }>(members: M[], us: DraftSigner[]) =>
  members.filter((m) => m.email?.trim() && !us.some((s) => s.email.trim().toLowerCase() === m.email!.trim().toLowerCase()))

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
export function signerProblem(s: Pick<DraftSigner, 'name' | 'email'>): string | null {
  if (!s.name.trim()) return 'Add a name'
  if (!s.email.trim()) return 'Add an email address'
  if (!EMAIL.test(s.email.trim())) return 'That email address does not look right'
  return null
}

/**
 * Why Send is disabled, or null when it may go. The order is the order a person fixes things
 * in: the documents, their signers, ours, then whether this app can send at all.
 */
export function sendBlock(args: {
  docs: SignatureDoc[]
  them: DraftSigner[]
  us: DraftSigner[]
  editing: boolean
  company: string
  connected: boolean
}): string | null {
  if (!args.docs.length) return 'Add a document to send'
  if (args.editing) return 'Finish editing the signer first'
  if (!args.them.length) return 'Add a signer for the other side'
  const bad = args.them.map(signerProblem).find(Boolean)
  if (bad) return bad
  if (!args.us.length) return `Nobody is set to sign for ${args.company}. Set a signer in Settings › Signing.`
  if (!args.connected) return 'Sending for signature is not connected in this app yet.'
  return null
}

/** The button: "Send for signature", or "Send 2 for signature" for more than one document. */
export const sendLabel = (n: number) => (n > 1 ? `Send ${n} for signature` : 'Send for signature')

/** The toast once it is sent. */
export const sentSaid = (n: number) => (n > 1 ? `${n} documents sent for signature` : 'Sent for signature')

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

/** Why Send for Signature in a document's menu is off, or null when the document may go. */
export function sendMenuBlock(d: Pick<IntakeDocument, 'signing' | 'versions' | 'locked'>): string | null {
  if (d.signing === 'out') return 'It is out for signature already.'
  if (d.signing === 'signed') return 'It is signed already.'
  if (d.signing === 'expired') return EXPIRED
  return isSendable(d) ? null : 'It has no version that can be sent.'
}
