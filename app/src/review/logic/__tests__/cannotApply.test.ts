// LB-542 0B, found in the LB-557 end-to-end pass: with an older version on show Apply is off, and
// the card says why in the page's own words where Apply would be, not by leaving a gap.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import SuggestionCard from '../../parts/SuggestionCard'
import type { ClauseSuggestion } from '../../types'

const OLDER = 'This is an older version. Go back to the latest to edit.'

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
    const html = render({ cannotApplyWhy: OLDER, onEditWithAi: () => Promise.resolve({ ok: true }) })
    expect(html).toContain(`<span class="word-rv-cannot-apply">${OLDER}</span>`)
    expect(html).not.toContain('Apply as tracked change')
  })

  it('shows the line even with no Edit with AI', () => {
    expect(render({ cannotApplyWhy: OLDER })).toContain(OLDER)
  })

  it('draws no line when Apply is on', () => {
    const html = render({ onApply: () => undefined, cannotApplyWhy: undefined })
    expect(html).not.toContain('word-rv-cannot-apply')
  })
})
