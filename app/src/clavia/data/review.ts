// The review workspace's own knowledge, ported from src/review-plus-data.js:
// why we hold each position, the comment we usually send, and how our past
// deals compare. Scripted for Acme's redline of our MSA (RQ-149), on the
// saas playbook.

export type Position = 'preferred' | 'fallback' | 'walkaway'

export interface ReviewClause {
  clauseId: string // matches a clause id in the saas playbook
  topic: string
  position: Position
  ask: string
  reasoning: string
  citation: string
  comment: string
  benchmark?: string
}

export interface ReviewRun {
  id: string
  requestId: string
  playbookId: string
  contractName: string
  version: string
  counterparty: string
  counterpartyLine: string
  exposureLine: string
  clauses: ReviewClause[]
  contract: { heading: string; original?: string; redline: string }[]
}

export const SEED_REVIEWS: Record<string, ReviewRun> = {
  'acme-msa': {
    id: 'acme-msa',
    requestId: 'RQ-149',
    playbookId: 'saas',
    contractName: 'Acme Corp — MSA v3',
    version: 'v3',
    counterparty: 'Acme Corp',
    counterpartyLine: 'Acme usually takes 3 turns and always pushes on the liability cap and payment terms. They accepted our fallbacks on the cap and payment in 2 of 3 earlier deals.',
    exposureLine: 'Together, their changes leave us uncapped for a data breach: §9 lifts the cap for breaches of §7, §10 adds a breach indemnity “subject to §9” — so uncapped too — and §7 sets a 24-hour notice clock.',
    clauses: [
      {
        clauseId: 'liability', topic: 'Limitation of liability', position: 'walkaway',
        ask: 'A 24-month cap, with unlimited liability for breaches of §7 (Data Protection).',
        reasoning: 'Our insurance covers liability up to two years of fees; anything uncapped is uninsured.',
        citation: 'Playbook · Limitation of liability · walkaway',
        comment: 'We can’t accept unlimited liability. We can offer a separate cap for data protection breaches of two times the annual fees, above the general 24-month cap.',
        benchmark: 'Of our last 12 MSAs over £1M: 12 months in 8, 24 months in 4 (3 with a 2× data-breach cap). Never uncapped.',
      },
      {
        clauseId: 'termination', topic: 'Termination', position: 'walkaway',
        ask: 'Termination for convenience on 30 days’ notice, with a refund of prepaid fees.',
        reasoning: 'Subscription revenue is recognised over the term; a refundable exit makes it unbookable.',
        citation: 'Playbook · Termination · walkaway',
        comment: 'We can offer termination for convenience at the end of each annual period, on 60 days’ notice. Prepaid fees are non-refundable.',
        benchmark: 'Termination for convenience in 2 of 12 deals, both at the end of the term with no refund. Never with a refund.',
      },
      {
        clauseId: 'warranty', topic: 'Warranties', position: 'walkaway',
        ask: 'A warranty that the Services will be error-free and uninterrupted, with our disclaimer of implied warranties struck out.',
        reasoning: 'An “error-free” promise is one no software company can keep; it turns every bug into a breach.',
        citation: 'Playbook · Warranties · walkaway',
        comment: 'We warrant the Services will perform materially as described in the Documentation, and that we won’t materially reduce functionality during the term.',
      },
      {
        clauseId: 'data', topic: 'Data protection and security', position: 'walkaway',
        ask: 'Notice of a Security Breach within 24 hours.',
        reasoning: 'A fixed 24-hour clock can start before we know what happened. 72 hours matches the window GDPR gives our customers to report to their regulator.',
        citation: 'Playbook · Data protection and security · walkaway',
        comment: 'We’ll notify you of a Security Breach without undue delay and in any event within 72 hours of becoming aware of it.',
        benchmark: '72 hours in 8 of our last 12 MSAs over £1M; 48 hours once (Harbor Retail); never 24.',
      },
      {
        clauseId: 'indemnity', topic: 'Indemnification', position: 'fallback',
        ask: 'An indemnity for third-party claims from a Security Breach, subject to §9 — which leaves it uncapped.',
        reasoning: 'Breach indemnities sit under the cap or they quietly become the cap.',
        citation: 'Playbook · Indemnification · fallback',
        comment: 'We can indemnify for third-party claims from a Security Breach we cause, subject to the liability cap.',
      },
      {
        clauseId: 'payment', topic: 'Fees and payment', position: 'fallback',
        ask: 'Payment within 45 days of the invoice, not 30.',
        reasoning: 'Cash flow: annual invoices in advance fund the year of service, and 45 days still keeps collections inside the quarter.',
        citation: 'Playbook · Fees and payment · fallback',
        comment: 'We can agree 45 days from the invoice date. Fees stay invoiced annually in advance.',
        benchmark: 'We agreed 45 days in 6 of our last 12 MSAs over £1M.',
      },
      {
        clauseId: 'renewal', topic: 'Term and renewal', position: 'fallback',
        ask: '60 days’ notice of non-renewal, not 30.',
        reasoning: 'Renewal is where the revenue is; long notice windows let renewals lapse by accident.',
        citation: 'Playbook · Term and renewal · fallback',
        comment: 'We can agree 60 days’ notice of non-renewal if renewal prices are capped at 7%.',
      },
      {
        clauseId: 'law', topic: 'Governing law and venue', position: 'fallback',
        ask: 'California law and San Francisco courts, in place of Delaware.',
        reasoning: 'Delaware courts and law are where our other contracts and counsel are, but California is inside our fallback.',
        citation: 'Playbook · Governing law and venue · fallback',
        comment: 'We can agree California law and San Francisco courts.',
        benchmark: 'California in 3 of our last 12 MSAs over £1M.',
      },
      {
        clauseId: 'assignment', topic: 'Assignment', position: 'fallback',
        ask: 'Assignment to an Affiliate without consent.',
        reasoning: 'We need to move contracts within the group without asking each customer, so this is inside our fallback.',
        citation: 'Playbook · Assignment · fallback',
        comment: 'Either party may assign to an Affiliate on notice, without consent.',
      },
    ],
    contract: [
      { heading: '7. Data Protection and Security',
        original: 'We will notify Customer of a Security Breach without undue delay.',
        redline: 'We will notify Customer of a Security Breach without undue delay, and in any event within [DEL:72][/DEL][INS:24][/INS] hours of becoming aware of it.' },
      { heading: '9. Limitation of Liability',
        original: 'Each party’s total liability will not exceed the fees paid in the 24 months preceding the claim.',
        redline: 'Each party’s total liability will not exceed the fees paid in the 24 months preceding the claim, [INS:except that liability for a breach of Section 7 is unlimited][/INS].' },
      { heading: '10. Indemnification',
        original: 'Provider will defend Customer against third-party claims alleging that the Services infringe a third party’s intellectual property rights.',
        redline: 'Provider will defend Customer against third-party claims alleging that the Services infringe a third party’s intellectual property rights, [INS:and against third-party claims arising from a Security Breach, subject to Section 9][/INS].' },
      { heading: '4. Term and Renewal',
        original: 'This Agreement renews automatically unless either party gives thirty (30) days’ notice of non-renewal.',
        redline: 'This Agreement renews automatically unless either party gives [DEL:thirty (30)][/DEL][INS:sixty (60)][/INS] days’ notice of non-renewal.' },
      { heading: '5. Termination',
        original: 'Either party may terminate this Agreement for the other party’s material breach that is not cured within thirty (30) days of notice.',
        redline: 'Either party may terminate this Agreement for the other party’s material breach that is not cured within thirty (30) days of notice. [INS:Customer may also terminate for convenience on thirty (30) days’ notice, with a refund of prepaid fees][/INS].' },
      { heading: '3. Fees and Payment',
        original: 'Fees are payable within thirty (30) days of the invoice date.',
        redline: 'Fees are payable within [DEL:thirty (30)][/DEL][INS:forty-five (45)][/INS] days of the invoice date.' },
    ],
  },
}
