// @vitest-environment happy-dom
// The review's wait follows the prototype's loading card (prototype/src/review.js "The loading
// card, while a playbook is run"; LB-571, 2026-11-17): "Reviewing" over "<document> with the
// <playbook> Playbook", a sliding bar, and three steps turning on every 520 ms. The last step
// stays on until the run's first verdict swaps the card for the list.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import RunProgressCard, { RUN_STEP_MS, RUN_STEPS, runCardLabel, runStepStates, withPlaybookWord } from '../RunProgressCard'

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

const stateOf = () => [...host.querySelectorAll('.word-rv-progress-steps li')].map((li) => li.getAttribute('data-state'))

describe('the review loading card (LB-571)', () => {
  it('reads as the prototype: the document icon, "Reviewing", the bold line, the bar and the three steps', () => {
    act(() => root.render(createElement(RunProgressCard, { label: 'MSA.docx with the Vendor Playbook' })))
    const card = host.querySelector('.word-rv-progress > .word-rv-progress-card')!
    expect(card.getAttribute('role')).toBe('status')
    expect(card.querySelector('.word-rv-progress-doc .word-rv-progress-docic svg')).not.toBeNull()
    expect(card.querySelector('.word-rv-progress-eyebrow')?.textContent).toBe('Reviewing')
    expect(card.querySelector('.word-rv-progress-t b')?.textContent).toBe('MSA.docx with the Vendor Playbook')
    expect(card.querySelector('.word-rv-progress-bar > .word-rv-progress-fill')).not.toBeNull()
    expect([...card.querySelectorAll('.word-rv-progress-steps li')].map((li) => li.textContent)).toEqual([...RUN_STEPS])
    expect(RUN_STEPS).toEqual(['Reading clauses and tracked changes', 'Picking the playbook', 'Checking each clause against the playbook'])
  })

  it('turns the steps on one after another every 520 ms, then holds the last one on', () => {
    act(() => root.render(createElement(RunProgressCard, { label: 'x' })))
    expect(stateOf()).toEqual(['on', 'todo', 'todo'])
    expect(host.querySelector('li[data-state="on"] .word-rv-progress-spin')).not.toBeNull()
    act(() => { vi.advanceTimersByTime(RUN_STEP_MS) })
    expect(stateOf()).toEqual(['done', 'on', 'todo'])
    expect(host.querySelector('li[data-state="done"] .word-rv-progress-st svg')).not.toBeNull()
    act(() => { vi.advanceTimersByTime(RUN_STEP_MS) })
    expect(stateOf()).toEqual(['done', 'done', 'on'])
    act(() => { vi.advanceTimersByTime(RUN_STEP_MS * 20) })
    expect(stateOf()).toEqual(['done', 'done', 'on'])
  })

  it('steps before the one on are done, after it to do', () => {
    expect(runStepStates(0)).toEqual(['on', 'todo', 'todo'])
    expect(runStepStates(2)).toEqual(['done', 'done', 'on'])
  })

  it('names the document with the playbook, adding "Playbook" only when the name lacks it', () => {
    expect(withPlaybookWord('Vendor')).toBe('Vendor Playbook')
    expect(withPlaybookWord('Mutual NDA playbook')).toBe('Mutual NDA playbook')
    expect(runCardLabel('MSA.docx', 'Vendor')).toBe('MSA.docx with the Vendor Playbook')
    expect(runCardLabel('MSA.docx', '  ')).toBe('MSA.docx')
  })
})
