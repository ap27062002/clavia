import { describe, expect, it } from 'vitest'

import { nextPlaybookDockAction } from './PlaybookChatGate'

// LB-913: the gate closed the docked playbook on a short-lived refusal and never opened it again
describe('nextPlaybookDockAction', () => {
  const base = { refused: false, closedByGate: false, ready: true, opens: true, docked: true }
  it('a refusal closes a docked panel and remembers it', () => {
    expect(nextPlaybookDockAction({ ...base, refused: true, opens: false })).toEqual({ action: 'close', closedByGate: true })
  })
  it('refused, then allowed: the panel docks again', () => {
    expect(nextPlaybookDockAction({ ...base, closedByGate: true, docked: false })).toEqual({ action: 'open', closedByGate: false })
  })
  it('a refusal that holds leaves it closed', () => {
    expect(nextPlaybookDockAction({ ...base, refused: true, opens: false, closedByGate: true, docked: false })).toEqual({ action: null, closedByGate: true })
  })
  it('a panel the person closed is never reopened', () => {
    expect(nextPlaybookDockAction({ ...base, docked: false })).toEqual({ action: null, closedByGate: false })
  })
  it('still settling: waits', () => {
    expect(nextPlaybookDockAction({ ...base, ready: false, closedByGate: true, docked: false })).toEqual({ action: null, closedByGate: true })
  })
})
