import { describe, expect, it } from 'vitest'

import type { LiveBlock } from '@/data/liveDoc'

import { locateClause, NOT_IN_DOCUMENT } from './locate'

// LB-547: a review card's or a chat's quote is found in the request document's blocks the way
// the Word locator finds it in Word's paragraphs.

const block = (id: string, text: string): LiveBlock => ({ id, type: 'paragraph', text, hash: `h-${id}` })

const doc = [
  block('b1', 'Mutual NDA'),
  block('b2', 'Confidentiality'),
  block('b3', 'Each party shall keep the other’s Confidential Information secret.'),
  block('b4', 'This duty lasts for two years after the Agreement ends.'),
  block('b5', ''),
  block('b6', 'Governing law'),
  block('b7', 'This Agreement is governed by the laws of England and Wales.'),
]

describe('finding a clause in a request document', () => {
  it('finds the block that holds the words, ignoring case, spaces and quote style', () => {
    expect(locateClause(doc, "each party  shall keep the OTHER'S confidential information secret.")).toEqual({
      ok: true,
      blockIds: ['b3'],
      exact: true,
    })
  })

  it('finds part of a block', () => {
    expect(locateClause(doc, 'governed by the laws of England')).toEqual({ ok: true, blockIds: ['b7'], exact: true })
  })

  it('finds a clause that runs over several blocks', () => {
    const quote = 'Confidential Information secret.\nThis duty lasts for two years'
    expect(locateClause(doc, quote)).toEqual({ ok: true, blockIds: ['b3', 'b4'], exact: true })
  })

  it('finds a clause the analysis quoted loosely, by its words', () => {
    // a list marker the document does not type, and one word changed
    const quote = '(a) Each party must keep the other’s Confidential Information secret.'
    expect(locateClause(doc, quote)).toEqual({ ok: true, blockIds: ['b3'], exact: false })
  })

  it('takes in the neighbours that are still the clause', () => {
    const quote =
      '1. Each party must keep the other’s Confidential Information secret. This duty lasts two years after the Agreement ends.'
    const found = locateClause(doc, quote)
    expect(found).toEqual({ ok: true, blockIds: ['b3', 'b4'], exact: false })
  })

  it('says so when the words are no longer in the document', () => {
    expect(locateClause(doc, 'The Supplier shall indemnify the Customer against all losses.')).toEqual({
      ok: false,
      reason: NOT_IN_DOCUMENT,
    })
  })

  it('does not guess from a word or two', () => {
    expect(locateClause(doc, 'Agreement')).toEqual({ ok: true, blockIds: ['b4'], exact: true })
    expect(locateClause(doc, 'Payment terms')).toEqual({ ok: false, reason: NOT_IN_DOCUMENT })
  })

  it('refuses an empty quote', () => {
    expect(locateClause(doc, '  \n ')).toEqual({ ok: false, reason: 'There is no clause text to look for.' })
  })
})
