// @vitest-environment happy-dom
// loop3 bug hunt (n16-orient, uk-msc-sched): a landscape page after a portrait first page was cut
// off both sides, as the frame was sized from the first page only. Review of #770: sizing the frame
// from the widest page instead shrank every portrait page to fit one landscape page; Word keeps the
// portrait scale and the wide page is simply wider.
import { describe, expect, it } from 'vitest'
import { FRAME_STYLE, measurePageWidths } from './render'

const pages = (...widths: string[]) => {
  const root = document.createElement('div')
  root.innerHTML = `<div class="docx-wrapper">${widths.map((w) => `<section class="docx" style="width: ${w}"></section>`).join('')}</div>`
  return root
}

describe('the frame is sized from the pages most of the document is on', () => {
  it('takes the most common page width, and the widest separately', () => {
    // 612pt (Letter portrait) twice, 792pt (landscape) once: 816px + the wrapper's two 12px gutters
    expect(measurePageWidths(pages('612pt', '792pt', '612pt'))).toEqual({ natural: 840, widest: 1080 })
    expect(measurePageWidths(pages('612pt'))).toEqual({ natural: 840, widest: 840 })
  })

  it('a tie goes to the first page’s width', () => {
    expect(measurePageWidths(pages('792pt', '612pt')).natural).toBe(1080)
  })

  it('skips a page whose width it cannot read, and gives none when no page has one', () => {
    expect(measurePageWidths(pages('50%', '595.3pt'))).toEqual({ natural: 818, widest: 818 })
    expect(measurePageWidths(pages('auto'))).toEqual({ natural: undefined, widest: undefined })
  })

  it('a narrower page sits centred, and a page wider than the frame starts at its left edge to scroll', () => {
    expect(FRAME_STYLE).toContain('align-items:safe center')
  })
})
