// Upload a New Version guesses whose version a file is from its name, as the prototype does.
// A wrong guess names the version wrongly ("Our revision" on their markup) without an error.
import { describe, expect, it } from 'vitest'
import { guessTheirs } from './UploadVersionDialog'

describe('guessTheirs', () => {
  it("reads the counterparty's first name, markup, comments or redline as theirs", () => {
    expect(guessTheirs('Al Noor NDA v3.docx', 'Al Noor Technology')).toBe(true)
    expect(guessTheirs('nda-markup.docx', 'Gulf Systems')).toBe(true)
    expect(guessTheirs('NDA with comments.docx', 'Gulf Systems')).toBe(true)
    expect(guessTheirs('NDA REDLINE.docx', 'Gulf Systems')).toBe(true)
  })
  it('reads anything else as ours', () => {
    expect(guessTheirs('NDA v4 clean.docx', 'Gulf Systems')).toBe(false)
  })
  it('is always ours with no counterparty, as the prototype only guesses when there is one', () => {
    expect(guessTheirs('nda-markup.docx', null)).toBe(false)
  })
  it('takes a counterparty name with regex marks as plain words', () => {
    // unescaped, A+B would match AAB
    expect(guessTheirs('AAB draft.docx', 'A+B Ltd')).toBe(false)
    expect(guessTheirs('A+B draft.docx', 'A+B Ltd')).toBe(true)
  })
})
