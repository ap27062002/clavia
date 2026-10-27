// Templates, generated from src/modules-data.js (MX_SEED.templates) in the Clavia
// reference app. Our paper, with its blanks named: a body of headings and
// paragraphs where {{key}} is a blank, and the fields that name each blank.

export interface TemplateField {
  key: string
  label: string
  hint: string
}

export type TemplateBlock = { h: string } | { p: string }

export interface Template {
  id: string
  name: string
  kind: 'Agreement' | 'Addendum' | 'Order form' | 'Letter'
  status: 'live' | 'draft'
  owner: string
  updated: string
  used: number
  version: number
  description: string
  fields: TemplateField[]
  body: TemplateBlock[]
}

export const SEED_TEMPLATES: Template[] = [
  {
    "id": "mutual-nda",
    "name": "Mutual NDA",
    "kind": "Agreement",
    "status": "live",
    "owner": "Roger Bennett",
    "updated": "2026-09-24T12:10:00Z",
    "used": 48,
    "version": 4,
    "description": "Two-way confidentiality for early commercial talks.",
    "fields": [
      {
        "key": "counterparty",
        "label": "Counterparty",
        "hint": "Northwind Ltd"
      },
      {
        "key": "counterparty_address",
        "label": "Counterparty address",
        "hint": "14 Calder Street, Leeds"
      },
      {
        "key": "effective_date",
        "label": "Effective date",
        "hint": "6 October 2026"
      },
      {
        "key": "purpose",
        "label": "Purpose",
        "hint": "evaluating a commercial partnership"
      },
      {
        "key": "term_years",
        "label": "Confidentiality period",
        "hint": "three years"
      },
      {
        "key": "governing_law",
        "label": "Governing law",
        "hint": "England and Wales"
      },
      {
        "key": "signatory",
        "label": "Our signatory",
        "hint": "Roger Bennett, General Counsel"
      }
    ],
    "body": [
      {
        "p": "This Mutual Non-Disclosure Agreement is made on {{effective_date}} between us and {{counterparty}}, of {{counterparty_address}} (each a “party”)."
      },
      {
        "h": "Purpose"
      },
      {
        "p": "The parties wish to share confidential information with each other for the purpose of {{purpose}} (the “Purpose”), and agree to protect it on the terms below."
      },
      {
        "h": "Confidential Information"
      },
      {
        "p": "Confidential Information means any information disclosed by one party to the other, in any form, that is marked confidential or that a reasonable person would understand to be confidential."
      },
      {
        "p": "It does not include information that is public, was already known to the recipient, is independently developed, or is lawfully received from a third party without restriction."
      },
      {
        "h": "Obligations"
      },
      {
        "p": "Each party will use the other’s Confidential Information only for the Purpose, and will disclose it only to employees and advisers who need to know it and are bound by obligations at least as protective as these."
      },
      {
        "h": "Term"
      },
      {
        "p": "This Agreement applies to information disclosed during the twelve months after the Effective date. The obligations of confidentiality continue for {{term_years}} from each disclosure."
      },
      {
        "h": "Return of Information"
      },
      {
        "p": "On request, each party will return or destroy the other’s Confidential Information, and may keep one copy where the law requires it."
      },
      {
        "h": "Governing Law"
      },
      {
        "p": "This Agreement is governed by the laws of {{governing_law}}, and the courts there have exclusive jurisdiction."
      },
      {
        "p": "Signed for us by {{signatory}}, and for {{counterparty}} by its authorised signatory."
      }
    ]
  },
  {
    "id": "one-way-nda",
    "name": "One-way NDA",
    "kind": "Agreement",
    "status": "live",
    "owner": "Roger Bennett",
    "updated": "2026-09-02T09:45:00Z",
    "used": 21,
    "version": 2,
    "description": "For when only we are disclosing: demos, diligence, product previews.",
    "fields": [
      {
        "key": "counterparty",
        "label": "Recipient",
        "hint": "Harbor Retail plc"
      },
      {
        "key": "effective_date",
        "label": "Effective date",
        "hint": "6 October 2026"
      },
      {
        "key": "purpose",
        "label": "Purpose",
        "hint": "assessing our platform for a pilot"
      },
      {
        "key": "term_years",
        "label": "Confidentiality period",
        "hint": "five years"
      },
      {
        "key": "governing_law",
        "label": "Governing law",
        "hint": "Delaware"
      }
    ],
    "body": [
      {
        "p": "This Non-Disclosure Agreement is made on {{effective_date}} between us (the “Discloser”) and {{counterparty}} (the “Recipient”)."
      },
      {
        "h": "Purpose"
      },
      {
        "p": "We will share confidential information with the Recipient for the purpose of {{purpose}}."
      },
      {
        "h": "Obligations"
      },
      {
        "p": "The Recipient will keep our Confidential Information secret, use it only for the Purpose, and protect it with at least the care it gives its own."
      },
      {
        "p": "The Recipient may share it with employees and professional advisers who need to know, and is responsible for what they do with it."
      },
      {
        "h": "Term"
      },
      {
        "p": "The Recipient’s obligations continue for {{term_years}} from the Effective date, and for as long as the information remains a trade secret."
      },
      {
        "h": "No Licence"
      },
      {
        "p": "Nothing here grants the Recipient any right to our intellectual property, or obliges either party to enter into a further agreement."
      },
      {
        "h": "Governing Law"
      },
      {
        "p": "This Agreement is governed by the laws of {{governing_law}}."
      }
    ]
  },
  {
    "id": "msa-short",
    "name": "Master Services Agreement — short form",
    "kind": "Agreement",
    "status": "live",
    "owner": "Roger Bennett",
    "updated": "2026-09-17T15:30:00Z",
    "used": 34,
    "version": 3,
    "description": "Our paper for deals under £250k a year. Pairs with the Order Form.",
    "fields": [
      {
        "key": "counterparty",
        "label": "Customer",
        "hint": "Acme Corp"
      },
      {
        "key": "effective_date",
        "label": "Effective date",
        "hint": "1 November 2026"
      },
      {
        "key": "initial_term",
        "label": "Initial term",
        "hint": "36 months"
      },
      {
        "key": "payment_days",
        "label": "Payment days",
        "hint": "30"
      },
      {
        "key": "cap_months",
        "label": "Liability cap (months of fees)",
        "hint": "12"
      },
      {
        "key": "governing_law",
        "label": "Governing law",
        "hint": "Delaware"
      }
    ],
    "body": [
      {
        "p": "This Master Services Agreement is made on {{effective_date}} between us and {{counterparty}} (“Customer”)."
      },
      {
        "h": "Services"
      },
      {
        "p": "We will provide the services described in each Order Form. Each Order Form forms part of this Agreement."
      },
      {
        "h": "Fees and Payment"
      },
      {
        "p": "Customer will pay the fees set out in each Order Form within {{payment_days}} days of invoice. Fees are invoiced annually in advance."
      },
      {
        "h": "Term and Renewal"
      },
      {
        "p": "This Agreement starts on the Effective date and continues for {{initial_term}}. It then renews for periods of twelve months unless either party gives 30 days’ notice of non-renewal."
      },
      {
        "h": "Termination"
      },
      {
        "p": "Either party may terminate for the other’s material breach that is not cured within 30 days of notice."
      },
      {
        "h": "Limitation of Liability"
      },
      {
        "p": "Each party’s total liability is limited to the fees paid in the {{cap_months}} months before the claim. Neither party is liable for indirect or consequential loss."
      },
      {
        "h": "Governing Law"
      },
      {
        "p": "This Agreement is governed by the laws of {{governing_law}}."
      }
    ]
  },
  {
    "id": "dpa",
    "name": "Data Processing Addendum",
    "kind": "Addendum",
    "status": "live",
    "owner": "Roger Bennett",
    "updated": "2026-08-29T11:20:00Z",
    "used": 27,
    "version": 2,
    "description": "Attaches to the MSA whenever we process personal data for a customer.",
    "fields": [
      {
        "key": "counterparty",
        "label": "Customer",
        "hint": "Acme Corp"
      },
      {
        "key": "agreement_date",
        "label": "Date of main agreement",
        "hint": "1 November 2026"
      },
      {
        "key": "hosting_region",
        "label": "Hosting region",
        "hint": "the European Union"
      },
      {
        "key": "dpo_contact",
        "label": "Our privacy contact",
        "hint": "privacy@clavia.app"
      }
    ],
    "body": [
      {
        "p": "This Data Processing Addendum forms part of the agreement between us and {{counterparty}} dated {{agreement_date}}."
      },
      {
        "h": "Roles"
      },
      {
        "p": "Customer is the controller of Customer Personal Data and we are its processor. We process it only on Customer’s documented instructions."
      },
      {
        "h": "Security"
      },
      {
        "p": "We maintain the technical and organisational measures in our Security Annex, and may update them provided the overall level of protection does not go down."
      },
      {
        "h": "Subprocessors"
      },
      {
        "p": "Customer authorises our subprocessors as listed on our website. We give 30 days’ notice of a new one, and Customer may object on reasonable data protection grounds."
      },
      {
        "h": "Location and Transfers"
      },
      {
        "p": "Customer Personal Data is hosted in {{hosting_region}}. Transfers outside it are made under the Standard Contractual Clauses."
      },
      {
        "h": "Personal Data Breach"
      },
      {
        "p": "We notify Customer without undue delay after becoming aware of a personal data breach. Notices and questions go to {{dpo_contact}}."
      }
    ]
  },
  {
    "id": "order-form",
    "name": "Order Form",
    "kind": "Order form",
    "status": "live",
    "owner": "Grace Coleman",
    "updated": "2026-09-11T10:05:00Z",
    "used": 63,
    "version": 5,
    "description": "The commercial terms for one purchase under the MSA.",
    "fields": [
      {
        "key": "counterparty",
        "label": "Customer",
        "hint": "Acme Corp"
      },
      {
        "key": "start_date",
        "label": "Start date",
        "hint": "1 November 2026"
      },
      {
        "key": "seats",
        "label": "Seats",
        "hint": "450"
      },
      {
        "key": "annual_fee",
        "label": "Annual fee",
        "hint": "£324,000"
      },
      {
        "key": "term",
        "label": "Subscription term",
        "hint": "36 months"
      }
    ],
    "body": [
      {
        "p": "This Order Form is made under the Master Services Agreement between us and {{counterparty}}."
      },
      {
        "h": "Subscription"
      },
      {
        "p": "Platform subscription for {{seats}} seats, starting on {{start_date}} for a term of {{term}}."
      },
      {
        "h": "Fees"
      },
      {
        "p": "The annual fee is {{annual_fee}}, invoiced annually in advance. Additional seats are charged at the same rate, pro rata."
      },
      {
        "h": "Order of Precedence"
      },
      {
        "p": "If this Order Form conflicts with the Master Services Agreement, this Order Form prevails for this purchase only."
      }
    ]
  },
  {
    "id": "non-renewal",
    "name": "Notice of Non-renewal",
    "kind": "Letter",
    "status": "live",
    "owner": "Matt Rivera",
    "updated": "2026-08-14T16:00:00Z",
    "used": 9,
    "version": 1,
    "description": "Stops a supplier contract renewing automatically.",
    "fields": [
      {
        "key": "counterparty",
        "label": "Supplier",
        "hint": "Brightline Hosting Ltd"
      },
      {
        "key": "agreement_name",
        "label": "Agreement",
        "hint": "Master Agreement dated 14 January 2024"
      },
      {
        "key": "notice_clause",
        "label": "Notice clause",
        "hint": "clause 12.2"
      },
      {
        "key": "end_date",
        "label": "Last day of term",
        "hint": "14 January 2027"
      },
      {
        "key": "signatory",
        "label": "Signed by",
        "hint": "Matt Rivera, Head of Procurement"
      }
    ],
    "body": [
      {
        "p": "To {{counterparty}}"
      },
      {
        "h": "Notice of Non-renewal"
      },
      {
        "p": "We refer to the {{agreement_name}} between us (the “Agreement”)."
      },
      {
        "p": "Under {{notice_clause}} of the Agreement, we give notice that we do not wish the Agreement to renew. It will end on {{end_date}}."
      },
      {
        "p": "Please confirm receipt of this notice, and tell us how you will return or delete our data when the Agreement ends."
      },
      {
        "p": "Yours faithfully,"
      },
      {
        "p": "{{signatory}}"
      }
    ]
  },
  {
    "id": "reseller",
    "name": "Reseller Agreement",
    "kind": "Agreement",
    "status": "draft",
    "owner": "Matt Rivera",
    "updated": "2026-09-27T17:25:00Z",
    "used": 0,
    "version": 1,
    "description": "In progress: our paper for channel partners in new regions.",
    "fields": [
      {
        "key": "counterparty",
        "label": "Reseller",
        "hint": "Gulf Systems LLC"
      },
      {
        "key": "territory",
        "label": "Territory",
        "hint": "the United Arab Emirates and Saudi Arabia"
      },
      {
        "key": "term",
        "label": "Term",
        "hint": "24 months"
      },
      {
        "key": "discount",
        "label": "Reseller discount",
        "hint": "25%"
      }
    ],
    "body": [
      {
        "p": "This Reseller Agreement is made between us and {{counterparty}} (“Reseller”)."
      },
      {
        "h": "Appointment"
      },
      {
        "p": "We appoint Reseller as a non-exclusive reseller of our platform in {{territory}} for a term of {{term}}."
      },
      {
        "h": "Pricing"
      },
      {
        "p": "Reseller buys at a discount of {{discount}} from our list price, and sets its own prices to end customers."
      },
      {
        "h": "End Customer Terms"
      },
      {
        "p": "Reseller will make sure each end customer accepts our standard terms before it is given access."
      }
    ]
  }
]
