// @vitest-environment node
// LB-1569: Read activity's answer as the Activity tab draws it (legal-template.r.activity-lines-newest-first).
import { describe, expect, it } from 'vitest'
import { activityLinesOf, isClaviaLine, whatParts } from '@/clavia/templates/page/details/activityRead'

describe('activityLinesOf', () => {
  it('reads data.lines, newest first, with who, what and when', () => {
    const lines = activityLinesOf({
      lines: [
        { id: 'a', who: { userId: 'u-matt', name: 'Matt Rivera' }, what: 'opened in Word', at: 2000 },
        { id: 'b', who: { userId: 'u-roger', name: 'Roger Bennett' }, what: 'published v4', at: 1000 },
      ],
    })
    expect(lines).toEqual([
      { id: 'a', userId: 'u-matt', name: 'Matt Rivera', what: 'opened in Word', at: 2000 },
      { id: 'b', userId: 'u-roger', name: 'Roger Bennett', what: 'published v4', at: 1000 },
    ])
  })

  it('puts the lines newest first again when they come out of order; one with no time goes last; a tie keeps the server order', () => {
    const lines = activityLinesOf({
      lines: [
        { id: 'old', what: 'created the template', at: 1 },
        { id: 'none', what: 'archived' },
        { id: 'new1', what: 'published v2', at: 5 },
        { id: 'new2', what: 'commented', at: 5 },
      ],
    })
    expect(lines.map((l) => l.id)).toEqual(['new1', 'new2', 'old', 'none'])
    expect(Number.isNaN(lines[3]!.at)).toBe(true)
  })

  it('drops a line with no words, gives a line with no id one, and reads a numeric user id as text', () => {
    const lines = activityLinesOf({ lines: [{ id: 'x', what: '  ', at: 3 }, { who: { userId: 42 as unknown as string }, what: 'restored', at: 2 }, null] })
    expect(lines).toEqual([{ id: 'line-1', userId: '42', name: '', what: 'restored', at: 2 }])
  })

  it('a time of 0 is a time not set: the line keeps no date, never 1 Jan 1970', () => {
    const lines = activityLinesOf({ lines: [{ id: 'z', what: 'archived', at: 0 }] })
    expect(Number.isNaN(lines[0]!.at)).toBe(true)
  })

  it('an answer with no lines is no lines', () => {
    expect(activityLinesOf(undefined)).toEqual([])
    expect(activityLinesOf({})).toEqual([])
    expect(activityLinesOf({ lines: 'no' })).toEqual([])
  })
})

describe('whatParts', () => {
  it('turns each version number into a vN tag', () => {
    expect(whatParts('published v4')).toEqual([{ text: 'published ' }, { version: 4 }])
    expect(whatParts('restored v3 into the draft')).toEqual([{ text: 'restored ' }, { version: 3 }, { text: ' into the draft' }])
    expect(whatParts('Clavia saved v12')).toEqual([{ text: 'Clavia saved ' }, { version: 12 }])
  })
  it('leaves words with no version number alone, and a v inside a word is not a version', () => {
    expect(whatParts('opened in Word')).toEqual([{ text: 'opened in Word' }])
    expect(whatParts('changed Type to nv2x')).toEqual([{ text: 'changed Type to nv2x' }])
  })
})

describe('isClaviaLine (Clavia’s own lines carry no face, as the prototype’s trail)', () => {
  it('a line the server names Clavia, by id or by name with no id', () => {
    expect(isClaviaLine({ userId: 'clavia', name: '' })).toBe(true)
    expect(isClaviaLine({ userId: '', name: 'Clavia' })).toBe(true)
    expect(isClaviaLine({ userId: 'u-roger', name: 'Roger Bennett' })).toBe(false)
    // a person who happens to be called Clavia keeps their face
    expect(isClaviaLine({ userId: 'u-9', name: 'Clavia' })).toBe(false)
  })
})
