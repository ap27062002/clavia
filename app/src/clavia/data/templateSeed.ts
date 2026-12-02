// The seed templates' own rows (made-up paper and people), migrated from the Clavia reference app's
// MX_SEED.templates into the book's shape (prd/part-3-templates/legal-template/00-about.md, section 2).
// `_published` is how many versions the seed builds for a Published row; templates.ts reads it.
import type { SeedRow } from '@/clavia/data/templates'

export const SEED_ROWS: SeedRow[] = [
  {
    "id": "mutual-nda",
    "name": "Mutual NDA",
    "status": "published",
    "type": "mutual_nda",
    "language": "English",
    "jurisdiction": "United Kingdom — England and Wales",
    "placeholderStyle": "square",
    "owner": "u-roger",
    "createdOn": "2026-03-02T09:00:00Z",
    "lastUpdated": "2026-09-24T12:10:00Z",
    "description": "Two-way confidentiality for early commercial talks.",
    "fields": [
      {
        "key": "counterparty",
        "name": "Counterparty",
        "example": "Northwind Ltd"
      },
      {
        "key": "counterparty_address",
        "name": "Counterparty address",
        "example": "14 Calder Street, Leeds"
      },
      {
        "key": "effective_date",
        "name": "Effective date",
        "example": "6 October 2026"
      },
      {
        "key": "purpose",
        "name": "Purpose",
        "example": "evaluating a commercial partnership"
      },
      {
        "key": "term_years",
        "name": "Confidentiality period",
        "example": "three years"
      },
      {
        "key": "governing_law",
        "name": "Governing law",
        "example": "England and Wales"
      },
      {
        "key": "signatory",
        "name": "Our signatory",
        "example": "Roger Bennett, General Counsel"
      }
    ],
    "blocks": [
      {
        "id": "b1",
        "p": "This Mutual Non-Disclosure Agreement is made on {{effective_date}} between us and {{counterparty}}, of {{counterparty_address}} (each a “party”)."
      },
      {
        "id": "b2",
        "h": "Purpose"
      },
      {
        "id": "b3",
        "p": "The parties wish to share confidential information with each other for the purpose of {{purpose}} (the “Purpose”), and agree to protect it on the terms below."
      },
      {
        "id": "b4",
        "h": "Confidential Information"
      },
      {
        "id": "b5",
        "p": "Confidential Information means any information disclosed by one party to the other, in any form, that is marked confidential or that a reasonable person would understand to be confidential."
      },
      {
        "id": "b6",
        "p": "It does not include information that is public, was already known to the recipient, is independently developed, or is lawfully received from a third party without restriction."
      },
      {
        "id": "b7",
        "h": "Obligations"
      },
      {
        "id": "b8",
        "p": "Each party will use the other’s Confidential Information only for the Purpose, and will disclose it only to employees and advisers who need to know it and are bound by obligations at least as protective as these."
      },
      {
        "id": "b9",
        "h": "Term"
      },
      {
        "id": "b10",
        "p": "This Agreement applies to information disclosed during the twelve months after the Effective date. The obligations of confidentiality continue for {{term_years}} from each disclosure."
      },
      {
        "id": "b11",
        "h": "Return of Information"
      },
      {
        "id": "b12",
        "p": "On request, each party will return or destroy the other’s Confidential Information, and may keep one copy where the law requires it."
      },
      {
        "id": "b13",
        "h": "Governing Law"
      },
      {
        "id": "b14",
        "p": "This Agreement is governed by the laws of {{governing_law}}, and the courts there have exclusive jurisdiction."
      },
      {
        "id": "b15",
        "p": "Signed for us by {{signatory}}, and for {{counterparty}} by its authorised signatory."
      }
    ],
    "_published": 4
  },
  {
    "id": "one-way-nda",
    "name": "One-way NDA",
    "status": "published",
    "type": "one_way_nda",
    "language": "English",
    "jurisdiction": "United States — Delaware",
    "placeholderStyle": "square",
    "owner": "u-roger",
    "createdOn": "2026-04-11T10:30:00Z",
    "lastUpdated": "2026-09-02T09:45:00Z",
    "description": "For when only we are disclosing: demos, diligence, product previews.",
    "fields": [
      {
        "key": "counterparty",
        "name": "Recipient",
        "example": "Harbor Retail plc"
      },
      {
        "key": "effective_date",
        "name": "Effective date",
        "example": "6 October 2026"
      },
      {
        "key": "purpose",
        "name": "Purpose",
        "example": "assessing our platform for a pilot"
      },
      {
        "key": "term_years",
        "name": "Confidentiality period",
        "example": "five years"
      },
      {
        "key": "governing_law",
        "name": "Governing law",
        "example": "Delaware"
      }
    ],
    "blocks": [
      {
        "id": "b1",
        "p": "This Non-Disclosure Agreement is made on {{effective_date}} between us (the “Discloser”) and {{counterparty}} (the “Recipient”)."
      },
      {
        "id": "b2",
        "h": "Purpose"
      },
      {
        "id": "b3",
        "p": "We will share confidential information with the Recipient for the purpose of {{purpose}}."
      },
      {
        "id": "b4",
        "h": "Obligations"
      },
      {
        "id": "b5",
        "p": "The Recipient will keep our Confidential Information secret, use it only for the Purpose, and protect it with at least the care it gives its own."
      },
      {
        "id": "b6",
        "p": "The Recipient may share it with employees and professional advisers who need to know, and is responsible for what they do with it."
      },
      {
        "id": "b7",
        "h": "Term"
      },
      {
        "id": "b8",
        "p": "The Recipient’s obligations continue for {{term_years}} from the Effective date, and for as long as the information remains a trade secret."
      },
      {
        "id": "b9",
        "h": "No Licence"
      },
      {
        "id": "b10",
        "p": "Nothing here grants the Recipient any right to our intellectual property, or obliges either party to enter into a further agreement."
      },
      {
        "id": "b11",
        "h": "Governing Law"
      },
      {
        "id": "b12",
        "p": "This Agreement is governed by the laws of {{governing_law}}."
      }
    ],
    "_published": 2
  },
  {
    "id": "msa-short",
    "name": "Master Services Agreement — short form",
    "status": "published",
    "type": "msa",
    "language": "English",
    "jurisdiction": "United States — Delaware",
    "placeholderStyle": "square",
    "owner": "u-roger",
    "createdOn": "2026-02-18T14:00:00Z",
    "lastUpdated": "2026-09-17T15:30:00Z",
    "description": "Our paper for deals under £250k a year. Pairs with the Order Form.",
    "fields": [
      {
        "key": "counterparty",
        "name": "Customer",
        "example": "Acme Corp"
      },
      {
        "key": "effective_date",
        "name": "Effective date",
        "example": "1 November 2026"
      },
      {
        "key": "initial_term",
        "name": "Initial term",
        "example": "36 months"
      },
      {
        "key": "payment_days",
        "name": "Payment days",
        "example": "30"
      },
      {
        "key": "cap_months",
        "name": "Liability cap (months of fees)",
        "example": "12"
      },
      {
        "key": "governing_law",
        "name": "Governing law",
        "example": "Delaware"
      }
    ],
    "blocks": [
      {
        "id": "b1",
        "p": "This Master Services Agreement is made on {{effective_date}} between us and {{counterparty}} (“Customer”)."
      },
      {
        "id": "b2",
        "h": "Services"
      },
      {
        "id": "b3",
        "p": "We will provide the services described in each Order Form. Each Order Form forms part of this Agreement."
      },
      {
        "id": "b4",
        "h": "Fees and Payment"
      },
      {
        "id": "b5",
        "p": "Customer will pay the fees set out in each Order Form within {{payment_days}} days of invoice. Fees are invoiced annually in advance."
      },
      {
        "id": "b6",
        "h": "Term and Renewal"
      },
      {
        "id": "b7",
        "p": "This Agreement starts on the Effective date and continues for {{initial_term}}. It then renews for periods of twelve months unless either party gives 30 days’ notice of non-renewal."
      },
      {
        "id": "b8",
        "h": "Termination"
      },
      {
        "id": "b9",
        "p": "Either party may terminate for the other’s material breach that is not cured within 30 days of notice."
      },
      {
        "id": "b10",
        "h": "Limitation of Liability"
      },
      {
        "id": "b11",
        "p": "Each party’s total liability is limited to the fees paid in the {{cap_months}} months before the claim. Neither party is liable for indirect or consequential loss."
      },
      {
        "id": "b12",
        "h": "Governing Law"
      },
      {
        "id": "b13",
        "p": "This Agreement is governed by the laws of {{governing_law}}."
      }
    ],
    "_published": 3
  },
  {
    "id": "dpa",
    "name": "Data Processing Addendum",
    "status": "published",
    "type": "dpa",
    "language": "English",
    "jurisdiction": "European Union",
    "placeholderStyle": "square",
    "owner": "u-roger",
    "createdOn": "2026-05-06T08:45:00Z",
    "lastUpdated": "2026-08-29T11:20:00Z",
    "description": "Attaches to the MSA whenever we process personal data for a customer.",
    "fields": [
      {
        "key": "counterparty",
        "name": "Customer",
        "example": "Acme Corp"
      },
      {
        "key": "agreement_date",
        "name": "Date of main agreement",
        "example": "1 November 2026"
      },
      {
        "key": "hosting_region",
        "name": "Hosting region",
        "example": "the European Union"
      },
      {
        "key": "dpo_contact",
        "name": "Our privacy contact",
        "example": "privacy@clavia.app"
      }
    ],
    "blocks": [
      {
        "id": "b1",
        "p": "This Data Processing Addendum forms part of the agreement between us and {{counterparty}} dated {{agreement_date}}."
      },
      {
        "id": "b2",
        "h": "Roles"
      },
      {
        "id": "b3",
        "p": "Customer is the controller of Customer Personal Data and we are its processor. We process it only on Customer’s documented instructions."
      },
      {
        "id": "b4",
        "h": "Security"
      },
      {
        "id": "b5",
        "p": "We maintain the technical and organisational measures in our Security Annex, and may update them provided the overall level of protection does not go down."
      },
      {
        "id": "b6",
        "h": "Subprocessors"
      },
      {
        "id": "b7",
        "p": "Customer authorises our subprocessors as listed on our website. We give 30 days’ notice of a new one, and Customer may object on reasonable data protection grounds."
      },
      {
        "id": "b8",
        "h": "Location and Transfers"
      },
      {
        "id": "b9",
        "p": "Customer Personal Data is hosted in {{hosting_region}}. Transfers outside it are made under the Standard Contractual Clauses."
      },
      {
        "id": "b10",
        "h": "Personal Data Breach"
      },
      {
        "id": "b11",
        "p": "We notify Customer without undue delay after becoming aware of a personal data breach. Notices and questions go to {{dpo_contact}}."
      }
    ],
    "_published": 2
  },
  {
    "id": "order-form",
    "name": "Order Form",
    "status": "published",
    "type": "order_form",
    "language": "English",
    "jurisdiction": "United Kingdom — England and Wales",
    "placeholderStyle": "double",
    "owner": "u-grace",
    "createdOn": "2026-01-22T11:15:00Z",
    "lastUpdated": "2026-09-11T10:05:00Z",
    "description": "The commercial terms for one purchase under the MSA.",
    "fields": [
      {
        "key": "counterparty",
        "name": "Customer",
        "example": "Acme Corp"
      },
      {
        "key": "start_date",
        "name": "Start date",
        "example": "1 November 2026"
      },
      {
        "key": "seats",
        "name": "Seats",
        "example": "450"
      },
      {
        "key": "annual_fee",
        "name": "Annual fee",
        "example": "£324,000"
      },
      {
        "key": "term",
        "name": "Subscription term",
        "example": "36 months"
      }
    ],
    "blocks": [
      {
        "id": "b1",
        "p": "This Order Form is made under the Master Services Agreement between us and {{counterparty}}."
      },
      {
        "id": "b2",
        "h": "Subscription"
      },
      {
        "id": "b3",
        "p": "Platform subscription for {{seats}} seats, starting on {{start_date}} for a term of {{term}}."
      },
      {
        "id": "b4",
        "h": "Fees"
      },
      {
        "id": "b5",
        "p": "The annual fee is {{annual_fee}}, invoiced annually in advance. Additional seats are charged at the same rate, pro rata."
      },
      {
        "id": "b6",
        "h": "Order of Precedence"
      },
      {
        "id": "b7",
        "p": "If this Order Form conflicts with the Master Services Agreement, this Order Form prevails for this purchase only."
      }
    ],
    "_published": 5
  },
  {
    "id": "non-renewal",
    "name": "Notice of Non-renewal",
    "status": "published",
    "type": "notice_of_non_renewal",
    "language": "English",
    "jurisdiction": "",
    "placeholderStyle": "square",
    "owner": "u-matt",
    "createdOn": "2026-06-30T16:20:00Z",
    "lastUpdated": "2026-08-14T16:00:00Z",
    "description": "Stops a supplier contract renewing automatically.",
    "fields": [
      {
        "key": "counterparty",
        "name": "Supplier",
        "example": "Brightline Hosting Ltd"
      },
      {
        "key": "agreement_name",
        "name": "Agreement",
        "example": "Master Agreement dated 14 January 2024"
      },
      {
        "key": "notice_clause",
        "name": "Notice clause",
        "example": "clause 12.2"
      },
      {
        "key": "end_date",
        "name": "Last day of term",
        "example": "14 January 2027"
      },
      {
        "key": "signatory",
        "name": "Signed by",
        "example": "Matt Rivera, Head of Procurement"
      }
    ],
    "blocks": [
      {
        "id": "b1",
        "p": "To {{counterparty}}"
      },
      {
        "id": "b2",
        "h": "Notice of Non-renewal"
      },
      {
        "id": "b3",
        "p": "We refer to the {{agreement_name}} between us (the “Agreement”)."
      },
      {
        "id": "b4",
        "p": "Under {{notice_clause}} of the Agreement, we give notice that we do not wish the Agreement to renew. It will end on {{end_date}}."
      },
      {
        "id": "b5",
        "p": "Please confirm receipt of this notice, and tell us how you will return or delete our data when the Agreement ends."
      },
      {
        "id": "b6",
        "p": "Yours faithfully,"
      },
      {
        "id": "b7",
        "p": "{{signatory}}"
      }
    ],
    "_published": 1
  },
  {
    "id": "reseller",
    "name": "Reseller Agreement",
    "status": "draft",
    "type": "other",
    "language": "English",
    "jurisdiction": "",
    "placeholderStyle": "square",
    "owner": "u-matt",
    "createdOn": "2026-09-20T13:00:00Z",
    "lastUpdated": "2026-09-27T17:25:00Z",
    "description": "In progress: our paper for channel partners in new regions.",
    "fields": [
      {
        "key": "counterparty",
        "name": "Reseller",
        "example": "Gulf Systems LLC"
      },
      {
        "key": "territory",
        "name": "Territory",
        "example": "the United Arab Emirates and Saudi Arabia"
      },
      {
        "key": "term",
        "name": "Term",
        "example": "24 months"
      },
      {
        "key": "discount",
        "name": "Reseller discount",
        "example": "25%"
      }
    ],
    "blocks": [
      {
        "id": "b1",
        "p": "This Reseller Agreement is made between us and {{counterparty}} (“Reseller”)."
      },
      {
        "id": "b2",
        "h": "Appointment"
      },
      {
        "id": "b3",
        "p": "We appoint Reseller as a non-exclusive reseller of our platform in {{territory}} for a term of {{term}}."
      },
      {
        "id": "b4",
        "h": "Pricing"
      },
      {
        "id": "b5",
        "p": "Reseller buys at a discount of {{discount}} from our list price, and sets its own prices to end customers."
      },
      {
        "id": "b6",
        "h": "End Customer Terms"
      },
      {
        "id": "b7",
        "p": "Reseller will make sure each end customer accepts our standard terms before it is given access."
      }
    ],
    "_published": 0
  }
]
