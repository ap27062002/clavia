import { describe, expect, it } from 'vitest'

import type { Clause } from '@/clavia/data/playbooks'

import { findPlaybookClause, toPlaybookClause } from '../storedPlaybook'

const clause = (over: Partial<Clause> = {}): Clause => ({
  id: 'playbook-saas-liability',
  topic: 'Limitation of liability',
  section: 'Risk',
  covers: '',
  preferred: 'Twelve months of fees.',
  walkaway: 'Uncapped liability.',
  preferred_language: '',
  walkaway_language: '',
  fallbacks: [],
  ...over,
})

describe("a Legal Brain playbook's clause, as View playbook clause shows it", () => {
  it('carries its starting position, what it will not accept, and every fallback, all four', () => {
    const fallbacks = ['One', 'Two', 'Three', 'Four'].map((text) => ({ text, language: '' }))
    expect(toPlaybookClause(clause({ fallbacks }))).toEqual({
      id: 'playbook-saas-liability',
      title: 'Limitation of liability',
      startingPosition: 'Twelve months of fees.',
      notAcceptable: ['Uncapped liability.'],
      fallbacks: ['One', 'Two', 'Three', 'Four'],
      // nothing drafted: each place offers its position as written (LB-263)
      places: [
        { label: 'Starting position', position: 'preferred', wording: 'Twelve months of fees.' },
        { label: 'Fallback 1', position: 'fallback', wording: 'One' },
        { label: 'Fallback 2', position: 'fallback', wording: 'Two' },
        { label: 'Fallback 3', position: 'fallback', wording: 'Three' },
        { label: 'Fallback 4', position: 'fallback', wording: 'Four' },
      ],
    })
  })

  it('leaves out a gap the editor keeps under a later fallback, and an empty not-acceptable', () => {
    const fallbacks = [{ text: 'One', language: '' }, { text: ' ', language: 'drafted' }, { text: 'Three', language: '' }]
    expect(toPlaybookClause(clause({ walkaway: ' ', fallbacks }))).toMatchObject({
      notAcceptable: [],
      fallbacks: ['One', 'Three'],
    })
  })

  it('is found by title, case and spaces ignored', () => {
    const clauses = [toPlaybookClause(clause())]
    expect(findPlaybookClause(clauses, '  limitation OF liability ')?.id).toBe('playbook-saas-liability')
    expect(findPlaybookClause(clauses, 'Termination')).toBeUndefined()
    expect(findPlaybookClause(clauses, undefined)).toBeUndefined()
  })
})
