import { describe, expect, it } from 'vitest'

import type { IntakeCardView } from '@/data'
import { SKIP, SUBMIT, commentMessage, requestSuggestions } from '../requestSuggestions'

const view = (more: Partial<IntakeCardView>): IntakeCardView => ({ schemaVersion: 1, requestId: 'r1', state: 'draft', ...more })

describe('what the request chat offers under its latest reply', () => {
  it('offers nothing before there is a request', () => {
    expect(requestSuggestions(undefined)).toEqual([])
    expect(requestSuggestions(view({ state: 'empty' }))).toEqual([])
  })

  it('offers Skip while Clavia still asks for something, and Submit once the request can go', () => {
    expect(requestSuggestions(view({ missing: ['Counterparty'], submit: { enabled: false } }))).toEqual([{ kind: 'say', text: SKIP }])
    expect(requestSuggestions(view({ missing: ['Counterparty'], submit: { enabled: true } }))).toEqual([
      { kind: 'say', text: SKIP },
      { kind: 'say', text: SUBMIT },
    ])
    expect(requestSuggestions(view({ missing: [], submit: { enabled: true } }))).toEqual([{ kind: 'say', text: SUBMIT }])
  })

  it('offers only the way to open the request once it is with legal', () => {
    expect(requestSuggestions(view({ state: 'submitted', missing: ['x'], submit: { enabled: true, open: { number: 'RQ-1201' } } }))).toEqual([
      { kind: 'open', text: 'Open RQ-1201', number: 'RQ-1201' },
    ])
  })
})

describe('a comment sent to the assistant', () => {
  it('names the place it is about, then what should change', () => {
    expect(commentMessage('Needed by', ' By Friday ')).toBe('On the request\'s "Needed by": By Friday')
    expect(commentMessage('  ', 'Shorter title')).toBe('Shorter title')
  })
})
