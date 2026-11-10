import { describe, expect, it } from 'vitest'

import { acceptChanges, hasUndoableAccept, undoAccept } from '@/word/engine/accept/acceptChanges'
import { applyClause } from '@/word/engine/apply/applyClause'
import { applyToSelection } from '@/word/engine/applyToSelection'
import { undoApply } from '@/word/engine/undo/undoApply'
import type { PlaybookBridge } from '@/word/bridge/types'
import { openDocument, watchWordSelection } from '@/word/office'

import { wordHostFrom } from '../useWordHost'

// LB-544: the Word host is a straight hand-over. Every call the review and Ask screens made to
// Word before the host existed is the same function now, so Word behaves exactly as it did.

const answer = async () => ({ ok: true, error: null, data: null })
const bridge = (available: boolean): PlaybookBridge => ({
  available,
  goto: answer,
  replace: answer,
  replaceUntracked: answer,
  comment: answer,
  documentText: answer,
  trackedChanges: answer,
})

describe('the Word document host', () => {
  it('reads and moves through the Word tool bundle', () => {
    const b = bridge(true)
    const host = wordHostFrom(b)
    expect(host.kind).toBe('word')
    expect(host.readText).toBe(b.documentText)
    expect(host.trackedChanges).toBe(b.trackedChanges)
    expect(host.goto).toBe(b.goto)
  })

  it('writes through the Word engine, the same calls as before', () => {
    const host = wordHostFrom(bridge(true))
    expect(host.apply).toBe(applyClause)
    expect(host.undo).toBe(undoApply)
    expect(host.accept).toBe(acceptChanges)
    expect(host.undoAccept).toBe(undoAccept)
    expect(host.hasUndoableAccept).toBe(hasUndoableAccept)
    expect(host.applyToSelection).toBe(applyToSelection)
  })

  it('names the file and follows the selection through Office.js', () => {
    const host = wordHostFrom(bridge(true))
    expect(host.source).toBe(openDocument)
    expect(host.onSelection).toBe(watchWordSelection)
  })

  it('can write only once the Word tools are here', () => {
    expect(wordHostFrom(bridge(false)).available).toBe(false)
    expect(wordHostFrom(bridge(true)).available).toBe(true)
  })
})
