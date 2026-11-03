// Upload a New Version guesses whose version a file is from its name, as the prototype does.
// A wrong guess names the version wrongly ("Our revision" on their markup) without an error.
import { describe, expect, it, vi } from 'vitest'
import { guessTheirs, uploadThenClose } from './UploadVersionDialog'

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

// LB-342: a failed upload of a new version keeps the dialog open with the typed name and comment
describe('uploadThenClose', () => {
  it('closes once the version is in', async () => {
    const close = vi.fn()
    const busy: boolean[] = []
    expect(await uploadThenClose(async () => true, close, (b) => busy.push(b))).toBe(true)
    expect(close).toHaveBeenCalledOnce()
    expect(busy).toEqual([true, false])
  })
  it('stays open when the upload or the Add fails', async () => {
    const close = vi.fn()
    expect(await uploadThenClose(async () => false, close, () => {})).toBe(false)
    expect(close).not.toHaveBeenCalled()
  })
  it('stays open, and is no longer busy, when the upload throws', async () => {
    const close = vi.fn()
    const busy: boolean[] = []
    const failing = async (): Promise<boolean> => {
      throw new Error('network')
    }
    expect(await uploadThenClose(failing, close, (b) => busy.push(b))).toBe(false)
    expect(close).not.toHaveBeenCalled()
    expect(busy).toEqual([true, false])
  })
})
