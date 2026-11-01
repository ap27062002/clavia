import { describe, expect, it } from 'vitest'

import type { RedlineSpan } from '@/word/review/types'

import type { CardOption } from '../cardModel'
import { optionRedline } from '../clauseDiff'

const option = (wording: string): CardOption => ({ strength: 'strong', wording, isDeletion: false })

const sides = (spans: RedlineSpan[]) => ({
  original: spans.filter((span) => span.change !== 'inserted').map((span) => span.text).join(''),
  updated: spans.filter((span) => span.change !== 'deleted').map((span) => span.text).join(''),
})

// The redline is drawn in whole words and phrases, as the ChargePoint card's is: a bracketed
// placeholder is struck and replaced as a whole, never a bracket kept with its words changed.
describe('the card redline, in words and phrases', () => {
  it('strikes "[New Delhi]" whole and inserts "[Bengaluru]" whole', () => {
    const original = 'The courts at [New Delhi] have exclusive jurisdiction.'
    const updated = 'The courts at [Bengaluru] have exclusive jurisdiction.'

    const spans = optionRedline(original, option(updated))

    expect(spans).toEqual([
      { text: 'The courts at ' },
      { text: '[New Delhi]', change: 'deleted' },
      { text: '[Bengaluru]', change: 'inserted' },
      { text: ' have exclusive jurisdiction.' },
    ])
    expect(sides(spans)).toEqual({ original, updated })
  })

  it('strikes a deleted trailing bullet as one red phrase, and inserts nothing', () => {
    const original =
      'is required to be disclosed by law; or • is approved for release by prior written authorisation of the Disclosing Party.'
    const updated = 'is required to be disclosed by law.'

    const spans = optionRedline(original, option(updated))

    expect(spans).toEqual([
      { text: 'is required to be disclosed by law' },
      {
        text: '; or • is approved for release by prior written authorisation of the Disclosing Party',
        change: 'deleted',
      },
      { text: '.' },
    ])
    expect(sides(spans)).toEqual({ original, updated })
  })

  it('marks a pure insertion as one green phrase, and strikes nothing', () => {
    const original = 'Either party may terminate this Agreement.'
    const updated = 'Either party may terminate this Agreement on thirty (30) days written notice.'

    const spans = optionRedline(original, option(updated))

    expect(spans).toEqual([
      { text: 'Either party may terminate this Agreement' },
      { text: ' on thirty (30) days written notice', change: 'inserted' },
      { text: '.' },
    ])
    expect(sides(spans)).toEqual({ original, updated })
  })

  it('swaps a multi-word phrase as one struck phrase then one inserted phrase', () => {
    const original = 'governed by the laws of the State of California and'
    const updated = 'governed by the laws of England and Wales and'

    const spans = optionRedline(original, option(updated))

    expect(spans.filter((span) => span.change)).toEqual([
      { text: 'the State of California', change: 'deleted' },
      { text: 'England and Wales', change: 'inserted' },
    ])
    expect(sides(spans)).toEqual({ original, updated })
  })
})
