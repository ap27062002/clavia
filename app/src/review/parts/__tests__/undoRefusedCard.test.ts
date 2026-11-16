// B1.11: an Undo refused because the applied words changed since says so on the applied card, and
// offers Re-run (legal-document.undo-suggestion.r.a-changed-clause-is-not-undone).
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import SuggestionCard, { UNDO_CHANGED_SINCE } from '../SuggestionCard'

const suggestion = {
  position: 'preferred',
  redline: [{ type: 'equal', text: 'Notices must be given in writing.' }],
  redlineJoin: '',
} as never
const noop = () => undefined
const render = (undoRefusedWhy?: string) =>
  renderToStaticMarkup(
    createElement(SuggestionCard, {
      suggestion,
      isApplied: true,
      isPending: false,
      isDismissed: false,
      onUndo: noop,
      onRerun: noop,
      ...(undoRefusedWhy ? { undoRefusedWhy } : {}),
    }),
  )

describe('the applied card after an Undo', () => {
  it('says the clause changed since and offers Re-run, keeping Applied and Undo', () => {
    const html = render(UNDO_CHANGED_SINCE)
    expect(html).toContain('changed in the document since it was applied')
    expect(html).toContain('Re-run')
    expect(html).toContain('Applied')
    expect(html).toContain('Undo')
  })

  it('shows no note and no Re-run when its Undo was not refused', () => {
    const html = render()
    expect(html).not.toContain('word-rv-applied-note')
    expect(html).not.toContain('Re-run')
  })
})
