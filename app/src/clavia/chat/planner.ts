// What the assistant would go and do, chosen from the ask — the reference's
// planFor / answerFor (app.js). There is no model behind this yet: a plan is
// picked by what the prompt is about, and different questions read different
// things, because one fixed trace under every answer is the tell that nothing
// was looked up. The seam for a real backend is `planTurn`.
import type { ChatArtifact, Cite, TraceStep } from '@/clavia/chat/types'

export interface Turn {
  steps: TraceStep[]
  text: string
  cites?: Cite[]
  artifact?: ChatArtifact
  suggest?: string[]
}

const ACME_REPLY: Turn = {
  steps: [
    {
      source: 'internal',
      query: 'what Acme asked for, and why',
      rows: [
        { source: 'outlook', title: 'RE: liability cap – Acme counter.msg', meta: 'Dana Whitlock' },
        { source: 'word', title: 'Acme redline – MSA v3.docx', meta: 'Vault · Acme Corp' },
      ],
    },
    { source: 'playbook', query: 'SaaS subscription agreement — Limitation of liability', count: 'fallback' },
    { source: 'skill', query: 'Negotiation reply — position first, one offer, no new promises', count: 'applied' },
    { source: 'outlook', query: 'Drafted a reply to Dana Whitlock', count: 'saved, not sent' },
  ],
  text:
    'Drafted, and saved in Outlook — not sent. It holds the general cap and offers the super-cap[1]:\n\n' +
    '“Thank you for explaining the policy behind the request. We cannot move the general cap beyond 24 months of fees, but we can offer a separate, higher cap of two times annual fees for data protection breaches, which is the exposure your policy is aimed at.”\n\n' +
    'That stays inside our playbook’s fallback for Limitation of liability[2].',
  cites: [
    { source: 'outlook', title: 'RE: liability cap – Acme counter.msg', label: 'Acme counter' },
    { source: 'playbook', title: 'SaaS subscription agreement — Limitation of liability', label: 'SaaS playbook' },
  ],
}

const PLANS: { match: RegExp; turn: Turn }[] = [
  { match: /\b(reply|respond|email|write back)\b.*\b(dana|acme|cap)\b|\bdana\b/, turn: ACME_REPLY },
  {
    match: /\bacme\b|liability cap|\bcap\b|\bmsa\b/,
    turn: {
      steps: [
        {
          source: 'internal',
          query: 'Acme’s redlines and the threads around them',
          rows: [
            { source: 'word', title: 'Acme redline – MSA v3.docx', meta: 'Vault · Acme Corp' },
            { source: 'outlook', title: 'RE: liability cap – Acme counter.msg', meta: 'Dana Whitlock' },
            { source: 'word', title: 'Call notes – 24 Sep.docx', meta: 'Roger Bennett' },
          ],
        },
        { source: 'playbook', query: 'SaaS subscription agreement — liability and termination', count: '2 clauses' },
        { source: 'think', query: 'Two terms cross a line; one is inside a fallback.' },
      ],
      text:
        'Four changes against our playbook in Acme’s v3[1]. Two cross a line we do not accept:\n\n' +
        '- **Liability** — a cap of 3× annual fees. Our fallback stops at 24 months of fees.\n' +
        '- **Termination** — for convenience on 30 days’ notice, with a refund of prepaid fees.\n\n' +
        'Governing law moved to New York, which is inside our starting position, and fees are unchanged. On the call they said they will not sign without some right to exit early[2], so termination is where the trade is.',
      cites: [
        { source: 'word', title: 'Acme redline – MSA v3.docx', label: 'MSA v3' },
        { source: 'word', title: 'Call notes – 24 Sep.docx', label: 'Call notes' },
      ],
      artifact: { kind: 'contract', name: 'Review Acme’s redline of our MSA (v3)', sub: 'Contract · REQ-149', href: '/requests/RQ-149' },
      suggest: ['Draft the reply to Dana on the cap', 'What would we give on termination?'],
    },
  },
  {
    match: /\bsign(ature|s|ed)?\b/,
    turn: {
      steps: [
        { source: 'internal', query: 'who signs supplier notices', rows: [{ source: 'sharepoint', title: 'Signing authority matrix 2026.xlsx', meta: 'Legal ops' }] },
        { source: 'think', query: 'A notice under a supplier agreement is a contract-level signature.' },
      ],
      text:
        'A notice under a supplier agreement can be signed by the General Counsel or the CFO[1]. Roger can sign it today; it goes by courier to the address in clause 18, with a copy by email.',
      cites: [{ source: 'sharepoint', title: 'Signing authority matrix 2026.xlsx', label: 'Signing matrix' }],
    },
  },
  {
    match: /brightline|non-?renew|renewal|notice/,
    turn: {
      steps: [
        {
          source: 'imanage',
          query: 'supplier agreements that renew in the next two quarters',
          rows: [
            { title: 'Brightline Hosting – Master Agreement.pdf', meta: 'Renews 14 Jan 2027' },
            { title: 'Halden Packaging – Amendment 2.pdf', meta: 'Extended to 30 Jun 2027' },
            { title: 'FW: price increase notice – Kestrel.msg', meta: 'Matt Rivera', source: 'outlook' },
          ],
        },
        { source: 'think', query: 'Counted back from each renewal to its notice deadline.' },
      ],
      text:
        'One renewal needs action now. **Brightline Hosting** renews on 14 January 2027 for 12 months unless notice reaches them by 16 October 2026[1].\n\n' +
        '- **Halden Packaging** — extended to 30 June 2027, prices fixed. Nothing to do yet.\n' +
        '- **Kestrel Freight** — still in negotiation, but their 6% increase takes effect on 1 November[2].',
      cites: [
        { source: 'imanage', title: 'Brightline Hosting – Master Agreement.pdf', label: 'Brightline MSA' },
        { source: 'outlook', title: 'FW: price increase notice – Kestrel.msg', label: 'Kestrel notice' },
      ],
      artifact: { kind: 'template', name: 'Notice of Non-renewal', sub: 'Template · Letter', href: '/templates/non-renewal/use' },
      suggest: ['Who needs to sign it?'],
    },
  },
  {
    match: /northwind|change of control|diligence|acquisition|board/,
    turn: {
      steps: [
        {
          source: 'sharepoint',
          query: 'the Northwind data room — risks a buyer would price',
          rows: [
            { title: 'Northwind – Customer MSA (Harbor Retail).pdf', meta: '£1.9m a year' },
            { title: 'Northwind – Employee share scheme rules.pdf', meta: 'Data room' },
            { title: 'Northwind – Open-source licence register.xlsx', meta: 'Matt Rivera' },
          ],
        },
        { source: 'think', query: 'Ranked by what each would cost on day one.' },
        { source: 'skill', query: 'Board summary — risks in order of size, one line each', count: 'applied' },
      ],
      text:
        'Three risks, in order of size:\n\n' +
        '- **Harbor Retail** can walk away within 60 days of the acquisition[1] — a third of Northwind’s revenue.\n' +
        '- **Options vest in full** on a sale under the share scheme[2].\n' +
        '- **Three copyleft components** in the product, per the licence register[3].\n\n' +
        'I would lead with Harbor, and ask for their consent to the deal before signing.',
      cites: [
        { source: 'sharepoint', title: 'Northwind – Customer MSA (Harbor Retail).pdf', label: 'Harbor MSA' },
        { source: 'sharepoint', title: 'Northwind – Employee share scheme rules.pdf', label: 'Share scheme' },
        { source: 'sharepoint', title: 'Northwind – Open-source licence register.xlsx', label: 'Licence register' },
      ],
    },
  },
  {
    match: /\bdpa\b|data processing|breach|audit|harbor|gdpr/,
    turn: {
      steps: [
        {
          source: 'box',
          query: 'customer DPAs and where they depart from ours',
          rows: [
            { title: 'Harbor Retail – DPA (customer redline).docx', meta: 'Under review' },
            { title: 'Sentinel Health – DPA (signed).pdf', meta: 'One change' },
            { title: 'Subprocessor list – September 2026.pdf', meta: 'Published' },
          ],
        },
        { source: 'playbook', query: 'Data Processing Addendum', count: '25 clauses' },
        { source: 'think', query: 'Checked each departure against its fallback.' },
      ],
      text:
        'Harbor’s mark-up is the only open one. It asks for a **48-hour breach notice** and **on-site audits on demand**[1] — both outside our playbook. Our fallback on audits is one a year, on 30 days’ notice.\n\n' +
        'Of the signed DPAs, only Sentinel Health departs from our standard: special category data is permitted in named fields[2].',
      cites: [
        { source: 'box', title: 'Harbor Retail – DPA (customer redline).docx', label: 'Harbor redline' },
        { source: 'box', title: 'Sentinel Health – DPA (signed).pdf', label: 'Sentinel DPA' },
      ],
      artifact: { kind: 'playbook', name: 'Data processing addendum', sub: 'Playbook · Draft', href: '/playbooks/dpa' },
    },
  },
  {
    match: /kestrel|supplier|price increase|freight/,
    turn: {
      steps: [
        {
          source: 'imanage',
          query: 'Kestrel Freight — their paper and their notices',
          rows: [
            { title: 'Kestrel Freight – Supplier Agreement.docx', meta: 'In negotiation' },
            { source: 'outlook', title: 'FW: price increase notice – Kestrel.msg', meta: 'Matt Rivera' },
          ],
        },
        { source: 'playbook', query: 'Supplier agreement — liability and price changes', count: '2 clauses' },
        { source: 'think', query: 'Their cap is below our walkaway.' },
      ],
      text:
        'Kestrel asks to cap their liability at **six months of fees**[1]. Our supplier playbook does not accept a cap below 12 months, so that has to move before we sign.\n\n' +
        'Separately, they have given notice of a 6% increase from 1 November under clause 7.2[2]. Worth settling both in the same turn.',
      cites: [
        { source: 'imanage', title: 'Kestrel Freight – Supplier Agreement.docx', label: 'Kestrel agreement' },
        { source: 'outlook', title: 'FW: price increase notice – Kestrel.msg', label: 'Price notice' },
      ],
      artifact: { kind: 'contract', name: 'Supplier agreement on Kestrel Freight’s paper', sub: 'Contract · REQ-150', href: '/requests/RQ-150' },
    },
  },
  {
    match: /\bnda\b|confidential/,
    turn: {
      steps: [
        { source: 'internal', query: 'our NDA templates and how often each is used', rows: [{ source: 'word', title: 'Mutual NDA', meta: 'Template · used 48 times' }, { source: 'word', title: 'One-way NDA', meta: 'Template · used 21 times' }] },
        { source: 'skill', query: 'Template fill — take what the ask already says', count: 'applied' },
      ],
      text:
        'Use the **Mutual NDA** — both sides share information, and it is our most-used template[1]. Three of its seven fields can be filled from what you have; the counterparty’s address and signatory are still needed.',
      cites: [{ source: 'word', title: 'Mutual NDA', label: 'Mutual NDA' }],
      artifact: { kind: 'template', name: 'Mutual NDA', sub: 'Template · Agreement', href: '/templates/mutual-nda/use' },
    },
  },
]

// Asked about something none of the plans cover: still a real search, still
// about legal's own paper, and honest that it found nothing specific.
const FALLBACK: Turn = {
  steps: [
    {
      source: 'internal',
      query: 'contracts, playbooks and vaults that touch this',
      rows: [
        { source: 'playbook', title: 'SaaS subscription agreement', meta: 'Playbook · Published' },
        { source: 'word', title: 'Master Services Agreement – our paper v1.docx', meta: 'Vault · Acme Corp' },
        { source: 'imanage', title: 'Supplier code of conduct 2026.pdf', meta: 'Supplier agreements 2026' },
      ],
    },
    { source: 'web', query: 'the same question, in current practice', rows: [{ title: 'Commercial contracting — current market practice', meta: 'practitioner survey' }] },
    { source: 'think', query: 'Nothing in our paper answers it directly.' },
  ],
  text:
    'Nothing in our playbooks or vaults answers that directly. The nearest is our SaaS playbook[1], which sets our positions on liability, termination and data, and our own MSA, which is where any new term would go.\n\n' +
    'If you can name the contract or counterparty, I can check it against the right playbook.',
  cites: [{ source: 'playbook', title: 'SaaS subscription agreement', label: 'SaaS playbook' }],
}

export function planTurn(prompt: string): Turn {
  const q = prompt.toLowerCase()
  return (PLANS.find((p) => p.match.test(q))?.turn ?? FALLBACK)
}

/** A thread's title from its first ask: about 38 characters, cut on a word. */
export function titleFor(text: string) {
  const t = text.replace(/\s+/g, ' ').trim()
  const cut = t.length > 38 ? `${t.slice(0, 38).replace(/\s\S*$/, '')}…` : t
  return cut.charAt(0).toUpperCase() + cut.slice(1)
}
