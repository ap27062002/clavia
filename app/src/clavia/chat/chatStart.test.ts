import { describe, expect, it } from 'vitest'
import { hasStarted, showsOpening } from './chatStart'

describe('a copilot chat starts on its first send and stays started (LB-485)', () => {
  it('starts the moment the person sends, before the copilot shows the message', () => {
    expect(hasStarted(false, { sent: true })).toBe(true)
  })

  it('starts when a message shows or a reply begins (a suggestion, or a resumed chat)', () => {
    expect(hasStarted(false, { hasMessage: true })).toBe(true)
    expect(hasStarted(false, { generating: true })).toBe(true)
  })

  it('has not started with no signal', () => {
    expect(hasStarted(false, {})).toBe(false)
  })

  it('stays started when the copilot is empty again while the new conversation loads', () => {
    expect(hasStarted(true, { hasMessage: false, generating: false })).toBe(true)
  })
})

describe("New Chat's home (LB-485)", () => {
  it('shows on an empty New Chat that has not started', () => {
    expect(showsOpening({ home: true, empty: true, started: false })).toBe(true)
  })

  it('goes once the chat has started, even while the copilot draws its empty state again', () => {
    expect(showsOpening({ home: true, empty: true, started: true })).toBe(false)
  })

  it('never shows on a chat that is not New Chat', () => {
    expect(showsOpening({ home: false, empty: true, started: false })).toBe(false)
  })
})
