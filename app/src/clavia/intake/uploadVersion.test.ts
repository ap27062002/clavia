// Upload a New Version guesses whose version a file is from its name, as the prototype does.
// A wrong guess names the version wrongly ("Our revision" on their markup) without an error.
import { describe, expect, it } from 'vitest'
import type { WorkRun } from '@/clavia/shared/workingSteps'
import { guessTheirs, runVersionUpload } from './UploadVersionDialog'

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

// LB-342: a failed upload of a new version keeps the dialog open with the typed name and comment.
// LB-559: the dialog shows the working card meanwhile; a failure turns its step red.
describe('runVersionUpload', () => {
  const clock = () => {
    let t = 1000
    return { now: () => t, tick: (ms: number) => (t += ms) }
  }
  it('ends done once the version is in, Uploading ticked when the file was up', async () => {
    const c = clock()
    const seen: WorkRun[] = []
    const end = await runVersionUpload(async (reached) => {
      c.tick(500)
      reached(1)
    }, (r) => seen.push(r), undefined, c.now)
    expect(end.done).toBe(true)
    expect(seen.map((r) => r.from)).toEqual([0, 1, 1])
  })
  it('turns the upload red with its reason when the upload fails, and is never left turning', async () => {
    const end = await runVersionUpload(async () => {
      throw new Error('That file could not be uploaded.')
    }, () => {})
    expect(end).toMatchObject({ from: 0, failed: 'That file could not be uploaded.' })
    expect(end.done).toBeFalsy()
  })
  it('turns the Add red when the Add is refused, and Try again starts from it', async () => {
    const c = clock()
    const end = await runVersionUpload(async (reached) => {
      reached(1)
      c.tick(5000)
      throw new Error('that document was deleted')
    }, () => {}, undefined, c.now)
    expect(end).toMatchObject({ from: 2, failed: 'that document was deleted' })
    const again = await runVersionUpload(async () => {}, () => {}, end, c.now)
    expect(again).toMatchObject({ from: 2, done: true })
  })
  it('says a reason even when the failure has none', async () => {
    const end = await runVersionUpload(async () => {
      throw new Error('')
    }, () => {})
    expect(end.failed).toBe('The version could not be added.')
  })
})
