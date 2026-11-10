// The Playbook tab's filter button (LB-264): it wears the picked status's mark, and the list
// glyph only for "All clauses".
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import PositionFilter from '../../parts/PositionFilter'
import type { ClausePosition } from '../../types'

const render = (value: ClausePosition | undefined) =>
  renderToStaticMarkup(
    createElement(PositionFilter, {
      counts: { preferred: 3, fallback: 2, unacceptable: 1 },
      others: { missing: 1, none: 0, unscored: 0 },
      value,
      onChange: () => {},
    }),
  )

describe('PositionFilter button', () => {
  it('shows the list glyph and "All clauses" when nothing is picked', () => {
    const html = render(undefined)
    expect(html).toContain('lucide-list')
    expect(html).not.toContain('word-rv-mark')
    expect(html).toContain('All clauses')
  })

  it.each(['preferred', 'fallback', 'unacceptable', 'missing', 'none'] as const)(
    'wears the %s mark, not the list glyph, once that status is picked',
    (position) => {
      const html = render(position)
      expect(html).toContain(`data-position="${position}"`)
      expect(html).not.toContain('lucide-list')
    },
  )

  it('changes its mark when the picked status changes', () => {
    expect(render('preferred')).not.toEqual(render('unacceptable'))
    expect(render('unacceptable')).toContain('data-position="unacceptable"')
    expect(render('unacceptable')).not.toContain('data-position="preferred"')
  })
})
