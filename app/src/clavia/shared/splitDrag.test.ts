// The line between a page and its right-hand pane is held at both limits: a request's document
// pane at least 380 pixels, the page left with at least 360 (LB-584); the chat's canvas between
// 50% and 70% of the room it shares with the chat (canvas.set-width, LB-2135).
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { CANVAS_MAX, CANVAS_MIN, PAGE_MIN, PANE_MIN, SPLIT_W, clampCanvasWidth, clampPaneWidth, dragSplit } from './splitDrag'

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

describe('clampCanvasWidth: the chat 30% and the canvas 70% at most, 50/50 at least (LB-2135)', () => {
  // the room the chat and the canvas share is 1000 wide, and its right edge is at 1400
  const right = 1400
  const room = 1000

  it('follows the pointer between the shares', () => {
    expect(clampCanvasWidth(800, right, room)).toBe(600)
  })

  it('stops the canvas at 70% at its widest, so the chat keeps 30%', () => {
    expect(CANVAS_MAX).toBe(0.7)
    expect(clampCanvasWidth(0, right, room)).toBe(700)
    expect(room - clampCanvasWidth(-500, right, room)).toBe(300)
  })

  it('stops the canvas at 50% at its narrowest, so the chat has no more than half', () => {
    expect(CANVAS_MIN).toBe(0.5)
    expect(clampCanvasWidth(1300, right, room)).toBe(500)
    expect(clampCanvasWidth(2000, right, room)).toBe(500)
  })

  it('holds the same shares on a narrow room, with no pixel floor overriding them', () => {
    // 760 of room: 380 is 50%, so the old 360px floor for the chat would have pushed the canvas under 50%
    expect(clampCanvasWidth(0, 760, 760)).toBeCloseTo(532, 5)
    expect(clampCanvasWidth(760, 760, 760)).toBe(380)
  })
})

describe('the chat canvas in the main grid (clavia.css)', () => {
  const sheet = readFileSync(resolve(__dirname, '..', 'clavia.css'), 'utf8')
  it('opens at its widest, 70% of the room beside the 7px split, and keeps a dragged width inside 50%-70%', () => {
    expect(sheet).toMatch(/--artifact-min:\s*calc\(\(100% - 7px\) \* 0\.5\);/)
    expect(sheet).toMatch(/--artifact-max:\s*calc\(\(100% - 7px\) \* 0\.7\);/)
    expect(sheet).toMatch(/--artifact-w:\s*var\(--artifact-max\);/)
    expect(sheet).not.toMatch(/--artifact-w:\s*min\(70%, calc\(100% - 367px\)\)/)
  })
})

describe('dragSplit', () => {
  // the window's listeners, without a DOM (this suite runs in node)
  const win = new EventTarget()
  const g = globalThis as unknown as Record<string, unknown>
  g.addEventListener = win.addEventListener.bind(win)
  g.removeEventListener = win.removeEventListener.bind(win)
  const at = (type: string, clientX: number) => win.dispatchEvent(Object.assign(new Event(type), { clientX }))
  const start = (gutter?: number, clamp?: typeof clampCanvasWidth) => {
    const host = { clientWidth: 1200, dataset: {} as Record<string, string>, getBoundingClientRect: () => ({ right: 1400 }) }
    const ends: number[] = []
    const down = { button: 0, clientX: 900, preventDefault: () => {} } as unknown as React.PointerEvent<HTMLElement>
    dragSplit(down, host as unknown as HTMLElement, { move: () => {}, end: (w) => ends.push(w), gutter, clamp })
    return { host, ends }
  }

  it('a line with no gutter leaves the page 360 (the request page’s document pane)', () => {
    const { ends } = start()
    at('pointerup', 0)
    expect(ends).toEqual([1200 - 360])
  })

  it('the chat’s 7px split is taken out too, so the conversation keeps 360 beside it (LB-1410)', () => {
    expect(SPLIT_W).toBe(7)
    const { ends } = start(SPLIT_W)
    at('pointerup', 0)
    // pane + split + conversation fill the host, the conversation keeping 360
    expect(ends).toEqual([1200 - 7 - 360])
    expect(1200 - ends[0] - SPLIT_W).toBe(PAGE_MIN)
  })

  it('the chat’s canvas is held at 70% and 50% of the room beside its 7px split (LB-2135)', () => {
    const room = 1200 - SPLIT_W
    const wide = start(SPLIT_W, clampCanvasWidth)
    at('pointerup', 0)
    expect(wide.ends[0]).toBeCloseTo(room * 0.7, 5)
    const narrow = start(SPLIT_W, clampCanvasWidth)
    at('pointerup', 1400)
    expect(narrow.ends[0]).toBeCloseTo(room * 0.5, 5)
  })

  it('the gutter leaves the pane floor alone', () => {
    const { ends } = start(SPLIT_W)
    at('pointerup', 1400)
    expect(ends).toEqual([PANE_MIN])
  })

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
