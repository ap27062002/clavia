// @vitest-environment happy-dom
// The dock lines up with the copilot's column where its layout puts it, not where a slide draws
// it for a moment (LB-1562): layoutBox takes off the moves of the column's own and its parents'
// transforms, up to the element that also holds the dock.
import { afterEach, describe, expect, it, vi } from 'vitest'
import { layoutBox } from './dockInsets'

const rect = (left: number, width: number) => ({ left, right: left + width, width, top: 0, bottom: 0, height: 0, x: left, y: 0, toJSON: () => ({}) }) as DOMRect

afterEach(() => {
  document.body.innerHTML = ''
  vi.restoreAllMocks()
})

/** the matrices the browser gives as computed transforms, by element id */
const transforms = (byId: Record<string, string>) =>
  vi.spyOn(window, 'getComputedStyle').mockImplementation((el) => ({ transform: byId[(el as Element).id] ?? 'none' }) as CSSStyleDeclaration)

describe('layoutBox', () => {
  it('takes a sliding row off the column, and stops at the parent the dock shares', () => {
    document.body.innerHTML = `
      <div id="shared"><div id="list"><div id="row"><div id="col"></div></div></div><div id="dock"></div></div>`
    // the copilot's row mid-slide (24px right), and a move on the parent both share, which moves the dock too
    transforms({ row: 'matrix(1, 0, 0, 1, 24, 1)', shared: 'matrix(1, 0, 0, 1, 50, 0)' })
    const col = document.getElementById('col')!
    col.getBoundingClientRect = () => rect(423, 760)
    expect(layoutBox(col, document.getElementById('dock')!)).toEqual({ left: 399, right: 1159, width: 760 })
  })

  it('leaves a column with nothing moving it as drawn', () => {
    document.body.innerHTML = `<div><div id="col"></div><div id="dock"></div></div>`
    transforms({})
    const col = document.getElementById('col')!
    col.getBoundingClientRect = () => rect(399, 760)
    expect(layoutBox(col, document.getElementById('dock')!)).toEqual({ left: 399, right: 1159, width: 760 })
  })
})
