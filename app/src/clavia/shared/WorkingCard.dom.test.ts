// @vitest-environment happy-dom
// The working card's failure buttons and its leave, as the prototype's working-card.js draws
// them (LB-571): Try again then Close, under the steps (the signature dialog keeps LB-631's
// Close then Try again at the right); Close runs leave() — the quill says done,
// the card holds 400ms, fades 250ms, and only then goes.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { WorkingCard } from './WorkingCard'

let host: HTMLDivElement
let root: Root
beforeEach(() => {
  vi.useFakeTimers()
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
})
afterEach(() => {
  act(() => root.unmount())
  host.remove()
  vi.useRealTimers()
})

const steps = [{ label: 'Uploading' }, { label: 'Reading the document' }]

describe('WorkingCard on a failure (LB-571)', () => {
  it('offers Try again then Close, in one row under the steps', () => {
    act(() => root.render(createElement(WorkingCard, { title: 'Reading MSA', steps, at: 1, failed: 'It broke.', onRetry: () => {}, onClose: () => {} })))
    const row = host.querySelector('.wc-actions')!
    expect(row.className).toBe('wc-actions')
    expect([...row.querySelectorAll('button')].map((b) => b.textContent)).toEqual(['Try again', 'Close'])
    expect(host.querySelector('.wc-step.is-failed .wc-note.is-bad')?.textContent).toBe('It broke.')
  })

  it('puts Close then Try again at the right in a dialog footer’s place (actionsEnd, LB-631)', () => {
    act(() => root.render(createElement(WorkingCard, { title: 'Making MSA a DocuSign draft', steps, at: 1, failed: 'It broke.', onRetry: () => {}, onClose: () => {}, actionsEnd: true })))
    const row = host.querySelector('.wc-actions')!
    expect(row.className).toBe('wc-actions wc-actions--end')
    expect([...row.querySelectorAll('button')].map((b) => b.textContent)).toEqual(['Close', 'Try again'])
  })

  it('leaves on Close: held 400ms, faded 250ms, then onClose', () => {
    const onClose = vi.fn()
    act(() => root.render(createElement(WorkingCard, { title: 'Reading MSA', steps, at: 1, failed: 'It broke.', onClose })))
    act(() => (host.querySelector('.wc-actions button') as HTMLButtonElement).click())
    expect(host.querySelector('.wc-mark')?.getAttribute('data-state')).toBe('done')
    act(() => vi.advanceTimersByTime(399))
    expect(host.querySelector('.wc-card')!.classList.contains('wc-leaving')).toBe(false)
    act(() => vi.advanceTimersByTime(1))
    expect(host.querySelector('.wc-card')!.classList.contains('wc-leaving')).toBe(true)
    expect(onClose).not.toHaveBeenCalled()
    act(() => vi.advanceTimersByTime(250))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('fades a finished card after the 400ms hold', () => {
    act(() => root.render(createElement(WorkingCard, { title: 'Reading MSA', steps, at: 2 })))
    expect(host.querySelector('.wc-card')!.classList.contains('wc-leaving')).toBe(false)
    act(() => vi.advanceTimersByTime(400))
    expect(host.querySelector('.wc-card')!.classList.contains('wc-leaving')).toBe(true)
  })
})
