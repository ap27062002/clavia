// Comments on a request's documents (LB-162) — the pure half.
//
// EVERY DECISION THIS FILE GUARDS IS A DECISION A TYPE CHECKER CANNOT SEE, and all of them
// come out of the one anchoring rule the feature was built to: a comment anchors on
// `documentId` + `version` + `quote`, the quote is FOUND IN THE RENDERED TEXT at paint time,
// and a thread never moves to a newer version. So the ordering, the grouping and the "no
// anchor at all" case are the feature, not decoration around it — and none of them can be
// exercised in the app on this tenant, whose API token is expired.
//
// The three failures worth naming, because each is silent rather than loud:
//
//   * An empty stored `quote` — what the automation writes for a comment on the version as a
//     whole, which is the only kind a PDF-only version can carry — is found at index 0 of
//     EVERY document by `indexOf`. Read as an anchor, that thread highlights the first
//     character of the page and sorts above every real one.
//   * A quote the version no longer contains sorts by `indexOf`'s `-1`, i.e. to the TOP. The
//     threads that have come unanchored are exactly the ones that would then sit above the
//     ones the reader can see.
//   * Two unanchored threads compare `Infinity - Infinity`, which is NaN. A comparator that
//     answers NaN leaves the order to the engine, so the list is stable in one browser and
//     shuffles in another.

import { describe, expect, it } from 'vitest'
import {
  adaptComment,
  commentCounts,
  commentStatus,
  quotePosition,
  shownReplies,
  splitCommentsByVersion,
  unresolvedComments,
  type CommentRow,
  type LegalCommentRow,
} from '@/data/intakeRecords'

describe('commentStatus', () => {
  it('reads the three the object stores', () => {
    expect(commentStatus('open')).toBe('open')
    expect(commentStatus('replied')).toBe('replied')
    expect(commentStatus('resolved')).toBe('resolved')
  })

  // An unknown value must stay VISIBLE and actionable. Reading it as `resolved` would hide
  // a row this app did not write behind the pane's resolved filter, where nobody looks.
  it('reads anything else as open, so a strange row is never hidden', () => {
    expect(commentStatus(undefined)).toBe('open')
    expect(commentStatus(null)).toBe('open')
    expect(commentStatus('')).toBe('open')
    expect(commentStatus('  ')).toBe('open')
    expect(commentStatus('closed')).toBe('open')
    expect(commentStatus('RESOLVED')).toBe('open')
  })
})

describe('adaptComment', () => {
  const row: LegalCommentRow = {
    id: 'c1',
    requestId: 'r1',
    documentId: 'd1',
    version: 2,
    quote: 'indemnify and hold harmless',
    clause: 'Indemnity',
    author: { userId: '106758', name: 'Roger Bennett', email: 'roger@lumen.io', team: 'legal' },
    text: 'This is wider than our playbook allows.',
    mentions: [{ userId: '116065', name: 'Priya Nair' }],
    assignee: '116065',
    assigneeName: 'Priya Nair',
    status: 'replied',
    replies: [
      { id: 'r100', author: { userId: '116065', name: 'Priya Nair' }, text: 'Agreed.', at: 100, edited: false },
      { id: 'r200', author: { name: 'Clavia', agent: true }, text: 'Drafted a fallback.', at: 200, edited: true },
    ],
    at: 50,
    editedAt: 60,
    removed: false,
  }

  it('carries the anchor, the words and the thread across', () => {
    const c = adaptComment(row)
    expect(c.id).toBe('c1')
    expect(c.comment_key).toBe('c1')
    expect(c.request).toBe('r1')
    expect(c.document).toBe('d1')
    expect(c.version).toBe(2)
    expect(c.quote).toBe('indemnify and hold harmless')
    expect(c.clause).toBe('Indemnity')
    expect(c.text).toBe('This is wider than our playbook allows.')
    expect(c.status).toBe('replied')
    expect(c.at).toBe(50)
    expect(c.edited_at).toBe(60)
    expect(c.assignee).toBe('116065')
    expect(c.assignee_name).toBe('Priya Nair')
    expect(c.mentions).toEqual([{ user_id: '116065', name: 'Priya Nair' }])
  })

  // A thread read back from Word carries `author.external`. The pane draws no tag for it (LB-423).
  it('marks a thread that came from Word, and no other', () => {
    expect(adaptComment(row).external).toBeUndefined()
    expect(adaptComment({ ...row, author: { name: 'Omar Haddad', external: true } }).external).toBe(true)
  })

  // People are platform users (dec.2026-10-31.intake-people-are-platform-users): the author is
  // their stored name and platform user id, with no member row looked up.
  it('names the author by the legal row’s own name and platform user id', () => {
    const c = adaptComment(row)
    expect(c).not.toHaveProperty('who')
    expect(c.who_label).toBe('Roger Bennett')
    expect(c.who_user_id).toBe('106758')
  })

  // The same rule `adaptActivity` and `documentVersionsOf` keep: Clavia is Clavia, never a
  // member row that happens to share an id.
  it('reads an agent author as Clavia', () => {
    const c = adaptComment({ ...row, author: { userId: '106758', name: 'Clavia', agent: true } })
    expect(c.who_label).toBe('Clavia')
  })

  // WHOSE WORDS THESE ARE, as `Change Comment`'s `isMine` reads it: the author's user id, or
  // the person Clavia wrote for. Without the second, the person Clavia wrote a comment for is
  // never offered Edit or Delete on it, though the automation would let them.
  it('owns a comment by its author, or by whoever Clavia wrote it for', () => {
    expect(adaptComment(row).owner_user_id).toBe('106758')
    const forRoger = adaptComment(
      { ...row, author: { name: 'Clavia', agent: true, onBehalfOf: { userId: '106758', name: 'Roger Bennett' } } },
    )
    expect(forRoger.owner_user_id).toBe('106758')
    expect(forRoger.who_user_id).toBeUndefined()
    expect(adaptComment({ ...row, author: { name: 'Clavia', agent: true } }).owner_user_id).toBeUndefined()
  })

  it('owns a reply the same way', () => {
    const c = adaptComment(
      {
        ...row,
        replies: [
          { id: 'r1', author: { userId: '116065', name: 'Priya Nair' }, text: 'a', at: 1 },
          { id: 'r2', author: { name: 'Clavia', agent: true, onBehalfOf: { userId: '106758' } }, text: 'b', at: 2 },
        ],
      },
    )
    expect(c.replies.map((r) => r.owner_user_id)).toEqual(['116065', '106758'])
  })

  // THE WHOLE-VERSION COMMENT. The automation writes `str(p.quote)`, so a comment with no
  // selection is stored as `''` — and `''` is at index 0 of every text ever written.
  it('reads a blank quote as NO anchor, not as an anchor on the first character', () => {
    expect(adaptComment({ ...row, quote: '' }).quote).toBeUndefined()
    expect(adaptComment({ ...row, quote: '   ' }).quote).toBeUndefined()
    expect(adaptComment({ ...row, quote: undefined }).quote).toBeUndefined()
  })

  it('reads a blank assignee and clause as absent rather than as an empty string', () => {
    const c = adaptComment({ ...row, assignee: '  ', assigneeName: '', clause: '' })
    expect(c.assignee).toBeUndefined()
    expect(c.assignee_name).toBeUndefined()
    expect(c.clause).toBeUndefined()
  })

  it('keeps replies in the order they were said, with their edited mark', () => {
    const c = adaptComment(row)
    expect(c.replies.map((x) => x.id)).toEqual(['r100', 'r200'])
    expect(c.replies[1]!.edited).toBe(true)
    expect(c.replies[1]!.who_label).toBe('Clavia')
    expect(c.replies[0]!.text).toBe('Agreed.')
  })

  // `editReply` and `deleteReply` are addressed BY id. Drawing a reply that has none would
  // put an Edit and a Delete on screen that the automation cannot be asked to carry out.
  it('drops a reply with no id, which nothing could act on', () => {
    const c = adaptComment(
      { ...row, replies: [{ author: { name: 'Nobody' }, text: 'orphan', at: 1 }, { id: 'r9', text: 'kept', at: 2 }] },
    )
    expect(c.replies.map((x) => x.id)).toEqual(['r9'])
  })

  // LB-278 (Sujal Aggarwal, 2026-11-02): `deleteReply` marks a reply deleted and keeps its
  // words. The reader hides it, so neither the thread nor its "N replies" count shows it.
  it('hides a reply marked deleted, keeping the others in order', () => {
    const c = adaptComment({
      ...row,
      replies: [
        { id: 'r1', text: 'first', at: 1 },
        { id: 'r2', text: 'gone', at: 2, deleted: true, deletedAt: 3, deletedBy: { userId: '101', name: 'Grace' } },
        { id: 'r3', text: 'third', at: 4, deleted: false },
      ],
    })
    expect(c.replies.map((x) => x.id)).toEqual(['r1', 'r3'])
    expect(c.replies.some((x) => x.text === 'gone')).toBe(false)
  })

  it('shows no replies when every reply is deleted', () => {
    expect(adaptComment({ ...row, replies: [{ id: 'r1', text: 'gone', deleted: true }] }).replies).toEqual([])
  })

  it('drops a mention that names nobody', () => {
    expect(adaptComment({ ...row, mentions: [{}, { name: 'Priya Nair' }] }).mentions).toEqual([
      { user_id: undefined, name: 'Priya Nair' },
    ])
  })

  it('survives a row with nothing but an id', () => {
    const c = adaptComment({ id: 'c9' })
    expect(c.text).toBe('')
    expect(c.status).toBe('open')
    expect(c.replies).toEqual([])
    expect(c.mentions).toEqual([])
    expect(c.version).toBeUndefined()
  })

  it('falls back to the row’s createdTime when the automation wrote no `at`', () => {
    expect(adaptComment({ id: 'c9', createdTime: 777 }).at).toBe(777)
  })
})

describe('shownReplies', () => {
  it('keeps every reply not marked deleted, in order', () => {
    expect(shownReplies([{ id: 'a' }, { id: 'b', deleted: false }]).map((r) => r.id)).toEqual(['a', 'b'])
  })
  it('drops a reply marked deleted — only `true` counts', () => {
    expect(shownReplies([{ id: 'a', deleted: true }, { id: 'b' }]).map((r) => r.id)).toEqual(['b'])
  })
  it('answers an empty list for nothing, and skips holes', () => {
    expect(shownReplies(undefined)).toEqual([])
    expect(shownReplies(null)).toEqual([])
    expect(shownReplies([null, undefined, { id: 'a' }]).map((r) => r?.id)).toEqual(['a'])
  })
})

describe('quotePosition', () => {
  const text = 'One. Two. Three.'

  it('is where the words start', () => {
    expect(quotePosition(text, 'One.')).toBe(0)
    expect(quotePosition(text, 'Three.')).toBe(10)
  })

  // Not `-1`. A quote goes missing exactly when the version was edited under the comment, and
  // `-1` would sort those threads ABOVE every thread whose words are still on the page.
  it('sorts a quote the version no longer holds to the bottom, not the top', () => {
    expect(quotePosition(text, 'Four.')).toBe(Number.POSITIVE_INFINITY)
  })

  it('has no position for a comment with no quote', () => {
    expect(quotePosition(text, undefined)).toBe(Number.POSITIVE_INFINITY)
    expect(quotePosition(text, '')).toBe(Number.POSITIVE_INFINITY)
  })
})

describe('splitCommentsByVersion', () => {
  const comment = (over: Partial<CommentRow>): CommentRow => ({
    id: over.id ?? 'c',
    comment_key: over.id ?? 'c',
    request: 'r1',
    document: 'd1',
    version: 2,
    text: '',
    mentions: [],
    status: 'open',
    replies: [],
    ...over,
  })

  const TEXT = 'Alpha beta. Gamma delta. Epsilon zeta.'

  it('orders this version’s threads by where their words appear, not by when they were made', () => {
    const list = [
      comment({ id: 'last', quote: 'Epsilon', at: 1 }),
      comment({ id: 'first', quote: 'Alpha', at: 300 }),
      comment({ id: 'mid', quote: 'Gamma', at: 200 }),
    ]
    const { here } = splitCommentsByVersion(list, 'd1', 2, TEXT)
    expect(here.map((c) => c.id)).toEqual(['first', 'mid', 'last'])
  })

  // The PDF-only case, and the "edited out from under it" case, land in the same place: no
  // position, so after everything anchored, newest first among themselves.
  it('puts the unanchored threads after the anchored ones, newest first', () => {
    const list = [
      comment({ id: 'older-whole', at: 100 }),
      comment({ id: 'anchored', quote: 'Gamma', at: 1 }),
      comment({ id: 'newer-whole', at: 500 }),
      comment({ id: 'gone', quote: 'words that were edited away', at: 300 }),
    ]
    const { here } = splitCommentsByVersion(list, 'd1', 2, TEXT)
    expect(here.map((c) => c.id)).toEqual(['anchored', 'newer-whole', 'gone', 'older-whole'])
  })

  // `Infinity - Infinity` is NaN. A NaN comparator is not "equal"; it is undefined behaviour,
  // and the list would order differently in different engines.
  it('never compares two unanchored threads with NaN', () => {
    const list = [comment({ id: 'a', at: 1 }), comment({ id: 'b', at: 2 }), comment({ id: 'c', at: 3 })]
    expect(splitCommentsByVersion(list, 'd1', 2, TEXT).here.map((c) => c.id)).toEqual(['c', 'b', 'a'])
  })

  // A version with nothing to render — the PDF-only pane — is an EMPTY string, not a missing
  // argument. Every quote is then unfindable, which is the truth: there is no text to find it in.
  it('falls back to newest-first when the version renders no text at all', () => {
    const list = [
      comment({ id: 'old', quote: 'Alpha', at: 1 }),
      comment({ id: 'new', quote: 'Gamma', at: 9 }),
    ]
    expect(splitCommentsByVersion(list, 'd1', 2, '').here.map((c) => c.id)).toEqual(['new', 'old'])
  })

  it('keeps a thread on the version it was made on, newest version first', () => {
    const list = [
      comment({ id: 'v1', version: 1, at: 900 }),
      comment({ id: 'v2', version: 2, quote: 'Alpha' }),
      comment({ id: 'v4', version: 4, at: 1 }),
      comment({ id: 'v3', version: 3, at: 2 }),
    ]
    const { here, elsewhere } = splitCommentsByVersion(list, 'd1', 2, TEXT)
    expect(here.map((c) => c.id)).toEqual(['v2'])
    expect(elsewhere.map((c) => c.id)).toEqual(['v4', 'v3', 'v1'])
  })

  it('breaks a tie between two threads on one other version by newest first', () => {
    const list = [
      comment({ id: 'older', version: 5, at: 10 }),
      comment({ id: 'newer', version: 5, at: 90 }),
    ]
    expect(splitCommentsByVersion(list, 'd1', 2, TEXT).elsewhere.map((c) => c.id)).toEqual(['newer', 'older'])
  })

  // The pane sits beside ONE document. The Comments tab (LB-160) is where the rest belong,
  // and showing them here would make "elsewhere" mean two different things at once.
  it('leaves another document’s threads out of both groups', () => {
    const list = [comment({ id: 'mine', quote: 'Alpha' }), comment({ id: 'other', document: 'd2', version: 7 })]
    const { here, elsewhere } = splitCommentsByVersion(list, 'd1', 2, TEXT)
    expect(here.map((c) => c.id)).toEqual(['mine'])
    expect(elsewhere).toEqual([])
  })

  it('answers two empty groups when no document is open', () => {
    expect(splitCommentsByVersion([comment({ id: 'a' })], undefined, 1, TEXT)).toEqual({ here: [], elsewhere: [] })
  })

  // A document with no versions at all has no `version` to be on. Those threads must not
  // quietly become "this version's".
  it('does not treat an unknown version as the one being read', () => {
    const list = [comment({ id: 'none', version: undefined })]
    const { here, elsewhere } = splitCommentsByVersion(list, 'd1', 1, TEXT)
    expect(here).toEqual([])
    expect(elsewhere.map((c) => c.id)).toEqual(['none'])
  })

  it('does not reorder the array it was given', () => {
    const list = [comment({ id: 'b', quote: 'Gamma' }), comment({ id: 'a', quote: 'Alpha' })]
    splitCommentsByVersion(list, 'd1', 2, TEXT)
    expect(list.map((c) => c.id)).toEqual(['b', 'a'])
  })
})

describe('commentCounts and unresolvedComments', () => {
  const at = (status: CommentRow['status'], id: string): CommentRow => ({
    id,
    comment_key: id,
    text: '',
    mentions: [],
    replies: [],
    status,
  })

  it('counts each status, and reports zero rather than nothing for a status with none', () => {
    const counts = commentCounts([at('open', '1'), at('open', '2'), at('resolved', '3')])
    expect(counts).toEqual({ open: 2, replied: 0, resolved: 1 })
  })

  it('counts nothing as all zeroes', () => {
    expect(commentCounts([])).toEqual({ open: 0, replied: 0, resolved: 0 })
  })

  // A REPLIED THREAD IS NOT FINISHED. Counting `open` alone would put a 0 on a document in
  // the middle of a conversation, which reads as "nothing to do here".
  it('counts a replied thread as still wanting an answer', () => {
    expect(unresolvedComments([at('open', '1'), at('replied', '2'), at('resolved', '3')])).toBe(2)
    expect(unresolvedComments([at('resolved', '1')])).toBe(0)
    expect(unresolvedComments([])).toBe(0)
  })
})
