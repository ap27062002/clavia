// @vitest-environment happy-dom
// QA, 16 Nov (Mutual NDA): a clause the playbook does not cover is titled with the document's own
// heading, number and all, so its row read "6 6. No Warranty". A title that already opens with the
// number shows it once (legal-document.run-playbook.r.a-clause-shows-its-section-number).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import type { DocumentHost } from '@/documentHost/types'
import type { ReviewedClause } from '../../types'
import { useSectionNumbers } from '../useSectionNumbers'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

let root: Root
let container: HTMLElement
let shown: ReviewedClause[] = []

function Probe({ host, clauses }: { host: DocumentHost; clauses: ReviewedClause[] }) {
  shown = useSectionNumbers(host, clauses, false)
  return null
}

const clause = (id: string, title: string, clauseText: string, position = 'none') =>
  ({ id, title, clauseText, position }) as unknown as ReviewedClause

const hostReading = (numbers: string[]) =>
  ({ available: true, sectionNumbers: async () => numbers }) as unknown as DocumentHost

beforeEach(() => {
  container = document.createElement('div')
  root = createRoot(container)
  shown = []
})
afterEach(() => {
  act(() => root.unmount())
})

describe('the section number before a clause title', () => {
  it('is left off a title that already opens with it, and kept on one that does not', async () => {
    const clauses = [
      clause('warranty', '6. No Warranty', 'Confidential Information is provided "as is".'),
      clause('remedies', '7 Remedies', 'The Parties agree that a breach may cause harm.'),
      clause('notices', 'Notices', 'Notices must be in writing.', 'unacceptable'),
      clause('law', 'Governing Law', 'This Agreement is governed by the laws of India.', 'fallback'),
    ]
    await act(async () => root.render(createElement(Probe, { host: hostReading(['6', '7', '8.2', '9']), clauses })))
    expect(shown.map((row) => row.section)).toEqual([undefined, undefined, '8.2', '9'])
  })

  it('still shows a number that differs from the one the title opens with', async () => {
    const clauses = [clause('law', '8. General', '8.1 Governing law and jurisdiction.')]
    await act(async () => root.render(createElement(Probe, { host: hostReading(['8.1']), clauses })))
    expect(shown[0]?.section).toBe('8.1')
  })
})

// QA, 16 Nov: a missing clause added as "8. Indemnification and Liability" showed no number on its
// card: a missing clause was never looked up. Once added, it is found by what the add wrote.
describe('an added missing clause', () => {
  it('shows the number its add wrote, and one not added shows none', async () => {
    const seen: (string | undefined)[][] = []
    const host = {
      available: true,
      sectionNumbers: async (texts: (string | undefined)[]) => {
        seen.push(texts)
        return texts.map((text) => (text?.startsWith('8. Indemnification') ? '8' : undefined))
      },
    } as unknown as DocumentHost
    const clauses = [
      { id: 'indemnity', title: 'Indemnification and Liability', position: 'missing' },
      { id: 'audit', title: 'Audit', position: 'missing' },
    ] as unknown as ReviewedClause[]
    const added = new Map([['indemnity', "8. Indemnification and Liability\nEach Party's liability is limited."]])
    function AddedProbe() {
      shown = useSectionNumbers(host, clauses, false, added)
      return null
    }
    await act(async () => root.render(createElement(AddedProbe)))
    expect(seen.at(-1)).toEqual(["8. Indemnification and Liability\nEach Party's liability is limited."])
    expect(shown.map((row) => row.section)).toEqual(['8', undefined])
  })
})

describe('a clause found only by its quotes (in two places)', () => {
  it('shows every section its quotes are in, once each, in document order: "8.3, 8.5"', async () => {
    const host = {
      available: true,
      sectionNumbers: async (texts: (string | undefined)[]) =>
        texts.map((text) => (text?.startsWith('If any') ? '8.5' : text?.startsWith('This Agreement is the entire') ? '8.3' : text?.startsWith('Each party waives') ? '8.5' : undefined)),
    } as unknown as DocumentHost
    const clauses = [
      {
        id: 'general',
        title: 'General Provisions',
        position: 'unacceptable',
        quotes: ['If any provision is held invalid.', 'This Agreement is the entire agreement.', 'Each party waives nothing.', 'Not in the document.'],
      },
      { id: 'audit', title: 'Audit', position: 'missing', quotes: ['If any provision is held invalid.'] },
    ] as unknown as ReviewedClause[]
    function QuotesProbe() {
      shown = useSectionNumbers(host, clauses, false)
      return null
    }
    await act(async () => root.render(createElement(QuotesProbe)))
    expect(shown.map((row) => row.section)).toEqual(['8.3, 8.5', undefined])
    // Go to takes the first quote: the one in 8.3, though the reasons listed 8.5's first
    expect(shown[0]?.quotes?.[0]).toBe('This Agreement is the entire agreement.')
  });
});
