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

// the main area beside the rail: 1607 wide, so 1600 of room beside the 7px split, its right edge at 1847
const HOST_W = 1607
const RIGHT = 1847
const ROOM = HOST_W - 7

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
