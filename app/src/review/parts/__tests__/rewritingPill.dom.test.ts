// @vitest-environment happy-dom
// While Edit with AI rewrites a wording, the foot shows the prototype's busy pill — the quill at
// work and "Rewriting" — where the button stood, Apply still beside it, and the wording breathes
// (prototype/src/review.js aiRow, .jv-aipill.jv-busy; LB-571, 2026-11-17).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import type { RefineResult } from '../../session/useReviewSession'
import SuggestionCard from '../SuggestionCard'

let host: HTMLDivElement
let root: Root
beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
})
afterEach(() => {
  act(() => root.unmount())
  host.remove()
})

const suggestion = {
  position: 'preferred',
  redline: [{ type: 'equal', text: 'Notices must be given in writing.' }],
  redlineJoin: '',
} as never

describe('Edit with AI at work (LB-571)', () => {
  it('swaps the button for the busy pill until the new wording lands', async () => {
    let answer: (result: RefineResult) => void = () => undefined
    const onEditWithAi = () => new Promise<RefineResult>((resolve) => { answer = resolve })
    act(() => root.render(createElement(SuggestionCard, { suggestion, isApplied: false, isPending: false, isDismissed: false, onApply: () => undefined, onEditWithAi })))

    const button = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Edit with AI'))!
    act(() => { button.click() })
    const input = host.querySelector<HTMLInputElement>('.word-rv-refine input')!
    act(() => {
      const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
      set.call(input, 'shorter')
      input.dispatchEvent(new Event('input', { bubbles: true }))
    })
    act(() => { host.querySelector<HTMLButtonElement>('.word-rv-send')!.click() })

    const pill = host.querySelector('.word-rv-card-foot .word-rv-ai-busy')!
    expect(pill.getAttribute('role')).toBe('status')
    expect(pill.querySelector('.cq.cq-s-work')).not.toBeNull()
    expect(pill.querySelector('.word-rv-ai-busy-w')?.textContent).toBe('Rewriting')
    expect([...host.querySelectorAll('button')].some((b) => b.textContent?.includes('Edit with AI'))).toBe(false)
    expect(host.querySelector('.word-rv-redline')?.getAttribute('data-rewriting')).toBe('true')

    await act(async () => { answer({ ok: true }) })
    expect(host.querySelector('.word-rv-ai-busy')).toBeNull()
    expect([...host.querySelectorAll('button')].some((b) => b.textContent?.includes('Edit with AI'))).toBe(true)
  })
})
