// Area F — what the canned agent "knows": the standard sections of each contract type, the question sets
// Describe is given as worked examples (legal-template.describe-use-the-question-sets, section 3), how a file
// is read from its name, and the made-up Repository the Extract dialog picks from.
//
// CANNED: no model reads anything. The real agent replaces api/chat.ts and this file with it; nothing here is
// a rule of the product, only sample content shaped the way the book says a result looks.
import type { ContractType, TemplateBlock, TemplateField } from '@/clavia/data/templates'

/* ------------------------------------------------------------------ files */

export type ChatFileSource = 'computer' | 'repository' | 'sharepoint' | 'onedrive' | 'google-drive' | 'imanage' | 'dropbox' | 'box' | 'docusign'

export interface ChatFile {
  /** the file's own name, with its extension */
  name: string
  /** PDF, DOC or DOCX only (legal-template.describe-name-and-use-files.r.only-pdf-doc-docx) */
  kind?: 'pdf' | 'doc' | 'docx'
  source?: ChatFileSource
  /** a Repository document's id, when it came from the Repository */
  repositoryId?: string
  /** Upload: the name the person gave it in the dialog (legal-template.start-uploading.r.a-renamed-file-names-its-template) */
  label?: string
  /** when it was last changed (the newest file is followed: describe-name-and-use-files.r.several-files-follow-the-newest) */
  modified?: number
  /** the file itself, picked from the computer: it goes up with the chat's first message (LB-1556) */
  file?: File
}

export const fileKindOf = (name: string): ChatFile['kind'] => {
  const ext = /\.([a-z0-9]+)$/i.exec(name)?.[1]?.toLowerCase()
  return ext === 'pdf' || ext === 'doc' || ext === 'docx' ? ext : undefined
}

/** The words a refused file gets, as the Repository says them (start-uploading.t.wrong-file-type, .t.already-here). */
export function checkChatFiles<F extends { name: string }>(have: readonly F[], adding: readonly F[]): { kept: F[]; message?: string; messages: string[] } {
  const kept: F[] = []
  let bad = 0
  let dup = 0
  for (const f of adding) {
    if (!fileKindOf(f.name)) bad++
    else if ([...have, ...kept].some((x) => x.name === f.name)) dup++
    else kept.push(f)
  }
  // both show when both happen (proof.upload-dialog-refuses-wrong-types-and-second-copies)
  const messages = [
    ...(bad ? [bad === 1 ? 'Only PDF, DOC or DOCX files can be added' : `${bad} files weren't PDF, DOC or DOCX`] : []),
    ...(dup ? [dup === 1 ? 'That file is already here' : `${dup} files were already here`] : []),
  ]
  return { kept, message: messages[0], messages }
}

/** What a file is, read (CANNED) from its name, the way the prototype's tpnRead scripts it. */
export interface ReadFile {
  file: ChatFile
  /** the name without extension, version marks and "template" (upload-group-and-name.r.how-upload-names-a-template) */
  title: string
  type: ContractType
  kindLabel: string
  language: string
  jurisdiction: string
  /** the other party, read from "Northwind Ltd – MSA.pdf" */
  party: string
  shape: 'blank' | 'no-blanks' | 'filled'
  pdf: boolean
  scan: boolean
  tracked: boolean
  /** why it is left out, when it is */
  out?: 'not-a-contract' | 'password' | 'unreadable' | 'not-signed' | 'their-paper' | 'amendment' | 'gone'
  amendment?: boolean
}

const TYPE_WORDS: [RegExp, ContractType][] = [
  [/one[- ]?way|unilateral|supplier nda|recipient/i, 'one_way_nda'],
  [/\bnda\b|non[- ]disclosure|confidential/i, 'mutual_nda'],
  [/\bdpa\b|data processing/i, 'dpa'],
  [/\bsow\b|statement of work/i, 'sow'],
  [/order form/i, 'order_form'],
  [/non[- ]renewal/i, 'notice_of_non_renewal'],
  [/\bmsa\b|master services|services agreement|\bagreement\b/i, 'msa'],
]
export const TYPE_NAMES: Record<ContractType, string> = {
  mutual_nda: 'Mutual NDA',
  one_way_nda: 'One-way NDA',
  msa: 'MSA',
  dpa: 'DPA',
  sow: 'SOW',
  order_form: 'Order Form',
  notice_of_non_renewal: 'Notice of Non-renewal',
  other: 'Other',
}
/** the plural a step reads ("Read 12 signed NDAs") */
export const TYPE_PLURAL: Record<ContractType, string> = {
  mutual_nda: 'NDAs',
  one_way_nda: 'NDAs',
  msa: 'MSAs',
  dpa: 'DPAs',
  sow: 'SOWs',
  order_form: 'Order Forms',
  notice_of_non_renewal: 'notices',
  other: 'contracts',
}

export function typeFromWords(words: string): ContractType | undefined {
  // "agreement" alone takes the MSA set (describe-use-the-question-sets.r.an-agreement-with-no-clearer-kind-is-an-msa);
  // a kind outside the types (consulting, PoC, licence, reseller…) is not turned into one
  if (OUTSIDE_KIND.test(words)) return undefined
  return TYPE_WORDS.find(([re]) => re.test(words))?.[1]
}
export const OUTSIDE_KIND = /consult|\bpoc\b|proof of concept|licen[cs]|reseller|partner(ship)? agreement|employment|contractor|loan|lease|sponsorship|influencer|training data/i

export function languageFrom(words: string): string | undefined {
  if (/german|deutsch|\(de\)/i.test(words)) return 'German'
  if (/french|fran[cç]ais|\(fr\)/i.test(words)) return 'French'
  if (/spanish|espa[nñ]ol/i.test(words)) return 'Spanish'
  return undefined
}
/** The jurisdiction a text names; "us" in "for us" is never the United States (describe-use-the-question-sets.r.us-is-not-the-united-states). */
export function jurisdictionFrom(words: string): string | undefined {
  if (/germany|german law/i.test(words)) return 'Germany'
  if (/france|french law/i.test(words)) return 'France'
  if (/delaware/i.test(words)) return 'United States — Delaware'
  if (/new york/i.test(words)) return 'United States — New York'
  if (/india/i.test(words)) return 'India'
  if (/england|english law|\buk\b|united kingdom/i.test(words)) return 'United Kingdom — England and Wales'
  return undefined
}
/** The hosting region a text names, only from words that name it. */
export function hostingFrom(words: string): string | undefined {
  if (/\b(eu|european union|europe)\b/i.test(words)) return 'The European Union'
  if (/\b(united kingdom|britain)\b/i.test(words) || /\bUK\b/.test(words)) return 'The United Kingdom'
  if (namesTheUnitedStates(words)) return 'The United States'
  return undefined
}

/**
 * legal-template.describe-use-the-question-sets.r.us-is-not-the-united-states: The United States only from words
 * that name it ("United States", "USA", "America", "U.S.", "the US", "US-hosted"), never from the
 * word "us" in any case ("for us", "for US", "for Us").
 */
export function namesTheUnitedStates(words: string): boolean {
  if (/\b(united states|america|usa)\b/i.test(words)) return true
  if (/\bU\.S\.?(?![a-z])/i.test(words)) return true
  if (/\bthe\s+us\b/i.test(words)) return true
  // a hyphened "US-hosted" / "US-based" names it; "for US hosting" may be "for us", so it is asked instead
  return /\bUS-(hosted|based|only)\b/i.test(words)
}

export function readFile(file: ChatFile, mode: 'describe' | 'upload' | 'extract'): ReadFile {
  const base = (file.label ?? file.name).replace(/\.[a-z0-9]+$/i, '')
  const parts = base.split(/\s+[–-]\s+/)
  const party = parts.length > 1 ? parts[0]!.trim() : ''
  const words = base
  const type = typeFromWords(words) ?? 'other'
  const amendment = /amendment|side letter|renewal notice|addendum no/i.test(words)
  const title =
    base
      .replace(/^[^–-]+\s+[–-]\s+/, parts.length > 1 && mode !== 'upload' ? '' : '$&')
      .replace(/\s*[–-]\s*(our paper|standard terms|template|final|signed|executed)\b.*$/i, '')
      .replace(/\s*\((signed|executed|final|completed|scan(ned)?)\)/gi, '')
      .replace(/\s*\(?\b(template|final|blank|v\d+)\b\)?\s*$/i, '')
      .trim() || TYPE_NAMES[type]
  const filled = /signed|executed|final|completed|countersigned/i.test(words) || (mode !== 'upload' && !!party)
  const r: ReadFile = {
    file,
    title,
    type,
    kindLabel: type === 'other' ? (OUTSIDE_KIND.exec(words)?.[0] ?? 'contract') : TYPE_NAMES[type],
    language: languageFrom(words) ?? 'English',
    jurisdiction: jurisdictionFrom(words) ?? '',
    party,
    shape: filled ? 'filled' : /blank|template|\[|\{\{|_{3,}/i.test(words) ? 'blank' : 'no-blanks',
    pdf: /\.pdf$/i.test(file.name),
    scan: /scan/i.test(words),
    tracked: /tracked|redline|marked[- ]?up|markup/i.test(words),
    amendment,
  }
  if (/password|protected|locked|encrypted/i.test(words)) r.out = 'password'
  else if (/corrupt|broken|unreadable|damaged/i.test(words)) r.out = 'unreadable'
  else if (/memo|policy|guide|notes|minutes|pricing|deck/i.test(words) && !amendment) r.out = 'not-a-contract'
  else if (mode === 'extract' && /unsigned|not signed|draft|partly signed/i.test(words)) r.out = 'not-signed'
  else if (mode === 'extract' && /their paper|supplier paper|vendor form|procurement|their form/i.test(words)) r.out = 'their-paper'
  return r
}

/* ------------------------------------------------------------------ the made-up Repository (Extract's Add From) */

export interface RepositoryDoc {
  id: string
  name: string
  party: string
}
export const REPOSITORY_SAMPLE: RepositoryDoc[] = [
  { id: 'rep-northwind-msa', name: 'Northwind Ltd – MSA (signed).pdf', party: 'Northwind Ltd' },
  { id: 'rep-brightwell-msa', name: 'Brightwell plc – MSA (signed).pdf', party: 'Brightwell plc' },
  { id: 'rep-harbor-msa', name: 'Harbor Retail – MSA (signed).docx', party: 'Harbor Retail' },
  { id: 'rep-sentinel-dpa', name: 'Sentinel GmbH – DPA German (signed).pdf', party: 'Sentinel GmbH' },
  { id: 'rep-acme-nda', name: 'Acme Corp – NDA (signed).pdf', party: 'Acme Corp' },
]
/** The sample files a connected source's picker lists (SharePoint and the like). */
export const SOURCE_SAMPLE: Record<'upload' | 'describe' | 'extract', string[]> = {
  upload: ['Reseller Agreement – Standard Terms v3.docx', 'Mutual NDA template.docx', 'Data Processing Addendum blank.docx', 'Pricing memo.docx'],
  describe: ['Northwind Ltd – NDA (signed).pdf', 'Consulting agreement template.docx'],
  extract: ['Kestrel Ltd – MSA their paper.pdf', 'Acme Corp – MSA unsigned.pdf', 'Northwind Ltd – Amendment No. 1.pdf'],
}

/* ------------------------------------------------------------------ the standard sections of each type */

export interface LibField {
  name: string
  example: string
  /** group A (deal values: always a field) or B (positions: written in when given) — kinds-template-value-group */
  group: 'A' | 'B'
}
interface Lib {
  sections: { h: string; ps: string[] }[]
  fields: Record<string, LibField>
}

const SIGN = { h: 'Signatures', ps: ['Signed for us by {{our_signatory}} and for {{counterparty}} by {{their_signatory}}.'] }
const F_COMMON: Record<string, LibField> = {
  counterparty: { name: 'Counterparty', example: 'Northwind Ltd', group: 'A' },
  counterparty_address: { name: 'Counterparty address', example: '12 King Street, London', group: 'A' },
  effective_date: { name: 'Effective date', example: '1 March 2027', group: 'A' },
  our_signatory: { name: 'Our signatory', example: 'Roger Bennett', group: 'A' },
  their_signatory: { name: 'Their signatory', example: 'Ana Silva', group: 'A' },
  governing_law: { name: 'Governing law', example: 'England and Wales', group: 'B' },
}

export const LIBRARY: Record<ContractType, Lib> = {
  mutual_nda: {
    sections: [
      { h: 'Parties', ps: ['This Agreement is made on {{effective_date}} between us and {{counterparty}} of {{counterparty_address}}.'] },
      { h: 'Purpose', ps: ['Each party shares Confidential Information only for {{purpose}}.'] },
      { h: 'Confidential Information', ps: ['Confidential Information is all information one party gives the other, in any form, that is marked confidential or would reasonably be seen as confidential.'] },
      { h: 'Term', ps: ['Each party keeps the other’s Confidential Information confidential for {{confidentiality_period}}.'] },
      { h: 'Governing law', ps: ['This Agreement is governed by the laws of {{governing_law}}.'] },
      SIGN,
    ],
    fields: { ...F_COMMON, purpose: { name: 'Purpose', example: 'evaluating a partnership', group: 'A' }, confidentiality_period: { name: 'Confidentiality period', example: 'three years from each disclosure', group: 'B' } },
  },
  one_way_nda: {
    sections: [
      { h: 'Parties', ps: ['This Agreement is made on {{effective_date}} between us, the Discloser, and {{counterparty}}, the Recipient.'] },
      { h: 'Purpose', ps: ['The Discloser shares Confidential Information only for {{purpose}}.'] },
      { h: 'Obligations', ps: ['The Recipient keeps the Discloser’s Confidential Information confidential and uses it only for the Purpose.'] },
      { h: 'Term', ps: ['These obligations last for {{confidentiality_period}}.'] },
      { h: 'Governing law', ps: ['This Agreement is governed by the laws of {{governing_law}}.'] },
      SIGN,
    ],
    fields: { ...F_COMMON, purpose: { name: 'Purpose', example: 'a product demo', group: 'A' }, confidentiality_period: { name: 'Confidentiality period', example: 'five years', group: 'B' } },
  },
  msa: {
    sections: [
      { h: 'Parties', ps: ['This Agreement is made on {{effective_date}} between us and {{counterparty}} of {{counterparty_address}}.'] },
      { h: 'Services', ps: ['We provide the services set out in each order form or statement of work signed under this Agreement.'] },
      { h: 'Fees and payment', ps: ['The Customer pays {{fees}}. Invoices are payable within 30 days.'] },
      { h: 'Term and renewal', ps: ['This Agreement starts on the Effective date and runs for an initial term of 12 months. {{renewal}}'] },
      { h: 'Liability', ps: ['Each party’s total liability under this Agreement is capped at {{liability_cap}}.'] },
      { h: 'Governing law', ps: ['This Agreement is governed by the laws of {{governing_law}}.'] },
      SIGN,
    ],
    fields: {
      ...F_COMMON,
      fees: { name: 'Fees', example: '£48,000 a year', group: 'A' },
      renewal: { name: 'Renewal', example: 'It renews for 12 months unless either side gives notice.', group: 'B' },
      liability_cap: { name: 'Liability cap', example: 'the fees paid in the 12 months before the claim', group: 'B' },
    },
  },
  dpa: {
    sections: [
      { h: 'Parties', ps: ['This Addendum is made on {{effective_date}} between us and {{counterparty}}.'] },
      { h: 'Roles', ps: ['{{processor_role}}'] },
      { h: 'Processing', ps: ['The Processor processes personal data only on the Controller’s documented instructions.'] },
      { h: 'Hosting', ps: ['Personal data is hosted in {{hosting}}.'] },
      { h: 'Breach notice', ps: ['The Processor tells the Controller of a personal data breach {{breach_notice}}.'] },
      { h: 'Governing law', ps: ['This Addendum is governed by the laws of {{governing_law}}.'] },
      SIGN,
    ],
    fields: {
      ...F_COMMON,
      processor_role: { name: 'Roles', example: 'We are the Processor and the Customer is the Controller.', group: 'B' },
      hosting: { name: 'Hosting region', example: 'the European Union', group: 'B' },
      breach_notice: { name: 'Breach notice', example: 'within 48 hours', group: 'B' },
    },
  },
  sow: {
    sections: [
      { h: 'Parties', ps: ['This Statement of Work starts on {{sow_start}} between us and {{counterparty}}. {{sits_under}}'] },
      { h: 'Services and deliverables', ps: ['We provide {{services}} by {{end_date}}.'] },
      { h: 'Fees', ps: ['{{fee_model}}'] },
      { h: 'Acceptance', ps: ['{{acceptance}}'] },
      { h: 'Change orders', ps: ['Any change to scope needs a written change order signed by both sides. Invoices are payable within 30 days.'] },
      SIGN,
    ],
    fields: {
      ...F_COMMON,
      sow_start: { name: 'SoW start date', example: '1 April 2027', group: 'A' },
      end_date: { name: 'End date', example: '30 June 2027', group: 'A' },
      services: { name: 'Services and deliverables', example: 'a data migration', group: 'A' },
      sits_under: { name: 'Sits under', example: 'It sits under our master services agreement.', group: 'B' },
      fee_model: { name: 'Fees', example: 'Time and materials, invoiced monthly in arrears.', group: 'B' },
      acceptance: { name: 'Acceptance', example: 'Accepted unless rejected in writing within 10 business days.', group: 'B' },
    },
  },
  order_form: {
    sections: [
      { h: 'Customer', ps: ['Customer: {{counterparty}}, of {{counterparty_address}}. Start date: {{effective_date}}.'] },
      { h: 'Subscription', ps: ['The subscription covers {{products}} for {{seats}} users.'] },
      { h: 'Fees and billing', ps: ['Fees of {{fees}} are billed {{billing}}.'] },
      { h: 'Governing law', ps: ['This Order Form is governed by the laws of {{governing_law}}.'] },
      SIGN,
    ],
    fields: {
      ...F_COMMON,
      products: { name: 'Products', example: 'Clavia Enterprise', group: 'A' },
      seats: { name: 'Seats', example: '50', group: 'A' },
      fees: { name: 'Fees', example: '£24,000', group: 'A' },
      billing: { name: 'Billing', example: 'annually in advance', group: 'B' },
    },
  },
  notice_of_non_renewal: {
    sections: [
      { h: 'Notice', ps: ['We give notice that the agreement dated {{agreement_date}} with {{counterparty}} will not renew at the end of its current term on {{term_end}}.'] },
      { h: 'Delivery', ps: ['This notice is sent {{delivery}}.'] },
      { h: 'Signature', ps: ['Signed for us by {{our_signatory}}.'] },
    ],
    fields: {
      counterparty: F_COMMON.counterparty!,
      our_signatory: F_COMMON.our_signatory!,
      agreement_date: { name: 'Agreement date', example: '1 January 2025', group: 'A' },
      term_end: { name: 'Term end date', example: '31 December 2026', group: 'A' },
      delivery: { name: 'Delivery', example: 'by email and by post', group: 'B' },
    },
  },
  other: {
    sections: [
      { h: 'Parties', ps: ['This Agreement is made on {{effective_date}} between us and {{counterparty}}. {{other_side}}'] },
      { h: 'Scope', ps: ['{{scope}}'] },
      { h: 'Fees', ps: ['The fees are {{fees}}, payable within 30 days of invoice.'] },
      { h: 'Term', ps: ['This Agreement runs from the Effective date until {{end_date}}.'] },
      { h: 'Liability', ps: ['Each party’s total liability is capped at the fees paid in the 12 months before the claim.'] },
      { h: 'Governing law', ps: ['This Agreement is governed by the laws of {{governing_law}}.'] },
      SIGN,
    ],
    fields: {
      ...F_COMMON,
      scope: { name: 'Scope', example: 'the services described in Schedule 1', group: 'A' },
      fees: { name: 'Fees', example: '£12,000', group: 'A' },
      end_date: { name: 'End date', example: '31 December 2027', group: 'A' },
      other_side: { name: 'Other side', example: 'The wording protects us as the buyer.', group: 'B' },
    },
  },
}

/** The wording of a type with what is written in put in place of its blanks; the rest stay fields. */
export function compose(type: ContractType, written: Record<string, string>, sections = LIBRARY[type].sections): { blocks: TemplateBlock[]; fields: TemplateField[] } {
  const lib = LIBRARY[type]
  const blocks: TemplateBlock[] = []
  for (const s of sections) {
    blocks.push({ h: s.h })
    for (const p of s.ps) blocks.push({ p: p.replace(/\{\{(\w+)\}\}/g, (m, k: string) => written[k] ?? m).replace(/\s+$/, '') })
  }
  const used = new Set([...blocks.map((b) => ('h' in b ? b.h : b.p)).join('\n').matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]!))
  const fields = [...used].map((key) => ({ key, name: lib.fields[key]?.name ?? key, example: lib.fields[key]?.example ?? '' }))
  return { blocks, fields }
}

/* ------------------------------------------------------------------ the question sets (worked examples) */

export interface PositionOption {
  label: string
  recommended?: boolean
  /** what the answer writes into the wording; null leaves it a field */
  writes: string | null
}
export interface Position {
  id: string
  /** the field it fills */
  key: string
  question: string
  options: PositionOption[]
  /** direction or role questions are needed (describe-ask-the-questions.r.direction-questions-must-be-answered) */
  needed?: boolean
  /** the basis of the recommendation, written above the card (conv.template-drafting.r.the-basis-is-written-above-the-card) */
  basis?: string
}
const FIELD = { label: 'Leave it as a field', writes: null }
const LAW: Position = {
  id: 'governing-law',
  key: 'governing_law',
  question: 'Which law governs it?',
  options: [{ label: 'England and Wales', writes: 'England and Wales' }, { label: 'Delaware', writes: 'the State of Delaware' }, { label: 'New York', writes: 'the State of New York' }, FIELD],
}

export const QUESTION_SETS: Partial<Record<ContractType, Position[]>> = {
  mutual_nda: [
    {
      id: 'who-shares',
      key: '',
      question: 'Who shares confidential information?',
      needed: true,
      options: [{ label: 'Both sides', recommended: true, writes: 'both' }, { label: 'Only we do', writes: 'we' }, { label: 'Only they do', writes: 'they' }],
      basis: 'Both sides: what the ask describes — talks where each side shares.',
    },
    LAW,
    {
      id: 'confidentiality',
      key: 'confidentiality_period',
      question: 'How long does confidentiality last?',
      options: [{ label: 'Three years from each disclosure', recommended: true, writes: 'three years from each disclosure' }, { label: 'Two years', writes: 'two years' }, { label: 'Five years', writes: 'five years' }, FIELD],
      basis: 'Three years from each disclosure: what most of your signed NDAs agreed, and what 2 of 3 market samples use.',
    },
  ],
  one_way_nda: [
    { id: 'who-discloses', key: '', question: 'Which side shares confidential information?', needed: true, options: [{ label: 'We do', recommended: true, writes: 'we' }, { label: 'They do', writes: 'they' }], basis: 'We do: a one-way NDA is most often ours to protect.' },
    LAW,
    {
      id: 'confidentiality',
      key: 'confidentiality_period',
      question: 'How long does confidentiality last?',
      options: [{ label: 'Five years', recommended: true, writes: 'five years' }, { label: 'Three years from each disclosure', writes: 'three years from each disclosure' }, { label: 'Two years', writes: 'two years' }, FIELD],
      basis: 'Five years: what your published One-way NDA uses.',
    },
  ],
  msa: [
    {
      id: 'liability-cap',
      key: 'liability_cap',
      question: 'How is liability capped?',
      options: [{ label: 'Fees paid in the 12 months before the claim', recommended: true, writes: 'the fees paid in the 12 months before the claim' }, { label: 'Fees paid in the 24 months before', writes: 'the fees paid in the 24 months before the claim' }, FIELD],
      basis: '12 months of fees: what most of your signed MSAs agreed (8 of 12).',
    },
    LAW,
    {
      id: 'renewal',
      key: 'renewal',
      question: 'Does it renew on its own?',
      options: [{ label: 'Yes, for 12 months unless either side gives notice', recommended: true, writes: 'It renews for further 12 months unless either side gives 60 days’ notice.' }, { label: 'No, it ends at the end of the term', writes: 'It ends at the end of the initial term.' }, FIELD],
      basis: 'Renews for 12 months: market standard (3 of 4 samples).',
    },
  ],
  dpa: [
    {
      id: 'our-role',
      key: 'processor_role',
      question: 'Which side are we?',
      needed: true,
      options: [
        { label: 'The processor: we hold customers’ data', recommended: true, writes: 'We are the Processor and {{counterparty}} is the Controller.' },
        { label: 'The controller: a supplier holds ours', writes: 'We are the Controller and {{counterparty}} is the Processor.' },
      ],
      basis: 'The processor: your published DPA is written for customers’ data you hold.',
    },
    { id: 'hosting', key: 'hosting', question: 'Where is the data hosted?', options: [{ label: 'The European Union', writes: 'the European Union' }, { label: 'The United Kingdom', writes: 'the United Kingdom' }, { label: 'The United States', writes: 'the United States' }, FIELD] },
    {
      id: 'breach-notice',
      key: 'breach_notice',
      question: 'How soon do we tell them about a breach?',
      options: [{ label: 'Within 48 hours', recommended: true, writes: 'within 48 hours' }, { label: 'Within 72 hours', writes: 'within 72 hours' }, { label: 'Without undue delay', writes: 'without undue delay' }],
      basis: 'Within 48 hours: what your published DPA promises.',
    },
  ],
  sow: [
    {
      id: 'sits-under',
      key: 'sits_under',
      question: 'Which agreement does it sit under?',
      options: [{ label: 'Our master services agreement', recommended: true, writes: 'It sits under our master services agreement, which governs liability, IP and governing law.' }, { label: 'It stands alone', writes: 'It stands alone and carries its own liability, IP, warranty and governing law terms.' }],
      basis: 'Our master services agreement: you keep a published MSA.',
    },
    {
      id: 'fees',
      key: 'fee_model',
      question: 'How are the fees charged?',
      options: [{ label: 'Time and materials, invoiced monthly in arrears', recommended: true, writes: 'Fees are charged on time and materials, invoiced monthly in arrears.' }, { label: 'A fixed fee, invoiced at each milestone', writes: 'A fixed fee is invoiced at each milestone.' }, FIELD],
      basis: 'Time and materials: market standard for services work (3 of 4 samples).',
    },
    {
      id: 'acceptance',
      key: 'acceptance',
      question: 'How are deliverables accepted?',
      options: [{ label: 'Accepted unless rejected in writing within 10 business days', recommended: true, writes: 'Deliverables are accepted unless rejected in writing within 10 business days.' }, { label: 'Only on written sign-off', writes: 'Deliverables are accepted only on written sign-off.' }, FIELD],
      basis: '10 business days: market standard (2 of 3 samples).',
    },
  ],
  order_form: [
    {
      id: 'billing',
      key: 'billing',
      question: 'How are fees billed?',
      options: [{ label: 'Annually in advance', recommended: true, writes: 'annually in advance' }, { label: 'Quarterly in advance', writes: 'quarterly in advance' }, { label: 'Monthly in arrears', writes: 'monthly in arrears' }, FIELD],
      basis: 'Annually in advance: what your published Order Form uses.',
    },
    LAW,
  ],
  notice_of_non_renewal: [
    { id: 'delivery', key: 'delivery', question: 'How is the notice delivered?', options: [{ label: 'By email and by post', recommended: true, writes: 'by email and by post' }, { label: 'By post only', writes: 'by post only' }, { label: 'By email only', writes: 'by email only' }], basis: 'By email and by post: what your published notice says.' },
  ],
  other: [
    {
      id: 'other-side',
      key: 'other_side',
      question: 'Who is it with?',
      needed: true,
      options: [
        { label: 'Customers', writes: 'The wording protects us as the provider.' },
        { label: 'Suppliers', writes: 'The wording protects us as the buyer.' },
        { label: 'Partners', writes: 'The wording is balanced between partners.' },
        { label: 'Employees', writes: 'The wording protects us as the employer.' },
      ],
    },
    LAW,
  ],
}

/** The blanks a filled or signed file's values become (group A ticked, group B unticked: conv.template-drafting.r.what-becomes-a-field-is-decided-by-group). */
export function blanksFor(r: Pick<ReadFile, 'type' | 'party' | 'shape'>, others: string[] = []): { key: string; value: string; name: string; ticked: boolean; count: number; marked?: boolean; more?: string[] }[] {
  const lib = LIBRARY[r.type]
  const keys = Object.keys(lib.fields)
  return keys
    .filter((k) => k !== 'their_signatory')
    .map((key) => {
      const f = lib.fields[key]!
      const value = key === 'counterparty' && r.party ? r.party : f.example
      const marked = r.shape === 'blank' && f.group === 'A'
      return {
        key,
        value: marked ? `[${f.name}]` : value,
        name: f.name,
        ticked: f.group === 'A',
        count: key === 'counterparty' ? 3 : 1,
        marked,
        more: key === 'counterparty' && others.length ? others : undefined,
      }
    })
}

/* ------------------------------------------------------------------ a file's wording (Edit with Chat) */

/** The party a filled file names, read (CANNED) from its name: "Harbor MSA – signed.pdf" → "Harbor". */
export function partyOfFile(f: ReadFile): string {
  const base = (f.party || f.file.name.replace(/\.[a-z0-9]+$/i, '')).trim()
  const words = base.split(/\s+/)
  const at = words.findIndex((w) => !!typeFromWords(w) || /^(nda|dpa|msa|sow|signed|executed|final|agreement|order|template|blank|[–-])$/i.test(w))
  return (at > 0 ? words.slice(0, at) : words.slice(0, 1)).join(' ').trim()
}

/**
 * One clause of an attached file, as the file says it (CANNED: the agent reads the real file). The party the file
 * names is in it, so the caller turns it into a field (conv.template-drafting.r.never-keeps-deal-values).
 */
export function clauseOfFile(f: ReadFile, heading: string): string {
  const party = partyOfFile(f) || 'the Customer'
  const h = heading.toLowerCase()
  if (/terminat|\bterm\b|\bend\b/.test(h)) return `Either we or ${party} may end this Agreement on 60 days’ written notice to the other. Either side may end it at once if the other commits a material breach and does not put it right within 30 days.`
  if (/liab/.test(h)) return `Each party’s total liability to the other, including to ${party}, is capped at the fees paid in the 12 months before the claim.`
  if (/fee|pay/.test(h)) return `${party} pays the fees within 45 days of each invoice.`
  if (/confiden/.test(h)) return `Each party, including ${party}, keeps the other’s Confidential Information confidential for three years.`
  return `${heading ? heading[0]!.toUpperCase() + heading.slice(1) : heading}: as agreed between us and ${party} in writing.`
}
