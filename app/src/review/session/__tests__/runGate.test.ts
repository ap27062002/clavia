import { describe, expect, it } from 'vitest'

import { mayRerun, onRunPressed } from '../runGate'

// B4.1: a second Run while one went started a new run and dropped the first, which went on on the
// server (legal-document.run-playbook.r.one-run-at-a-time).
const going = { playbookId: 'pilatus', startedAt: 1 }

describe('one run at a time in a pane', () => {
  it('refuses a run of another playbook while one goes', () => {
    expect(onRunPressed(going, 'nda', false)).toBe('refuse')
    expect(onRunPressed(going, 'tyson', true)).toBe('refuse')
  })

  it('shows the playbook whose run is the one going, without starting another', () => {
    expect(onRunPressed(going, 'pilatus', false)).toBe('show')
  })

  it('with no run going, runs a playbook not reviewed yet and shows one already reviewed', () => {
    expect(onRunPressed(undefined, 'nda', false)).toBe('start')
    expect(onRunPressed(undefined, 'tyson', true)).toBe('show')
  })

  it('Re-run waits for the run going to end', () => {
    expect(mayRerun(going)).toBe(false)
    expect(mayRerun(undefined)).toBe(true)
  })
})
