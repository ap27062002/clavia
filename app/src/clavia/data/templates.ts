// Templates, ported from src/modules-data.js (the seeded templates) and
// src/modules.js (templatePage, templateList). Our paper, with its blanks
// named: a template opens as the document itself beside its fields.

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

const fld = (key: string, label: string, hint: string): TemplateField => ({ key, label, hint })

export const SEED_TEMPLATES: Template[] = [
  {
    id: 'mutual-nda', name: 'Mutual NDA', kind: 'Agreement', status: 'live', owner: 'Roger Bennett', updated: '2026-09-24', used: 48, version: 4,
    description: 'Two-way confidentiality for early commercial talks.',
    fields: [
      fld('counterparty', 'Counterparty', 'Northwind Ltd'),
      fld('counterparty_address', 'Counterparty address', '14 Calder Street, Leeds'),
      fld('effective_date', 'Effective date', '6 October 2026'),
      fld('purpose', 'Purpose', 'evaluating a commercial partnership'),
      fld('term_years', 'Confidentiality period', 'three years'),
      fld('governing_law', 'Governing law', 'England and Wales'),
      fld('signatory', 'Our signatory', 'Roger Bennett, General Counsel'),
    ],
    body: [
      { p: 'This Mutual Non-Disclosure Agreement is made on {{effective_date}} between us and {{counterparty}}, of {{counterparty_address}} (each a “party”).' },
      { h: 'Purpose' },
      { p: 'The parties wish to share confidential information with each other for the purpose of {{purpose}} (the “Purpose”), and agree to protect it on the terms below.' },
      { h: 'Confidential Information' },
      { p: 'Confidential Information means any information disclosed by one party to the other, in any form, that is marked confidential or that a reasonable person would understand to be confidential.' },
      { h: 'Obligations' },
      { p: 'Each party will use the other’s Confidential Information only for the Purpose, and will disclose it only to employees and advisers who need to know it.' },
      { h: 'Term' },
      { p: 'The obligations of confidentiality continue for {{term_years}} from each disclosure.' },
      { h: 'Governing Law' },
      { p: 'This Agreement is governed by the laws of {{governing_law}}, and the courts there have exclusive jurisdiction.' },
      { p: 'Signed for us by {{signatory}}, and for {{counterparty}} by its authorised signatory.' },
    ],
  },
  {
    id: 'one-way-nda', name: 'One-way NDA', kind: 'Agreement', status: 'live', owner: 'Roger Bennett', updated: '2026-09-02', used: 21, version: 2,
    description: 'For when only we are disclosing: demos, diligence, product previews.',
    fields: [
      fld('counterparty', 'Recipient', 'Harbor Retail plc'),
      fld('effective_date', 'Effective date', '6 October 2026'),
      fld('purpose', 'Purpose', 'assessing our platform for a pilot'),
      fld('term_years', 'Confidentiality period', 'five years'),
      fld('governing_law', 'Governing law', 'Delaware'),
    ],
    body: [
      { p: 'This Non-Disclosure Agreement is made on {{effective_date}} between us (the “Discloser”) and {{counterparty}} (the “Recipient”).' },
      { h: 'Purpose' },
      { p: 'We will share confidential information with the Recipient for the purpose of {{purpose}}.' },
      { h: 'Obligations' },
      { p: 'The Recipient will keep our Confidential Information secret, use it only for the Purpose, and protect it with at least the care it gives its own.' },
      { h: 'Term' },
      { p: 'The Recipient’s obligations continue for {{term_years}} from the Effective date.' },
      { h: 'Governing Law' },
      { p: 'This Agreement is governed by the laws of {{governing_law}}.' },
    ],
  },
  {
    id: 'msa-short', name: 'Master Services Agreement — short form', kind: 'Agreement', status: 'live', owner: 'Roger Bennett', updated: '2026-09-17', used: 34, version: 3,
    description: 'Our paper for deals under £250k a year. Pairs with the Order Form.',
    fields: [
      fld('counterparty', 'Customer', 'Acme Corp'),
      fld('effective_date', 'Effective date', '1 November 2026'),
      fld('initial_term', 'Initial term', '36 months'),
      fld('payment_days', 'Payment days', '30'),
      fld('cap_months', 'Liability cap (months of fees)', '12'),
      fld('governing_law', 'Governing law', 'Delaware'),
    ],
    body: [
      { p: 'This Master Services Agreement is made on {{effective_date}} between us and {{counterparty}} (“Customer”).' },
      { h: 'Services' },
      { p: 'We will provide the services described in each Order Form. Each Order Form forms part of this Agreement.' },
      { h: 'Fees and Payment' },
      { p: 'Customer will pay the fees set out in each Order Form within {{payment_days}} days of invoice.' },
      { h: 'Term and Renewal' },
      { p: 'This Agreement starts on the Effective date and continues for {{initial_term}}.' },
      { h: 'Limitation of Liability' },
      { p: 'Each party’s total liability is limited to the fees paid in the {{cap_months}} months before the claim.' },
      { h: 'Governing Law' },
      { p: 'This Agreement is governed by the laws of {{governing_law}}.' },
    ],
  },
  {
    id: 'dpa', name: 'Data Processing Addendum', kind: 'Addendum', status: 'live', owner: 'Roger Bennett', updated: '2026-08-29', used: 27, version: 2,
    description: 'Attaches to the MSA whenever we process personal data for a customer.',
    fields: [
      fld('counterparty', 'Customer', 'Acme Corp'),
      fld('agreement_date', 'Date of main agreement', '1 November 2026'),
      fld('hosting_region', 'Hosting region', 'the European Union'),
      fld('dpo_contact', 'Our privacy contact', 'privacy@lumen.io'),
    ],
    body: [
      { p: 'This Data Processing Addendum forms part of the agreement between us and {{counterparty}} dated {{agreement_date}}.' },
      { h: 'Roles' },
      { p: 'Customer is the controller of Customer Personal Data and we are its processor.' },
      { h: 'Location and Transfers' },
      { p: 'Customer Personal Data is hosted in {{hosting_region}}.' },
      { h: 'Personal Data Breach' },
      { p: 'We notify Customer without undue delay after becoming aware of a personal data breach. Notices go to {{dpo_contact}}.' },
    ],
  },
  {
    id: 'order-form', name: 'Order Form', kind: 'Order form', status: 'live', owner: 'Grace Coleman', updated: '2026-09-11', used: 63, version: 5,
    description: 'The commercial terms for one purchase under the MSA.',
    fields: [
      fld('counterparty', 'Customer', 'Acme Corp'),
      fld('start_date', 'Start date', '1 November 2026'),
      fld('seats', 'Seats', '450'),
      fld('annual_fee', 'Annual fee', '£324,000'),
      fld('term', 'Subscription term', '36 months'),
    ],
    body: [
      { p: 'This Order Form is made under the Master Services Agreement between us and {{counterparty}}.' },
      { h: 'Subscription' },
      { p: 'Platform subscription for {{seats}} seats, starting on {{start_date}} for a term of {{term}}.' },
      { h: 'Fees' },
      { p: 'The annual fee is {{annual_fee}}, invoiced annually in advance.' },
    ],
  },
  {
    id: 'non-renewal', name: 'Notice of Non-renewal', kind: 'Letter', status: 'live', owner: 'Matt Rivera', updated: '2026-08-14', used: 9, version: 1,
    description: 'Stops a supplier contract renewing automatically.',
    fields: [
      fld('counterparty', 'Supplier', 'Brightline Hosting Ltd'),
      fld('agreement_name', 'Agreement', 'Master Agreement dated 14 January 2024'),
      fld('notice_clause', 'Notice clause', 'clause 12.2'),
      fld('end_date', 'Last day of term', '14 January 2027'),
      fld('signatory', 'Signed by', 'Matt Rivera, Head of Legal Ops'),
    ],
    body: [
      { p: 'To {{counterparty}}' },
      { h: 'Notice of Non-renewal' },
      { p: 'We refer to the {{agreement_name}} between us (the “Agreement”).' },
      { p: 'Under {{notice_clause}} of the Agreement, we give notice that we do not wish the Agreement to renew. It will end on {{end_date}}.' },
      { p: 'Yours faithfully,' },
      { p: '{{signatory}}' },
    ],
  },
  {
    id: 'reseller', name: 'Reseller Agreement', kind: 'Agreement', status: 'draft', owner: 'Matt Rivera', updated: '2026-09-27', used: 0, version: 1,
    description: 'In progress: our paper for channel partners in new regions.',
    fields: [
      fld('counterparty', 'Reseller', 'Gulf Systems LLC'),
      fld('territory', 'Territory', 'the United Arab Emirates and Saudi Arabia'),
      fld('term', 'Term', '24 months'),
      fld('discount', 'Reseller discount', '25%'),
    ],
    body: [
      { p: 'This Reseller Agreement is made between us and {{counterparty}} (“Reseller”).' },
      { h: 'Appointment' },
      { p: 'We appoint Reseller as a non-exclusive reseller of our platform in {{territory}} for a term of {{term}}.' },
      { h: 'Pricing' },
      { p: 'Reseller buys at a discount of {{discount}} from our list price.' },
    ],
  },
]
