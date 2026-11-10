import { describe, expect, it } from 'vitest'
import {
  bytesToBase64,
  commentsSignature,
  paragraphKey,
  pickOccurrence,
  placeEdit,
  pollDelay,
  toWordComment,
  wordSearchText,
} from '../plan'

// Book: legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds,
// legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds

describe('paragraphKey (the automation’s `key` closure)', () => {
  it('keeps letters and digits only, lower case', () => {
    expect(paragraphKey('3.1  The Term — is TWO (2) years.')).toBe('31thetermistwo2years')
  })

  it('keeps the last 60, so a clause number Word draws itself does not change it', () => {
    const words = 'The Receiving Party shall hold all Confidential Information in strict confidence and use it only for the Purpose.'
    const key = paragraphKey(words)
    expect(key).toHaveLength(60)
    expect(paragraphKey(`4.2 ${words}`)).toBe(key)
    expect(key.endsWith('onlyforthepurpose')).toBe(true)
  })

  it('counts letters of any script', () => {
    expect(paragraphKey('Société générale, §5')).toBe('sociétégénérale5')
  })
})

describe('placeEdit', () => {
  const texts = ['Title', '1. Purpose', 'The purpose clause.', '', '2. Term', 'Two years.', '3. Law', 'Delaware law.']
  const at = (t: string) => ({ text: t, key: paragraphKey(t) })

  it('replaces what is between the two neighbours, keeping empty paragraphs', () => {
    expect(placeEdit(texts, { after: at('1. Purpose'), before: at('3. Law'), wordWas: ['The purpose clause.', '2. Term', 'Two years.'] })).toEqual({
      after: 1,
      before: 6,
      replace: [2, 4, 5],
    })
  })

  it('a null neighbour is the start or the end of the document', () => {
    expect(placeEdit(texts, { after: null, before: at('1. Purpose'), wordWas: ['Title'] })).toEqual({ after: -1, before: 1, replace: [0] })
    expect(placeEdit(texts, { after: at('3. Law'), before: null, wordWas: ['Delaware law.'] })).toEqual({ after: 6, before: 8, replace: [7] })
  })

  it('an insert has nothing to replace', () => {
    expect(placeEdit(texts, { after: at('Two years.'), before: at('3. Law'), wordWas: [] })).toEqual({ after: 5, before: 6, replace: [] })
  })

  it('a neighbour Word no longer has: the edit waits', () => {
    expect(placeEdit(texts, { after: at('9. Gone'), before: at('3. Law'), wordWas: [] })).toBeNull()
    expect(placeEdit(texts, { after: at('3. Law'), before: at('1. Purpose'), wordWas: [] })).toBeNull()
  })

  it('the same neighbours twice: the gap Word had wins', () => {
    const twice = ['Signed', 'A', 'B', 'Signed', 'C', 'End']
    expect(placeEdit(twice, { after: at('Signed'), before: at('End'), wordWas: ['C'] })).toEqual({ after: 3, before: 5, replace: [4] })
    expect(placeEdit(twice, { after: at('Signed'), before: at('End'), wordWas: ['A', 'B', 'Signed', 'C'] })?.after).toBe(0)
  })
})

describe('Word’s comments', () => {
  const c = (id: string, resolved = false) => ({ id, author: 'Dev', text: `note ${id}`, quote: 'the words', resolved, replies: [] })

  it('the signature does not depend on the order Word lists them in', () => {
    expect(commentsSignature([c('2'), c('1')])).toBe(commentsSignature([c('1'), c('2')]))
  })

  it('the signature changes with a resolve or a reply', () => {
    const base = commentsSignature([c('1')])
    expect(commentsSignature([c('1', true)])).not.toBe(base)
    expect(commentsSignature([{ ...c('1'), replies: [{ author: 'Dev', text: 'ok' }] }])).not.toBe(base)
  })

  it('is read from Office.js in the shape the automation takes', () => {
    expect(
      toWordComment({ id: '7', authorName: 'Dev', content: 'Why?', resolved: true, quote: 'ten years', replies: [{ authorName: 'Ana', content: 'Fixed' }] }),
    ).toEqual({ id: '7', author: 'Dev', text: 'Why?', quote: 'ten years', resolved: true, replies: [{ author: 'Ana', text: 'Fixed' }] })
    expect(toWordComment({ content: 'no id' })).toBeNull()
  })
})

describe('placing a new comment', () => {
  it('Word’s search takes at most 255 characters and no ^ code', () => {
    expect(wordSearchText('a'.repeat(300))).toHaveLength(255)
    expect(wordSearchText('price ^p and more')).toBe('price')
    expect(wordSearchText('  two\n words ')).toBe('two words')
  })

  it('takes the occurrence-th hit (from 0), else the first', () => {
    expect(pickOccurrence(3, 2)).toBe(2)
    expect(pickOccurrence(3, 5)).toBe(0)
    expect(pickOccurrence(3, null)).toBe(0)
    expect(pickOccurrence(0, 0)).toBe(-1)
  })
})

describe('helpers', () => {
  it('base64 of bytes, in pieces', () => {
    const bytes = new Uint8Array(100_000).map((_, i) => i % 256)
    expect(Buffer.from(bytesToBase64(bytes), 'base64').equals(Buffer.from(bytes))).toBe(true)
  })

  it('a failed poll waits longer each time, up to 30 s', () => {
    expect(pollDelay(2000, 0)).toBe(2000)
    expect(pollDelay(2000, 2)).toBe(8000)
    expect(pollDelay(2000, 10)).toBe(30_000)
  })
})
