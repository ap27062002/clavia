// The template chat's box and question card keys (chatKeys.ts).
import { describe, expect, it } from 'vitest'
import { askSendOn, questionCardKey } from '@/clavia/templates/chat/chatKeys'

describe('the template chat box keeps a typed message while the reply runs (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)', () => {
  it('send is off while the reply runs, though the box holds words', () => {
    expect(askSendOn('QA test only - also add a non-solicit clause', 0, true)).toBe(false)
    expect(askSendOn('', 1, true)).toBe(false)
  })
  it('send comes on when the reply ends, with the words still there', () => {
    expect(askSendOn('QA test only - also add a non-solicit clause', 0, false)).toBe(true)
    expect(askSendOn('', 1, false)).toBe(true)
  })
  it('send stays off with neither words nor a file', () => {
    expect(askSendOn('   ', 0, false)).toBe(false)
  })
})

describe('question card keys (chat-turn.r.question-card-keys)', () => {
  const card = { options: 3, marked: 0 as number | null, mayMoveOn: true }
  const key = (k: string, more: Partial<{ typing: boolean; onButton: boolean }> = {}, s: Partial<typeof card> = {}) =>
    questionCardKey({ key: k, typing: false, onButton: false, ...more }, { ...card, ...s })

  it('keys 1 to 4 pick the option of that number, and no number past the options', () => {
    expect(key('3')).toEqual({ pick: 2 })
    expect(key('1')).toEqual({ pick: 0 })
    expect(key('4')).toBeNull()
    expect(key('4', {}, { options: 4 })).toEqual({ pick: 3 })
    expect(key('5', {}, { options: 6 })).toBeNull()
    expect(key('0')).toBeNull()
  })

  it('Enter is the main button, only when the main button is on', () => {
    expect(key('Enter')).toEqual({ next: true })
    expect(key('Enter', {}, { mayMoveOn: false })).toBeNull()
  })

  it('Enter on Back, Skip or the main button itself is left to that button', () => {
    expect(key('Enter', { onButton: true })).toBeNull()
  })

  it('while typing in Something else, 2 types and picks nothing, and Enter does not move the card on', () => {
    expect(key('2', { typing: true })).toBeNull()
    expect(key('Enter', { typing: true })).toBeNull()
    expect(key('ArrowDown', { typing: true })).toBeNull()
  })

  it('up and down move the marked option, wrapping at the ends', () => {
    expect(key('ArrowDown')).toEqual({ pick: 1 })
    expect(key('ArrowUp')).toEqual({ pick: 2 })
    expect(key('ArrowDown', {}, { marked: 2 })).toEqual({ pick: 0 })
  })

  it('with nothing marked, down marks the first option and up the last', () => {
    expect(key('ArrowDown', {}, { marked: null })).toEqual({ pick: 0 })
    expect(key('ArrowUp', {}, { marked: null })).toEqual({ pick: 2 })
  })

  it('other keys do nothing', () => {
    expect(key('a')).toBeNull()
    expect(key('Tab')).toBeNull()
  })
})
