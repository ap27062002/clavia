// The Gathering edits pill (LB-258): www's size, with "N of M" back on its right end.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import RunStatusBar from '../../parts/RunStatusBar'

const render = (done: number, total: number) => renderToStaticMarkup(createElement(RunStatusBar, { done, total }))

describe('RunStatusBar', () => {
  it('shows "N of M" after the dots, on the pill', () => {
    const html = render(7, 20)
    expect(html).toContain('class="word-rv-run-status"')
    expect(html).toContain('<span class="word-rv-run-count">7 of 20</span>')
    expect(html.indexOf('Gathering edits')).toBeLessThan(html.indexOf('word-review-dots'))
    expect(html.indexOf('word-review-dots')).toBeLessThan(html.indexOf('word-rv-run-count'))
  })

  it('never shows more finished than the total', () => {
    expect(render(25, 20)).toContain('<span class="word-rv-run-count">20 of 20</span>')
  })

  it('shows 0 of M before any clause has finished', () => {
    expect(render(0, 12)).toContain('<span class="word-rv-run-count">0 of 12</span>')
  })

  it('leaves the count out when the playbook has no clauses', () => {
    const html = render(0, 0)
    expect(html).toContain('Gathering edits')
    expect(html).not.toContain('word-rv-run-count')
  })
})
