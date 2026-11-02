// An activity line says each thing once: the chip carries "on v2", and a date reads as a date.
import { describe, expect, it } from 'vitest'
import { tidyLine } from './activityLine'

describe('tidyLine', () => {
  it('leaves "on v2" to the chip and moves what was said to the body', () => {
    expect(tidyLine('commented on v2 of One-way NDA (harshal): is two years right?', undefined, { v: 2 })).toEqual({
      what: 'commented',
      body: 'is two years right?',
    })
    expect(tidyLine('replied on v2: Yes, two years.', undefined, { v: 2 })).toEqual({ what: 'replied', body: 'Yes, two years.' })
    expect(tidyLine('resolved a comment on v2', undefined, { v: 2 })).toEqual({ what: 'resolved a comment', body: undefined })
    expect(tidyLine('handed a comment on v1 to Sujal Aggarwal', undefined, { v: 1 })).toEqual({ what: 'handed a comment to Sujal Aggarwal', body: undefined })
  })
  it('leaves a new version\'s number to the chip too, and its name to the body', () => {
    expect(tidyLine('added v2 of One-way NDA: One way nda V2', undefined, { v: 2 })).toEqual({ what: 'added', body: 'One way nda V2' })
    expect(tidyLine('published v1 of Mutual NDA: First draft', undefined, { v: 1 })).toEqual({ what: 'published', body: 'First draft' })
  })
  it('keeps the words when the line has no chip, or names another version', () => {
    expect(tidyLine('resolved a comment on v2', undefined, undefined).what).toBe('resolved a comment on v2')
    expect(tidyLine('resolved a comment on v2', undefined, { v: 3 }).what).toBe('resolved a comment on v2')
    expect(tidyLine('renamed v2 from A to B', undefined, { v: 2 }).what).toBe('renamed v2 from A to B')
  })
  it('keeps a body the row already has', () => {
    expect(tidyLine('commented on v2: short', 'the whole note', { v: 2 }).body).toBe('the whole note')
  })
  it('says a field\'s date the way the header does, and leaves a typed one alone', () => {
    expect(tidyLine('changed Due to 2026-11-07', undefined, undefined).what).toBe('changed Due to 7 Nov')
    expect(tidyLine('renamed this to “Board pack 2026-11-07”', undefined, undefined).what).toBe('renamed this to “Board pack 2026-11-07”')
  })
})
