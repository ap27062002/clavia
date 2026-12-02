// Submit with Clavia (the reference's intake-ai.js, with mxReadRequest from
// modules-work.js): a request built in a conversation. What you say is read
// for the kind of work, who it is with, the deal and the dates; the company
// is looked up on the register and the deal in Salesforce; Clavia asks one
// short question at a time for what is still missing; Submit sends it. A
// standard mutual NDA on our template needs no lawyer, and goes straight out.
import { COUNTERPARTIES, CONTACTS, DEALS, type Counterparty, type DocBlock, type IntakeRequest } from '@/clavia/data/intake'
import { wordingInUse, type Template } from '@/clavia/data/templates'
import type { TraceStep } from '@/clavia/chat/types'
import { signedInName } from '@/data/signedInName'

export const WHAT: Record<string, string> = {
  NDA: 'an NDA',
  'Contract review': 'a contract reviewed',
  Drafting: 'an agreement drafted',
  Advice: 'an answer to a question',
  Termination: 'an agreement ended',
  Privacy: 'privacy terms agreed',
  Signature: 'an agreement signed',
}
export const STARTS = ['We need an NDA with a new partner before we share the roadmap', 'Can legal review a customer’s redline of our MSA?', 'Stop a supplier contract from renewing']

type Company = Counterparty & { key: string; reg: string; regSay: string }
type Deal = { name: string; value: string; stage: string; close: string; owner: string }

export interface RequestDraft {
  type?: string
  title?: string
  titleAuto?: boolean
  counterparty?: string
  co?: Company
  deal?: string
  dealInfo?: Partial<Deal> & { name: string }
  noDeal?: boolean
  contact?: { name: string; role: string; email: string }
  team?: string
  urgent?: boolean
  due?: string
  dueSaid?: boolean
  ndaKind?: string
  purpose?: string
  paper?: 'ours' | 'theirs'
  files: string[]
  said: string[]
  asked: Record<string, boolean>
}
export const blankDraft = (): RequestDraft => ({ files: [], said: [], asked: {} })

const day = (n: number) => {
  const x = new Date()
  x.setDate(x.getDate() + n)
  x.setHours(17, 0, 0, 0)
  return x.toISOString()
}

/** What a message asks legal for: its kind, who with, the team, how urgent, when, and a title. */
export function readRequest(text: string, files: string[] = []) {
  const all = [text, ...files].join(' ')
  const low = all.toLowerCase()
  const type = /\b(nda|non-?disclosure|confidentiality agreement)\b/.test(low)
    ? 'NDA'
    : /\b(dpa|gdpr|privacy|personal data|data processing)\b/.test(low)
      ? 'Privacy'
      : /\b(terminate|termination|cancel|renew|renewal|notice)\b/.test(low)
        ? 'Termination'
        : /\b(sign|signature|signing|docusign)\b/.test(low)
          ? 'Signature'
          : /\b(review\w*|redline\w*|mark-?up|their paper|their changes|comments on|look over|check (?:the|their))\b/.test(low) || files.length
            ? 'Contract review'
            : /\b(draft\w*|order form|agreement for|contract for|reseller|sow|msa|prepar\w*)\b/.test(low)
              ? 'Drafting'
              : 'Advice'
  const who = /\b(?:with|for|from|on|to)\s+((?:[A-Z][\w&'.-]*)(?:\s+(?:[A-Z][\w&'.-]*|&|Ltd|Limited|Inc\.?|LLC|plc|GmbH|Corp\.?))*)(?:[’']s)?/.exec(text)
  const named = /\bthe\s+((?:[A-Z][\w&'.-]*\s+)+)(?:hosting\s+|supplier\s+|services\s+)?(?:renewal|contract|agreement|nda|dpa|order form|deal)\b/.exec(text)
  const cand = who && !/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|Today|Tomorrow|Legal|Clavia|Our|The|We|I)$/.test(who[1]!) ? who[1] : named?.[1]?.trim()
  const cp = cand ? cand.replace(/[’']s$/, '') : null
  const team = /\b(supplier|vendor|procure|purchas|buy)\w*/i.test(all)
    ? 'Procurement'
    : /\b(partner|reseller|channel)\w*/i.test(all)
      ? 'Partnerships'
      : /\b(website|marketing|logo|campaign|brand)\w*/i.test(all)
        ? 'Marketing'
        : /\b(hire|employ|contractor|offer letter)\w*/i.test(all)
          ? 'People'
          : 'Sales'
  const urgent = /\b(urgent|asap|as soon as possible|today|tonight|end of day|eod)\b/i.test(all)
  const wd = /\bby\s+(monday|tuesday|wednesday|thursday|friday)\b/i.exec(all)
  const inN = /\bin\s+(\d+)\s+(day|week)s?\b/i.exec(all)
  const due = /\b(today|tonight|eod|end of day)\b/i.test(all)
    ? day(0)
    : /\btomorrow\b/i.test(all)
      ? day(1)
      : inN
        ? day(Number(inN[1]) * (/week/i.test(inN[2]!) ? 7 : 1))
        : wd
          ? day((['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday'].indexOf(wd[1]!.toLowerCase()) - new Date().getDay() + 7) % 7 || 7)
          : day(urgent ? 1 : 5)
  const docM = /\b(supplier agreement|services agreement|master services agreement|msa|sow|statement of work|order form|reseller agreement|dpa|data processing addendum|nda|licen[cs]e agreement|agreement|contract)\b/i.exec(all)
  const doc = docM ? docM[1]!.replace(/^(msa|sow|dpa|nda)$/i, (m) => m.toUpperCase()).replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase()) : null
  const poss = cp ? `${cp}’s` : ''
  let title =
    cp && type === 'Contract review'
      ? `Review ${poss} ${doc ?? 'contract'}`
      : cp && type === 'NDA'
        ? `${cp} — NDA`
        : cp && type === 'Drafting'
          ? `Draft ${doc && !/^(agreement|contract)$/i.test(doc) ? `${/^[aeiou]/i.test(doc) ? 'an ' : 'a '}${doc}` : 'the agreement'} for ${cp}`
          : cp && type === 'Termination'
            ? `Stop the ${cp} ${doc ?? 'contract'} renewing`
            : cp && type === 'Privacy'
              ? `${poss} ${doc ?? 'privacy terms'}`
              : cp && type === 'Signature'
                ? `Signature: ${doc ?? 'agreement'}, ${cp}`
                : ''
  if (!title) {
    // a question keeps its own words, without the asking or the deadline
    const parts = text.split(/(?<=[.?!])\s|\n/)
    title = (parts.find((x) => /\?$/.test(x.trim())) ?? parts[0] ?? '')
      .replace(/^(hi|hey|hello)[^,]*,\s*/i, '')
      .replace(/^(can you|could you|please|we need( you)? to|i need( you)? to|we need|i need|need)\s+/i, '')
      .replace(/,?\s*\b(by (monday|tuesday|wednesday|thursday|friday|tomorrow|today|end of day)|asap|it is urgent|urgently)\b.*$/i, '')
      .trim()
  }
  if (!title && files[0]) title = `Review ${files[0].replace(/\.[a-z0-9]+$/i, '')}`
  title = title.length > 72 ? `${title.slice(0, 70).replace(/\s+\S*$/, '')}…` : title
  title = title ? title[0]!.toUpperCase() + title.slice(1).replace(/[.]$/, '') : 'New request'
  return { title, type, counterparty: cp, team, urgent, due }
}

/* who the counterparty is, from the register; the deal and their contact, from Salesforce */
function company(name: string): Company | null {
  const w = name.toLowerCase().split(/\s+/)[0]
  const key = Object.keys(COUNTERPARTIES).find((k) => k.toLowerCase().split(/\s+/)[0] === w)
  if (!key) return null
  const c = COUNTERPARTIES[key]!
  const uk = /England and Wales/.test(c.where ?? '')
  return { key, ...c, reg: uk ? 'Companies House' : 'Public registry', regSay: uk ? 'Companies House' : 'the public register' }
}
function dealFor(cpKey: string): Deal | null {
  const w = cpKey.toLowerCase().split(/\s+/)[0]!
  const name = Object.keys(DEALS).find((k) => k.toLowerCase().startsWith(w))
  return name ? { name, ...DEALS[name]! } : null
}

/** Reads a message into the draft. */
export function readInto(d: RequestDraft, text: string) {
  const got = readRequest(text, d.files)
  const said = /\b(today|tonight|eod|end of day|tomorrow|by (monday|tuesday|wednesday|thursday|friday)|in \d+ (day|week)s?|next week)\b/i.test(text)
  if (!d.type || d.type === 'Advice') d.type = got.type
  if (!d.counterparty && got.counterparty) d.counterparty = got.counterparty
  if (!d.counterparty) {
    const k = Object.keys(COUNTERPARTIES).find((k) => new RegExp(`\\b${k.split(/\s+/)[0]}\\b`, 'i').test(text))
    if (k) d.counterparty = k
  }
  if (!d.title || d.title === 'New request') {
    d.title = got.counterparty || !d.counterparty ? got.title : readRequest(`${text} with ${d.counterparty}`, d.files).title
    d.titleAuto = true
  }
  d.team ||= got.team
  if (got.urgent) d.urgent = true
  if (said) {
    d.due = /next week/i.test(text) ? day(7) : got.due
    d.dueSaid = true
  }
  if (/\bmutual\b/i.test(text)) d.ndaKind = 'Mutual'
  if (/their paper|their (own )?(draft|template)|on their/i.test(text)) d.paper = 'theirs'
  if (/our (template|paper|standard)/i.test(text)) d.paper = 'ours'
  const pm = /\bbefore (?:we|i) (share|show|send) ([^.,;]+)/i.exec(text) ?? /\bfor ([^.,;]*(?:talks|discussions|pilot|evaluation|partnership)[^.,;]*)/i.exec(text)
  if (pm && d.type === 'NDA' && !d.purpose)
    d.purpose = (pm[2] ? `Sharing ${pm[2]}` : pm[1]!)
      .replace(/\s+\b(next week|this week|tomorrow|today|by \w+|asap)\b.*$/i, '')
      .trim()
      .replace(/^\w/, (c) => c.toUpperCase())
  d.said.push(text)
}

/** The lookups: the register for who they are, Salesforce for the deal and the person. Returns the trace. */
export function lookUp(d: RequestDraft): TraceStep[] {
  if (!d.counterparty || d.co) return []
  const co = company(d.counterparty)
  const deal = co && dealFor(co.key)
  const contact = co && CONTACTS[co.key]
  const was = d.counterparty
  if (co) {
    d.co = co
    d.counterparty = co.key
    if (d.title && was && d.title.includes(was) && !d.title.includes(co.key)) d.title = d.title.replace(was, co.key)
    else if (d.titleAuto && !d.title?.includes(co.key)) d.title = readRequest(`${d.said.join(' ')} with ${co.key}`, d.files).title
  }
  if (deal) {
    d.deal = deal.name
    d.dealInfo = deal
  }
  if (contact) d.contact = contact
  return [
    {
      source: 'registry',
      query: co ? co.legal : d.counterparty,
      count: co ? co.reg : 'not found',
      rows: co ? [{ title: co.legal, meta: [co.kind, co.no].filter(Boolean).join(' · ') }, { title: co.addr ?? co.where ?? '', meta: 'Registered office' }] : [],
    },
    {
      source: 'salesforce',
      query: `open deals with ${co ? co.key : d.counterparty}`,
      count: deal ? '1 deal' : 'none',
      rows: [
        ...(deal ? [{ source: 'salesforce' as const, title: deal.name, meta: [deal.value !== '—' && deal.value, deal.stage].filter(Boolean).join(' · ') }] : []),
        ...(contact ? [{ source: 'salesforce' as const, title: contact.name, meta: contact.role }] : []),
      ],
    },
  ]
}

/* the one thing legal cannot start without: their document, when the work is on their paper */
export const needsDoc = (d: RequestDraft) => (d.type === 'Contract review' || d.type === 'Privacy' || d.paper === 'theirs') && !d.files.length
export const ready = (d: RequestDraft) => !!d.type && !needsDoc(d)
/* the one kind that needs no lawyer: a mutual NDA on our own template, found on the register */
export const selfServe = (d: RequestDraft) => d.type === 'NDA' && d.ndaKind === 'Mutual' && d.paper === 'ours' && !!d.co && d.co.reg !== 'You' && !d.files.length

const QUESTIONS: Record<string, (d: RequestDraft) => { ask: string; chips: string[] }> = {
  who: () => ({ ask: 'Who is it with? Optional, but the company name is enough for me to look up the rest.', chips: [...Object.keys(COUNTERPARTIES).slice(0, 3).map((k) => k.replace(/\s+(Ltd|LLC|plc|Inc\.?)$/, '')), 'Skip'] }),
  legal: (d) => ({ ask: `I could not find ${d.counterparty} in Salesforce or on the company register. If you know their full legal name and where they are registered, tell me; otherwise skip it.`, chips: ['Skip'] }),
  file: (d) => ({ ask: `Attach ${d.counterparty ? `${d.counterparty}’s` : 'their'} draft — it is the one thing legal needs before it can start. Drop it here or use Attach a file.`, chips: ['Attach a file'] }),
  ndaKind: () => ({ ask: 'Will both sides share confidential information, or only one? Optional — legal assumes mutual if you skip it.', chips: ['Both sides (mutual)', 'Only we share', 'Only they share', 'Skip'] }),
  purpose: () => ({ ask: 'What is the information being shared for? Optional; it goes into the NDA as the purpose.', chips: ['Partnership discussions', 'Evaluating their product', 'A possible investment', 'Skip'] }),
  paper: () => ({ ask: 'Should legal start from our template, or are we working on their paper?', chips: ['Our template', 'Their paper'] }),
  deal: () => ({ ask: 'Which deal is this for? Optional — I could not match one in Salesforce.', chips: [...Object.keys(DEALS).slice(0, 2), 'Not tied to a deal'] }),
  due: () => ({ ask: 'When do you need it by? Optional, but it sets the order legal works in.', chips: ['Tomorrow', 'In 3 days', 'Next week', 'No rush'] }),
}
export const question = (k: string, d: RequestDraft) => QUESTIONS[k]!(d)

/** The next thing worth asking, or null when nothing is missing. */
export function next(d: RequestDraft) {
  const a = d.asked
  const need = (k: string, cond: boolean) => cond && !a[k]
  if (needsDoc(d)) return 'file'
  if (d.type !== 'Advice') {
    if (need('who', !d.counterparty)) return 'who'
    if (need('legal', !!d.counterparty && !d.co)) return 'legal'
  }
  if (need('ndaKind', d.type === 'NDA' && !d.ndaKind)) return 'ndaKind'
  if (need('purpose', d.type === 'NDA' && !d.purpose)) return 'purpose'
  if (need('paper', (d.type === 'Drafting' || d.type === 'NDA') && !d.paper)) return 'paper'
  if (need('deal', !!d.counterparty && d.type !== 'Advice' && !d.deal)) return 'deal'
  if (need('due', !d.dueSaid)) return 'due'
  return null
}

/** Takes an answer to question `q`. */
export function answer(d: RequestDraft, q: string, text: string) {
  if (/^skip$/i.test(text.trim())) return
  if (q === 'who') d.counterparty = text.replace(/[.?!]$/, '').trim()
  else if (q === 'legal') d.co = { key: d.counterparty!, legal: text.split(/,| in | registered /i)[0]!.trim(), where: /(?:in|registered in)\s+(.+)$/i.exec(text)?.[1], reg: 'You', regSay: 'you' }
  else if (q === 'ndaKind') d.ndaKind = /both|mutual/i.test(text) ? 'Mutual' : /we share/i.test(text) ? 'One-way (we share)' : 'One-way (they share)'
  else if (q === 'purpose') d.purpose = text.replace(/[.]$/, '')
  else if (q === 'paper') d.paper = /their/i.test(text) ? 'theirs' : 'ours'
  else if (q === 'deal') {
    if (/not tied|no deal|none/i.test(text)) d.noDeal = true
    else {
      const k = Object.keys(DEALS).find((x) => x.toLowerCase() === text.toLowerCase()) ?? text
      d.deal = k
      d.dealInfo = DEALS[k] ? { name: k, ...DEALS[k] } : { name: k }
    }
  } else if (q === 'due') {
    d.dueSaid = true
    d.due = /tomorrow/i.test(text) ? day(1) : /3 days/i.test(text) ? day(3) : /next week/i.test(text) ? day(7) : /no rush/i.test(text) ? day(14) : readRequest(text).due
  }
}

/** "Got it: an NDA with Northwind Ltd. I filled in…" */
export function tell(d: RequestDraft) {
  const what = d.type ? `${WHAT[d.type] ?? 'help'}${d.counterparty ? ` with ${d.co?.legal ?? d.counterparty}` : ''}` : ''
  const found = [d.co && d.co.reg !== 'You' && `their registered details from ${d.co.regSay}`, d.dealInfo?.stage && 'the deal from Salesforce', d.contact && `${d.contact.name} as their contact`].filter(Boolean) as string[]
  return `${what ? `Got it: ${what}.` : 'Got it.'}${found.length ? ` I filled in ${found.join(', ').replace(/, ([^,]*)$/, ' and $1')}.` : ''}`
}

export const selfSay = (d: RequestDraft) =>
  `That is everything. This is a standard mutual NDA on our template, so it does not need to wait for legal: I can fill it in and send it to ${d.contact?.name ?? 'their contact'} and you for signature now. If anything about this deal is unusual, send it to legal instead.`

/* a template filled in, as a document's blocks; a blank still to fill is marked */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
export function draftBlocks(t: Template, vals: Record<string, string>): DocBlock[] {
  // documents are drafted from the last published version (legal-template.r.drafts-come-from-the-published-version)
  const w = wordingInUse(t) ?? { blocks: t.blocks, fields: t.fields }
  const label = (k: string) => w.fields.find((f) => f.key === k)?.name ?? k
  const txt = (s: string) => esc(s).replace(/\{\{([a-z0-9_]+)\}\}/gi, (_, k: string) => (vals[k] ? esc(vals[k]) : `<mark>[${esc(label(k))}]</mark>`))
  return [{ t: 'h1', v: esc(t.name) }, ...w.blocks.filter((b) => ('h' in b ? b.h : b.p).trim()).map((b): DocBlock => ('h' in b ? { t: 'h2', v: txt(b.h) } : { t: 'p', v: txt(b.p) }))]
}

const PIPE: Record<string, string[]> = {
  draft: ['Intake', 'Drafting', 'Negotiation', 'Signing', 'Signed'],
  review: ['Intake', 'Review', 'Negotiation', 'Signing', 'Signed'],
  advice: ['Intake', 'Research', 'Answered'],
  notice: ['Intake', 'Drafting', 'Notice Sent'],
  sign: ['Intake', 'Signing', 'Signed'],
}
/** The path a kind of work takes (the reference's MX_PIPE). */
export const stagesFor = (type: string, theirPaper: boolean) =>
  PIPE[type === 'Advice' ? 'advice' : type === 'Termination' ? 'notice' : type === 'Signature' ? 'sign' : type === 'Contract review' || theirPaper ? 'review' : 'draft']!

/** The request, made from a finished draft. */
/** The request, made from a finished draft; on our paper it starts with the template filled in, marked where still blank. */
export function makeRequest(d: RequestDraft, id: string, tpl?: Template): IntakeRequest {
  const now = new Date().toISOString()
  const cp = d.co?.key ?? d.counterparty ?? null
  // read once, so one request cannot be credited to two different names as it is built
  const who = signedInName()
  return {
    id,
    title: (d.title ?? 'New request').trim(),
    type: d.type ?? 'Advice',
    counterparty: cp,
    deal: d.deal ?? null,
    team: d.team ?? 'Sales',
    urgent: !!d.urgent,
    due: d.due ?? day(5),
    submitter: who,
    attorney: null,
    status: 'new',
    detail: d.said.join('\n\n'),
    updated: now,
    created: now,
    address: d.co?.addr ?? null,
    template: d.type === 'NDA' ? (/one-way/i.test(d.ndaKind ?? '') ? 'one-way-nda' : 'mutual-nda') : undefined,
    people: [
      { name: who, role: `Submitter · ${d.team ?? 'Sales'}`, side: 'business' },
      ...(d.contact ? [{ name: d.contact.name, role: d.contact.role, side: 'counterparty' as const, email: d.contact.email }] : []),
    ],
    documents: d.files.length
      ? d.files.map((f, i) => ({ id: `d${i + 1}`, title: f, versions: [{ name: 'Uploaded', by: who, when: now, file: f, note: `${f}, as uploaded. The text of an uploaded file is read in a later phase.` }] }))
      : tpl
        ? [{ id: 'd1', title: `${cp ?? 'Draft'} — ${tpl.name}.docx`, source: tpl.id, versions: [{ name: 'First draft', by: 'Clavia', when: now, file: `${cp ?? 'Draft'} — ${tpl.name}.docx`, blocks: draftBlocks(tpl, { counterparty: d.co?.legal ?? cp ?? '', counterparty_address: d.co?.addr ?? '', purpose: (d.purpose ?? '').replace(/^\w/, (c) => c.toLowerCase()) }) }] }]
        : [],
    activity: [{ who, ev: 'submit', what: 'asked for this in a chat with Clavia', when: now }, ...(tpl && !d.files.length ? [{ who: 'Clavia', ev: 'clavia', what: `drafted v1 from the ${tpl.name} template`, when: now, ref: { doc: 'd1', v: 1 } }] : [])],
    stages: stagesFor(d.type ?? 'Advice', d.paper === 'theirs'),
    stage: 0,
    comments: [],
  }
}

/** A standard NDA, filled in and sent for signature by Clavia: legal sees it resolved. */
export function makeSelfServe(d: RequestDraft, id: string, tpl: Template): IntakeRequest {
  const r = makeRequest(d, id)
  const now = r.created
  const who = d.contact?.name ?? 'their contact'
  // read once, as in makeRequest; `who` above is THEIR contact, this is the signed-in person
  const me = signedInName()
  const vals: Record<string, string> = {
    counterparty: d.co!.legal,
    counterparty_address: d.co!.addr ?? d.co!.where ?? '',
    effective_date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
    purpose: (d.purpose ?? 'discussing a possible partnership').replace(/^\w/, (c) => c.toLowerCase()),
    term_years: 'three years',
    governing_law: 'England and Wales',
    signatory: `${me}, General Counsel`,
  }
  const file = `${r.counterparty} — Mutual NDA.docx`
  r.documents = [{ id: 'd1', title: file, source: 'mutual-nda', versions: [{ name: 'Ready to sign', by: 'Clavia', when: now, file, blocks: draftBlocks(tpl, vals), note: 'Our Mutual NDA template, every field filled in, nothing changed' }] }]
  r.status = 'progress'
  r.stage = Math.max(0, r.stages.indexOf('Signing'))
  r.activity = [
    { who: me, ev: 'submit', what: 'asked for this in a chat with Clavia', when: now },
    { who: 'Clavia', ev: 'clavia', what: 'filled in the Mutual NDA template', when: now, ref: { doc: 'd1', v: 1 } },
    { who: 'Clavia', ev: 'clavia', what: 'checked it against the NDA playbook: standard terms, nothing changed', when: now },
    { who: 'Clavia', ev: 'clavia', what: `sent it for signature to ${who} and ${me}`, when: now, ref: { doc: 'd1', v: 1 } },
  ]
  return r
}

/** The next free request number. */
export const nextId = (ids: string[]) => `RQ-${Math.max(1037, ...ids.map((x) => Number(x.split('-')[1]) || 0)) + 1}`

/** Which of our templates a draft starts from, when it is on our paper (the reference's mxTemplateFor). */
export function templateIdFor(d: RequestDraft) {
  if (d.paper === 'theirs' || d.files.length) return null
  const text = `${d.title ?? ''} ${d.said.join(' ')}`
  if (d.type === 'NDA') return /one-?way/i.test(`${text} ${d.ndaKind ?? ''}`) ? 'one-way-nda' : 'mutual-nda'
  if (d.type === 'Termination') return 'non-renewal'
  if (d.type === 'Drafting') return /order form|seats/i.test(text) ? 'order-form' : /reseller|resell/i.test(text) ? 'reseller' : 'msa-short'
  if (d.type === 'Privacy') return 'dpa'
  return null
}
