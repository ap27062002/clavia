// Intake, generated from the Clavia reference app: the requests the business
// sends legal (src/modules-work.js mxIntake, with their documents from
// intake-docs.js and intake-demo.js, and Word comments from MX_WCOMMENTS),
// evaluated once in Node so the seed is exactly what the reference shows.
// Document blocks carry the reference's inline HTML (<mark>, <ins>, <del>).

import type { WordClash } from '@/data/liveSync'

export type IntakeStatus = 'new' | 'progress' | 'waiting' | 'done' | 'cancelled'

export interface DocBlock {
  t: 'h1' | 'h2' | 'meta' | 'p'
  v: string
}

export interface DocVersion {
  name: string
  by: string
  when: string
  file?: string
  note?: string
  blocks?: DocBlock[]
  cmp?: unknown
  /** the version's stored number (`n`): what the email automations name a version by */
  n?: number
  /** approved: the version carries an approval. Email with Outlook attaches any version (legal-email.create.r.any-version-may-be-attached) */
  approved?: boolean
  /** an approval waiting on this version, and who it asked (LB-76: restart it after an edit) */
  pending?: { days?: number; levels: { rule: 'any' | 'all'; who: string[] }[]; waiting?: string[]; rules?: string[]; asked?: number; by?: string }
  /** the user ids of who typed into it while its approval waited and is still to be asked to restart it (LB-561) */
  askRestart?: string[]
  /** the live doc's revision this version froze */
  revision?: number
  /** has text Compare can read (an editable doc version behind it) */
  hasText?: boolean
  /** a comparison whose Word file is made from its doc (`docMarks`): Open in Word and Download give that file, so the pane shows it too (LB-837) */
  docMarks?: boolean
  /** words typed in place into this version before the next was uploaded, kept as a snapshot (LB-459) */
  edits?: { docVersion: number; revision?: number; byName?: string; at?: number }
  /** LB-561: this version's own editable doc; absent for a version stored before every version was editable (made on first edit, `op: "ownDoc"`) */
  artifactId?: string
  /**
   * out for signature or signed: this version alone is read only (PM ruling 5 of 2026-11-09,
   * legal-document.r.the-signing-lock-covers-the-version-sent; `versionLockedOf`). Left out, the
   * document's own `locked` stands for every version.
   */
  locked?: boolean
}

/** One version's Word session, as the document row reads it (LB-561). */
export interface WordSession {
  /** the version the Word file holds (its stored number) */
  version: number
  since?: number
  by: string[]
  error?: string
  /** epoch ms: its sync met an expired sign-in and is paused until Check again catches it up */
  paused?: number
}

export interface IntakeDocument {
  id: string
  title: string
  source?: string
  /**
   * some lock is on the document (out for signature or signed, or its newest a signed copy or PDF):
   * what blocks a new version and a delete. Which version is read only is each version's own
   * `locked` (PM ruling 5), read with `versionLocked`
   */
  locked?: boolean
  /** where it stands with the signers: out | signed | declined | voided, absent when never sent */
  signing?: string
  /** Open in Word's SharePoint file, while it is there (`liveEditorFile`); `error` when Word's edits are not coming back */
  editor?: {
    since?: number
    by: string[]
    /** the version the Word file holds (`editorFile.version`) */
    version?: number
    error?: string
    /** `editorFile.behind`: the file lacks words on the page; they reach Word after everyone closes it (LB-514) */
    behind?: boolean
  }
  /** `editorFile.reclaimedAt`: when the last Word session closed, which names the next one (`wordSessionKey`) */
  wordClosedAt?: number
  /** `editorFile.rebuiltAt`: when an open last made the file again, which also names a session (`wordSessionKey`) */
  wordRebuiltAt?: number
  /**
   * paragraphs Word and the page both changed, waiting to be settled (`editorFile.clashes`, LB-507).
   * Word's text itself reaches the open page paragraph by paragraph (`LiveDocEditor`'s sync), so
   * nothing here redraws the editor.
   */
  wordClashes?: WordClash[]
  /**
   * LB-561: every Word session of the document, one per version open in Word (the top-level one
   * and each version's own), oldest version first; `paused` when its sync is paused on an expired sign-in
   */
  wordSessions?: WordSession[]
  /** the editable doc behind it (`legal_document.artifactId`); absent for one added before /api/doc answered */
  artifactId?: string
  versions: DocVersion[]
}

export interface IntakeEvent {
  who: string
  /** submit, clavia, assign, status, version, email — or absent for a said thing (kind). */
  ev?: string
  /** reply, note, ask — something said rather than done. */
  kind?: string
  what: string
  when: string
  to?: string
  via?: string
  ref?: { doc: string; v: number } | null
  msg?: { body: string; subject?: string | null; [k: string]: unknown }
  [k: string]: unknown
}

export interface IntakePerson {
  name: string
  role: string
  side: 'business' | 'legal' | 'counterparty'
  email?: string
}

export interface WordComment {
  id: string
  doc: string
  v: number
  clause: string
  quote: string
  by: string
  to: string
  text: string
  when: string
  status: 'open' | 'replied' | 'closed'
  thread: { who: string; text: string; when: string; sys?: boolean }[]
  draft: string | null
  assignee?: string
}

export interface IntakeRequest {
  id: string
  title: string
  deal: string | null
  counterparty: string | null
  type: string
  team: string
  attorney: string | null
  status: IntakeStatus
  due: string
  urgent: boolean
  updated: string
  created: string
  submitter: string
  detail: string
  source?: string | null
  where?: string
  address?: string | null
  law?: string
  purpose?: string
  template?: string
  followed?: boolean
  waitingOn?: string
  documents: IntakeDocument[]
  activity: IntakeEvent[]
  people?: IntakePerson[]
  stages: string[]
  stage: number
  negotiation?: string
  comments: WordComment[]
}

export interface Counterparty {
  legal: string
  kind?: string
  where?: string
  no?: string
  addr?: string
  law?: string
  lawFrom?: string
}

export const INTAKE_STATUS: Record<IntakeStatus, { label: string; color: string; svg: string }> = {
  "new": {
    "label": "New",
    "color": "#9A968E",
    "svg": "<svg viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"5.9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>"
  },
  "progress": {
    "label": "In progress",
    "color": "#C28A1E",
    "svg": "<svg viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"5.9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M8 4.6a3.4 3.4 0 0 1 0 6.8z\" fill=\"currentColor\"/></svg>"
  },
  "waiting": {
    "label": "Waiting",
    "color": "#7C8AA0",
    "svg": "<svg viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"5.9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M6.6 5.9v4.2M9.4 5.9v4.2\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></svg>"
  },
  "done": {
    "label": "Completed",
    "color": "#3A8457",
    "svg": "<svg viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"6.5\" fill=\"currentColor\"/><path d=\"M5.4 8.2l1.8 1.8 3.5-3.7\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"
  },
  "cancelled": {
    "label": "Cancelled",
    "color": "#B5B0A7",
    "svg": "<svg viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"5.9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M5.9 5.9l4.2 4.2M10.1 5.9l-4.2 4.2\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></svg>"
  }
}

export const COUNTERPARTIES: Record<string, Counterparty> = {
  "Northwind Ltd": {
    "legal": "Northwind Ltd",
    "kind": "Private limited company",
    "where": "England and Wales",
    "no": "Company no. 08812345",
    "addr": "14 Calder Street, Leeds LS1 4AB, United Kingdom",
    "law": "England and Wales",
    "lawFrom": "our template"
  },
  "Acme Corp": {
    "legal": "Acme Corporation",
    "kind": "Corporation",
    "where": "Delaware, USA",
    "no": "File no. 5523817",
    "addr": "500 Market Street, San Francisco, CA 94105, USA",
    "law": "State of California",
    "lawFrom": "their redline"
  },
  "Brightline Hosting Ltd": {
    "legal": "Brightline Hosting Ltd",
    "kind": "Private limited company",
    "where": "England and Wales",
    "no": "Company no. 09123456",
    "addr": "14 Canal Wharf, Leeds LS11 5PS, United Kingdom",
    "law": "England and Wales",
    "lawFrom": "the agreement"
  },
  "Gulf Systems LLC": {
    "legal": "Gulf Systems LLC",
    "kind": "Limited liability company",
    "where": "Dubai, United Arab Emirates",
    "no": "Licence no. 784512",
    "addr": "Office 1204, Al Habtoor Tower, Dubai, UAE",
    "law": "England and Wales · DIFC-LCIA arbitration",
    "lawFrom": "our draft"
  },
  "Harbor Retail plc": {
    "legal": "Harbor Retail plc",
    "kind": "Public limited company",
    "where": "England and Wales",
    "no": "Company no. 04567321",
    "addr": "1 Harbour Exchange Square, London E14 9GE, United Kingdom",
    "law": "England and Wales",
    "lawFrom": "their redline"
  },
  "Trellis Health": {
    "legal": "Trellis Health Ltd",
    "kind": "Private limited company",
    "where": "England and Wales",
    "no": "Company no. 11203344",
    "addr": "220 Harbour Road, Bristol BS1 5UH, United Kingdom",
    "law": "England and Wales",
    "lawFrom": "the MSA"
  },
  "Vantage GmbH": {
    "legal": "Vantage Analytics GmbH",
    "kind": "GmbH",
    "where": "Munich, Germany",
    "no": "HRB 214587",
    "addr": "Leopoldstraße 31, 80802 München, Germany",
    "law": "Germany",
    "lawFrom": "their agreement"
  },
  "Kestrel Freight": {
    "legal": "Kestrel Freight, Lda.",
    "kind": "Private company (Lda.)",
    "where": "Lisbon, Portugal",
    "no": "NIPC 513 456 789",
    "addr": "Avenida da Liberdade 110, 1250-146 Lisboa, Portugal",
    "law": "State of Delaware",
    "lawFrom": "their draft"
  },
  "Birch Labs": {
    "legal": "Birch Labs, Inc.",
    "kind": "Corporation",
    "where": "Delaware, USA",
    "no": "File no. 7790213",
    "addr": "88 Kendall Square, Cambridge, MA 02142, USA",
    "law": "State of Delaware",
    "lawFrom": "their NDA"
  },
  "Ironclad Logistics": {
    "legal": "Ironclad Logistics Ltd",
    "kind": "Private limited company",
    "where": "England and Wales",
    "no": "Company no. 07345612",
    "addr": "Unit 4, Trafford Park, Manchester M17 1PL, United Kingdom",
    "law": "England and Wales",
    "lawFrom": "the agreement"
  },
  "Brightwell Energy plc": {
    "legal": "Brightwell Energy plc",
    "kind": "Public limited company",
    "where": "England and Wales",
    "no": "Company no. 05521984",
    "addr": "40 Holborn Viaduct, London EC1N 2PB, United Kingdom",
    "law": "England and Wales",
    "lawFrom": "our draft"
  },
  "Fernhill Robotics Ltd": {
    "legal": "Fernhill Robotics Ltd",
    "kind": "Private limited company",
    "where": "England and Wales",
    "no": "Company no. 12873045",
    "addr": "Unit 4, Cambridge Science Park, Milton Road, Cambridge CB4 0FY, United Kingdom",
    "law": "England and Wales",
    "lawFrom": "our template"
  }
}

/** People across the business, with their roles, for the Deal Team and the pickers. */
export const STAFF: { name: string; role: string }[] = [
  {
    "name": "Priya Shah",
    "role": "Partnerships Manager"
  },
  {
    "name": "Daniel Okafor",
    "role": "Account Executive"
  },
  {
    "name": "Hannah Lee",
    "role": "Marketing Manager"
  },
  {
    "name": "Tom Becker",
    "role": "Procurement Lead"
  },
  {
    "name": "Sofia Marin",
    "role": "Account Executive"
  },
  {
    "name": "Sarah Lin",
    "role": "VP Finance & Controller"
  },
  {
    "name": "Leo Park",
    "role": "Head of Product"
  },
  {
    "name": "Nadia Hussain",
    "role": "Chief Revenue Officer"
  },
  {
    "name": "Tom Hughes",
    "role": "Finance Manager"
  },
  {
    "name": "Mei Chen",
    "role": "Revenue Accountant"
  }
]

export const SEED_INTAKE: IntakeRequest[] = [
  {
    "deal": "Gulf Systems — channel launch",
    "counterparty": "Gulf Systems LLC",
    "team": "Partnerships",
    "submitter": "Priya Shah",
    "attorney": "Matt Rivera",
    "status": "progress",
    "source": "outlook",
    "created": "2026-10-21T05:12:00.000Z",
    "updated": "2026-10-27T05:05:00.000Z",
    "id": "RQ-1051",
    "title": "Authorised reseller letter for Gulf Systems’ Riyadh distributor",
    "type": "Drafting",
    "due": "2026-11-02T13:00:00.000Z",
    "urgent": false,
    "detail": "A letter from us confirming that Gulf Systems’ distributor in Riyadh is authorised to resell the platform in Saudi Arabia.",
    "activity": [
      {
        "who": "Priya Shah",
        "ev": "submit",
        "what": "emailed legal@lumen.io",
        "via": "outlook",
        "msg": {
          "subject": "Gulf Systems: NDA before the workshop, and a letter for their distributor",
          "body": "Hi legal,\n\nTwo things for Gulf Systems, please:\n\n1. They want a mutual NDA signed before the technical workshop on the 22nd. Omar Haddad will sign for them.\n2. Their distributor in Riyadh needs a letter from us confirming they are authorised to resell the platform in Saudi Arabia.\n\nThe first is the urgent one.\n\nThanks,\nPriya"
        },
        "when": "2026-10-21T05:12:00.000Z"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "made 2 requests from this email",
        "links": [
          "RQ-1050",
          "RQ-1051"
        ],
        "when": "2026-10-21T05:13:00.000Z"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "let Priya know it’s with legal, with a link to follow it",
        "via": "outlook",
        "portal": true,
        "when": "2026-10-21T05:13:30.000Z"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "found no template for an authorisation letter, and drafted v1 from the reseller terms in RQ-1044",
        "when": "2026-10-21T05:16:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 1
        }
      },
      {
        "who": "Roger Bennett",
        "ev": "assign",
        "what": "assigned this to Matt Rivera",
        "when": "2026-10-22T07:30:00.000Z"
      },
      {
        "who": "Matt Rivera",
        "ev": "status",
        "what": "moved this to Drafting",
        "when": "2026-10-22T07:55:00.000Z"
      },
      {
        "who": "Matt Rivera",
        "kind": "reply",
        "to": "Priya",
        "via": "outlook",
        "what": "I have a draft. To finish it I need Al Noor’s full legal name and commercial registration, who the letter goes to, and what they will sell: everything, or particular products?",
        "when": "2026-10-22T08:10:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 1
        }
      },
      {
        "who": "Priya Shah",
        "kind": "reply",
        "via": "outlook",
        "what": "Omar sent their CR this afternoon, attached. The letter goes to Faisal Al-Qahtani, their GM. Standard and Enterprise, connectors and support. They want to bid in public tenders too.",
        "when": "2026-10-23T12:40:00.000Z"
      },
      {
        "who": "Priya Shah",
        "ev": "version",
        "what": "uploaded Al Noor — Commercial Registration.pdf",
        "when": "2026-10-23T12:42:00.000Z",
        "ref": {
          "doc": "d2",
          "v": 1
        }
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "read the commercial registration: Al Noor Technology Company, CR 1010785412, active, Faisal Al-Qahtani signs for it",
        "when": "2026-10-23T12:44:00.000Z",
        "ref": {
          "doc": "d2",
          "v": 1
        }
      },
      {
        "who": "Matt Rivera",
        "ev": "version",
        "what": "uploaded v2 of Al Noor — Reseller Letter",
        "when": "2026-10-24T06:15:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        }
      },
      {
        "who": "Matt Rivera",
        "kind": "note",
        "what": "Details filled from the CR. As Roger asked, it is tied to the Reseller Agreement: it ends when that does, and stays undated until RQ-1044 is signed.",
        "when": "2026-10-24T06:16:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        }
      },
      {
        "who": "Matt Rivera",
        "ev": "version",
        "what": "uploaded Territory Schedule.docx",
        "when": "2026-10-24T07:05:00.000Z",
        "ref": {
          "doc": "d3",
          "v": 1
        }
      },
      {
        "who": "Matt Rivera",
        "ev": "email",
        "what": "emailed v2 and the Schedule to Priya Shah for comments",
        "when": "2026-10-24T07:10:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        }
      },
      {
        "who": "Priya Shah",
        "ev": "version",
        "what": "uploaded v3 of Al Noor — Reseller Letter",
        "when": "2026-10-25T13:20:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 3
        }
      },
      {
        "who": "Priya Shah",
        "kind": "note",
        "what": "My edits: tenders, a fixed end date so it covers the 2027 tender round, and an apostilled original, which the tender boards ask for.",
        "when": "2026-10-25T13:21:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 3
        }
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "compared v2 and v3 of Al Noor — Reseller Letter",
        "when": "2026-10-25T13:22:00.000Z",
        "ref": {
          "doc": "d4",
          "v": 1
        }
      },
      {
        "who": "Roger Bennett",
        "kind": "note",
        "what": "Fine to issue once RQ-1044 is signed. I will sign the original.",
        "when": "2026-10-26T05:30:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 3
        }
      },
      {
        "who": "Priya Shah",
        "kind": "reply",
        "via": "outlook",
        "what": "Omar says Al Noor’s first tender closes on 12 November, so they need the apostilled letter before then.",
        "when": "2026-10-27T05:05:00.000Z"
      }
    ],
    "documents": [
      {
        "id": "d1",
        "title": "Al Noor — Reseller Letter.docx",
        "versions": [
          {
            "name": "First draft",
            "by": "Clavia",
            "when": "2026-10-21T05:16:00.000Z",
            "file": "Al Noor — Reseller Letter.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Letter of Authorisation"
              },
              {
                "t": "meta",
                "v": "LUMEN ANALYTICS LTD · 1 FINSBURY AVENUE, LONDON EC2M 2PF · REGISTERED IN ENGLAND AND WALES NO. 09876543"
              },
              {
                "t": "p",
                "v": "Our ref: LA/GS/2026/014"
              },
              {
                "t": "p",
                "v": "Date: <mark>[Date of issue]</mark>"
              },
              {
                "t": "p",
                "v": "Al Noor Technology Company"
              },
              {
                "t": "p",
                "v": "Attn: <mark>[Addressee]</mark>"
              },
              {
                "t": "p",
                "v": "<mark>[Distributor address]</mark>"
              },
              {
                "t": "p",
                "v": "Copy: Gulf Systems LLC, Office 1204, Al Habtoor Tower, Dubai, United Arab Emirates (Attn: Omar Haddad, Managing Director)"
              },
              {
                "t": "p",
                "v": "Dear Sir or Madam,"
              },
              {
                "t": "h2",
                "v": "1. About Lumen"
              },
              {
                "t": "p",
                "v": "Lumen Analytics Ltd (\"Lumen\") develops and supplies the Lumen Analytics Platform, a hosted data analytics service (the \"Platform\"). Lumen owns all intellectual property rights in the Platform, its documentation, and the Lumen name and logo."
              },
              {
                "t": "h2",
                "v": "2. Our appointment of Gulf Systems"
              },
              {
                "t": "p",
                "v": "Lumen has appointed Gulf Systems LLC, a limited liability company registered in the Emirate of Dubai under licence number 784512 (\"Gulf Systems\"), as a non-exclusive reseller of the Platform in the United Arab Emirates and the Kingdom of Saudi Arabia under a Reseller Agreement dated <mark>[Reseller Agreement date]</mark> (the \"Reseller Agreement\")."
              },
              {
                "t": "h2",
                "v": "3. Authorisation"
              },
              {
                "t": "p",
                "v": "At Gulf Systems’ request, Lumen confirms that Al Noor Technology Company, a limited liability company registered in the Kingdom of Saudi Arabia under commercial registration number <mark>[Commercial registration no.]</mark> (\"Al Noor\"), is authorised, as a sub-reseller appointed by Gulf Systems, to market, promote and resell subscriptions to the Platform to customers in the Kingdom of Saudi Arabia."
              },
              {
                "t": "h2",
                "v": "4. Scope of this letter"
              },
              {
                "t": "p",
                "v": "This authorisation is non-exclusive. Lumen may appoint other resellers in the Kingdom of Saudi Arabia, and may sell subscriptions to the Platform directly to any customer."
              },
              {
                "t": "p",
                "v": "Al Noor buys subscriptions from Gulf Systems and not from Lumen. Each customer must accept Lumen’s standard customer terms before it is given access to the Platform, and Al Noor may not make any commitment to a customer about the Platform that goes beyond those terms or the Platform documentation."
              },
              {
                "t": "p",
                "v": "Al Noor is not Lumen’s agent, partner or employee, and has no authority to bind Lumen or to make any representation on Lumen’s behalf. It may use the Lumen name and logo only to promote the Platform, and only in accordance with Lumen’s brand guidelines."
              },
              {
                "t": "p",
                "v": "Al Noor must comply with all laws that apply to its activities under this letter, including anti-bribery, sanctions and export control laws."
              },
              {
                "t": "h2",
                "v": "5. Validity"
              },
              {
                "t": "p",
                "v": "This letter takes effect on the date above and remains valid until <mark>[Expiry date]</mark>, unless Lumen revokes it earlier by written notice."
              },
              {
                "t": "p",
                "v": "When this letter ends, Al Noor must stop presenting itself as authorised to resell the Platform. Subscriptions already sold to customers continue for their term in accordance with Lumen’s customer terms."
              },
              {
                "t": "h2",
                "v": "6. Verification"
              },
              {
                "t": "p",
                "v": "Any customer or public authority may confirm the status of this authorisation by writing to partners@lumen.io and quoting the reference above."
              },
              {
                "t": "h2",
                "v": "7. Governing law"
              },
              {
                "t": "p",
                "v": "This letter, and any dispute arising out of or in connection with it, is governed by the laws of England and Wales."
              },
              {
                "t": "p",
                "v": "Yours faithfully,"
              },
              {
                "t": "p",
                "v": "<mark>[Signatory]</mark>, for and on behalf of Lumen Analytics Ltd ………………………… "
              },
              {
                "t": "p",
                "v": "Acknowledged for and on behalf of Gulf Systems LLC by Omar Haddad, Managing Director ………………………… Date ……………"
              }
            ],
            "note": "Drafted from the reseller terms in RQ-1044; blanks for the distributor’s details"
          },
          {
            "name": "Legal draft",
            "by": "Matt Rivera",
            "when": "2026-10-24T06:15:00.000Z",
            "file": "Al Noor — Reseller Letter v2.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Letter of Authorisation"
              },
              {
                "t": "meta",
                "v": "LUMEN ANALYTICS LTD · 1 FINSBURY AVENUE, LONDON EC2M 2PF · REGISTERED IN ENGLAND AND WALES NO. 09876543"
              },
              {
                "t": "p",
                "v": "Our ref: LA/GS/2026/014"
              },
              {
                "t": "p",
                "v": "Date: <mark>[Date of issue]</mark>"
              },
              {
                "t": "p",
                "v": "Al Noor Technology Company"
              },
              {
                "t": "p",
                "v": "Attn: Mr Faisal Al-Qahtani, General Manager"
              },
              {
                "t": "p",
                "v": "Building 3125, King Fahd Road, Al Olaya District, Riyadh 12214, Kingdom of Saudi Arabia"
              },
              {
                "t": "p",
                "v": "Copy: Gulf Systems LLC, Office 1204, Al Habtoor Tower, Dubai, United Arab Emirates (Attn: Omar Haddad, Managing Director)"
              },
              {
                "t": "p",
                "v": "Dear Mr Al-Qahtani,"
              },
              {
                "t": "h2",
                "v": "1. About Lumen"
              },
              {
                "t": "p",
                "v": "Lumen Analytics Ltd (\"Lumen\") develops and supplies the Lumen Analytics Platform, a hosted data analytics service (the \"Platform\"). Lumen owns all intellectual property rights in the Platform, its documentation, and the Lumen name and logo."
              },
              {
                "t": "h2",
                "v": "2. Our appointment of Gulf Systems"
              },
              {
                "t": "p",
                "v": "Lumen has appointed Gulf Systems LLC, a limited liability company registered in the Emirate of Dubai under licence number 784512 (\"Gulf Systems\"), as a non-exclusive reseller of the Platform in the United Arab Emirates and the Kingdom of Saudi Arabia under a Reseller Agreement dated <mark>[Reseller Agreement date]</mark> (the \"Reseller Agreement\")."
              },
              {
                "t": "h2",
                "v": "3. Authorisation"
              },
              {
                "t": "p",
                "v": "At Gulf Systems’ request, Lumen confirms that Al Noor Technology Company, a limited liability company registered in the Kingdom of Saudi Arabia under commercial registration number 1010785412 (\"Al Noor\"), is authorised, as a sub-reseller appointed by Gulf Systems, to market, promote and resell subscriptions to the Platform to customers in the Kingdom of Saudi Arabia."
              },
              {
                "t": "p",
                "v": "For the purposes of the Reseller Agreement, this letter is Lumen’s written consent to Gulf Systems appointing Al Noor as its sub-reseller in the Kingdom of Saudi Arabia."
              },
              {
                "t": "p",
                "v": "The products Al Noor may resell, and the customers excluded from this authorisation, are set out in the Schedule to this letter."
              },
              {
                "t": "h2",
                "v": "4. Scope of this letter"
              },
              {
                "t": "p",
                "v": "This authorisation is non-exclusive. Lumen may appoint other resellers in the Kingdom of Saudi Arabia, and may sell subscriptions to the Platform directly to any customer."
              },
              {
                "t": "p",
                "v": "Al Noor buys subscriptions from Gulf Systems and not from Lumen. Each customer must accept Lumen’s standard customer terms before it is given access to the Platform, and Al Noor may not make any commitment to a customer about the Platform that goes beyond those terms or the Platform documentation."
              },
              {
                "t": "p",
                "v": "Al Noor is not Lumen’s agent, partner or employee, and has no authority to bind Lumen or to make any representation on Lumen’s behalf. It may use the Lumen name and logo only to promote the Platform, and only in accordance with Lumen’s brand guidelines."
              },
              {
                "t": "p",
                "v": "Al Noor must comply with all laws that apply to its activities under this letter, including anti-bribery, sanctions and export control laws."
              },
              {
                "t": "h2",
                "v": "5. Validity"
              },
              {
                "t": "p",
                "v": "This letter takes effect on the date above and remains valid for twelve (12) months, unless it ends earlier under this paragraph. It ends automatically if the Reseller Agreement ends or if Gulf Systems ends its appointment of Al Noor, and Lumen may revoke it at any time by giving thirty (30) days’ written notice to Al Noor and Gulf Systems."
              },
              {
                "t": "p",
                "v": "When this letter ends, Al Noor must stop presenting itself as authorised to resell the Platform. Subscriptions already sold to customers continue for their term in accordance with Lumen’s customer terms."
              },
              {
                "t": "h2",
                "v": "6. Verification"
              },
              {
                "t": "p",
                "v": "Any customer or public authority may confirm the status of this authorisation by writing to partners@lumen.io and quoting the reference above."
              },
              {
                "t": "h2",
                "v": "7. Governing law"
              },
              {
                "t": "p",
                "v": "This letter, and any dispute arising out of or in connection with it, is governed by the laws of England and Wales."
              },
              {
                "t": "p",
                "v": "Yours faithfully,"
              },
              {
                "t": "p",
                "v": "Roger Bennett, General Counsel, for and on behalf of Lumen Analytics Ltd ………………………… "
              },
              {
                "t": "p",
                "v": "Acknowledged for and on behalf of Gulf Systems LLC by Omar Haddad, Managing Director ………………………… Date ……………"
              }
            ],
            "note": "Details from the commercial registration; tied to the Reseller Agreement"
          },
          {
            "name": "Priya’s edits",
            "by": "Priya Shah",
            "when": "2026-10-25T13:20:00.000Z",
            "file": "Al Noor — Reseller Letter v3 (PS edits).docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Letter of Authorisation"
              },
              {
                "t": "meta",
                "v": "LUMEN ANALYTICS LTD · 1 FINSBURY AVENUE, LONDON EC2M 2PF · REGISTERED IN ENGLAND AND WALES NO. 09876543"
              },
              {
                "t": "p",
                "v": "Our ref: LA/GS/2026/014"
              },
              {
                "t": "p",
                "v": "Date: <mark>[Date of issue]</mark>"
              },
              {
                "t": "p",
                "v": "Al Noor Technology Company"
              },
              {
                "t": "p",
                "v": "Attn: Mr Faisal Al-Qahtani, General Manager"
              },
              {
                "t": "p",
                "v": "Building 3125, King Fahd Road, Al Olaya District, Riyadh 12214, Kingdom of Saudi Arabia"
              },
              {
                "t": "p",
                "v": "Copy: Gulf Systems LLC, Office 1204, Al Habtoor Tower, Dubai, United Arab Emirates (Attn: Omar Haddad, Managing Director)"
              },
              {
                "t": "p",
                "v": "Dear Mr Al-Qahtani,"
              },
              {
                "t": "h2",
                "v": "1. About Lumen"
              },
              {
                "t": "p",
                "v": "Lumen Analytics Ltd (\"Lumen\") develops and supplies the Lumen Analytics Platform, a hosted data analytics service (the \"Platform\"). Lumen owns all intellectual property rights in the Platform, its documentation, and the Lumen name and logo."
              },
              {
                "t": "h2",
                "v": "2. Our appointment of Gulf Systems"
              },
              {
                "t": "p",
                "v": "Lumen has appointed Gulf Systems LLC, a limited liability company registered in the Emirate of Dubai under licence number 784512 (\"Gulf Systems\"), as a non-exclusive reseller of the Platform in the United Arab Emirates and the Kingdom of Saudi Arabia under a Reseller Agreement dated <mark>[Reseller Agreement date]</mark> (the \"Reseller Agreement\")."
              },
              {
                "t": "h2",
                "v": "3. Authorisation"
              },
              {
                "t": "p",
                "v": "At Gulf Systems’ request, Lumen confirms that Al Noor Technology Company, a limited liability company registered in the Kingdom of Saudi Arabia under commercial registration number 1010785412 (\"Al Noor\"), is authorised, as a sub-reseller appointed by Gulf Systems, to market, promote and resell subscriptions to the Platform to customers in the Kingdom of Saudi Arabia<ins>, including through public tenders and government procurement portals in its own name</ins>."
              },
              {
                "t": "p",
                "v": "For the purposes of the Reseller Agreement, this letter is Lumen’s written consent to Gulf Systems appointing Al Noor as its sub-reseller in the Kingdom of Saudi Arabia."
              },
              {
                "t": "p",
                "v": "The products Al Noor may resell, and the customers excluded from this authorisation, are set out in the Schedule to this letter."
              },
              {
                "t": "h2",
                "v": "4. Scope of this letter"
              },
              {
                "t": "p",
                "v": "This authorisation is non-exclusive. Lumen may appoint other resellers in the Kingdom of Saudi Arabia, and may sell subscriptions to the Platform directly to any customer."
              },
              {
                "t": "p",
                "v": "Al Noor buys subscriptions from Gulf Systems and not from Lumen. Each customer must accept Lumen’s standard customer terms before it is given access to the Platform, and Al Noor may not make any commitment to a customer about the Platform that goes beyond those terms or the Platform documentation."
              },
              {
                "t": "p",
                "v": "Al Noor is not Lumen’s agent, partner or employee, and has no authority to bind Lumen or to make any representation on Lumen’s behalf. It may use the Lumen name and logo only to promote the Platform, and only in accordance with Lumen’s brand guidelines."
              },
              {
                "t": "p",
                "v": "Al Noor must comply with all laws that apply to its activities under this letter, including anti-bribery, sanctions and export control laws."
              },
              {
                "t": "h2",
                "v": "5. Validity"
              },
              {
                "t": "p",
                "v": "This letter takes effect on the date above and remains valid <del>for twelve (12) months</del><ins>until 31 December 2027</ins>, unless it ends earlier under this paragraph. It ends automatically if the Reseller Agreement ends or if Gulf Systems ends its appointment of Al Noor, and Lumen may revoke it at any time by giving thirty (30) days’ written notice to Al Noor and Gulf Systems."
              },
              {
                "t": "p",
                "v": "When this letter ends, Al Noor must stop presenting itself as authorised to resell the Platform. Subscriptions already sold to customers continue for their term in accordance with Lumen’s customer terms."
              },
              {
                "t": "h2",
                "v": "6. Verification"
              },
              {
                "t": "p",
                "v": "Any customer or public authority may confirm the status of this authorisation by writing to partners@lumen.io and quoting the reference above.<ins> On Al Noor’s reasonable request and at its cost, Lumen will provide a signed original of this letter bearing an apostille, for use in tenders.</ins>"
              },
              {
                "t": "h2",
                "v": "7. Governing law"
              },
              {
                "t": "p",
                "v": "This letter, and any dispute arising out of or in connection with it, is governed by the laws of England and Wales."
              },
              {
                "t": "p",
                "v": "Yours faithfully,"
              },
              {
                "t": "p",
                "v": "Roger Bennett, General Counsel, for and on behalf of Lumen Analytics Ltd ………………………… "
              },
              {
                "t": "p",
                "v": "Acknowledged for and on behalf of Gulf Systems LLC by Omar Haddad, Managing Director ………………………… Date ……………"
              }
            ],
            "note": "Tenders, an end date of 31 December 2027, and an apostilled original"
          }
        ]
      },
      {
        "id": "d2",
        "title": "Al Noor — Commercial Registration.pdf",
        "versions": [
          {
            "name": "From Gulf Systems",
            "by": "Priya Shah",
            "when": "2026-10-23T12:42:00.000Z",
            "file": "Al Noor — Commercial Registration.pdf",
            "blocks": [
              {
                "t": "h1",
                "v": "Commercial Registration — Certified English Translation"
              },
              {
                "t": "meta",
                "v": "KINGDOM OF SAUDI ARABIA · MINISTRY OF COMMERCE · TRANSLATED FROM THE ARABIC ORIGINAL"
              },
              {
                "t": "h2",
                "v": "Company"
              },
              {
                "t": "p",
                "v": "Name: Al Noor Technology Company (شركة النور للتقنية)"
              },
              {
                "t": "p",
                "v": "Legal form: Limited liability company"
              },
              {
                "t": "p",
                "v": "Commercial registration no.: 1010785412"
              },
              {
                "t": "p",
                "v": "Unified national number: 7004857321"
              },
              {
                "t": "p",
                "v": "Date of registration: 3 May 2015"
              },
              {
                "t": "p",
                "v": "Capital: SAR 2,000,000 (two million Saudi riyals), fully paid"
              },
              {
                "t": "p",
                "v": "VAT registration no.: 310478596300003"
              },
              {
                "t": "h2",
                "v": "Head office"
              },
              {
                "t": "p",
                "v": "Building 3125, King Fahd Road, Al Olaya District, Riyadh 12214, additional no. 6890, Kingdom of Saudi Arabia"
              },
              {
                "t": "h2",
                "v": "Activities"
              },
              {
                "t": "p",
                "v": "Wholesale and retail sale of computers, peripherals and software."
              },
              {
                "t": "p",
                "v": "Installation, configuration and maintenance of software and network systems."
              },
              {
                "t": "p",
                "v": "Computer systems integration and related technical consultancy."
              },
              {
                "t": "h2",
                "v": "Managers and partners"
              },
              {
                "t": "p",
                "v": "General Manager: Faisal Al-Qahtani, with full authority to represent the company and sign on its behalf."
              },
              {
                "t": "p",
                "v": "Partners: Faisal Al-Qahtani (60%); Saad Al-Dosari (40%)."
              },
              {
                "t": "h2",
                "v": "Chamber of Commerce"
              },
              {
                "t": "p",
                "v": "Member of the Riyadh Chamber of Commerce, membership no. 284117, valid until 2 March 2027."
              },
              {
                "t": "h2",
                "v": "Status"
              },
              {
                "t": "p",
                "v": "Status: Active"
              },
              {
                "t": "p",
                "v": "Annual confirmation due: 22 March 2027"
              },
              {
                "t": "h2",
                "v": "Translator’s certificate"
              },
              {
                "t": "p",
                "v": "We certify that this is a true and complete English translation of the Arabic commercial registration extract issued by the Ministry of Commerce and presented to us on 7 October 2026. Dar Al Bayan Legal Translation, Riyadh, licence no. 41/2208."
              }
            ],
            "note": "Sent by Omar Haddad"
          }
        ]
      },
      {
        "id": "d3",
        "title": "Territory Schedule.docx",
        "versions": [
          {
            "name": "Legal draft",
            "by": "Matt Rivera",
            "when": "2026-10-24T07:05:00.000Z",
            "file": "Territory Schedule.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Territory Schedule"
              },
              {
                "t": "meta",
                "v": "SCHEDULE TO THE LETTER OF AUTHORISATION FOR AL NOOR TECHNOLOGY COMPANY · REF. LA/GS/2026/014"
              },
              {
                "t": "h2",
                "v": "Part A: Territory"
              },
              {
                "t": "p",
                "v": "The Kingdom of Saudi Arabia. Al Noor may not market or resell subscriptions to the Platform outside the Kingdom, or to a customer it knows intends to use the Platform mainly outside the Kingdom, without Lumen’s prior written consent."
              },
              {
                "t": "h2",
                "v": "Part B: Products"
              },
              {
                "t": "p",
                "v": "1. Lumen Analytics Platform, Standard edition."
              },
              {
                "t": "p",
                "v": "2. Lumen Analytics Platform, Enterprise edition."
              },
              {
                "t": "p",
                "v": "3. Data Connectors add-on."
              },
              {
                "t": "p",
                "v": "4. Premium Support, delivered by Gulf Systems as first line with Lumen as second line."
              },
              {
                "t": "p",
                "v": "Not included: the Grid Analytics module, and any professional services delivered by Lumen. Al Noor should refer requests for either to Gulf Systems."
              },
              {
                "t": "h2",
                "v": "Part C: How Al Noor may sell"
              },
              {
                "t": "p",
                "v": "Directly to customers in the private sector, and through public tenders and government procurement in its own name. Al Noor may not appoint resellers of its own."
              },
              {
                "t": "p",
                "v": "Prices to customers are for Al Noor to set. Lumen’s published list prices and Gulf Systems’ discount are not to be disclosed to customers."
              },
              {
                "t": "h2",
                "v": "Part D: Excluded customers"
              },
              {
                "t": "p",
                "v": "Any customer that has a direct subscription with Lumen, or is in a pilot with Lumen, on the date of this letter. Lumen Partnerships keeps the list and will give it to Gulf Systems in confidence; Al Noor will receive it from Gulf Systems."
              },
              {
                "t": "h2",
                "v": "Part E: Contacts"
              },
              {
                "t": "p",
                "v": "Lumen: Priya Shah, Head of Partnerships, partners@lumen.io."
              },
              {
                "t": "p",
                "v": "Gulf Systems: Omar Haddad, Managing Director, omar@gulfsystems.ae."
              },
              {
                "t": "p",
                "v": "Al Noor: Faisal Al-Qahtani, General Manager."
              }
            ]
          }
        ]
      },
      {
        "id": "d4",
        "title": "Al Noor — Reseller Letter — v2 vs v3.docx",
        "versions": [
          {
            "name": "Comparison",
            "by": "Clavia",
            "when": "2026-10-25T13:20:00.000Z",
            "file": "Al Noor — Reseller Letter — v2 vs v3.docx",
            "note": "What changed from v2 (Legal draft) to v3 (Priya’s edits)",
            "blocks": [
              {
                "t": "h1",
                "v": "Letter of Authorisation"
              },
              {
                "t": "p",
                "v": "LUMEN ANALYTICS LTD · 1 FINSBURY AVENUE, LONDON EC2M 2PF · REGISTERED IN ENGLAND AND WALES NO. 09876543"
              },
              {
                "t": "p",
                "v": "Our ref: LA/GS/2026/014"
              },
              {
                "t": "p",
                "v": "Date: [Date of issue]"
              },
              {
                "t": "p",
                "v": "Al Noor Technology Company"
              },
              {
                "t": "p",
                "v": "Attn: Mr Faisal Al-Qahtani, General Manager"
              },
              {
                "t": "p",
                "v": "Building 3125, King Fahd Road, Al Olaya District, Riyadh 12214, Kingdom of Saudi Arabia"
              },
              {
                "t": "p",
                "v": "Copy: Gulf Systems LLC, Office 1204, Al Habtoor Tower, Dubai, United Arab Emirates (Attn: Omar Haddad, Managing Director)"
              },
              {
                "t": "p",
                "v": "Dear Mr Al-Qahtani,"
              },
              {
                "t": "h2",
                "v": "1. About Lumen"
              },
              {
                "t": "p",
                "v": "Lumen Analytics Ltd (\"Lumen\") develops and supplies the Lumen Analytics Platform, a hosted data analytics service (the \"Platform\"). Lumen owns all intellectual property rights in the Platform, its documentation, and the Lumen name and logo."
              },
              {
                "t": "h2",
                "v": "2. Our appointment of Gulf Systems"
              },
              {
                "t": "p",
                "v": "Lumen has appointed Gulf Systems LLC, a limited liability company registered in the Emirate of Dubai under licence number 784512 (\"Gulf Systems\"), as a non-exclusive reseller of the Platform in the United Arab Emirates and the Kingdom of Saudi Arabia under a Reseller Agreement dated [Reseller Agreement date] (the \"Reseller Agreement\")."
              },
              {
                "t": "h2",
                "v": "3. Authorisation"
              },
              {
                "t": "p",
                "v": "At Gulf Systems’ request, Lumen confirms that Al Noor Technology Company, a limited liability company registered in the Kingdom of Saudi Arabia under commercial registration number 1010785412 (\"Al Noor\"), is authorised, as a sub-reseller appointed by Gulf Systems, to market, promote and resell subscriptions to the Platform to customers in the Kingdom of Saudi <del data-c=\"1\">Arabia.</del> <ins data-c=\"1\">Arabia, including through public tenders and government procurement portals in its own name.</ins>"
              },
              {
                "t": "p",
                "v": "For the purposes of the Reseller Agreement, this letter is Lumen’s written consent to Gulf Systems appointing Al Noor as its sub-reseller in the Kingdom of Saudi Arabia."
              },
              {
                "t": "p",
                "v": "The products Al Noor may resell, and the customers excluded from this authorisation, are set out in the Schedule to this letter."
              },
              {
                "t": "h2",
                "v": "4. Scope of this letter"
              },
              {
                "t": "p",
                "v": "This authorisation is non-exclusive. Lumen may appoint other resellers in the Kingdom of Saudi Arabia, and may sell subscriptions to the Platform directly to any customer."
              },
              {
                "t": "p",
                "v": "Al Noor buys subscriptions from Gulf Systems and not from Lumen. Each customer must accept Lumen’s standard customer terms before it is given access to the Platform, and Al Noor may not make any commitment to a customer about the Platform that goes beyond those terms or the Platform documentation."
              },
              {
                "t": "p",
                "v": "Al Noor is not Lumen’s agent, partner or employee, and has no authority to bind Lumen or to make any representation on Lumen’s behalf. It may use the Lumen name and logo only to promote the Platform, and only in accordance with Lumen’s brand guidelines."
              },
              {
                "t": "p",
                "v": "Al Noor must comply with all laws that apply to its activities under this letter, including anti-bribery, sanctions and export control laws."
              },
              {
                "t": "h2",
                "v": "5. Validity"
              },
              {
                "t": "p",
                "v": "This letter takes effect on the date above and remains valid <del data-c=\"2\">for twelve (12) months, unless it ends earlier under this paragraph. It ends automatically if the Reseller Agreement ends or if Gulf Systems ends its appointment of Al Noor, and Lumen may revoke it at any time by giving thirty (30) days’ written notice to Al Noor and Gulf Systems.</del> <ins data-c=\"2\">until 31 December 2027, unless it ends earlier under this paragraph. It ends automatically if the Reseller Agreement ends or if Gulf Systems ends its appointment of Al Noor, and Lumen may revoke it at any time by giving thirty (30) days’ written notice to Al Noor and Gulf Systems.</ins>"
              },
              {
                "t": "p",
                "v": "When this letter ends, Al Noor must stop presenting itself as authorised to resell the Platform. Subscriptions already sold to customers continue for their term in accordance with Lumen’s customer terms."
              },
              {
                "t": "h2",
                "v": "6. Verification"
              },
              {
                "t": "p",
                "v": "Any customer or public authority may confirm the status of this authorisation by writing to partners@lumen.io and quoting the reference above.<ins data-c=\"3\"> On Al Noor’s reasonable request and at its cost, Lumen will provide a signed original of this letter bearing an apostille, for use in tenders.</ins>"
              },
              {
                "t": "h2",
                "v": "7. Governing law"
              },
              {
                "t": "p",
                "v": "This letter, and any dispute arising out of or in connection with it, is governed by the laws of England and Wales."
              },
              {
                "t": "p",
                "v": "Yours faithfully,"
              },
              {
                "t": "p",
                "v": "Roger Bennett, General Counsel, for and on behalf of Lumen Analytics Ltd …………………………"
              },
              {
                "t": "p",
                "v": "Acknowledged for and on behalf of Gulf Systems LLC by Omar Haddad, Managing Director ………………………… Date ……………"
              }
            ],
            "cmp": {
              "from": {
                "v": 2,
                "name": "Legal draft"
              },
              "to": {
                "v": 3,
                "name": "Priya’s edits"
              },
              "changes": 3,
              "ins": 3,
              "del": 2,
              "summary": [
                {
                  "head": "3. Authorisation",
                  "c": 1,
                  "n": 1,
                  "del": "Arabia.",
                  "ins": "Arabia, including through public tenders and government procurement…"
                },
                {
                  "head": "5. Validity",
                  "c": 2,
                  "n": 1,
                  "del": "for twelve (12) months, unless it ends earlier under this paragraph.…",
                  "ins": "until 31 December 2027, unless it ends earlier under this paragraph.…"
                },
                {
                  "head": "6. Verification",
                  "c": 3,
                  "n": 1,
                  "del": "",
                  "ins": "On Al Noor’s reasonable request and at its cost, Lumen will provide…"
                }
              ]
            }
          }
        ]
      }
    ],
    "people": [
      {
        "name": "Priya Shah",
        "role": "Submitter · Partnerships",
        "side": "business",
        "email": "priya.shah@clavia.app"
      },
      {
        "name": "Roger Bennett",
        "role": "General Counsel · Signs the letter",
        "side": "legal",
        "email": "roger.bennett@clavia.app"
      },
      {
        "name": "Daniel Okafor",
        "role": "Account Executive",
        "side": "business",
        "email": "daniel.okafor@clavia.app"
      },
      {
        "name": "Omar Haddad",
        "role": "Managing Director, Gulf Systems",
        "side": "counterparty",
        "email": "omar@gulfsystems.ae"
      },
      {
        "name": "Faisal Al-Qahtani",
        "role": "General Manager, Al Noor Technology",
        "side": "counterparty",
        "email": "f.alqahtani@alnoor-tech.com.sa"
      }
    ],
    "stage": 1,
    "template": "authorisation-letter",
    "address": "Office 1204, Al Habtoor Tower, Dubai, United Arab Emirates",
    "law": "England and Wales",
    "purpose": "Authorising Al Noor Technology to resell the Analytics Platform in Saudi Arabia",
    "stages": [
      "Intake",
      "Drafting",
      "Negotiation",
      "Signing",
      "Signed"
    ],
    "comments": [
      {
        "id": "wc1",
        "doc": "d1",
        "v": 1,
        "clause": "2. Our appointment of Gulf Systems",
        "quote": "Reseller Agreement dated",
        "by": "Matt Rivera",
        "to": "Roger Bennett",
        "text": "The reseller agreement in RQ-1044 is not signed yet. Do we issue this now, or hold it until RQ-1044 is signed?",
        "when": "2026-10-22T16:27:37.709Z",
        "status": "closed",
        "thread": [
          {
            "who": "Roger Bennett",
            "text": "Hold it. Date it the day RQ-1044 is signed and send the two together. It must also end when the Reseller Agreement ends.",
            "when": "2026-10-22T18:51:37.709Z"
          },
          {
            "who": "Matt Rivera",
            "text": "Done in v2. Paragraph 5 ties it to the Reseller Agreement, and the date stays blank until signing.",
            "when": "2026-10-24T16:27:37.709Z"
          }
        ],
        "draft": null
      },
      {
        "id": "wc2",
        "doc": "d1",
        "v": 3,
        "clause": "5. Validity",
        "quote": "until 31 December 2027",
        "by": "Matt Rivera",
        "to": "Roger Bennett",
        "text": "Priya moved the end date from 12 months to 31 December 2027 so it covers next year’s tender round. The Reseller Agreement runs 24 months, so this sits inside it, and it still ends early if that does. OK with you?",
        "when": "2026-10-26T23:39:37.709Z",
        "status": "open",
        "thread": [],
        "draft": null
      },
      {
        "id": "wc3",
        "doc": "d1",
        "v": 3,
        "clause": "3. Authorisation",
        "quote": "including through public tenders and government procurement portals in its own name",
        "by": "Matt Rivera",
        "to": "Priya Shah",
        "text": "Do Al Noor bid in their own name, or do the tender boards want us as the bidder? If it is us, this letter is not enough.",
        "when": "2026-10-25T21:15:37.709Z",
        "status": "replied",
        "thread": [
          {
            "who": "Priya Shah",
            "text": "Their own name. The boards only want proof that the vendor has authorised them, and this letter is what they will attach.",
            "when": "2026-10-26T02:03:37.709Z"
          }
        ],
        "draft": null
      },
      {
        "id": "wc4",
        "doc": "d1",
        "v": 3,
        "clause": "6. Verification",
        "quote": "bearing an apostille",
        "by": "Roger Bennett",
        "to": "Matt Rivera",
        "text": "The original has to be notarised before it can be apostilled, and our notary needs a few days. Can you book it for the day RQ-1044 is signed?",
        "when": "2026-10-27T04:27:37.709Z",
        "status": "open",
        "thread": [
          {
            "who": "Roger Bennett",
            "text": "assigned this to Matt Rivera",
            "when": "2026-10-27T04:27:37.709Z",
            "sys": true
          }
        ],
        "draft": null,
        "assignee": "Matt Rivera"
      },
      {
        "id": "wc5",
        "doc": "d1",
        "v": 3,
        "clause": "4. Scope of this letter",
        "quote": "This authorisation is non-exclusive.",
        "by": "Priya Shah",
        "to": "Matt Rivera",
        "text": "Omar asked whether we can call Al Noor our exclusive partner in Riyadh. I said I would check.",
        "when": "2026-10-26T06:51:37.709Z",
        "status": "closed",
        "thread": [
          {
            "who": "Matt Rivera",
            "text": "No. Gulf Systems is non-exclusive, so Al Noor cannot be exclusive either. The sentence stays.",
            "when": "2026-10-26T09:15:37.709Z"
          },
          {
            "who": "Priya Shah",
            "text": "Told Omar. He expected that.",
            "when": "2026-10-26T14:03:37.709Z"
          }
        ],
        "draft": null
      },
      {
        "id": "wc6",
        "doc": "d2",
        "v": 1,
        "clause": "Status",
        "quote": "Annual confirmation due: 22 March 2027",
        "by": "Matt Rivera",
        "to": "Priya Shah",
        "text": "Their annual CR confirmation falls due before this letter ends. Can you ask Omar for the confirmed extract next March so we keep it on file?",
        "when": "2026-10-24T02:03:37.709Z",
        "status": "open",
        "thread": [
          {
            "who": "Matt Rivera",
            "text": "assigned this to Priya Shah",
            "when": "2026-10-24T02:03:37.709Z",
            "sys": true
          }
        ],
        "draft": null,
        "assignee": "Priya Shah"
      },
      {
        "id": "wc7",
        "doc": "d3",
        "v": 1,
        "clause": "Part D: Excluded customers",
        "quote": "a direct subscription with Lumen",
        "by": "Daniel Okafor",
        "to": "Priya Shah",
        "text": "We have two direct pilots in Riyadh. If Al Noor never sees the excluded list they will end up bidding against us.",
        "when": "2026-10-25T02:03:37.709Z",
        "status": "replied",
        "thread": [
          {
            "who": "Priya Shah",
            "text": "The list goes to Omar once the Gulf Systems NDA is signed, so it is covered, and he passes it to Al Noor.",
            "when": "2026-10-25T06:51:37.709Z"
          }
        ],
        "draft": null
      }
    ]
  },
  {
    "deal": "Gulf Systems — channel launch",
    "counterparty": "Gulf Systems LLC",
    "team": "Partnerships",
    "submitter": "Priya Shah",
    "attorney": "Grace Coleman",
    "status": "progress",
    "source": "outlook",
    "created": "2026-10-21T05:12:00.000Z",
    "updated": "2026-10-27T04:50:00.000Z",
    "id": "RQ-1050",
    "title": "Mutual NDA with Gulf Systems before the technical workshop",
    "type": "NDA",
    "due": "2026-10-30T13:00:00.000Z",
    "urgent": true,
    "detail": "A mutual NDA with Gulf Systems, signed before the technical workshop on the 22nd. Omar Haddad signs for them.",
    "activity": [
      {
        "who": "Priya Shah",
        "ev": "submit",
        "what": "emailed legal@lumen.io",
        "via": "outlook",
        "msg": {
          "subject": "Gulf Systems: NDA before the workshop, and a letter for their distributor",
          "body": "Hi legal,\n\nTwo things for Gulf Systems, please:\n\n1. They want a mutual NDA signed before the technical workshop on the 22nd. Omar Haddad will sign for them.\n2. Their distributor in Riyadh needs a letter from us confirming they are authorised to resell the platform in Saudi Arabia.\n\nThe first is the urgent one.\n\nThanks,\nPriya"
        },
        "when": "2026-10-21T05:12:00.000Z"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "made 2 requests from this email",
        "links": [
          "RQ-1050",
          "RQ-1051"
        ],
        "when": "2026-10-21T05:13:00.000Z"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "let Priya know it’s with legal, with a link to follow it",
        "via": "outlook",
        "portal": true,
        "when": "2026-10-21T05:13:30.000Z"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "matched this to the Mutual NDA template",
        "when": "2026-10-21T05:14:00.000Z"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "drafted v1 from the Mutual NDA template, with four blanks for legal",
        "when": "2026-10-21T05:15:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 1
        }
      },
      {
        "who": "Roger Bennett",
        "ev": "assign",
        "what": "assigned this to Grace Coleman",
        "when": "2026-10-21T05:40:00.000Z"
      },
      {
        "who": "Grace Coleman",
        "ev": "status",
        "what": "moved this to Drafting",
        "when": "2026-10-21T06:05:00.000Z"
      },
      {
        "who": "Grace Coleman",
        "kind": "reply",
        "to": "Priya",
        "via": "outlook",
        "what": "Picking this up. Three things for the draft: what will each side show at the workshop, who is coming from Gulf Systems, and is there any reason not to use English law? Omar signs for them, I take it.",
        "when": "2026-10-21T06:20:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 1
        }
      },
      {
        "who": "Priya Shah",
        "kind": "reply",
        "via": "outlook",
        "what": "Our roadmap, the connector architecture and partner pricing; their pipeline and integration plans. Omar will send names. English law is what we used on the reseller paper, so let’s keep it. And yes, Omar signs.",
        "when": "2026-10-21T07:02:00.000Z"
      },
      {
        "who": "Grace Coleman",
        "ev": "version",
        "what": "uploaded v2 of Gulf Systems — Mutual NDA",
        "when": "2026-10-22T05:30:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        }
      },
      {
        "who": "Grace Coleman",
        "kind": "note",
        "what": "Purpose, workshop date and a three-year term filled in. Roger signs for us, Omar Haddad for Gulf Systems.",
        "when": "2026-10-22T05:31:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        }
      },
      {
        "who": "Grace Coleman",
        "ev": "email",
        "what": "emailed v2 to Omar Haddad and Layla Mansour",
        "when": "2026-10-22T05:48:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        }
      },
      {
        "who": "Grace Coleman",
        "ev": "status",
        "what": "moved this to Negotiation",
        "when": "2026-10-22T05:49:00.000Z"
      },
      {
        "who": "Priya Shah",
        "ev": "version",
        "what": "uploaded Schedule 1 — Workshop Attendees.docx",
        "when": "2026-10-23T11:10:00.000Z",
        "ref": {
          "doc": "d2",
          "v": 1
        }
      },
      {
        "who": "Priya Shah",
        "ev": "version",
        "what": "uploaded v2 of Schedule 1 — Workshop Attendees",
        "when": "2026-10-24T06:30:00.000Z",
        "ref": {
          "doc": "d2",
          "v": 2
        }
      },
      {
        "who": "Priya Shah",
        "kind": "note",
        "what": "Omar sent their attendee list. Two of them are from Gulf Systems Arabia in Riyadh.",
        "when": "2026-10-24T06:31:00.000Z",
        "ref": {
          "doc": "d2",
          "v": 2
        }
      },
      {
        "who": "Grace Coleman",
        "ev": "version",
        "what": "uploaded v3 of Gulf Systems — Mutual NDA",
        "when": "2026-10-25T10:20:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 3
        }
      },
      {
        "who": "Grace Coleman",
        "kind": "note",
        "what": "Gulf Systems’ markup, from Layla Mansour, their legal counsel.",
        "when": "2026-10-25T10:21:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 3
        }
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "compared v2 and v3 of Gulf Systems — Mutual NDA",
        "when": "2026-10-25T10:22:00.000Z",
        "ref": {
          "doc": "d3",
          "v": 1
        }
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "read Gulf Systems’ redline against the Mutual NDA playbook: 6 changes, 3 of them outside it",
        "when": "2026-10-25T10:23:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 3
        }
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "finished the first pass on v3 of the Mutual NDA",
        "first": {
          "doc": "d1",
          "v": 3
        },
        "when": "2026-10-25T10:23:00.000Z"
      },
      {
        "who": "Grace Coleman",
        "kind": "note",
        "what": "Three that matter: spoken information only counts if it is summarised in writing within 30 days, a new residuals clause, and DIFC law and courts. Two years and the affiliates change are fine. I would keep our wording on the first two and take DIFC, with Roger’s sign-off.",
        "when": "2026-10-25T12:45:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 3
        }
      },
      {
        "who": "Grace Coleman",
        "ev": "assign",
        "what": "asked Roger Bennett to sign off on DIFC law",
        "when": "2026-10-26T05:50:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 3
        }
      },
      {
        "who": "Roger Bennett",
        "kind": "note",
        "what": "Strike the residuals clause, no question. I am minded to agree DIFC; I will confirm once I have checked enforcement with our Dubai counsel.",
        "when": "2026-10-26T06:15:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 3
        }
      },
      {
        "who": "Priya Shah",
        "kind": "reply",
        "via": "outlook",
        "what": "Omar asks whether we can sign by Monday. Their team flies in on the 21st.",
        "when": "2026-10-27T04:50:00.000Z"
      }
    ],
    "documents": [
      {
        "id": "d1",
        "title": "Gulf Systems — Mutual NDA.docx",
        "source": "mutual-nda",
        "versions": [
          {
            "name": "First draft",
            "by": "Clavia",
            "when": "2026-10-21T05:15:00.000Z",
            "file": "Gulf Systems — Mutual NDA.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Mutual Non-Disclosure Agreement"
              },
              {
                "t": "meta",
                "v": "BETWEEN LUMEN ANALYTICS LTD AND GULF SYSTEMS LLC"
              },
              {
                "t": "p",
                "v": "This Agreement is made on <mark>[Effective date]</mark> between:"
              },
              {
                "t": "p",
                "v": "(1) Lumen Analytics Ltd, a company registered in England and Wales under number 09876543 whose registered office is at 1 Finsbury Avenue, London EC2M 2PF (\"Lumen\"); and"
              },
              {
                "t": "p",
                "v": "(2) Gulf Systems LLC, a limited liability company registered in the Emirate of Dubai under licence number 784512 whose principal office is at Office 1204, Al Habtoor Tower, Dubai, United Arab Emirates (\"Gulf Systems\"),"
              },
              {
                "t": "p",
                "v": "each a \"party\" and together the \"parties\"."
              },
              {
                "t": "h2",
                "v": "Background"
              },
              {
                "t": "p",
                "v": "(A) The parties are discussing <mark>[Purpose]</mark>, and will hold a technical workshop on <mark>[Workshop date and place]</mark> to take those discussions forward."
              },
              {
                "t": "p",
                "v": "(B) Each party expects to disclose Confidential Information to the other in the course of those discussions, and wishes to protect it on the terms of this Agreement."
              },
              {
                "t": "h2",
                "v": "1. Definitions"
              },
              {
                "t": "p",
                "v": "<b>1.1</b> In this Agreement: \"Business Day\" means a day other than a Saturday, Sunday or public holiday in London or Dubai; \"Disclosing Party\" means the party that discloses Confidential Information, directly or through its Representatives; \"Purpose\" means evaluating the partnership described in recital (A), including at the Workshop; \"Receiving Party\" means the party that receives Confidential Information; \"Representatives\" means, in relation to a party, its employees, officers, contractors and professional advisers; and \"Workshop\" means the technical workshop referred to in recital (A) and any follow-up session the parties agree in writing."
              },
              {
                "t": "p",
                "v": "<b>1.2</b> Headings do not affect interpretation. Schedule 1 forms part of this Agreement. \"Including\" and similar words do not limit the words that come before them."
              },
              {
                "t": "h2",
                "v": "2. Confidential Information"
              },
              {
                "t": "p",
                "v": "<b>2.1</b> \"Confidential Information\" means all information of a confidential nature disclosed by or on behalf of the Disclosing Party to the Receiving Party, before or after the date of this Agreement, in writing, orally, visually, electronically or by any other means, that is marked confidential or that a reasonable person would understand to be confidential. It includes product roadmaps, source code, system architecture, integration designs, pricing, customer and pipeline information, the information described in Schedule 1, and the existence and terms of this Agreement."
              },
              {
                "t": "p",
                "v": "<b>2.2</b> Confidential Information does not include information that the Receiving Party can show: (a) is or becomes generally available to the public other than through a breach of this Agreement; (b) was lawfully in its possession before disclosure, free of any duty of confidence; (c) is independently developed by or for it without use of the Confidential Information; or (d) is lawfully received from a third party who is free to disclose it."
              },
              {
                "t": "h2",
                "v": "3. Obligations of Confidentiality"
              },
              {
                "t": "p",
                "v": "<b>3.1</b> The Receiving Party shall: (a) use the Confidential Information only for the Purpose; (b) keep it secure, using at least the care it uses to protect its own confidential information and in any event no less than reasonable care; (c) not disclose it to any person except in accordance with clause 4 or clause 5; and (d) not copy it or reduce it to writing except as reasonably needed for the Purpose."
              },
              {
                "t": "p",
                "v": "<b>3.2</b> The Receiving Party shall not reverse engineer, decompile or disassemble any software, prototype or sample provided under this Agreement, or use any demonstration environment made available to it for any purpose other than the Purpose."
              },
              {
                "t": "p",
                "v": "<b>3.3</b> The Receiving Party shall notify the Disclosing Party promptly in writing if it becomes aware of any unauthorised use or disclosure of the Confidential Information, and shall take reasonable steps to stop it."
              },
              {
                "t": "h2",
                "v": "4. Representatives"
              },
              {
                "t": "p",
                "v": "<b>4.1</b> The Receiving Party may disclose Confidential Information to those of its Representatives who need to know it for the Purpose, provided that it tells them of its confidential nature before disclosure and ensures that they comply with this Agreement as if they were party to it."
              },
              {
                "t": "p",
                "v": "<b>4.2</b> The Receiving Party is responsible for any act or omission of its Representatives that would be a breach of this Agreement if it had been done by the Receiving Party."
              },
              {
                "t": "h2",
                "v": "5. Compelled Disclosure"
              },
              {
                "t": "p",
                "v": "<b>5.1</b> The Receiving Party may disclose Confidential Information to the extent required by law, by any governmental or regulatory authority, or by a court of competent jurisdiction, provided that, to the extent it is lawful to do so, it gives the Disclosing Party as much notice as is practicable, takes into account the Disclosing Party’s reasonable requests about the content and timing of the disclosure, and discloses only the minimum required."
              },
              {
                "t": "h2",
                "v": "6. Term"
              },
              {
                "t": "p",
                "v": "<b>6.1</b> This Agreement applies to Confidential Information disclosed during the twelve (12) months after the date above. The obligations in clauses 2 to 5 continue for <mark>[Confidentiality period]</mark> from the date of each disclosure, except that, for source code and trade secrets, they continue for as long as the information remains confidential."
              },
              {
                "t": "p",
                "v": "<b>6.2</b> Either party may end the period during which information is disclosed under this Agreement by giving the other thirty (30) days’ written notice. Ending it does not affect the obligations in respect of information already disclosed."
              },
              {
                "t": "h2",
                "v": "7. Return and Destruction"
              },
              {
                "t": "p",
                "v": "<b>7.1</b> Within ten (10) Business Days of the Disclosing Party’s written request, the Receiving Party shall return or destroy all documents and materials containing the Disclosing Party’s Confidential Information and, if asked, confirm in writing that it has done so."
              },
              {
                "t": "p",
                "v": "<b>7.2</b> The Receiving Party may keep one archival copy where required by law or regulation, and need not delete electronic copies held in routine back-up systems, provided that any copy it keeps remains subject to this Agreement for as long as it is kept."
              },
              {
                "t": "h2",
                "v": "8. No Licence, Warranty or Further Obligation"
              },
              {
                "t": "p",
                "v": "<b>8.1</b> All Confidential Information remains the property of the Disclosing Party. No licence of any patent, copyright, trade mark or other intellectual property right is granted by this Agreement, other than the limited right to use the Confidential Information for the Purpose."
              },
              {
                "t": "p",
                "v": "<b>8.2</b> Confidential Information is provided \"as is\". The Disclosing Party gives no warranty as to its accuracy or completeness, and has no liability for the Receiving Party’s use of it, except as set out in a later written agreement between the parties."
              },
              {
                "t": "p",
                "v": "<b>8.3</b> Nothing in this Agreement obliges either party to enter into any further agreement, including the reseller agreement the parties are negotiating, or prevents either party from discussing similar arrangements with others, provided it does not use the other party’s Confidential Information to do so."
              },
              {
                "t": "h2",
                "v": "9. Remedies"
              },
              {
                "t": "p",
                "v": "<b>9.1</b> Each party acknowledges that damages alone may not be an adequate remedy for a breach of this Agreement, and that the other party is entitled to seek an injunction, specific performance or other equitable relief for any threatened or actual breach, in addition to any other remedy available to it."
              },
              {
                "t": "h2",
                "v": "10. Data Protection"
              },
              {
                "t": "p",
                "v": "<b>10.1</b> The parties do not expect to share personal data under this Agreement, other than the business contact details of the people involved in the discussions and the Workshop. Each party shall process any such personal data in accordance with the data protection laws that apply to it, including the UK GDPR and Federal Decree-Law No. 45 of 2021 of the United Arab Emirates."
              },
              {
                "t": "h2",
                "v": "11. General"
              },
              {
                "t": "p",
                "v": "<b>11.1</b> This Agreement is the entire agreement between the parties about its subject matter and replaces any earlier understanding about it. Any variation must be in writing and signed by both parties."
              },
              {
                "t": "p",
                "v": "<b>11.2</b> Neither party may assign or transfer any of its rights or obligations under this Agreement without the other party’s prior written consent."
              },
              {
                "t": "p",
                "v": "<b>11.3</b> Any notice under this Agreement shall be in writing and delivered by hand or by international courier to the address of the other party set out above."
              },
              {
                "t": "p",
                "v": "<b>11.4</b> This Agreement may be signed in any number of counterparts, including by electronic signature, each of which is an original and which together form one agreement."
              },
              {
                "t": "h2",
                "v": "12. Governing Law and Jurisdiction"
              },
              {
                "t": "p",
                "v": "<b>12.1</b> This Agreement and any dispute or claim arising out of or in connection with it, including non-contractual disputes or claims, are governed by the laws of England and Wales."
              },
              {
                "t": "p",
                "v": "<b>12.2</b> The courts of England and Wales have exclusive jurisdiction to settle any dispute or claim arising out of or in connection with this Agreement."
              },
              {
                "t": "p",
                "v": "Signed for and on behalf of Lumen Analytics Ltd by <mark>[Our signatory]</mark> ………………………… Date ……………"
              },
              {
                "t": "p",
                "v": "Signed for and on behalf of Gulf Systems LLC by its authorised signatory ………………………… Date ……………"
              }
            ],
            "note": "Drafted from the Mutual NDA template; four blanks left for legal"
          },
          {
            "name": "Sent to Gulf Systems",
            "by": "Grace Coleman",
            "when": "2026-10-22T05:30:00.000Z",
            "file": "Gulf Systems — Mutual NDA v2.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Mutual Non-Disclosure Agreement"
              },
              {
                "t": "meta",
                "v": "BETWEEN LUMEN ANALYTICS LTD AND GULF SYSTEMS LLC"
              },
              {
                "t": "p",
                "v": "This Agreement is made on the date of the last signature below between:"
              },
              {
                "t": "p",
                "v": "(1) Lumen Analytics Ltd, a company registered in England and Wales under number 09876543 whose registered office is at 1 Finsbury Avenue, London EC2M 2PF (\"Lumen\"); and"
              },
              {
                "t": "p",
                "v": "(2) Gulf Systems LLC, a limited liability company registered in the Emirate of Dubai under licence number 784512 whose principal office is at Office 1204, Al Habtoor Tower, Dubai, United Arab Emirates (\"Gulf Systems\"),"
              },
              {
                "t": "p",
                "v": "each a \"party\" and together the \"parties\"."
              },
              {
                "t": "h2",
                "v": "Background"
              },
              {
                "t": "p",
                "v": "(A) The parties are discussing a channel partnership under which Gulf Systems would resell the Lumen Analytics Platform in the United Arab Emirates and the Kingdom of Saudi Arabia, and will hold a technical workshop on 22 October 2026 at Gulf Systems’ offices in Dubai to take those discussions forward."
              },
              {
                "t": "p",
                "v": "(B) Each party expects to disclose Confidential Information to the other in the course of those discussions, and wishes to protect it on the terms of this Agreement."
              },
              {
                "t": "h2",
                "v": "1. Definitions"
              },
              {
                "t": "p",
                "v": "<b>1.1</b> In this Agreement: \"Business Day\" means a day other than a Saturday, Sunday or public holiday in London or Dubai; \"Disclosing Party\" means the party that discloses Confidential Information, directly or through its Representatives; \"Purpose\" means evaluating the partnership described in recital (A), including at the Workshop; \"Receiving Party\" means the party that receives Confidential Information; \"Representatives\" means, in relation to a party, its employees, officers, contractors and professional advisers; and \"Workshop\" means the technical workshop referred to in recital (A) and any follow-up session the parties agree in writing."
              },
              {
                "t": "p",
                "v": "<b>1.2</b> Headings do not affect interpretation. Schedule 1 forms part of this Agreement. \"Including\" and similar words do not limit the words that come before them."
              },
              {
                "t": "h2",
                "v": "2. Confidential Information"
              },
              {
                "t": "p",
                "v": "<b>2.1</b> \"Confidential Information\" means all information of a confidential nature disclosed by or on behalf of the Disclosing Party to the Receiving Party, before or after the date of this Agreement, in writing, orally, visually, electronically or by any other means, that is marked confidential or that a reasonable person would understand to be confidential. It includes product roadmaps, source code, system architecture, integration designs, pricing, customer and pipeline information, the information described in Schedule 1, and the existence and terms of this Agreement."
              },
              {
                "t": "p",
                "v": "<b>2.2</b> Confidential Information does not include information that the Receiving Party can show: (a) is or becomes generally available to the public other than through a breach of this Agreement; (b) was lawfully in its possession before disclosure, free of any duty of confidence; (c) is independently developed by or for it without use of the Confidential Information; or (d) is lawfully received from a third party who is free to disclose it."
              },
              {
                "t": "h2",
                "v": "3. Obligations of Confidentiality"
              },
              {
                "t": "p",
                "v": "<b>3.1</b> The Receiving Party shall: (a) use the Confidential Information only for the Purpose; (b) keep it secure, using at least the care it uses to protect its own confidential information and in any event no less than reasonable care; (c) not disclose it to any person except in accordance with clause 4 or clause 5; and (d) not copy it or reduce it to writing except as reasonably needed for the Purpose."
              },
              {
                "t": "p",
                "v": "<b>3.2</b> The Receiving Party shall not reverse engineer, decompile or disassemble any software, prototype or sample provided under this Agreement, or use any demonstration environment made available to it for any purpose other than the Purpose."
              },
              {
                "t": "p",
                "v": "<b>3.3</b> The Receiving Party shall notify the Disclosing Party promptly in writing if it becomes aware of any unauthorised use or disclosure of the Confidential Information, and shall take reasonable steps to stop it."
              },
              {
                "t": "h2",
                "v": "4. Representatives"
              },
              {
                "t": "p",
                "v": "<b>4.1</b> The Receiving Party may disclose Confidential Information to those of its Representatives who need to know it for the Purpose, provided that it tells them of its confidential nature before disclosure and ensures that they comply with this Agreement as if they were party to it."
              },
              {
                "t": "p",
                "v": "<b>4.2</b> The Receiving Party is responsible for any act or omission of its Representatives that would be a breach of this Agreement if it had been done by the Receiving Party."
              },
              {
                "t": "h2",
                "v": "5. Compelled Disclosure"
              },
              {
                "t": "p",
                "v": "<b>5.1</b> The Receiving Party may disclose Confidential Information to the extent required by law, by any governmental or regulatory authority, or by a court of competent jurisdiction, provided that, to the extent it is lawful to do so, it gives the Disclosing Party as much notice as is practicable, takes into account the Disclosing Party’s reasonable requests about the content and timing of the disclosure, and discloses only the minimum required."
              },
              {
                "t": "h2",
                "v": "6. Term"
              },
              {
                "t": "p",
                "v": "<b>6.1</b> This Agreement applies to Confidential Information disclosed during the twelve (12) months after the date above. The obligations in clauses 2 to 5 continue for three (3) years from the date of each disclosure, except that, for source code and trade secrets, they continue for as long as the information remains confidential."
              },
              {
                "t": "p",
                "v": "<b>6.2</b> Either party may end the period during which information is disclosed under this Agreement by giving the other thirty (30) days’ written notice. Ending it does not affect the obligations in respect of information already disclosed."
              },
              {
                "t": "h2",
                "v": "7. Return and Destruction"
              },
              {
                "t": "p",
                "v": "<b>7.1</b> Within ten (10) Business Days of the Disclosing Party’s written request, the Receiving Party shall return or destroy all documents and materials containing the Disclosing Party’s Confidential Information and, if asked, confirm in writing that it has done so."
              },
              {
                "t": "p",
                "v": "<b>7.2</b> The Receiving Party may keep one archival copy where required by law or regulation, and need not delete electronic copies held in routine back-up systems, provided that any copy it keeps remains subject to this Agreement for as long as it is kept."
              },
              {
                "t": "h2",
                "v": "8. No Licence, Warranty or Further Obligation"
              },
              {
                "t": "p",
                "v": "<b>8.1</b> All Confidential Information remains the property of the Disclosing Party. No licence of any patent, copyright, trade mark or other intellectual property right is granted by this Agreement, other than the limited right to use the Confidential Information for the Purpose."
              },
              {
                "t": "p",
                "v": "<b>8.2</b> Confidential Information is provided \"as is\". The Disclosing Party gives no warranty as to its accuracy or completeness, and has no liability for the Receiving Party’s use of it, except as set out in a later written agreement between the parties."
              },
              {
                "t": "p",
                "v": "<b>8.3</b> Nothing in this Agreement obliges either party to enter into any further agreement, including the reseller agreement the parties are negotiating, or prevents either party from discussing similar arrangements with others, provided it does not use the other party’s Confidential Information to do so."
              },
              {
                "t": "h2",
                "v": "9. Remedies"
              },
              {
                "t": "p",
                "v": "<b>9.1</b> Each party acknowledges that damages alone may not be an adequate remedy for a breach of this Agreement, and that the other party is entitled to seek an injunction, specific performance or other equitable relief for any threatened or actual breach, in addition to any other remedy available to it."
              },
              {
                "t": "h2",
                "v": "10. Data Protection"
              },
              {
                "t": "p",
                "v": "<b>10.1</b> The parties do not expect to share personal data under this Agreement, other than the business contact details of the people involved in the discussions and the Workshop. Each party shall process any such personal data in accordance with the data protection laws that apply to it, including the UK GDPR and Federal Decree-Law No. 45 of 2021 of the United Arab Emirates."
              },
              {
                "t": "h2",
                "v": "11. General"
              },
              {
                "t": "p",
                "v": "<b>11.1</b> This Agreement is the entire agreement between the parties about its subject matter and replaces any earlier understanding about it. Any variation must be in writing and signed by both parties."
              },
              {
                "t": "p",
                "v": "<b>11.2</b> Neither party may assign or transfer any of its rights or obligations under this Agreement without the other party’s prior written consent."
              },
              {
                "t": "p",
                "v": "<b>11.3</b> Any notice under this Agreement shall be in writing and delivered by hand or by international courier to the address of the other party set out above."
              },
              {
                "t": "p",
                "v": "<b>11.4</b> This Agreement may be signed in any number of counterparts, including by electronic signature, each of which is an original and which together form one agreement."
              },
              {
                "t": "h2",
                "v": "12. Governing Law and Jurisdiction"
              },
              {
                "t": "p",
                "v": "<b>12.1</b> This Agreement and any dispute or claim arising out of or in connection with it, including non-contractual disputes or claims, are governed by the laws of England and Wales."
              },
              {
                "t": "p",
                "v": "<b>12.2</b> The courts of England and Wales have exclusive jurisdiction to settle any dispute or claim arising out of or in connection with this Agreement."
              },
              {
                "t": "p",
                "v": "Signed for and on behalf of Lumen Analytics Ltd by Roger Bennett, General Counsel ………………………… Date ……………"
              },
              {
                "t": "p",
                "v": "Signed for and on behalf of Gulf Systems LLC by Omar Haddad, Managing Director ………………………… Date ……………"
              }
            ],
            "note": "Purpose, workshop and a three-year term filled in"
          },
          {
            "name": "Gulf Systems’ redline",
            "by": "Gulf Systems LLC",
            "when": "2026-10-25T10:20:00.000Z",
            "file": "GS-Lumen MNDA - GS comments (LM).docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Mutual Non-Disclosure Agreement"
              },
              {
                "t": "meta",
                "v": "BETWEEN LUMEN ANALYTICS LTD AND GULF SYSTEMS LLC"
              },
              {
                "t": "p",
                "v": "This Agreement is made on the date of the last signature below between:"
              },
              {
                "t": "p",
                "v": "(1) Lumen Analytics Ltd, a company registered in England and Wales under number 09876543 whose registered office is at 1 Finsbury Avenue, London EC2M 2PF (\"Lumen\"); and"
              },
              {
                "t": "p",
                "v": "(2) Gulf Systems LLC, a limited liability company registered in the Emirate of Dubai under licence number 784512 whose principal office is at Office 1204, Al Habtoor Tower, Dubai, United Arab Emirates (\"Gulf Systems\"),"
              },
              {
                "t": "p",
                "v": "each a \"party\" and together the \"parties\"."
              },
              {
                "t": "h2",
                "v": "Background"
              },
              {
                "t": "p",
                "v": "(A) The parties are discussing a channel partnership under which Gulf Systems would resell the Lumen Analytics Platform in the United Arab Emirates and the Kingdom of Saudi Arabia, and will hold a technical workshop on 22 October 2026 at Gulf Systems’ offices in Dubai to take those discussions forward."
              },
              {
                "t": "p",
                "v": "(B) Each party expects to disclose Confidential Information to the other in the course of those discussions, and wishes to protect it on the terms of this Agreement."
              },
              {
                "t": "h2",
                "v": "1. Definitions"
              },
              {
                "t": "p",
                "v": "<b>1.1</b> In this Agreement: <ins>\"Affiliate\" means any entity that controls, is controlled by or is under common control with a party; </ins>\"Business Day\" means a day other than a Saturday, Sunday or public holiday in London or Dubai; \"Disclosing Party\" means the party that discloses Confidential Information, directly or through its Representatives; \"Purpose\" means evaluating the partnership described in recital (A), including at the Workshop; \"Receiving Party\" means the party that receives Confidential Information; \"Representatives\" means, in relation to a party, <ins>its Affiliates and </ins>its <ins>and their </ins>employees, officers, contractors and professional advisers; and \"Workshop\" means the technical workshop referred to in recital (A) and any follow-up session the parties agree in writing."
              },
              {
                "t": "p",
                "v": "<b>1.2</b> Headings do not affect interpretation. Schedule 1 forms part of this Agreement. \"Including\" and similar words do not limit the words that come before them."
              },
              {
                "t": "h2",
                "v": "2. Confidential Information"
              },
              {
                "t": "p",
                "v": "<b>2.1</b> \"Confidential Information\" means all information of a confidential nature disclosed by or on behalf of the Disclosing Party to the Receiving Party, before or after the date of this Agreement, in writing, orally, visually, electronically or by any other means, that is marked confidential<del> or that a reasonable person would understand to be confidential</del><ins>, or, if disclosed orally or visually, is identified as confidential at the time of disclosure and summarised in writing within thirty (30) days</ins>. It includes product roadmaps, source code, system architecture, integration designs, pricing, customer and pipeline information, the information described in Schedule 1, and the existence and terms of this Agreement."
              },
              {
                "t": "p",
                "v": "<b>2.2</b> Confidential Information does not include information that the Receiving Party can show: (a) is or becomes generally available to the public other than through a breach of this Agreement; (b) was lawfully in its possession before disclosure, free of any duty of confidence; (c) is independently developed by or for it without use of the Confidential Information; or (d) is lawfully received from a third party who is free to disclose it."
              },
              {
                "t": "h2",
                "v": "3. Obligations of Confidentiality"
              },
              {
                "t": "p",
                "v": "<b>3.1</b> The Receiving Party shall: (a) use the Confidential Information only for the Purpose; (b) keep it secure, using at least the care it uses to protect its own confidential information and in any event no less than reasonable care; (c) not disclose it to any person except in accordance with clause 4 or clause 5; and (d) not copy it or reduce it to writing except as reasonably needed for the Purpose."
              },
              {
                "t": "p",
                "v": "<b>3.2</b> The Receiving Party shall not reverse engineer, decompile or disassemble any software, prototype or sample provided under this Agreement, or use any demonstration environment made available to it for any purpose other than the Purpose."
              },
              {
                "t": "p",
                "v": "<b>3.3</b> The Receiving Party shall notify the Disclosing Party promptly in writing if it becomes aware of any unauthorised use or disclosure of the Confidential Information, and shall take reasonable steps to stop it."
              },
              {
                "t": "p",
                "v": "<ins><b>3.4</b> Nothing in this Agreement restricts either party from using, for any purpose, the general skills, know-how and experience retained in the unaided memory of its Representatives, provided that this clause does not permit the disclosure of Confidential Information.</ins>"
              },
              {
                "t": "h2",
                "v": "4. Representatives"
              },
              {
                "t": "p",
                "v": "<b>4.1</b> The Receiving Party may disclose Confidential Information to those of its Representatives who need to know it for the Purpose, provided that it tells them of its confidential nature before disclosure and ensures that they comply with this Agreement as if they were party to it."
              },
              {
                "t": "p",
                "v": "<b>4.2</b> The Receiving Party is responsible for any act or omission of its Representatives that would be a breach of this Agreement if it had been done by the Receiving Party."
              },
              {
                "t": "h2",
                "v": "5. Compelled Disclosure"
              },
              {
                "t": "p",
                "v": "<b>5.1</b> The Receiving Party may disclose Confidential Information to the extent required by law, by any governmental or regulatory authority, or by a court of competent jurisdiction, provided that, to the extent it is lawful to do so, it gives the Disclosing Party as much notice as is practicable, takes into account the Disclosing Party’s reasonable requests about the content and timing of the disclosure, and discloses only the minimum required."
              },
              {
                "t": "h2",
                "v": "6. Term"
              },
              {
                "t": "p",
                "v": "<b>6.1</b> This Agreement applies to Confidential Information disclosed during the twelve (12) months after the date above. The obligations in clauses 2 to 5 continue for <del>three (3) years</del><ins>two (2) years</ins> from the date of each disclosure, except that, for source code and trade secrets, they continue for as long as the information remains confidential."
              },
              {
                "t": "p",
                "v": "<b>6.2</b> Either party may end the period during which information is disclosed under this Agreement by giving the other thirty (30) days’ written notice. Ending it does not affect the obligations in respect of information already disclosed."
              },
              {
                "t": "h2",
                "v": "7. Return and Destruction"
              },
              {
                "t": "p",
                "v": "<b>7.1</b> Within ten (10) Business Days of the Disclosing Party’s written request, the Receiving Party shall return or destroy all documents and materials containing the Disclosing Party’s Confidential Information and, if asked, confirm in writing that it has done so."
              },
              {
                "t": "p",
                "v": "<b>7.2</b> The Receiving Party may keep one archival copy where required by law or regulation, and need not delete electronic copies held in routine back-up systems, provided that any copy it keeps remains subject to this Agreement for as long as it is kept."
              },
              {
                "t": "h2",
                "v": "8. No Licence, Warranty or Further Obligation"
              },
              {
                "t": "p",
                "v": "<b>8.1</b> All Confidential Information remains the property of the Disclosing Party. No licence of any patent, copyright, trade mark or other intellectual property right is granted by this Agreement, other than the limited right to use the Confidential Information for the Purpose."
              },
              {
                "t": "p",
                "v": "<b>8.2</b> Confidential Information is provided \"as is\". The Disclosing Party gives no warranty as to its accuracy or completeness, and has no liability for the Receiving Party’s use of it, except as set out in a later written agreement between the parties."
              },
              {
                "t": "p",
                "v": "<b>8.3</b> Nothing in this Agreement obliges either party to enter into any further agreement, including the reseller agreement the parties are negotiating, or prevents either party from discussing similar arrangements with others, provided it does not use the other party’s Confidential Information to do so."
              },
              {
                "t": "h2",
                "v": "9. Remedies"
              },
              {
                "t": "p",
                "v": "<b>9.1</b> Each party acknowledges that damages alone may not be an adequate remedy for a breach of this Agreement, and that the other party is entitled to seek an injunction, specific performance or other equitable relief for any threatened or actual breach, in addition to any other remedy available to it."
              },
              {
                "t": "h2",
                "v": "10. Data Protection"
              },
              {
                "t": "p",
                "v": "<b>10.1</b> The parties do not expect to share personal data under this Agreement, other than the business contact details of the people involved in the discussions and the Workshop. Each party shall process any such personal data in accordance with the data protection laws that apply to it, including the UK GDPR and Federal Decree-Law No. 45 of 2021 of the United Arab Emirates."
              },
              {
                "t": "h2",
                "v": "11. General"
              },
              {
                "t": "p",
                "v": "<b>11.1</b> This Agreement is the entire agreement between the parties about its subject matter and replaces any earlier understanding about it. Any variation must be in writing and signed by both parties."
              },
              {
                "t": "p",
                "v": "<b>11.2</b> Neither party may assign or transfer any of its rights or obligations under this Agreement without the other party’s prior written consent."
              },
              {
                "t": "p",
                "v": "<b>11.3</b> Any notice under this Agreement shall be in writing and delivered by hand or by international courier to the address of the other party set out above<ins>, or by email to legal@lumen.io (for Lumen) and legal@gulfsystems.ae (for Gulf Systems)</ins>."
              },
              {
                "t": "p",
                "v": "<b>11.4</b> This Agreement may be signed in any number of counterparts, including by electronic signature, each of which is an original and which together form one agreement."
              },
              {
                "t": "p",
                "v": "<ins><b>11.5</b> This Agreement is made in the English language. If it is translated into Arabic or any other language, the English text prevails.</ins>"
              },
              {
                "t": "h2",
                "v": "12. Governing Law and Jurisdiction"
              },
              {
                "t": "p",
                "v": "<b>12.1</b> This Agreement and any dispute or claim arising out of or in connection with it, including non-contractual disputes or claims, are governed by the laws of <del>England and Wales</del><ins>the Dubai International Financial Centre</ins>."
              },
              {
                "t": "p",
                "v": "<b>12.2</b> The <del>courts of England and Wales</del><ins>Courts of the Dubai International Financial Centre</ins> have exclusive jurisdiction to settle any dispute or claim arising out of or in connection with this Agreement."
              },
              {
                "t": "p",
                "v": "Signed for and on behalf of Lumen Analytics Ltd by Roger Bennett, General Counsel ………………………… Date ……………"
              },
              {
                "t": "p",
                "v": "Signed for and on behalf of Gulf Systems LLC by Omar Haddad, Managing Director ………………………… Date ……………"
              }
            ],
            "note": "Their markup, from Layla Mansour"
          }
        ]
      },
      {
        "id": "d2",
        "title": "Schedule 1 — Workshop Attendees.docx",
        "versions": [
          {
            "name": "From Partnerships",
            "by": "Priya Shah",
            "when": "2026-10-23T11:10:00.000Z",
            "file": "Schedule 1 — Workshop Attendees.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Schedule 1 — Workshop Attendees"
              },
              {
                "t": "meta",
                "v": "GULF SYSTEMS TECHNICAL WORKSHOP · 22 OCTOBER 2026 · DUBAI"
              },
              {
                "t": "p",
                "v": "This schedule forms part of the Mutual Non-Disclosure Agreement between Lumen Analytics Ltd and Gulf Systems LLC. It lists who will attend the Workshop and what each party expects to share. It is a guide for the teams: information not listed here is still protected if it falls within clause 2 of the Agreement."
              },
              {
                "t": "h2",
                "v": "Part A: Lumen will share"
              },
              {
                "t": "p",
                "v": "1. The Lumen Analytics Platform roadmap for 2027, including the Arabic-language interface and the data residency options being considered for the Gulf region."
              },
              {
                "t": "p",
                "v": "2. The architecture of the data connectors and the integration patterns used with ERP and billing systems, shown live in a demonstration environment."
              },
              {
                "t": "p",
                "v": "3. Indicative partner pricing and discount tiers for resellers in the United Arab Emirates and the Kingdom of Saudi Arabia."
              },
              {
                "t": "p",
                "v": "4. Two anonymised case studies from existing customers in the utilities sector."
              },
              {
                "t": "h2",
                "v": "Part B: Gulf Systems will share"
              },
              {
                "t": "p",
                "v": "1. Their pipeline of prospective customers for the Platform in the UAE and Saudi Arabia, by sector and size. Customer names are not shared until the reseller agreement is signed."
              },
              {
                "t": "p",
                "v": "2. The systems their customers typically run, and the integration work Gulf Systems expects to do itself."
              },
              {
                "t": "p",
                "v": "3. Their pre-sales and support capacity, including Arabic-language support, and their plans for a team in Riyadh."
              },
              {
                "t": "h2",
                "v": "Part C: Who will attend"
              },
              {
                "t": "p",
                "v": "Lumen: Priya Shah (Head of Partnerships), Leo Park (Head of Product), and two solutions engineers to be confirmed."
              },
              {
                "t": "p",
                "v": "Gulf Systems: to be confirmed by Omar Haddad."
              },
              {
                "t": "h2",
                "v": "Part D: Ground rules"
              },
              {
                "t": "p",
                "v": "The sessions are not recorded. Slides are shared as PDF after the Workshop, not before, and only with the people listed in Part C. Source code is shown on screen and is not handed over."
              }
            ]
          },
          {
            "name": "Gulf Systems’ attendees added",
            "by": "Priya Shah",
            "when": "2026-10-24T06:30:00.000Z",
            "file": "Schedule 1 — Workshop Attendees v2.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Schedule 1 — Workshop Attendees"
              },
              {
                "t": "meta",
                "v": "GULF SYSTEMS TECHNICAL WORKSHOP · 22 OCTOBER 2026 · DUBAI"
              },
              {
                "t": "p",
                "v": "This schedule forms part of the Mutual Non-Disclosure Agreement between Lumen Analytics Ltd and Gulf Systems LLC. It lists who will attend the Workshop and what each party expects to share. It is a guide for the teams: information not listed here is still protected if it falls within clause 2 of the Agreement."
              },
              {
                "t": "h2",
                "v": "Part A: Lumen will share"
              },
              {
                "t": "p",
                "v": "1. The Lumen Analytics Platform roadmap for 2027, including the Arabic-language interface and the data residency options being considered for the Gulf region."
              },
              {
                "t": "p",
                "v": "2. The architecture of the data connectors and the integration patterns used with ERP and billing systems, shown live in a demonstration environment."
              },
              {
                "t": "p",
                "v": "3. Indicative partner pricing and discount tiers for resellers in the United Arab Emirates and the Kingdom of Saudi Arabia."
              },
              {
                "t": "p",
                "v": "4. Two anonymised case studies from existing customers in the utilities sector."
              },
              {
                "t": "h2",
                "v": "Part B: Gulf Systems will share"
              },
              {
                "t": "p",
                "v": "1. Their pipeline of prospective customers for the Platform in the UAE and Saudi Arabia, by sector and size. Customer names are not shared until the reseller agreement is signed."
              },
              {
                "t": "p",
                "v": "2. The systems their customers typically run, and the integration work Gulf Systems expects to do itself."
              },
              {
                "t": "p",
                "v": "3. Their pre-sales and support capacity, including Arabic-language support, and their plans for a team in Riyadh."
              },
              {
                "t": "h2",
                "v": "Part C: Who will attend"
              },
              {
                "t": "p",
                "v": "Lumen: Priya Shah (Head of Partnerships), Leo Park (Head of Product), Sana Iqbal and Ben Carter (Solutions Engineering)."
              },
              {
                "t": "p",
                "v": "Gulf Systems: Omar Haddad (Managing Director), Karim Saleh (Chief Technology Officer) and Nadia Farouk (Solutions Architect), with Yousef Al-Harbi (Account Director) and Huda Al-Shehri (Pre-sales Engineer) of Gulf Systems Arabia Company, Riyadh."
              },
              {
                "t": "h2",
                "v": "Part D: Ground rules"
              },
              {
                "t": "p",
                "v": "The sessions are not recorded. Slides are shared as PDF after the Workshop, not before, and only with the people listed in Part C. Source code is shown on screen and is not handed over."
              }
            ],
            "note": "Names from Omar Haddad"
          }
        ]
      },
      {
        "id": "d3",
        "title": "Gulf Systems — Mutual NDA — v2 vs v3.docx",
        "versions": [
          {
            "name": "Comparison",
            "by": "Clavia",
            "when": "2026-10-25T10:20:00.000Z",
            "file": "Gulf Systems — Mutual NDA — v2 vs v3.docx",
            "note": "What changed from v2 (Sent to Gulf Systems) to v3 (Gulf Systems’ redline)",
            "blocks": [
              {
                "t": "h1",
                "v": "Mutual Non-Disclosure Agreement"
              },
              {
                "t": "p",
                "v": "BETWEEN LUMEN ANALYTICS LTD AND GULF SYSTEMS LLC"
              },
              {
                "t": "p",
                "v": "This Agreement is made on the date of the last signature below between:"
              },
              {
                "t": "p",
                "v": "(1) Lumen Analytics Ltd, a company registered in England and Wales under number 09876543 whose registered office is at 1 Finsbury Avenue, London EC2M 2PF (\"Lumen\"); and"
              },
              {
                "t": "p",
                "v": "(2) Gulf Systems LLC, a limited liability company registered in the Emirate of Dubai under licence number 784512 whose principal office is at Office 1204, Al Habtoor Tower, Dubai, United Arab Emirates (\"Gulf Systems\"),"
              },
              {
                "t": "p",
                "v": "each a \"party\" and together the \"parties\"."
              },
              {
                "t": "h2",
                "v": "Background"
              },
              {
                "t": "p",
                "v": "(A) The parties are discussing a channel partnership under which Gulf Systems would resell the Lumen Analytics Platform in the United Arab Emirates and the Kingdom of Saudi Arabia, and will hold a technical workshop on 22 October 2026 at Gulf Systems’ offices in Dubai to take those discussions forward."
              },
              {
                "t": "p",
                "v": "(B) Each party expects to disclose Confidential Information to the other in the course of those discussions, and wishes to protect it on the terms of this Agreement."
              },
              {
                "t": "h2",
                "v": "1. Definitions"
              },
              {
                "t": "p",
                "v": "1.1 In this Agreement: <del data-c=\"1\">\"Business Day\" means a day other than a Saturday, Sunday or public holiday in London or Dubai; \"Disclosing Party\" means the party that discloses Confidential Information, directly or through its Representatives; \"Purpose\" means evaluating the partnership described in recital (A), including at the Workshop; \"Receiving Party\" means the party that receives Confidential Information; \"Representatives\" means, in relation to a party, its employees, officers, contractors and professional advisers; and \"Workshop\" means the technical workshop referred to in recital (A) and any follow-up session the parties agree in writing.</del> <ins data-c=\"1\">\"Affiliate\" means any entity that controls, is controlled by or is under common control with a party; \"Business Day\" means a day other than a Saturday, Sunday or public holiday in London or Dubai; \"Disclosing Party\" means the party that discloses Confidential Information, directly or through its Representatives; \"Purpose\" means evaluating the partnership described in recital (A), including at the Workshop; \"Receiving Party\" means the party that receives Confidential Information; \"Representatives\" means, in relation to a party, its Affiliates and its and their employees, officers, contractors and professional advisers; and \"Workshop\" means the technical workshop referred to in recital (A) and any follow-up session the parties agree in writing.</ins>"
              },
              {
                "t": "p",
                "v": "1.2 Headings do not affect interpretation. Schedule 1 forms part of this Agreement. \"Including\" and similar words do not limit the words that come before them."
              },
              {
                "t": "h2",
                "v": "2. Confidential Information"
              },
              {
                "t": "p",
                "v": "2.1 \"Confidential Information\" means all information of a confidential nature disclosed by or on behalf of the Disclosing Party to the Receiving Party, before or after the date of this Agreement, in writing, orally, visually, electronically or by any other means, that is marked <del data-c=\"2\">confidential or that a reasonable person would understand to be confidential. It includes product roadmaps, source code, system architecture, integration designs, pricing, customer and pipeline information, the information described in Schedule 1, and the existence and terms of this Agreement.</del> <ins data-c=\"2\">confidential, or, if disclosed orally or visually, is identified as confidential at the time of disclosure and summarised in writing within thirty (30) days. It includes product roadmaps, source code, system architecture, integration designs, pricing, customer and pipeline information, the information described in Schedule 1, and the existence and terms of this Agreement.</ins>"
              },
              {
                "t": "p",
                "v": "2.2 Confidential Information does not include information that the Receiving Party can show: (a) is or becomes generally available to the public other than through a breach of this Agreement; (b) was lawfully in its possession before disclosure, free of any duty of confidence; (c) is independently developed by or for it without use of the Confidential Information; or (d) is lawfully received from a third party who is free to disclose it."
              },
              {
                "t": "h2",
                "v": "3. Obligations of Confidentiality"
              },
              {
                "t": "p",
                "v": "3.1 The Receiving Party shall: (a) use the Confidential Information only for the Purpose; (b) keep it secure, using at least the care it uses to protect its own confidential information and in any event no less than reasonable care; (c) not disclose it to any person except in accordance with clause 4 or clause 5; and (d) not copy it or reduce it to writing except as reasonably needed for the Purpose."
              },
              {
                "t": "p",
                "v": "3.2 The Receiving Party shall not reverse engineer, decompile or disassemble any software, prototype or sample provided under this Agreement, or use any demonstration environment made available to it for any purpose other than the Purpose."
              },
              {
                "t": "p",
                "v": "3.3 The Receiving Party shall notify the Disclosing Party promptly in writing if it becomes aware of any unauthorised use or disclosure of the Confidential Information, and shall take reasonable steps to stop it."
              },
              {
                "t": "p",
                "v": "<del data-c=\"3\">4. Representatives</del> <ins data-c=\"3\">3.4 Nothing in this Agreement restricts either party from using, for any purpose, the general skills, know-how and experience retained in the unaided memory of its Representatives, provided that this clause does not permit the disclosure of Confidential Information.</ins>"
              },
              {
                "t": "h2",
                "v": "<del data-c=\"4\">4.1 The Receiving Party may disclose Confidential Information to those of its Representatives who need to know it for the Purpose, provided that it tells them of its confidential nature before disclosure and ensures that they comply with this Agreement as if they were party to it.</del> <ins data-c=\"4\">4. Representatives</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"5\">4.2 The Receiving Party is responsible for any act or omission of its Representatives that would be a breach of this Agreement if it had been done by the Receiving Party.</del> <ins data-c=\"5\">4.1 The Receiving Party may disclose Confidential Information to those of its Representatives who need to know it for the Purpose, provided that it tells them of its confidential nature before disclosure and ensures that they comply with this Agreement as if they were party to it.</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"6\">5. Compelled Disclosure</del> <ins data-c=\"6\">4.2 The Receiving Party is responsible for any act or omission of its Representatives that would be a breach of this Agreement if it had been done by the Receiving Party.</ins>"
              },
              {
                "t": "h2",
                "v": "<del data-c=\"7\">5.1 The Receiving Party may disclose Confidential Information to the extent required by law, by any governmental or regulatory authority, or by a court of competent jurisdiction, provided that, to the extent it is lawful to do so, it gives the Disclosing Party as much notice as is practicable, takes into account the Disclosing Party’s reasonable requests about the content and timing of the disclosure, and discloses only the minimum required.</del> <ins data-c=\"7\">5. Compelled Disclosure</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"8\">6. Term</del> <ins data-c=\"8\">5.1 The Receiving Party may disclose Confidential Information to the extent required by law, by any governmental or regulatory authority, or by a court of competent jurisdiction, provided that, to the extent it is lawful to do so, it gives the Disclosing Party as much notice as is practicable, takes into account the Disclosing Party’s reasonable requests about the content and timing of the disclosure, and discloses only the minimum required.</ins>"
              },
              {
                "t": "h2",
                "v": "<del data-c=\"9\">6.1 This Agreement applies to Confidential Information disclosed during the twelve (12) months after the date above. The obligations in clauses 2 to 5 continue for three (3) years from the date of each disclosure, except that, for source code and trade secrets, they continue for as long as the information remains confidential.</del> <ins data-c=\"9\">6. Term</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"10\">6.2 Either party may end the period during which information is disclosed under this Agreement by giving the other thirty (30) days’ written notice. Ending it does not affect the obligations in respect of information already disclosed.</del> <ins data-c=\"10\">6.1 This Agreement applies to Confidential Information disclosed during the twelve (12) months after the date above. The obligations in clauses 2 to 5 continue for two (2) years from the date of each disclosure, except that, for source code and trade secrets, they continue for as long as the information remains confidential.</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"11\">7. Return and Destruction</del> <ins data-c=\"11\">6.2 Either party may end the period during which information is disclosed under this Agreement by giving the other thirty (30) days’ written notice. Ending it does not affect the obligations in respect of information already disclosed.</ins>"
              },
              {
                "t": "h2",
                "v": "<del data-c=\"12\">7.1 Within ten (10) Business Days of the Disclosing Party’s written request, the Receiving Party shall return or destroy all documents and materials containing the Disclosing Party’s Confidential Information and, if asked, confirm in writing that it has done so.</del> <ins data-c=\"12\">7. Return and Destruction</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"13\">7.2 The Receiving Party may keep one archival copy where required by law or regulation, and need not delete electronic copies held in routine back-up systems, provided that any copy it keeps remains subject to this Agreement for as long as it is kept.</del> <ins data-c=\"13\">7.1 Within ten (10) Business Days of the Disclosing Party’s written request, the Receiving Party shall return or destroy all documents and materials containing the Disclosing Party’s Confidential Information and, if asked, confirm in writing that it has done so.</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"14\">8. No Licence, Warranty or Further Obligation</del> <ins data-c=\"14\">7.2 The Receiving Party may keep one archival copy where required by law or regulation, and need not delete electronic copies held in routine back-up systems, provided that any copy it keeps remains subject to this Agreement for as long as it is kept.</ins>"
              },
              {
                "t": "h2",
                "v": "<del data-c=\"15\">8.1 All Confidential Information remains the property of the Disclosing Party. No licence of any patent, copyright, trade mark or other intellectual property right is granted by this Agreement, other than the limited right to use the Confidential Information for the Purpose.</del> <ins data-c=\"15\">8. No Licence, Warranty or Further Obligation</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"16\">8.2 Confidential Information is provided \"as is\". The Disclosing Party gives no warranty as to its accuracy or completeness, and has no liability for the Receiving Party’s use of it, except as set out in a later written agreement between the parties.</del> <ins data-c=\"16\">8.1 All Confidential Information remains the property of the Disclosing Party. No licence of any patent, copyright, trade mark or other intellectual property right is granted by this Agreement, other than the limited right to use the Confidential Information for the Purpose.</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"17\">8.3 Nothing in this Agreement obliges either party to enter into any further agreement, including the reseller agreement the parties are negotiating, or prevents either party from discussing similar arrangements with others, provided it does not use the other party’s Confidential Information to do so.</del> <ins data-c=\"17\">8.2 Confidential Information is provided \"as is\". The Disclosing Party gives no warranty as to its accuracy or completeness, and has no liability for the Receiving Party’s use of it, except as set out in a later written agreement between the parties.</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"18\">9. Remedies</del> <ins data-c=\"18\">8.3 Nothing in this Agreement obliges either party to enter into any further agreement, including the reseller agreement the parties are negotiating, or prevents either party from discussing similar arrangements with others, provided it does not use the other party’s Confidential Information to do so.</ins>"
              },
              {
                "t": "h2",
                "v": "<del data-c=\"19\">9.1 Each party acknowledges that damages alone may not be an adequate remedy for a breach of this Agreement, and that the other party is entitled to seek an injunction, specific performance or other equitable relief for any threatened or actual breach, in addition to any other remedy available to it.</del> <ins data-c=\"19\">9. Remedies</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"20\">10. Data Protection</del> <ins data-c=\"20\">9.1 Each party acknowledges that damages alone may not be an adequate remedy for a breach of this Agreement, and that the other party is entitled to seek an injunction, specific performance or other equitable relief for any threatened or actual breach, in addition to any other remedy available to it.</ins>"
              },
              {
                "t": "h2",
                "v": "<del data-c=\"21\">10.1 The parties do not expect to share personal data under this Agreement, other than the business contact details of the people involved in the discussions and the Workshop. Each party shall process any such personal data in accordance with the data protection laws that apply to it, including the UK GDPR and Federal Decree-Law No. 45 of 2021 of the United Arab Emirates.</del> <ins data-c=\"21\">10. Data Protection</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"22\">11. General</del> <ins data-c=\"22\">10.1 The parties do not expect to share personal data under this Agreement, other than the business contact details of the people involved in the discussions and the Workshop. Each party shall process any such personal data in accordance with the data protection laws that apply to it, including the UK GDPR and Federal Decree-Law No. 45 of 2021 of the United Arab Emirates.</ins>"
              },
              {
                "t": "h2",
                "v": "<del data-c=\"23\">11.1 This Agreement is the entire agreement between the parties about its subject matter and replaces any earlier understanding about it. Any variation must be in writing and signed by both parties.</del> <ins data-c=\"23\">11. General</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"24\">11.2 Neither party may assign or transfer any of its rights or obligations under this Agreement without the other party’s prior written consent.</del> <ins data-c=\"24\">11.1 This Agreement is the entire agreement between the parties about its subject matter and replaces any earlier understanding about it. Any variation must be in writing and signed by both parties.</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"25\">11.3 Any notice under this Agreement shall be in writing and delivered by hand or by international courier to the address of the other party set out above.</del> <ins data-c=\"25\">11.2 Neither party may assign or transfer any of its rights or obligations under this Agreement without the other party’s prior written consent.</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"26\">11.4 This Agreement may be signed in any number of counterparts, including by electronic signature, each of which is an original and which together form one agreement.</del> <ins data-c=\"26\">11.3 Any notice under this Agreement shall be in writing and delivered by hand or by international courier to the address of the other party set out above, or by email to legal@lumen.io (for Lumen) and legal@gulfsystems.ae (for Gulf Systems).</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"27\">12. Governing Law and Jurisdiction</del> <ins data-c=\"27\">11.4 This Agreement may be signed in any number of counterparts, including by electronic signature, each of which is an original and which together form one agreement.</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"28\">12.1 This Agreement and any dispute or claim arising out of or in connection with it, including non-contractual disputes or claims, are governed by the laws of England and Wales.</del> <ins data-c=\"28\">11.5 This Agreement is made in the English language. If it is translated into Arabic or any other language, the English text prevails.</ins>"
              },
              {
                "t": "h2",
                "v": "<del data-c=\"29\">12.2 The courts of England and Wales have exclusive jurisdiction to settle any dispute or claim arising out of or in connection with this Agreement.</del> <ins data-c=\"29\">12. Governing Law and Jurisdiction</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"30\">Signed for and on behalf of Lumen Analytics Ltd by Roger Bennett, General Counsel ………………………… Date ……………</del> <ins data-c=\"30\">12.1 This Agreement and any dispute or claim arising out of or in connection with it, including non-contractual disputes or claims, are governed by the laws of the Dubai International Financial Centre.</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"31\">Signed for and on behalf of Gulf Systems LLC by Omar Haddad, Managing Director ………………………… Date ……………</del> <ins data-c=\"31\">12.2 The Courts of the Dubai International Financial Centre have exclusive jurisdiction to settle any dispute or claim arising out of or in connection with this Agreement.</ins>"
              },
              {
                "t": "p",
                "v": "<ins data-c=\"32\">Signed for and on behalf of Lumen Analytics Ltd by Roger Bennett, General Counsel ………………………… Date ……………</ins>"
              },
              {
                "t": "p",
                "v": "<ins data-c=\"33\">Signed for and on behalf of Gulf Systems LLC by Omar Haddad, Managing Director ………………………… Date ……………</ins>"
              }
            ],
            "cmp": {
              "from": {
                "v": 2,
                "name": "Sent to Gulf Systems"
              },
              "to": {
                "v": 3,
                "name": "Gulf Systems’ redline"
              },
              "changes": 33,
              "ins": 33,
              "del": 31,
              "summary": [
                {
                  "head": "1. Definitions",
                  "c": 1,
                  "n": 1,
                  "del": "\"Business Day\" means a day other than a Saturday, Sunday or public…",
                  "ins": "\"Affiliate\" means any entity that controls, is controlled by or is…"
                },
                {
                  "head": "2. Confidential Information",
                  "c": 2,
                  "n": 1,
                  "del": "confidential or that a reasonable person would understand to be…",
                  "ins": "confidential, or, if disclosed orally or visually, is identified as…"
                },
                {
                  "head": "3. Obligations of Confidentiality",
                  "c": 3,
                  "n": 1,
                  "del": "4. Representatives",
                  "ins": "3.4 Nothing in this Agreement restricts either party from using, for…"
                },
                {
                  "head": "4. Representatives",
                  "c": 4,
                  "n": 3,
                  "del": "4.1 The Receiving Party may disclose Confidential Information to…",
                  "ins": "4. Representatives"
                },
                {
                  "head": "5. Compelled Disclosure",
                  "c": 7,
                  "n": 2,
                  "del": "5.1 The Receiving Party may disclose Confidential Information to the…",
                  "ins": "5. Compelled Disclosure"
                },
                {
                  "head": "6. Term",
                  "c": 9,
                  "n": 3,
                  "del": "6.1 This Agreement applies to Confidential Information disclosed…",
                  "ins": "6. Term"
                },
                {
                  "head": "7. Return and Destruction",
                  "c": 12,
                  "n": 3,
                  "del": "7.1 Within ten (10) Business Days of the Disclosing Party’s written…",
                  "ins": "7. Return and Destruction"
                },
                {
                  "head": "8. No Licence, Warranty or Further Obligation",
                  "c": 15,
                  "n": 4,
                  "del": "8.1 All Confidential Information remains the property of the…",
                  "ins": "8. No Licence, Warranty or Further Obligation"
                },
                {
                  "head": "9. Remedies",
                  "c": 19,
                  "n": 2,
                  "del": "9.1 Each party acknowledges that damages alone may not be an…",
                  "ins": "9. Remedies"
                },
                {
                  "head": "10. Data Protection",
                  "c": 21,
                  "n": 2,
                  "del": "10.1 The parties do not expect to share personal data under this…",
                  "ins": "10. Data Protection"
                },
                {
                  "head": "11. General",
                  "c": 23,
                  "n": 6,
                  "del": "11.1 This Agreement is the entire agreement between the parties…",
                  "ins": "11. General"
                },
                {
                  "head": "12. Governing Law and Jurisdiction",
                  "c": 29,
                  "n": 5,
                  "del": "12.2 The courts of England and Wales have exclusive jurisdiction to…",
                  "ins": "12. Governing Law and Jurisdiction"
                }
              ]
            }
          }
        ]
      }
    ],
    "people": [
      {
        "name": "Priya Shah",
        "role": "Submitter · Partnerships",
        "side": "business",
        "email": "priya.shah@clavia.app"
      },
      {
        "name": "Roger Bennett",
        "role": "General Counsel",
        "side": "legal",
        "email": "roger.bennett@clavia.app"
      },
      {
        "name": "Leo Park",
        "role": "Head of Product",
        "side": "business",
        "email": "leo.park@clavia.app"
      },
      {
        "name": "Omar Haddad",
        "role": "Managing Director",
        "side": "counterparty",
        "email": "omar@gulfsystems.ae"
      },
      {
        "name": "Layla Mansour",
        "role": "Legal Counsel",
        "side": "counterparty",
        "email": "layla.mansour@gulfsystems.ae"
      }
    ],
    "stage": 2,
    "address": "Office 1204, Al Habtoor Tower, Dubai, United Arab Emirates",
    "law": "England and Wales",
    "purpose": "Evaluating a channel partnership to resell the Analytics Platform in the UAE and Saudi Arabia",
    "stages": [
      "Intake",
      "Drafting",
      "Negotiation",
      "Signing",
      "Signed"
    ],
    "negotiation": "NDA has 2 to answer.",
    "comments": [
      {
        "id": "wc1",
        "doc": "d1",
        "v": 3,
        "clause": "12. Governing Law and Jurisdiction",
        "quote": "Dubai International Financial Centre",
        "by": "Grace Coleman",
        "to": "Roger Bennett",
        "text": "Layla wants DIFC law and the DIFC Courts. It is common law, in English, and a DIFC judgment is enforced onshore in Dubai far more easily than an English one. I would accept, but the playbook says UK law only, so it needs your sign-off.",
        "when": "2026-10-26T02:03:37.709Z",
        "status": "open",
        "thread": [
          {
            "who": "Grace Coleman",
            "text": "assigned this to Roger Bennett",
            "when": "2026-10-26T02:03:37.709Z",
            "sys": true
          }
        ],
        "draft": null,
        "assignee": "Roger Bennett"
      },
      {
        "id": "wc2",
        "doc": "d1",
        "v": 3,
        "clause": "12. Governing Law and Jurisdiction",
        "quote": "Courts of the Dubai International Financial Centre",
        "by": "Layla Mansour",
        "to": "Grace Coleman",
        "text": "Can you confirm today whether DIFC works for you? Omar wants this signed before the team travels on the 21st.",
        "when": "2026-10-27T09:15:37.709Z",
        "status": "open",
        "thread": [],
        "draft": null
      },
      {
        "id": "wc3",
        "doc": "d1",
        "v": 3,
        "clause": "2. Confidential Information",
        "quote": "summarised in writing within thirty (30) days",
        "by": "Grace Coleman",
        "to": "Priya Shah",
        "text": "Most of the workshop is demos and whiteboard. Will anyone write a summary within 30 days? If not, this wording leaves the whole session unprotected.",
        "when": "2026-10-25T21:15:37.709Z",
        "status": "replied",
        "thread": [
          {
            "who": "Priya Shah",
            "text": "No one will. Leo’s team is demoing the connectors live and nobody takes minutes. Please keep our wording.",
            "when": "2026-10-25T23:39:37.709Z"
          }
        ],
        "draft": null
      },
      {
        "id": "wc4",
        "doc": "d1",
        "v": 3,
        "clause": "3. Obligations of Confidentiality",
        "quote": "retained in the unaided memory of its Representatives",
        "by": "Grace Coleman",
        "to": "Roger Bennett",
        "text": "Layla has added a residuals clause. Their engineers will see our connector architecture at the workshop. I want to strike it, not narrow it. Agree?",
        "when": "2026-10-25T23:39:37.709Z",
        "status": "closed",
        "thread": [
          {
            "who": "Roger Bennett",
            "text": "Strike it. We never give residuals where architecture or code is shown.",
            "when": "2026-10-26T11:39:37.709Z"
          },
          {
            "who": "Grace Coleman",
            "text": "Marked as keep ours in the review.",
            "when": "2026-10-26T14:03:37.709Z"
          }
        ],
        "draft": null
      },
      {
        "id": "wc5",
        "doc": "d1",
        "v": 3,
        "clause": "6. Term",
        "quote": "two (2) years",
        "by": "Layla Mansour",
        "to": "Grace Coleman",
        "text": "Two years is our group standard for pre-contract NDAs. Anything longer has to go to our board.",
        "when": "2026-10-25T18:51:37.709Z",
        "status": "replied",
        "thread": [
          {
            "who": "Grace Coleman",
            "text": "Two years works for us, provided the source code and trade secret carve-out stays as drafted.",
            "when": "2026-10-26T04:27:37.709Z"
          }
        ],
        "draft": null
      },
      {
        "id": "wc6",
        "doc": "d1",
        "v": 3,
        "clause": "1. Definitions",
        "quote": "its Affiliates and",
        "by": "Elena Petrova",
        "to": "Grace Coleman",
        "text": "This will be for Gulf Systems Arabia, their Riyadh company. Fine, but check they stay responsible for what their affiliates do.",
        "when": "2026-10-26T09:15:37.709Z",
        "status": "closed",
        "thread": [
          {
            "who": "Grace Coleman",
            "text": "They do. Clause 4.2 makes each party responsible for its Representatives, and affiliates are now Representatives.",
            "when": "2026-10-26T11:39:37.709Z"
          }
        ],
        "draft": null
      },
      {
        "id": "wc7",
        "doc": "d1",
        "v": 3,
        "clause": "11. General",
        "quote": "the English text prevails",
        "by": "Roger Bennett",
        "to": "Grace Coleman",
        "text": "If we end up in the DIFC Courts this does little, but it does no harm. Happy to leave it in unless you see a reason not to.",
        "when": "2026-10-27T06:51:37.709Z",
        "status": "open",
        "thread": [],
        "draft": null
      },
      {
        "id": "wc8",
        "doc": "d2",
        "v": 2,
        "clause": "Part C: Who will attend",
        "quote": "Gulf Systems Arabia Company",
        "by": "Priya Shah",
        "to": "Grace Coleman",
        "text": "Two of their people are from the Riyadh company, not Gulf Systems LLC. Does the NDA cover them, or do they sign separately?",
        "when": "2026-10-24T21:15:37.709Z",
        "status": "closed",
        "thread": [
          {
            "who": "Grace Coleman",
            "text": "Their redline adds affiliates to Representatives and we are accepting it, so they are covered. No separate signature.",
            "when": "2026-10-25T18:51:37.709Z"
          },
          {
            "who": "Priya Shah",
            "text": "Great, I will tell Omar.",
            "when": "2026-10-25T21:15:37.709Z"
          }
        ],
        "draft": null
      }
    ]
  },
  {
    "id": "RQ-1049",
    "title": "Enterprise MSA for Brightwell Energy",
    "type": "Drafting",
    "counterparty": "Brightwell Energy plc",
    "deal": "Brightwell — enterprise rollout",
    "team": "Sales",
    "submitter": "Daniel Okafor",
    "attorney": "Elena Petrova",
    "urgent": true,
    "status": "progress",
    "stage": 2,
    "template": "msa-short",
    "due": "2026-10-31T13:00:00.000Z",
    "created": "2026-10-18T06:28:00.000Z",
    "updated": "2026-10-27T05:05:00.000Z",
    "address": "40 Holborn Viaduct, London EC1N 2PB, United Kingdom",
    "purpose": "Enterprise rollout of the Analytics Platform",
    "detail": "Brightwell Energy are rolling the Analytics Platform out to 400 users across generation and retail. We need our MSA, DPA and Order Form agreed before their board signs off on 14 November. Marcus Hale leads procurement; their lawyer is Fiona Grant.",
    "documents": [
      {
        "id": "d1",
        "title": "Brightwell Energy — Master Services Agreement.docx",
        "source": "msa-short",
        "versions": [
          {
            "name": "First draft",
            "by": "Clavia",
            "when": "2026-10-18T06:32:00.000Z",
            "file": "Brightwell Energy — MSA.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Master Services Agreement"
              },
              {
                "t": "meta",
                "v": "LUMEN ANALYTICS LTD AND BRIGHTWELL ENERGY PLC"
              },
              {
                "t": "p",
                "v": "This Agreement is made on <mark>[Effective date]</mark> between Lumen Analytics Ltd, registered in England and Wales under number 09876543, whose registered office is at 1 Finsbury Avenue, London EC2M 2PF (\"Provider\"), and Brightwell Energy plc, registered in England and Wales under number 05521984, whose registered office is at 40 Holborn Viaduct, London EC1N 2PB (\"Customer\")."
              },
              {
                "t": "h2",
                "v": "1. Services"
              },
              {
                "t": "p",
                "v": "Provider will provide the Lumen Analytics Platform and the services described in each Order Form (the \"Services\"). Each Order Form forms part of this Agreement; if an Order Form conflicts with this Agreement, this Agreement prevails unless the Order Form expressly says otherwise."
              },
              {
                "t": "p",
                "v": "Provider will perform the Services with reasonable skill and care, in accordance with good industry practice, using appropriately qualified people."
              },
              {
                "t": "p",
                "v": "Customer will use the Services only for its internal business purposes and in accordance with the Documentation. Customer is responsible for its users’ compliance with this Agreement and for keeping their log-in details secure."
              },
              {
                "t": "p",
                "v": "Provider may update the Platform from time to time, provided that no update materially reduces the functionality or security of the Services during the then-current term."
              },
              {
                "t": "h2",
                "v": "2. Term and Renewal"
              },
              {
                "t": "p",
                "v": "This Agreement starts on the Effective Date and continues for an initial term of <mark>[Initial term]</mark>. It renews for successive periods of twelve (12) months unless either party gives notice of non-renewal at least sixty (60) days before the end of the then-current term."
              },
              {
                "t": "p",
                "v": "Each Order Form has its own subscription term. If an Order Form runs beyond the end of this Agreement, this Agreement continues to apply to that Order Form until it ends."
              },
              {
                "t": "h2",
                "v": "3. Fees and Payment"
              },
              {
                "t": "p",
                "v": "Customer will pay the fees in each Order Form. Fees are invoiced annually in advance and are payable within <mark>[Payment days]</mark> of the invoice date. Fees may increase on each renewal by no more than five per cent (5%)."
              },
              {
                "t": "p",
                "v": "If Customer disputes an invoice in good faith, it will tell Provider in writing within fifteen (15) days of receiving it, giving its reasons, and will pay the undisputed part on time. The parties will work together to resolve the dispute promptly."
              },
              {
                "t": "p",
                "v": "Provider may charge interest on overdue amounts at four per cent (4%) a year above the Bank of England base rate, from the due date until payment. All fees are exclusive of VAT, which Customer will pay at the applicable rate."
              },
              {
                "t": "h2",
                "v": "4. Service Levels"
              },
              {
                "t": "p",
                "v": "Provider will make the Platform available 99.9% of the time in each calendar month. If Provider misses this commitment, Customer will receive the service credits set out in Schedule 2, which are Customer’s sole remedy for the failure."
              },
              {
                "t": "p",
                "v": "Availability is measured monthly. It excludes scheduled maintenance notified at least five (5) working days in advance and carried out outside 07:00 to 19:00 UK time on working days, and any failure caused by Customer or by events outside Provider’s reasonable control."
              },
              {
                "t": "p",
                "v": "Provider will provide support under the support plan in the Order Form, and will respond to Severity 1 incidents within thirty (30) minutes, at any time of day."
              },
              {
                "t": "h2",
                "v": "5. Data Protection"
              },
              {
                "t": "p",
                "v": "Each party will comply with applicable data protection law. Provider processes Customer Personal Data as a processor under the Data Processing Addendum, which forms part of this Agreement. Provider will notify Customer of a Personal Data Breach without undue delay."
              },
              {
                "t": "p",
                "v": "Provider will maintain the technical and organisational security measures described in the Data Processing Addendum, and will keep its ISO/IEC 27001 certification and an annual SOC 2 Type II report throughout the term."
              },
              {
                "t": "h2",
                "v": "6. Confidentiality"
              },
              {
                "t": "p",
                "v": "Each party will keep the other’s Confidential Information confidential, use it only to perform this Agreement, and disclose it only to those who need to know it and are bound by equivalent obligations. These obligations survive for five (5) years after this Agreement ends."
              },
              {
                "t": "p",
                "v": "Confidential Information does not include information that is or becomes public through no fault of the recipient, was already lawfully known to it, or is independently developed by it. A party may disclose Confidential Information where the law requires, after giving the other party notice where it is lawful to do so."
              },
              {
                "t": "h2",
                "v": "7. Intellectual Property"
              },
              {
                "t": "p",
                "v": "All rights in the Platform and the Documentation remain with Provider. Customer owns Customer Data and grants Provider a licence to use it only to provide the Services, and to create aggregated, anonymised statistics that do not identify Customer."
              },
              {
                "t": "p",
                "v": "Provider will defend Customer against any claim that Customer’s use of the Platform in accordance with this Agreement infringes a third party’s intellectual property rights in the United Kingdom, and will pay any damages finally awarded, provided that Customer tells Provider of the claim promptly and lets Provider control its defence."
              },
              {
                "t": "h2",
                "v": "8. Limitation of Liability"
              },
              {
                "t": "p",
                "v": "Neither party excludes liability for death or personal injury caused by negligence, fraud, or anything that cannot be limited by law. Subject to that, each party’s total liability in each contract year is limited to the fees paid and payable in the twelve (12) months before the claim."
              },
              {
                "t": "p",
                "v": "Neither party is liable for any loss of profits, revenue, business, goodwill or anticipated savings, or for any indirect or consequential loss, however it arises. Nothing in this clause limits Customer’s obligation to pay the fees."
              },
              {
                "t": "h2",
                "v": "9. Termination"
              },
              {
                "t": "p",
                "v": "Either party may terminate this Agreement on written notice if the other commits a material breach and does not remedy it within thirty (30) days of notice."
              },
              {
                "t": "p",
                "v": "When this Agreement ends, Customer’s right to use the Services ends, Customer will pay all fees due up to that date, and each party will return or destroy the other’s Confidential Information. Provider will keep Customer Data available for export for thirty (30) days and will then delete it."
              },
              {
                "t": "h2",
                "v": "10. Governing Law"
              },
              {
                "t": "p",
                "v": "This Agreement is governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction."
              },
              {
                "t": "p",
                "v": "Before starting court proceedings, the parties will try in good faith to resolve any dispute between their senior executives within twenty (20) working days, unless one of them needs urgent relief."
              }
            ]
          },
          {
            "name": "Sent to Brightwell",
            "by": "Elena Petrova",
            "when": "2026-10-19T12:05:00.000Z",
            "file": "Brightwell Energy — MSA v2.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Master Services Agreement"
              },
              {
                "t": "meta",
                "v": "LUMEN ANALYTICS LTD AND BRIGHTWELL ENERGY PLC"
              },
              {
                "t": "p",
                "v": "This Agreement is made on 1 November 2026 between Lumen Analytics Ltd, registered in England and Wales under number 09876543, whose registered office is at 1 Finsbury Avenue, London EC2M 2PF (\"Provider\"), and Brightwell Energy plc, registered in England and Wales under number 05521984, whose registered office is at 40 Holborn Viaduct, London EC1N 2PB (\"Customer\")."
              },
              {
                "t": "h2",
                "v": "1. Services"
              },
              {
                "t": "p",
                "v": "Provider will provide the Lumen Analytics Platform and the services described in each Order Form (the \"Services\"). Each Order Form forms part of this Agreement; if an Order Form conflicts with this Agreement, this Agreement prevails unless the Order Form expressly says otherwise."
              },
              {
                "t": "p",
                "v": "Provider will perform the Services with reasonable skill and care, in accordance with good industry practice, using appropriately qualified people."
              },
              {
                "t": "p",
                "v": "Customer will use the Services only for its internal business purposes and in accordance with the Documentation. Customer is responsible for its users’ compliance with this Agreement and for keeping their log-in details secure."
              },
              {
                "t": "p",
                "v": "Provider may update the Platform from time to time, provided that no update materially reduces the functionality or security of the Services during the then-current term."
              },
              {
                "t": "h2",
                "v": "2. Term and Renewal"
              },
              {
                "t": "p",
                "v": "This Agreement starts on the Effective Date and continues for an initial term of thirty-six (36) months. It renews for successive periods of twelve (12) months unless either party gives notice of non-renewal at least sixty (60) days before the end of the then-current term."
              },
              {
                "t": "p",
                "v": "Each Order Form has its own subscription term. If an Order Form runs beyond the end of this Agreement, this Agreement continues to apply to that Order Form until it ends."
              },
              {
                "t": "h2",
                "v": "3. Fees and Payment"
              },
              {
                "t": "p",
                "v": "Customer will pay the fees in each Order Form. Fees are invoiced annually in advance and are payable within thirty (30) days of the invoice date. Fees may increase on each renewal by no more than five per cent (5%)."
              },
              {
                "t": "p",
                "v": "If Customer disputes an invoice in good faith, it will tell Provider in writing within fifteen (15) days of receiving it, giving its reasons, and will pay the undisputed part on time. The parties will work together to resolve the dispute promptly."
              },
              {
                "t": "p",
                "v": "Provider may charge interest on overdue amounts at four per cent (4%) a year above the Bank of England base rate, from the due date until payment. All fees are exclusive of VAT, which Customer will pay at the applicable rate."
              },
              {
                "t": "h2",
                "v": "4. Service Levels"
              },
              {
                "t": "p",
                "v": "Provider will make the Platform available 99.9% of the time in each calendar month. If Provider misses this commitment, Customer will receive the service credits set out in Schedule 2, which are Customer’s sole remedy for the failure."
              },
              {
                "t": "p",
                "v": "Availability is measured monthly. It excludes scheduled maintenance notified at least five (5) working days in advance and carried out outside 07:00 to 19:00 UK time on working days, and any failure caused by Customer or by events outside Provider’s reasonable control."
              },
              {
                "t": "p",
                "v": "Provider will provide support under the support plan in the Order Form, and will respond to Severity 1 incidents within thirty (30) minutes, at any time of day."
              },
              {
                "t": "h2",
                "v": "5. Data Protection"
              },
              {
                "t": "p",
                "v": "Each party will comply with applicable data protection law. Provider processes Customer Personal Data as a processor under the Data Processing Addendum, which forms part of this Agreement. Provider will notify Customer of a Personal Data Breach without undue delay."
              },
              {
                "t": "p",
                "v": "Provider will maintain the technical and organisational security measures described in the Data Processing Addendum, and will keep its ISO/IEC 27001 certification and an annual SOC 2 Type II report throughout the term."
              },
              {
                "t": "h2",
                "v": "6. Confidentiality"
              },
              {
                "t": "p",
                "v": "Each party will keep the other’s Confidential Information confidential, use it only to perform this Agreement, and disclose it only to those who need to know it and are bound by equivalent obligations. These obligations survive for five (5) years after this Agreement ends."
              },
              {
                "t": "p",
                "v": "Confidential Information does not include information that is or becomes public through no fault of the recipient, was already lawfully known to it, or is independently developed by it. A party may disclose Confidential Information where the law requires, after giving the other party notice where it is lawful to do so."
              },
              {
                "t": "h2",
                "v": "7. Intellectual Property"
              },
              {
                "t": "p",
                "v": "All rights in the Platform and the Documentation remain with Provider. Customer owns Customer Data and grants Provider a licence to use it only to provide the Services, and to create aggregated, anonymised statistics that do not identify Customer."
              },
              {
                "t": "p",
                "v": "Provider will defend Customer against any claim that Customer’s use of the Platform in accordance with this Agreement infringes a third party’s intellectual property rights in the United Kingdom, and will pay any damages finally awarded, provided that Customer tells Provider of the claim promptly and lets Provider control its defence."
              },
              {
                "t": "h2",
                "v": "8. Limitation of Liability"
              },
              {
                "t": "p",
                "v": "Neither party excludes liability for death or personal injury caused by negligence, fraud, or anything that cannot be limited by law. Subject to that, each party’s total liability in each contract year is limited to the fees paid and payable in the twelve (12) months before the claim."
              },
              {
                "t": "p",
                "v": "Neither party is liable for any loss of profits, revenue, business, goodwill or anticipated savings, or for any indirect or consequential loss, however it arises. Nothing in this clause limits Customer’s obligation to pay the fees."
              },
              {
                "t": "h2",
                "v": "9. Termination"
              },
              {
                "t": "p",
                "v": "Either party may terminate this Agreement on written notice if the other commits a material breach and does not remedy it within thirty (30) days of notice."
              },
              {
                "t": "p",
                "v": "When this Agreement ends, Customer’s right to use the Services ends, Customer will pay all fees due up to that date, and each party will return or destroy the other’s Confidential Information. Provider will keep Customer Data available for export for thirty (30) days and will then delete it."
              },
              {
                "t": "h2",
                "v": "10. Governing Law"
              },
              {
                "t": "p",
                "v": "This Agreement is governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction."
              },
              {
                "t": "p",
                "v": "Before starting court proceedings, the parties will try in good faith to resolve any dispute between their senior executives within twenty (20) working days, unless one of them needs urgent relief."
              }
            ]
          },
          {
            "name": "Brightwell’s redline",
            "by": "Brightwell Energy plc",
            "when": "2026-10-22T07:40:00.000Z",
            "file": "BEP MSA - Lumen - BW comments.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Master Services Agreement"
              },
              {
                "t": "meta",
                "v": "LUMEN ANALYTICS LTD AND BRIGHTWELL ENERGY PLC"
              },
              {
                "t": "p",
                "v": "This Agreement is made on 1 November 2026 between Lumen Analytics Ltd, registered in England and Wales under number 09876543, whose registered office is at 1 Finsbury Avenue, London EC2M 2PF (\"Provider\"), and Brightwell Energy plc, registered in England and Wales under number 05521984, whose registered office is at 40 Holborn Viaduct, London EC1N 2PB (\"Customer\")."
              },
              {
                "t": "h2",
                "v": "1. Services"
              },
              {
                "t": "p",
                "v": "Provider will provide the Lumen Analytics Platform and the services described in each Order Form (the \"Services\"). Each Order Form forms part of this Agreement; if an Order Form conflicts with this Agreement, this Agreement prevails unless the Order Form expressly says otherwise."
              },
              {
                "t": "p",
                "v": "Provider will perform the Services with reasonable skill and care, in accordance with good industry practice, using appropriately qualified people."
              },
              {
                "t": "p",
                "v": "Customer will use the Services only for its internal business purposes and in accordance with the Documentation. Customer is responsible for its users’ compliance with this Agreement and for keeping their log-in details secure."
              },
              {
                "t": "p",
                "v": "Provider may update the Platform from time to time, provided that no update materially reduces the functionality or security of the Services during the then-current term."
              },
              {
                "t": "h2",
                "v": "2. Term and Renewal"
              },
              {
                "t": "p",
                "v": "This Agreement starts on the Effective Date and continues for an initial term of thirty-six (36) months. It renews for successive periods of twelve (12) months unless either party gives notice of non-renewal at least <del>sixty (60) days</del><ins>ninety (90) days</ins> before the end of the then-current term."
              },
              {
                "t": "p",
                "v": "Each Order Form has its own subscription term. If an Order Form runs beyond the end of this Agreement, this Agreement continues to apply to that Order Form until it ends."
              },
              {
                "t": "h2",
                "v": "3. Fees and Payment"
              },
              {
                "t": "p",
                "v": "Customer will pay the fees in each Order Form. Fees are invoiced annually in advance and are payable within <del>thirty (30) days</del><ins>sixty (60) days</ins> of the invoice date. <del>Fees may increase on each renewal by no more than five per cent (5%).</del><ins>Fees are fixed for the initial term and may increase on renewal by no more than CPI.</ins>"
              },
              {
                "t": "p",
                "v": "If Customer disputes an invoice in good faith, it will tell Provider in writing within fifteen (15) days of receiving it, giving its reasons, and will pay the undisputed part on time. The parties will work together to resolve the dispute promptly."
              },
              {
                "t": "p",
                "v": "Provider may charge interest on overdue amounts at four per cent (4%) a year above the Bank of England base rate, from the due date until payment. All fees are exclusive of VAT, which Customer will pay at the applicable rate."
              },
              {
                "t": "h2",
                "v": "4. Service Levels"
              },
              {
                "t": "p",
                "v": "Provider will make the Platform available 99.9% of the time in each calendar month. If Provider misses this commitment, Customer will receive the service credits set out in Schedule 2<del>, which are Customer’s sole remedy for the failure</del>."
              },
              {
                "t": "p",
                "v": "Availability is measured monthly. It excludes scheduled maintenance notified at least five (5) working days in advance and carried out outside 07:00 to 19:00 UK time on working days, and any failure caused by Customer or by events outside Provider’s reasonable control."
              },
              {
                "t": "p",
                "v": "Provider will provide support under the support plan in the Order Form, and will respond to Severity 1 incidents within thirty (30) minutes, at any time of day."
              },
              {
                "t": "h2",
                "v": "5. Data Protection"
              },
              {
                "t": "p",
                "v": "Each party will comply with applicable data protection law. Provider processes Customer Personal Data as a processor under the Data Processing Addendum, which forms part of this Agreement. Provider will notify Customer of a Personal Data Breach <del>without undue delay</del><ins>within twenty-four (24) hours</ins>."
              },
              {
                "t": "p",
                "v": "Provider will maintain the technical and organisational security measures described in the Data Processing Addendum, and will keep its ISO/IEC 27001 certification and an annual SOC 2 Type II report throughout the term."
              },
              {
                "t": "h2",
                "v": "6. Confidentiality"
              },
              {
                "t": "p",
                "v": "Each party will keep the other’s Confidential Information confidential, use it only to perform this Agreement, and disclose it only to those who need to know it and are bound by equivalent obligations. These obligations survive for five (5) years after this Agreement ends."
              },
              {
                "t": "p",
                "v": "Confidential Information does not include information that is or becomes public through no fault of the recipient, was already lawfully known to it, or is independently developed by it. A party may disclose Confidential Information where the law requires, after giving the other party notice where it is lawful to do so."
              },
              {
                "t": "h2",
                "v": "7. Intellectual Property"
              },
              {
                "t": "p",
                "v": "All rights in the Platform and the Documentation remain with Provider. Customer owns Customer Data and grants Provider a licence to use it only to provide the Services<del>, and to create aggregated, anonymised statistics that do not identify Customer</del>."
              },
              {
                "t": "p",
                "v": "Provider will defend Customer against any claim that Customer’s use of the Platform in accordance with this Agreement infringes a third party’s intellectual property rights in the United Kingdom, and will pay any damages finally awarded, provided that Customer tells Provider of the claim promptly and lets Provider control its defence."
              },
              {
                "t": "h2",
                "v": "8. Limitation of Liability"
              },
              {
                "t": "p",
                "v": "Neither party excludes liability for death or personal injury caused by negligence, fraud, or anything that cannot be limited by law. Subject to that, each party’s total liability in each contract year is limited to <del>the fees paid and payable in the twelve (12) months before the claim</del><ins>two hundred per cent (200%) of the fees paid and payable in the twelve (12) months before the claim</ins><ins>, save that Provider’s liability for breach of clause 5 (Data Protection) is unlimited</ins>."
              },
              {
                "t": "p",
                "v": "Neither party is liable for any loss of profits, revenue, business, goodwill or anticipated savings, or for any indirect or consequential loss, however it arises. Nothing in this clause limits Customer’s obligation to pay the fees."
              },
              {
                "t": "h2",
                "v": "9. Termination"
              },
              {
                "t": "p",
                "v": "Either party may terminate this Agreement on written notice if the other commits a material breach and does not remedy it within thirty (30) days of notice.<ins> Customer may terminate this Agreement for convenience on ninety (90) days’ written notice.</ins>"
              },
              {
                "t": "p",
                "v": "When this Agreement ends, Customer’s right to use the Services ends, Customer will pay all fees due up to that date, and each party will return or destroy the other’s Confidential Information. Provider will keep Customer Data available for export for thirty (30) days and will then delete it."
              },
              {
                "t": "h2",
                "v": "10. Governing Law"
              },
              {
                "t": "p",
                "v": "This Agreement is governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction."
              },
              {
                "t": "p",
                "v": "Before starting court proceedings, the parties will try in good faith to resolve any dispute between their senior executives within twenty (20) working days, unless one of them needs urgent relief."
              }
            ]
          },
          {
            "name": "Our response",
            "by": "Elena Petrova",
            "when": "2026-10-25T14:10:00.000Z",
            "file": "Brightwell Energy — MSA v4.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Master Services Agreement"
              },
              {
                "t": "meta",
                "v": "LUMEN ANALYTICS LTD AND BRIGHTWELL ENERGY PLC"
              },
              {
                "t": "p",
                "v": "This Agreement is made on 1 November 2026 between Lumen Analytics Ltd, registered in England and Wales under number 09876543, whose registered office is at 1 Finsbury Avenue, London EC2M 2PF (\"Provider\"), and Brightwell Energy plc, registered in England and Wales under number 05521984, whose registered office is at 40 Holborn Viaduct, London EC1N 2PB (\"Customer\")."
              },
              {
                "t": "h2",
                "v": "1. Services"
              },
              {
                "t": "p",
                "v": "Provider will provide the Lumen Analytics Platform and the services described in each Order Form (the \"Services\"). Each Order Form forms part of this Agreement; if an Order Form conflicts with this Agreement, this Agreement prevails unless the Order Form expressly says otherwise."
              },
              {
                "t": "p",
                "v": "Provider will perform the Services with reasonable skill and care, in accordance with good industry practice, using appropriately qualified people."
              },
              {
                "t": "p",
                "v": "Customer will use the Services only for its internal business purposes and in accordance with the Documentation. Customer is responsible for its users’ compliance with this Agreement and for keeping their log-in details secure."
              },
              {
                "t": "p",
                "v": "Provider may update the Platform from time to time, provided that no update materially reduces the functionality or security of the Services during the then-current term."
              },
              {
                "t": "h2",
                "v": "2. Term and Renewal"
              },
              {
                "t": "p",
                "v": "This Agreement starts on the Effective Date and continues for an initial term of thirty-six (36) months. It renews for successive periods of twelve (12) months unless either party gives notice of non-renewal at least ninety (90) days before the end of the then-current term."
              },
              {
                "t": "p",
                "v": "Each Order Form has its own subscription term. If an Order Form runs beyond the end of this Agreement, this Agreement continues to apply to that Order Form until it ends."
              },
              {
                "t": "h2",
                "v": "3. Fees and Payment"
              },
              {
                "t": "p",
                "v": "Customer will pay the fees in each Order Form. Fees are invoiced annually in advance and are payable within forty-five (45) days of the invoice date. Fees are fixed for the initial term and may increase on renewal by no more than CPI."
              },
              {
                "t": "p",
                "v": "If Customer disputes an invoice in good faith, it will tell Provider in writing within fifteen (15) days of receiving it, giving its reasons, and will pay the undisputed part on time. The parties will work together to resolve the dispute promptly."
              },
              {
                "t": "p",
                "v": "Provider may charge interest on overdue amounts at four per cent (4%) a year above the Bank of England base rate, from the due date until payment. All fees are exclusive of VAT, which Customer will pay at the applicable rate."
              },
              {
                "t": "h2",
                "v": "4. Service Levels"
              },
              {
                "t": "p",
                "v": "Provider will make the Platform available 99.9% of the time in each calendar month. If Provider misses this commitment, Customer will receive the service credits set out in Schedule 2, which are Customer’s sole remedy for the failure."
              },
              {
                "t": "p",
                "v": "Availability is measured monthly. It excludes scheduled maintenance notified at least five (5) working days in advance and carried out outside 07:00 to 19:00 UK time on working days, and any failure caused by Customer or by events outside Provider’s reasonable control."
              },
              {
                "t": "p",
                "v": "Provider will provide support under the support plan in the Order Form, and will respond to Severity 1 incidents within thirty (30) minutes, at any time of day."
              },
              {
                "t": "h2",
                "v": "5. Data Protection"
              },
              {
                "t": "p",
                "v": "Each party will comply with applicable data protection law. Provider processes Customer Personal Data as a processor under the Data Processing Addendum, which forms part of this Agreement. Provider will notify Customer of a Personal Data Breach within forty-eight (48) hours."
              },
              {
                "t": "p",
                "v": "Provider will maintain the technical and organisational security measures described in the Data Processing Addendum, and will keep its ISO/IEC 27001 certification and an annual SOC 2 Type II report throughout the term."
              },
              {
                "t": "h2",
                "v": "6. Confidentiality"
              },
              {
                "t": "p",
                "v": "Each party will keep the other’s Confidential Information confidential, use it only to perform this Agreement, and disclose it only to those who need to know it and are bound by equivalent obligations. These obligations survive for five (5) years after this Agreement ends. Obligations in respect of trade secrets continue for as long as the information remains a trade secret."
              },
              {
                "t": "p",
                "v": "Confidential Information does not include information that is or becomes public through no fault of the recipient, was already lawfully known to it, or is independently developed by it. A party may disclose Confidential Information where the law requires, after giving the other party notice where it is lawful to do so."
              },
              {
                "t": "h2",
                "v": "7. Intellectual Property"
              },
              {
                "t": "p",
                "v": "All rights in the Platform and the Documentation remain with Provider. Customer owns Customer Data and grants Provider a licence to use it only to provide the Services, and to create aggregated, anonymised statistics that do not identify Customer."
              },
              {
                "t": "p",
                "v": "Provider will defend Customer against any claim that Customer’s use of the Platform in accordance with this Agreement infringes a third party’s intellectual property rights in the United Kingdom, and will pay any damages finally awarded, provided that Customer tells Provider of the claim promptly and lets Provider control its defence."
              },
              {
                "t": "h2",
                "v": "8. Limitation of Liability"
              },
              {
                "t": "p",
                "v": "Neither party excludes liability for death or personal injury caused by negligence, fraud, or anything that cannot be limited by law. Subject to that, each party’s total liability in each contract year is limited to one hundred and fifty per cent (150%) of the fees paid and payable in the twelve (12) months before the claim, save that Provider’s liability for breach of clause 5 (Data Protection) is limited to three million pounds (£3,000,000)."
              },
              {
                "t": "p",
                "v": "Neither party is liable for any loss of profits, revenue, business, goodwill or anticipated savings, or for any indirect or consequential loss, however it arises. Nothing in this clause limits Customer’s obligation to pay the fees."
              },
              {
                "t": "h2",
                "v": "9. Termination"
              },
              {
                "t": "p",
                "v": "Either party may terminate this Agreement on written notice if the other commits a material breach and does not remedy it within thirty (30) days of notice."
              },
              {
                "t": "p",
                "v": "When this Agreement ends, Customer’s right to use the Services ends, Customer will pay all fees due up to that date, and each party will return or destroy the other’s Confidential Information. Provider will keep Customer Data available for export for thirty (30) days and will then delete it."
              },
              {
                "t": "h2",
                "v": "10. Governing Law"
              },
              {
                "t": "p",
                "v": "This Agreement is governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction."
              },
              {
                "t": "p",
                "v": "Before starting court proceedings, the parties will try in good faith to resolve any dispute between their senior executives within twenty (20) working days, unless one of them needs urgent relief."
              }
            ]
          }
        ]
      },
      {
        "id": "d2",
        "title": "Brightwell Energy — Data Processing Addendum.docx",
        "source": "dpa",
        "versions": [
          {
            "name": "Our draft",
            "by": "Aisha Rahman",
            "when": "2026-10-19T11:20:00.000Z",
            "file": "Brightwell Energy — DPA.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Data Processing Addendum"
              },
              {
                "t": "meta",
                "v": "FORMS PART OF THE MASTER SERVICES AGREEMENT"
              },
              {
                "t": "h2",
                "v": "1. Processing Instructions"
              },
              {
                "t": "p",
                "v": "Provider will process Customer Personal Data only on Customer’s documented instructions, set out in the Agreement and this Addendum."
              },
              {
                "t": "p",
                "v": "Annex 1 sets out the subject matter, duration, nature and purpose of the processing, the types of Customer Personal Data and the categories of data subjects. Provider will tell Customer promptly if it believes an instruction infringes data protection law."
              },
              {
                "t": "p",
                "v": "Provider will ensure that everyone it authorises to process Customer Personal Data is bound by a duty of confidentiality."
              },
              {
                "t": "h2",
                "v": "2. Subprocessors"
              },
              {
                "t": "p",
                "v": "Customer authorises Provider to use the subprocessors listed at lumen.io/subprocessors. Provider will give thirty (30) days’ notice of any new subprocessor, and Customer may object on reasonable data protection grounds."
              },
              {
                "t": "p",
                "v": "Provider will impose on each subprocessor data protection obligations no less protective than those in this Addendum, and remains liable to Customer for each subprocessor’s performance of them."
              },
              {
                "t": "h2",
                "v": "3. Personal Data Breach"
              },
              {
                "t": "p",
                "v": "Provider will notify Customer without undue delay after becoming aware of a Personal Data Breach, with the information Customer needs to meet its own obligations."
              },
              {
                "t": "p",
                "v": "Provider will take reasonable steps to contain, investigate and mitigate each Personal Data Breach, and will keep Customer informed as its investigation progresses."
              },
              {
                "t": "h2",
                "v": "4. Audits"
              },
              {
                "t": "p",
                "v": "Provider will make available its most recent SOC 2 Type II report and answer one reasonable security questionnaire each year."
              },
              {
                "t": "p",
                "v": "Any audit or inspection will take place during business hours, with as little disruption to Provider’s business as possible, by an auditor bound by confidentiality, and at Customer’s cost."
              },
              {
                "t": "h2",
                "v": "5. International Transfers"
              },
              {
                "t": "p",
                "v": "Customer Personal Data is hosted in the United Kingdom. Any transfer outside the UK is made under the UK International Data Transfer Addendum."
              },
              {
                "t": "h2",
                "v": "6. Deletion"
              },
              {
                "t": "p",
                "v": "Within thirty (30) days after the Services end, Provider will delete or return Customer Personal Data, unless the law requires it to be kept."
              },
              {
                "t": "p",
                "v": "On request, Provider will confirm in writing that it has deleted Customer Personal Data in accordance with this clause."
              },
              {
                "t": "h2",
                "v": "Annex 1 — Details of Processing"
              },
              {
                "t": "p",
                "v": "Subject matter and duration: the provision of the Services, for the term of the Agreement and the thirty (30) days after it ends."
              },
              {
                "t": "p",
                "v": "Nature and purpose: hosting, storing, analysing and displaying Customer Data so that Customer can use the Platform."
              },
              {
                "t": "p",
                "v": "Types of personal data: names, work contact details, and account and usage data of Customer’s users; and meter, consumption and account data of Customer’s energy customers, where Customer chooses to load it."
              },
              {
                "t": "p",
                "v": "Categories of data subjects: Customer’s employees and contractors, and Customer’s retail energy customers."
              }
            ]
          },
          {
            "name": "Brightwell’s comments",
            "by": "Brightwell Energy plc",
            "when": "2026-10-22T07:42:00.000Z",
            "file": "BEP DPA - BW comments.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Data Processing Addendum"
              },
              {
                "t": "meta",
                "v": "FORMS PART OF THE MASTER SERVICES AGREEMENT"
              },
              {
                "t": "h2",
                "v": "1. Processing Instructions"
              },
              {
                "t": "p",
                "v": "Provider will process Customer Personal Data only on Customer’s documented instructions, set out in the Agreement and this Addendum."
              },
              {
                "t": "p",
                "v": "Annex 1 sets out the subject matter, duration, nature and purpose of the processing, the types of Customer Personal Data and the categories of data subjects. Provider will tell Customer promptly if it believes an instruction infringes data protection law."
              },
              {
                "t": "p",
                "v": "Provider will ensure that everyone it authorises to process Customer Personal Data is bound by a duty of confidentiality."
              },
              {
                "t": "h2",
                "v": "2. Subprocessors"
              },
              {
                "t": "p",
                "v": "Customer authorises Provider to use the subprocessors listed at lumen.io/subprocessors. Provider will give <del>thirty (30) days’</del><ins>sixty (60) days’</ins> notice of any new subprocessor, and Customer may object on reasonable data protection grounds."
              },
              {
                "t": "p",
                "v": "Provider will impose on each subprocessor data protection obligations no less protective than those in this Addendum, and remains liable to Customer for each subprocessor’s performance of them."
              },
              {
                "t": "h2",
                "v": "3. Personal Data Breach"
              },
              {
                "t": "p",
                "v": "Provider will notify Customer <del>without undue delay</del><ins>within twenty-four (24) hours</ins> after becoming aware of a Personal Data Breach, with the information Customer needs to meet its own obligations."
              },
              {
                "t": "p",
                "v": "Provider will take reasonable steps to contain, investigate and mitigate each Personal Data Breach, and will keep Customer informed as its investigation progresses."
              },
              {
                "t": "h2",
                "v": "4. Audits"
              },
              {
                "t": "p",
                "v": "Provider will make available its most recent SOC 2 Type II report and answer one reasonable security questionnaire each year.<ins> Customer may also carry out one on-site audit each year on thirty (30) days’ notice.</ins>"
              },
              {
                "t": "p",
                "v": "Any audit or inspection will take place during business hours, with as little disruption to Provider’s business as possible, by an auditor bound by confidentiality, and at Customer’s cost."
              },
              {
                "t": "h2",
                "v": "5. International Transfers"
              },
              {
                "t": "p",
                "v": "Customer Personal Data is hosted in the United Kingdom. Any transfer outside the UK is made under the UK International Data Transfer Addendum."
              },
              {
                "t": "h2",
                "v": "6. Deletion"
              },
              {
                "t": "p",
                "v": "Within thirty (30) days after the Services end, Provider will delete or return Customer Personal Data, unless the law requires it to be kept."
              },
              {
                "t": "p",
                "v": "On request, Provider will confirm in writing that it has deleted Customer Personal Data in accordance with this clause."
              },
              {
                "t": "h2",
                "v": "Annex 1 — Details of Processing"
              },
              {
                "t": "p",
                "v": "Subject matter and duration: the provision of the Services, for the term of the Agreement and the thirty (30) days after it ends."
              },
              {
                "t": "p",
                "v": "Nature and purpose: hosting, storing, analysing and displaying Customer Data so that Customer can use the Platform."
              },
              {
                "t": "p",
                "v": "Types of personal data: names, work contact details, and account and usage data of Customer’s users; and meter, consumption and account data of Customer’s energy customers, where Customer chooses to load it."
              },
              {
                "t": "p",
                "v": "Categories of data subjects: Customer’s employees and contractors, and Customer’s retail energy customers."
              }
            ]
          }
        ]
      },
      {
        "id": "d3",
        "title": "Brightwell Energy — Order Form.docx",
        "source": "order-form",
        "versions": [
          {
            "name": "From Sales",
            "by": "Daniel Okafor",
            "when": "2026-10-20T05:50:00.000Z",
            "file": "Brightwell Energy — Order Form.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Order Form"
              },
              {
                "t": "meta",
                "v": "ORDER FORM NO. OF-2026-0518 · UNDER THE MASTER SERVICES AGREEMENT"
              },
              {
                "t": "h2",
                "v": "1. Subscription"
              },
              {
                "t": "p",
                "v": "Lumen Analytics Platform, Enterprise edition, with the Grid Analytics module and Premium Support, for 400 named users across Brightwell’s generation and retail divisions."
              },
              {
                "t": "p",
                "v": "Hosting region: United Kingdom (London). Environments: one production environment and one non-production environment for testing and training."
              },
              {
                "t": "p",
                "v": "Premium Support: 24 × 7 cover for Severity 1 incidents with a 30-minute response target, business-hours cover for everything else, and a named Customer Success Manager for the initial term."
              },
              {
                "t": "h2",
                "v": "2. Term"
              },
              {
                "t": "p",
                "v": "Start date: 1 November 2026. Initial term: 36 months."
              },
              {
                "t": "h2",
                "v": "3. Fees"
              },
              {
                "t": "p",
                "v": "Annual subscription fee: £620,000 (400 users at £1,550 per user per year). One-off implementation fee: £48,000, covering six data connectors and administrator training."
              },
              {
                "t": "p",
                "v": "Additional users may be added at any time at £1,550 per user per year, pro-rated to the end of the current subscription year."
              },
              {
                "t": "h2",
                "v": "4. Invoicing"
              },
              {
                "t": "p",
                "v": "The implementation fee is invoiced on signature. The subscription fee is invoiced annually in advance."
              },
              {
                "t": "p",
                "v": "Invoices are payable within the period set out in the Agreement, by bank transfer, and must quote Customer’s purchase order number, which Customer will provide before the first invoice."
              },
              {
                "t": "h2",
                "v": "5. Contacts"
              },
              {
                "t": "p",
                "v": "Customer: Marcus Hale, Head of Procurement. Provider: Daniel Okafor, Account Executive."
              },
              {
                "t": "p",
                "v": "Customer billing contact: Accounts Payable, Brightwell Energy plc, accounts.payable@brightwell-energy.co.uk."
              }
            ]
          }
        ]
      },
      {
        "id": "d4",
        "title": "Brightwell Energy — Master Services Agreement — v2 vs v3.docx",
        "versions": [
          {
            "name": "Comparison",
            "by": "Clavia",
            "when": "2026-10-22T07:50:00.000Z",
            "file": "Brightwell Energy — MSA — v2 vs v3.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Master Services Agreement"
              },
              {
                "t": "p",
                "v": "LUMEN ANALYTICS LTD AND BRIGHTWELL ENERGY PLC"
              },
              {
                "t": "p",
                "v": "This Agreement is made on 1 November 2026 between Lumen Analytics Ltd, registered in England and Wales under number 09876543, whose registered office is at 1 Finsbury Avenue, London EC2M 2PF (\"Provider\"), and Brightwell Energy plc, registered in England and Wales under number 05521984, whose registered office is at 40 Holborn Viaduct, London EC1N 2PB (\"Customer\")."
              },
              {
                "t": "h2",
                "v": "1. Services"
              },
              {
                "t": "p",
                "v": "Provider will provide the Lumen Analytics Platform and the services described in each Order Form (the \"Services\"). Each Order Form forms part of this Agreement; if an Order Form conflicts with this Agreement, this Agreement prevails unless the Order Form expressly says otherwise."
              },
              {
                "t": "p",
                "v": "Provider will perform the Services with reasonable skill and care, in accordance with good industry practice, using appropriately qualified people."
              },
              {
                "t": "p",
                "v": "Customer will use the Services only for its internal business purposes and in accordance with the Documentation. Customer is responsible for its users’ compliance with this Agreement and for keeping their log-in details secure."
              },
              {
                "t": "p",
                "v": "Provider may update the Platform from time to time, provided that no update materially reduces the functionality or security of the Services during the then-current term."
              },
              {
                "t": "h2",
                "v": "2. Term and Renewal"
              },
              {
                "t": "p",
                "v": "This Agreement starts on the Effective Date and continues for an initial term of thirty-six (36) months. It renews for successive periods of twelve (12) months unless either party gives notice of non-renewal at least <del data-c=\"1\">sixty (60) days before the end of the then-current term.</del> <ins data-c=\"1\">ninety (90) days before the end of the then-current term.</ins>"
              },
              {
                "t": "p",
                "v": "Each Order Form has its own subscription term. If an Order Form runs beyond the end of this Agreement, this Agreement continues to apply to that Order Form until it ends."
              },
              {
                "t": "h2",
                "v": "3. Fees and Payment"
              },
              {
                "t": "p",
                "v": "Customer will pay the fees in each Order Form. Fees are invoiced annually in advance and are payable within <del data-c=\"2\">thirty (30) days of the invoice date. Fees may increase on each renewal by no more than five per cent (5%).</del> <ins data-c=\"2\">sixty (60) days of the invoice date. Fees are fixed for the initial term and may increase on renewal by no more than CPI.</ins>"
              },
              {
                "t": "p",
                "v": "If Customer disputes an invoice in good faith, it will tell Provider in writing within fifteen (15) days of receiving it, giving its reasons, and will pay the undisputed part on time. The parties will work together to resolve the dispute promptly."
              },
              {
                "t": "p",
                "v": "Provider may charge interest on overdue amounts at four per cent (4%) a year above the Bank of England base rate, from the due date until payment. All fees are exclusive of VAT, which Customer will pay at the applicable rate."
              },
              {
                "t": "h2",
                "v": "4. Service Levels"
              },
              {
                "t": "p",
                "v": "Provider will make the Platform available 99.9% of the time in each calendar month. If Provider misses this commitment, Customer will receive the service credits set out in Schedule <del data-c=\"3\">2, which are Customer’s sole remedy for the failure.</del> <ins data-c=\"3\">2.</ins>"
              },
              {
                "t": "p",
                "v": "Availability is measured monthly. It excludes scheduled maintenance notified at least five (5) working days in advance and carried out outside 07:00 to 19:00 UK time on working days, and any failure caused by Customer or by events outside Provider’s reasonable control."
              },
              {
                "t": "p",
                "v": "Provider will provide support under the support plan in the Order Form, and will respond to Severity 1 incidents within thirty (30) minutes, at any time of day."
              },
              {
                "t": "h2",
                "v": "5. Data Protection"
              },
              {
                "t": "p",
                "v": "Each party will comply with applicable data protection law. Provider processes Customer Personal Data as a processor under the Data Processing Addendum, which forms part of this Agreement. Provider will notify Customer of a Personal Data Breach <del data-c=\"4\">without undue delay.</del> <ins data-c=\"4\">within twenty-four (24) hours.</ins>"
              },
              {
                "t": "p",
                "v": "Provider will maintain the technical and organisational security measures described in the Data Processing Addendum, and will keep its ISO/IEC 27001 certification and an annual SOC 2 Type II report throughout the term."
              },
              {
                "t": "h2",
                "v": "6. Confidentiality"
              },
              {
                "t": "p",
                "v": "Each party will keep the other’s Confidential Information confidential, use it only to perform this Agreement, and disclose it only to those who need to know it and are bound by equivalent obligations. These obligations survive for five (5) years after this Agreement ends."
              },
              {
                "t": "p",
                "v": "Confidential Information does not include information that is or becomes public through no fault of the recipient, was already lawfully known to it, or is independently developed by it. A party may disclose Confidential Information where the law requires, after giving the other party notice where it is lawful to do so."
              },
              {
                "t": "h2",
                "v": "7. Intellectual Property"
              },
              {
                "t": "p",
                "v": "All rights in the Platform and the Documentation remain with Provider. Customer owns Customer Data and grants Provider a licence to use it only to provide the <del data-c=\"5\">Services, and to create aggregated, anonymised statistics that do not identify Customer.</del> <ins data-c=\"5\">Services.</ins>"
              },
              {
                "t": "p",
                "v": "Provider will defend Customer against any claim that Customer’s use of the Platform in accordance with this Agreement infringes a third party’s intellectual property rights in the United Kingdom, and will pay any damages finally awarded, provided that Customer tells Provider of the claim promptly and lets Provider control its defence."
              },
              {
                "t": "h2",
                "v": "8. Limitation of Liability"
              },
              {
                "t": "p",
                "v": "Neither party excludes liability for death or personal injury caused by negligence, fraud, or anything that cannot be limited by law. Subject to that, each party’s total liability in each contract year is limited to <del data-c=\"6\">the fees paid and payable in the twelve (12) months before the claim.</del> <ins data-c=\"6\">two hundred per cent (200%) of the fees paid and payable in the twelve (12) months before the claim, save that Provider’s liability for breach of clause 5 (Data Protection) is unlimited.</ins>"
              },
              {
                "t": "p",
                "v": "Neither party is liable for any loss of profits, revenue, business, goodwill or anticipated savings, or for any indirect or consequential loss, however it arises. Nothing in this clause limits Customer’s obligation to pay the fees."
              },
              {
                "t": "h2",
                "v": "9. Termination"
              },
              {
                "t": "p",
                "v": "Either party may terminate this Agreement on written notice if the other commits a material breach and does not remedy it within thirty (30) days of notice.<ins data-c=\"7\"> Customer may terminate this Agreement for convenience on ninety (90) days’ written notice.</ins>"
              },
              {
                "t": "p",
                "v": "When this Agreement ends, Customer’s right to use the Services ends, Customer will pay all fees due up to that date, and each party will return or destroy the other’s Confidential Information. Provider will keep Customer Data available for export for thirty (30) days and will then delete it."
              },
              {
                "t": "h2",
                "v": "10. Governing Law"
              },
              {
                "t": "p",
                "v": "This Agreement is governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction."
              },
              {
                "t": "p",
                "v": "Before starting court proceedings, the parties will try in good faith to resolve any dispute between their senior executives within twenty (20) working days, unless one of them needs urgent relief."
              }
            ],
            "cmp": {
              "from": {
                "v": 2,
                "name": "Sent to Brightwell"
              },
              "to": {
                "v": 3,
                "name": "Brightwell’s redline"
              },
              "changes": 7,
              "ins": 7,
              "del": 6,
              "summary": [
                {
                  "head": "2. Term and Renewal",
                  "c": 1,
                  "n": 1,
                  "del": "sixty (60) days before the end of the then-current term.",
                  "ins": "ninety (90) days before the end of the then-current term."
                },
                {
                  "head": "3. Fees and Payment",
                  "c": 2,
                  "n": 1,
                  "del": "thirty (30) days of the invoice date. Fees may increase on each…",
                  "ins": "sixty (60) days of the invoice date. Fees are fixed for the initial…"
                },
                {
                  "head": "4. Service Levels",
                  "c": 3,
                  "n": 1,
                  "del": "2, which are Customer’s sole remedy for the failure.",
                  "ins": "2."
                },
                {
                  "head": "5. Data Protection",
                  "c": 4,
                  "n": 1,
                  "del": "without undue delay.",
                  "ins": "within twenty-four (24) hours."
                },
                {
                  "head": "7. Intellectual Property",
                  "c": 5,
                  "n": 1,
                  "del": "Services, and to create aggregated, anonymised statistics that do…",
                  "ins": "Services."
                },
                {
                  "head": "8. Limitation of Liability",
                  "c": 6,
                  "n": 1,
                  "del": "the fees paid and payable in the twelve (12) months before the claim.",
                  "ins": "two hundred per cent (200%) of the fees paid and payable in the…"
                },
                {
                  "head": "9. Termination",
                  "c": 7,
                  "n": 1,
                  "del": "",
                  "ins": "Customer may terminate this Agreement for convenience on ninety (90)…"
                }
              ]
            }
          }
        ]
      }
    ],
    "activity": [
      {
        "who": "Daniel Okafor",
        "ev": "submit",
        "what": "submitted the request",
        "when": "2026-10-18T06:28:00.000Z"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "matched this to the Master Services Agreement — short form template",
        "when": "2026-10-18T06:30:00.000Z"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "drafted v1 from the MSA template, with three blanks for legal",
        "when": "2026-10-18T06:32:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 1
        }
      },
      {
        "who": "Roger Bennett",
        "ev": "assign",
        "what": "assigned this to Elena Petrova",
        "when": "2026-10-18T07:15:00.000Z"
      },
      {
        "who": "Elena Petrova",
        "ev": "status",
        "what": "moved this to Drafting",
        "when": "2026-10-18T07:40:00.000Z"
      },
      {
        "who": "Elena Petrova",
        "kind": "reply",
        "to": "Daniel",
        "what": "Picking this up. At £1.86m this needs Finance sign-off, so I have added Sarah. Is the 36-month term agreed, and do they want our DPA or theirs?",
        "when": "2026-10-18T10:05:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 1
        }
      },
      {
        "who": "Daniel Okafor",
        "kind": "reply",
        "what": "36 months is agreed. They will take our DPA but their privacy team will comment. Marcus Hale runs procurement on their side.",
        "when": "2026-10-18T11:30:00.000Z"
      },
      {
        "who": "Elena Petrova",
        "ev": "assign",
        "what": "added Aisha Rahman to the deal team",
        "when": "2026-10-19T05:10:00.000Z"
      },
      {
        "who": "Elena Petrova",
        "ev": "assign",
        "what": "added Sarah Lin to the deal team",
        "when": "2026-10-19T05:11:00.000Z"
      },
      {
        "who": "Aisha Rahman",
        "ev": "version",
        "what": "uploaded Brightwell Energy — DPA.docx",
        "when": "2026-10-19T11:20:00.000Z",
        "ref": {
          "doc": "d2",
          "v": 1
        }
      },
      {
        "who": "Elena Petrova",
        "ev": "version",
        "what": "uploaded v2 of Brightwell Energy — Master Services Agreement",
        "when": "2026-10-19T12:05:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        }
      },
      {
        "who": "Elena Petrova",
        "kind": "note",
        "what": "Blanks filled: 1 Nov start, 36 months, 30-day payment. Cap at 12 months of fees, as the playbook says.",
        "when": "2026-10-19T12:06:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        }
      },
      {
        "who": "Elena Petrova",
        "ev": "email",
        "what": "emailed v2 and the DPA to Marcus Hale and Fiona Grant",
        "when": "2026-10-19T12:20:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        }
      },
      {
        "who": "Elena Petrova",
        "ev": "status",
        "what": "moved this to Negotiation",
        "when": "2026-10-19T12:21:00.000Z"
      },
      {
        "who": "Daniel Okafor",
        "ev": "version",
        "what": "uploaded Brightwell Energy — Order Form.docx",
        "when": "2026-10-20T05:50:00.000Z",
        "ref": {
          "doc": "d3",
          "v": 1
        }
      },
      {
        "who": "Sarah Lin",
        "kind": "note",
        "what": "400 seats at £1,550 works for us. I will not go below 45-day payment terms on a deal this size.",
        "when": "2026-10-20T09:25:00.000Z",
        "ref": {
          "doc": "d3",
          "v": 1
        }
      },
      {
        "who": "Elena Petrova",
        "ev": "version",
        "what": "uploaded v3 of Brightwell Energy — Master Services Agreement",
        "when": "2026-10-22T07:40:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 3
        }
      },
      {
        "who": "Elena Petrova",
        "ev": "version",
        "what": "uploaded v2 of Brightwell Energy — Data Processing Addendum",
        "when": "2026-10-22T07:42:00.000Z",
        "ref": {
          "doc": "d2",
          "v": 2
        }
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "read Brightwell’s redline against the SaaS playbook: 4 changes are outside it",
        "when": "2026-10-22T07:45:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 3
        }
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "finished the first pass on v2 of the Data Processing Addendum",
        "first": {
          "doc": "d2",
          "v": 2
        },
        "when": "2026-10-22T07:45:00.000Z"
      },
      {
        "who": "Elena Petrova",
        "ev": "version",
        "what": "compared v2 and v3 of Brightwell Energy — Master Services Agreement",
        "when": "2026-10-22T07:50:00.000Z",
        "ref": {
          "doc": "d4",
          "v": 1
        }
      },
      {
        "who": "Elena Petrova",
        "kind": "note",
        "what": "The big ones: cap to 200% with unlimited data breach liability, 60-day payment, and a termination for convenience. I can live with CPI and the 90-day notice.",
        "when": "2026-10-22T10:30:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 3
        }
      },
      {
        "who": "Aisha Rahman",
        "kind": "note",
        "what": "24-hour breach notice is not something we can commit to. 48 hours, and one on-site audit a year is fine if they give 30 days’ notice.",
        "when": "2026-10-22T12:10:00.000Z",
        "ref": {
          "doc": "d2",
          "v": 2
        }
      },
      {
        "who": "Roger Bennett",
        "kind": "note",
        "what": "Unlimited data breach liability is a no. Offer a £3m super-cap and 150% general cap. Termination for convenience goes.",
        "when": "2026-10-23T05:45:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 3
        }
      },
      {
        "who": "Sarah Lin",
        "kind": "note",
        "what": "Agree with Roger. 45-day payment is my floor.",
        "when": "2026-10-23T06:20:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 3
        }
      },
      {
        "who": "Elena Petrova",
        "ev": "version",
        "what": "uploaded v4 of Brightwell Energy — Master Services Agreement",
        "when": "2026-10-25T14:10:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 4
        }
      },
      {
        "who": "Elena Petrova",
        "kind": "note",
        "what": "150% cap with a £3m data super-cap, 45-day payment, 48-hour breach notice, CPI on renewal, 90-day notice. Convenience termination and the SLA remedy change struck.",
        "when": "2026-10-25T14:12:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 4
        }
      },
      {
        "who": "Elena Petrova",
        "ev": "email",
        "what": "emailed v4 to Marcus Hale and Fiona Grant",
        "when": "2026-10-25T14:30:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 4
        }
      },
      {
        "who": "Daniel Okafor",
        "kind": "reply",
        "what": "Marcus says the cap and payment terms work. Fiona has one question on the super-cap wording — call with her tomorrow at 10.",
        "when": "2026-10-27T05:05:00.000Z"
      }
    ],
    "people": [
      {
        "name": "Daniel Okafor",
        "role": "Submitter · Sales",
        "side": "business",
        "email": "daniel.okafor@clavia.app"
      },
      {
        "name": "Roger Bennett",
        "role": "General Counsel",
        "side": "legal",
        "email": "roger.bennett@clavia.app"
      },
      {
        "name": "Aisha Rahman",
        "role": "Privacy Counsel",
        "side": "legal",
        "email": "aisha.rahman@clavia.app"
      },
      {
        "name": "Sarah Lin",
        "role": "VP Finance & Controller",
        "side": "business",
        "email": "sarah.lin@clavia.app"
      },
      {
        "name": "Marcus Hale",
        "role": "Head of Procurement",
        "side": "counterparty",
        "email": "marcus.hale@brightwell-energy.co.uk"
      },
      {
        "name": "Fiona Grant",
        "role": "Legal Counsel",
        "side": "counterparty",
        "email": "fiona.grant@brightwell-energy.co.uk"
      }
    ],
    "stages": [
      "Intake",
      "Drafting",
      "Negotiation",
      "Signing",
      "Signed"
    ],
    "negotiation": "MSA with Brightwell · DPA has 3 to answer.",
    "comments": [
      {
        "id": "wc1",
        "doc": "d1",
        "v": 4,
        "clause": "8. Limitation of Liability",
        "quote": "limited to three million pounds (£3,000,000)",
        "by": "Elena Petrova",
        "to": "Roger Bennett",
        "text": "Are you comfortable with a £3m aggregate cap for data breaches? Fiona will push for per claim.",
        "when": "2026-10-26T11:39:37.710Z",
        "status": "open",
        "thread": [],
        "draft": null
      },
      {
        "id": "wc2",
        "doc": "d1",
        "v": 4,
        "clause": "8. Limitation of Liability",
        "quote": "save that Provider’s liability for breach of clause 5 (Data Protection)",
        "by": "Fiona Grant",
        "to": "Elena Petrova",
        "text": "Is the £3m super-cap per claim or in the aggregate?",
        "when": "2026-10-26T21:15:37.710Z",
        "status": "open",
        "thread": [],
        "draft": null
      },
      {
        "id": "wc3",
        "doc": "d1",
        "v": 4,
        "clause": "3. Fees and Payment",
        "quote": "payable within forty-five (45) days of the invoice date",
        "by": "Sarah Lin",
        "to": "Roger Bennett",
        "text": "Does 45 days apply to the implementation fee as well?",
        "when": "2026-10-24T11:39:37.710Z",
        "status": "replied",
        "thread": [
          {
            "who": "Roger Bennett",
            "text": "Yes, the same terms. The Order Form invoices it on signature.",
            "when": "2026-10-24T16:27:37.710Z"
          }
        ],
        "draft": null
      },
      {
        "id": "wc4",
        "doc": "d1",
        "v": 4,
        "clause": "2. Term and Renewal",
        "quote": "thirty-six (36) months",
        "by": "Roger Bennett",
        "to": "Marcus Lee",
        "text": "Are we comfortable with a three-year initial term, or do we push for two?",
        "when": "2026-10-27T09:15:37.710Z",
        "status": "open",
        "thread": [],
        "draft": null
      },
      {
        "id": "wc5",
        "doc": "d1",
        "v": 4,
        "clause": "4. Service Levels",
        "quote": "99.9% of the time in each calendar month",
        "by": "Daniel Okafor",
        "to": "Roger Bennett",
        "text": "Brightwell are asking for 99.95%. Can we go higher than 99.9%?",
        "when": "2026-10-26T02:03:37.710Z",
        "status": "open",
        "thread": [
          {
            "who": "Roger Bennett",
            "text": "@Matt Rivera can you check with engineering what we can actually commit to?",
            "when": "2026-10-26T04:27:37.710Z"
          },
          {
            "who": "Roger Bennett",
            "text": "assigned this to Matt Rivera",
            "when": "2026-10-26T04:27:37.710Z",
            "sys": true
          }
        ],
        "draft": null,
        "assignee": "Matt Rivera"
      },
      {
        "id": "wc6",
        "doc": "d1",
        "v": 4,
        "clause": "10. Governing Law",
        "quote": "governed by the laws of England and Wales",
        "by": "Grace Coleman",
        "to": "Roger Bennett",
        "text": "Brightwell may come back asking for Scots law. Can you own the answer on this one?",
        "when": "2026-10-26T18:51:37.710Z",
        "status": "open",
        "thread": [
          {
            "who": "Grace Coleman",
            "text": "assigned this to Roger Bennett",
            "when": "2026-10-26T18:51:37.710Z",
            "sys": true
          }
        ],
        "draft": null,
        "assignee": "Roger Bennett"
      },
      {
        "id": "wc7",
        "doc": "d1",
        "v": 4,
        "clause": "6. Confidentiality",
        "quote": "These obligations survive for five (5) years after this Agreement ends.",
        "by": "Marcus Lee",
        "to": "Roger Bennett",
        "text": "Their DPO wants confidentiality to last indefinitely for trade secrets. Do we agree?",
        "when": "2026-10-23T14:03:37.710Z",
        "status": "closed",
        "thread": [
          {
            "who": "Roger Bennett",
            "text": "Fine for trade secrets only. Keep five years for everything else.",
            "when": "2026-10-23T16:27:37.710Z"
          },
          {
            "who": "Marcus Lee",
            "text": "Done. The carve-out is in v4.",
            "when": "2026-10-24T02:03:37.710Z"
          }
        ],
        "draft": null
      },
      {
        "id": "wc8",
        "doc": "d1",
        "v": 4,
        "clause": "9. Termination",
        "quote": "does not remedy it within thirty (30) days of notice",
        "by": "James Whitfield",
        "to": "Elena Petrova",
        "text": "Should we add a right to terminate on insolvency? It is missing here.",
        "when": "2026-10-25T06:51:37.710Z",
        "status": "replied",
        "thread": [
          {
            "who": "Elena Petrova",
            "text": "Yes, it is standard for us. Can you draft the wording?",
            "when": "2026-10-25T09:15:37.710Z"
          },
          {
            "who": "James Whitfield",
            "text": "Drafted. It mirrors the insolvency clause in the Kestrel MSA.",
            "when": "2026-10-25T18:51:37.710Z"
          },
          {
            "who": "Elena Petrova",
            "text": "Looks right. Send it to Fiona with the next turn.",
            "when": "2026-10-25T21:15:37.710Z"
          }
        ],
        "draft": null
      },
      {
        "id": "wc9",
        "doc": "d2",
        "v": 2,
        "clause": "2. Subprocessors",
        "quote": "sixty (60) days’",
        "by": "Aisha Rahman",
        "to": "Roger Bennett",
        "text": "Their 60-day subprocessor notice: we only add one or two a year. I think we can live with it.",
        "when": "2026-10-25T14:03:37.710Z",
        "status": "open",
        "thread": [],
        "draft": null
      },
      {
        "id": "wc10",
        "doc": "d3",
        "v": 1,
        "clause": "1. Subscription",
        "quote": "400 named users",
        "by": "Daniel Okafor",
        "to": "Roger Bennett",
        "text": "Marcus wants the 400 seats split across two divisions. Does the Order Form need to change?",
        "when": "2026-10-22T14:03:37.710Z",
        "status": "closed",
        "thread": [
          {
            "who": "Roger Bennett",
            "text": "No. One Order Form covers both divisions.",
            "when": "2026-10-22T16:27:37.710Z"
          },
          {
            "who": "Daniel Okafor",
            "text": "Great, thanks.",
            "when": "2026-10-22T18:51:37.710Z"
          }
        ],
        "draft": null
      }
    ]
  },
  {
    "id": "RQ-1048",
    "title": "NDA for partnership talks",
    "deal": "Northwind — partnership",
    "counterparty": "Northwind Ltd",
    "type": "NDA",
    "team": "Partnerships",
    "attorney": "Grace Coleman",
    "status": "progress",
    "due": "2026-10-29T13:00:00.000Z",
    "urgent": false,
    "updated": "2026-10-27T05:12:00.000Z",
    "documents": [
      {
        "id": "d1",
        "title": "Northwind Ltd — Mutual NDA.docx",
        "source": "mutual-nda",
        "versions": [
          {
            "name": "First draft",
            "by": "Clavia",
            "when": "2026-10-21T06:24:00.000Z",
            "file": "Northwind Ltd — Mutual NDA.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Mutual Non-Disclosure Agreement"
              },
              {
                "t": "meta",
                "v": "BETWEEN LUMEN ANALYTICS LTD AND NORTHWIND LTD"
              },
              {
                "t": "p",
                "v": "This Agreement is made on <mark>[Effective date]</mark> between Lumen Analytics Ltd, a company registered in England and Wales under number 09876543 whose registered office is at 1 Finsbury Avenue, London EC2M 2PF (\"Lumen\"), and Northwind Ltd, a company registered in England and Wales under number 08812345 whose registered office is at <mark>[Counterparty address]</mark> (\"Northwind\"). Each is a \"party\"."
              },
              {
                "t": "h2",
                "v": "1. Purpose"
              },
              {
                "t": "p",
                "v": "The parties wish to share confidential information with each other for the purpose of <mark>[Purpose]</mark> (the \"Purpose\")."
              },
              {
                "t": "h2",
                "v": "2. Confidential Information"
              },
              {
                "t": "p",
                "v": "\"Confidential Information\" means any information disclosed by one party to the other, in any form, that is marked confidential or that a reasonable person would understand to be confidential. It includes product roadmaps, pricing, customer and charging-network data, and the terms of this Agreement."
              },
              {
                "t": "p",
                "v": "It does not include information that is or becomes public through no fault of the recipient, was already known to the recipient, is independently developed, or is lawfully received from a third party without restriction."
              },
              {
                "t": "h2",
                "v": "3. Obligations"
              },
              {
                "t": "p",
                "v": "Each party will use the other’s Confidential Information only for the Purpose, will keep it secure using at least the care it uses for its own confidential information, and will disclose it only to its employees, officers and professional advisers who need to know it and are bound by obligations at least as protective as these."
              },
              {
                "t": "h2",
                "v": "4. Compelled Disclosure"
              },
              {
                "t": "p",
                "v": "A party may disclose Confidential Information where required by law or a regulator, provided it gives the other party prompt notice, where lawful, and discloses only what is required."
              },
              {
                "t": "h2",
                "v": "5. Term"
              },
              {
                "t": "p",
                "v": "This Agreement applies to information disclosed during the twelve (12) months after the date above. The obligations of confidentiality continue for <mark>[Confidentiality period]</mark> from each disclosure."
              },
              {
                "t": "h2",
                "v": "6. Return of Information"
              },
              {
                "t": "p",
                "v": "On written request, each party will promptly return or destroy the other’s Confidential Information, and may keep one archival copy where the law requires it, which remains subject to this Agreement."
              },
              {
                "t": "h2",
                "v": "7. No Licence"
              },
              {
                "t": "p",
                "v": "No licence or other right is granted under this Agreement, and all Confidential Information remains the property of the party that disclosed it. Nothing obliges either party to enter into any further agreement."
              },
              {
                "t": "h2",
                "v": "8. Remedies"
              },
              {
                "t": "p",
                "v": "Each party acknowledges that damages may not be an adequate remedy for a breach of this Agreement, and that the other party may seek an injunction or other equitable relief."
              },
              {
                "t": "h2",
                "v": "9. Notices"
              },
              {
                "t": "p",
                "v": "Notices under this Agreement must be in writing and delivered to the addresses above."
              },
              {
                "t": "h2",
                "v": "10. Governing Law"
              },
              {
                "t": "p",
                "v": "This Agreement is governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction over any dispute arising from it."
              },
              {
                "t": "p",
                "v": "Signed for Lumen Analytics Ltd by <mark>[Our signatory]</mark>, and for Northwind Ltd by its authorised signatory."
              }
            ],
            "note": "Drafted from the Mutual NDA template; four blanks left for legal"
          },
          {
            "name": "Sent to Northwind",
            "by": "Grace Coleman",
            "when": "2026-10-22T05:30:00.000Z",
            "file": "Northwind Ltd — Mutual NDA v2.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Mutual Non-Disclosure Agreement"
              },
              {
                "t": "meta",
                "v": "BETWEEN LUMEN ANALYTICS LTD AND NORTHWIND LTD"
              },
              {
                "t": "p",
                "v": "This Agreement is made on 9 October 2026 between Lumen Analytics Ltd, a company registered in England and Wales under number 09876543 whose registered office is at 1 Finsbury Avenue, London EC2M 2PF (\"Lumen\"), and Northwind Ltd, a company registered in England and Wales under number 08812345 whose registered office is at 14 Calder Street, Leeds LS1 4AB (\"Northwind\"). Each is a \"party\"."
              },
              {
                "t": "h2",
                "v": "1. Purpose"
              },
              {
                "t": "p",
                "v": "The parties wish to share confidential information with each other for the purpose of evaluating a partnership on EV charging analytics, including the sharing of product roadmaps and pricing (the \"Purpose\")."
              },
              {
                "t": "h2",
                "v": "2. Confidential Information"
              },
              {
                "t": "p",
                "v": "\"Confidential Information\" means any information disclosed by one party to the other, in any form, that is marked confidential or that a reasonable person would understand to be confidential. It includes product roadmaps, pricing, customer and charging-network data, and the terms of this Agreement."
              },
              {
                "t": "p",
                "v": "It does not include information that is or becomes public through no fault of the recipient, was already known to the recipient, is independently developed, or is lawfully received from a third party without restriction."
              },
              {
                "t": "h2",
                "v": "3. Obligations"
              },
              {
                "t": "p",
                "v": "Each party will use the other’s Confidential Information only for the Purpose, will keep it secure using at least the care it uses for its own confidential information, and will disclose it only to its employees, officers and professional advisers who need to know it and are bound by obligations at least as protective as these."
              },
              {
                "t": "h2",
                "v": "4. Compelled Disclosure"
              },
              {
                "t": "p",
                "v": "A party may disclose Confidential Information where required by law or a regulator, provided it gives the other party prompt notice, where lawful, and discloses only what is required."
              },
              {
                "t": "h2",
                "v": "5. Term"
              },
              {
                "t": "p",
                "v": "This Agreement applies to information disclosed during the twelve (12) months after the date above. The obligations of confidentiality continue for three (3) years from each disclosure."
              },
              {
                "t": "h2",
                "v": "6. Return of Information"
              },
              {
                "t": "p",
                "v": "On written request, each party will promptly return or destroy the other’s Confidential Information, and may keep one archival copy where the law requires it, which remains subject to this Agreement."
              },
              {
                "t": "h2",
                "v": "7. No Licence"
              },
              {
                "t": "p",
                "v": "No licence or other right is granted under this Agreement, and all Confidential Information remains the property of the party that disclosed it. Nothing obliges either party to enter into any further agreement."
              },
              {
                "t": "h2",
                "v": "8. Remedies"
              },
              {
                "t": "p",
                "v": "Each party acknowledges that damages may not be an adequate remedy for a breach of this Agreement, and that the other party may seek an injunction or other equitable relief."
              },
              {
                "t": "h2",
                "v": "9. Notices"
              },
              {
                "t": "p",
                "v": "Notices under this Agreement must be in writing and delivered to the addresses above."
              },
              {
                "t": "h2",
                "v": "10. Governing Law"
              },
              {
                "t": "p",
                "v": "This Agreement is governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction over any dispute arising from it."
              },
              {
                "t": "p",
                "v": "Signed for Lumen Analytics Ltd by Roger Bennett, General Counsel, and for Northwind Ltd by Helen Ward, General Counsel."
              }
            ],
            "note": "Purpose, address and a three-year term filled in"
          },
          {
            "name": "Northwind’s redline",
            "by": "Northwind Ltd",
            "when": "2026-10-24T08:10:00.000Z",
            "file": "Northwind Mutual NDA - NW comments.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Mutual Non-Disclosure Agreement"
              },
              {
                "t": "meta",
                "v": "BETWEEN LUMEN ANALYTICS LTD AND NORTHWIND LTD"
              },
              {
                "t": "p",
                "v": "This Agreement is made on 9 October 2026 between Lumen Analytics Ltd, a company registered in England and Wales under number 09876543 whose registered office is at 1 Finsbury Avenue, London EC2M 2PF (\"Lumen\"), and Northwind Ltd, a company registered in England and Wales under number 08812345 whose registered office is at 14 Calder Street, Leeds LS1 4AB (\"Northwind\"). Each is a \"party\"."
              },
              {
                "t": "h2",
                "v": "1. Purpose"
              },
              {
                "t": "p",
                "v": "The parties wish to share confidential information with each other for the purpose of evaluating a partnership on EV charging analytics, including the sharing of product roadmaps and pricing (the \"Purpose\")."
              },
              {
                "t": "h2",
                "v": "2. Confidential Information"
              },
              {
                "t": "p",
                "v": "\"Confidential Information\" means any information disclosed by one party to the other, in any form, that is marked confidential<del> or that a reasonable person would understand to be confidential</del>. It includes product roadmaps, pricing, customer and charging-network data, and the terms of this Agreement."
              },
              {
                "t": "p",
                "v": "It does not include information that is or becomes public through no fault of the recipient, was already known to the recipient, is independently developed, or is lawfully received from a third party without restriction."
              },
              {
                "t": "h2",
                "v": "3. Obligations"
              },
              {
                "t": "p",
                "v": "Each party will use the other’s Confidential Information only for the Purpose, will keep it secure using at least the care it uses for its own confidential information, and will disclose it only to its employees, officers and professional advisers who need to know it and are bound by obligations at least as protective as these."
              },
              {
                "t": "h2",
                "v": "4. Compelled Disclosure"
              },
              {
                "t": "p",
                "v": "A party may disclose Confidential Information where required by law or a regulator, provided it gives the other party prompt notice, where lawful, and discloses only what is required."
              },
              {
                "t": "h2",
                "v": "5. Term"
              },
              {
                "t": "p",
                "v": "This Agreement applies to information disclosed during the twelve (12) months after the date above. The obligations of confidentiality continue for <del>three (3) years</del><ins>one (1) year</ins> from each disclosure."
              },
              {
                "t": "h2",
                "v": "6. Return of Information"
              },
              {
                "t": "p",
                "v": "On written request, each party will promptly return or destroy the other’s Confidential Information, and may keep one archival copy where the law requires it, which remains subject to this Agreement."
              },
              {
                "t": "h2",
                "v": "<ins>7. Non-solicitation</ins>"
              },
              {
                "t": "p",
                "v": "<ins>For twelve (12) months after the date of this Agreement, neither party will solicit or hire any employee of the other party with whom it had contact in connection with the Purpose, without the other party’s prior written consent.</ins>"
              },
              {
                "t": "h2",
                "v": "<del>7</del><ins>8</ins>. No Licence"
              },
              {
                "t": "p",
                "v": "No licence or other right is granted under this Agreement, and all Confidential Information remains the property of the party that disclosed it. Nothing obliges either party to enter into any further agreement."
              },
              {
                "t": "h2",
                "v": "<del>8</del><ins>9</ins>. Remedies"
              },
              {
                "t": "p",
                "v": "Each party acknowledges that damages may not be an adequate remedy for a breach of this Agreement, and that the other party may seek an injunction or other equitable relief."
              },
              {
                "t": "h2",
                "v": "<del>9</del><ins>10</ins>. Notices"
              },
              {
                "t": "p",
                "v": "Notices under this Agreement must be in writing and delivered to the addresses above<ins>, or by email to legal@lumen.io and legal@northwind.co.uk</ins>."
              },
              {
                "t": "h2",
                "v": "<del>10</del><ins>11</ins>. Governing Law"
              },
              {
                "t": "p",
                "v": "This Agreement is governed by the laws of <del>England and Wales</del><ins>Scotland</ins>, and the <del>courts of England and Wales</del><ins>Court of Session in Edinburgh</ins> have exclusive jurisdiction over any dispute arising from it."
              },
              {
                "t": "p",
                "v": "Signed for Lumen Analytics Ltd by Roger Bennett, General Counsel, and for Northwind Ltd by Helen Ward, General Counsel."
              }
            ],
            "note": "Their markup, from Jamie Cole"
          },
          {
            "name": "Our response",
            "by": "Grace Coleman",
            "when": "2026-10-26T13:30:00.000Z",
            "file": "Northwind Ltd — Mutual NDA v4.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Mutual Non-Disclosure Agreement"
              },
              {
                "t": "meta",
                "v": "BETWEEN LUMEN ANALYTICS LTD AND NORTHWIND LTD"
              },
              {
                "t": "p",
                "v": "This Agreement is made on 9 October 2026 between Lumen Analytics Ltd, a company registered in England and Wales under number 09876543 whose registered office is at 1 Finsbury Avenue, London EC2M 2PF (\"Lumen\"), and Northwind Ltd, a company registered in England and Wales under number 08812345 whose registered office is at 14 Calder Street, Leeds LS1 4AB (\"Northwind\"). Each is a \"party\"."
              },
              {
                "t": "h2",
                "v": "1. Purpose"
              },
              {
                "t": "p",
                "v": "The parties wish to share confidential information with each other for the purpose of evaluating a partnership on EV charging analytics, including the sharing of product roadmaps and pricing (the \"Purpose\")."
              },
              {
                "t": "h2",
                "v": "2. Confidential Information"
              },
              {
                "t": "p",
                "v": "\"Confidential Information\" means any information disclosed by one party to the other, in any form, that is marked confidential or that a reasonable person would understand to be confidential. It includes product roadmaps, pricing, customer and charging-network data, and the terms of this Agreement."
              },
              {
                "t": "p",
                "v": "It does not include information that is or becomes public through no fault of the recipient, was already known to the recipient, is independently developed, or is lawfully received from a third party without restriction."
              },
              {
                "t": "h2",
                "v": "3. Obligations"
              },
              {
                "t": "p",
                "v": "Each party will use the other’s Confidential Information only for the Purpose, will keep it secure using at least the care it uses for its own confidential information, and will disclose it only to its employees, officers and professional advisers who need to know it and are bound by obligations at least as protective as these."
              },
              {
                "t": "h2",
                "v": "4. Compelled Disclosure"
              },
              {
                "t": "p",
                "v": "A party may disclose Confidential Information where required by law or a regulator, provided it gives the other party prompt notice, where lawful, and discloses only what is required."
              },
              {
                "t": "h2",
                "v": "5. Term"
              },
              {
                "t": "p",
                "v": "This Agreement applies to information disclosed during the twelve (12) months after the date above. The obligations of confidentiality continue for two (2) years from each disclosure."
              },
              {
                "t": "h2",
                "v": "6. Return of Information"
              },
              {
                "t": "p",
                "v": "On written request, each party will promptly return or destroy the other’s Confidential Information, and may keep one archival copy where the law requires it, which remains subject to this Agreement."
              },
              {
                "t": "h2",
                "v": "7. No Licence"
              },
              {
                "t": "p",
                "v": "No licence or other right is granted under this Agreement, and all Confidential Information remains the property of the party that disclosed it. Nothing obliges either party to enter into any further agreement."
              },
              {
                "t": "h2",
                "v": "8. Remedies"
              },
              {
                "t": "p",
                "v": "Each party acknowledges that damages may not be an adequate remedy for a breach of this Agreement, and that the other party may seek an injunction or other equitable relief."
              },
              {
                "t": "h2",
                "v": "9. Notices"
              },
              {
                "t": "p",
                "v": "Notices under this Agreement must be in writing and delivered to the addresses above, or by email to legal@lumen.io and legal@northwind.co.uk."
              },
              {
                "t": "h2",
                "v": "10. Governing Law"
              },
              {
                "t": "p",
                "v": "This Agreement is governed by the laws of Scotland, and the Court of Session in Edinburgh have exclusive jurisdiction over any dispute arising from it."
              },
              {
                "t": "p",
                "v": "Signed for Lumen Analytics Ltd by Roger Bennett, General Counsel, and for Northwind Ltd by Helen Ward, General Counsel."
              }
            ],
            "note": "Scots law accepted, two-year term, non-solicit struck"
          }
        ]
      },
      {
        "id": "d2",
        "title": "Schedule 1 — Information to be Shared.docx",
        "versions": [
          {
            "name": "From Partnerships",
            "by": "Priya Shah",
            "when": "2026-10-23T12:20:00.000Z",
            "file": "Schedule 1 — Information to be Shared.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Schedule 1 — Information to be Shared"
              },
              {
                "t": "meta",
                "v": "NORTHWIND PARTNERSHIP · PREPARED BY PARTNERSHIPS"
              },
              {
                "t": "p",
                "v": "This schedule lists what each party expects to share under the Mutual NDA. It is a guide for the teams, not a limit on what the NDA covers."
              },
              {
                "t": "h2",
                "v": "Lumen will share"
              },
              {
                "t": "p",
                "v": "Product roadmap for the Analytics Platform, H1 and H2 2027, including the EV charging analytics module."
              },
              {
                "t": "p",
                "v": "Indicative partner pricing and discount tiers for charging-network operators."
              },
              {
                "t": "p",
                "v": "Architecture overview of the data connectors and the hosting regions available."
              },
              {
                "t": "h2",
                "v": "Northwind will share"
              },
              {
                "t": "p",
                "v": "Anonymised session data from a sample of 40 charging sites in the North of England, covering six months."
              },
              {
                "t": "p",
                "v": "Their network expansion plan for 2027 and the operator partners involved."
              },
              {
                "t": "p",
                "v": "Commercial terms they currently pay for analytics, for comparison only."
              },
              {
                "t": "h2",
                "v": "Who sees it"
              },
              {
                "t": "p",
                "v": "Lumen: Priya Shah (Partnerships), Daniel Okafor (Sales), Leo Park (Product) and Legal. Northwind: Jamie Cole (Business Development), their data team and Legal."
              }
            ]
          }
        ]
      },
      {
        "id": "d3",
        "title": "Northwind Ltd — Mutual NDA — v2 vs v3.docx",
        "versions": [
          {
            "name": "Comparison",
            "by": "Clavia",
            "when": "2026-10-24T08:15:00.000Z",
            "file": "Northwind Ltd — Mutual NDA — v2 vs v3.docx",
            "note": "What changed from v2 (Sent to Northwind) to v3 (Northwind’s redline)",
            "blocks": [
              {
                "t": "h1",
                "v": "Mutual Non-Disclosure Agreement"
              },
              {
                "t": "p",
                "v": "BETWEEN LUMEN ANALYTICS LTD AND NORTHWIND LTD"
              },
              {
                "t": "p",
                "v": "This Agreement is made on 9 October 2026 between Lumen Analytics Ltd, a company registered in England and Wales under number 09876543 whose registered office is at 1 Finsbury Avenue, London EC2M 2PF (\"Lumen\"), and Northwind Ltd, a company registered in England and Wales under number 08812345 whose registered office is at 14 Calder Street, Leeds LS1 4AB (\"Northwind\"). Each is a \"party\"."
              },
              {
                "t": "h2",
                "v": "1. Purpose"
              },
              {
                "t": "p",
                "v": "The parties wish to share confidential information with each other for the purpose of evaluating a partnership on EV charging analytics, including the sharing of product roadmaps and pricing (the \"Purpose\")."
              },
              {
                "t": "h2",
                "v": "2. Confidential Information"
              },
              {
                "t": "p",
                "v": "\"Confidential Information\" means any information disclosed by one party to the other, in any form, that is marked <del data-c=\"1\">confidential or that a reasonable person would understand to be</del> confidential. It includes product roadmaps, pricing, customer and charging-network data, and the terms of this Agreement."
              },
              {
                "t": "p",
                "v": "It does not include information that is or becomes public through no fault of the recipient, was already known to the recipient, is independently developed, or is lawfully received from a third party without restriction."
              },
              {
                "t": "h2",
                "v": "3. Obligations"
              },
              {
                "t": "p",
                "v": "Each party will use the other’s Confidential Information only for the Purpose, will keep it secure using at least the care it uses for its own confidential information, and will disclose it only to its employees, officers and professional advisers who need to know it and are bound by obligations at least as protective as these."
              },
              {
                "t": "h2",
                "v": "4. Compelled Disclosure"
              },
              {
                "t": "p",
                "v": "A party may disclose Confidential Information where required by law or a regulator, provided it gives the other party prompt notice, where lawful, and discloses only what is required."
              },
              {
                "t": "h2",
                "v": "5. Term"
              },
              {
                "t": "p",
                "v": "This Agreement applies to information disclosed during the twelve (12) months after the date above. The obligations of confidentiality continue for <del data-c=\"2\">three (3) years from each disclosure.</del> <ins data-c=\"2\">one (1) year from each disclosure.</ins>"
              },
              {
                "t": "h2",
                "v": "6. Return of Information"
              },
              {
                "t": "p",
                "v": "On written request, each party will promptly return or destroy the other’s Confidential Information, and may keep one archival copy where the law requires it, which remains subject to this Agreement."
              },
              {
                "t": "h2",
                "v": "7. <del data-c=\"3\">No Licence</del> <ins data-c=\"3\">Non-solicitation</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"4\">No licence or other right is granted under this Agreement, and all Confidential Information remains the property of the party that disclosed it. Nothing obliges either party to enter into any further agreement.</del> <ins data-c=\"4\">For twelve (12) months after the date of this Agreement, neither party will solicit or hire any employee of the other party with whom it had contact in connection with the Purpose, without the other party’s prior written consent.</ins>"
              },
              {
                "t": "h2",
                "v": "8. <del data-c=\"5\">Remedies</del> <ins data-c=\"5\">No Licence</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"6\">Each party acknowledges that damages may not be an adequate remedy for a breach of this Agreement, and that the other party may seek an injunction or other equitable relief.</del> <ins data-c=\"6\">No licence or other right is granted under this Agreement, and all Confidential Information remains the property of the party that disclosed it. Nothing obliges either party to enter into any further agreement.</ins>"
              },
              {
                "t": "h2",
                "v": "9. <del data-c=\"7\">Notices</del> <ins data-c=\"7\">Remedies</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"8\">Notices under this Agreement must be in writing and delivered to the addresses above.</del> <ins data-c=\"8\">Each party acknowledges that damages may not be an adequate remedy for a breach of this Agreement, and that the other party may seek an injunction or other equitable relief.</ins>"
              },
              {
                "t": "h2",
                "v": "10. <del data-c=\"9\">Governing Law</del> <ins data-c=\"9\">Notices</ins>"
              },
              {
                "t": "p",
                "v": "<del data-c=\"10\">This Agreement is governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction over any dispute arising from it.</del> <ins data-c=\"10\">Notices under this Agreement must be in writing and delivered to the addresses above, or by email to legal@lumen.io and legal@northwind.co.uk.</ins>"
              },
              {
                "t": "h2",
                "v": "<del data-c=\"11\">Signed for Lumen Analytics Ltd by Roger Bennett, General Counsel, and for Northwind Ltd by Helen Ward, General Counsel.</del> <ins data-c=\"11\">11. Governing Law</ins>"
              },
              {
                "t": "p",
                "v": "<ins data-c=\"12\">This Agreement is governed by the laws of Scotland, and the Court of Session in Edinburgh have exclusive jurisdiction over any dispute arising from it.</ins>"
              },
              {
                "t": "p",
                "v": "<ins data-c=\"13\">Signed for Lumen Analytics Ltd by Roger Bennett, General Counsel, and for Northwind Ltd by Helen Ward, General Counsel.</ins>"
              }
            ],
            "cmp": {
              "from": {
                "v": 2,
                "name": "Sent to Northwind"
              },
              "to": {
                "v": 3,
                "name": "Northwind’s redline"
              },
              "changes": 13,
              "ins": 12,
              "del": 11,
              "summary": [
                {
                  "head": "2. Confidential Information",
                  "c": 1,
                  "n": 1,
                  "del": "confidential or that a reasonable person would understand to be",
                  "ins": ""
                },
                {
                  "head": "5. Term",
                  "c": 2,
                  "n": 1,
                  "del": "three (3) years from each disclosure.",
                  "ins": "one (1) year from each disclosure."
                },
                {
                  "head": "7.  Non-solicitation",
                  "c": 3,
                  "n": 2,
                  "del": "No Licence",
                  "ins": "Non-solicitation"
                },
                {
                  "head": "8.  No Licence",
                  "c": 5,
                  "n": 2,
                  "del": "Remedies",
                  "ins": "No Licence"
                },
                {
                  "head": "9.  Remedies",
                  "c": 7,
                  "n": 2,
                  "del": "Notices",
                  "ins": "Remedies"
                },
                {
                  "head": "10.  Notices",
                  "c": 9,
                  "n": 2,
                  "del": "Governing Law",
                  "ins": "Notices"
                },
                {
                  "head": "11. Governing Law",
                  "c": 11,
                  "n": 3,
                  "del": "Signed for Lumen Analytics Ltd by Roger Bennett, General Counsel,…",
                  "ins": "11. Governing Law"
                }
              ]
            }
          }
        ]
      }
    ],
    "activity": [
      {
        "who": "Priya Shah",
        "ev": "submit",
        "what": "submitted the request",
        "when": "2026-10-21T06:20:00.000Z"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "matched this to the Mutual NDA template",
        "when": "2026-10-21T06:23:00.000Z"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "drafted v1 from the Mutual NDA template",
        "when": "2026-10-21T06:24:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 1
        }
      },
      {
        "who": "Roger Bennett",
        "ev": "assign",
        "what": "assigned this to Grace Coleman",
        "when": "2026-10-21T07:05:00.000Z"
      },
      {
        "who": "Grace Coleman",
        "ev": "status",
        "what": "moved this to Drafting",
        "when": "2026-10-21T07:40:00.000Z"
      },
      {
        "who": "Grace Coleman",
        "kind": "reply",
        "to": "Priya",
        "what": "Picking this up. What exactly are we sharing — just the roadmap, or pricing too? And does a three-year confidentiality period work for Northwind?",
        "when": "2026-10-21T10:10:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 1
        }
      },
      {
        "who": "Priya Shah",
        "kind": "reply",
        "what": "Roadmap and partner pricing from us. They will share charging-site data, so it has to be mutual. Three years is fine — Jamie Cole is our contact.",
        "when": "2026-10-21T11:02:00.000Z"
      },
      {
        "who": "Grace Coleman",
        "ev": "version",
        "what": "uploaded v2 of Northwind Ltd — Mutual NDA",
        "when": "2026-10-22T05:30:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        }
      },
      {
        "who": "Grace Coleman",
        "kind": "note",
        "what": "Purpose, address and a three-year term filled in. Signatory is Roger.",
        "when": "2026-10-22T05:31:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        }
      },
      {
        "who": "Grace Coleman",
        "ev": "email",
        "what": "emailed v2 to Jamie Cole",
        "when": "2026-10-22T05:45:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        }
      },
      {
        "who": "Grace Coleman",
        "ev": "status",
        "what": "moved this to Negotiation",
        "when": "2026-10-22T05:46:00.000Z"
      },
      {
        "who": "Priya Shah",
        "ev": "version",
        "what": "uploaded Schedule 1 — Information to be Shared.docx",
        "when": "2026-10-23T12:20:00.000Z",
        "ref": {
          "doc": "d2",
          "v": 1
        }
      },
      {
        "who": "Grace Coleman",
        "ev": "version",
        "what": "uploaded v3 of Northwind Ltd — Mutual NDA",
        "when": "2026-10-24T08:10:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 3
        }
      },
      {
        "who": "Grace Coleman",
        "kind": "note",
        "what": "Northwind’s markup, from Jamie Cole.",
        "when": "2026-10-24T08:11:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 3
        }
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "read Northwind’s redline against the NDA playbook: 3 changes are outside it",
        "when": "2026-10-24T08:13:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 3
        }
      },
      {
        "who": "Grace Coleman",
        "ev": "version",
        "what": "compared v2 and v3 of Northwind Ltd — Mutual NDA",
        "when": "2026-10-24T08:15:00.000Z",
        "ref": {
          "doc": "d3",
          "v": 1
        }
      },
      {
        "who": "Grace Coleman",
        "kind": "note",
        "what": "Three things: confidentiality cut to one year, governing law moved to Scotland, and a new non-solicit. I would hold two years, accept Scots law and strike the non-solicit.",
        "when": "2026-10-24T11:40:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 3
        }
      },
      {
        "who": "Roger Bennett",
        "kind": "note",
        "what": "Agree on all three. The non-solicit is a no — it needs HR sign-off we do not have time for.",
        "when": "2026-10-25T06:05:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 3
        }
      },
      {
        "who": "Grace Coleman",
        "ev": "version",
        "what": "uploaded v4 of Northwind Ltd — Mutual NDA",
        "when": "2026-10-26T13:30:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 4
        }
      },
      {
        "who": "Grace Coleman",
        "kind": "note",
        "what": "Scots law accepted, two-year term, non-solicit struck, “reasonable person” wording put back.",
        "when": "2026-10-26T13:31:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 4
        }
      },
      {
        "who": "Grace Coleman",
        "ev": "email",
        "what": "emailed v4 to Jamie Cole and Helen Ward",
        "when": "2026-10-26T13:35:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 4
        }
      },
      {
        "who": "Priya Shah",
        "kind": "reply",
        "what": "Jamie says they can live with two years. Helen Ward signs for them on Friday.",
        "when": "2026-10-27T05:12:00.000Z"
      }
    ],
    "people": [
      {
        "name": "Priya Shah",
        "role": "Submitter · Partnerships",
        "side": "business",
        "email": "priya.shah@clavia.app"
      },
      {
        "name": "Roger Bennett",
        "role": "General Counsel",
        "side": "legal",
        "email": "roger.bennett@clavia.app"
      },
      {
        "name": "Daniel Okafor",
        "role": "Account Executive",
        "side": "business",
        "email": "daniel.okafor@clavia.app"
      },
      {
        "name": "Jamie Cole",
        "role": "Head of Business Development",
        "side": "counterparty",
        "email": "jamie.cole@northwind.co.uk"
      },
      {
        "name": "Helen Ward",
        "role": "General Counsel",
        "side": "counterparty",
        "email": "helen.ward@northwind.co.uk"
      }
    ],
    "stage": 2,
    "address": "14 Calder Street, Leeds LS1 4AB, United Kingdom",
    "created": "2026-10-21T06:20:00.000Z",
    "submitter": "Priya Shah",
    "detail": "We are starting partnership talks with Northwind next week and need a mutual NDA in place before we share the roadmap and pricing. Their contact is Jamie Cole in business development.",
    "law": "Scotland",
    "purpose": "Evaluating a partnership on EV charging analytics",
    "stages": [
      "Intake",
      "Drafting",
      "Negotiation",
      "Signing",
      "Signed"
    ],
    "negotiation": "NDA with Northwind.",
    "comments": [
      {
        "id": "wc1",
        "doc": "d1",
        "v": 4,
        "clause": "5. Term",
        "quote": "two (2) years",
        "by": "Jamie Cole",
        "to": "Grace Coleman",
        "text": "Two years works for us. Can notices go to legal@northwind.co.uk only?",
        "when": "2026-10-27T06:51:37.711Z",
        "status": "open",
        "thread": [],
        "draft": null
      },
      {
        "id": "wc2",
        "doc": "d1",
        "v": 4,
        "clause": "Governing Law",
        "quote": "Scotland",
        "by": "Grace Coleman",
        "to": "Roger Bennett",
        "text": "OK to accept Scots law? Their GC insists on it.",
        "when": "2026-10-25T09:15:37.711Z",
        "status": "replied",
        "thread": [
          {
            "who": "Roger Bennett",
            "text": "Yes, any UK law is fine.",
            "when": "2026-10-25T11:39:37.711Z"
          }
        ],
        "draft": null
      }
    ]
  },
  {
    "id": "RQ-1047",
    "title": "Review Acme’s redline of our MSA",
    "deal": "Acme Corp — platform expansion",
    "counterparty": "Acme Corp",
    "type": "Contract review",
    "team": "Sales",
    "attorney": "Grace Coleman",
    "status": "progress",
    "due": "2026-10-28T13:00:00.000Z",
    "urgent": true,
    "updated": "2026-10-27T16:27:37.392Z",
    "followed": true,
    "submitter": "Daniel Okafor",
    "detail": "Acme sent back their redline of our MSA (v3). They have pushed on liability and IP. Sales would like to sign by the end of the month.",
    "created": "2026-10-23T06:20:00.000Z",
    "documents": [
      {
        "id": "d1",
        "title": "Acme redline – MSA v3.docx",
        "versions": [
          {
            "name": "Our draft",
            "by": "Grace Coleman",
            "when": "2026-10-14T06:20:00.000Z",
            "file": "Acme – MSA v3 — our draft.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Acme – MSA v3"
              },
              {
                "t": "h2",
                "v": "1. Definitions"
              },
              {
                "t": "p",
                "v": "“Services” means Provider’s hosted analytics platform described in the Order Form. “Documentation” means Provider’s then-current user guides. “Customer Data” means data Customer submits to the Services. “Affiliate” means an entity that controls, is controlled by, or is under common control with a party."
              },
              {
                "t": "h2",
                "v": "2. Subscription and Access"
              },
              {
                "t": "p",
                "v": "Provider grants Customer a non-exclusive, non-transferable right to access and use the Services during the Subscription Term for Customer’s internal business purposes, subject to the user limits in the Order Form."
              },
              {
                "t": "h2",
                "v": "3. Fees and Payment"
              },
              {
                "t": "p",
                "v": "Fees are invoiced annually in advance and are payable within thirty (30) days of the invoice date. Late amounts accrue interest at one percent (1%) per month."
              },
              {
                "t": "h2",
                "v": "4. Term and Renewal"
              },
              {
                "t": "p",
                "v": "The initial Subscription Term is twelve (12) months. This Agreement renews automatically for successive twelve (12) month terms unless either party gives notice of non-renewal at least thirty (30) days before the end of the then-current term."
              },
              {
                "t": "h2",
                "v": "5. Termination"
              },
              {
                "t": "p",
                "v": "Either party may terminate this Agreement if the other party materially breaches it and fails to cure the breach within thirty (30) days of written notice."
              },
              {
                "t": "h2",
                "v": "6. Warranties"
              },
              {
                "t": "p",
                "v": "Provider warrants that the Services will perform materially in accordance with the Documentation. EXCEPT AS EXPRESSLY STATED IN THIS SECTION, PROVIDER DISCLAIMS ALL IMPLIED WARRANTIES, INCLUDING MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE."
              },
              {
                "t": "h2",
                "v": "7. Data Protection"
              },
              {
                "t": "p",
                "v": "Provider will process Customer personal data in accordance with the Data Processing Addendum. Provider will notify Customer of a Security Breach without undue delay. Provider’s audit obligations are satisfied by providing its most recent SOC 2 Type II report on request."
              },
              {
                "t": "h2",
                "v": "8. Service Levels"
              },
              {
                "t": "p",
                "v": "Provider will make the Services available 99.5% of the time each month. If Provider misses this commitment, Customer will receive service credits of up to ten percent (10%) of the monthly fees, which are Customer’s sole and exclusive remedy for the failure."
              },
              {
                "t": "h2",
                "v": "9. Limitation of Liability"
              },
              {
                "t": "p",
                "v": "EXCEPT FOR FRAUD OR WILFUL MISCONDUCT, EACH PARTY’S TOTAL LIABILITY WILL NOT EXCEED THE FEES PAID OR PAYABLE IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM. NEITHER PARTY IS LIABLE FOR INDIRECT, CONSEQUENTIAL OR LOST-PROFIT DAMAGES."
              },
              {
                "t": "h2",
                "v": "10. Indemnification"
              },
              {
                "t": "p",
                "v": "Provider will defend Customer against third-party claims alleging that the Services infringe a third party’s intellectual property rights. Customer will defend Provider against third-party claims arising from Customer Data."
              },
              {
                "t": "h2",
                "v": "11. Governing Law"
              },
              {
                "t": "p",
                "v": "This Agreement is governed by the laws of the State of Delaware, and the parties submit to the exclusive jurisdiction of the courts located in Wilmington, Delaware."
              },
              {
                "t": "h2",
                "v": "12. Assignment"
              },
              {
                "t": "p",
                "v": "Neither party may assign this Agreement without the other party’s prior written consent, except that either party may assign it to a successor in a merger or acquisition."
              },
              {
                "t": "h2",
                "v": "13. Most Favored Customer"
              },
              {
                "t": "p",
                "v": "Provider represents that the fees charged to Customer are no higher than the fees charged to any other customer for comparable Services. If Provider offers lower fees to another customer, Provider will extend those fees to Customer from the same date."
              },
              {
                "t": "h2",
                "v": "14. General"
              },
              {
                "t": "p",
                "v": "This Agreement, including the Order Form and the Data Processing Addendum, is the entire agreement between the parties. Notices must be in writing and sent to the addresses in the Order Form. If any provision is unenforceable, the rest of this Agreement remains in effect."
              }
            ]
          },
          {
            "name": "Acme Corp’s redline",
            "by": "Acme Corp",
            "when": "2026-10-23T06:20:00.000Z",
            "file": "Acme redline – MSA v3.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Acme redline – MSA v3"
              },
              {
                "t": "h2",
                "v": "1. Definitions"
              },
              {
                "t": "p",
                "v": "“Services” means Provider’s hosted analytics platform described in the Order Form. “Documentation” means Provider’s then-current user guides. “Customer Data” means data Customer submits to the Services. “Affiliate” means an entity that controls, is controlled by, or is under common control with a party."
              },
              {
                "t": "h2",
                "v": "2. Subscription and Access"
              },
              {
                "t": "p",
                "v": "Provider grants Customer a non-exclusive, non-transferable right to access and use the Services during the Subscription Term for Customer’s internal business purposes, subject to the user limits in the Order Form."
              },
              {
                "t": "h2",
                "v": "3. Fees and Payment"
              },
              {
                "t": "p",
                "v": "Fees are invoiced annually in advance and are payable within <del>thirty (30)</del><ins>forty-five (45)</ins> days of the invoice date. Late amounts accrue interest at one percent (1%) per month."
              },
              {
                "t": "h2",
                "v": "4. Term and Renewal"
              },
              {
                "t": "p",
                "v": "The initial Subscription Term is twelve (12) months. This Agreement renews automatically for successive twelve (12) month terms unless either party gives notice of non-renewal at least <del>thirty (30)</del><ins>sixty (60)</ins> days before the end of the then-current term."
              },
              {
                "t": "h2",
                "v": "5. Termination"
              },
              {
                "t": "p",
                "v": "Either party may terminate this Agreement if the other party materially breaches it and fails to cure the breach within thirty (30) days of written notice.<ins> Customer may also terminate this Agreement for convenience at any time on thirty (30) days’ written notice, and Provider will refund any prepaid fees for the remainder of the Subscription Term.</ins>"
              },
              {
                "t": "h2",
                "v": "6. Warranties"
              },
              {
                "t": "p",
                "v": "Provider warrants that the Services will perform materially in accordance with the Documentation.<ins> Provider further warrants that the Services will be error-free and uninterrupted.</ins><del> EXCEPT AS EXPRESSLY STATED IN THIS SECTION, PROVIDER DISCLAIMS ALL IMPLIED WARRANTIES, INCLUDING MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE.</del>"
              },
              {
                "t": "h2",
                "v": "7. Data Protection"
              },
              {
                "t": "p",
                "v": "Provider will process Customer personal data in accordance with the Data Processing Addendum. Provider will notify Customer of a Security Breach <del>without undue delay</del><ins>within twenty-four (24) hours</ins>. Provider’s audit obligations are satisfied by providing its most recent SOC 2 Type II report on request."
              },
              {
                "t": "h2",
                "v": "8. Service Levels"
              },
              {
                "t": "p",
                "v": "Provider will make the Services available 99.5% of the time each month. If Provider misses this commitment, Customer will receive service credits of up to ten percent (10%) of the monthly fees, which are Customer’s sole and exclusive remedy for the failure."
              },
              {
                "t": "h2",
                "v": "9. Limitation of Liability"
              },
              {
                "t": "p",
                "v": "EXCEPT FOR FRAUD OR WILFUL MISCONDUCT, EACH PARTY’S TOTAL LIABILITY WILL NOT EXCEED THE FEES PAID OR PAYABLE IN THE <del>TWELVE (12)</del><ins>TWENTY-FOUR (24)</ins> MONTHS PRECEDING THE CLAIM<ins>, EXCEPT THAT PROVIDER’S LIABILITY FOR BREACHES OF SECTION 7 (DATA PROTECTION) WILL BE UNLIMITED</ins>. NEITHER PARTY IS LIABLE FOR INDIRECT, CONSEQUENTIAL OR LOST-PROFIT DAMAGES."
              },
              {
                "t": "h2",
                "v": "10. Indemnification"
              },
              {
                "t": "p",
                "v": "Provider will defend Customer against third-party claims alleging that the Services infringe a third party’s intellectual property rights<ins>, and against third-party claims arising from a Security Breach caused by Provider’s failure to comply with Section 7, subject to Section 9</ins>. Customer will defend Provider against third-party claims arising from Customer Data."
              },
              {
                "t": "h2",
                "v": "11. Governing Law"
              },
              {
                "t": "p",
                "v": "This Agreement is governed by the laws of the State of <del>Delaware</del><ins>California</ins>, and the parties submit to the exclusive jurisdiction of the courts located in <del>Wilmington, Delaware</del><ins>San Francisco County, California</ins>."
              },
              {
                "t": "h2",
                "v": "12. Assignment"
              },
              {
                "t": "p",
                "v": "Neither party may assign this Agreement without the other party’s prior written consent, except that either party may assign it to a successor in a merger or acquisition<ins> or to an Affiliate, on written notice</ins>."
              },
              {
                "t": "h2",
                "v": "13. Most Favored Customer"
              },
              {
                "t": "p",
                "v": "<ins>Provider represents that the fees charged to Customer are no higher than the fees charged to any other customer for comparable Services. If Provider offers lower fees to another customer, Provider will extend those fees to Customer from the same date.</ins>"
              },
              {
                "t": "h2",
                "v": "14. General"
              },
              {
                "t": "p",
                "v": "This Agreement, including the Order Form and the Data Processing Addendum, is the entire agreement between the parties. Notices must be in writing and sent to the addresses in the Order Form. If any provision is unenforceable, the rest of this Agreement remains in effect."
              }
            ]
          }
        ]
      }
    ],
    "stage": 2,
    "activity": [
      {
        "who": "Daniel Okafor",
        "ev": "submit",
        "what": "asked for legal review on the Acme Corp opportunity in Salesforce",
        "when": "2026-10-23T06:20:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        },
        "via": "salesforce"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "assigned this to Grace Coleman using the “Large deals” rule",
        "rule": "Type is Contract review or Privacy and the deal is over £250,000 → Grace Coleman has it · Clavia does the first pass, then a lawyer reviews · due in 3 working days",
        "when": "2026-10-23T06:22:24.000Z"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "read Acme Corp’s redline against the playbook",
        "when": "2026-10-23T06:23:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        }
      },
      {
        "who": "Grace Coleman",
        "ev": "status",
        "what": "moved this to Review",
        "when": "2026-10-23T11:20:00.000Z"
      },
      {
        "who": "Grace Coleman",
        "ev": "status",
        "what": "moved this to Negotiation",
        "when": "2026-10-24T18:20:00.000Z"
      },
      {
        "who": "Grace Coleman",
        "kind": "note",
        "what": "Liability cap at 24 months of fees is a non-starter. We can offer 12 months, with a super-cap for data breaches.",
        "when": "2026-10-25T03:20:00.000Z",
        "to": "Daniel",
        "ref": {
          "doc": "d1",
          "v": 2
        }
      },
      {
        "who": "Grace Coleman",
        "kind": "reply",
        "what": "I will have our mark-up back to Acme by Thursday. Can you check whether Laura will take a call on the IP clause?",
        "when": "2026-10-25T06:20:00.000Z",
        "to": "Daniel",
        "ref": null
      },
      {
        "who": "Daniel Okafor",
        "kind": "reply",
        "what": "Yes, Laura can do Wednesday at 3pm. I have sent the invite.",
        "when": "2026-10-25T09:20:00.000Z",
        "to": "Grace"
      },
      {
        "who": "Grace Coleman",
        "ev": "email",
        "what": "emailed v2 to Laura Chen",
        "when": "2026-10-25T18:20:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        }
      }
    ],
    "source": "salesforce",
    "where": "Acme Corp — platform expansion",
    "stages": [
      "Intake",
      "Review",
      "Negotiation",
      "Signing",
      "Signed"
    ],
    "comments": []
  },
  {
    "id": "RQ-1046",
    "title": "Can we use customer logos on the new website?",
    "deal": null,
    "counterparty": null,
    "type": "Advice",
    "team": "Marketing",
    "attorney": "Matt Rivera",
    "status": "waiting",
    "due": "2026-10-31T13:00:00.000Z",
    "urgent": false,
    "updated": "2026-10-27T16:27:37.392Z",
    "submitter": "Hannah Lee",
    "detail": "Marketing wants to show customer logos on the new website. Do we need each customer’s written permission, and does our standard MSA already cover it?",
    "created": "2026-10-24T06:20:00.000Z",
    "documents": [],
    "stage": 1,
    "activity": [
      {
        "who": "Hannah Lee",
        "ev": "submit",
        "what": "asked in #ask-legal",
        "when": "2026-10-24T06:20:00.000Z",
        "ref": null,
        "via": "slack",
        "msg": {
          "body": "Marketing wants to show customer logos on the new website. Do we need each customer’s written permission, and does our standard MSA already cover it?"
        }
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "assigned this to Matt Rivera using the “Marketing questions” rule",
        "rule": "From Marketing → Matt Rivera has it · A lawyer handles it · due in 4 working days",
        "when": "2026-10-24T06:22:24.000Z"
      },
      {
        "who": "Matt Rivera",
        "ev": "status",
        "what": "moved this to Research",
        "when": "2026-10-24T11:20:00.000Z"
      },
      {
        "who": "Matt Rivera",
        "kind": "reply",
        "what": "Which customers’ logos would go on the site? I will check what each of their agreements allows.",
        "when": "2026-10-25T21:20:00.000Z",
        "to": "Hannah",
        "ref": null
      },
      {
        "who": "Hannah Lee",
        "kind": "reply",
        "what": "Acme, Trellis and Harbor Retail to start with. The rest can wait.",
        "when": "2026-10-26T00:20:00.000Z",
        "to": "Matt"
      }
    ],
    "source": "slack",
    "where": "#ask-legal",
    "stages": [
      "Intake",
      "Research",
      "Answered"
    ],
    "comments": []
  },
  {
    "id": "RQ-1045",
    "title": "Stop the Brightline hosting contract renewing",
    "deal": "Brightline — hosting renewal",
    "counterparty": "Brightline Hosting Ltd",
    "type": "Termination",
    "team": "Procurement",
    "attorney": null,
    "status": "new",
    "due": "2026-10-26T13:00:00.000Z",
    "urgent": true,
    "updated": "2026-10-27T16:27:37.392Z",
    "submitter": "Tom Becker",
    "detail": "We are moving off Brightline’s hosting. The contract renews on 14 January unless we give notice. Please send whatever notice is needed.",
    "created": "2026-10-21T06:20:00.000Z",
    "documents": [
      {
        "id": "d1",
        "title": "Brightline Hosting Ltd — Notice of Non-renewal.docx",
        "source": "non-renewal",
        "versions": [
          {
            "name": "First draft",
            "by": "Roger Bennett",
            "when": "2026-10-22T12:20:00.000Z",
            "file": "Brightline Hosting Ltd — Notice of Non-renewal.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Notice of Non-renewal"
              },
              {
                "t": "meta",
                "v": "By email and by recorded delivery"
              },
              {
                "t": "p",
                "v": "Brightline Hosting Ltd"
              },
              {
                "t": "p",
                "v": "Attn: Ollie Grant, Account Manager"
              },
              {
                "t": "p",
                "v": "14 Canal Wharf, Leeds LS11 5PS"
              },
              {
                "t": "p",
                "v": "ollie.grant@brightline.io"
              },
              {
                "t": "p",
                "v": "7 October 2026"
              },
              {
                "t": "p",
                "v": "Dear Mr Grant,"
              },
              {
                "t": "h2",
                "v": "Master Hosting Agreement dated 14 January 2024 (the \"Agreement\")"
              },
              {
                "t": "p",
                "v": "We refer to the Agreement between Brightline Hosting Ltd (\"Brightline\") and Lumen Analytics Ltd (\"Lumen\")."
              },
              {
                "t": "p",
                "v": "Under clause 12.2 of the Agreement, the Agreement renews automatically for successive periods of twelve months unless either party gives the other written notice of non-renewal at least 90 days before the end of the then-current term. The current term ends on 14 January 2027."
              },
              {
                "t": "p",
                "v": "This letter is Lumen's notice under clause 12.2 that it does not wish to renew the Agreement. The Agreement will therefore expire at the end of the current term on 14 January 2027, and no further term will begin."
              },
              {
                "t": "p",
                "v": "Until that date, Lumen will continue to perform its obligations under the Agreement, and expects Brightline to continue to provide the hosting services and service levels it describes."
              },
              {
                "t": "p",
                "v": "Under clause 13.3 of the Agreement, Brightline is required to provide reasonable assistance with the orderly migration of Lumen's data and workloads before expiry, and to return or securely delete all Lumen data within 30 days afterwards, confirming the deletion in writing. We will contact you separately with a proposed migration plan and timetable, and ask that you confirm the name of the person at Brightline who will coordinate it."
              },
              {
                "t": "p",
                "v": "Nothing in this letter waives any right or remedy Lumen has under the Agreement or otherwise, all of which are reserved."
              },
              {
                "t": "p",
                "v": "Please acknowledge receipt of this notice by return email."
              },
              {
                "t": "p",
                "v": "Yours sincerely,"
              },
              {
                "t": "p",
                "v": "Matt Rivera"
              },
              {
                "t": "p",
                "v": "Head of Procurement, for and on behalf of Lumen Analytics Ltd"
              }
            ]
          }
        ]
      }
    ],
    "stage": 0,
    "activity": [
      {
        "who": "Tom Becker",
        "ev": "submit",
        "what": "emailed legal@lumen.io",
        "via": "outlook",
        "msg": {
          "subject": "Brightline hosting renewal: we need to give notice",
          "body": "Hi legal team,\n\nWe are moving off Brightline’s hosting at the end of the year. The contract renews on 14 January unless we give notice, and I think the notice period is 60 days, so we are cutting it close.\n\nCan you send whatever notice is needed? Happy to jump on a call if it helps.\n\nThanks,\nTom"
        },
        "when": "2026-10-21T06:20:00.000Z"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "opened this request from the email",
        "when": "2026-10-21T06:21:12.000Z"
      },
      {
        "who": "Clavia",
        "kind": "reply",
        "to": "Tom",
        "via": "outlook",
        "what": "Thanks Tom. To work out the last day to give notice I need the Brightline order form: the renewal and notice terms are in it, not in the MSA. Could you reply with it attached?",
        "when": "2026-10-21T06:21:48.000Z"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "matched this to the Notice of Non-renewal template",
        "when": "2026-10-21T06:23:00.000Z"
      },
      {
        "who": "Tom Becker",
        "kind": "reply",
        "via": "outlook",
        "what": "Attached. It’s the 2023 order form; I think the 60 days is in section 4.",
        "when": "2026-10-21T07:44:00.000Z"
      }
    ],
    "waitingOn": "legal",
    "stages": [
      "Intake",
      "Drafting",
      "Notice Sent"
    ],
    "comments": []
  },
  {
    "id": "RQ-1044",
    "title": "Reseller terms for the Gulf region",
    "deal": "Gulf Systems — channel launch",
    "counterparty": "Gulf Systems LLC",
    "type": "Drafting",
    "team": "Partnerships",
    "attorney": "Roger Bennett",
    "status": "progress",
    "due": "2026-11-02T13:00:00.000Z",
    "urgent": false,
    "updated": "2026-10-27T16:27:37.392Z",
    "submitter": "Priya Shah",
    "detail": "Gulf Systems will resell the platform in the UAE and Saudi Arabia. We need reseller terms: 25% discount, 24-month term.",
    "created": "2026-10-24T06:20:00.000Z",
    "documents": [
      {
        "id": "d1",
        "title": "Gulf Systems LLC — Reseller Agreement.docx",
        "source": "reseller",
        "versions": [
          {
            "name": "First draft",
            "by": "Roger Bennett",
            "when": "2026-10-25T12:20:00.000Z",
            "file": "Gulf Systems LLC — Reseller Agreement.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Reseller Agreement"
              },
              {
                "t": "meta",
                "v": "Draft for discussion · Subject to contract"
              },
              {
                "t": "p",
                "v": "This Reseller Agreement (the \"Agreement\") is made on the date of the last signature below (the \"Effective Date\") between Lumen Analytics Ltd, a company registered in England and Wales under number 09876543 whose registered office is at 1 Finsbury Avenue, London EC2M 2PF (\"Provider\"), and Gulf Systems LLC, a limited liability company registered in the Emirate of Dubai under licence number 784512 whose principal office is at Office 1204, Al Habtoor Tower, Dubai, United Arab Emirates (\"Reseller\"). Provider and Reseller are each a \"party\" and together the \"parties\"."
              },
              {
                "t": "h2",
                "v": "Background"
              },
              {
                "t": "p",
                "v": "(A) Provider develops and supplies a hosted analytics platform and related services. (B) Reseller markets and resells enterprise software to customers in the Territory and wishes to resell the Platform on the terms of this Agreement. (C) Provider is willing to appoint Reseller on those terms."
              },
              {
                "t": "h2",
                "v": "1. Definitions and Interpretation"
              },
              {
                "t": "p",
                "v": "<b>1.1</b> In this Agreement: \"Business Day\" means a day other than a Friday, Saturday or public holiday in Dubai or London; \"Customer\" means a person in the Territory who buys a Subscription from Reseller; \"Customer Terms\" means Provider's standard subscription terms for end customers, as updated from time to time and published at the address Provider notifies to Reseller; \"Discount\" means the discount set out in clause 5.2; \"Documentation\" means Provider's then-current user guides for the Platform; \"Intellectual Property Rights\" means patents, copyright, database rights, trade marks, design rights, rights in confidential information and all similar rights anywhere in the world; \"List Price\" means Provider's published price for a Subscription, in US dollars, as at the date of the relevant order; \"Marks\" means Provider's trade marks and logos notified to Reseller from time to time; \"Platform\" means Provider's hosted analytics platform as described in the Documentation; \"Subscription\" means a right for a Customer to use the Platform for a fixed term under the Customer Terms; \"Territory\" means the United Arab Emirates and the Kingdom of Saudi Arabia."
              },
              {
                "t": "p",
                "v": "<b>1.2</b> Clause and schedule headings do not affect interpretation. The schedules form part of this Agreement. Words in the singular include the plural and the other way round. \"Including\" and similar words do not limit the words that come before them."
              },
              {
                "t": "h2",
                "v": "2. Appointment"
              },
              {
                "t": "p",
                "v": "<b>2.1</b> Provider appoints Reseller as its non-exclusive reseller of Subscriptions to Customers in the Territory for the Term, and Reseller accepts the appointment."
              },
              {
                "t": "p",
                "v": "<b>2.2</b> Provider may appoint other resellers in the Territory, and may sell Subscriptions directly to any person in the Territory, without any obligation to Reseller."
              },
              {
                "t": "p",
                "v": "<b>2.3</b> Reseller shall not market or sell Subscriptions outside the Territory, or to any person it knows or reasonably suspects intends to use the Platform outside the Territory, without Provider's prior written consent."
              },
              {
                "t": "p",
                "v": "<b>2.4</b> Reseller is an independent contractor. Nothing in this Agreement makes Reseller Provider's agent, partner or employee, and Reseller has no authority to bind Provider or to make any representation on Provider's behalf other than those set out in the Documentation."
              },
              {
                "t": "h2",
                "v": "3. Reseller's Obligations"
              },
              {
                "t": "p",
                "v": "<b>3.1</b> Reseller shall use reasonable endeavours to promote and sell Subscriptions in the Territory, and shall maintain a sales and pre-sales team trained in the Platform of a size reasonably sufficient to do so."
              },
              {
                "t": "p",
                "v": "<b>3.2</b> Reseller shall ensure that each Customer accepts the Customer Terms before it is given access to the Platform, and shall not make any commitment to a Customer that is inconsistent with the Customer Terms or the Documentation."
              },
              {
                "t": "p",
                "v": "<b>3.3</b> Reseller shall provide first-line support to Customers in English and Arabic during Business Days, and shall pass to Provider, within one Business Day, any issue it cannot resolve."
              },
              {
                "t": "p",
                "v": "<b>3.4</b> Reseller shall comply with all laws that apply to its activities under this Agreement, including anti-bribery, sanctions and export control laws, and shall keep complete and accurate records of all sales of Subscriptions for at least six years."
              },
              {
                "t": "p",
                "v": "<b>3.5</b> Reseller shall submit to Provider, by the tenth Business Day of each calendar quarter, a report of its pipeline and of the Subscriptions it sold in the previous quarter."
              },
              {
                "t": "h2",
                "v": "4. Provider's Obligations"
              },
              {
                "t": "p",
                "v": "<b>4.1</b> Provider shall make the Platform available to each Customer in accordance with the Customer Terms and the service levels set out in them."
              },
              {
                "t": "p",
                "v": "<b>4.2</b> Provider shall give Reseller, without charge, sales and technical training for up to six of Reseller's staff in each year of the Term, a demonstration environment, and the marketing materials it makes available to its resellers generally."
              },
              {
                "t": "p",
                "v": "<b>4.3</b> Provider shall give Reseller at least 60 days' written notice of any increase to the List Price, and orders accepted before an increase takes effect shall be priced at the List Price that applied when they were placed."
              },
              {
                "t": "h2",
                "v": "5. Orders, Pricing and Payment"
              },
              {
                "t": "p",
                "v": "<b>5.1</b> Reseller shall place each order for a Subscription through Provider's partner portal. An order is binding only when Provider accepts it in writing."
              },
              {
                "t": "p",
                "v": "<b>5.2</b> Reseller shall buy each Subscription at the List Price less a discount of 25% (the \"Discount\"). Reseller is free to set its own resale prices to Customers."
              },
              {
                "t": "p",
                "v": "<b>5.3</b> Provider shall invoice Reseller annually in advance for each Subscription. Reseller shall pay each invoice in US dollars within 30 days of the invoice date, whether or not Reseller has been paid by the Customer."
              },
              {
                "t": "p",
                "v": "<b>5.4</b> All amounts are exclusive of VAT and other sales taxes, which Reseller shall pay in addition at the applicable rate. If Reseller is required by law to withhold tax from any payment, it shall pay such additional amount as will ensure that Provider receives the amount it would have received had no withholding been required."
              },
              {
                "t": "p",
                "v": "<b>5.5</b> If Reseller fails to pay any amount when due, Provider may charge interest on it at 4% a year above the base rate of the Bank of England from the due date until payment, and may suspend the Subscriptions concerned after giving Reseller 14 days' written notice."
              },
              {
                "t": "h2",
                "v": "6. Trade Marks and Marketing"
              },
              {
                "t": "p",
                "v": "<b>6.1</b> Provider grants Reseller a non-exclusive, non-transferable licence for the Term to use the Marks in the Territory solely to promote and sell Subscriptions, in accordance with Provider's brand guidelines."
              },
              {
                "t": "p",
                "v": "<b>6.2</b> Reseller shall not register, or apply to register, any trade mark, domain name or business name that consists of or is confusingly similar to any of the Marks."
              },
              {
                "t": "p",
                "v": "<b>6.3</b> Reseller shall submit to Provider for approval any marketing material that refers to Provider or the Platform before it is used, and Provider shall not unreasonably withhold or delay its approval."
              },
              {
                "t": "h2",
                "v": "7. Intellectual Property"
              },
              {
                "t": "p",
                "v": "<b>7.1</b> All Intellectual Property Rights in the Platform, the Documentation and the Marks belong to Provider or its licensors. Nothing in this Agreement transfers any of them to Reseller."
              },
              {
                "t": "p",
                "v": "<b>7.2</b> Reseller shall not copy, modify, reverse engineer or create derivative works of the Platform, and shall promptly notify Provider of any infringement of Provider's Intellectual Property Rights in the Territory that comes to its attention."
              },
              {
                "t": "h2",
                "v": "8. Confidentiality"
              },
              {
                "t": "p",
                "v": "<b>8.1</b> Each party shall keep the other's Confidential Information secret, use it only for the purposes of this Agreement, and disclose it only to its employees, advisers and subcontractors who need to know it and who are bound by obligations of confidentiality no less protective than this clause."
              },
              {
                "t": "p",
                "v": "<b>8.2</b> Clause 8.1 does not apply to information that is or becomes public other than through a breach of this Agreement, that the receiving party already had without restriction, that is independently developed, or that must be disclosed by law, in which case the receiving party shall, where lawful, give the other party prompt notice."
              },
              {
                "t": "p",
                "v": "<b>8.3</b> This clause 8 survives termination of this Agreement for five years."
              },
              {
                "t": "h2",
                "v": "9. Data Protection"
              },
              {
                "t": "p",
                "v": "<b>9.1</b> Each party shall comply with the data protection laws that apply to it, including Federal Decree-Law No. 45 of 2021 of the United Arab Emirates and the Personal Data Protection Law of the Kingdom of Saudi Arabia."
              },
              {
                "t": "p",
                "v": "<b>9.2</b> Provider processes Customer personal data as a processor on the terms of the data processing addendum that forms part of the Customer Terms. Reseller shall not process Customer personal data in the Platform except as a Customer's authorised user."
              },
              {
                "t": "h2",
                "v": "10. Warranties"
              },
              {
                "t": "p",
                "v": "<b>10.1</b> Each party warrants that it has full power and authority to enter into and perform this Agreement."
              },
              {
                "t": "p",
                "v": "<b>10.2</b> Provider warrants that the Platform will perform materially in accordance with the Documentation. Reseller's sole remedy for breach of this warranty is set out in the Customer Terms."
              },
              {
                "t": "p",
                "v": "<b>10.3</b> Reseller shall not give any Customer any warranty about the Platform beyond the warranties in the Customer Terms."
              },
              {
                "t": "h2",
                "v": "11. Limitation of Liability"
              },
              {
                "t": "p",
                "v": "<b>11.1</b> Nothing in this Agreement limits either party's liability for death or personal injury caused by its negligence, for fraud, or for any liability that cannot be limited by law."
              },
              {
                "t": "p",
                "v": "<b>11.2</b> Neither party is liable to the other for any loss of profits, revenue, business or goodwill, or for any indirect or consequential loss, arising under or in connection with this Agreement."
              },
              {
                "t": "p",
                "v": "<b>11.3</b> Subject to clauses 11.1 and 11.2, each party's total liability under or in connection with this Agreement in each year of the Term is limited to the amounts paid and payable by Reseller to Provider in the twelve months before the event giving rise to the claim."
              },
              {
                "t": "h2",
                "v": "12. Term and Termination"
              },
              {
                "t": "p",
                "v": "<b>12.1</b> This Agreement starts on the Effective Date and continues for 24 months (the \"Term\") unless terminated earlier in accordance with this clause."
              },
              {
                "t": "p",
                "v": "<b>12.2</b> Either party may terminate this Agreement with immediate effect by written notice if the other commits a material breach that is not remedied within 30 days of being notified of it, or becomes insolvent."
              },
              {
                "t": "p",
                "v": "<b>12.3</b> Provider may terminate this Agreement on written notice if Reseller fails to achieve sales of Subscriptions of at least US$250,000 in any twelve-month period of the Term."
              },
              {
                "t": "p",
                "v": "<b>12.4</b> On termination, Reseller shall stop marketing and selling Subscriptions and using the Marks. Subscriptions already sold continue until the end of their term, and Reseller remains responsible for paying for them."
              },
              {
                "t": "h2",
                "v": "13. General"
              },
              {
                "t": "p",
                "v": "<b>13.1</b> Neither party may assign or transfer its rights under this Agreement without the other's prior written consent, which shall not be unreasonably withheld."
              },
              {
                "t": "p",
                "v": "<b>13.2</b> This Agreement is the entire agreement between the parties about its subject matter and replaces any earlier agreement or understanding."
              },
              {
                "t": "p",
                "v": "<b>13.3</b> Any notice under this Agreement shall be in writing and delivered by hand, by courier, or by email to the address of the other party set out above or as later notified."
              },
              {
                "t": "h2",
                "v": "14. Governing Law and Disputes"
              },
              {
                "t": "p",
                "v": "<b>14.1</b> This Agreement and any dispute arising out of it is governed by the laws of England and Wales."
              },
              {
                "t": "p",
                "v": "<b>14.2</b> Any dispute arising out of or in connection with this Agreement shall be referred to and finally resolved by arbitration under the Arbitration Rules of the DIFC-LCIA, by a sole arbitrator, seated in the Dubai International Financial Centre, in the English language."
              },
              {
                "t": "meta",
                "v": "Signed for and on behalf of Lumen Analytics Ltd ………………………… Signed for and on behalf of Gulf Systems LLC …………………………"
              }
            ]
          }
        ]
      }
    ],
    "stage": 1,
    "activity": [
      {
        "who": "Priya Shah",
        "ev": "submit",
        "what": "asked in Legal › Ask Legal",
        "when": "2026-10-24T06:20:00.000Z",
        "ref": null,
        "via": "teams",
        "msg": {
          "body": "Gulf Systems will resell the platform in the UAE and Saudi Arabia. We need reseller terms: 25% discount, 24-month term."
        }
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "matched this to the Reseller Agreement template",
        "when": "2026-10-24T06:23:00.000Z"
      },
      {
        "who": "Roger Bennett",
        "ev": "assign",
        "what": "took this on",
        "when": "2026-10-24T08:20:00.000Z"
      },
      {
        "who": "Roger Bennett",
        "ev": "status",
        "what": "moved this to Drafting",
        "when": "2026-10-24T11:20:00.000Z"
      },
      {
        "who": "Roger Bennett",
        "ev": "version",
        "what": "drafted v1 from Reseller Agreement",
        "when": "2026-10-25T12:20:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 1
        }
      },
      {
        "who": "Roger Bennett",
        "kind": "note",
        "what": "Discount and territory are in. The exclusivity question is still open with Partnerships.",
        "when": "2026-10-26T03:20:00.000Z",
        "to": "Priya",
        "ref": {
          "doc": "d1",
          "v": 1
        }
      },
      {
        "who": "Roger Bennett",
        "kind": "reply",
        "what": "First draft attached. Can you confirm whether Gulf Systems expect exclusivity in the UAE?",
        "when": "2026-10-26T06:20:00.000Z",
        "to": "Priya",
        "ref": {
          "doc": "d1",
          "v": 1
        }
      }
    ],
    "source": "teams",
    "where": "Legal › Ask Legal",
    "stages": [
      "Intake",
      "Drafting",
      "Negotiation",
      "Signing",
      "Signed"
    ],
    "comments": []
  },
  {
    "id": "RQ-1043",
    "title": "Harbor Retail’s changes to our DPA",
    "deal": "Harbor Retail — EU rollout",
    "counterparty": "Harbor Retail plc",
    "type": "Privacy",
    "team": "Sales",
    "attorney": "Grace Coleman",
    "status": "waiting",
    "due": "2026-10-30T13:00:00.000Z",
    "urgent": false,
    "updated": "2026-10-27T16:27:37.392Z",
    "followed": true,
    "submitter": "Sofia Marin",
    "detail": "Harbor Retail’s privacy team marked up our DPA, mainly the sub-processor and international transfer terms. What can we accept?",
    "created": "2026-10-24T06:20:00.000Z",
    "documents": [
      {
        "id": "d1",
        "title": "Harbor Retail – DPA (customer redline).docx",
        "versions": [
          {
            "name": "Our draft",
            "by": "Grace Coleman",
            "when": "2026-10-15T06:20:00.000Z",
            "file": "Harbor Retail – DPA — our draft.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Harbor Retail – DPA"
              },
              {
                "t": "h2",
                "v": "1. Processing Instructions"
              },
              {
                "t": "p",
                "v": "Processor will process Customer Personal Data only on Customer’s documented instructions, which are set out in the Agreement and this DPA."
              },
              {
                "t": "h2",
                "v": "2. Subprocessors"
              },
              {
                "t": "p",
                "v": "Customer generally authorizes Processor to use the subprocessors listed at lumen.cloud/subprocessors. Processor will give thirty (30) days’ notice of any new subprocessor. If Customer reasonably objects, its sole remedy is to terminate the affected Services."
              },
              {
                "t": "h2",
                "v": "3. Personal Data Breach"
              },
              {
                "t": "p",
                "v": "Processor will notify Customer without undue delay after becoming aware of a Personal Data Breach."
              },
              {
                "t": "h2",
                "v": "4. Audits"
              },
              {
                "t": "p",
                "v": "Processor will make available its most recent SOC 2 Type II report and respond to one reasonable security questionnaire per year."
              },
              {
                "t": "h2",
                "v": "5. International Transfers"
              },
              {
                "t": "p",
                "v": "Where Customer Personal Data is transferred outside the EEA or the UK, the Standard Contractual Clauses apply and are incorporated into this DPA."
              },
              {
                "t": "h2",
                "v": "6. Deletion of Data"
              },
              {
                "t": "p",
                "v": "Within thirty (30) days after the Services end, Processor will delete or return Customer Personal Data, unless applicable law requires it to be retained."
              },
              {
                "t": "h2",
                "v": "7. Liability"
              },
              {
                "t": "p",
                "v": "Each party’s liability under this DPA is subject to the limitations and exclusions of liability in the Agreement."
              }
            ]
          },
          {
            "name": "Harbor Retail plc’s redline",
            "by": "Harbor Retail plc",
            "when": "2026-10-24T06:20:00.000Z",
            "file": "Harbor Retail – DPA (customer redline).docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Harbor Retail – DPA (customer redline)"
              },
              {
                "t": "h2",
                "v": "1. Processing Instructions"
              },
              {
                "t": "p",
                "v": "Processor will process Customer Personal Data only on Customer’s documented instructions, which are set out in the Agreement and this DPA<ins>, and on any other instructions Customer issues from time to time at no additional charge</ins>."
              },
              {
                "t": "h2",
                "v": "2. Subprocessors"
              },
              {
                "t": "p",
                "v": "<del>Customer generally authorizes Processor to use the subprocessors listed at lumen.cloud/subprocessors. Processor will give thirty (30) days’ notice of any new subprocessor. If Customer reasonably objects, its sole remedy is to terminate the affected Services.</del><ins>Processor will not engage any subprocessor without Customer’s prior specific written consent.</ins>"
              },
              {
                "t": "h2",
                "v": "3. Personal Data Breach"
              },
              {
                "t": "p",
                "v": "Processor will notify Customer without undue delay<ins>, and in any event within seventy-two (72) hours,</ins> after becoming aware of a Personal Data Breach."
              },
              {
                "t": "h2",
                "v": "4. Audits"
              },
              {
                "t": "p",
                "v": "Processor will make available its most recent SOC 2 Type II report and respond to one reasonable security questionnaire per year.<ins> Customer may also conduct on-site audits of Processor at any time.</ins>"
              },
              {
                "t": "h2",
                "v": "5. International Transfers"
              },
              {
                "t": "p",
                "v": "Where Customer Personal Data is transferred outside the EEA or the UK, the Standard Contractual Clauses apply and are incorporated into this DPA."
              },
              {
                "t": "h2",
                "v": "6. Deletion of Data"
              },
              {
                "t": "p",
                "v": "Within thirty (30) days after the Services end, Processor will delete or return Customer Personal Data<ins> and, on request, certify the deletion in writing</ins>, unless applicable law requires it to be retained."
              },
              {
                "t": "h2",
                "v": "7. Liability"
              },
              {
                "t": "p",
                "v": "Each party’s liability under this DPA is subject to the limitations and exclusions of liability in the Agreement<ins>, except that Processor’s liability for breaches of this DPA is unlimited</ins>."
              }
            ]
          }
        ]
      }
    ],
    "stage": 2,
    "activity": [
      {
        "who": "Sofia Marin",
        "ev": "submit",
        "what": "asked in Legal › Ask Legal",
        "when": "2026-10-24T06:20:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        },
        "via": "teams",
        "msg": {
          "body": "Harbor Retail’s privacy team marked up our DPA, mainly the sub-processor and international transfer terms. What can we accept?"
        }
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "assigned this to Grace Coleman using the “Large deals” rule",
        "rule": "Type is Contract review or Privacy and the deal is over £250,000 → Grace Coleman has it · Clavia does the first pass, then a lawyer reviews · due in 3 working days",
        "when": "2026-10-24T06:22:24.000Z"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "read Harbor Retail plc’s redline against the playbook",
        "when": "2026-10-24T06:23:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        }
      },
      {
        "who": "Grace Coleman",
        "ev": "status",
        "what": "moved this to Review",
        "when": "2026-10-24T11:20:00.000Z"
      },
      {
        "who": "Grace Coleman",
        "ev": "status",
        "what": "moved this to Negotiation",
        "when": "2026-10-25T18:20:00.000Z"
      },
      {
        "who": "Grace Coleman",
        "kind": "note",
        "what": "Their sub-processor notice period is 60 days. The playbook lets us go to 30, not further.",
        "when": "2026-10-26T03:20:00.000Z",
        "to": "Sofia",
        "ref": {
          "doc": "d1",
          "v": 2
        }
      },
      {
        "who": "Grace Coleman",
        "kind": "reply",
        "what": "Could you send Harbor’s marked-up DPA as a Word file? The PDF has lost the tracked changes.",
        "when": "2026-10-26T06:20:00.000Z",
        "to": "Sofia",
        "ref": null
      },
      {
        "who": "Grace Coleman",
        "ev": "email",
        "what": "emailed v2 to Mara Lind",
        "when": "2026-10-26T18:20:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        }
      }
    ],
    "source": "teams",
    "where": "Legal › Ask Legal",
    "stages": [
      "Intake",
      "Review",
      "Negotiation",
      "Signing",
      "Signed"
    ],
    "comments": []
  },
  {
    "id": "RQ-1042",
    "title": "Order form for Trellis, 120 seats",
    "deal": "Trellis — new logo",
    "counterparty": "Trellis Health",
    "type": "Drafting",
    "team": "Sales",
    "attorney": "Matt Rivera",
    "status": "progress",
    "due": "2026-10-27T13:00:00.000Z",
    "urgent": true,
    "updated": "2026-10-27T16:27:37.392Z",
    "submitter": "Daniel Okafor",
    "detail": "Trellis Health signed off on 120 seats. We need the order form so we can get it signed this week.",
    "created": "2026-10-22T06:20:00.000Z",
    "documents": [
      {
        "id": "d1",
        "title": "Trellis Health — Order Form.docx",
        "source": "order-form",
        "versions": [
          {
            "name": "First draft",
            "by": "Matt Rivera",
            "when": "2026-10-23T12:20:00.000Z",
            "file": "Trellis Health — Order Form.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Order Form"
              },
              {
                "t": "meta",
                "v": "Order Form No. OF-2026-0412 · Under the Master Subscription Agreement dated 2 March 2026"
              },
              {
                "t": "p",
                "v": "This Order Form is entered into between Lumen Analytics Ltd (\"Provider\") and Trellis Health Ltd, a company registered in England and Wales under number 11203344 whose registered office is at 220 Harbour Road, Bristol BS1 5UH (\"Customer\"), under the Master Subscription Agreement between them dated 2 March 2026 (the \"Agreement\"). Terms defined in the Agreement have the same meaning in this Order Form."
              },
              {
                "t": "h2",
                "v": "1. Subscription"
              },
              {
                "t": "p",
                "v": "<b>1.1</b> Service: Lumen Analytics Platform, Enterprise edition, including the Clinical Data Connectors add-on and Premium Support."
              },
              {
                "t": "p",
                "v": "<b>1.2</b> Number of named users: 120 (one hundred and twenty)."
              },
              {
                "t": "p",
                "v": "<b>1.3</b> Hosting region: United Kingdom (London). Customer Data will be stored and processed only in the United Kingdom, except as permitted under the data processing addendum."
              },
              {
                "t": "p",
                "v": "<b>1.4</b> Environments: one production environment and one non-production environment for testing and training."
              },
              {
                "t": "h2",
                "v": "2. Subscription Term"
              },
              {
                "t": "p",
                "v": "<b>2.1</b> Start date: 1 November 2026."
              },
              {
                "t": "p",
                "v": "<b>2.2</b> Initial Subscription Term: 36 months from the start date."
              },
              {
                "t": "p",
                "v": "<b>2.3</b> Renewal: the Subscription Term renews automatically for successive periods of twelve months unless either party gives notice of non-renewal at least 60 days before the end of the then-current term, in accordance with clause 4.2 of the Agreement."
              },
              {
                "t": "h2",
                "v": "3. Fees"
              },
              {
                "t": "p",
                "v": "<b>3.1</b> Annual subscription fee: £324,000 (three hundred and twenty-four thousand pounds), being 120 named users at £2,250 per user per year."
              },
              {
                "t": "p",
                "v": "<b>3.2</b> One-off implementation fee: £18,500, covering configuration, the connection of up to four data sources, and administrator training for up to ten users."
              },
              {
                "t": "p",
                "v": "<b>3.3</b> Price protection: the annual subscription fee will not increase during the Initial Subscription Term. Any increase on renewal is capped at the lower of 5% and the change in the UK Consumer Prices Index over the preceding twelve months."
              },
              {
                "t": "p",
                "v": "<b>3.4</b> Additional users may be added at any time at the per-user rate in clause 3.1, pro-rated to the end of the then-current subscription year."
              },
              {
                "t": "h2",
                "v": "4. Invoicing and Payment"
              },
              {
                "t": "p",
                "v": "<b>4.1</b> The implementation fee is invoiced on signature of this Order Form. The annual subscription fee is invoiced annually in advance, on the start date and on each anniversary of it."
              },
              {
                "t": "p",
                "v": "<b>4.2</b> Invoices are payable within 30 days of the invoice date by bank transfer to the account stated on the invoice. All fees are exclusive of VAT, which Customer shall pay at the applicable rate."
              },
              {
                "t": "p",
                "v": "<b>4.3</b> Purchase order number: PO-TH-88217. Customer shall quote it on all correspondence; the absence of a purchase order number does not delay or excuse payment."
              },
              {
                "t": "h2",
                "v": "5. Service Levels and Support"
              },
              {
                "t": "p",
                "v": "<b>5.1</b> Availability: 99.9% in each calendar month, measured and credited in accordance with Schedule 2 of the Agreement."
              },
              {
                "t": "p",
                "v": "<b>5.2</b> Premium Support: 24 × 7 coverage for Severity 1 incidents with a 30-minute response target, and business-hours coverage for all other incidents."
              },
              {
                "t": "p",
                "v": "<b>5.3</b> Named Customer Success Manager: assigned for the Initial Subscription Term."
              },
              {
                "t": "h2",
                "v": "6. Special Terms"
              },
              {
                "t": "p",
                "v": "<b>6.1</b> Customer may terminate the Subscription for convenience at the end of the first subscription year by giving at least 90 days' written notice, on payment of a termination fee equal to 25% of the fees that would have been payable for the remainder of the Initial Subscription Term."
              },
              {
                "t": "p",
                "v": "<b>6.2</b> Provider shall not use Customer Data, in identifiable or aggregated form, to train machine learning models made available to other customers."
              },
              {
                "t": "p",
                "v": "<b>6.3</b> In the event of any conflict between this Order Form and the Agreement, this Order Form prevails for the purposes of this order only."
              },
              {
                "t": "h2",
                "v": "7. Contacts"
              },
              {
                "t": "p",
                "v": "<b>7.1</b> Customer billing contact: Accounts Payable, Trellis Health Ltd, ap@trellishealth.co.uk."
              },
              {
                "t": "p",
                "v": "<b>7.2</b> Customer technical contact: Dr. Ian Shaw, Chief Operating Officer, ian.shaw@trellishealth.co.uk."
              },
              {
                "t": "p",
                "v": "<b>7.3</b> Provider account contact: Daniel Okafor, Account Executive, daniel.okafor@lumenanalytics.com."
              },
              {
                "t": "meta",
                "v": "Signed for and on behalf of Lumen Analytics Ltd ………………………… Signed for and on behalf of Trellis Health Ltd …………………………"
              }
            ]
          }
        ]
      }
    ],
    "stage": 3,
    "activity": [
      {
        "who": "Daniel Okafor",
        "ev": "submit",
        "what": "asked for legal review on the Trellis opportunity in Salesforce",
        "when": "2026-10-22T06:20:00.000Z",
        "ref": null,
        "via": "salesforce"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "assigned this to Matt Rivera using the “Order forms” rule",
        "rule": "Type is Drafting and it mentions “order form” → Matt Rivera has it · Clavia does the first pass, then a lawyer reviews · due in 2 working days",
        "when": "2026-10-22T06:22:24.000Z"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "matched this to the Order Form template",
        "when": "2026-10-22T06:23:00.000Z"
      },
      {
        "who": "Matt Rivera",
        "ev": "status",
        "what": "moved this to Drafting",
        "when": "2026-10-22T11:20:00.000Z"
      },
      {
        "who": "Matt Rivera",
        "ev": "version",
        "what": "drafted v1 from Order Form",
        "when": "2026-10-23T12:20:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 1
        }
      },
      {
        "who": "Matt Rivera",
        "ev": "status",
        "what": "moved this to Negotiation",
        "when": "2026-10-23T18:20:00.000Z"
      },
      {
        "who": "Matt Rivera",
        "ev": "status",
        "what": "moved this to Signing",
        "when": "2026-10-24T02:20:00.000Z"
      },
      {
        "who": "Matt Rivera",
        "kind": "reply",
        "what": "The order form is with Trellis now. I will tell you the moment it comes back signed.",
        "when": "2026-10-24T09:20:00.000Z",
        "to": "Daniel",
        "ref": {
          "doc": "d1",
          "v": 1
        }
      },
      {
        "who": "Matt Rivera",
        "ev": "email",
        "what": "emailed v1 to Dr. Ian Shaw",
        "when": "2026-10-24T18:20:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 1
        }
      }
    ],
    "source": "salesforce",
    "where": "Trellis — new logo",
    "stages": [
      "Intake",
      "Drafting",
      "Negotiation",
      "Signing",
      "Signed"
    ],
    "comments": []
  },
  {
    "id": "RQ-1041",
    "title": "Is our SLA credit language enforceable in Germany?",
    "deal": "Vantage — DACH renewal",
    "counterparty": "Vantage GmbH",
    "type": "Advice",
    "team": "Sales",
    "attorney": null,
    "status": "new",
    "due": "2026-11-01T13:00:00.000Z",
    "urgent": false,
    "updated": "2026-10-27T16:27:37.392Z",
    "submitter": "Sofia Marin",
    "detail": "Vantage’s procurement team asked whether our SLA service credits hold up under German law. Can we answer before the renewal call on Friday?",
    "created": "2026-10-24T06:20:00.000Z",
    "documents": [],
    "stage": 0,
    "activity": [
      {
        "who": "Sofia Marin",
        "ev": "submit",
        "what": "asked in Legal › Ask Legal",
        "via": "teams",
        "msg": {
          "subject": null,
          "body": "Quick one: Vantage’s procurement team asked whether our SLA service credits hold up under German law. Their renewal call is on Friday. Could someone in legal take a look before then?"
        },
        "when": "2026-10-24T06:20:00.000Z"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "opened this request from the message",
        "when": "2026-10-24T06:21:12.000Z"
      },
      {
        "who": "Clavia",
        "kind": "reply",
        "to": "Sofia",
        "via": "outlook",
        "what": "Thanks Sofia. Which SLA is Vantage on: the 2024 schedule in our MSA, or the one in their renewal draft? And does their contract name German law?",
        "when": "2026-10-24T06:21:48.000Z"
      }
    ],
    "waitingOn": "requester",
    "stages": [
      "Intake",
      "Research",
      "Answered"
    ],
    "comments": []
  },
  {
    "id": "RQ-1040",
    "title": "Supplier agreement on Kestrel Freight’s paper",
    "deal": "Kestrel Freight — logistics",
    "counterparty": "Kestrel Freight",
    "type": "Contract review",
    "team": "Procurement",
    "attorney": "Roger Bennett",
    "status": "progress",
    "due": "2026-10-29T13:00:00.000Z",
    "urgent": false,
    "updated": "2026-10-27T16:27:37.392Z",
    "submitter": "Tom Becker",
    "detail": "Kestrel Freight sent their own supplier agreement for the logistics contract. Please review it against our playbook.",
    "created": "2026-10-24T06:20:00.000Z",
    "documents": [
      {
        "id": "d1",
        "title": "Kestrel Freight – Supplier Agreement (their paper).docx",
        "versions": [
          {
            "name": "Our draft",
            "by": "Roger Bennett",
            "when": "2026-10-15T06:20:00.000Z",
            "file": "Kestrel Freight – Supplier Agreement — our draft.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Kestrel Freight – Supplier Agreement"
              },
              {
                "t": "h2",
                "v": "1. Services"
              },
              {
                "t": "p",
                "v": "Supplier will provide facilities management services at Buyer’s San Francisco office, including cleaning, maintenance and front-desk staffing, as described in the Service Schedule."
              },
              {
                "t": "h2",
                "v": "2. Fees and Payment"
              },
              {
                "t": "p",
                "v": "Buyer will pay each invoice within fifteen (15) days of the invoice date. Late payments accrue interest at one and a half percent (1.5%) per month."
              },
              {
                "t": "h2",
                "v": "3. Price Adjustments"
              },
              {
                "t": "p",
                "v": "Supplier may adjust its prices at any time on thirty (30) days’ written notice to Buyer."
              },
              {
                "t": "h2",
                "v": "4. Term"
              },
              {
                "t": "p",
                "v": "This Agreement has an initial term of thirty-six (36) months and renews automatically for successive twelve (12) month terms unless either party gives notice of non-renewal at least one hundred and twenty (120) days before the end of the then-current term. Buyer may not terminate this Agreement for convenience."
              },
              {
                "t": "h2",
                "v": "5. Limitation of Liability"
              },
              {
                "t": "p",
                "v": "Supplier’s total liability under this Agreement will not exceed the fees paid in the three (3) months preceding the claim."
              },
              {
                "t": "h2",
                "v": "6. Insurance"
              },
              {
                "t": "p",
                "v": "Supplier will maintain commercial general liability insurance of at least $1,000,000 per occurrence and cyber liability insurance of at least $2,000,000."
              },
              {
                "t": "h2",
                "v": "7. Governing Law"
              },
              {
                "t": "p",
                "v": "This Agreement is governed by the laws of the State of Delaware."
              }
            ]
          },
          {
            "name": "Kestrel Freight’s redline",
            "by": "Kestrel Freight",
            "when": "2026-10-24T06:20:00.000Z",
            "file": "Kestrel Freight – Supplier Agreement (their paper).docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Kestrel Freight – Supplier Agreement (their paper)"
              },
              {
                "t": "h2",
                "v": "1. Services"
              },
              {
                "t": "p",
                "v": "Supplier will provide facilities management services at Buyer’s San Francisco office, including cleaning, maintenance and front-desk staffing, as described in the Service Schedule."
              },
              {
                "t": "h2",
                "v": "2. Fees and Payment"
              },
              {
                "t": "p",
                "v": "Buyer will pay each invoice within fifteen (15) days of the invoice date. Late payments accrue interest at one and a half percent (1.5%) per month."
              },
              {
                "t": "h2",
                "v": "3. Price Adjustments"
              },
              {
                "t": "p",
                "v": "Supplier may adjust its prices at any time on thirty (30) days’ written notice to Buyer."
              },
              {
                "t": "h2",
                "v": "4. Term"
              },
              {
                "t": "p",
                "v": "This Agreement has an initial term of thirty-six (36) months and renews automatically for successive twelve (12) month terms unless either party gives notice of non-renewal at least one hundred and twenty (120) days before the end of the then-current term. Buyer may not terminate this Agreement for convenience."
              },
              {
                "t": "h2",
                "v": "5. Limitation of Liability"
              },
              {
                "t": "p",
                "v": "Supplier’s total liability under this Agreement will not exceed the fees paid in the three (3) months preceding the claim."
              },
              {
                "t": "h2",
                "v": "6. Insurance"
              },
              {
                "t": "p",
                "v": "Supplier will maintain commercial general liability insurance of at least $1,000,000 per occurrence and cyber liability insurance of at least $2,000,000."
              },
              {
                "t": "h2",
                "v": "7. Governing Law"
              },
              {
                "t": "p",
                "v": "This Agreement is governed by the laws of the State of Delaware."
              }
            ]
          }
        ]
      }
    ],
    "stage": 1,
    "activity": [
      {
        "who": "Tom Becker",
        "ev": "submit",
        "what": "emailed legal@lumen.io",
        "when": "2026-10-24T06:20:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        },
        "via": "outlook",
        "msg": {
          "body": "Kestrel Freight sent their own supplier agreement for the logistics contract. Please review it against our playbook."
        }
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "read Kestrel Freight’s redline against the playbook",
        "when": "2026-10-24T06:23:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        }
      },
      {
        "who": "Roger Bennett",
        "ev": "assign",
        "what": "took this on",
        "when": "2026-10-24T08:20:00.000Z"
      },
      {
        "who": "Roger Bennett",
        "ev": "status",
        "what": "moved this to Review",
        "when": "2026-10-24T11:20:00.000Z"
      },
      {
        "who": "Roger Bennett",
        "kind": "note",
        "what": "Indemnity is uncapped in their draft, and the governing law is Portuguese. Both need to move before this goes back.",
        "when": "2026-10-26T00:20:00.000Z",
        "to": "Tom",
        "ref": {
          "doc": "d1",
          "v": 1
        }
      }
    ],
    "source": "outlook",
    "where": "legal@lumen.io",
    "stages": [
      "Intake",
      "Review",
      "Negotiation",
      "Signing",
      "Signed"
    ],
    "comments": []
  },
  {
    "id": "RQ-1039",
    "title": "NDA on Birch Labs’ paper",
    "deal": "Birch Labs — pilot",
    "counterparty": "Birch Labs",
    "type": "NDA",
    "team": "Partnerships",
    "attorney": null,
    "status": "new",
    "due": "2026-10-28T13:00:00.000Z",
    "urgent": false,
    "updated": "2026-10-27T16:27:37.392Z",
    "submitter": "Priya Shah",
    "detail": "Birch Labs want to use their own NDA for the pilot. Is it OK to sign as it is?",
    "created": "2026-10-23T06:20:00.000Z",
    "documents": [
      {
        "id": "d1",
        "title": "Birch Labs – Mutual NDA (their paper).docx",
        "versions": [
          {
            "name": "Our draft",
            "by": "Roger Bennett",
            "when": "2026-10-14T06:20:00.000Z",
            "file": "Birch Labs – Mutual NDA — our draft.docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Birch Labs – Mutual NDA"
              },
              {
                "t": "h2",
                "v": "1. Definition of Confidential Information"
              },
              {
                "t": "p",
                "v": "“Confidential Information” means information disclosed in writing by a party that is clearly marked “Confidential” at the time of disclosure."
              },
              {
                "t": "h2",
                "v": "2. Exclusions from Confidential Information"
              },
              {
                "t": "p",
                "v": "Confidential Information does not include information that (a) is or becomes public through no fault of the recipient, (b) was known to the recipient before disclosure, (c) is independently developed, (d) is lawfully received from a third party, or (e) is retained in the unaided memory of the recipient’s personnel, which the recipient may use for any purpose."
              },
              {
                "t": "h2",
                "v": "3. Use Restrictions"
              },
              {
                "t": "p",
                "v": "The recipient will use Confidential Information solely to evaluate a potential business relationship between the parties and to perform any agreement the parties later sign."
              },
              {
                "t": "h2",
                "v": "4. Disclosure to Representatives"
              },
              {
                "t": "p",
                "v": "The recipient may disclose Confidential Information to its employees, affiliates, advisors and financing sources who need to know it and are bound by confidentiality obligations. The recipient is responsible for any breach by them."
              },
              {
                "t": "h2",
                "v": "5. Term"
              },
              {
                "t": "p",
                "v": "The recipient’s obligations under this Agreement survive for one (1) year after the date of each disclosure."
              },
              {
                "t": "h2",
                "v": "6. Return or Destruction of Confidential Information"
              },
              {
                "t": "p",
                "v": "Within thirty (30) days of the disclosing party’s written request, the recipient will return or destroy the Confidential Information, except for copies kept in routine backups, which remain confidential."
              },
              {
                "t": "h2",
                "v": "7. No License or Rights Granted"
              },
              {
                "t": "p",
                "v": "No license is granted under this Agreement. All Confidential Information is provided “as is”, and neither party is obligated to proceed with any transaction."
              },
              {
                "t": "h2",
                "v": "8. Remedies for Breach"
              },
              {
                "t": "p",
                "v": "The recipient will pay the disclosing party liquidated damages of $250,000 for each breach of this Agreement, in addition to any other remedies."
              },
              {
                "t": "h2",
                "v": "9. Governing Law"
              },
              {
                "t": "p",
                "v": "This Agreement is governed by the laws of the State of Delaware."
              }
            ]
          },
          {
            "name": "Birch Labs’s redline",
            "by": "Birch Labs",
            "when": "2026-10-23T06:20:00.000Z",
            "file": "Birch Labs – Mutual NDA (their paper).docx",
            "blocks": [
              {
                "t": "h1",
                "v": "Birch Labs – Mutual NDA (their paper)"
              },
              {
                "t": "h2",
                "v": "1. Definition of Confidential Information"
              },
              {
                "t": "p",
                "v": "“Confidential Information” means information disclosed in writing by a party that is clearly marked “Confidential” at the time of disclosure."
              },
              {
                "t": "h2",
                "v": "2. Exclusions from Confidential Information"
              },
              {
                "t": "p",
                "v": "Confidential Information does not include information that (a) is or becomes public through no fault of the recipient, (b) was known to the recipient before disclosure, (c) is independently developed, (d) is lawfully received from a third party, or (e) is retained in the unaided memory of the recipient’s personnel, which the recipient may use for any purpose."
              },
              {
                "t": "h2",
                "v": "3. Use Restrictions"
              },
              {
                "t": "p",
                "v": "The recipient will use Confidential Information solely to evaluate a potential business relationship between the parties and to perform any agreement the parties later sign."
              },
              {
                "t": "h2",
                "v": "4. Disclosure to Representatives"
              },
              {
                "t": "p",
                "v": "The recipient may disclose Confidential Information to its employees, affiliates, advisors and financing sources who need to know it and are bound by confidentiality obligations. The recipient is responsible for any breach by them."
              },
              {
                "t": "h2",
                "v": "5. Term"
              },
              {
                "t": "p",
                "v": "The recipient’s obligations under this Agreement survive for one (1) year after the date of each disclosure."
              },
              {
                "t": "h2",
                "v": "6. Return or Destruction of Confidential Information"
              },
              {
                "t": "p",
                "v": "Within thirty (30) days of the disclosing party’s written request, the recipient will return or destroy the Confidential Information, except for copies kept in routine backups, which remain confidential."
              },
              {
                "t": "h2",
                "v": "7. No License or Rights Granted"
              },
              {
                "t": "p",
                "v": "No license is granted under this Agreement. All Confidential Information is provided “as is”, and neither party is obligated to proceed with any transaction."
              },
              {
                "t": "h2",
                "v": "8. Remedies for Breach"
              },
              {
                "t": "p",
                "v": "The recipient will pay the disclosing party liquidated damages of $250,000 for each breach of this Agreement, in addition to any other remedies."
              },
              {
                "t": "h2",
                "v": "9. Governing Law"
              },
              {
                "t": "p",
                "v": "This Agreement is governed by the laws of the State of Delaware."
              }
            ]
          }
        ]
      }
    ],
    "stage": 0,
    "activity": [
      {
        "who": "Priya Shah",
        "ev": "submit",
        "what": "asked in #ask-legal",
        "via": "slack",
        "msg": {
          "body": "Birch Labs sent their NDA for the pilot (attached). Can legal take a look? We need it signed by Friday so the pilot can start on Monday."
        },
        "when": "2026-10-23T06:20:00.000Z"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "opened this request from the message",
        "when": "2026-10-23T06:21:12.000Z"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "let Priya know it’s with legal, with a link to follow it",
        "via": "slack",
        "portal": true,
        "when": "2026-10-23T06:21:30.000Z"
      },
      {
        "who": "Clavia",
        "ev": "clavia",
        "what": "read Birch Labs’s redline against the playbook",
        "when": "2026-10-23T06:23:00.000Z",
        "ref": {
          "doc": "d1",
          "v": 2
        }
      }
    ],
    "source": "slack",
    "where": "#ask-legal",
    "stages": [
      "Intake",
      "Review",
      "Negotiation",
      "Signing",
      "Signed"
    ],
    "comments": []
  },
  {
    "id": "RQ-1038",
    "title": "Signature: supplier agreement, Ironclad Logistics",
    "deal": "Ironclad — warehousing",
    "counterparty": "Ironclad Logistics",
    "type": "Signature",
    "team": "Procurement",
    "attorney": "Matt Rivera",
    "status": "done",
    "due": "2026-10-25T13:00:00.000Z",
    "urgent": false,
    "updated": "2026-10-27T16:27:37.392Z",
    "submitter": "Tom Becker",
    "detail": "The Ironclad supplier agreement is agreed. Please send it for signature.",
    "created": "2026-10-20T06:20:00.000Z",
    "documents": [],
    "stage": 2,
    "activity": [
      {
        "who": "Tom Becker",
        "ev": "submit",
        "what": "submitted the request",
        "when": "2026-10-20T06:20:00.000Z",
        "ref": null
      },
      {
        "who": "Roger Bennett",
        "ev": "assign",
        "what": "assigned this to Matt Rivera",
        "when": "2026-10-20T08:20:00.000Z"
      },
      {
        "who": "Matt Rivera",
        "ev": "status",
        "what": "moved this to Signing",
        "when": "2026-10-20T11:20:00.000Z"
      },
      {
        "who": "Matt Rivera",
        "ev": "status",
        "what": "moved this to Signed",
        "when": "2026-10-21T18:20:00.000Z"
      },
      {
        "who": "Matt Rivera",
        "ev": "status",
        "what": "recorded the signed copy",
        "when": "2026-10-23T04:20:00.000Z"
      }
    ],
    "stages": [
      "Intake",
      "Signing",
      "Signed"
    ],
    "comments": []
  }
]

/** Open deals by name, as Salesforce has them (the reference's MX_DEALS). */
export const DEALS: Record<string, { value: string; stage: string; close: string; owner: string }> = {
  "Northwind — partnership": {
    "value": "—",
    "stage": "Discovery",
    "close": "30 Nov 2026",
    "owner": "Priya Shah"
  },
  "Acme Corp — platform expansion": {
    "value": "£1,240,000",
    "stage": "Negotiation",
    "close": "31 Oct 2026",
    "owner": "Daniel Okafor"
  },
  "Brightline — hosting renewal": {
    "value": "£86,000 a year",
    "stage": "Renewal",
    "close": "14 Jan 2027",
    "owner": "Tom Becker"
  },
  "Gulf Systems — channel launch": {
    "value": "£420,000",
    "stage": "Proposal",
    "close": "15 Dec 2026",
    "owner": "Priya Shah"
  },
  "Harbor Retail — EU rollout": {
    "value": "£610,000",
    "stage": "Negotiation",
    "close": "20 Nov 2026",
    "owner": "Sofia Marin"
  },
  "Trellis — new logo": {
    "value": "£324,000",
    "stage": "Closing",
    "close": "10 Oct 2026",
    "owner": "Daniel Okafor"
  },
  "Vantage — DACH renewal": {
    "value": "£275,000",
    "stage": "Renewal",
    "close": "1 Dec 2026",
    "owner": "Sofia Marin"
  },
  "Kestrel Freight — logistics": {
    "value": "£190,000",
    "stage": "Negotiation",
    "close": "5 Nov 2026",
    "owner": "Tom Becker"
  },
  "Birch Labs — pilot": {
    "value": "£45,000",
    "stage": "Pilot",
    "close": "1 Nov 2026",
    "owner": "Priya Shah"
  },
  "Ironclad — warehousing": {
    "value": "£150,000",
    "stage": "Closed won",
    "close": "5 Oct 2026",
    "owner": "Tom Becker"
  },
  "Brightwell — enterprise rollout": {
    "value": "£1,860,000",
    "stage": "Negotiation",
    "close": "14 Nov 2026",
    "owner": "Daniel Okafor"
  },
  "Fernhill — pilot": {
    "value": "£96,000",
    "stage": "Discovery",
    "close": "12 Dec 2026",
    "owner": "Priya Shah"
  }
}

/** Who to talk to at each counterparty. */
export const CONTACTS: Record<string, { name: string; role: string; email: string } | null> = {
  "Northwind Ltd": {
    "name": "Jamie Cole",
    "role": "Head of Business Development",
    "email": "jamie.cole@northwind.co.uk"
  },
  "Acme Corp": {
    "name": "Laura Chen",
    "role": "Procurement Lead",
    "email": "laura.chen@acmecorp.com"
  },
  "Brightline Hosting Ltd": {
    "name": "Ollie Grant",
    "role": "Account Manager",
    "email": "ollie.grant@brightline.io"
  },
  "Gulf Systems LLC": {
    "name": "Omar Haddad",
    "role": "Managing Director",
    "email": "omar@gulfsystems.ae"
  },
  "Harbor Retail plc": {
    "name": "Mara Lind",
    "role": "Data Protection Officer",
    "email": "dpo@harborretail.com"
  },
  "Trellis Health": {
    "name": "Dr. Ian Shaw",
    "role": "Chief Operating Officer",
    "email": "ian.shaw@trellishealth.co.uk"
  },
  "Vantage GmbH": {
    "name": "Katrin Vogel",
    "role": "Head of Procurement",
    "email": "k.vogel@vantage.de"
  },
  "Kestrel Freight": {
    "name": "Rui Santos",
    "role": "Commercial Manager",
    "email": "rui.santos@kestrelfreight.com"
  },
  "Birch Labs": {
    "name": "Hana Ito",
    "role": "Partnerships",
    "email": "hana@birchlabs.io"
  },
  "Ironclad Logistics": null,
  "Brightwell Energy plc": null,
  "Fernhill Robotics Ltd": {
    "name": "Owen Price",
    "role": "Head of Partnerships, Fernhill Robotics",
    "email": "owen.price@fernhill.ai"
  }
}
