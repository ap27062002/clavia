// SAMPLE DATA for Review Tables (LB-1986, parent LB-1985). There is NO backend: the Review Tables
// UI is built with its store hard coded in the app (decided by Harshal Kotti, 2 Dec 2026), so this
// module stands in for the store the whole feature reads and writes. Everything here is made up.
//
// Where it comes from: the Review tables design of 2 Dec 2026
// (prototype/review-tables/review-tables.html, the array `RT` on the list) for the six tables, their
// owners and their counts; the people are the design's own sample people. Two of the design's words
// are NOT copied, because the PM's words beat the prototype: its source word "Vault" reads Repository
// (dec.2026-12-02.repository-is-import-only-and-the-vault-is-later), and a table's sources are the
// book's own kind names (Uploaded, Repository, SharePoint, Google Drive, OneDrive, Dropbox), never the
// design's free words ("Data room", "Supplier folder") and never "Mixed"
// (legal-review-table.r.the-source-column-lists-every-way).
//
// `SAMPLE_TABLES` and `createSampleStore()` are the data; the shape of every collection the later
// tickets need (rows, columns, answers, comments, history, instructions, templates, shares, readings,
// chat replies) is declared here so app/src/data/reviewTables.ts can serve every read and write from
// one in-memory store.

/** Every word in this file is made up. Anything shown from here is sample data. */
export const SAMPLE_DATA = true

export type ReviewTableStatus = 'active' | 'archived'

/** The book's own kind names for how a table's documents came in (kinds-legal-review-source). */
export const REVIEW_TABLE_SOURCES = [
  'Uploaded',
  'Repository',
  'SharePoint',
  'Google Drive',
  'OneDrive',
  'Dropbox',
] as const
export type ReviewTableSource = (typeof REVIEW_TABLE_SOURCES)[number]

/** The five roles a person may have on a table (feat.review-table-access.scope.roles). */
export type ReviewTableRole = 'owner' | 'edit' | 'review' | 'view' | 'legal-admin'

export interface ReviewTablePerson {
  id: string
  /** The sample person's name. */
  name: string
  email: string
  /** The initials a face shows. */
  ini: string
  /** Their job, as the design prints it beside a name. */
  title: string
  /** A Legal Admin is on every table without being shared with (legal-review-table.r.a-legal-admin-is-on-every-table). */
  legalAdmin?: boolean
}

export interface ReviewTableColumn {
  id: string
  tableId: string
  name: string
  question: string
  type: 'text' | 'single' | 'multi' | 'yes-no' | 'date' | 'number' | 'currency'
}

export interface ReviewTableRow {
  id: string
  tableId: string
  documentId: string
}

export interface ReviewTableDocument {
  id: string
  tableId: string
  name: string
  /** How this one document came in (legal-review-row.f.source). */
  source: ReviewTableSource
}

export interface ReviewTableAnswer {
  id: string
  tableId: string
  rowId: string
  columnId: string
  value: string
  verified: boolean
  flagged: boolean
}

export interface ReviewTableComment {
  id: string
  tableId: string
  rowId: string
  columnId: string
  authorId: string
  body: string
  at: string
  resolved?: boolean
}

export interface ReviewTableHistoryRow {
  id: string
  tableId: string
  actorId: string
  what: string
  at: string
}

export interface ReviewTableInstruction {
  id: string
  tableId: string
  text: string
}

export interface ReviewTableTemplate {
  id: string
  name: string
  fields: { name: string; question: string; type: ReviewTableColumn['type'] }[]
}

/** One person's role on one table. The owner's comes from the table itself (legal-review-table.c.is-owner). */
export interface ReviewTableShare {
  tableId: string
  personId: string
  role: Exclude<ReviewTableRole, 'owner' | 'legal-admin'>
}

/** The sample's own grants, which may also name a shared-only role. */
export interface ReviewTableGrant {
  tableId: string
  personId: string
  role: ReviewTableRole
}

export interface ReviewTableReading {
  id: string
  tableId: string
  status: 'running' | 'stopped' | 'done'
  done: number
  total: number
}

export interface ReviewTableRecord {
  id: string
  name: string
  status: ReviewTableStatus
  /** The owner's person id. The owner never changes (legal-review-table.r.the-owner-never-changes). */
  ownerId: string
  documents: number
  /** Every way the table's documents were brought in, in the order first used. */
  sources: ReviewTableSource[]
  /** ISO instant; the list's default sort is Last updated, newest first. */
  lastUpdated: string
  /** The N new mark beside the name; 0 draws no mark. */
  newCount: number
}

/* ── the chat beside a table (feat.review-table-chat) ─────────────────────── */

/**
 * The counts the intro turn says. They are the prototype's own sample numbers, kept whole (the
 * design's accepted sample data), so a person sees the table the design shows; every other read of
 * the chat — the columns it gains, the documents it syncs, the reading it draws — comes from the
 * store itself.
 */
export const SAMPLE_CHAT_COUNTS = {
  documents: 59,
  columns: 7,
  verified: 1,
  needReview: 65,
  flagged: 1,
  newDocuments: 3,
} as const

/** One cited document in an answer: the underlined words and the document they open. */
export interface ChatCitation {
  text: string
  documentId: string
}

/** One piece of an answer's words: plain text, or a cited document inside them. */
export type ChatSeg = string | ChatCitation

/** The words of one answer: paragraphs of plain text and cited documents, in order. */
export type ChatBody = ChatSeg[][]

/**
 * A card a turn waits on (kind.review-table-card): the offer card (Add a <name> column?) and the
 * confirm card (Add N documents to <table>?). Both are drawn as part 1's question card is.
 */
export interface ChatCard {
  id: 'add-a-column' | 'add-documents'
  question: string
  /** the offer card's column name and prompt, both editable (…offer-from-a-question.r.a-typed-question…) */
  name?: string
  prompt?: string
  options: { label: string; recommended?: boolean }[]
}

/** The change an answer makes on the table (kind.review-chat-change). */
export type ChatEffect =
  | { kind: 'add-column'; name: string; question: string }
  | { kind: 'sync'; documents: number }

/** One fixed sample answer in a table's chat (feat.review-table-chat-answers). */
export interface ChatAnswer {
  /** the step line above the words, in kinds-review-thoughts-step's words */
  step: string
  body: ChatBody
  /** the one action button under the words, such as Start review */
  action?: string
  /** up to 3 suggestions, under the latest answer only (legal-review-chat.offer-suggestions) */
  suggestions: string[]
  /** the change this answer makes on the table */
  effect?: ChatEffect
  /** the card this answer waits on */
  card?: ChatCard
  /** the answer waits for a reading that is running (…r.answer-column-still-being-read-some) */
  waitsForReading?: boolean
  /** the first-open intro turn: its words are drawn from the table's own counts */
  intro?: boolean
}

/** One turn of a table's chat, oldest first. */
export interface ChatTurn {
  id: string
  who: 'me' | 'clavia'
  /** a person's message */
  text?: string
  /** Clavia's fixed sample answer */
  answer?: ChatAnswer
}

/** What the chat's intro turn says about a table; a chat change moves it. */
export interface ReviewTableChatCounts {
  documents: number
  columns: number
  verified: number
  needReview: number
  flagged: number
  newDocuments: number
}

/** One document a citation opens, with the passage it highlights. */
export interface ChatDocument {
  id: string
  name: string
  /** the column · source line over the document */
  column: string
  source: string
  paragraphs: string[]
  /** which paragraph the cited passage sits in, 0-based */
  highlight: number
  /** the words inside that paragraph to highlight */
  passage: string
}

const cite = (text: string, documentId: string): ChatCitation => ({ text, documentId })

/** The documents the sample citations open, with the passage each one highlights. */
export const SAMPLE_CHAT_DOCUMENTS: ChatDocument[] = [
  {
    id: 'n6',
    name: 'Silverline Payroll – Master Agreement 5',
    column: 'Change of control',
    source: 'p. 20, §22.4',
    paragraphs: [
      'This Agreement may be terminated only under this clause 16. Neither party may terminate for convenience.',
      'Each party shall perform its obligations with reasonable skill and care and in accordance with good industry practice.',
      'The Supplier shall not undergo a Change of Control without the Customer’s prior written consent.',
      'Each party shall perform its obligations with reasonable skill and care and in accordance with good industry practice.',
      'At the fees in Schedule 3, the limit in clause 14.2 comes to £964,000.',
    ],
    highlight: 2,
    passage: 'shall not undergo a Change of Control without the Customer’s prior written consent',
  },
  {
    id: 'n9',
    name: 'Dunmore Electrical – Master Agreement 5',
    column: 'Change of control',
    source: 'p. 41, §22.4',
    paragraphs: [
      'The Supplier shall not undergo a Change of Control without the Customer’s prior written consent.',
      'Notices must be in writing and delivered by hand, by courier or by email to the addresses set out in the Order Form.',
    ],
    highlight: 0,
    passage: 'without the Customer’s prior written consent',
  },
  {
    id: 'n38',
    name: 'Blackwater Data Centres – Master Agreement',
    column: 'Change of control',
    source: 'p. 27, §22.4',
    paragraphs: [
      'The Customer may give notice of a Change of Control to the Supplier, and the Supplier shall confirm in writing that it will continue to perform.',
      'The Supplier shall not undergo a Change of Control without the Customer’s prior written consent.',
    ],
    highlight: 1,
    passage: 'prior written consent',
  },
  {
    id: 'n4',
    name: 'Garnet Cloud – Master Agreement',
    column: 'Change of control',
    source: 'p. 35, §22.4',
    paragraphs: [
      'Clause 22.4 asks only for notice: the Supplier shall give the Customer notice of a Change of Control within 30 days.',
      'Schedule 2 reads differently: a Change of Control requires the Customer’s prior written consent.',
    ],
    highlight: 1,
    passage: 'requires the Customer’s prior written consent',
  },
  {
    id: 'n8',
    name: 'Fairholt Engineering – Master Agreement 6',
    column: 'Exit without cause',
    source: 'p. 35, §16.2',
    paragraphs: [
      'Either party may end this Agreement without cause on 90 days’ written notice.',
      'The Supplier shall keep insurance of not less than £5,000,000 per occurrence.',
    ],
    highlight: 0,
    passage: 'may end this Agreement without cause on 90 days’ written notice',
  },
  {
    id: 'n31',
    name: 'Westbrook Energy – Master Agreement',
    column: 'Exit without cause',
    source: 'p. 31, §16.2',
    paragraphs: [
      'Either party may end this Agreement without cause on 60 days’ written notice.',
      'This Agreement is governed by the laws of England and Wales.',
    ],
    highlight: 0,
    passage: 'may end this Agreement without cause on 60 days’ written notice',
  },
]

/**
 * The fixed sample answers of the table's chat, by id. Which one a message gets is the store's own
 * matching (feat.review-table-chat.scope.message-order), and the words are the design's, with the
 * book's own corrections: Stop stands on the reading row, and no line promises table versions.
 */
export const SAMPLE_CHAT_ANSWERS: Record<string, ChatAnswer> = {
  intro: {
    step: 'Read the review table',
    // the counts sentence is drawn from the table's own counts (SAMPLE_CHAT_COUNTS, moved by a change)
    body: [
      [
        'The table is open beside this chat: {documents} documents and {columns} columns. {verified} {verifiedIsOne} verified, {needReview} need review and {flagged} {flaggedIsOne} flagged.',
      ],
      [
        '{newDocuments} new documents arrived in the data room since the last sync. Syncing reads only those, and keeps every verified answer as it is.',
      ],
      ['Ask about what the table shows, or tell me to add, change or remove a column.'],
    ],
    suggestions: [
      'Which contracts need consent on a change of control?',
      'Sync the 3 new documents',
      'Add a column for termination for convenience',
    ],
    intro: true,
  },
  'table-read': {
    step: 'Read the review table',
    body: [
      [
        'I looked across all ',
        '59',
        ' rows. Most agreements can’t be ended without cause. Only 9 let either party walk away, such as ',
        cite('Fairholt Engineering', 'n8'),
        ' and ',
        cite('Westbrook Energy', 'n31'),
        '.',
      ],
      ['Ask me to add a column if you want this tracked in the table.'],
    ],
    suggestions: ['Which contracts need consent on a change of control?'],
  },
  'change-of-control': {
    step: 'Read 59 documents',
    body: [
      [
        '14 agreements need the customer’s consent before a change of control, including ',
        cite('Silverline Payroll', 'n6'),
        ', ',
        cite('Dunmore Electrical', 'n9'),
        ' and ',
        cite('Blackwater Data Centres', 'n38'),
        '. The other 45 need notice only.',
      ],
      [
        'Garnet Cloud is not settled yet. ',
        cite('Clause 22.4', 'n4'),
        ' asks only for notice, but Schedule 2 reads differently. A lawyer still needs to choose between the two readings.',
      ],
    ],
    suggestions: ['What still needs review?', 'Add a column for termination for convenience'],
  },
  review: {
    step: 'Read the review table',
    body: [
      [
        '65 answers need review. The one that matters most for the deal is Garnet Cloud: ',
        cite('clause 22.4 says notice only', 'n4'),
        ', but ',
        cite('Schedule 2 reads differently', 'n4'),
        '.',
      ],
      ['Three are assigned to you, so they come first.'],
    ],
    action: 'Start review',
    suggestions: [],
  },
  'add-column': {
    step: 'Added a column',
    body: [
      [
        'Added ',
        'Termination for convenience',
        ', asking: “Can either party end the agreement without cause, and on what notice?”',
      ],
      ['It is filling in row by row on the right. Check two or three answers before you rely on the column.'],
    ],
    suggestions: ['What still needs review?'],
    effect: {
      kind: 'add-column',
      name: 'Termination for convenience',
      question: 'Can either party end the agreement without cause, and on what notice?',
    },
  },
  sync: {
    step: 'Synced the data room',
    body: [
      [
        'Syncing 3 new documents now. They appear at the bottom of the table and every column runs on them. Verified answers on the other rows stay as they are.',
      ],
    ],
    suggestions: ['Which contracts need consent on a change of control?'],
    effect: { kind: 'sync', documents: 3 },
  },
  'confirm-add': {
    // adds documents by name: the confirm card first (kind.review-chat-change.adds-documents-by-name)
    step: 'Read the review table',
    body: [['I found 3 documents. Adding them reads every column on them and keeps every verified answer as it is.']],
    suggestions: [],
    card: {
      id: 'add-documents',
      question: 'Add 3 documents to Northwind acquisition: material contracts?',
      options: [
        { label: 'Add 3 documents', recommended: true },
        { label: 'Cancel' },
      ],
    },
  },
  'offer-card': {
    step: 'Read the review table',
    body: [['No column of the table answers that. I can add one and read every document.']],
    suggestions: [],
    card: {
      id: 'add-a-column',
      question: 'Add a Non-compete column?',
      name: 'Non-compete',
      prompt: 'Which of these have a non-compete?',
      options: [
        { label: 'Add column', recommended: true },
        { label: 'Not now' },
      ],
    },
  },
  'confirm-sync': {
    step: 'Read the review table',
    body: [['3 new documents arrived in the data room since the last sync. Syncing reads only those, and keeps every verified answer as it is.']],
    suggestions: [],
    card: {
      id: 'add-documents',
      question: 'Add 3 documents to Northwind acquisition: material contracts?',
      options: [
        { label: 'Add 3 documents', recommended: true },
        { label: 'Cancel' },
      ],
    },
  },
  'reading-them-now': {
    step: 'Read the review table',
    body: [['Reading them now, then answering.']],
    suggestions: [],
    waitsForReading: true,
  },
}

/* ── people ───────────────────────────────────────────────────────────────── */

export const SAMPLE_PEOPLE: ReviewTablePerson[] = [
  { id: 'roger', name: 'Roger Bennett', email: 'roger.bennett@ostrander.co', ini: 'RB', title: 'Head of legal', legalAdmin: true },
  { id: 'matt', name: 'Matt Rivera', email: 'matt.rivera@ostrander.co', ini: 'MR', title: 'Commercial counsel' },
  { id: 'grace', name: 'Grace Coleman', email: 'grace.coleman@ostrander.co', ini: 'GC', title: 'Senior counsel' },
  { id: 'priya', name: 'Priya Shah', email: 'priya.shah@ostrander.co', ini: 'PS', title: 'Procurement' },
]

/**
 * Who is looking at the sample store: a Legal Admin, so the list shows every table and every row
 * menu item, as the design draws it (legal-review-table.r.a-legal-admin-sees-every-table).
 */
export const SAMPLE_ME_ID = 'roger'

export const SAMPLE_CURRENT_USER: ReviewTablePerson = SAMPLE_PEOPLE.find((p) => p.id === SAMPLE_ME_ID)!

/* ── the six tables the design draws ──────────────────────────────────────── */

export const SAMPLE_TABLES: ReviewTableRecord[] = [
  {
    id: 'rt-northwind',
    name: 'Northwind acquisition: material contracts',
    status: 'active',
    ownerId: 'roger',
    documents: 11,
    sources: ['Repository', 'SharePoint'],
    lastUpdated: '2026-12-02T14:05:00Z',
    newCount: 3,
  },
  {
    id: 'rt-supplier',
    name: 'Supplier renewals: next two quarters',
    status: 'active',
    ownerId: 'matt',
    documents: 11,
    sources: ['SharePoint'],
    lastUpdated: '2026-11-06T09:00:00Z',
    newCount: 0,
  },
  {
    id: 'rt-dpas',
    name: 'Customer DPAs: breach notice and audits',
    status: 'archived',
    ownerId: 'roger',
    documents: 4,
    sources: ['Repository'],
    lastUpdated: '2026-11-12T11:30:00Z',
    newCount: 0,
  },
  {
    id: 'rt-ndas',
    name: 'Signed NDAs: FY26',
    status: 'active',
    ownerId: 'grace',
    documents: 5,
    sources: ['Uploaded'],
    lastUpdated: '2026-10-28T16:20:00Z',
    newCount: 0,
  },
  {
    id: 'rt-leases',
    name: 'Office leases: breaks and renewals',
    status: 'archived',
    ownerId: 'matt',
    documents: 4,
    sources: ['Uploaded'],
    lastUpdated: '2026-10-21T08:45:00Z',
    newCount: 0,
  },
  {
    id: 'rt-acme',
    name: 'Acme MSA: what each turn changed',
    status: 'archived',
    ownerId: 'grace',
    documents: 3,
    sources: ['Uploaded', 'Google Drive'],
    lastUpdated: '2026-10-01T13:10:00Z',
    newCount: 0,
  },
]

/**
 * What the sample people are on each table, besides the owner (which the table itself holds) and
 * a Legal Admin (who is on every table) — legal-review-table.c.may-see.
 */
export const SAMPLE_ROLES: ReviewTableShare[] = [
  { tableId: 'rt-supplier', personId: 'roger', role: 'edit' },
  { tableId: 'rt-ndas', personId: 'roger', role: 'review' },
  { tableId: 'rt-leases', personId: 'grace', role: 'view' },
]

/**
 * The four templates the design's picker draws, each with six fields, as the design has them
 * (prototype/review-tables/review-tables.html, `TPLS`). Sample data, as every name here is
 * (screen.review-template-picker.template: one per template the person sees).
 */
export const SAMPLE_TEMPLATES: ReviewTableTemplate[] = [
  {
    id: 'tpl-renewals',
    name: 'Renewal basics',
    fields: [
      { name: 'Expiry', question: 'When does the current term end?', type: 'date' },
      { name: 'Auto-renewal', question: 'Does it renew on its own, and on how much notice?', type: 'text' },
      { name: 'Notice period', question: 'How much notice is needed to stop a renewal?', type: 'text' },
      { name: 'Price increases', question: 'Can the price go up at renewal?', type: 'text' },
      { name: 'Termination for convenience', question: 'Can either side end it early without cause?', type: 'text' },
      { name: 'Renewal owner', question: 'Who on our side owns the renewal?', type: 'text' },
    ],
  },
  {
    id: 'tpl-supplier',
    name: 'Supplier basics',
    fields: [
      { name: 'Liability cap', question: 'What is the cap on the supplier’s liability?', type: 'text' },
      { name: 'Indemnities', question: 'What does the supplier indemnify us for?', type: 'text' },
      { name: 'Service levels', question: 'What service levels apply, and what are the credits?', type: 'text' },
      { name: 'Data protection', question: 'Is there a DPA or equivalent terms?', type: 'yes-no' },
      { name: 'Subcontracting', question: 'Can the supplier subcontract, and on what terms?', type: 'text' },
      { name: 'Insurance', question: 'What insurance must the supplier carry?', type: 'text' },
    ],
  },
  {
    id: 'tpl-control',
    name: 'Change of control',
    fields: [
      { name: 'Change of control', question: 'What happens to this agreement if the company is acquired?', type: 'single' },
      { name: 'Assignment', question: 'Can the agreement be assigned without consent?', type: 'text' },
      { name: 'Consent needed', question: 'Is the other side’s consent needed for a change of control?', type: 'yes-no' },
      { name: 'Notice of change', question: 'Who must be told about a change of control, and when?', type: 'text' },
      { name: 'Termination right', question: 'Does a change of control let either side end it?', type: 'text' },
    ],
  },
  {
    id: 'tpl-basics',
    name: 'Contract basics',
    fields: [
      { name: 'Counterparty', question: 'Who is the other party?', type: 'text' },
      { name: 'Agreement type', question: 'What kind of agreement is this?', type: 'single' },
      { name: 'Effective date', question: 'When does the agreement start?', type: 'date' },
      { name: 'Governing law', question: 'Which law governs the agreement?', type: 'text' },
      { name: 'Liability cap', question: 'What is the cap on liability?', type: 'text' },
      { name: 'Signed', question: 'Is the agreement signed by both sides?', type: 'yes-no' },
    ],
  },
]

/** One document a start reads, as the design draws its rows: name, pages and the date it was signed. */
export interface SampleStartDocument {
  id: string
  name: string
  /** Where it was found, for the question-first flow's line and rows. */
  where: string
  pages: number
  signedOn: string
}

/** The six documents the Create page's start reads (the design's `TDOCS`). Sample data. */
export const SAMPLE_START_DOCUMENTS: SampleStartDocument[] = [
  { id: 's1', name: 'Brightwell Systems — Supplier Agreement', where: 'Supplier contracts', pages: 14, signedOn: '3 Mar 2025' },
  { id: 's2', name: 'Halden Freight — Logistics Services Agreement', where: 'Supplier contracts', pages: 11, signedOn: '18 Jun 2024' },
  { id: 's3', name: 'Kestrel Data — Hosting Agreement', where: 'Supplier contracts', pages: 9, signedOn: '1 Oct 2025' },
  { id: 's4', name: 'Orion Health — Data Services Agreement', where: 'Supplier contracts', pages: 16, signedOn: '12 Jan 2026' },
  { id: 's5', name: 'Pinecrest — Staffing Agreement', where: 'Supplier contracts', pages: 8, signedOn: '27 Aug 2025' },
  { id: 's6', name: 'Calder Analytics — Analytics Subscription', where: 'Supplier contracts', pages: 7, signedOn: '5 May 2025' },
]

/** The six NDAs the question-first start finds (the design's `DOCS`). Sample data. */
export const SAMPLE_QUESTION_DOCUMENTS: SampleStartDocument[] = [
  { id: 'd1', name: 'Mutual NDA – Birch Labs', where: 'Signed NDAs: FY26', pages: 9, signedOn: '14 Jan 2025' },
  { id: 'd2', name: 'Mutual NDA – Halden Freight', where: 'Signed NDAs: FY26', pages: 7, signedOn: '2 Feb 2025' },
  { id: 'd3', name: 'One-way NDA – Kestrel Data', where: 'Signed NDAs: FY26', pages: 6, signedOn: '20 Feb 2025' },
  { id: 'd4', name: 'Mutual NDA – Gulf Systems', where: 'Signed NDAs: FY26', pages: 8, signedOn: '19 Nov 2026' },
  { id: 'd5', name: 'Mutual NDA – Orion Health', where: 'Customer DPAs', pages: 10, signedOn: '30 Jun 2025' },
  { id: 'd6', name: 'One-way NDA – Calder Analytics', where: 'Signed NDAs: FY26', pages: 5, signedOn: '1 Mar 2025' },
]

/** A column the question-first start proposes, before the table exists. */
export interface SampleProposedColumn {
  key: string
  name: string
  question: string
  type: ReviewTableColumn['type']
}

/** The columns every question's table starts from (the design's `BASE`). Sample data. */
export const SAMPLE_START_COLUMNS: SampleProposedColumn[] = [
  { key: 'cp', name: 'Counterparty', question: 'Who is the other party to this NDA?', type: 'text' },
  { key: 'ty', name: 'NDA type', question: 'Is the NDA mutual or one-way?', type: 'single' },
  { key: 'ren', name: 'Renewal date', question: 'When does the NDA next renew or end?', type: 'date' },
  { key: 'aut', name: 'Renews automatically', question: 'Does the NDA renew automatically?', type: 'yes-no' },
  { key: 'nt', name: 'Notice to stop', question: 'How much notice stops it renewing?', type: 'text' },
]

/** The columns, rows, answers, comments, history and instructions a table holds. */
export interface SampleStore {
  tables: ReviewTableRecord[]
  people: ReviewTablePerson[]
  roles: ReviewTableShare[]
  columns: ReviewTableColumn[]
  rows: ReviewTableRow[]
  documents: ReviewTableDocument[]
  answers: ReviewTableAnswer[]
  comments: ReviewTableComment[]
  history: ReviewTableHistoryRow[]
  instructions: ReviewTableInstruction[]
  templates: ReviewTableTemplate[]
  readings: ReviewTableReading[]
  /** The chat turns of a table, oldest first (feat.review-table-chat). */
  chatTurns: Record<string, ChatTurn[]>
  /** What a table's chat says its table holds; a chat change moves it. */
  chatCounts: Record<string, ReviewTableChatCounts>
  meId: string
}

const COLUMN_SEED: { tableId: string; name: string; question: string; type: ReviewTableColumn['type'] }[] = [
  { tableId: 'rt-northwind', name: 'Our side', question: 'Which side of this contract are we on: Buyer or Seller?', type: 'single' },
  { tableId: 'rt-northwind', name: 'Renewal date', question: 'On what date does the current term end or renew?', type: 'date' },
  { tableId: 'rt-supplier', name: 'Auto-renews?', question: 'Does the contract renew automatically unless someone gives notice?', type: 'yes-no' },
  { tableId: 'rt-supplier', name: 'Notice period', question: 'How much notice must be given to stop the renewal?', type: 'number' },
  { tableId: 'rt-ndas', name: 'Counterparty', question: 'Who is the other party to this NDA?', type: 'text' },
]

const DOCUMENT_SEED: { tableId: string; name: string; source: ReviewTableSource }[] = [
  { tableId: 'rt-northwind', name: 'Northwind — Share Purchase Agreement.docx', source: 'Repository' },
  { tableId: 'rt-northwind', name: 'Northwind — Disclosure Letter.docx', source: 'SharePoint' },
  { tableId: 'rt-supplier', name: 'Halden Packaging — Supply Agreement.pdf', source: 'SharePoint' },
  { tableId: 'rt-dpas', name: 'Harbor Retail — Data Processing Addendum.pdf', source: 'Repository' },
  { tableId: 'rt-ndas', name: 'Birch Labs — Mutual NDA.pdf', source: 'Uploaded' },
  { tableId: 'rt-leases', name: 'Upland Fleet — Lease agreement.pdf', source: 'Uploaded' },
  { tableId: 'rt-acme', name: 'Acme Corp — Customer MSA.docx', source: 'Uploaded' },
]

/**
 * A fresh copy of the sample store. It is copied, never shared: a change saved through
 * app/src/data/reviewTables.ts lives in memory for the session only and never reaches this file.
 */
export function createSampleStore(): SampleStore {
  const columns: ReviewTableColumn[] = COLUMN_SEED.map((c, i) => ({ id: `col-${i + 1}`, ...c }))
  const documents: ReviewTableDocument[] = DOCUMENT_SEED.map((d, i) => ({ id: `doc-${i + 1}`, ...d }))
  const rows: ReviewTableRow[] = documents.map((d, i) => ({ id: `row-${i + 1}`, tableId: d.tableId, documentId: d.id }))
  const answers: ReviewTableAnswer[] = [
    { id: 'ans-1', tableId: 'rt-northwind', rowId: 'row-1', columnId: 'col-1', value: 'Buyer', verified: true, flagged: false },
    { id: 'ans-2', tableId: 'rt-northwind', rowId: 'row-1', columnId: 'col-2', value: '1 Mar 2027', verified: false, flagged: false },
    { id: 'ans-3', tableId: 'rt-supplier', rowId: 'row-3', columnId: 'col-3', value: 'Yes', verified: false, flagged: true },
  ]
  const comments: ReviewTableComment[] = [
    { id: 'cmt-1', tableId: 'rt-northwind', rowId: 'row-1', columnId: 'col-2', authorId: 'roger', body: 'Check this against the renewal clause.', at: '2026-12-02T14:00:00Z' },
  ]
  const history: ReviewTableHistoryRow[] = [
    { id: 'his-1', tableId: 'rt-northwind', actorId: 'roger', what: 'made the table', at: '2026-12-02T14:05:00Z' },
  ]
  const instructions: ReviewTableInstruction[] = []
  const readings: ReviewTableReading[] = [
    { id: 'rd-1', tableId: 'rt-northwind', status: 'done', done: 11, total: 11 },
  ]
  // the chat's own sample: every table starts with its intro turn, and the counts the intro says
  const chatCounts: Record<string, ReviewTableChatCounts> = {}
  const chatTurns: Record<string, ChatTurn[]> = {}
  for (const t of SAMPLE_TABLES) {
    chatCounts[t.id] = { ...SAMPLE_CHAT_COUNTS }
    chatTurns[t.id] = [
      { id: 'intro', who: 'me', text: `Let’s work on the ${t.name} review table.` },
      { id: 'intro-a', who: 'clavia', answer: SAMPLE_CHAT_ANSWERS.intro },
    ]
  }
  return {
    tables: SAMPLE_TABLES.map((t) => ({ ...t, sources: [...t.sources] })),
    people: SAMPLE_PEOPLE.map((p) => ({ ...p })),
    roles: SAMPLE_ROLES.map((r) => ({ ...r })),
    columns,
    rows,
    documents,
    answers,
    comments,
    history,
    instructions,
    templates: SAMPLE_TEMPLATES.map((t) => ({ ...t, fields: t.fields.map((f) => ({ ...f })) })),
    readings,
    chatTurns,
    chatCounts,
    meId: SAMPLE_ME_ID,
  }
}
