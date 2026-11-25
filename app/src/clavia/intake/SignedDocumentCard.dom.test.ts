// @vitest-environment happy-dom
// LB-862 (legal-document.r.a-signed-document-shows-a-card-not-a-preview): the signed card as the
// document panel draws it, in each state the Repository's filing answer gives — filed (Open in
// Repository and Download PDF), filing (the signed card at once, with a status line, LB-1047), not filed
// (the signed copy is safe, the reason, Download signed PDF, no Try again) — and the plain card
// for anyone the Repository refuses, or with no DocuSign envelope, which asks nothing at all.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { LegalEnvelope } from '@/data/intakeRecords'
import type { RepositoryRead } from '@/data/repository'
import type { Filing, FilingAnswer } from '@/data/repositoryFiling'

const filing = vi.hoisted(() => ({ read: undefined as unknown, asked: [] as (string | undefined)[] }))
vi.mock('@/data/repositoryFiling', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repositoryFiling')>()
  return {
    ...actual,
    useSignedFiling: (envelopeId: string | undefined) => {
      filing.asked.push(envelopeId)
      return filing.read
    },
  }
})
import { SignedDocumentPanel, SignedDraftLine } from './SignedDocumentCard'

const DS = '199d23a9-dad9-85f0-81b9-a724acb510e6'
const envelope: LegalEnvelope = {
  id: 'env_1',
  state: 'signed',
  provider: 'docusign',
  ended: new Date('2026-11-15T14:12:00+05:30').getTime(),
  signers: [{ who: 'Jamie Cole', state: 'signed', at: new Date('2026-11-15T13:48:00+05:30').getTime() }],
  docusign: { envelopeId: DS },
}
const answer = (...filings: Partial<Filing>[]): RepositoryRead<FilingAnswer> => ({
  available: true,
  loading: false,
  forbidden: false,
  refetch: () => undefined,
  data: { filings: filings.map((f) => ({ requestDocumentId: 'd1', state: 'added', step: '', reason: '', repositoryDocumentId: '', documentName: '', ...f })) },
})

let root: Root
let host: HTMLElement
const onDownload = vi.fn()
beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  filing.asked = []
  onDownload.mockReset()
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

async function draw(o: { legal?: boolean; envelope?: LegalEnvelope; counterparty?: string | null } = {}) {
  const panel = createElement(SignedDocumentPanel, {
    documentId: 'd1',
    envelope: o.envelope ?? envelope,
    legal: o.legal ?? true,
    counterparty: o.counterparty === undefined ? 'Northwind Ltd' : o.counterparty,
    fileName: 'Mutual NDA v6.pdf',
    onDownload,
  })
  await act(async () => {
    root.render(
      createElement(
        MemoryRouter,
        { initialEntries: ['/requests/RQ-1'] },
        createElement(Routes, null, createElement(Route, { path: '/requests/:n', element: panel }), createElement(Route, { path: '/repository/:id', element: createElement('p', { id: 'repo-page' }, 'repository record') })),
      ),
    )
  })
}
const buttons = () => [...host.querySelectorAll('button')].map((b) => b.textContent?.trim())
const press = async (label: string) => {
  const b = [...host.querySelectorAll('button')].find((x) => x.textContent?.trim() === label)!
  await act(async () => b.click())
}

describe('the signed card, by where its copy is filed', () => {
  const facts = () => [...host.querySelectorAll('.rqp-signed-facts dt')].map((dt) => [dt.textContent, dt.nextElementSibling?.textContent])

  it('filed: the design’s title, sentence and facts, and Open in Repository opens its record', async () => {
    filing.read = answer({ repositoryDocumentId: 'e_6afb122398d1ee06d989b5f6', documentName: 'Mutual NDA - signed.pdf' })
    await draw()
    expect(filing.asked).toContain(DS)
    expect(host.querySelector('[role="status"] .rqp-signed-title')?.textContent).toBe('Signed and filed')
    // the live region is the state's title and sentence alone, never its buttons
    expect(host.querySelector('[role="status"] button')).toBeNull()
    expect(host.querySelector('.rqp-signed-line')?.textContent).toBe('Signed by everyone through DocuSign on 15 Nov. The final copy is in the Repository, filed under Northwind Ltd.')
    expect(facts()).toEqual([
      ['Filed in', 'Repository'],
      ['File', 'Mutual NDA - signed.pdf'],
      ['Envelope', DS],
    ])
    expect(buttons()).toEqual(['Open in Repository', 'Download PDF'])
    // the design's actions: Open in Repository the main button, Download PDF the link beside it
    const [open, dl] = [...host.querySelectorAll('.rqp-signed-actions button')]
    expect(open.className).toContain('pb-btn--primary')
    expect(dl.className).toContain('mx-link')
    // the design lists no signers: its sentence says who signed and when
    expect(host.querySelector('.rqp-signed-signers')).toBeNull()
    await press('Download PDF')
    expect(onDownload).toHaveBeenCalledTimes(1)
    await press('Open in Repository')
    expect(host.querySelector('#repo-page')).not.toBeNull()
  })

  it('filed with no counterparty and no file name: the sentence ends at the Repository, and no File line', async () => {
    filing.read = answer({ repositoryDocumentId: 'e_r1' })
    await draw({ counterparty: null })
    expect(host.querySelector('.rqp-signed-line')?.textContent).toBe('Signed by everyone through DocuSign on 15 Nov. The final copy is in the Repository.')
    expect(facts()).toEqual([
      ['Filed in', 'Repository'],
      ['Envelope', DS],
    ])
  })

  // LB-1047: "Filing as a status, not a blocker" (Hitansh Chandra, 24 Nov)
  it('filing: the signed card at once, with its file, envelope and Download PDF, and a status line — no working card in front of it', async () => {
    filing.read = answer({ state: 'in-process', step: 'reading' })
    await draw()
    expect(host.querySelector('.wc-title')).toBeNull()
    expect(host.querySelector('.rqp-signed-card')).not.toBeNull()
    expect(host.querySelector('.rqp-signed-line.is-lead')?.textContent).toBe('Signed by everyone through DocuSign on 15 Nov.')
    expect(host.querySelector('.rqp-signed-status[role="status"]')?.textContent).toBe('Filing in the Repository…')
    expect(facts()).toEqual([
      ['File', 'Mutual NDA v6.pdf'],
      ['Envelope', DS],
    ])
    expect(buttons()).toEqual(['Download PDF'])
    await press('Download PDF')
    expect(onDownload).toHaveBeenCalledTimes(1)
  })

  it('no status line once the filing ends, filed or not', async () => {
    filing.read = answer({ repositoryDocumentId: 'e_r1' })
    await draw()
    expect(host.querySelector('.rqp-signed-status')).toBeNull()
    filing.read = answer({ state: 'not-added', reason: 'unreadable' })
    await draw()
    expect(host.querySelector('.rqp-signed-status')).toBeNull()
  })

  it('not filed: everyone signed, the copy is safe, the reason, and Download signed PDF — no Try again', async () => {
    filing.read = answer({ state: 'not-added', reason: 'not-signed' })
    await draw()
    expect(host.querySelector('[role="alert"]')).toBeNull()
    expect(host.querySelector('[role="status"] .rqp-signed-title')?.textContent).toBe('Signed, not filed yet')
    // the live region is the state's title and sentence alone, never its buttons
    expect(host.querySelector('[role="status"] button')).toBeNull()
    expect(host.querySelector('.rqp-signed-line')?.textContent).toContain('the signed copy is safe on this request')
    expect(host.querySelector('.rqp-signed-note')?.textContent).toBe('Not signed by all parties.')
    expect(buttons()).toEqual(['Download signed PDF'])
  })

  it('outside legal: nothing is asked of the Repository, and the plain card shows', async () => {
    filing.read = answer({ repositoryDocumentId: 'e_r1' })
    await draw({ legal: false })
    expect(filing.asked.every((id) => id === undefined)).toBe(true)
    expect(host.querySelector('.rqp-signed-title')).toBeNull()
    expect(buttons()).toEqual(['Download PDF'])
    // the design's shell, with no title: the sentence, the facts it knows (no Filed in), Download PDF the main button
    expect(host.querySelector('.rqp-signed-line.is-lead')?.textContent).toBe('Signed by everyone through DocuSign on 15 Nov.')
    expect(facts()).toEqual([
      ['File', 'Mutual NDA v6.pdf'],
      ['Envelope', DS],
    ])
    expect(host.querySelector('.rqp-signed-actions button')?.className).toContain('pb-btn--primary')
    expect(host.querySelector('.rqp-signed-signers')).toBeNull()
  })

  it('refused, or no DocuSign envelope to ask by: the plain card', async () => {
    filing.read = { available: true, loading: false, forbidden: true, error: 'Only the legal team can use the Repository.', refetch: () => undefined }
    await draw()
    expect(buttons()).toEqual(['Download PDF'])
    filing.read = answer({ repositoryDocumentId: 'e_r1' })
    filing.asked = []
    await draw({ envelope: { ...envelope, docusign: undefined } })
    expect(filing.asked.every((id) => id === undefined)).toBe(true)
    expect(buttons()).toEqual(['Download PDF'])
  })
})

describe('the line over a draft of a signed document', () => {
  const line = async (legal: boolean) => {
    await act(async () => root.render(createElement(SignedDraftLine, { n: 1, documentId: 'd1', envelope, legal })))
    return host.textContent
  }
  it('says it is not the signed version; the signed copy is in the Repository only once it is filed', async () => {
    filing.read = answer({ state: 'in-process' })
    expect(await line(true)).toBe('This is draft v1, not the signed version.')
    filing.read = answer({ repositoryDocumentId: 'e_r1' })
    expect(await line(true)).toBe('This is draft v1, not the signed version. The signed copy is in the Repository.')
  })
  it('outside legal: nothing is asked, the first sentence alone', async () => {
    filing.read = answer({ repositoryDocumentId: 'e_r1' })
    filing.asked = []
    expect(await line(false)).toBe('This is draft v1, not the signed version.')
    expect(filing.asked.every((id) => id === undefined)).toBe(true)
  })
})
