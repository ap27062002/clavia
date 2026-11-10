import { describe, expect, it } from 'vitest'
import {
  clashLine,
  namesByBlock,
  nextSyncDelay,
  planRemote,
  presenceParameters,
  readBlocks,
  readClashes,
  readOthers,
  readSince,
  revisionAfter,
  SYNC_BACKOFF_MAX_MS,
  SYNC_EVERY_MS,
  syncEvery,
  syncNowOutcome,
  WORD_LIVE_SYNC_EVERY_MS,
  type SyncPage,
} from '@/data/liveSync'

// A page of three paragraphs, as last read: a, b and c say what the base says.
const page = (over: Partial<SyncPage> = {}): SyncPage => ({
  els: [
    { id: 'a', md: 'Term is two years.' },
    { id: 'b', md: 'Governed by English law.' },
    { id: 'c', md: 'Notices in writing.' },
  ],
  base: new Map([
    ['a', { hash: 'ha', md: 'Term is two years.' }],
    ['b', { hash: 'hb', md: 'Governed by English law.' }],
    ['c', { hash: 'hc', md: 'Notices in writing.' }],
  ]),
  held: new Set(),
  ...over,
})

// The service's real answer, two tabs on one document on localhost against UAT (2026-11-06): each
// changed entry is the block itself, its markdown in `text`, tracked marks and all.
const REAL_SINCE = JSON.parse(
  '{"revision":6,"changed":[{"id":"blk_77f56a4a32d6","type":"paragraph","text":"This Mutual ... (each a “party”).<ins data-by=\\"116396\\" data-name=\\"hk2\\" data-at=\\"1793971023616\\"> QA test only - LB-507 ...</ins>","hash":"9881ff27cf880ada","tabId":"t1","by":"agent"}],"removed":[]}',
)

// the changed blocks as the page reads them again through `/read` (its markdown, LB-541)
const readChanged = (ids: string[]) =>
  readBlocks({ revision: 6, blocks: ids.map((id) => ({ id, content: 'This Mutual ... (each a “party”). QA test only - LB-507 ...', hash: '9881ff27cf880ada' })) })!

describe('readSince', () => {
  it('reads the revision and the changed and removed ids', () => {
    expect(readSince({ revision: 7, changed: ['a', '', 3, 'b'], removed: ['c'] })).toEqual({ revision: 7, changed: ['a', 'b'], blocks: [], removed: ['c'], full: false })
  })
  it('reads the real answer, whose changed entries carry the outline’s words, not markdown: each is read again', () => {
    // LB-541: `text` has no heading `#` and no clause number, so drawing it lost both
    const since = readSince(REAL_SINCE)
    expect(since?.revision).toBe(6)
    expect(since?.changed).toEqual(['blk_77f56a4a32d6'])
    expect(since?.blocks).toEqual([])
    expect(since?.removed).toEqual([])
  })
  it('takes a changed entry that carries its markdown whole, with no /read needed', () => {
    const since = readSince({ revision: 4, changed: [{ id: 'h', type: 'heading', content: '# 8\\. **Term**', hash: 'hh' }] })
    expect(since?.blocks).toEqual([{ id: 'h', content: '# 8\\. **Term**', hash: 'hh' }])
  })
  it('reads removed entries as ids or as blocks', () => {
    expect(readSince({ revision: 2, changed: [], removed: ['x', { id: 'y', type: 'paragraph' }, {}] })?.removed).toEqual(['x', 'y'])
  })
  it('keeps a changed block with no hash as an id to read', () => {
    const since = readSince({ revision: 3, changed: [{ id: 'z', text: 'words' }] })
    expect(since?.changed).toEqual(['z'])
    expect(since?.blocks).toEqual([])
  })
  it('says full when the service cannot list the blocks', () => {
    expect(readSince({ revision: 9, full: true })?.full).toBe(true)
  })
  it('is null for an answer with no revision', () => {
    expect(readSince({ changed: ['a'] })).toBeNull()
    expect(readSince(null)).toBeNull()
  })
})

describe('readBlocks', () => {
  it('reads each block with its markdown and hash', () => {
    expect(readBlocks({ revision: 3, blocks: [{ id: 'a', content: '**Term**', hash: 'h1' }, { content: 'no id' }] })).toEqual([
      { id: 'a', content: '**Term**', hash: 'h1' },
    ])
  })
  it('is null when the answer holds no block list, so nothing is taken for gone', () => {
    expect(readBlocks({ error: 'nope' })).toBeNull()
  })
})

describe('planRemote', () => {
  it('writes a paragraph someone else changed in place, when this page has not touched it', () => {
    const plan = planRemote(page(), [{ id: 'b', content: 'Governed by Irish law.', hash: 'hb2' }], [])
    expect(plan.replace.map((b) => b.id)).toEqual(['b'])
    expect(plan.pending).toEqual([])
  })

  it('never writes the paragraph the caret is in: it waits', () => {
    const plan = planRemote(page({ caretId: 'b' }), [{ id: 'b', content: 'Governed by Irish law.', hash: 'hb2' }], [])
    expect(plan.replace).toEqual([])
    expect(plan.pending).toEqual(['b'])
  })

  it('never writes over words typed here and not saved yet', () => {
    const p = page()
    p.els[1] = { id: 'b', md: 'Governed by Scots law.' }
    const plan = planRemote(p, [{ id: 'b', content: 'Governed by Irish law.', hash: 'hb2' }], [])
    expect(plan.replace).toEqual([])
    expect(plan.pending).toEqual(['b'])
  })

  it('leaves a paragraph held in a clash alone', () => {
    const plan = planRemote(page({ held: new Set(['a']) }), [{ id: 'a', content: 'Term is one year.', hash: 'ha2' }], [])
    expect(plan.pending).toEqual(['a'])
  })

  it('takes Use Word’s paragraph even with the caret in it, but not over unsaved typing', () => {
    expect(planRemote(page({ caretId: 'a', force: new Set(['a']) }), [{ id: 'a', content: 'Term is one year.', hash: 'ha2' }], []).replace.map((b) => b.id)).toEqual(['a'])
    const typed = page({ caretId: 'a', force: new Set(['a']) })
    typed.els[0] = { id: 'a', md: 'Term is three years.' }
    expect(planRemote(typed, [{ id: 'a', content: 'Term is one year.', hash: 'ha2' }], []).pending).toEqual(['a'])
  })

  it('skips this page’s own save read back (the hash is the one it holds)', () => {
    const plan = planRemote(page(), [{ id: 'a', content: 'Term is two years.', hash: 'ha' }], [])
    expect(plan).toEqual({ replace: [], insert: [], remove: [], pending: [] })
  })

  it('puts a new paragraph after the one before it in the document', () => {
    const plan = planRemote(page(), [{ id: 'n', content: 'A new clause.', hash: 'hn' }], [], ['a', 'b', 'n', 'c'])
    expect(plan.insert).toEqual([{ id: 'n', content: 'A new clause.', hash: 'hn', after: 'b' }])
  })

  it('puts a new first paragraph first, and holds one it cannot place', () => {
    expect(planRemote(page(), [{ id: 'n', content: 'Title', hash: 'hn' }], [], ['n', 'a', 'b', 'c']).insert[0].after).toBeNull()
    const lost = planRemote(page(), [{ id: 'n', content: 'Where?', hash: 'hn' }], [], [])
    expect(lost.insert).toEqual([])
    expect(lost.pending).toEqual(['n'])
  })

  it('places two new paragraphs in a row, the second after the first', () => {
    const plan = planRemote(
      page(),
      [
        { id: 'n1', content: 'One', hash: 'h1' },
        { id: 'n2', content: 'Two', hash: 'h2' },
      ],
      [],
      ['a', 'n1', 'n2', 'b', 'c'],
    )
    expect(plan.insert.map((b) => [b.id, b.after])).toEqual([
      ['n1', 'a'],
      ['n2', 'n1'],
    ])
  })

  it('takes a removed paragraph off the page, unless it is typed into or the caret is in it', () => {
    expect(planRemote(page(), [], ['c']).remove).toEqual(['c'])
    expect(planRemote(page({ caretId: 'c' }), [], ['c']).pending).toEqual(['c'])
    const typed = page()
    typed.els[2] = { id: 'c', md: 'Notices by email.' }
    expect(planRemote(typed, [], ['c']).pending).toEqual(['c'])
    // never on this page: nothing to do
    expect(planRemote(page(), [], ['zz'])).toEqual({ replace: [], insert: [], remove: [], pending: [] })
  })

  it('treats a paragraph this page deleted and has not saved as typed into', () => {
    const p = page()
    p.els = p.els.filter((e) => e.id !== 'b')
    expect(planRemote(p, [{ id: 'b', content: 'Governed by Irish law.', hash: 'hb2' }], []).pending).toEqual(['b'])
  })
})

describe('the real answer, end to end', () => {
  it('puts the other tab’s change on the page and moves the revision', () => {
    const p = page({
      els: [{ id: 'blk_77f56a4a32d6', md: 'This Mutual ... (each a “party”).' }],
      base: new Map([['blk_77f56a4a32d6', { hash: 'old', md: 'This Mutual ... (each a “party”).' }]]),
    })
    const since = readSince(REAL_SINCE)!
    const plan = planRemote(p, readChanged(since.changed), since.removed)
    expect(plan.replace.map((b) => b.id)).toEqual(['blk_77f56a4a32d6'])
    expect(revisionAfter(5, since.revision, plan, 0)).toBe(6)
  })
  it('keeps the revision while that block waits under the caret, so the next answer names it again', () => {
    const p = page({
      els: [{ id: 'blk_77f56a4a32d6', md: 'This Mutual ... (each a “party”).' }],
      base: new Map([['blk_77f56a4a32d6', { hash: 'old', md: 'This Mutual ... (each a “party”).' }]]),
      caretId: 'blk_77f56a4a32d6',
    })
    const since = readSince(REAL_SINCE)!
    const plan = planRemote(p, readChanged(since.changed), since.removed)
    expect(plan.pending).toEqual(['blk_77f56a4a32d6'])
    expect(revisionAfter(5, since.revision, plan, 0)).toBe(5)
  })
  it('keeps the revision when a change could not be put down', () => {
    expect(revisionAfter(5, 6, { pending: [] }, 1)).toBe(5)
  })
})

describe('nextSyncDelay', () => {
  it('doubles from every 5 seconds after each failure, up to a minute', () => {
    expect(nextSyncDelay(0)).toBe(SYNC_EVERY_MS)
    expect(nextSyncDelay(1)).toBe(2 * SYNC_EVERY_MS)
    expect(nextSyncDelay(2)).toBe(4 * SYNC_EVERY_MS)
    expect(nextSyncDelay(30)).toBe(SYNC_BACKOFF_MAX_MS)
  })
})

describe('readClashes and clashLine', () => {
  it('keeps the newest clash per paragraph and drops malformed ones', () => {
    expect(
      readClashes([
        { blockId: 'a', word: 'old', by: 'Naman Kumar', at: 1 },
        { blockId: 'a', word: 'new', by: 'Naman Kumar', at: 2 },
        { blockId: 'b', word: '', by: 'Roger', at: 3 },
        { word: 'no paragraph' },
        'junk',
      ]),
    ).toEqual([
      { blockId: 'a', word: 'new', by: 'Naman Kumar', at: 2 },
      { blockId: 'b', word: '', by: 'Roger', at: 3 },
    ])
    expect(readClashes(undefined)).toEqual([])
  })

  it('says who changed it in Word, by the app’s name when the merge stored an id', () => {
    const nameOf = (id: string) => (id === '86073' ? 'Ana Lopez' : null)
    expect(clashLine({ by: 'Roger' }, nameOf)).toBe('Changed in Word by Roger')
    expect(clashLine({ by: '86073' }, nameOf)).toBe('Changed in Word by Ana Lopez')
    expect(clashLine({ by: '11111' }, nameOf)).toBe('Changed in Word')
  })
})

describe('names on paragraphs', () => {
  const nameOf = (id: string) => ({ u1: 'Ana', u2: 'Roger', u3: 'Priya' })[id] ?? null

  it('reads the others Presence answers', () => {
    expect(readOthers([{ userId: 'u1', blockId: 'a' }, { userId: 42, blockId: 'b' }, { blockId: 'c' }])).toEqual([
      { userId: 'u1', blockId: 'a' },
      { userId: '42', blockId: 'b' },
    ])
    expect(readOthers(null)).toEqual([])
  })

  it('maps each person to their name on their paragraph, once each, never the reader', () => {
    const names = namesByBlock(
      [
        { userId: 'u1', blockId: 'a' },
        { userId: 'u2', blockId: 'a' },
        { userId: 'u2', blockId: 'a' },
        { userId: 'u3', blockId: 'b' },
        { userId: 'me', blockId: 'c' },
        { userId: 'u9', blockId: 'c' },
        { userId: 'u1', blockId: '' },
      ],
      'me',
      nameOf,
    )
    expect([...names]).toEqual([
      ['a', ['Ana', 'Roger']],
      ['b', ['Priya']],
    ])
  })

  it('sends the old paragraph only when the cursor moved', () => {
    expect(presenceParameters({ documentId: 'd', tab: 't', op: 'here', blockId: 'b', last: 'a' })).toEqual({
      documentId: 'd',
      tab: 't',
      op: 'here',
      blockId: 'b',
      prevBlockId: 'a',
    })
    expect(presenceParameters({ documentId: 'd', tab: 't', op: 'here', blockId: 'b', last: 'b' })).not.toHaveProperty('prevBlockId')
    expect(presenceParameters({ documentId: 'd', tab: 't', op: 'here', blockId: 'b' })).not.toHaveProperty('prevBlockId')
  })
})

// LB-535: legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open
describe('while a Word session is live', () => {
  it('the page asks every 2 s, else every 5 s as before', () => {
    expect(WORD_LIVE_SYNC_EVERY_MS).toBe(2000)
    expect(syncEvery(true)).toBe(2000)
    expect(syncEvery(false)).toBe(SYNC_EVERY_MS)
  })

  it('a busy Sync Now is no failure; only a refusal or nothing backs off', () => {
    expect(syncNowOutcome({ ok: true, action: 'merged' })).toBe('done')
    expect(syncNowOutcome({ ok: false, busy: true })).toBe('busy')
    expect(syncNowOutcome({ ok: false, error: 'no editor file' })).toBe('failed')
    expect(syncNowOutcome({})).toBe('failed')
    expect(syncNowOutcome(undefined)).toBe('failed')
  })
})
