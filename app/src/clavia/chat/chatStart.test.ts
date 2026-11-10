import { describe, expect, it } from 'vitest'
import { CONVERSATION_PLACEHOLDER, dockPlaceholder, hasStarted, showsOpening } from './chatStart'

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

describe("the dock's placeholder (LB-563, screen.composer.box)", () => {
  const home = 'Ask anything, or hand over a piece of work…'

  it("New Chat's home box keeps its own question", () => {
    expect(dockPlaceholder({ home: true, opening: true, placeholder: home })).toBe(home)
  })

  it('says Write a message… once New Chat is a conversation, sent or reopened from History', () => {
    expect(CONVERSATION_PLACEHOLDER).toBe('Write a message…')
    expect(dockPlaceholder({ home: true, opening: false, placeholder: home })).toBe('Write a message…')
  })

  it("any other chat keeps its host's placeholder", () => {
    const pb = 'Ask Clavia to change this playbook…'
    expect(dockPlaceholder({ home: false, opening: false, placeholder: pb })).toBe(pb)
  })
})
