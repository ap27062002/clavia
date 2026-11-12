import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createLiveSync } from '../../live/loop'
import { officePort } from '../../live/officePort'
import { paragraphKey } from '../../live/plan'
import type { AddinEdit } from '../../live/protocol'
import { FakeClavia } from '../fakeClavia'
import type { FakeDocument } from '../fakeWord'
import { fakeFileOf, readFakeFile } from '../fakeWord/file'
import { READER } from '../sampleContract'
import { currentParagraphs, freshDocument } from './helpers'

// The add-in's REAL Office.js port (src/word/live/officePort.ts), and the whole live sync loop,
// run against the fake Word: what LB-535 and LB-433 write into the open document.

const PURPOSE =
  'The Parties wish to discuss a possible software and logistics services arrangement (the "Purpose"). In doing so, Tallow Creek may share information with Quillmere.'
const at = (t: string) => ({ text: t, key: paragraphKey(t) })
const where = (doc: FakeDocument, words: string) => doc.displayText(0, doc.length).indexOf(words)

let doc: FakeDocument
beforeEach(() => {
  doc = freshDocument()
})

describe('officePort.writeEdit', () => {
  const edit: AddinEdit = {
    kind: 'replace',
    after: at('1. Purpose'),
    before: at('2. Confidential Information'),
    wordWas: [PURPOSE],
    paragraphs: [
      {
        style: 'Normal',
        runs: [
          { t: 'The Parties wish to discuss ' },
          { t: 'a joint ', mark: 'ins', by: 'Ana Ortiz' },
          { t: 'a possible ', mark: 'del', by: 'Ana Ortiz' },
          { t: 'arrangement.', b: true },
        ],
      },
    ],
  }

  it('puts the page’s paragraph between its neighbours, its marks as tracked changes', async () => {
    doc.setSelection({ start: 0, end: 0 })
    expect(await officePort.writeEdit(edit, { typing: false })).toBe('written')
    const paragraphs = currentParagraphs(doc)
    const i = paragraphs.indexOf('1. Purpose')
    expect(paragraphs[i + 1]).toBe('The Parties wish to discuss a joint arrangement.')
    expect(paragraphs[i + 2]).toBe('2. Confidential Information')
    // before the changes are taken, Word still shows the deleted words and not the inserted ones
    expect(doc.originalText(0, doc.length)).toContain('The Parties wish to discuss a possible arrangement.')
    // the tracked changes are the Word user's: Office.js cannot name another author
    const authors = new Set(doc.chars.flatMap((c) => [c.ins?.author, c.del?.author]).filter(Boolean))
    expect(authors).toContain(READER)
    // Track Changes is as it was
    expect(doc.trackingMode).toBe('Off')
  })

  it('waits while the person types in a paragraph it would replace', async () => {
    const inside = where(doc, 'wish to discuss')
    doc.setSelection({ start: inside, end: inside })
    expect(await officePort.writeEdit(edit, { typing: true })).toBe('skipped')
    expect(currentParagraphs(doc)).toContain(PURPOSE)
  })

  it('writes where a cursor only rests (LB-535), and puts the cursor at the start of the new paragraph', async () => {
    const inside = where(doc, 'wish to discuss')
    doc.setSelection({ start: inside, end: inside })
    expect(await officePort.writeEdit(edit, { typing: false })).toBe('written')
    expect(currentParagraphs(doc)).toContain('The Parties wish to discuss a joint arrangement.')
    expect(doc.selection.start).toBe(where(doc, 'The Parties wish to discuss'))
  })

  it('a typing cursor elsewhere does not hold the edit back', async () => {
    doc.setSelection({ start: 0, end: 0 })
    expect(await officePort.writeEdit(edit, { typing: true })).toBe('written')
  })

  it('switches Track Changes only for the runs that need it', async () => {
    let switches = 0
    let mode = doc.trackingMode
    Object.defineProperty(doc, 'trackingMode', {
      configurable: true,
      get: () => mode,
      set: (v) => {
        switches++
        mode = v
      },
    })
    const plain: AddinEdit = { ...edit, paragraphs: [{ style: 'Normal', runs: [{ t: 'Plain words.' }] }] }
    expect(await officePort.writeEdit(plain, { typing: false })).toBe('written')
    expect(switches).toBe(0)
    expect(await officePort.writeEdit({ ...edit, wordWas: ['Plain words.'] }, { typing: false })).toBe('written')
    // on for the insert and the delete, off again for the rest: never once per run
    expect(switches).toBeLessThanOrEqual(4)
    expect(mode).toBe('Off')
  })

  it('waits when a neighbour is gone', async () => {
    expect(await officePort.writeEdit({ ...edit, after: at('1. A heading Word does not have') }, { typing: false })).toBe('skipped')
  })

  it('a delete takes the paragraphs out, untracked', async () => {
    expect(await officePort.writeEdit({ ...edit, kind: 'delete', paragraphs: [] }, { typing: false })).toBe('written')
    const paragraphs = currentParagraphs(doc)
    expect(paragraphs[paragraphs.indexOf('1. Purpose') + 1]).toBe('2. Confidential Information')
  })
})

describe('officePort comments', () => {
  it('reads Word’s comments with the words they are on', async () => {
    const comments = await officePort.readComments()
    expect(comments).toEqual([
      expect.objectContaining({ author: 'Counterparty Legal', quote: 'injunctive relief without posting a bond', resolved: false, replies: [] }),
    ])
  })

  it('makes a resolve, a reply, an add and a delete', async () => {
    const [first] = (await officePort.readComments())!
    const made = await officePort.applyCommentOps([
      { op: 'resolve', id: first.id },
      { op: 'reply', id: first.id, text: 'Ana Ortiz: We cannot agree to fees.' },
      { op: 'add', quote: 'State of Ohio', search: 'State of Ohio', occurrence: 0, text: 'Ana Ortiz: Delaware?', resolved: false, replies: ['Roger: agreed'] },
      { op: 'resolve', id: 'no-such-comment' },
    ])
    expect(made).toBe(3)
    const after = (await officePort.readComments())!
    expect(after[0]).toMatchObject({ resolved: true, replies: [{ text: 'Ana Ortiz: We cannot agree to fees.' }] })
    expect(after[1]).toMatchObject({ quote: 'State of Ohio', text: 'Ana Ortiz: Delaware?', replies: [{ author: READER, text: 'Roger: agreed' }] })
    expect(await officePort.applyCommentOps([{ op: 'delete', id: after[1].id }])).toBe(1)
    expect(await officePort.readComments()).toHaveLength(1)
  })

  it('a new comment goes on the occurrence asked for', async () => {
    await officePort.applyCommentOps([{ op: 'add', quote: 'Quillmere', search: 'Quillmere', occurrence: 2, text: 'third', resolved: false, replies: [] }])
    const added = doc.comments.find((c) => c.content === 'third')!
    const text = doc.displayText(0, doc.length)
    let n = -1
    for (let i = 0; i < 3; i++) n = text.indexOf('Quillmere', n + 1)
    expect(added.span.start).toBe(n)
  })
})

describe('officePort.readFile', () => {
  it('hands over every slice of Word’s file, as base64', async () => {
    const file = readFakeFile(await officePort.readFile())
    expect(file?.paragraphs).toEqual(fakeFileOf(doc).paragraphs)
  })
})

describe('the live sync loop on the fake Word and the fake Clavia (/word/dev)', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  const run = () => {
    const clavia = new FakeClavia(fakeFileOf(doc).paragraphs, { pageUser: 'Ana Ortiz', wordUser: READER })
    const loop = createLiveSync({ port: officePort, call: clavia.call, url: doc.url, visible: () => true })
    void loop.start()
    return { clavia, loop }
  }

  it('a page edit reaches Word within a few seconds, tracked', async () => {
    const { clavia, loop } = run()
    await vi.advanceTimersByTimeAsync(3000)
    clavia.setPage(clavia.page.map((p) => (p === PURPOSE ? 'The Parties wish to discuss {+a joint+}{-a possible-} arrangement.' : p)))
    await vi.advanceTimersByTimeAsync(4000)
    expect(currentParagraphs(doc)).toContain('The Parties wish to discuss a joint arrangement.')
    // Word sent its file back, so the page and Word are in step and nothing more is written
    const written = currentParagraphs(doc).join('\n')
    await vi.advanceTimersByTimeAsync(6000)
    expect(currentParagraphs(doc).join('\n')).toBe(written)
    loop.stop()
  })

  it('typing in Word reaches the page within a few seconds', async () => {
    const { clavia, loop } = run()
    await vi.advanceTimersByTimeAsync(3000)
    doc.insertText(where(doc, 'In doing so'), 'Typed in Word. ')
    doc.changed()
    await vi.advanceTimersByTimeAsync(2500)
    expect(clavia.page.some((p) => p.includes('Typed in Word. In doing so'))).toBe(true)
    loop.stop()
  })

  it('a resolve and a reply on the page reach the open Word; a resolve in Word reaches the page', async () => {
    const { clavia, loop } = run()
    await vi.advanceTimersByTimeAsync(5000)
    const thread = clavia.threads.find((t) => t.wordId)!
    expect(thread).toBeTruthy()
    clavia.setResolved(thread.id, true)
    clavia.reply(thread.id, 'Fees are out.')
    await vi.advanceTimersByTimeAsync(5000)
    expect(doc.comments[0].resolved).toBe(true)
    expect(doc.comments[0].replies.map((r) => r.content)).toEqual(['Ana Ortiz: Fees are out.'])

    doc.comments[0].resolved = false
    doc.changed()
    await vi.advanceTimersByTimeAsync(5000)
    expect(clavia.threads.find((t) => t.id === thread.id)?.resolved).toBe(false)
    loop.stop()
  })

  it('a comment added on the page appears in Word on its words', async () => {
    const { clavia, loop } = run()
    await vi.advanceTimersByTimeAsync(3000)
    clavia.addThread('exclusive jurisdiction', 'Is Franklin County right?')
    await vi.advanceTimersByTimeAsync(5000)
    const added = doc.comments.find((c) => c.content === 'Ana Ortiz: Is Franklin County right?')
    expect(added && doc.displayText(added.span.start, added.span.end)).toBe('exclusive jurisdiction')
    loop.stop()
  })
})
