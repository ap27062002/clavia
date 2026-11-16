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
  it('keeps who an email went to, read after the chip (LB-630)', () => {
    expect(tidyLine('emailed v1 of Mutual NDA to Apoorva Ankit', undefined, { v: 1 })).toEqual({
      what: 'emailed',
      body: undefined,
      after: 'to Apoorva Ankit',
    })
    expect(tidyLine('emailed v3 of Mutual NDA to Omar Haddad and 2 others', undefined, { v: 3 }).after).toBe('to Omar Haddad and 2 others')
    expect(tidyLine('emailed v1 of Mutual NDA to omar@acme.com and 1 other', undefined, { v: 1 }).after).toBe('to omar@acme.com and 1 other')
    expect(tidyLine('emailed v2 of Mutual NDA to them', undefined, { v: 2 }).after).toBe('to them')
    // a title that says " to " itself: the names are the last " to " part
    expect(tidyLine('emailed v1 of Amendment to MSA to Apoorva Ankit', undefined, { v: 1 })).toEqual({
      what: 'emailed',
      body: undefined,
      after: 'to Apoorva Ankit',
    })
  })
  it('keeps an email line whole when its document is gone, or it names another version', () => {
    expect(tidyLine('emailed v1 of Mutual NDA to Apoorva Ankit', undefined, undefined)).toEqual({
      what: 'emailed v1 of Mutual NDA to Apoorva Ankit',
      body: undefined,
    })
    expect(tidyLine('emailed v1 of Mutual NDA to Apoorva Ankit', undefined, { v: 2 }).what).toBe('emailed v1 of Mutual NDA to Apoorva Ankit')
  })
  it('leaves an email reply to the row, which reads "replied" and the words under it', () => {
    expect(tidyLine('replied: Looks good, thanks.', undefined, undefined)).toEqual({ what: 'replied: Looks good, thanks.', body: undefined })
  })
  it('reads every other line as before, with nothing after the chip', () => {
    expect(tidyLine('added v2 of Amendment to MSA: Second turn', undefined, { v: 2 })).toEqual({ what: 'added', body: 'Second turn' })
    expect(tidyLine('added v2 of Amendment to MSA', undefined, { v: 2 })).toEqual({ what: 'added', body: undefined })
    expect(tidyLine('published v2 of Mutual NDA: Clean (from Word)', undefined, { v: 2 })).toEqual({ what: 'published', body: 'Clean (from Word)' })
    expect(tidyLine('commented on v1 of Mutual NDA: @Sujal to check', undefined, { v: 1 })).toEqual({ what: 'commented', body: '@Sujal to check' })
    expect(tidyLine('moved this to In Review', undefined, undefined)).toEqual({ what: 'moved this to In Review', body: undefined })
    expect(tidyLine('added Sujal Aggarwal to the deal team', undefined, undefined)).toEqual({ what: 'added Sujal Aggarwal to the deal team', body: undefined })
    expect(tidyLine('set Due to 2026-11-20', undefined, undefined).what).toBe('set Due to 20 Nov')
  })
  it('says a field\'s date the way the header does, and leaves a typed one alone', () => {
    expect(tidyLine('changed Due to 2026-11-07', undefined, undefined).what).toBe('changed Due to 7 Nov')
    expect(tidyLine('renamed this to “Board pack 2026-11-07”', undefined, undefined).what).toBe('renamed this to “Board pack 2026-11-07”')
  })
})
