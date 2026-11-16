// LB-862: the signed-document card, on its own. A read-only presentational component (no
// platform SDK), so it is safe to render here with a made-up envelope.
import type { Meta, StoryObj } from '@storybook/react'
import type { LegalEnvelope } from '@/data/intakeRecords'
import SignedDocumentCard from './SignedDocumentCard'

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
