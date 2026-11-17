// LB-862: the signed-document card, on its own. A read-only presentational component (no
// platform SDK), so it is safe to render here with a made-up envelope.
import type { Meta, StoryObj } from '@storybook/react'
import { Info } from 'lucide-react'
import type { LegalEnvelope } from '@/data/intakeRecords'
import { WorkingCard } from '@/clavia/shared/WorkingCard'
import SignedDocumentCard, { filingSteps, signedDraftLine } from './SignedDocumentCard'

const meta: Meta = { title: 'Intake/Signed document card' }
export default meta

const envelope = (over: Partial<LegalEnvelope> = {}): LegalEnvelope => ({
  id: 'env_1',
  state: 'signed',
  provider: 'docusign',
  ended: new Date('2026-11-15T14:12:00+05:30').getTime(),
  signers: [
    { who: 'Jamie Cole', side: 'them', state: 'signed', at: new Date('2026-11-15T13:48:00+05:30').getTime() },
    { who: 'Rohith N', side: 'us', state: 'signed', at: new Date('2026-11-15T14:12:00+05:30').getTime() },
  ],
  ...over,
})

export const Signed: StoryObj = {
  name: 'Signed by everyone, through DocuSign',
  render: () => (
    <div style={{ maxWidth: 460, padding: 24 }}>
      <SignedDocumentCard envelope={envelope()} onDownload={() => undefined} />
    </div>
  ),
}

export const NoEnvelopeRead: StoryObj = {
  name: 'No envelope read yet (falls back to the service alone)',
  render: () => (
    <div style={{ maxWidth: 460, padding: 24 }}>
      <SignedDocumentCard envelope={undefined} onDownload={() => undefined} />
    </div>
  ),
}

export const Filed: StoryObj = {
  name: 'Signed and filed (Open in Repository)',
  render: () => (
    <div style={{ maxWidth: 460, padding: 24 }}>
      <SignedDocumentCard
        envelope={envelope({ docusign: { envelopeId: '3F2A-91C7-4D0B-8E21' } })}
        state={{ k: 'filed', repositoryDocumentId: 'e_1', documentName: 'Mutual NDA - signed.pdf' }}
        counterparty="Northwind Ltd"
        onDownload={() => undefined}
        onOpenRepository={() => undefined}
      />
    </div>
  ),
}

export const NotFiled: StoryObj = {
  name: 'Signed, not filed yet',
  render: () => (
    <div style={{ maxWidth: 460, padding: 24 }}>
      <SignedDocumentCard envelope={envelope()} state={{ k: 'not-filed', reason: 'Could not be read' }} onDownload={() => undefined} />
    </div>
  ),
}

export const PlainWithFacts: StoryObj = {
  name: 'No filing read (the plain card, with the file and envelope it knows)',
  render: () => (
    <div style={{ maxWidth: 460, padding: 24 }}>
      <SignedDocumentCard envelope={envelope({ docusign: { envelopeId: '3F2A-91C7-4D0B-8E21' } })} fileName="Mutual NDA v6.pdf" onDownload={() => undefined} />
    </div>
  ),
}

export const Filing: StoryObj = {
  name: 'Filing (the working card)',
  render: () => (
    <div className="rqart-wc" style={{ maxWidth: 520 }}>
      <WorkingCard title="Filing the signed Mutual NDA" sub="From DocuSign · envelope 3F2A-91C7" steps={filingSteps(2, 'RQ-1644')} at={2} />
    </div>
  ),
}

// the line RequestPage draws over a draft of a signed document (SignedDraftLine, without its
// Repository read, which needs the platform)
export const DraftBanner: StoryObj = {
  name: 'Viewing a draft (the banner)',
  render: () => (
    <div className="rqp-old is-signed" style={{ maxWidth: 560 }}>
      <span className="rqp-old-signed">
        <Info size={16} strokeWidth={1.8} aria-hidden="true" />
        <span>{signedDraftLine(1, true)}</span>
      </span>
      <button className="pb-btn rqp-old-btn" type="button">
        Open signed copy
      </button>
    </div>
  ),
}
