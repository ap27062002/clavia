// A clause waiting for its verdict shows the prototype's row spinner (.jv-rowspin) in its mark's
// place and its title as is, with no shimmer (LB-571, 2026-11-17).
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import ClauseRow from '../ClauseRow'

const row = (isRunning: boolean) =>
  renderToStaticMarkup(
    createElement(ClauseRow, {
      clause: { id: 'c1', title: 'Venue', position: 'unscored' } as never,
      isOpen: false,
      isRunning,
      onOpen: () => undefined,
    }),
  )

describe('a clause waiting for its verdict (LB-571)', () => {
  it('shows the row spinner, named for a screen reader', () => {
    const html = row(true)
    expect(html).toContain('<span aria-label="Analyzing" class="word-rv-rowspin" role="img"></span>')
    expect(html).not.toContain('cv-ring')
  })

  it('shows no spinner once the run is over', () => {
    expect(row(false)).not.toContain('word-rv-rowspin')
  })
})
