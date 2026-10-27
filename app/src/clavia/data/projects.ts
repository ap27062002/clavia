// Projects, generated from src/modules-data.js (MX_SEED.projects) in the Clavia
// reference app. A project gathers things that live elsewhere in the app —
// vaults, playbooks, contracts — plus the chats held about them.

export type ProjectStatus = 'active' | 'hold' | 'closed'

export interface ProjectChat {
  id: string
  title: string
  by: string
  when: string
  q: string
  a: string
}

export interface Project {
  id: string
  name: string
  kind: string
  status: ProjectStatus
  lead: string
  updated: string
  description: string
  vaults: string[]
  playbooks: string[]
  requests: string[]
  chats: ProjectChat[]
}

export const SEED_PROJECTS: Project[] = [
  {
    "id": "acme-msa",
    "name": "Acme — enterprise MSA",
    "kind": "Negotiation",
    "status": "active",
    "lead": "Roger Bennett",
    "updated": "2026-10-01T18:05:00Z",
    "description": "Closing the Master Services Agreement with Acme before quarter end. Open points: the liability cap and termination for convenience.",
    "vaults": [
      "acme-msa"
    ],
    "playbooks": [
      "saas",
      "dpa"
    ],
    "requests": [
      "REQ-149",
      "REQ-152"
    ],
    "chats": [
      {
        "id": "c1",
        "title": "What changed between v2 and v3?",
        "by": "Roger Bennett",
        "when": "2026-10-01T19:10:00Z",
        "q": "What changed between Acme’s v2 and v3 of the MSA?",
        "a": "Three things moved in v3.\n\n**Liability** — the cap went from 24 months of fees to three times annual fees. That is past our fallback.\n\n**Termination** — termination for convenience shortened from 90 days’ notice to 30, and now comes with a refund of prepaid fees.\n\n**Governing law** — New York instead of Delaware, which we accept.\n\nEverything else is as it was in v2, including the security schedule they accepted."
      },
      {
        "id": "c2",
        "title": "Draft a reply on the liability cap",
        "by": "Roger Bennett",
        "when": "2026-09-29T16:30:00Z",
        "q": "Draft a short reply to Acme on the liability cap, offering the super-cap.",
        "a": "Here is a reply that holds the general cap and offers the super-cap for data protection.\n\n“Thank you for explaining the policy behind the request. We cannot move the general cap beyond 24 months of fees, but we can offer a separate, higher cap of two times annual fees for data protection breaches, which is the exposure your policy is aimed at.”\n\nThat stays inside our playbook’s fallback for Limitation of liability."
      },
      {
        "id": "c3",
        "title": "Summarise the call with Acme legal",
        "by": "Grace Coleman",
        "when": "2026-09-24T17:45:00Z",
        "q": "Summarise the 24 September call with Acme legal.",
        "a": "Acme will not sign without some right to exit early, and price holds only if we agree a 36-month term. They are open to a longer notice period than 30 days if the refund point is settled."
      }
    ]
  },
  {
    "id": "northwind",
    "name": "Northwind acquisition",
    "kind": "M&A",
    "status": "active",
    "lead": "Grace Coleman",
    "updated": "2026-09-30T10:20:00Z",
    "description": "Legal diligence on Northwind’s material contracts, and the paper for the talks themselves.",
    "vaults": [
      "northwind-dataroom"
    ],
    "playbooks": [
      "nda"
    ],
    "requests": [
      "REQ-148"
    ],
    "chats": [
      {
        "id": "c1",
        "title": "Which contracts have change-of-control clauses?",
        "by": "Grace Coleman",
        "when": "2026-09-28T19:00:00Z",
        "q": "Which of Northwind’s contracts have change-of-control clauses?",
        "a": "Two of the seven in the data room.\n\n**Harbor Retail** — the customer may terminate within 60 days of an acquisition. This is Northwind’s largest contract, worth £1.9m a year.\n\n**Employee share scheme** — options vest in full on a sale.\n\nTrellis has no change-of-control clause, but assignment needs its consent. Brightline has neither."
      },
      {
        "id": "c2",
        "title": "Draft the diligence summary for the board",
        "by": "Grace Coleman",
        "when": "2026-09-29T12:15:00Z",
        "q": "Draft a one-page diligence summary of the contract risks for the board.",
        "a": "The summary is three risks in order of size: Harbor’s right to walk away on a change of control, accelerated vesting under the share scheme, and three copyleft components in the product. I would lead with Harbor: it is a third of revenue."
      }
    ]
  },
  {
    "id": "supplier-refresh",
    "name": "Supplier paper refresh 2026",
    "kind": "Programme",
    "status": "active",
    "lead": "Matt Rivera",
    "updated": "2026-10-01T10:20:00Z",
    "description": "Moving every supplier onto this year’s paper as contracts come up for renewal.",
    "vaults": [
      "suppliers-2026"
    ],
    "playbooks": [
      "supplier"
    ],
    "requests": [
      "REQ-150",
      "REQ-145",
      "REQ-144"
    ],
    "chats": [
      {
        "id": "c1",
        "title": "Which supplier contracts renew before March?",
        "by": "Matt Rivera",
        "when": "2026-09-30T11:30:00Z",
        "q": "Which supplier contracts renew before March, and what notice do they need?",
        "a": "Two renew before March.\n\n**Brightline Hosting** — renews 14 January 2027 for 12 months. Notice to stop it is due by 16 October 2026.\n\n**Kestrel Freight** — still in negotiation, so there is nothing to renew yet, but their 6% price increase takes effect on 1 November."
      }
    ]
  },
  {
    "id": "gdpr-dpas",
    "name": "Customer DPAs — one standard",
    "kind": "Compliance",
    "status": "hold",
    "lead": "Roger Bennett",
    "updated": "2026-09-19T09:30:00Z",
    "description": "Getting every customer onto the current Data Processing Addendum. Paused until the Harbor review closes.",
    "vaults": [
      "customer-dpas"
    ],
    "playbooks": [
      "dpa"
    ],
    "requests": [
      "REQ-146"
    ],
    "chats": []
  },
  {
    "id": "gulf-resellers",
    "name": "Gulf reseller programme",
    "kind": "Negotiation",
    "status": "active",
    "lead": "Matt Rivera",
    "updated": "2026-09-27T17:25:00Z",
    "description": "First channel partners in the UAE and Saudi Arabia. Needs reseller paper before anything can be signed.",
    "vaults": [],
    "playbooks": [],
    "requests": [
      "REQ-142"
    ],
    "chats": []
  },
  {
    "id": "trellis-expansion",
    "name": "Trellis — 120-seat expansion",
    "kind": "Negotiation",
    "status": "closed",
    "lead": "Grace Coleman",
    "updated": "2026-09-26T09:20:00Z",
    "description": "Expansion order on existing terms. Signed 26 September.",
    "vaults": [],
    "playbooks": [
      "saas"
    ],
    "requests": [
      "REQ-143"
    ],
    "chats": []
  }
]
