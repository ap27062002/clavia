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
  /** A column tried on the first 5 documents before it is run on the rest (legal-review-column.preview). */
  preview?: boolean
  /** Who made the column: a person, or Clavia from the words (legal-review-column.add, .generate). */
  madeBy?: 'person' | 'clavia'
}

export interface ReviewTableRow {
  id: string
  tableId: string
  documentId: string
  /** Who is to review this row (legal-review-row.f.assignee); absent draws no face. */
  assigneeId?: string
  /** The row's file gave no text Clavia could read, so every cell of it is Unreadable. */
  unreadable?: boolean
  /** The file Clavia reads for the row, replaced by a better copy (legal-review-row.f.file). */
  file?: string
  /** That file's kind, shown as its icon; a better copy of another kind changes it (legal-review-row.f.file-kind). */
  fileKind?: 'pdf' | 'doc' | 'docx'
}

export interface ReviewTableDocument {
  id: string
  tableId: string
  name: string
  /** How this one document came in (legal-review-row.f.source). */
  source: ReviewTableSource
}

/** A signed document in the sample Repository that Add from Repository may tick (screen.review-repository-picker.add). */
export interface ReviewTableRepositoryDocument {
  id: string
  name: string
  counterparty: string
  type: string
  status: string
  /** ISO date it was created on, as the picker's Created at column prints it. */
  createdAt: string
}

/**
 * One of the two readings a document allows for one question
 * (legal-review-answer.f.two-answers): its value, the clause it was read from and its page. No ids.
 */
export interface ReviewTableTwoAnswer {
  value: string
  /** The clause the reading was taken from, as "clause 9.1". */
  clause: string
  /** The page it is on, as "page 4". */
  page: string
}

/** A re-run's reading waiting under a verified or hand-edited answer (legal-review-answer.accept-rerun). */
export interface ReviewTableWaiting {
  value: string
  why: string
  quote: string
  source: string
}

export interface ReviewTableAnswer {
  id: string
  tableId: string
  rowId: string
  columnId: string
  value: string
  verified: boolean
  flagged: boolean
  /** Clavia's low-confidence mark; Needs review is not a fourth state (legal-review-answer.r.needs-review-is-not-a-fourth-state). */
  needsReview?: boolean
  /**
   * The two readings the document allows for this question, each with its clause and page
   * (legal-review-answer.f.two-answers). While it is set the cell shows both readings and Verify is off
   * (legal-review-answer.verify.r.off-on-two-possible-answers); Use on one keeps it and empties this
   * (legal-review-answer.choose-an-answer).
   */
  twoAnswers?: ReviewTableTwoAnswer[]
  /** An empty answer says why it is empty (kind.legal-review-cell-status.not-found / .not-applicable). */
  emptyKind?: 'not-found' | 'not-applicable'
  /** A re-run's different reading waiting with Accept and Reject. */
  waiting?: ReviewTableWaiting
  /** Clavia's reasoning, with a citation number per fact. */
  reasoning?: string
  /** The clause the answer was taken from, as "p. 12, §14.4". */
  citation?: string
  /** Who verified it, as the sample prints it; absent when not verified. */
  verifiedBy?: string
  /** When it was verified, as an ISO instant; written with verifiedBy and emptied with it
   *  (legal-review-answer.f.verified-on); absent when not verified. */
  verifiedOn?: string
  /** Who flagged it. */
  flaggedBy?: string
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

/** What started a reading (legal-review-reading.f.kind); read-the-rest reads what a stopped one left. */
export type ReviewTableReadingKind =
  | 'new-column'
  | 'new-rows'
  | 'preview'
  | 'run-preview'
  | 'preview-again'
  | 'rerun-column'
  | 'rerun-row'
  | 'rerun-rows'
  | 'rerun-answer'
  | 'rerun-after-an-instruction'
  | 'update-changed-files'
  | 'better-copy'
  | 'duplicate'
  | 'read-the-rest'

export interface ReviewTableReading {
  id: string
  tableId: string
  status: 'running' | 'stopped' | 'done'
  done: number
  total: number
  /** What started it (legal-review-reading.f.kind); a rest carries read-the-rest. */
  kind?: ReviewTableReadingKind
  /** The stopped reading a rest continues; absent for any reading that is not a rest. */
  continuesReadingId?: string
  /** The rows it reads, in the table's order at the start; `done` counts the first ones read. */
  rows?: string[]
  /** The columns it reads, as the table held them at the start (legal-review-reading.f.columns). */
  columns?: string[]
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

/**
 * A button inside an answer's words that carries a value and does something: a which-ones chip
 * (one document with the value it matched) or the Show all N in a filter message
 * (legal-review-chat.answer-which-ones.t.these-n, legal-review-view.change-from-chat.t.filtered-to).
 */
export interface ChatChip {
  /** the chip's words: the document's name, or Show all N */
  text: string
  /** the value this document matched, printed after its name; absent on a presence chip or Show all */
  value?: string
  /** pressing it opens this row's cell in the table beside the chat */
  rowId?: string
  /** the column the row's cell sits in, with rowId */
  columnId?: string
  /** pressing it clears the asker's own view filter (Show all N) */
  showAll?: boolean
}

/** One piece of an answer's words: plain text, a cited document, or a chip inside them. */
export type ChatSeg = string | ChatCitation | ChatChip

/** The words of one answer: paragraphs of plain text and cited documents, in order. */
export type ChatBody = ChatSeg[][]

/** The two drafts the chat writes (legal-review-chat.draft): a notice and an email. */
export type DraftKind = 'notice' | 'email'

/**
 * A card a turn waits on (kind.review-table-card): the offer card (Add a <name> column?), the
 * confirm card (Add N documents to <table>?) and the several-drafts card (That's N drafts …). All
 * three are drawn as part 1's question card is.
 */
export interface ChatCard {
  id: 'add-a-column' | 'add-documents' | 'list-them-or-filter' | 'write-drafts'
  question: string
  /** the offer card's column name and prompt, both editable (…offer-from-a-question.r.a-typed-question…) */
  name?: string
  prompt?: string
  /** the several-drafts card's counterparties, one draft each once Write N drafts is pressed */
  names?: string[]
  /** the kind of draft the several-drafts card will write */
  kind?: DraftKind
  options: { label: string; recommended?: boolean }[]
}

/** The change an answer makes on the table (kind.review-chat-change). */
export type ChatEffect =
  | { kind: 'add-column'; name: string; question: string }
  | { kind: 'sync'; documents: number }
  /** Filter the table on the asker's own view (legal-review-view.change-from-chat.r.filter-value-…) */
  | { kind: 'filter'; label: string; rowIds: string[] }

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

/**
 * One counterparty's contract facts a draft is filled from (legal-review-chat.draft): what the
 * notice and the email need. The table's own answers are read first; anything the table has no
 * column for is read from the counterparty's document, at the clause named here. Sample data, as
 * every name and number in this file is.
 */
export interface DraftContract {
  counterparty: string
  type: string
  /** the date the agreement was made */
  start: string
  /** the renewal clause the notice names */
  clause: string
  renewalDate: string
  renewalClause: string
  /** how much notice stops the renewal, and its clause */
  noticeDays: number
  noticeClause: string
  /** the term an email asks about, its value, and the clause it is read from */
  term: string
  termValue: string
  termClause: string
}

/** The contracts the drafts are written from. Sample data. */
export const SAMPLE_DRAFT_CONTRACTS: DraftContract[] = [
  {
    counterparty: 'Brightline Hosting',
    type: 'Master Agreement',
    start: '3 Jan 2023',
    clause: '14.2',
    renewalDate: '1 Mar 2027',
    renewalClause: '14.2',
    noticeDays: 90,
    noticeClause: '14.1',
    term: 'liability cap',
    termValue: 'the cap is £2,000,000 in the twelve months before the claim',
    termClause: '11.3',
  },
  {
    counterparty: 'Kestrel Freight',
    type: 'Supplier Agreement',
    start: '1 Apr 2024',
    clause: '12.2',
    renewalDate: '31 Mar 2027',
    renewalClause: '12.2',
    noticeDays: 60,
    noticeClause: '12.1',
    term: 'liability cap',
    termValue: 'the cap is £1,500,000 in the twelve months before the claim',
    termClause: '11.3',
  },
  {
    counterparty: 'Halden Packaging',
    type: 'Supply Agreement',
    start: '2 Feb 2024',
    clause: '5.1',
    renewalDate: '1 Feb 2027',
    renewalClause: '5.1',
    noticeDays: 60,
    noticeClause: '5.2',
    term: 'liability cap',
    termValue: 'the cap is £1,000,000 in the twelve months before the claim',
    termClause: '9.4',
  },
  {
    counterparty: 'Northwind',
    type: 'Share Purchase Agreement',
    start: '4 Nov 2026',
    clause: '2.1',
    renewalDate: '30 Jun 2027',
    renewalClause: '2.1',
    noticeDays: 60,
    noticeClause: '2.2',
    term: 'liability cap',
    termValue: 'the cap is 100% of annual fees',
    termClause: '14.4',
  },
  {
    counterparty: 'Brightwell',
    type: 'Master Services Agreement',
    start: '22 Oct 2026',
    clause: '3.2',
    renewalDate: '1 Mar 2027',
    renewalClause: '3.2',
    noticeDays: 60,
    noticeClause: '3.3',
    term: 'liability cap',
    termValue: 'the cap is 150% of annual fees',
    termClause: '14.4',
  },
  {
    counterparty: 'Helix',
    type: 'Subscription agreement',
    start: '2 Oct 2026',
    clause: '4.1',
    renewalDate: '14 Feb 2027',
    renewalClause: '4.1',
    noticeDays: 30,
    noticeClause: '4.2',
    term: 'liability cap',
    termValue: 'the cap is the fees paid in the prior twelve months',
    termClause: '10.1',
  },
]

/**
 * The counterparties a renewal reminder is asked for — the ones whose notice deadline falls in
 * December — 14 of them, so the several-drafts ask has more than 5 and the confirm card is drawn
 * (legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due, the request's own 14). Sample
 * data, as every name here is.
 */
export const SAMPLE_DRAFTS_DUE_IN_DECEMBER: string[] = [
  'Kestrel Freight',
  'Brightline Hosting',
  'Halden Packaging',
  'Northwind',
  'Brightwell',
  'Helix',
  'Orbis',
  'Calder',
  'Vantage',
  'Thornfield IT',
  'Pinecrest',
  'Orion Health',
  'Gulf Systems',
  'Birch Labs',
]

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
  // a draft with no counterparty named: Clavia writes no draft and asks which contract
  // (legal-review-chat.draft.r.no-counterparty-contract-name-counterparty-example)
  'which-contract': {
    step: 'Read the review table',
    body: [
      [
        'Which contract is this about? Name the counterparty, for example “Draft an email to Kestrel Freight about the liability cap”, and I’ll write it from that contract.',
      ],
    ],
    suggestions: [],
  },
  // Cancel on the That’s N drafts card writes none
  // (legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due)
  'drafts-cancelled': {
    step: 'Read the review table',
    body: [['Cancelled. No drafts were written.']],
    suggestions: [],
  },
  // one of the table's instructions removed (legal-review-instruction.remove.t.removed): {rule} is the
  // removed instruction's own words, filled in by the store (app/src/data/reviewTables.ts)
  'instruction-removed': {
    step: 'Edited the table: removed an instruction',
    body: [['Removed the instruction {rule}. Answers already in the table don’t change.']],
    suggestions: [],
  },
  'instruction-not-found': {
    step: 'Read the review table',
    body: [['I couldn’t find that instruction. Ask “what instructions does this table have?” to see them numbered.']],
    suggestions: [],
  },
  'instruction-not-allowed': {
    step: 'Read the review table',
    body: [['Only people who can edit this table can change its instructions.']],
    suggestions: [],
  },
  // an archived table is answered from, never changed
  // (conv.review-table-chat.r.archived-owner-legal-admins-clavia-still)
  'instruction-archived': {
    step: 'Read the review table',
    body: [['This table is archived. Restore it to change it.']],
    suggestions: [],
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

/**
 * The instructions the sample tables start with, in the order they were saved, so a table's list reads
 * 1, 2, 3 (legal-review-instruction.f.number). Supplier renewals carries the three instructions of the
 * worked example, the date rule as instruction 2
 * (legal-review-instruction.remove.x.grace-removes-the-date-rule). Sample data.
 */
const INSTRUCTION_SEED: { tableId: string; text: string }[] = [
  { tableId: 'rt-supplier', text: 'Treat a 12-month renewal as standard' },
  { tableId: 'rt-supplier', text: 'Write dates as 30/06/2027' },
  { tableId: 'rt-supplier', text: 'Name our side as the Customer' },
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

/** The signed documents Add from Repository offers: everything the person may open. */
export const SAMPLE_REPOSITORY_DOCUMENTS: ReviewTableRepositoryDocument[] = [
  { id: 'repo-1', name: 'Northwind — Share Purchase Agreement.docx', counterparty: 'Northwind', type: 'SPA', status: 'Active', createdAt: '2026-11-04' },
  { id: 'repo-2', name: 'Brightwell — Master Services Agreement.docx', counterparty: 'Brightwell', type: 'MSA', status: 'Active', createdAt: '2026-10-22' },
  { id: 'repo-3', name: 'Helix — Subscription agreement.pdf', counterparty: 'Helix', type: 'Subscription', status: 'Active', createdAt: '2026-10-02' },
  { id: 'repo-4', name: 'Orbis — Services agreement.pdf', counterparty: 'Orbis', type: 'Services', status: 'Active', createdAt: '2026-09-18' },
  { id: 'repo-5', name: 'Calder — Mutual NDA.pdf', counterparty: 'Calder', type: 'NDA', status: 'Active', createdAt: '2026-09-02' },
  { id: 'repo-6', name: 'Vantage — Licence agreement.docx', counterparty: 'Vantage', type: 'Licence', status: 'Expired', createdAt: '2026-06-11' },
]

const COLUMN_SEED: { tableId: string; name: string; question: string; type: ReviewTableColumn['type'] }[] = [
  { tableId: 'rt-northwind', name: 'Our side', question: 'Which side of this contract are we on: Buyer or Seller?', type: 'single' },
  { tableId: 'rt-northwind', name: 'Renewal date', question: 'On what date does the current term end or renew?', type: 'date' },
  { tableId: 'rt-northwind', name: 'Auto-renewal', question: 'Does the agreement renew automatically, and on how much notice?', type: 'text' },
  { tableId: 'rt-northwind', name: 'Liability cap', question: 'What is the cap on each party’s liability, and what does it leave out?', type: 'currency' },
  { tableId: 'rt-northwind', name: 'Assignment needs consent', question: 'Do we need the counterparty’s consent to assign this agreement?', type: 'yes-no' },
  { tableId: 'rt-northwind', name: 'Change of control', question: 'What does a change of control of the supplier require: notice only or consent?', type: 'multi' },
  { tableId: 'rt-northwind', name: 'Governing law', question: 'Which law governs this agreement?', type: 'text' },
  { tableId: 'rt-supplier', name: 'Auto-renews?', question: 'Does the contract renew automatically unless someone gives notice?', type: 'yes-no' },
  { tableId: 'rt-supplier', name: 'Notice period', question: 'How much notice must be given to stop the renewal?', type: 'number' },
  { tableId: 'rt-ndas', name: 'Counterparty', question: 'Who is the other party to this NDA?', type: 'text' },
]

const DOCUMENT_SEED: { tableId: string; name: string; source: ReviewTableSource }[] = [
  { tableId: 'rt-northwind', name: 'Northwind — Share Purchase Agreement.docx', source: 'Repository' },
  { tableId: 'rt-northwind', name: 'Northwind — Disclosure Letter.docx', source: 'SharePoint' },
  { tableId: 'rt-northwind', name: 'Brightwell — Master Services Agreement.docx', source: 'Repository' },
  { tableId: 'rt-northwind', name: 'Brightwell — Order Form.pdf', source: 'SharePoint' },
  { tableId: 'rt-northwind', name: 'Helix — Subscription agreement.pdf', source: 'Repository' },
  { tableId: 'rt-northwind', name: 'Orbis — Services agreement.pdf', source: 'SharePoint' },
  { tableId: 'rt-supplier', name: 'Halden Packaging — Supply Agreement.pdf', source: 'SharePoint' },
  { tableId: 'rt-dpas', name: 'Harbor Retail — Data Processing Addendum.pdf', source: 'Repository' },
  { tableId: 'rt-ndas', name: 'Birch Labs — Mutual NDA.pdf', source: 'Uploaded' },
  { tableId: 'rt-leases', name: 'Upland Fleet — Lease agreement.pdf', source: 'Uploaded' },
  { tableId: 'rt-acme', name: 'Acme Corp — Customer MSA.docx', source: 'Uploaded' },
]

/** Who each row is assigned to, by document name, so the Name cell draws a face (legal-review-row.f.assignee). */
const ASSIGNEE_SEED: Record<string, string> = {
  'Northwind — Share Purchase Agreement.docx': 'roger',
  'Brightwell — Order Form.pdf': 'matt',
  'Helix — Subscription agreement.pdf': 'grace',
}

/** A row whose file gave no text Clavia could read: every cell of it is Unreadable. */
const UNREADABLE_SEED = new Set(['Orbis — Services agreement.pdf'])

/** The answers the table screen draws, with the reasoning and citation the cell card shows. */
const ANSWER_SEED: (Omit<ReviewTableAnswer, 'id' | 'tableId'> & { tableId: string })[] = [
  { tableId: 'rt-northwind', rowId: 'row-1', columnId: 'col-1', value: 'Buyer', verified: true, flagged: false, verifiedBy: 'Roger Bennett', verifiedOn: '2026-10-26T09:00:00.000Z', reasoning: 'The agreement names us as the Buyer in the parties clause. 1', citation: 'p. 1, §1.1' },
  { tableId: 'rt-northwind', rowId: 'row-1', columnId: 'col-2', value: '30 Jun 2027', verified: false, flagged: false, needsReview: true, reasoning: 'The initial term runs for thirty-six months from the effective date, and Amendment 2 extended it. 1', citation: 'p. 3, §2.1' },
  { tableId: 'rt-northwind', rowId: 'row-1', columnId: 'col-3', value: 'Yes · 60 days’ notice', verified: false, flagged: false, reasoning: 'The term renews for successive periods of twelve months unless either party gives notice. 1', citation: 'p. 3, §2.2' },
  { tableId: 'rt-northwind', rowId: 'row-1', columnId: 'col-4', value: '100% of annual fees', verified: false, flagged: false, reasoning: 'Each party’s aggregate liability is limited to the fees paid in the prior twelve months. 1', citation: 'p. 14, §14.4' },
  { tableId: 'rt-northwind', rowId: 'row-1', columnId: 'col-5', value: 'Yes', verified: false, flagged: false, reasoning: 'Neither party may assign without the other’s prior written consent. 1', citation: 'p. 11, §11.1' },
  { tableId: 'rt-northwind', rowId: 'row-1', columnId: 'col-6', value: 'Notice only', verified: false, flagged: false, reasoning: 'The supplier must notify us in writing within thirty days after a change of control. 1', citation: 'p. 12, §12.3' },
  { tableId: 'rt-northwind', rowId: 'row-1', columnId: 'col-7', value: 'England and Wales', verified: false, flagged: false, reasoning: 'The agreement is governed by the laws of England and Wales. 1', citation: 'p. 17, §18.1' },
  { tableId: 'rt-northwind', rowId: 'row-2', columnId: 'col-1', value: 'Buyer', verified: true, flagged: false, verifiedBy: 'Grace Coleman', verifiedOn: '2026-11-12T10:15:00.000Z', reasoning: 'The disclosure letter is made by us as Buyer. 1', citation: 'p. 1, §1' },
  { tableId: 'rt-northwind', rowId: 'row-2', columnId: 'col-3', value: 'Not applicable', verified: false, flagged: false, emptyKind: 'not-applicable', reasoning: 'The disclosure letter does not renew; it stands with the agreement. 1', citation: 'p. 2, §4' },
  { tableId: 'rt-northwind', rowId: 'row-3', columnId: 'col-1', value: 'Buyer', verified: false, flagged: false, reasoning: 'The parties clause names us as the Customer. 1', citation: 'p. 1, §1' },
  { tableId: 'rt-northwind', rowId: 'row-3', columnId: 'col-2', value: '1 Mar 2027', verified: true, flagged: false, verifiedBy: 'Roger Bennett', verifiedOn: '2026-11-20T08:40:00.000Z', reasoning: 'The current term ends on 1 March 2027 unless notice is given. 1', citation: 'p. 4, §3.2' },
  { tableId: 'rt-northwind', rowId: 'row-3', columnId: 'col-4', value: '150% of annual fees', verified: false, flagged: true, flaggedBy: 'Matt Rivera', needsReview: false, reasoning: 'Liability is capped at 150% of the fees paid in the prior twelve months, with a super-cap for data breach. 1', citation: 'p. 14, §14.4' },
  { tableId: 'rt-northwind', rowId: 'row-3', columnId: 'col-5', value: 'No', verified: false, flagged: false, reasoning: 'Either party may assign to an affiliate without consent. 1', citation: 'p. 11, §11.1' },
  { tableId: 'rt-northwind', rowId: 'row-4', columnId: 'col-2', value: '31 Mar 2029', verified: false, flagged: false, reasoning: 'The order form states a thirty-six month term from 1 April 2026. 1', citation: 'p. 2, §3' },
  { tableId: 'rt-northwind', rowId: 'row-4', columnId: 'col-4', value: 'Per MSA', verified: false, flagged: false, reasoning: 'The order form sets no cap of its own; the MSA’s cap applies. 1', citation: 'p. 2, §6' },
  { tableId: 'rt-northwind', rowId: 'row-5', columnId: 'col-2', value: '14 Feb 2027', verified: false, flagged: false, needsReview: true, reasoning: 'The subscription runs for twelve months from 14 February 2026. 1', citation: 'p. 2, §4.1' },
  { tableId: 'rt-northwind', rowId: 'row-5', columnId: 'col-5', value: 'Yes', verified: false, flagged: false, reasoning: 'Consent is needed, not to be unreasonably withheld. 1', citation: 'p. 8, §9.2' },
  { tableId: 'rt-supplier', rowId: 'row-7', columnId: 'col-8', value: 'Yes', verified: false, flagged: true, flaggedBy: 'Matt Rivera', reasoning: 'The agreement renews automatically for successive twelve-month terms. 1', citation: 'p. 3, §5.1' },
  { tableId: 'rt-supplier', rowId: 'row-7', columnId: 'col-9', value: '60 days', verified: false, flagged: false, needsReview: true, twoAnswers: [{ value: '60 days', clause: 'clause 9.1', page: 'page 4' }, { value: '90 days', clause: 'Schedule 2', page: 'page 18' }], reasoning: 'The notice clause and the schedule give two different periods. 1', citation: 'p. 3, §5.2' },
]

/**
 * A fresh copy of the sample store. It is copied, never shared: a change saved through
 * app/src/data/reviewTables.ts lives in memory for the session only and never reaches this file.
 */
export function createSampleStore(): SampleStore {
  const columns: ReviewTableColumn[] = COLUMN_SEED.map((c, i) => ({
    id: `col-${i + 1}`,
    ...c,
    madeBy: i < 2 ? 'clavia' : 'person',
  }))
  const documents: ReviewTableDocument[] = DOCUMENT_SEED.map((d, i) => ({ id: `doc-${i + 1}`, ...d }))
  const rows: ReviewTableRow[] = documents.map((d, i) => ({
    id: `row-${i + 1}`,
    tableId: d.tableId,
    documentId: d.id,
    file: d.name,
    fileKind: /\.[a-z]+$/i.exec(d.name)?.[0]?.slice(1).toLowerCase() === 'pdf' ? 'pdf' : 'docx',
    ...(ASSIGNEE_SEED[d.name] ? { assigneeId: ASSIGNEE_SEED[d.name] } : {}),
    ...(UNREADABLE_SEED.has(d.name) ? { unreadable: true } : {}),
  }))
  const answers: ReviewTableAnswer[] = ANSWER_SEED.map((a, i) => ({ id: `ans-${i + 1}`, ...a }))
  // a re-run that read a verified answer differently leaves its reading waiting with Accept and Reject
  answers.push({
    id: 'ans-waiting',
    tableId: 'rt-northwind',
    rowId: 'row-5',
    columnId: 'col-3',
    value: 'Yes · 30 days’ notice',
    verified: true,
    flagged: false,
    verifiedBy: 'Grace Coleman',
    verifiedOn: '2026-11-24T11:05:00.000Z',
    reasoning: 'The agreement renews for successive twelve-month terms unless notice is given. 1',
    citation: 'p. 2, §4.2',
    waiting: {
      value: 'No',
      why: 'A later amendment removed the automatic renewal.',
      quote: 'This Agreement shall not renew automatically at the end of the Term.',
      source: 'p. 6, §4.3',
    },
  })
  const comments: ReviewTableComment[] = [
    { id: 'cmt-1', tableId: 'rt-northwind', rowId: 'row-1', columnId: 'col-2', authorId: 'roger', body: 'Check this against the renewal clause.', at: '2026-12-02T14:00:00Z' },
    { id: 'cmt-2', tableId: 'rt-northwind', rowId: 'row-3', columnId: 'col-4', authorId: 'matt', body: 'The cap looks wrong against the order form.', at: '2026-12-02T14:30:00Z' },
  ]
  const history: ReviewTableHistoryRow[] = [
    { id: 'his-1', tableId: 'rt-northwind', actorId: 'roger', what: 'made the table', at: '2026-12-02T14:05:00Z' },
    { id: 'his-2', tableId: 'rt-northwind', actorId: 'roger', what: 'verified it', at: '2026-12-02T14:20:00Z' },
  ]
  const instructions: ReviewTableInstruction[] = INSTRUCTION_SEED.map((i, n) => ({
    id: `ins-${n + 1}`,
    ...i,
  }))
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
