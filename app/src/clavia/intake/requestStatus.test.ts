// The status set the Intake screens draw, and the glyph map beside it.
//
// `STATUS_STYLE[k]` is indexed unguarded wherever a status is drawn — the badge, the menu item,
// the list's filter swatch — so a status offered without a glyph is not a missing icon, it is a
// crash on the row that holds it. These two lists are declared apart and must stay in step.

import { describe, expect, it } from 'vitest'
import { REQUEST_STATUSES, STATUS_STYLE } from '@/clavia/intake/common'
import { REQUEST_STATUS_LABEL } from '@/data/intakeRecords'

describe('the request statuses the screens offer', () => {
  // legal-request.s.*: the store's seven, less `draft`, which is never offered.
  it('offers the store\'s seven, in the order the screenshot shows', () => {
    expect(REQUEST_STATUSES).toEqual([
      'new',
      'drafting',
      'negotiation',
      'waiting',
      'signature',
      'done',
      'cancelled',
    ])
  })

  it('draws every one of them with a glyph and a colour', () => {
    for (const k of REQUEST_STATUSES) {
      expect(STATUS_STYLE[k]?.svg, `no glyph for ${k}`).toMatch(/^<svg /)
      expect(STATUS_STYLE[k]?.color, `no colour for ${k}`).toMatch(/^#[0-9A-Fa-f]{6}$/)
    }
  })

  it('has no glyph for a status it does not offer', () => {
    expect(Object.keys(STATUS_STYLE).sort()).toEqual([...REQUEST_STATUSES].sort())
  })

  // One shape per status: the screenshot gives each its own glyph, so two sharing one would
  // leave a pair told apart by colour alone.
  it('gives each status its own shape', () => {
    const shapes = REQUEST_STATUSES.map((k) => STATUS_STYLE[k]!.svg)
    expect(new Set(shapes).size).toBe(REQUEST_STATUSES.length)
  })

  it('names every one of them, and never offers the draft status', () => {
    for (const k of REQUEST_STATUSES) {
      expect(REQUEST_STATUS_LABEL[k]).toBeTruthy()
    }
    expect(REQUEST_STATUSES).not.toContain('draft')
    // `draft` is still stored and still has a word, for DraftCanvas to read
    expect(REQUEST_STATUS_LABEL.draft).toBe('Draft')
  })
})
