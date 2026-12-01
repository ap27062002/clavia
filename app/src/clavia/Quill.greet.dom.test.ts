// @vitest-environment happy-dom
// The quill's greet plays once and then settles (LB-1733, prototype/src/app.js
// "quillEl('greet', { cls: 'home-glyph', then: 'idle' })").
//
// The greet is a CSS animation on the drawn svg, and a CSS animation restarts when its element is
// replaced. React compares `dangerouslySetInnerHTML` by identity, so a fresh `{ __html }` object on
// every render made React re-set innerHTML and put a new svg under the same span — the animation
// ran again from the top. This draws the real component and re-renders it, so the identity of the
// drawn svg is what the test reads.
import { act, createElement as h } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ClaviaQuill } from './Quill'

let host: HTMLDivElement
let root: Root

const drawn = () => host.querySelector('.home-glyph svg.cq-svg')

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  vi.useFakeTimers()
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
})

afterEach(async () => {
  await act(async () => root.unmount())
  vi.useRealTimers()
  host.remove()
})

describe("the quill's greet (LB-1733)", () => {
  it('keeps the same drawn svg when the component re-renders, so the greet is not restarted', async () => {
    const quill = () => h(ClaviaQuill, { tone: 'paper', className: 'home-glyph', state: 'greet', then: 'idle' })
    await act(async () => root.render(quill()))
    const first = drawn()
    expect(first).toBeTruthy()
    await act(async () => root.render(quill()))
    await act(async () => root.render(quill()))
    expect(drawn()).toBe(first)
  })

  it('settles into idle when the greet is over', async () => {
    await act(async () => root.render(h(ClaviaQuill, { tone: 'paper', className: 'home-glyph', state: 'greet', then: 'idle' })))
    expect(host.querySelector('.home-glyph')?.getAttribute('data-state')).toBe('greet')
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2800)
    })
    expect(host.querySelector('.home-glyph')?.getAttribute('data-state')).toBe('idle')
  })
})
