// What the Send for signature dialog decides before anything is sent (LB-286): which documents
// may go, who signs on each side, and what stops the Send button. Kept apart from the dialog so
// each rule has a test.
//
// From the spec the PM made the target (dec.2026-10-30.the-intake-spec-is-the-target), §10:
//   * a document already out for signature or signed is not offered;
//   * their side starts from the signers of the last envelope, else the request's contact,
//     and every signer needs a name and an email ("Add a name" / "Add an email address");
//   * our side is whoever Settings › Signing names, shown locked;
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
  /** the version sent, from 1 */
  v: number
}

/**
 * The one version that may go: the latest that isn't a comparison, by its stored number (spec §9
 * "Only the latest version that isn't a comparison can be ... sent for signature").
 */
export function sendableVersion(d: Pick<IntakeDocument, 'versions'>): number | null {
  for (let i = d.versions.length - 1; i >= 0; i--) {
    if (!d.versions[i].cmp) return d.versions[i].n ?? i + 1
  }
  return null
}

/** Locked, out for signature or signed: not offered again (spec §10.2, "Locked documents aren't offered"). */
export const isSendable = (d: Pick<IntakeDocument, 'signing' | 'versions' | 'locked'>) =>
  !d.locked && sendableVersion(d) != null && d.signing !== 'out' && d.signing !== 'signed'

/** The document opened with: the one on screen when it may go, else the first that may. */
export function firstPick(docs: IntakeDocument[], onScreen?: string | null): SignatureDoc[] {
  const d = docs.find((x) => x.id === onScreen && isSendable(x)) ?? docs.find(isSendable)
  return d ? [{ docId: d.id, v: sendableVersion(d)! }] : []
}

let seq = 0
const keyed = (p: { name?: string; title?: string; email?: string }): DraftSigner => ({
  key: `s${++seq}`,
  name: p.name?.trim() ?? '',
  title: p.title?.trim() ?? '',
  email: p.email?.trim() ?? '',
})

/** Their signers: the last envelope's, else the request's contact, else one blank row to fill. */
export function theirSigners(envelopes: LegalEnvelope[] | undefined, contact?: { name?: string; role?: string; email?: string }): DraftSigner[] {
  const last = [...(envelopes ?? [])].sort((a, b) => (a.sent ?? 0) - (b.sent ?? 0)).at(-1)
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

/** Our level's join: `any` means one of them is enough. */
export const ourRule = (settings: LegalSigningSettings | undefined): 'all' | 'any' =>
  settings?.levels?.find((l) => l.side === 'us')?.rule === 'any' ? 'any' : 'all'

export const PROVIDER_NAME: Record<string, string> = { clavia: 'Clavia e-sign', docusign: 'DocuSign', adobe: 'Adobe Acrobat Sign' }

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
