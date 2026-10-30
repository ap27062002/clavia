// The four asks the form can make, and the one the old guess got wrong.
//
// Each failure here is a request routed to the wrong person rather than a broken screen:
// `paper` picks the pipeline and feeds the routing conditions, and nothing downstream can
// tell a decided value from a guessed one.
import { describe, expect, it } from 'vitest'
import { paperOf, paperSay } from './requestPaper'

describe('paperOf', () => {
  it('is ours when only our templates were picked', () => {
    expect(paperOf({ templates: 1, theirFiles: 0 })).toBe('ours')
    expect(paperOf({ templates: 3, theirFiles: 0 })).toBe('ours')
  })

  it('is theirs when only their files came in', () => {
    expect(paperOf({ templates: 0, theirFiles: 1 })).toBe('theirs')
    expect(paperOf({ templates: 0, theirFiles: 2 })).toBe('theirs')
  })

  it('is theirs when both, and does not drop the template', () => {
    // the ask LB-189 was filed for: the old guess said theirs for the right reason by
    // accident, and said it the same way whether or not a template was chosen
    expect(paperOf({ templates: 1, theirFiles: 1 })).toBe('theirs')
    expect(paperOf({ templates: 2, theirFiles: 3 })).toBe('theirs')
    // the template is still ours, and says so beside the answer
    expect(paperSay({ templates: 1, theirFiles: 1 })).toContain('our template goes in with it')
  })

  it('is undefined when neither, rather than claiming our paper', () => {
    // `files.length ? 'theirs' : 'ours'` returned 'ours' here, for a request that starts
    // from nothing at all. Undefined drops the key and lets Create Request read the type.
    expect(paperOf({ templates: 0, theirFiles: 0 })).toBeUndefined()
  })

  it('never answers outside the pair the object declares', () => {
    const asks = [0, 1, 2].flatMap((templates) => [0, 1, 2].map((theirFiles) => ({ templates, theirFiles })))
    for (const ask of asks) {
      const paper = paperOf(ask)
      expect(paper === undefined || paper === 'ours' || paper === 'theirs').toBe(true)
    }
  })
})

describe('paperSay', () => {
  it('says which paper, in the activity line’s words', () => {
    expect(paperSay({ templates: 1, theirFiles: 0 })).toBe('Starts from our paper')
    expect(paperSay({ templates: 0, theirFiles: 1 })).toBe('Starts from their paper')
  })

  it('names the template only when there is one to name', () => {
    expect(paperSay({ templates: 1, theirFiles: 1 })).toBe('Starts from their paper · our template goes in with it')
    // their paper alone has no template to mention
    expect(paperSay({ templates: 0, theirFiles: 2 })).toBe('Starts from their paper')
  })

  it('says nothing while nothing is chosen', () => {
    // there is no answer yet, and a confident one would be the bug this replaces
    expect(paperSay({ templates: 0, theirFiles: 0 })).toBe('')
  })

  it('agrees with paperOf on every ask', () => {
    const asks = [0, 1, 2].flatMap((templates) => [0, 1, 2].map((theirFiles) => ({ templates, theirFiles })))
    for (const ask of asks) {
      const paper = paperOf(ask)
      const said = paperSay(ask)
      if (!paper) expect(said).toBe('')
      else expect(said).toContain(paper === 'ours' ? 'our paper' : 'their paper')
    }
  })
})
