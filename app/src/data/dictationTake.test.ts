import { describe, expect, it } from 'vitest'
import {
  applyDictationResult,
  clearDictationTake,
  getTranscriptAfterClear,
  mapPosition,
  restartDictationTake,
  splitAtDraft,
  startDictationTake,
  typedDuringTake,
} from './dictationTake'

describe('startDictationTake', () => {
  it('starts at the caret', () => {
    expect(startDictationTake('hello world', 5, 5)).toMatchObject({ from: 5, to: 5 })
  })
  it('starts at the end of text nobody clicked into', () => {
    expect(startDictationTake('hello', 0, 0)).toMatchObject({ from: 5, to: 5 })
  })
  it('starts at 0 in an empty box', () => {
    expect(startDictationTake('', 0, 0)).toMatchObject({ from: 0, to: 0 })
  })
})

describe('applyDictationResult', () => {
  it('writes words into an empty box as a draft', () => {
    const take = startDictationTake('', 0, 0)
    const r = applyDictationResult('', take, 'hello there', { from: 0, to: 0 })
    expect(r.text).toBe('hello there')
    expect(r.take).toMatchObject({ from: 0, to: 11, lastTranscript: 'hello there' })
    expect(r.draft).toEqual({ from: 0, to: 11 })
  })
  it('puts a space before words that follow text', () => {
    const take = startDictationTake('Review', 6, 6)
    const r = applyDictationResult('Review', take, 'the NDA', { from: 6, to: 6 })
    expect(r.text).toBe('Review the NDA')
  })
  it('puts a space after words dropped before text', () => {
    const take = startDictationTake('NDA', 0, 0)
    // a box with text and caret at 0 takes speech at the end, so place it explicitly
    const r = applyDictationResult('NDA', { ...take, from: 0, to: 0 }, 'Review the', { from: 0, to: 0 })
    expect(r.text).toBe('Review the NDA')
  })
  it('replaces interim words with the revised result', () => {
    let r = applyDictationResult('', startDictationTake('', 0, 0), 'helo', { from: 0, to: 0 })
    r = applyDictationResult(r.text, r.take, 'hello world', r.draft)
    expect(r.text).toBe('hello world')
  })
})

describe('typing during a take', () => {
  it('keeps the spoken words and adds later ones at the caret', () => {
    let r = applyDictationResult('', startDictationTake('', 0, 0), 'hello', { from: 0, to: 0 })
    const typed = `${r.text}, `
    const t = typedDuringTake(r.text, typed, typed.length, r.take, r.draft)
    expect(t.draft).toEqual({ from: 0, to: 7 })
    r = applyDictationResult(typed, t.take, 'hello world', t.draft)
    expect(r.text).toBe('hello, world')
  })
})

describe('clearDictationTake', () => {
  it('drops only the words since the last keystroke', () => {
    let r = applyDictationResult('Hi', startDictationTake('Hi', 2, 2), 'there', { from: 2, to: 2 })
    expect(r.text).toBe('Hi there')
    r = clearDictationTake(r.text, r.take, r.draft)
    expect(r.text).toBe('Hi')
  })
})

describe('restartDictationTake', () => {
  it('starts the next browser session after what was said', () => {
    const r = applyDictationResult('', startDictationTake('', 0, 0), 'one', { from: 0, to: 0 })
    const next = applyDictationResult(r.text, restartDictationTake(r.take), 'two', r.draft)
    expect(next.text).toBe('one two')
  })
})

describe('getTranscriptAfterClear', () => {
  it('skips cleared words in the same session', () => {
    expect(getTranscriptAfterClear('one two three', 'one two')).toBe('three')
  })
  it('keeps everything from a new session', () => {
    expect(getTranscriptAfterClear('four five', 'one two')).toBe('four five')
  })
})

describe('mapPosition', () => {
  it('moves positions after an insert', () => {
    expect(mapPosition(5, 'abcdefg', 'abXXcdefg', 1)).toBe(7)
  })
  it('leaves positions before a change', () => {
    expect(mapPosition(1, 'abcdefg', 'abXXcdefg', 1)).toBe(1)
  })
  it('sides with assoc at the insert point', () => {
    expect(mapPosition(2, 'abcd', 'abXcd', -1)).toBe(2)
    expect(mapPosition(2, 'abcd', 'abXcd', 1)).toBe(3)
  })
})

describe('splitAtDraft', () => {
  it('splits around the draft', () => {
    expect(splitAtDraft('Hi there', { from: 2, to: 8 })).toEqual(['Hi', ' there', ''])
  })
  it('is null with no draft text', () => {
    expect(splitAtDraft('Hi', { from: 2, to: 2 })).toBeNull()
  })
})
