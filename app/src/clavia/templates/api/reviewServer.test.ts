// Area D on the server (LB-1548): what each Comments and Manage call sends, how the answers reach the pane, and a lost
// answer looked for once. The server is faked here and only here, with the wiring guide's reply shapes. Who may and
// the Activity lines are the server's rules now, proved by its own test rows.
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { setLookAgainMs } from '@/clavia/templates/api/review'
import {
  COMMENT_NOT_SENT,
  REPLY_NOT_SENT,
  addThread,
  deleteThread,
  replyToThread,
  setThreadState,
  settleSuggestion,
  suggestionsInDoc,
  threadsOfAnswer,
  undoDeleteThread,
  undoThreadState,
} from '@/clavia/templates/api/reviewServer'
import { LEGAL_TEMPLATE_COMMENTS, LEGAL_TEMPLATE_MANAGE } from '@/data/callables'
import { bindTemplateCalls, type TemplateSend } from '@/data/templateCall'

type Sent = Parameters<TemplateSend>[0]
let sent: Sent[]
let written: number
const serve = (reply: (p: Record<string, unknown>, i: number) => unknown) =>
  bindTemplateCalls({
    send: async (request) => {
      sent.push(request)
      return { response: reply(request.inputs.parameters as Record<string, unknown>, sent.length - 1) }
    },
    written: () => void written++,
  })
const ok = (data: unknown) => ({ ok: true, data })
const params = (i = 0) => {
  const { __internals__, ...rest } = sent[i]!.inputs.parameters as Record<string, unknown>
  void __internals__
  return rest
}
const failure = async (p: Promise<unknown>) => {
  try {
    await p
  } catch (e) {
    return e
  }
  throw new Error('it did not fail')
}

beforeEach(() => {
  sent = []
  written = 0
  setLookAgainMs(0)
})
afterEach(() => bindTemplateCalls(null))

describe('Comments list as the pane draws it', () => {
  it('a thread: the doc block id turned into the page id, authors named, times as ISO, a resolved state kept', () => {
    const { threads, names } = threadsOfAnswer(
      {
        threads: [
          {
            id: 'c1',
            blockId: 'doc-b7',
            quote: '30 days',
            text: 'Too short',
            author: { userId: 'u1', name: 'Matt Rivera' },
            status: 'resolved',
            at: 1796000000000,
            replies: [{ id: 'r1', text: 'Agreed', author: { userId: 'u2', name: 'Roger Bennett', clientId: 'cc-1' }, at: 1796000001000 }],
          },
          { id: 'c2', text: 'On the whole template', author: { userId: 'u2' }, status: 'open', at: '1796000002000' },
        ],
      },
      'e_1',
      (d) => (d === 'doc-b7' ? 'b7' : d),
    )
    expect(threads[0]).toMatchObject({ id: 'c1', templateId: 'e_1', quote: { blockId: 'b7', text: '30 days' }, authorId: 'u1', status: 'resolved', at: new Date(1796000000000).toISOString() })
    expect(threads[0]!.replies).toEqual([{ id: 'r1', authorId: 'u2', text: 'Agreed', at: new Date(1796000001000).toISOString() }])
    // legal-template-comment.add.r.plus-comment-is-on-the-whole-template: no words, no quote
    expect(threads[1]).toMatchObject({ id: 'c2', status: 'open', at: new Date(1796000002000).toISOString() })
    expect(threads[1]!.quote).toBeUndefined()
    expect(names).toEqual({ u1: 'Matt Rivera', u2: 'Roger Bennett' })
  })
  it('no answer, or a row with no id, draws nothing', () => {
    expect(threadsOfAnswer(undefined, 'e_1').threads).toEqual([])
    expect(threadsOfAnswer({ threads: [{ id: '' }] }, 'e_1').threads).toEqual([])
  })
})

describe('add and reply (legal-template-comment.add, .reply)', () => {
  it('add on selected words sends the words, the block and the clientId, and answers the thread id; the reads are read again', async () => {
    serve(() => ok({ added: true, commentId: 'c9' }))
    // no doc read for this template: the page's block id is sent as it is
    expect(await addThread('e_1', '  Too short\n', { blockId: 'b7', text: '30 days' }, 'cc-1')).toBe('c9')
    expect(sent[0]!.id).toBe(LEGAL_TEMPLATE_COMMENTS.id)
    expect(params()).toEqual({ op: 'add', templateId: 'e_1', text: 'Too short', clientId: 'cc-1', quote: '30 days', blockId: 'b7' })
    expect(written).toBe(1)
  })
  it('+ Comment sends no quote and no block (r.plus-comment-is-on-the-whole-template)', async () => {
    serve(() => ok({ commentId: 'c9' }))
    await addThread('e_1', 'Looks good', undefined, 'cc-1')
    expect(params()).toEqual({ op: 'add', templateId: 'e_1', text: 'Looks good', clientId: 'cc-1' })
  })
  it('an empty comment or reply is not sent (r.an-empty-comment-is-not-sent)', async () => {
    serve(() => ok({}))
    expect(isTemplateError(await failure(addThread('e_1', '  \n ', undefined, 'cc-1')))).toBe(true)
    expect(isTemplateError(await failure(replyToThread('e_1', 'c1', ' ', 'cc-2')))).toBe(true)
    expect(sent).toEqual([])
  })
  it('a lost answer looks once in list for the clientId; found, that is the answer, and nothing is sent again (r.a-lost-answer)', async () => {
    serve((p) => (p.op === 'add' ? {} : ok({ threads: [{ id: 'c-other', clientId: 'cc-0' }, { id: 'c9', clientId: 'cc-1' }] })))
    expect(await addThread('e_1', 'Too short', undefined, 'cc-1')).toBe('c9')
    expect(sent.map((r) => (r.inputs.parameters as { op: string }).op)).toEqual(['add', 'list'])
  })
  it('a lost answer not found says the comment was not sent; a second press sends the same clientId', async () => {
    serve((p) => (p.op === 'add' ? {} : ok({ threads: [] })))
    const e = await failure(addThread('e_1', 'Too short', undefined, 'cc-1'))
    expect((e as Error).message).toBe(COMMENT_NOT_SENT)
    expect(sent).toHaveLength(2)
  })
  it('a call that never landed (a 502) is looked for too; a look that fails finds nothing', async () => {
    bindTemplateCalls({
      send: async (request) => {
        sent.push(request)
        throw new Error('502 Bad Gateway')
      },
    })
    expect((await failure(addThread('e_1', 'Too short', undefined, 'cc-1')) as Error).message).toBe(COMMENT_NOT_SENT)
    expect(sent).toHaveLength(2)
  })
  it('a refusal is the server\'s answer: its words, no look (r.only-those-who-may-comment)', async () => {
    serve(() => ({ ok: false, code: 'forbidden', error: 'You cannot comment on this template.' }))
    const e = await failure(addThread('e_1', 'Too short', undefined, 'cc-1'))
    expect((e as Error).message).toBe('You cannot comment on this template.')
    expect(sent).toHaveLength(1)
    expect(written).toBe(0)
  })
  it('reply sends the thread and the clientId; a lost answer finds the reply by author.clientId', async () => {
    serve((p) => (p.op === 'reply' ? {} : ok({ threads: [{ id: 'c1', replies: [{ id: 'r1', author: { userId: 'u1', clientId: 'cc-2' } }] }] })))
    await replyToThread('e_1', 'c1', 'Agreed', 'cc-2')
    expect(params()).toEqual({ op: 'reply', templateId: 'e_1', commentId: 'c1', text: 'Agreed', clientId: 'cc-2' })
  })
  it('a lost reply not found says the reply was not sent', async () => {
    serve((p) => (p.op === 'reply' ? {} : ok({ threads: [{ id: 'c1', replies: [] }] })))
    expect((await failure(replyToThread('e_1', 'c1', 'Agreed', 'cc-2')) as Error).message).toBe(REPLY_NOT_SENT)
  })
  it('a reply on a thread resolved a moment before is refused in the server\'s words, and the pane reads again (reply.r.two-people-on-one-thread)', async () => {
    serve(() => ({ ok: false, code: 'conflict', error: 'This thread was changed a moment ago.' }))
    const e = await failure(replyToThread('e_1', 'c1', 'Agreed', 'cc-2'))
    expect((e as Error).message).toBe('This thread was changed a moment ago.')
    expect(written).toBe(1)
  })
})

describe('resolve, reopen, delete and their Undo (legal-template-comment.resolve, .reopen, .delete)', () => {
  it('resolve answers its Undo, which is a reopen sent with undo: true and the line to take back (the guide\'s round trip)', async () => {
    serve((p) => ok(p.undo ? { status: 'open', undo: null } : { status: 'resolved', undo: { op: 'reopen', logName: 'tpl-log-1' } }))
    const ch = await setThreadState('e_1', 'c1', 'resolved')
    expect(ch).toEqual({ changed: true, undo: { op: 'reopen', logName: 'tpl-log-1' } })
    expect(params(0)).toEqual({ op: 'resolve', templateId: 'e_1', commentId: 'c1' })
    await undoThreadState('e_1', 'c1', ch.undo!)
    expect(params(1)).toEqual({ op: 'reopen', templateId: 'e_1', commentId: 'c1', undo: true, logName: 'tpl-log-1' })
    expect(written).toBe(2)
  })
  it('a resolve on a thread already resolved gives no Undo: nothing changed', async () => {
    serve(() => ok({ status: 'resolved', undo: null }))
    expect(await setThreadState('e_1', 'c1', 'resolved')).toEqual({ changed: false })
  })
  it('an Undo with an op that is not resolve or reopen sends nothing', async () => {
    serve(() => ok({}))
    await failure(undoThreadState('e_1', 'c1', { op: 'delete' }))
    expect(sent).toEqual([])
  })
  it('delete answers delete-undo with its line; Undo sends it back', async () => {
    serve(() => ok({ undo: { op: 'delete-undo', logName: 'tpl-log-2' } }))
    const undo = await deleteThread('e_1', 'c1')
    expect(params(0)).toEqual({ op: 'delete', templateId: 'e_1', commentId: 'c1' })
    await undoDeleteThread('e_1', 'c1', undo)
    expect(params(1)).toEqual({ op: 'delete-undo', templateId: 'e_1', commentId: 'c1', logName: 'tpl-log-2' })
  })
  it('a thread deleted a moment before: the server\'s words, and the pane reads again', async () => {
    serve(() => ({ ok: false, code: 'not_found', error: 'This thread was deleted a moment ago.' }))
    const e = await failure(deleteThread('e_1', 'c1'))
    expect((e as Error).message).toBe('This thread was deleted a moment ago.')
    expect(written).toBe(1)
  })
})

describe('suggestions as tracked changes in the doc (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change)', () => {
  const md =
    'The Receiving Party keeps it secret for <del data-by="518" data-name="Matt Rivera" data-at="1796000000000" data-kind="person">30</del><ins data-by="518" data-name="Matt Rivera" data-at="1796000000000" data-kind="person">60</ins> days. ' +
    '<ins data-by="77" data-name="Sana &amp; Co" data-at="1796000005000" data-kind="clavia">Notice in writing.</ins>'
  it('one person at one time in one paragraph is one suggestion; author, date and via Clavia ride on the mark', () => {
    const found = suggestionsInDoc([
      { pageId: 'b7', docId: 'doc-b7', md },
      { pageId: 'b8', docId: 'doc-b8', md: 'No change here.' },
    ])
    expect(found).toEqual([
      { id: 'doc-b7|518|1796000000000', pageId: 'b7', docId: 'doc-b7', by: '518', name: 'Matt Rivera', at: '1796000000000', viaClavia: false, delete: '30', insert: '60' },
      { id: 'doc-b7|77|1796000005000', pageId: 'b7', docId: 'doc-b7', by: '77', name: 'Sana & Co', at: '1796000005000', viaClavia: true, insert: 'Notice in writing.' },
    ])
  })
  it('a mark with only marks or spaces inside is no suggestion; marked words are read as a person reads them', () => {
    expect(suggestionsInDoc([{ pageId: 'b', docId: 'd', md: 'x<ins data-by="1" data-at="2"> </ins>y' }])).toEqual([])
    expect(suggestionsInDoc([{ pageId: 'b', docId: 'd', md: '<ins data-by="1" data-at="2">**bold** words</ins>' }])[0]!.insert).toBe('bold words')
  })

  it('Accept sends Manage accept with the author, the time and the doc block (legal-template-suggestion.accept)', async () => {
    serve(() => ok({ settled: 1, fieldsAdded: [] }))
    const [s] = suggestionsInDoc([{ pageId: 'b7', docId: 'doc-b7', md }])
    expect(await settleSuggestion('e_1', s!, 'accept')).toEqual({ settled: 1, fieldsAdded: [] })
    expect(sent[0]!.id).toBe(LEGAL_TEMPLATE_MANAGE.id)
    expect(params()).toEqual({ op: 'accept', templateId: 'e_1', by: '518', at: '1796000000000', blockId: 'doc-b7' })
    expect(written).toBe(1)
  })
  it('Reject all from one author sends only the author (r.how-a-suggestion-is-accepted)', async () => {
    serve(() => ok({ settled: 3 }))
    await settleSuggestion('e_1', { by: '518', at: '1796000000000', docId: 'doc-b7' }, 'reject', true)
    expect(params()).toEqual({ op: 'reject', templateId: 'e_1', by: '518' })
  })
  it('one already settled: the server\'s words, and every read is read again so the mark goes (accept.r.a-suggestion-already-settled)', async () => {
    serve(() => ({ ok: false, code: 'conflict', error: 'This change was already accepted.' }))
    const e = await failure(settleSuggestion('e_1', { by: '518', at: '1', docId: 'd' }, 'accept'))
    expect((e as Error).message).toBe('This change was already accepted.')
    expect(written).toBe(1)
  })
  it('a mark that names no author is not sent', async () => {
    serve(() => ok({}))
    await failure(settleSuggestion('e_1', { by: '', at: '1', docId: 'd' }, 'accept'))
    expect(sent).toEqual([])
  })
})
