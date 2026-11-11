// The line between a page and its right-hand pane is held at both limits (canvas.set-width,
// LB-584): the pane at least 380 pixels, the page left with at least 360.
import { describe, expect, it } from 'vitest'
import { PAGE_MIN, PANE_MIN, clampPaneWidth, dragSplit } from './splitDrag'

describe('clampPaneWidth', () => {
  // a host 1200 wide whose right edge is at 1400
  const right = 1400
  const host = 1200

  it('follows the pointer between the limits', () => {
    expect(clampPaneWidth(800, right, host)).toBe(600)
  })

  it('keeps the pane at least 380 wide', () => {
    expect(PANE_MIN).toBe(380)
    expect(clampPaneWidth(1300, right, host)).toBe(380)
    expect(clampPaneWidth(1500, right, host)).toBe(380)
  })

  it('leaves the page at least 360 wide', () => {
    expect(PAGE_MIN).toBe(360)
    expect(clampPaneWidth(0, right, host)).toBe(host - 360)
  })

  it('lets the pane floor win on a host too narrow for both', () => {
    expect(clampPaneWidth(0, 700, 700)).toBe(380)
  })
})

describe('dragSplit', () => {
  // the window's listeners, without a DOM (this suite runs in node)
  const win = new EventTarget()
  const g = globalThis as unknown as Record<string, unknown>
  g.addEventListener = win.addEventListener.bind(win)
  g.removeEventListener = win.removeEventListener.bind(win)
  const at = (type: string, clientX: number) => win.dispatchEvent(Object.assign(new Event(type), { clientX }))
  const start = () => {
    const host = { clientWidth: 1200, dataset: {} as Record<string, string>, getBoundingClientRect: () => ({ right: 1400 }) }
    const ends: number[] = []
    const down = { button: 0, clientX: 900, preventDefault: () => {} } as unknown as React.PointerEvent<HTMLElement>
    dragSplit(down, host as unknown as HTMLElement, { move: () => {}, end: (w) => ends.push(w) })
    return { host, ends }
  }

  it('keeps the width it ended at when let go', () => {
    const { host, ends } = start()
    at('pointermove', 800)
    at('pointerup', 800)
    expect(ends).toEqual([600])
    expect(host.dataset.dragging).toBeUndefined()
  })

  it('a cancelled drag ends on the width it was at, not on the cancel’s own position', () => {
    const { host, ends } = start()
    at('pointermove', 800)
    at('pointercancel', 0)
    expect(ends).toEqual([600])
    expect(host.dataset.dragging).toBeUndefined()
    at('pointerup', 500)
    expect(ends).toEqual([600])
  })
})
