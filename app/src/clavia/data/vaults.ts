// Vaults, generated from src/modules-data.js (MX_SEED.vaults) in the Clavia
// reference app. A vault is a set of files kept together: uploaded here, or
// connected from a document system (iManage, SharePoint, Box, Google Drive).

export type VaultSource = 'upload' | 'imanage' | 'sharepoint' | 'box' | 'drive'

export interface VaultFile {
  id: string
  name: string
  kind: string
  size: string
  by: string
  added: string
  summary: string
  facts: Record<string, string> | null
}

export interface Vault {
  id: string
  name: string
  source: VaultSource
  where?: string
  owner: string
  updated: string
  description: string
  files: VaultFile[]
}

export const SEED_VAULTS: Vault[] = [
  {
    "id": "acme-msa",
    "name": "Acme Corp — MSA negotiation",
    "source": "upload",
    "owner": "Roger Bennett",
    "updated": "2026-10-01T16:20:00Z",
    "description": "Everything exchanged with Acme since the first draft: our paper, their redlines, and the emails around them.",
    "files": [
      {
        "id": "f1",
        "name": "Acme redline – MSA v3.docx",
        "kind": "Agreement",
        "size": "27 pages",
        "by": "Grace Coleman",
        "added": "2026-10-01T10:00:00Z",
        "summary": "Acme’s third turn of our Master Services Agreement. They accept the security schedule and move on liability, termination and governing law.",
        "facts": {
          "Counterparty": "Acme Corp",
          "Liability cap": "3× annual fees (was 12 months)",
          "Termination": "For convenience on 30 days’ notice",
          "Governing law": "New York",
          "Term": "36 months"
        }
      },
      {
        "id": "f2",
        "name": "RE: liability cap – Acme counter.msg",
        "kind": "Correspondence",
        "size": "4 messages",
        "by": "Grace Coleman",
        "added": "2026-09-29T10:00:00Z",
        "summary": "Acme’s procurement lead explains the ask for a higher cap: their internal policy for vendors that process customer data. Open to a separate cap for data breaches.",
        "facts": {
          "From": "Dana Whitlock, Acme Procurement",
          "Asks": "Higher cap for data protection claims",
          "Tone": "Constructive — offers a super-cap"
        }
      },
      {
        "id": "f3",
        "name": "Acme redline – MSA v2.docx",
        "kind": "Agreement",
        "size": "26 pages",
        "by": "Grace Coleman",
        "added": "2026-09-18T10:00:00Z",
        "summary": "Second turn. Mostly drafting changes; first appearance of the termination-for-convenience request.",
        "facts": {
          "Counterparty": "Acme Corp",
          "Liability cap": "24 months of fees",
          "Termination": "For convenience on 90 days’ notice",
          "Governing law": "Delaware"
        }
      },
      {
        "id": "f4",
        "name": "Call notes – 24 Sep.docx",
        "kind": "Correspondence",
        "size": "2 pages",
        "by": "Roger Bennett",
        "added": "2026-09-24T10:00:00Z",
        "summary": "Notes from the call with Acme legal. They will not sign without some right to exit early; price holds if we agree a 36-month term.",
        "facts": null
      },
      {
        "id": "f5",
        "name": "Master Services Agreement – our paper v1.docx",
        "kind": "Agreement",
        "size": "24 pages",
        "by": "Roger Bennett",
        "added": "2026-09-12T10:00:00Z",
        "summary": "Our standard Master Services Agreement as first sent to Acme, with the platform order form attached.",
        "facts": {
          "Counterparty": "Acme Corp",
          "Liability cap": "12 months of fees",
          "Termination": "For material breach only",
          "Governing law": "Delaware",
          "Term": "36 months"
        }
      },
      {
        "id": "f6",
        "name": "Order Form – Platform subscription.pdf",
        "kind": "Order form",
        "size": "4 pages",
        "by": "Grace Coleman",
        "added": "2026-09-12T10:00:00Z",
        "summary": "The commercial terms: 450 seats, a 36-month term, fees invoiced annually in advance.",
        "facts": {
          "Seats": "450",
          "Term": "36 months",
          "Fees": "Invoiced annually in advance",
          "Payment": "Net 30"
        }
      },
      {
        "id": "f7",
        "name": "Data Processing Addendum – Acme.docx",
        "kind": "Addendum",
        "size": "11 pages",
        "by": "Roger Bennett",
        "added": "2026-09-12T10:00:00Z",
        "summary": "Our Data Processing Addendum, unchanged from the standard except for Acme’s named subprocessor contact.",
        "facts": {
          "Role": "We are the processor",
          "Transfers": "Standard Contractual Clauses",
          "Breach notice": "Without undue delay"
        }
      },
      {
        "id": "f8",
        "name": "Security questionnaire – responses.xlsx",
        "kind": "Other",
        "size": "3 sheets",
        "by": "Matt Rivera",
        "added": "2026-09-15T10:00:00Z",
        "summary": "Answers to Acme’s 142-question security questionnaire. Seven answers are marked for follow-up.",
        "facts": null
      }
    ]
  },
  {
    "id": "suppliers-2026",
    "name": "Supplier agreements 2026",
    "source": "imanage",
    "where": "Workspaces · Procurement",
    "owner": "Matt Rivera",
    "updated": "2026-09-30T11:05:00Z",
    "description": "Signed supplier paper for this year, and the renewals coming up in the next two quarters.",
    "files": [
      {
        "id": "f9",
        "name": "Ironclad Logistics – Supplier Agreement (signed).pdf",
        "kind": "Agreement",
        "size": "18 pages",
        "by": "Matt Rivera",
        "added": "2026-09-30T10:00:00Z",
        "summary": "Signed on our supplier paper with one concession: payment in 45 days rather than 60.",
        "facts": {
          "Counterparty": "Ironclad Logistics",
          "Payment": "Net 45",
          "Term": "24 months",
          "Governing law": "England and Wales"
        }
      },
      {
        "id": "f10",
        "name": "Brightline Hosting – Master Agreement.pdf",
        "kind": "Agreement",
        "size": "31 pages",
        "by": "Matt Rivera",
        "added": "2026-09-22T10:00:00Z",
        "summary": "Hosting agreement on Brightline’s paper. Renews automatically for 12 months unless we give 90 days’ notice.",
        "facts": {
          "Counterparty": "Brightline Hosting",
          "Renewal": "Automatic, 12 months",
          "Notice to stop": "90 days before 14 January 2027",
          "Liability cap": "12 months of fees"
        }
      },
      {
        "id": "f11",
        "name": "Brightline Hosting – Order #4 (capacity).pdf",
        "kind": "Order form",
        "size": "3 pages",
        "by": "Matt Rivera",
        "added": "2026-09-22T10:00:00Z",
        "summary": "Adds two regions and raises committed spend from January.",
        "facts": {
          "Committed spend": "+18% from January 2027",
          "Regions": "Frankfurt, Singapore"
        }
      },
      {
        "id": "f12",
        "name": "Kestrel Freight – Supplier Agreement.docx",
        "kind": "Agreement",
        "size": "16 pages",
        "by": "Matt Rivera",
        "added": "2026-09-10T10:00:00Z",
        "summary": "In negotiation. Kestrel asks to cap liability at the fees paid in the prior six months.",
        "facts": {
          "Counterparty": "Kestrel Freight",
          "Status": "In negotiation",
          "Liability cap": "6 months of fees (their ask)"
        }
      },
      {
        "id": "f13",
        "name": "Supplier code of conduct 2026.pdf",
        "kind": "Policy",
        "size": "9 pages",
        "by": "Grace Coleman",
        "added": "2026-08-28T10:00:00Z",
        "summary": "The code every supplier signs: anti-bribery, modern slavery, data handling.",
        "facts": null
      },
      {
        "id": "f14",
        "name": "Halden Packaging – Amendment 2.pdf",
        "kind": "Addendum",
        "size": "2 pages",
        "by": "Matt Rivera",
        "added": "2026-08-19T10:00:00Z",
        "summary": "Extends the term by 12 months and fixes prices until June 2027.",
        "facts": {
          "Counterparty": "Halden Packaging",
          "Extends": "To 30 June 2027",
          "Prices": "Fixed for the extension"
        }
      },
      {
        "id": "f15",
        "name": "Halden Packaging – Supply Agreement.pdf",
        "kind": "Agreement",
        "size": "21 pages",
        "by": "Matt Rivera",
        "added": "2026-08-19T10:00:00Z",
        "summary": "The underlying supply agreement, signed 2024.",
        "facts": {
          "Counterparty": "Halden Packaging",
          "Term": "To 30 June 2026 (extended)",
          "Governing law": "England and Wales"
        }
      },
      {
        "id": "f16",
        "name": "Insurance certificates – suppliers Q3.pdf",
        "kind": "Other",
        "size": "12 pages",
        "by": "Matt Rivera",
        "added": "2026-08-04T10:00:00Z",
        "summary": "Certificates of insurance collected from the eight largest suppliers.",
        "facts": null
      },
      {
        "id": "f17",
        "name": "FW: price increase notice – Kestrel.msg",
        "kind": "Correspondence",
        "size": "2 messages",
        "by": "Matt Rivera",
        "added": "2026-09-08T10:00:00Z",
        "summary": "Kestrel gives notice of a 6% increase from November, relying on the price-change clause.",
        "facts": {
          "From": "Kestrel Freight",
          "Increase": "6% from 1 November",
          "Relies_on": "Clause 7.2, price changes"
        }
      }
    ]
  },
  {
    "id": "northwind-dataroom",
    "name": "Northwind acquisition — data room",
    "source": "sharepoint",
    "where": "Corporate Development · Northwind",
    "owner": "Grace Coleman",
    "updated": "2026-09-28T18:40:00Z",
    "description": "Northwind’s material contracts, as disclosed for diligence. Read only: the source of truth stays in SharePoint.",
    "files": [
      {
        "id": "f18",
        "name": "Northwind – Customer MSA (Harbor Retail).pdf",
        "kind": "Agreement",
        "size": "34 pages",
        "by": "Grace Coleman",
        "added": "2026-09-28T10:00:00Z",
        "summary": "Northwind’s largest customer contract. Contains a change-of-control clause: Harbor may terminate within 60 days of an acquisition.",
        "facts": {
          "Counterparty": "Harbor Retail",
          "Change of control": "Customer may terminate within 60 days",
          "Annual value": "£1.9m",
          "Term": "To March 2028"
        }
      },
      {
        "id": "f19",
        "name": "Northwind – Customer MSA (Trellis).pdf",
        "kind": "Agreement",
        "size": "29 pages",
        "by": "Grace Coleman",
        "added": "2026-09-28T10:00:00Z",
        "summary": "Second-largest customer. Assignment needs consent, not to be unreasonably withheld.",
        "facts": {
          "Counterparty": "Trellis",
          "Assignment": "Consent required",
          "Annual value": "£1.1m"
        }
      },
      {
        "id": "f20",
        "name": "Northwind – Office lease (Leeds).pdf",
        "kind": "Agreement",
        "size": "46 pages",
        "by": "Grace Coleman",
        "added": "2026-09-27T10:00:00Z",
        "summary": "Ten-year lease with a break at year five, on six months’ notice.",
        "facts": {
          "Landlord": "Calder Estates",
          "Break": "Year five, six months’ notice",
          "Rent": "£212,000 a year"
        }
      },
      {
        "id": "f21",
        "name": "Northwind – Employee share scheme rules.pdf",
        "kind": "Policy",
        "size": "22 pages",
        "by": "Grace Coleman",
        "added": "2026-09-27T10:00:00Z",
        "summary": "Options vest in full on a change of control.",
        "facts": {
          "Vesting": "Accelerates in full on a sale"
        }
      },
      {
        "id": "f22",
        "name": "Northwind – Open-source licence register.xlsx",
        "kind": "Other",
        "size": "2 sheets",
        "by": "Matt Rivera",
        "added": "2026-09-26T10:00:00Z",
        "summary": "Register of open-source components in the product. Three are under copyleft licences.",
        "facts": null
      },
      {
        "id": "f23",
        "name": "Northwind – Disclosure letter (draft 2).docx",
        "kind": "Correspondence",
        "size": "14 pages",
        "by": "Grace Coleman",
        "added": "2026-09-26T10:00:00Z",
        "summary": "The sellers’ disclosures against the warranties, second draft.",
        "facts": null
      },
      {
        "id": "f24",
        "name": "Northwind – Key supplier agreement (Brightline).pdf",
        "kind": "Agreement",
        "size": "27 pages",
        "by": "Matt Rivera",
        "added": "2026-09-25T10:00:00Z",
        "summary": "Hosting agreement. No change-of-control clause; liability capped at 12 months of fees.",
        "facts": {
          "Counterparty": "Brightline Hosting",
          "Change of control": "None",
          "Liability cap": "12 months of fees"
        }
      }
    ]
  },
  {
    "id": "customer-dpas",
    "name": "Customer DPAs",
    "source": "box",
    "where": "Legal · Privacy",
    "owner": "Roger Bennett",
    "updated": "2026-09-19T09:30:00Z",
    "description": "Every Data Processing Addendum we have signed with a customer, and the ones still open.",
    "files": [
      {
        "id": "f25",
        "name": "Harbor Retail – DPA (customer redline).docx",
        "kind": "Addendum",
        "size": "15 pages",
        "by": "Grace Coleman",
        "added": "2026-09-19T10:00:00Z",
        "summary": "Harbor’s mark-up of our DPA. Asks for a 48-hour breach notice and on-site audits on demand — both outside our playbook.",
        "facts": {
          "Counterparty": "Harbor Retail",
          "Breach notice": "48 hours",
          "Audits": "On site, on demand",
          "Status": "Under review"
        }
      },
      {
        "id": "f26",
        "name": "Trellis – DPA (signed).pdf",
        "kind": "Addendum",
        "size": "11 pages",
        "by": "Roger Bennett",
        "added": "2026-08-30T10:00:00Z",
        "summary": "Signed on our standard terms.",
        "facts": {
          "Counterparty": "Trellis",
          "Breach notice": "Without undue delay",
          "Transfers": "Standard Contractual Clauses"
        }
      },
      {
        "id": "f27",
        "name": "Sentinel Health – DPA (signed).pdf",
        "kind": "Addendum",
        "size": "13 pages",
        "by": "Roger Bennett",
        "added": "2026-08-12T10:00:00Z",
        "summary": "Signed with one change: special category data permitted in named fields.",
        "facts": {
          "Counterparty": "Sentinel Health",
          "Special category data": "Permitted in named fields"
        }
      },
      {
        "id": "f28",
        "name": "Subprocessor list – September 2026.pdf",
        "kind": "Policy",
        "size": "2 pages",
        "by": "Roger Bennett",
        "added": "2026-09-01T10:00:00Z",
        "summary": "The current list of subprocessors, as published.",
        "facts": null
      },
      {
        "id": "f29",
        "name": "Brightpath – DPA (signed).pdf",
        "kind": "Addendum",
        "size": "11 pages",
        "by": "Roger Bennett",
        "added": "2026-07-22T10:00:00Z",
        "summary": "Signed on our standard terms.",
        "facts": {
          "Counterparty": "Brightpath",
          "Breach notice": "Without undue delay"
        }
      }
    ]
  },
  {
    "id": "employment",
    "name": "Employment and HR policies",
    "source": "drive",
    "where": "Shared drives · People",
    "owner": "Grace Coleman",
    "updated": "2026-08-21T14:15:00Z",
    "description": "Contract templates and policies the People team works from.",
    "files": [
      {
        "id": "f30",
        "name": "Employment contract – UK (2026).docx",
        "kind": "Agreement",
        "size": "12 pages",
        "by": "Grace Coleman",
        "added": "2026-08-21T10:00:00Z",
        "summary": "The standard UK employment contract, with the updated notice periods.",
        "facts": {
          "Jurisdiction": "England and Wales",
          "Notice period": "One month, three for senior roles"
        }
      },
      {
        "id": "f31",
        "name": "Contractor agreement – short form.docx",
        "kind": "Agreement",
        "size": "6 pages",
        "by": "Grace Coleman",
        "added": "2026-08-21T10:00:00Z",
        "summary": "For engagements under three months.",
        "facts": null
      },
      {
        "id": "f32",
        "name": "Remote work policy.pdf",
        "kind": "Policy",
        "size": "5 pages",
        "by": "Grace Coleman",
        "added": "2026-07-30T10:00:00Z",
        "summary": "Where people may work from, and for how long, without a tax review.",
        "facts": null
      },
      {
        "id": "f33",
        "name": "Confidentiality and IP assignment.docx",
        "kind": "Agreement",
        "size": "4 pages",
        "by": "Roger Bennett",
        "added": "2026-07-11T10:00:00Z",
        "summary": "Signed by every employee and contractor on joining.",
        "facts": null
      }
    ]
  }
]
