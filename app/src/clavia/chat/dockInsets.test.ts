import { describe, expect, it } from 'vitest'
import { dockInsets } from './dockInsets'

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
