// The question a document's own Delete asks before it runs (LB-329,
// legal-document.delete.r.the-decided-rule-is-permanent-not-this): confirmed first, in the
// request delete's dialog shape, with the prototype's title and lead
// (proto:src/modules-work.js "Every version of it goes from"). The server's delete is permanent,
// so the lead names no Undo. A document out for signature or signed says so first
// (legal-document.delete.r.a-document-out-for-signature-or-signed-warns-first): any signing
// state but signed, declined or voided means an envelope may still be live.
import type { IntakeDocument } from '@/clavia/data/intake'

const NOT_OUT = new Set(['signed', 'declined', 'voided'])

export function documentDeleteTitle(title: string | undefined): string {
  return `Delete ${title || 'this document'}?`
}

export function documentDeleteLead(requestKey: string | undefined, signing?: IntakeDocument['signing']): string {
  const from = requestKey || 'this request'
  const warn = signing === 'signed' ? 'It is signed. ' : signing && !NOT_OUT.has(signing) ? 'It is out for signature. ' : ''
  return `${warn}Every version of it goes from ${from}. The rest of the request stays.`
}
