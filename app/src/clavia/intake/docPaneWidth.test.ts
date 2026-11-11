// A request's dragged document pane is kept as its share of the page (LB-584).
import { describe, expect, it } from 'vitest'
import { docPaneFr, docPaneVars } from './docPaneWidth'

describe('docPaneFr', () => {
  it('gives the document its share in fr against the request\'s 1fr', () => {
    expect(docPaneFr(600, 1200)).toBe(1)
    expect(docPaneFr(800, 1200)).toBe(2)
  })

  it('never divides by nothing', () => {
    expect(Number.isFinite(docPaneFr(500, 500))).toBe(true)
  })
})

describe('docPaneVars', () => {
  it('writes the track and where the line sits', () => {
    expect(docPaneVars(1.5)).toEqual({ '--rqp-doc-fr': '1.5fr', '--rqp-doc-n': '1.5' })
  })
})
