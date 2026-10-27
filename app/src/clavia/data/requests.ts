// Requests, ported from src/modules-data.js (the seeded requests) and
// src/modules.js / modules-work.js (the list, triage and detail behaviour).

export type RequestStatus = 'new' | 'progress' | 'waiting' | 'done' | 'cancelled'
export type RequestType = 'Contract review' | 'New contract' | 'Legal question' | 'Signature'

export interface RequestFlag {
  k: 'walkaway' | 'fallback' | 'preferred'
  topic: string
  text: string
}

export interface RequestActivity {
  who: string
  what: string
  when: string
  internal?: boolean
}

export interface RequestFile {
  name: string
}

export interface Request {
  id: string
  title: string
  type: RequestType
  requester: string
  team: string
  attorney: string | null
  status: RequestStatus
  due: string
  created: string
  updated: string
  counterparty: string | null
  playbook?: string
  reviewContract?: string
  files: RequestFile[]
  detail: string
  firstPass: { summary: string; flags: RequestFlag[] } | null
  activity: RequestActivity[]
}

const act = (who: string, what: string, when: string, internal?: boolean): RequestActivity => ({ who, what, when, internal })

export const SEED_REQUESTS: Request[] = [
  {
    id: 'RQ-149', title: 'Review Acme’s redline of our MSA (v3)', type: 'Contract review', requester: 'Grace Coleman', team: 'Sales', attorney: 'Roger Bennett',
    status: 'new', due: '2026-10-03T17:00:00Z', created: '2026-10-01T18:05:00Z', updated: '2026-10-01T18:05:00Z',
    counterparty: 'Acme Corp', playbook: 'saas', reviewContract: 'acme-msa', files: [{ name: 'Acme redline – MSA v3.docx' }],
    detail: 'Acme sent back v3 last night. They have moved the liability cap to three times annual fees and want to be able to terminate for convenience on 30 days. The deal is in the Q4 forecast — can we turn this by Friday?',
    firstPass: {
      summary: 'Four changes against our playbook. Two cross a line we do not accept; one is inside a fallback; one is unchanged.',
      flags: [
        { k: 'walkaway', topic: 'Limitation of liability', text: 'Cap raised to 3× annual fees. Our fallback stops at 24 months of fees.' },
        { k: 'walkaway', topic: 'Termination', text: 'Termination for convenience on 30 days’ notice, with a refund of prepaid fees.' },
        { k: 'fallback', topic: 'Governing law', text: 'New York in place of Delaware. Inside our starting position.' },
        { k: 'preferred', topic: 'Fees and payment', text: 'Unchanged from our paper.' },
      ],
    },
    activity: [act('Grace Coleman', 'sent this request', '2026-10-01T18:05:00Z')],
  },
  {
    id: 'RQ-151', title: 'NDA on Birch Labs’ paper', type: 'Contract review', requester: 'Grace Coleman', team: 'Sales', attorney: null,
    status: 'new', due: '2026-10-05T17:00:00Z', created: '2026-10-01T14:10:00Z', updated: '2026-10-01T14:10:00Z',
    counterparty: 'Birch Labs', playbook: 'nda', files: [],
    detail: 'Birch Labs want us to sign their NDA before the technical deep-dive on Monday. Is it fine to sign as it is?',
    firstPass: null,
    activity: [act('Grace Coleman', 'sent this request', '2026-10-01T14:10:00Z')],
  },
  {
    id: 'RQ-152', title: 'Acme’s changes to the implementation SOW', type: 'Contract review', requester: 'Grace Coleman', team: 'Sales', attorney: 'Roger Bennett',
    status: 'progress', due: '2026-10-07T17:00:00Z', created: '2026-09-30T15:20:00Z', updated: '2026-10-01T09:30:00Z',
    counterparty: 'Acme Corp', playbook: 'services', files: [],
    detail: 'Acme’s project team has marked up the statement of work for the rollout. They want acceptance to be at their discretion and to own what we build. Kick-off is pencilled for the 14th.',
    firstPass: null,
    activity: [act('Grace Coleman', 'sent this request', '2026-09-30T15:20:00Z'), act('Roger Bennett', 'picked this up', '2026-10-01T09:30:00Z')],
  },
  {
    id: 'RQ-150', title: 'Supplier agreement on Kestrel Freight’s paper', type: 'Contract review', requester: 'Matt Rivera', team: 'Procurement', attorney: 'Roger Bennett',
    status: 'progress', due: '2026-10-08T17:00:00Z', created: '2026-09-29T11:00:00Z', updated: '2026-09-30T16:00:00Z',
    counterparty: 'Kestrel Freight', playbook: 'supplier', files: [{ name: 'Kestrel Freight – Supplier Agreement.docx' }],
    detail: 'Kestrel will only contract on their own terms. We need them for the Q4 peak — what do we have to change before we can sign?',
    firstPass: null,
    activity: [act('Matt Rivera', 'sent this request', '2026-09-29T11:00:00Z'), act('Roger Bennett', 'picked this up', '2026-09-30T16:00:00Z')],
  },
  {
    id: 'RQ-148', title: 'NDA for partnership talks with Northwind', type: 'New contract', requester: 'Matt Rivera', team: 'Corporate Development', attorney: 'Roger Bennett',
    status: 'progress', due: '2026-10-06T12:00:00Z', created: '2026-09-30T09:40:00Z', updated: '2026-10-01T11:15:00Z',
    counterparty: 'Northwind Ltd', files: [],
    detail: 'We start commercial talks with Northwind next week and will be sharing roadmap and pricing. Need a mutual NDA they can sign before Tuesday’s meeting.',
    firstPass: { summary: 'This fits the Mutual NDA template. Three of seven fields can be filled from your message; the rest need Northwind’s details.', flags: [] },
    activity: [
      act('Matt Rivera', 'sent this request', '2026-09-30T09:40:00Z'),
      act('Roger Bennett', 'picked this up', '2026-09-30T10:20:00Z'),
      act('Roger Bennett', 'Draft is with Northwind’s counsel. They have asked for a five-year confidentiality period.', '2026-10-01T11:15:00Z'),
    ],
  },
  {
    id: 'RQ-147', title: 'Can we use customer logos on the new website?', type: 'Legal question', requester: 'Grace Coleman', team: 'Marketing', attorney: 'Roger Bennett',
    status: 'waiting', due: '2026-10-08T17:00:00Z', created: '2026-09-29T14:30:00Z', updated: '2026-09-30T16:45:00Z',
    counterparty: null, files: [],
    detail: 'The new homepage has a row of customer logos. Do our contracts let us do that, or do we need to ask each customer?',
    firstPass: { summary: 'It depends on each contract. Of the 14 customers on the list, 9 agreements allow logo use, 3 need written consent, and 2 forbid it.',
      flags: [
        { k: 'preferred', topic: '9 customers', text: 'Publicity clause allows name and logo use.' },
        { k: 'fallback', topic: '3 customers', text: 'Written consent needed first: Harbor Retail, Trellis, Sentinel Health.' },
        { k: 'walkaway', topic: '2 customers', text: 'Publicity is prohibited: Acme Corp, Brightpath.' },
      ] },
    activity: [
      act('Grace Coleman', 'sent this request', '2026-09-29T14:30:00Z'),
      act('Roger Bennett', 'Which 14 customers? Send me the list and I will check each contract.', '2026-09-29T15:10:00Z'),
      act('Grace Coleman', 'List attached.', '2026-09-30T09:05:00Z'),
      act('Roger Bennett', 'Waiting on Marketing to confirm they will ask the three who need consent.', '2026-09-30T16:45:00Z', true),
    ],
  },
  {
    id: 'RQ-144', title: 'Supplier agreement — Ironclad Logistics', type: 'Contract review', requester: 'Matt Rivera', team: 'Procurement', attorney: 'Roger Bennett',
    status: 'done', due: '2026-09-30T17:00:00Z', created: '2026-09-16T13:00:00Z', updated: '2026-09-30T11:05:00Z',
    counterparty: 'Ironclad Logistics', playbook: 'supplier', files: [{ name: 'Ironclad Logistics – Supplier Agreement (signed).pdf' }],
    detail: 'Ironclad are happy with our paper apart from payment terms. They want 30 days.',
    firstPass: { summary: 'One change against our playbook, and it lands inside a fallback.', flags: [{ k: 'fallback', topic: 'Payment terms', text: 'They ask for 30 days; our fallback is 45.' }] },
    activity: [
      act('Matt Rivera', 'sent this request', '2026-09-16T13:00:00Z'),
      act('Roger Bennett', 'Offered 45 days. Accepted.', '2026-09-24T15:30:00Z'),
      act('Roger Bennett', 'Signed by both sides. Filed in Supplier agreements 2026.', '2026-09-30T11:05:00Z'),
    ],
  },
  {
    id: 'RQ-143', title: 'Signature: Order Form, Trellis (120 seats)', type: 'Signature', requester: 'Grace Coleman', team: 'Sales', attorney: 'Roger Bennett',
    status: 'done', due: '2026-09-26T17:00:00Z', created: '2026-09-25T10:10:00Z', updated: '2026-09-26T09:20:00Z',
    counterparty: 'Trellis', files: [],
    detail: 'Standard expansion order, no changes to terms. Needs a countersignature today if possible.',
    firstPass: { summary: 'On our Order Form with no changes. Nothing to review.', flags: [] },
    activity: [act('Grace Coleman', 'sent this request', '2026-09-25T10:10:00Z'), act('Roger Bennett', 'Countersigned and returned.', '2026-09-26T09:20:00Z')],
  },
  // Generated from the Clavia reference (src/modules-data.js MX_SEED.requests).
  {
    "id": "RQ-146",
    "title": "Harbor Retail’s changes to our DPA",
    "type": "Contract review",
    "requester": "Grace Coleman",
    "team": "Sales",
    "attorney": "Roger Bennett",
    "status": "progress",
    "due": "2026-10-07T17:00:00Z",
    "created": "2026-09-19T09:30:00Z",
    "updated": "2026-09-29T10:00:00Z",
    "counterparty": "Harbor Retail",
    "playbook": "dpa",
    "reviewContract": "harbor-dpa",
    "files": [
      {
        "name": "Harbor Retail – DPA (customer redline).docx"
      }
    ],
    "detail": "Harbor will not sign our DPA as it stands and have sent it back marked up. Renewal depends on it.",
    "firstPass": {
      "summary": "Two terms sit outside our playbook; the rest is close to our standard.",
      "flags": [
        {
          "k": "walkaway",
          "topic": "Personal data breach notification",
          "text": "A fixed 48-hour deadline. We notify without undue delay."
        },
        {
          "k": "walkaway",
          "topic": "Audits",
          "text": "On-site audits on demand. Our fallback is one a year, on 30 days’ notice."
        },
        {
          "k": "preferred",
          "topic": "International transfers",
          "text": "Standard Contractual Clauses, as ours."
        }
      ]
    },
    "activity": [
      {
        "who": "Grace Coleman",
        "what": "sent this request",
        "when": "2026-09-19T09:30:00Z"
      },
      {
        "who": "Roger Bennett",
        "what": "picked this up",
        "when": "2026-09-19T11:00:00Z"
      },
      {
        "who": "Roger Bennett",
        "what": "Sent Harbor a mark-up with our fallback on audits. Waiting to hear on the breach deadline.",
        "when": "2026-09-29T10:00:00Z"
      }
    ]
  },
  {
    "id": "RQ-145",
    "title": "Stop the Brightline hosting contract renewing",
    "type": "New contract",
    "requester": "Matt Rivera",
    "team": "Procurement",
    "attorney": null,
    "status": "new",
    "due": "2026-10-09T17:00:00Z",
    "created": "2026-10-01T10:20:00Z",
    "updated": "2026-10-01T10:20:00Z",
    "counterparty": "Brightline Hosting",
    "files": [
      {
        "name": "Brightline Hosting – Master Agreement.pdf"
      }
    ],
    "detail": "We are moving hosting in the new year. The Brightline agreement renews automatically in January — what do we need to send, and by when?",
    "firstPass": {
      "summary": "The agreement renews for 12 months unless we give 90 days’ notice. Notice must reach Brightline by 16 October 2026.",
      "flags": [
        {
          "k": "walkaway",
          "topic": "Deadline",
          "text": "Notice by 16 October 2026 — two weeks from today."
        },
        {
          "k": "preferred",
          "topic": "How",
          "text": "In writing, to the address in clause 18. The Notice of Non-renewal template fits."
        }
      ]
    },
    "activity": [
      {
        "who": "Matt Rivera",
        "what": "sent this request",
        "when": "2026-10-01T10:20:00Z"
      }
    ]
  },
  {
    "id": "RQ-142",
    "title": "Reseller terms for the Gulf region",
    "type": "New contract",
    "requester": "Matt Rivera",
    "team": "Partnerships",
    "attorney": "Roger Bennett",
    "status": "waiting",
    "due": "2026-10-14T17:00:00Z",
    "created": "2026-09-22T12:00:00Z",
    "updated": "2026-09-27T17:25:00Z",
    "counterparty": "Gulf Systems LLC",
    "files": [],
    "detail": "First reseller in the Gulf. We do not have reseller paper yet — can legal draft something we can reuse for the next partner too?",
    "firstPass": {
      "summary": "No reseller template exists yet. A draft is started in Templates and needs commercial input on territory and discount.",
      "flags": []
    },
    "activity": [
      {
        "who": "Matt Rivera",
        "what": "sent this request",
        "when": "2026-09-22T12:00:00Z"
      },
      {
        "who": "Roger Bennett",
        "what": "Started a Reseller Agreement template. Need the territory and discount from Partnerships.",
        "when": "2026-09-27T17:25:00Z"
      }
    ]
  },
  {
    "id": "RQ-141",
    "title": "Is our SLA credit language enforceable in Germany?",
    "type": "Legal question",
    "requester": "Grace Coleman",
    "team": "Sales",
    "attorney": "Roger Bennett",
    "status": "done",
    "due": "2026-09-19T17:00:00Z",
    "created": "2026-09-15T11:00:00Z",
    "updated": "2026-09-18T14:40:00Z",
    "counterparty": null,
    "files": [],
    "detail": "A German prospect says service credits as the sole remedy will not hold up under their law. Is that right?",
    "firstPass": {
      "summary": "Partly. In standard terms, German law limits how far liability can be excluded, so “sole remedy” language is at risk for gross negligence.",
      "flags": []
    },
    "activity": [
      {
        "who": "Grace Coleman",
        "what": "sent this request",
        "when": "2026-09-15T11:00:00Z"
      },
      {
        "who": "Roger Bennett",
        "what": "Answered: keep the credits, and carve gross negligence and wilful misconduct out of the sole-remedy wording for German customers.",
        "when": "2026-09-18T14:40:00Z"
      }
    ]
  },
]

export const REQUEST_TYPES: RequestType[] = ['Contract review', 'New contract', 'Legal question', 'Signature']
export const STATUS_LABEL: Record<RequestStatus, string> = {
  new: 'New',
  progress: 'In progress',
  waiting: 'Waiting',
  done: 'Completed',
  cancelled: 'Cancelled',
}
