// Conversations that already happened, so the app can be read without waiting
// for a run. The shapes are the reference's (app.js SESSIONS); the content is
// legal's own, drawn from the seeded contracts, vaults and playbooks so every
// row and cite names something that exists elsewhere in the app.
import type { Thread } from '@/clavia/chat/types'

export const SEED_THREADS: Thread[] = [
  {
    id: 'ses-acme-cap',
    title: 'Acme’s liability cap against the playbook',
    meta: '12m',
    messages: [
      { role: 'user', text: 'Where does Acme’s v3 liability cap land against our SaaS playbook?' },
      {
        role: 'bot',
        steps: [
          {
            source: 'internal',
            query: 'Acme’s v3 redline and what was said about the cap',
            rows: [
              { source: 'word', title: 'Acme redline – MSA v3.docx', meta: 'Vault · Acme Corp' },
              { source: 'outlook', title: 'RE: liability cap – Acme counter.msg', meta: 'Dana Whitlock' },
              { source: 'word', title: 'Acme redline – MSA v2.docx', meta: 'Vault · Acme Corp' },
            ],
          },
          { source: 'playbook', query: 'SaaS subscription agreement — Limitation of liability', count: '3 positions' },
          { source: 'think', query: 'Set their cap against our starting position, fallback and walkaway.' },
        ],
        text:
          'It is past our walkaway. Acme moved the cap to **three times annual fees**[1]; our fallback stops at 24 months of fees, and anything above that is not acceptable[2].\n\n' +
          'There is a way through. Their procurement lead says the ask comes from a policy for vendors that process customer data, and they are open to a separate cap for data breaches[3]. That is exactly our fallback’s super-cap:\n\n' +
          '- Hold the general cap at 24 months of fees.\n' +
          '- Offer a separate cap of 2× annual fees for data protection breaches only.\n' +
          '- Keep the exclusion of indirect damages — v3 leaves it alone.',
        cites: [
          { source: 'word', title: 'Acme redline – MSA v3.docx', label: 'MSA v3' },
          { source: 'playbook', title: 'SaaS subscription agreement — Limitation of liability', label: 'SaaS playbook' },
          { source: 'outlook', title: 'RE: liability cap – Acme counter.msg', label: 'Acme counter' },
        ],
        artifact: { kind: 'contract', name: 'Review Acme’s redline of our MSA (v3)', sub: 'Contract · REQ-149', href: '/requests/RQ-149' },
        suggest: ['Draft the reply to Dana on the cap', 'What else moved between v2 and v3?'],
      },
      { role: 'user', text: 'What else moved between v2 and v3?' },
      {
        role: 'bot',
        steps: [
          {
            source: 'internal',
            query: 'Acme v2 and v3, side by side',
            rows: [
              { source: 'word', title: 'Acme redline – MSA v3.docx', meta: 'Grace Coleman · 1 Oct' },
              { source: 'word', title: 'Acme redline – MSA v2.docx', meta: 'Grace Coleman · 18 Sept' },
            ],
          },
          { source: 'think', query: 'Compared clause by clause.' },
        ],
        text:
          'Three things moved in v3.[1]\n\n' +
          '- **Liability** — from 24 months of fees to three times annual fees.\n' +
          '- **Termination** — for convenience on 30 days’ notice instead of 90, now with a refund of prepaid fees.\n' +
          '- **Governing law** — New York instead of Delaware, which sits inside our starting position.\n\n' +
          'Everything else is as it was in v2, including the security schedule they accepted.',
        cites: [{ source: 'word', title: 'Acme redline – MSA v3.docx', label: 'MSA v3' }],
      },
    ],
  },
  {
    id: 'ses-brightline',
    title: 'Brightline — stopping the renewal',
    meta: '40m',
    messages: [
      { role: 'user', text: 'We’re moving off Brightline hosting. What do we have to send to stop it renewing, and by when?' },
      {
        role: 'bot',
        steps: [
          {
            source: 'imanage',
            query: 'the Brightline agreement and its orders',
            rows: [
              { title: 'Brightline Hosting – Master Agreement.pdf', meta: 'Supplier agreements 2026' },
              { title: 'Brightline Hosting – Order #4 (capacity).pdf', meta: 'Supplier agreements 2026' },
            ],
          },
          { source: 'think', query: 'Counted back 90 days from the renewal date.' },
          { source: 'skill', query: 'Notice of Non-renewal — our template, clause 18 delivery', count: 'applied' },
          { source: 'doc', query: 'Drafted the notice to Brightline Hosting', count: 'Version 1' },
        ],
        text:
          'Notice has to reach Brightline by **16 October 2026**. The agreement renews on 14 January 2027 for another 12 months unless we give 90 days’ notice in writing[1].\n\n' +
          'One thing to watch: Order #4 raises committed spend by 18% from January[2]. If the notice is late, that increase comes with the renewal.\n\n' +
          'I have filled our Notice of Non-renewal for Brightline. It needs a signature and to go to the address in clause 18.',
        cites: [
          { source: 'imanage', title: 'Brightline Hosting – Master Agreement.pdf', label: 'Master Agreement' },
          { source: 'imanage', title: 'Brightline Hosting – Order #4 (capacity).pdf', label: 'Order #4' },
        ],
        artifact: { kind: 'template', name: 'Notice of Non-renewal — Brightline Hosting', sub: 'Template · Letter', href: '/templates/non-renewal/use' },
        suggest: ['Who needs to sign it?', 'Add this to the supplier refresh project'],
      },
    ],
  },
  {
    id: 'ses-northwind',
    title: 'Northwind — change of control',
    meta: '2h',
    messages: [
      { role: 'user', text: 'Which of Northwind’s contracts have change-of-control clauses?' },
      {
        role: 'bot',
        steps: [
          {
            source: 'sharepoint',
            query: 'change of control, assignment and consent across the data room',
            rows: [
              { title: 'Northwind – Customer MSA (Harbor Retail).pdf', meta: '£1.9m a year' },
              { title: 'Northwind – Customer MSA (Trellis).pdf', meta: '£1.1m a year' },
              { title: 'Northwind – Employee share scheme rules.pdf', meta: 'Data room' },
              { title: 'Northwind – Key supplier agreement (Brightline).pdf', meta: 'Data room' },
              { title: 'Northwind – Office lease (Leeds).pdf', meta: 'Data room' },
            ],
          },
          { source: 'think', query: 'Sorted what a sale triggers from what it merely needs consent for.' },
        ],
        text:
          'Two of the seven in the data room.\n\n' +
          '- **Harbor Retail** — the customer may terminate within 60 days of an acquisition[1]. It is Northwind’s largest contract, worth £1.9m a year.\n' +
          '- **Employee share scheme** — options vest in full on a sale[2].\n\n' +
          'Trellis has no change-of-control clause, but assignment needs its consent, not to be unreasonably withheld[3]. Brightline has neither.',
        cites: [
          { source: 'sharepoint', title: 'Northwind – Customer MSA (Harbor Retail).pdf', label: 'Harbor MSA' },
          { source: 'sharepoint', title: 'Northwind – Employee share scheme rules.pdf', label: 'Share scheme' },
          { source: 'sharepoint', title: 'Northwind – Customer MSA (Trellis).pdf', label: 'Trellis MSA' },
        ],
        suggest: ['Draft the diligence summary for the board', 'What does the Leeds lease say about a sale?'],
      },
    ],
  },
  {
    id: 'ses-harbor-dpa',
    title: 'Harbor Retail’s DPA mark-up',
    meta: '5h',
    messages: [
      { role: 'user', text: 'Harbor sent back our DPA marked up. What’s outside the playbook?' },
      {
        role: 'bot',
        steps: [
          {
            source: 'box',
            query: 'Harbor’s mark-up and the DPAs we have signed',
            rows: [
              { title: 'Harbor Retail – DPA (customer redline).docx', meta: 'Customer DPAs' },
              { title: 'Trellis – DPA (signed).pdf', meta: 'Customer DPAs' },
              { title: 'Brightpath – DPA (signed).pdf', meta: 'Customer DPAs' },
            ],
          },
          { source: 'playbook', query: 'Data Processing Addendum — breach notice, audits, transfers', count: '25 clauses' },
          { source: 'think', query: 'Two changes cross a line; one matches our standard.' },
        ],
        text:
          'Two terms sit outside our playbook; the rest is close to our standard.[1]\n\n' +
          '- **Breach notification** — a fixed 48-hour deadline. We notify without undue delay, and every DPA we have signed says so[2].\n' +
          '- **Audits** — on site, on demand. Our fallback is one audit a year on 30 days’ notice.\n\n' +
          'International transfers use Standard Contractual Clauses, as ours do. Renewal depends on this, so I would offer the audit fallback and hold on breach notice.',
        cites: [
          { source: 'box', title: 'Harbor Retail – DPA (customer redline).docx', label: 'Harbor redline' },
          { source: 'box', title: 'Trellis – DPA (signed).pdf', label: 'Trellis DPA' },
        ],
        artifact: { kind: 'playbook', name: 'Data processing addendum', sub: 'Playbook · Draft', href: '/playbooks/dpa' },
      },
    ],
  },
  {
    id: 'ses-sla-germany',
    title: 'SLA credits under German law',
    meta: '1d',
    messages: [
      { role: 'user', text: 'Is our SLA credit language enforceable in Germany? A prospect says “sole remedy” won’t hold.' },
      {
        role: 'bot',
        steps: [
          {
            source: 'internal',
            query: 'our service level terms and the sole-remedy wording',
            rows: [
              { source: 'word', title: 'Master Services Agreement – our paper v1.docx', meta: 'Clause 8, Service levels' },
              { source: 'playbook', title: 'SaaS subscription agreement — Service levels', meta: 'Playbook' },
            ],
          },
          {
            source: 'web',
            query: 'limits on excluding liability in German standard terms',
            rows: [
              { title: 'Standard business terms and liability exclusions', meta: 'Civil Code, s. 309' },
              { title: 'Service credits as exclusive remedy in Germany', meta: 'practitioner note' },
            ],
          },
          { source: 'think', query: 'Separated what the credits do from what “sole” tries to exclude.' },
        ],
        text:
          'Partly. The credits themselves are fine. The risk is the word **sole**: in standard terms, German law will not let us exclude liability for gross negligence or wilful misconduct[1], so a sole-remedy clause is at risk to that extent[2].\n\n' +
          'Keep the credits, and for German customers carve gross negligence and wilful misconduct out of the sole-remedy wording. Nothing else in clause 8 needs to change.',
        cites: [
          { source: 'web', title: 'Standard business terms and liability exclusions', label: 'Civil Code s. 309' },
          { source: 'word', title: 'Master Services Agreement – our paper v1.docx', label: 'Our MSA' },
        ],
      },
    ],
  },
]
