// Playbooks, ported from src/playbooks-data.js (PLAYBOOK_SEED): one clause
// holds three positions and no more (preferred, fallback, walkaway), plus
// the wording to draft with for the first two, grouped into numbered
// sections.

export type PlaybookStatus = 'live' | 'draft' | 'archived'

export interface Clause {
  id: string
  topic: string
  covers: string
  preferred: string
  fallback: string
  walkaway: string
  preferred_language: string
  fallback_language: string
  section: string
}

export interface Playbook {
  id: string
  name: string
  description: string
  status: PlaybookStatus
  owner: string
  updated: string
  version: number
  clauses: Clause[]
}

export const SEED_PLAYBOOKS: Playbook[] = [
  {
    id: 'saas', name: 'SaaS subscription agreement', status: 'live', owner: 'Roger Bennett', updated: '2026-09-22T16:40:00Z', version: 4,
    description: 'A software-as-a-service subscription agreement under which we provide our hosted software to a customer, covering fees, term, warranties, service levels and liability.',
    clauses: [
      { id: 'liability', topic: 'Limitation of liability', section: 'Risk allocation',
        covers: 'Caps on each party’s total liability, exclusions of indirect or consequential damages, and any carve-outs from the cap',
        preferred: 'Mutual cap equal to the fees paid in the 12 months before the claim. Indirect, consequential and lost-profit damages excluded for both parties.',
        fallback: 'Mutual cap of up to 24 months of fees, or a separate higher cap (a super-cap) of up to 2x annual fees for data protection breaches.',
        walkaway: 'Unlimited liability for Provider for any category of claim other than fraud or wilful misconduct, a cap above 24 months of fees, or removal of the exclusion of indirect damages.',
        preferred_language: 'Each party’s total liability will not exceed the fees paid or payable in the twelve (12) months preceding the claim.',
        fallback_language: 'Each party’s total liability will not exceed the fees paid or payable in the twenty-four (24) months preceding the claim, except that Provider’s liability for data protection breaches will not exceed two times (2x) the annual fees.' },
      { id: 'indemnity', topic: 'Indemnification', section: 'Risk allocation',
        covers: 'Who defends and pays for third-party claims, such as intellectual property infringement or data breach claims',
        preferred: 'Provider indemnifies only for third-party claims that the Services infringe intellectual property. Customer indemnifies for claims arising from Customer Data.',
        fallback: 'Provider also indemnifies for third-party claims arising from a security breach caused by Provider, subject to the liability cap.',
        walkaway: 'Provider indemnifies for any breach of the Agreement, for all claims of any kind, or indemnity obligations that are uncapped.',
        preferred_language: 'Provider will defend Customer against third-party claims alleging that the Services infringe a third party’s intellectual property rights.',
        fallback_language: 'Provider will also defend Customer against third-party claims arising from a Security Breach caused by Provider, subject to the Limitation of Liability section.' },
      { id: 'payment', topic: 'Fees and payment', section: 'Commercial terms',
        covers: 'Invoicing, payment deadlines, late fees and billing frequency',
        preferred: 'Fees invoiced annually in advance, payable within 30 days of invoice.',
        fallback: 'Payable within 45 days of invoice, or invoiced quarterly in advance.',
        walkaway: 'Payment terms longer than 60 days, payment in arrears, or payment made conditional on Customer’s acceptance of the Services.',
        preferred_language: 'Fees are invoiced annually in advance and are payable within thirty (30) days of the invoice date.',
        fallback_language: 'Fees are invoiced annually in advance and are payable within forty-five (45) days of the invoice date.' },
      { id: 'renewal', topic: 'Term and renewal', section: 'Commercial terms',
        covers: 'Length of the initial term, automatic renewal, notice of non-renewal and price increases on renewal',
        preferred: '12-month initial term that renews automatically for 12-month periods unless either party gives 30 days’ notice of non-renewal.',
        fallback: 'Automatic renewal with up to 60 days’ notice of non-renewal, or a cap on renewal price increases of up to 7%.',
        walkaway: 'No automatic renewal, or renewal prices frozen with no increase allowed.',
        preferred_language: 'The initial Subscription Term is twelve (12) months, renewing automatically unless either party gives thirty (30) days’ notice of non-renewal.',
        fallback_language: 'This Agreement renews automatically unless either party gives sixty (60) days’ notice of non-renewal. Renewal fees will not increase by more than seven percent (7%).' },
      { id: 'termination', topic: 'Termination', section: 'Commercial terms',
        covers: 'When and how either party may end the agreement early, and any refunds on termination',
        preferred: 'Either party may terminate for the other party’s material breach that is not cured within 30 days of notice. No termination for convenience.',
        fallback: 'Customer may terminate for convenience effective at the end of an annual period, on 60 days’ notice, with no refund of prepaid fees.',
        walkaway: 'Customer may terminate for convenience at any time during a term, or Provider must refund prepaid fees when Customer terminates for convenience.',
        preferred_language: 'Either party may terminate this Agreement if the other party materially breaches it and fails to cure within thirty (30) days of written notice.',
        fallback_language: 'Customer may terminate this Agreement for convenience effective at the end of the then-current annual period by giving Provider at least sixty (60) days’ written notice. Prepaid fees are non-refundable.' },
      { id: 'warranty', topic: 'Warranties', section: 'Service commitments',
        covers: 'Promises about how the Services will perform and disclaimers of implied warranties',
        preferred: 'Provider warrants the Services will perform materially as described in the Documentation. All implied warranties are disclaimed.',
        fallback: 'Provider also warrants it will not materially decrease the overall functionality of the Services during the term.',
        walkaway: 'Warranty that the Services are error-free or uninterrupted, or removal of the disclaimer of implied warranties.',
        preferred_language: 'Provider warrants that the Services will perform materially in accordance with the Documentation.',
        fallback_language: 'Provider also warrants that it will not materially decrease the overall functionality of the Services during the Subscription Term.' },
      { id: 'sla', topic: 'Service levels', section: 'Service commitments',
        covers: 'Uptime commitments, service credits and remedies for service outages',
        preferred: '99.5% monthly uptime. Service credits capped at 10% of monthly fees are Customer’s sole and exclusive remedy for downtime.',
        fallback: '99.9% monthly uptime, or service credits capped at 25% of monthly fees, still as the sole remedy.',
        walkaway: 'Uncapped service credits, service credits that are not the sole remedy, or a right to terminate after a single missed month.',
        preferred_language: 'Provider will make the Services available 99.5% of the time each month. Service credits of up to ten percent (10%) are Customer’s sole and exclusive remedy.',
        fallback_language: 'Provider will make the Services available 99.9% of the time each month. Service credits will not exceed twenty-five percent (25%).' },
      { id: 'data', topic: 'Data protection and security', section: 'Data and security',
        covers: 'Processing of personal data, the data processing agreement, security measures, breach notification and audits',
        preferred: 'Processing under Provider’s standard DPA. Provider notifies Customer of a security breach without undue delay. Audits satisfied by Provider’s SOC 2 report.',
        fallback: 'Breach notification within 72 hours of Provider becoming aware, or one on-site audit per year on 30 days’ notice at Customer’s cost.',
        walkaway: 'A fixed breach notification deadline of 48 hours or less, unlimited or on-demand audit rights, or data residency commitments outside Provider’s hosting regions.',
        preferred_language: 'Provider will notify Customer of a Security Breach without undue delay. Provider’s audit obligations are satisfied by its most recent SOC 2 Type II report.',
        fallback_language: 'Provider will notify Customer of a Security Breach within seventy-two (72) hours after becoming aware of it.' },
      { id: 'law', topic: 'Governing law and venue', section: 'General',
        covers: 'Which law governs the agreement and where disputes are heard',
        preferred: 'Laws of the State of Delaware or New York, with courts in that state.',
        fallback: 'Laws of California, or of England and Wales for customers based outside the United States.',
        walkaway: 'Any governing law outside the United States and the United Kingdom, or mandatory arbitration outside the United States.',
        preferred_language: 'This Agreement is governed by the laws of the State of Delaware, and the parties submit to the exclusive jurisdiction of the courts in Wilmington, Delaware.',
        fallback_language: 'This Agreement is governed by the laws of the State of California, and the parties submit to the exclusive jurisdiction of the courts in San Francisco County.' },
      { id: 'assignment', topic: 'Assignment', section: 'General',
        covers: 'Whether either party can transfer the agreement to another company',
        preferred: 'Neither party may assign without the other’s consent, except either party may assign to a successor in a merger or acquisition.',
        fallback: 'Either party may also assign to an Affiliate without consent, on notice.',
        walkaway: 'Customer may assign freely to any third party, or Provider is barred from assigning in a merger or acquisition.',
        preferred_language: 'Neither party may assign this Agreement without the other party’s prior written consent, except to a successor in a merger or acquisition.',
        fallback_language: 'Either party may assign this Agreement without consent to an Affiliate or to a successor in a merger, acquisition or sale of substantially all of its assets.' },
    ],
  },
  {
    id: 'nda', name: 'Mutual NDA', status: 'live', owner: 'Grace Coleman', updated: '2026-09-18T10:05:00Z', version: 2,
    description: 'A mutual or one-way non-disclosure agreement that governs confidential information exchanged between parties, usually before or during a business evaluation.',
    clauses: [
      { id: 'definition', topic: 'Definition of Confidential Information', section: 'Scope',
        covers: 'What information counts as confidential under the agreement',
        preferred: 'Any information disclosed in any form that is marked confidential or that a reasonable person would understand to be confidential.',
        fallback: 'Information that is marked confidential, plus oral disclosures that are identified as confidential and confirmed in writing within 30 days.',
        walkaway: 'Only written information that is marked confidential, with no protection for oral or unmarked disclosures.',
        preferred_language: '“Confidential Information” means all information disclosed by a party in any form that is marked confidential or that a reasonable person would understand to be confidential.',
        fallback_language: '“Confidential Information” means information disclosed by a party that is marked confidential, and oral information identified as confidential and summarized in writing within thirty (30) days.' },
      { id: 'exclusions', topic: 'Exclusions from Confidential Information', section: 'Scope',
        covers: 'Information that is carved out of the confidentiality obligations',
        preferred: 'Only the four standard exclusions: public, already known, independently developed, or lawfully received from a third party.',
        fallback: 'The four standard exclusions plus information disclosed with the disclosing party’s prior written approval.',
        walkaway: 'A residuals clause letting the recipient use information retained in memory, or broad exclusions beyond the standard ones.',
        preferred_language: 'Confidential Information does not include information that is public, was already known, is independently developed, or is lawfully received from a third party without restriction.',
        fallback_language: 'The same four exclusions, plus information disclosed with the disclosing party’s prior written approval.' },
      { id: 'use', topic: 'Use restrictions', section: 'Obligations',
        covers: 'What the recipient is allowed to use the confidential information for',
        preferred: 'The recipient may use Confidential Information only to evaluate the potential business relationship between the parties.',
        fallback: 'Use to evaluate the relationship and to perform any agreement the parties later sign.',
        walkaway: 'Use for any purpose, use for the recipient’s own products or competing work, or no restriction on use.',
        preferred_language: 'The recipient will use Confidential Information only to evaluate a potential business relationship between the parties.',
        fallback_language: 'The recipient will use Confidential Information to evaluate the relationship and to perform any definitive agreement the parties later sign.' },
      { id: 'representatives', topic: 'Disclosure to representatives', section: 'Obligations',
        covers: 'Who the recipient may share confidential information with',
        preferred: 'Disclosure only to employees and professional advisors who need to know for the Purpose.',
        fallback: 'Also affiliates and actual or potential financing sources, on the same need-to-know terms.',
        walkaway: 'Disclosure to any third party without confidentiality obligations.',
        preferred_language: 'The recipient may disclose Confidential Information only to its employees and professional advisors who need to know it for the Purpose.',
        fallback_language: 'The recipient may also disclose to its Affiliates’ employees and financing sources on the same need-to-know terms.' },
      { id: 'term', topic: 'Term of confidentiality', section: 'Term and return',
        covers: 'How long the confidentiality obligations last',
        preferred: 'Obligations last three years after each disclosure, and trade secrets stay protected for as long as they remain trade secrets.',
        fallback: 'Obligations last between two and five years after disclosure.',
        walkaway: 'Obligations shorter than two years, or obligations that end when the agreement ends.',
        preferred_language: 'The recipient’s obligations last for three (3) years after each disclosure, except for trade secrets.',
        fallback_language: 'The recipient’s obligations last for two (2) years after each disclosure, except for trade secrets.' },
      { id: 'return', topic: 'Return or destruction of information', section: 'Term and return',
        covers: 'What happens to confidential information when the discussions end',
        preferred: 'Return or destroy within 30 days of request, except routine backups or legally required archives.',
        fallback: 'The same, plus a written certificate of destruction on request.',
        walkaway: 'No obligation to return or destroy, or an obligation to destroy legally required archives.',
        preferred_language: 'Within thirty (30) days of request, the recipient will return or destroy Confidential Information, except routine backups or legally required copies.',
        fallback_language: 'The same, and on request will certify the destruction in writing.' },
    ],
  },
  {
    id: 'dpa', name: 'Data Processing Addendum', status: 'draft', owner: 'Roger Bennett', updated: '2026-08-29T11:20:00Z', version: 1,
    description: 'Attaches to the MSA whenever we process personal data for a customer.',
    clauses: [
      { id: 'breach', topic: 'Personal data breach notification', section: 'Security',
        covers: 'How quickly we must tell the customer about a breach',
        preferred: 'Notify Customer without undue delay after becoming aware of a breach.',
        fallback: 'Notify within 72 hours of becoming aware.',
        walkaway: 'A fixed deadline of 48 hours or less.',
        preferred_language: 'We notify Customer without undue delay after becoming aware of a personal data breach.',
        fallback_language: 'We notify Customer within seventy-two (72) hours of becoming aware of a personal data breach.' },
      { id: 'audits', topic: 'Audits', section: 'Security',
        covers: 'How and when the customer can audit our processing',
        preferred: 'Audits satisfied by our SOC 2 report.',
        fallback: 'One on-site audit a year, on 30 days’ notice, at Customer’s cost.',
        walkaway: 'On-site audits on demand.',
        preferred_language: 'Our audit obligations are satisfied by providing our most recent SOC 2 Type II report.',
        fallback_language: 'We allow one on-site audit a year, on thirty (30) days’ notice, at Customer’s cost.' },
    ],
  },
  {
    id: 'supplier', name: 'Supplier / vendor agreement', status: 'archived', owner: 'Marcus Lee', updated: '2026-06-02T09:00:00Z', version: 1,
    description: 'An agreement on a supplier’s or vendor’s paper under which we buy goods or services. We are the buyer.',
    clauses: [
      { id: 'price', topic: 'Price increases', section: 'Commercial terms',
        covers: 'Whether and how the supplier can raise prices',
        preferred: 'No increase during the initial term; after that, capped at CPI once a year.',
        fallback: 'One increase a year, capped at 5%.',
        walkaway: 'The supplier can raise prices at any time or by any amount.',
        preferred_language: 'Prices will not increase during the Initial Term, and after that by no more than CPI, once per year.',
        fallback_language: 'Prices may increase once per year by no more than five percent (5%).' },
      { id: 'liability', topic: 'Limitation of liability', section: 'Risk allocation',
        covers: 'Caps on liability for the supplier’s failure to perform',
        preferred: 'Supplier’s liability capped at 12 months of fees, with carve-outs for data and confidentiality breaches.',
        fallback: 'Capped at 24 months of fees.',
        walkaway: 'A supplier cap below 12 months of fees, or unlimited liability for Buyer.',
        preferred_language: 'Supplier’s total liability is capped at the fees paid in the twelve (12) months before the claim, except for data and confidentiality breaches.',
        fallback_language: 'Supplier’s total liability is capped at the fees paid in the twenty-four (24) months before the claim.' },
    ],
  },
]
