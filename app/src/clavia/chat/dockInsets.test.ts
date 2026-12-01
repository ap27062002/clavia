import { describe, expect, it } from 'vitest'
import { dockInsets, translateX } from './dockInsets'

const box = (left: number, width: number) => ({ left, width, right: left + width })

describe('dockInsets', () => {
  it('pads the dock to the copilot column (a playbook chat at 1440px, its panel closed)', () => {
    // the dock spans the chat (x 280, 1160 wide); the column is 760 wide at x 481
    expect(dockInsets(box(280, 1160), box(481, 760))).toEqual({ l: 201, r: 199, w: 760 })
  })

  it('keeps a column at a half pixel its full width', () => {
    const at = dockInsets(box(280, 1160), box(480.5, 760))!
    expect(1160 - at.l - at.r).toBe(760)
  })

  it('follows a column narrowed by a panel beside the chat', () => {
    expect(dockInsets(box(280, 527), box(300, 492))).toEqual({ l: 20, r: 15, w: 492 })
  })

  it('gives up on a column that is not laid out or not inside the dock', () => {
    expect(dockInsets(box(280, 1160), box(0, 0))).toBeNull()
    expect(dockInsets(box(280, 0), box(481, 760))).toBeNull()
    expect(dockInsets(box(280, 400), box(260, 760))).toBeNull()
  })
})

describe('translateX', () => {
  it('reads the sideways move of a plain move, 2d or 3d (the copilot sliding a sent message in)', () => {
    expect(translateX('matrix(1, 0, 0, 1, 64.5013, 1.84289)')).toBe(64.5013)
    expect(translateX('matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 24.86, 0.71, 0, 1)')).toBe(24.86)
  })

  it('reads nothing from no transform, or one that scales or turns', () => {
    expect(translateX('none')).toBe(0)
    expect(translateX('')).toBe(0)
    expect(translateX('matrix(0.5, 0, 0, 0.5, 10, 0)')).toBe(0)
    expect(translateX('matrix(0, 1, -1, 0, 10, 0)')).toBe(0)
  })

  it('takes the slide off the column, so the box lines up with where the column rests (LB-1562)', () => {
    // measured mid-slide at 1280px with the menu open: the column drawn 24.86px right of its place
    const drawn = box(399 + 24.86, 760)
    const dx = translateX('matrix(1, 0, 0, 1, 24.86, 0.71)')
    const at = dockInsets(box(280, 1000), { left: drawn.left - dx, right: drawn.right - dx, width: drawn.width })!
    expect(at.l).toBeCloseTo(119)
    expect(at.r).toBeCloseTo(121)
  })
})
