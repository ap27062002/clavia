// The words of the working card on each wait (LB-559, LB-520), copied from the prototype's own
// runWorkingCard calls: the title, the line under it, the steps in order with the result each
// shows once ticked, the beat and the slow line. The PM's answer on LB-559 put the card on
// every wait the prototype has it on ("1> all"); the card itself is WorkingCard.tsx.
import { plural, sizeSaid, type WorkStep } from '@/clavia/shared/workingSteps'

export interface Work {
  title: string
  sub?: string
  steps: WorkStep[]
}

/** Whether two picks of documents are the same documents at the same versions. */
export const samePicks = (a: { docId: string; v: number }[], b: { docId: string; v: number }[]) =>
  a.length === b.length && a.every((p, i) => p.docId === b[i]!.docId && p.v === b[i]!.v)

/** Each wait's beat (ms a paced step runs) and slow line, as the prototype sets them. */
export const WAIT = {
  // proto:src/modules-work.js compareInto: beat 1100, "Long contracts can take up to a minute."
  compare: { beatMs: 1100, slow: 'Long contracts can take up to a minute.' },
  // proto:src/modules-work.js takeFile: beat 950. A request takes only a .docx
  // (dec.2026-10-30.documents-are-docx-only), so the slow line is Compare's, which is true for a
  // Word file (PM, LB-571 question 1, answer A)
  upload: { beatMs: 950, slow: 'Long contracts can take up to a minute.' },
  sign: { beatMs: 1000, slow: 'The e-sign provider is taking longer than usual.' },
  read: { beatMs: 900, slow: 'Attachments take longer to read.' },
  build: { beatMs: 900, slow: 'This usually takes a few seconds.' },
  submit: { beatMs: 800, slow: 'This usually takes a few seconds.' },
} as const

const bare = (name: string) => name.replace(/\.\w+$/, '')

/** Each uploaded row's own picked file. The uploader answers with a cleaned name ("My NDA.docx"
 *  comes back "My_NDA.docx") and leaves out a file it already holds, so rows are paired by size,
 *  in order, never by name. */
export function pickedFor<F extends { size: number }>(files: readonly F[], rows: readonly { size: number }[]): (F | undefined)[] {
  const left = [...files]
  return rows.map((row) => {
    const i = left.findIndex((f) => f.size === row.size)
    return i < 0 ? undefined : left.splice(i, 1)[0]
  })
}

/** The uploaded rows, each named as the person named its picked file: the uploader's name has
 *  "_" for each space, and Legal Document | Add titles a document from the name it is sent
 *  (LB-1305). Only the name changes; the id, url and stored key stay the uploader's. */
export function namedAsPicked<R extends { size: number; name: string }>(rows: readonly R[], files: readonly { size: number; name: string }[]): R[] {
  const picks = pickedFor(files, rows)
  return rows.map((row, i) => (picks[i] ? { ...row, name: picks[i].name } : row))
}

/** Why an upload failed, for the card's red step: the uploader's reason when it is a sentence;
 *  a bare error name ("SaveError") says nothing to a person. */
export const uploadWhy = (error: string | undefined) => (error && /\s/.test(error.trim()) ? error : 'The upload did not finish. Try again.')

/** A file put on the request as a new document: "Reading <side>’s <file>", the file and its
 *  size, then Uploading, Reading the document and Finding the parties, dates and governing law
 *  (proto:src/modules-work.js takeFile). `side` is the counterparty's first name, for their paper.
 *  The last step's result is the governing law, else the counterparty, as the prototype's
 *  `law || r.counterparty`. Reading the document says the file's type: the prototype counts
 *  paragraphs only once the file is read, and the app has not read it when the step ticks. */
export function uploadDocWork(f: { name: string; size: number }, side: string | null, counterparty: string | null, law: string | null = null): Work {
  const kb = sizeSaid(f.size)
  return {
    title: `Reading ${side ? `${side}’s ` : ''}${bare(f.name)}`,
    sub: `${f.name} · ${kb}`,
    steps: [
      { label: 'Uploading', meta: kb },
      { label: 'Reading the document', meta: (f.name.split('.').pop() ?? '').toUpperCase() || undefined },
      { label: 'Finding the parties, dates and governing law', meta: law || counterparty || undefined },
    ],
  }
}

/** A file put on a document as its next version: "Adding v<n> of <document>", then Uploading
 *  v<n>, Finding what changed from v<n-1> and Checking approval rules (the same takeFile). The
 *  app has no approval rules yet, so that step ticks with "none", as the prototype's does when
 *  there are none. */
export function uploadVersionWork(
  f: { size: number },
  nextV: number,
  docTitle: string,
  counterparty: string | null,
  versionName: string,
): Work {
  const kb = sizeSaid(f.size)
  return {
    title: `Adding v${nextV} of ${bare(docTitle)}`,
    sub: `${counterparty ? `${counterparty} · ` : ''}replaces v${nextV - 1}`,
    steps: [
      { label: `Uploading v${nextV}`, meta: kb },
      { label: `Finding what changed from v${nextV - 1}`, meta: versionName || 'our revision' },
      { label: 'Checking approval rules', meta: 'none' },
    ],
  }
}

/** Send for signature: "Sending <document> for signature", the version and the signers, then
 *  Preparing the document, Placing signature fields (two a signer, as the prototype counts them)
 *  and Sending to every signer (proto:src/modules-work.js send). No signing order is set
 *  (legal-request.r.no-signing-order-and-all-signers-must-sign), so it never says "first". */
export function signWork(docs: { name: string; v: number }[], signers: string[]): Work {
  const one = docs.length === 1 ? docs[0]! : null
  const names = docs.map((d) => bare(d.name))
  const title = names.length <= 2 ? names.join(' and ') : `${names.length} documents`
  return {
    title: `Sending ${title} for signature`,
    sub: `${one ? `v${one.v}` : plural(docs.length, 'document')} · ${plural(signers.length, 'signer')}`,
    steps: [
      { label: one ? 'Preparing the document' : 'Preparing the documents', meta: one ? `v${one.v} · PDF` : `${plural(docs.length, 'document')} · PDF` },
      { label: 'Placing signature fields', meta: plural(signers.length * 2, 'field') },
      { label: 'Sending to every signer', meta: signers.join(', ') || undefined },
    ],
  }
}

/** LB-616: the send made as a DocuSign draft — "Making <document> a DocuSign draft", then
 *  Preparing the document, Making the draft envelope and Opening DocuSign. Nobody is emailed:
 *  legal adds the signers and sends it in DocuSign. */
export function draftWork(docs: { name: string; v: number }[]): Work {
  const one = docs.length === 1 ? docs[0]! : null
  const names = docs.map((d) => bare(d.name))
  const title = names.length <= 2 ? names.join(' and ') : `${names.length} documents`
  return {
    title: `Making ${title} a DocuSign draft`,
    sub: one ? `v${one.v}` : plural(docs.length, 'document'),
    steps: [
      { label: one ? 'Preparing the document' : 'Preparing the documents', meta: one ? `v${one.v} · PDF` : `${plural(docs.length, 'document')} · PDF` },
      { label: 'Making the draft envelope', meta: 'DocuSign' },
      { label: 'Opening DocuSign', meta: 'in a new tab' },
    ],
  }
}

/** Clavia's first read of a request, in the AI summary's place: "Reading the request", or
 *  "Reading <first>’s email" (Outlook and Teams say "<channel> message") for one that came in
 *  by a channel, then the message or what was asked, the first document or the documents
 *  check, and Writing the summary (proto:src/modules-work.js startReadingCard). */
export function readWork(r: {
  key: string
  first: string
  channel: string | null
  type: string | null
  doc: { name: string; versions: number } | null
  docCount: number
}): Work {
  const ch = r.channel
  return {
    title: ch ? `Reading ${r.first}’s ${/mail/i.test(ch) ? 'email' : `${ch} message`}` : 'Reading the request',
    sub: ch ? `${ch}${r.doc ? ` · ${plural(r.docCount, 'attachment')}` : ''}` : `${r.key} · from ${r.first}`,
    steps: [
      { label: ch ? 'Reading the message' : 'Reading what was asked', meta: r.type || undefined },
      r.doc ? { label: `Reading ${bare(r.doc.name)}`, meta: `v${r.doc.versions}` } : { label: 'Checking documents and signatures', meta: 'none yet' },
      { label: 'Writing the summary' },
    ],
  }
}

/** What legal needs, said for a request type (proto:src/intake-ai.js RQB_WHAT). */
const WHAT: Record<string, string> = {
  NDA: 'an NDA',
  'Contract review': 'a contract reviewed',
  Drafting: 'an agreement drafted',
  Advice: 'an answer to a question',
  Termination: 'an agreement ended',
  Privacy: 'privacy terms agreed',
  Signature: 'an agreement signed',
}

/** Submit with AI, while Clavia reads the first message and before the request has a type:
 *  Building your request (proto:src/intake-ai.js requestTurn). */
export function buildWork(type: string | null): Work {
  return {
    title: 'Building your request',
    sub: 'From your message to legal',
    steps: [
      { label: 'Reading what you need' },
      // no placeholder word before the type is known (LB-610)
      { label: 'Working out the request type', meta: type || undefined },
      { label: `Checking what legal needs${type && WHAT[type] ? ` for ${WHAT[type]}` : ''}` },
    ],
  }
}

/** The line under Submit's title: "<number> · from <person>", as the prototype's rqSubmit says
 *  it. The number is known only once Create Request answers, so until then it is "from <person>". */
export const submitSub = (number: string | null, from: string | null) =>
  [number, from ? `from ${from}` : null].filter(Boolean).join(' · ') || undefined

/** Submit with AI's Submit: "Sending <title> to legal", then Creating the request (with its
 *  number once given), Drafting from the <template> template when the request starts from one,
 *  and Telling you where to follow it (proto:src/intake-ai.js rqSubmit). */
export function submitWork(r: { title: string | null; number: string | null; from: string | null; template: string | null }): Work {
  const steps: WorkStep[] = [{ label: 'Creating the request', meta: r.number || undefined }]
  if (r.template) steps.push({ label: `Drafting from the ${r.template} template`, meta: 'v1' })
  steps.push({ label: 'Telling you where to follow it' })
  return {
    title: `Sending ${r.title || 'your request'} to legal`,
    sub: submitSub(r.number, r.from),
    steps,
  }
}

/** The template a chat request starts from, read off the card's own "Starts from" row
 *  ("Our Mutual NDA template"), or null. */
export const templateOf = (startsFrom: string | null | undefined) => /^our (.+) template$/i.exec((startsFrom ?? '').trim())?.[1] ?? null
