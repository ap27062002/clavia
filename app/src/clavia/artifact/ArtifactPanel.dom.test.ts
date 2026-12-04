// @vitest-environment happy-dom
// The line between a chat and what it opened holds the canvas between 50% and 70% of the room the
// two share beside the 7px split: the chat 30% and the canvas 70% at its widest, 50/50 at its
// narrowest (canvas.set-width.r.neither-side-may-be-squeezed-away, Atlas LB-2135). Every chat that
// docks a canvas (Edit with Chat on a template or a playbook, Describe, Upload, Extract, a request
// chat) draws it through this one panel, so the limit is tested here once.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/clavia/artifact/ArtifactViewer', () => ({ default: () => null }))

import ArtifactPanel from './ArtifactPanel'
import { useArtifactStore } from './artifactStore'
import { KEY_STEP } from '@/clavia/shared/splitDrag'

// the main area beside the rail: 1607 wide, so 1600 of room beside the 7px split, its right edge at 1847
const HOST_W = 1607
const RIGHT = 1847
const ROOM = HOST_W - 7
// where the keyboard tests start the canvas: between the shares, so a step moves either way
const CANVAS_AT = 900

let host: HTMLDivElement
let root: Root

beforeEach(() => {
  useArtifactStore.setState({ width: null })
  host = document.createElement('div')
  host.className = 'main'
  Object.defineProperty(host, 'clientWidth', { configurable: true, value: HOST_W })
  host.getBoundingClientRect = () => ({ right: RIGHT, left: RIGHT - HOST_W, top: 0, bottom: 800, width: HOST_W, height: 800, x: RIGHT - HOST_W, y: 0, toJSON: () => ({}) })
  document.body.appendChild(host)
  root = createRoot(host)
  act(() => root.render(createElement(MemoryRouter, null, createElement(ArtifactPanel))))
})

afterEach(() => {
  act(() => root.unmount())
  host.remove()
})

const drag = (from: number, to: number) => {
  const line = host.querySelector<HTMLElement>('.split')!
  act(() => {
    line.dispatchEvent(new PointerEvent('pointerdown', { button: 0, clientX: from, bubbles: true }))
  })
  act(() => {
    window.dispatchEvent(new PointerEvent('pointermove', { clientX: to }))
    window.dispatchEvent(new PointerEvent('pointerup', { clientX: to }))
  })
  return useArtifactStore.getState().width!
}

describe('the chat and its canvas: 30/70 at most, 50/50 at least (LB-2135)', () => {
  it('dragged as wide as it goes, the canvas is 70% of the room and the chat 30%', () => {
    const w = drag(RIGHT - 900, 0)
    expect(w).toBeCloseTo(ROOM * 0.7, 5)
    expect(ROOM - w).toBeCloseTo(ROOM * 0.3, 5)
  })

  it('dragged as narrow as it goes, the canvas and the chat are 50% each', () => {
    const w = drag(RIGHT - 900, RIGHT)
    expect(w).toBeCloseTo(ROOM * 0.5, 5)
  })

  it('between the limits the canvas follows the pointer', () => {
    expect(drag(RIGHT - 900, RIGHT - 1000)).toBe(1000)
  })
})

// The panel's width is where the arrows take their step from; happy-dom measures every box 0 wide, so the
// rect reads the canvas's width now — as the real panel's does, the store being what the last press left.
const panelAt = () => {
  const panel = host.querySelector<HTMLElement>('.artifact-panel')!
  panel.getBoundingClientRect = () => {
    const w = useArtifactStore.getState().width ?? CANVAS_AT
    return { right: RIGHT, left: RIGHT - w, top: 0, bottom: 800, width: w, height: 800, x: RIGHT - w, y: 0, toJSON: () => ({}) }
  }
}

const press = (key: string, from?: number) => {
  if (from !== undefined) useArtifactStore.setState({ width: from })
  panelAt()
  const line = host.querySelector<HTMLElement>('.split')!
  act(() => {
    line.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
  })
  return useArtifactStore.getState().width
}

describe('the arrow keys move the line and Home and End take it to each limit (LB-2050)', () => {
  const SHARES = { min: ROOM * 0.5, max: ROOM * 0.7 }

  beforeEach(() => {
    // the canvas is open beside the conversation, as Shell writes it
    host.dataset.artifact = 'open'
    host.dataset.expanded = 'false'
  })

  it('an arrow moves the line one step the way it points: left widens the canvas, right narrows it', () => {
    expect(press('ArrowLeft', CANVAS_AT)).toBe(CANVAS_AT + KEY_STEP)
    expect(press('ArrowRight', CANVAS_AT)).toBe(CANVAS_AT - KEY_STEP)
  })

  it('Home takes the line to its left end, the canvas at its widest', () => {
    expect(press('Home', CANVAS_AT)).toBeCloseTo(SHARES.max, 5)
  })

  it('End takes the line to its right end, the canvas at its narrowest', () => {
    expect(press('End', CANVAS_AT)).toBeCloseTo(SHARES.min, 5)
  })

  it('no arrow press takes either side past its limit, however many are pressed', () => {
    press('ArrowLeft', CANVAS_AT)
    for (let i = 0; i < 40; i++) press('ArrowLeft')
    expect(useArtifactStore.getState().width).toBeCloseTo(SHARES.max, 5)
    expect(ROOM - useArtifactStore.getState().width!).toBeCloseTo(ROOM * 0.3, 5)
    press('ArrowRight', CANVAS_AT)
    for (let i = 0; i < 40; i++) press('ArrowRight')
    expect(useArtifactStore.getState().width).toBeCloseTo(SHARES.min, 5)
    expect(ROOM - useArtifactStore.getState().width!).toBeCloseTo(ROOM * 0.5, 5)
  })

  it('the width a key lands on is written the way a drag ends, held inside the shares', () => {
    press('ArrowLeft', CANVAS_AT)
    const w = useArtifactStore.getState().width!
    expect(host.style.getPropertyValue('--artifact-w')).toBe(`clamp(var(--artifact-min), ${w}px, var(--artifact-max))`)
  })

  it('a key that moves nothing leaves the width alone', () => {
    expect(press('ArrowUp', CANVAS_AT)).toBe(CANVAS_AT)
    expect(host.style.getPropertyValue('--artifact-w')).toBe('')
  })

  it('with nothing open the line answers no key', () => {
    host.dataset.artifact = 'closed'
    expect(press('ArrowLeft', CANVAS_AT)).toBe(CANVAS_AT)
  })

  it('while the canvas is full screen the line answers no key', () => {
    host.dataset.expanded = 'true'
    expect(press('Home', CANVAS_AT)).toBe(CANVAS_AT)
  })
})

describe('a dragged width stays inside the shares (LB-2135 review)', () => {
  it('dragged to the widest twice, the second ending on the width already kept, .main still holds the clamp', () => {
    const first = drag(RIGHT - 900, 0)
    // Shell is not mounted here, so nothing re-renders the style: what the drag itself writes is what stays
    const second = drag(RIGHT - 900, 0)
    expect(second).toBe(first)
    const v = host.style.getPropertyValue('--artifact-w')
    expect(v.startsWith('clamp(')).toBe(true)
    expect(v).toBe(`clamp(var(--artifact-min), ${first}px, var(--artifact-max))`)
  })
})

describe('with the chat’s Comments open, the shares are of the room beside them (LB-2135 review)', () => {
  const COMMENTS_W = 300
  // the room the chat and the canvas share: the main area less the 7px split and the Comments column
  const SHARED = HOST_W - 7 - COMMENTS_W
  // the canvas's right edge is the Comments column's left edge
  const EDGE = RIGHT - COMMENTS_W

  beforeEach(() => {
    host.dataset.comments = 'open'
    const cc = document.createElement('aside')
    cc.className = 'cc-panel'
    cc.getBoundingClientRect = () => ({ right: RIGHT, left: EDGE, top: 0, bottom: 800, width: COMMENTS_W, height: 800, x: EDGE, y: 0, toJSON: () => ({}) })
    host.appendChild(cc)
  })

  it('dragged as wide as it goes, the canvas is 70% of that room', () => {
    expect(drag(EDGE - 600, 0)).toBeCloseTo(SHARED * 0.7, 5)
  })

  it('dragged as narrow as it goes, the canvas is 50% of that room', () => {
    expect(drag(EDGE - 600, RIGHT)).toBeCloseTo(SHARED * 0.5, 5)
  })

  it('between the limits the canvas follows the pointer, measured from the Comments column', () => {
    expect(drag(EDGE - 600, EDGE - 700)).toBe(700)
  })
})
