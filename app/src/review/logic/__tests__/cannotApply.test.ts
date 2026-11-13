// LB-542 0B, found in the LB-557 end-to-end pass: with the version on show read only (since the PM's
// 9 Nov rulings, the version out for signature or signed; no longer an older version) Apply is off, and
// the card says why in the page's own words where Apply would be, not by leaving a gap.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import SuggestionCard from '../../parts/SuggestionCard'
import type { ClauseSuggestion } from '../../types'

const READ_ONLY = 'Out for signature or signed, so it is read only.'

const suggestion: ClauseSuggestion = {
  redlineJoin: ' ',
  position: 'preferred',
  redline: [{ text: 'This Agreement lasts for ' }, { text: 'one', change: 'deleted' }, { text: 'two', change: 'inserted' }, { text: ' years.' }],
}

const render = (props: Record<string, unknown>) =>
  renderToStaticMarkup(
    createElement(SuggestionCard, { suggestion, isApplied: false, isDismissed: false, isPending: false, ...props }),
  )

describe('a card whose Apply is off', () => {
  it('says why where Apply would be', () => {
    const html = render({ cannotApplyWhy: READ_ONLY, onEditWithAi: () => Promise.resolve({ ok: true }) })
    expect(html).toContain(`<span class="word-rv-cannot-apply">${READ_ONLY}</span>`)
    expect(html).not.toContain('Apply as tracked change')
  })

  it('shows the line even with no Edit with AI', () => {
    expect(render({ cannotApplyWhy: READ_ONLY })).toContain(READ_ONLY)
  })

  it('draws no line when Apply is on', () => {
    const html = render({ onApply: () => undefined, cannotApplyWhy: undefined })
    expect(html).not.toContain('word-rv-cannot-apply')
  })
})
