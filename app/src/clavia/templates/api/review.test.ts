// Area D — the review API: comments, suggested changes and Share, named after the proof rows they check.
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { textOf } from '@/clavia/data/templates'
import { setLatency } from '@/clavia/templates/api/_shared'
import {
  acceptSuggestion,
  addComment,
  addCommentsFromWord,
  applyChange,
  createSuggestion,
  deleteCommentThread,
  orderThreads,
  rejectSuggestion,
  reopenComment,
  replyToComment,
  resolveComment,
  settleAllFrom,
  shareTemplate,
  suggestionStanding,
  threadsOf,
  undoDeleteThread,
  undoStateChange,
  waitingSuggestionsOf,
} from '@/clavia/templates/api/review'
import { maySeeDraft, viewerNow } from '@/clavia/templates/who'

const s = () => useTemplateStore.getState()
const tpl = (id: string) => s().templates.find((t) => t.id === id)!
const as = (id: string) => s().signInAs(id)
const block = (id: string, b: string) => textOf(tpl(id).blocks.find((x) => x.id === b)!)
const realLog = useTemplateStore.getState().log

beforeEach(() => {
  setLatency(0)
  s().reset()
})
afterEach(() => useTemplateStore.setState({ log: realLog }))

describe('legal-template-comment.add (LB-1480, LB-1481)', () => {
  it('proof.template-comment-on-selected-words: a comment on selected words is an Open thread tied to them, with a commented line', async () => {
    as('u-grace')
    const c = await addComment('mutual-nda', 'Market standard is 30 days', { blockId: 'b12', text: 'one copy', start: 54 })
    expect(c).toMatchObject({ status: 'open', authorId: 'u-grace', quote: { blockId: 'b12', text: 'one copy' } })
    expect(s().activity[0]).toMatchObject({ kind: 'commented', who: 'u-grace', threadId: c.id })
    expect(JSON.stringify(s().activity[0])).not.toContain('Market standard')
  })

  it('proof.template-comment-plus-comment-on-the-whole-template: + Comment threads sit at the top of their group, newest first', async () => {
    const a = await addComment('mutual-nda', 'Do we need a UK GDPR clause?')
    await new Promise((r) => setTimeout(r, 2))
    const b = await addComment('mutual-nda', 'Add a data annex')
    const open = threadsOf('mutual-nda').filter((x) => x.status === 'open')
    expect(open.map((x) => x.id).slice(0, 2)).toEqual([b.id, a.id])
  })

  it('proof.template-comment-open-first-then-in-wording-order: open first, then in the order of their words', () => {
    const blocks = [
      { id: 'p2', p: 'clause two' },
      { id: 'p3', p: 'clause three' },
      { id: 'p7', p: 'clause seven' },
    ]
    const th = (id: string, blockId: string | null, status: 'open' | 'resolved', at: string) => ({
      id,
      templateId: 'x',
      quote: blockId ? { blockId, text: 'clause' } : undefined,
      text: id,
      authorId: 'u-roger',
      at,
      replies: [],
      status,
    })
    const out = orderThreads([th('C7', 'p7', 'open', '1'), th('C2', 'p2', 'resolved', '2'), th('C3', 'p3', 'open', '3'), th('W', null, 'open', '4')], blocks)
    expect(out.map((x) => x.id)).toEqual(['W', 'C3', 'C7', 'C2'])
  })

  it('proof.template-comment-an-empty-comment-or-reply-is-not-sent: spaces only make nothing; end spaces go, line breaks stay', async () => {
    const n = s().comments.length
    await expect(addComment('mutual-nda', '   ')).rejects.toMatchObject({ code: 'empty' })
    await expect(replyToComment('c-nda-1', ' \n ')).rejects.toMatchObject({ code: 'empty' })
    expect(s().comments.length).toBe(n)
    const c = await addComment('mutual-nda', '  Two\nlines.  ')
    expect(c.text).toBe('Two\nlines.')
  })

  it('proof.template-comment-who-sees-and-who-writes: who does not see the draft sees no thread and cannot write one', async () => {
    as('u-priya') // Non-legal, not on the Mutual NDA list: sees the published version only
    expect(threadsOf('mutual-nda')).toEqual([])
    await expect(addComment('mutual-nda', 'hi')).rejects.toMatchObject({ code: 'not-allowed' })
    await expect(replyToComment('c-nda-1', 'hi')).rejects.toMatchObject({ code: 'not-allowed' })
    as('u-sana') // a Commenter reads and replies
    expect(threadsOf('mutual-nda').length).toBe(2)
    await replyToComment('c-nda-1', 'Sana reply')
    expect(s().comments.find((c) => c.id === 'c-nda-1')!.replies.at(-1)).toMatchObject({ authorId: 'u-sana', text: 'Sana reply' })
  })

  it('proof.template-comment-a-comment-made-in-word: Word comments come back as threads by their author; empty ones and a Commenter’s are not made', async () => {
    const made = await addCommentsFromWord('mutual-nda', [
      { authorId: 'u-grace', text: 'Grace in Word', quote: { blockId: 'b14', text: 'governing' } },
      { authorId: 'u-grace', text: '   ' },
      { authorId: 'u-sana', text: 'A Commenter cannot open Word' },
    ])
    expect(made.map((c) => [c.authorId, c.text])).toEqual([['u-grace', 'Grace in Word']])
    expect(s().activity[0]).toMatchObject({ kind: 'commented', who: 'u-grace' })
  })

  it('proof.template-review-an-archived-template-is-read-only: no comment or reply on an Archived template', async () => {
    as('u-matt')
    await expect(addComment('supplier-nda-2024', 'x')).rejects.toMatchObject({ code: 'read-only' })
  })
})

describe('legal-template-comment.reply (LB-1485, LB-1486)', () => {
  it('proof.template-comment-a-reply-joins-the-end-of-the-thread: the reply is last, with its line breaks; the thread stays as it was', async () => {
    await replyToComment('c-nda-1', 'Agreed,\nI’ll change it.')
    const c = s().comments.find((x) => x.id === 'c-nda-1')!
    expect(c.replies.at(-1)).toMatchObject({ authorId: 'u-roger', text: 'Agreed,\nI’ll change it.' })
    expect(c).toMatchObject({ status: 'open', authorId: 'u-grace', text: 'Should this be eighteen months for longer talks?' })
    expect(s().activity[0]).toMatchObject({ kind: 'comment-replied', threadId: 'c-nda-1' })
  })

  it('proof.template-comment-two-people-on-one-thread: a reply to a thread deleted a moment before changes nothing and says so', async () => {
    await deleteCommentThread('c-nda-1')
    await expect(replyToComment('c-nda-1', 'Late reply')).rejects.toMatchObject({ code: 'not-found' })
  })

  it('proof.template-comment-two-people-on-one-thread order 2: a reply to a thread resolved a moment before is added, stays Resolved and says it changed', async () => {
    as('u-grace') // the author resolves it
    await resolveComment('c-nda-1')
    as('u-roger') // Roger's pane still showed it Open, with his reply typed
    const before = s().comments.find((x) => x.id === 'c-nda-1')!.replies.length
    const lines = s().activity.length
    await expect(replyToComment('c-nda-1', 'After resolve')).resolves.toEqual({ changed: true })
    const th = s().comments.find((x) => x.id === 'c-nda-1')!
    expect(th.status).toBe('resolved')
    expect(th.replies).toHaveLength(before + 1)
    expect(th.replies.at(-1)).toMatchObject({ text: 'After resolve', authorId: 'u-roger' })
    expect(s().activity.length).toBe(lines + 1)
  })
})

describe('legal-template-comment.resolve and reopen (LB-1484, LB-1487, LB-1488)', () => {
  it('proof.template-comment-resolve-settles-the-thread: resolved, one fewer open, and Undo puts it back with no line left', async () => {
    const before = s().activity.length
    const ch = await resolveComment('c-nda-1')
    expect(ch.changed).toBe(true)
    expect(s().comments.find((c) => c.id === 'c-nda-1')!.status).toBe('resolved')
    expect(s().activity[0]).toMatchObject({ kind: 'comment-resolved', threadId: 'c-nda-1' })
    await undoStateChange('c-nda-1', 'open', ch)
    expect(s().comments.find((c) => c.id === 'c-nda-1')!.status).toBe('open')
    expect(s().activity.length).toBe(before)
  })

  it('proof.template-comment-reopen-opens-it-in-its-place: reopen makes it Open again and writes its line', async () => {
    as('u-sana') // the thread's author
    const ch = await reopenComment('c-nda-2')
    expect(ch.changed).toBe(true)
    expect(threadsOf('mutual-nda').map((c) => c.status)).toEqual(['open', 'open'])
    expect(s().activity[0]).toMatchObject({ kind: 'comment-reopened', who: 'u-sana' })
  })

  it('proof.template-comment-who-may-resolve-and-reopen: an Editor who did not start the thread may neither; the owner, a Legal Admin and the author may', async () => {
    as('u-grace')
    await expect(reopenComment('c-nda-2')).rejects.toMatchObject({ code: 'not-allowed' })
    expect((await resolveComment('c-nda-1')).changed).toBe(true) // her own
    as('u-lena') // a Legal Admin, not the owner
    expect((await reopenComment('c-nda-1')).changed).toBe(true)
  })

  it('proof.template-comment-two-people-on-one-thread: a resolve on a thread already resolved sets nothing and says it changed', async () => {
    as('u-sana')
    expect((await resolveComment('c-nda-2')).changed).toBe(false)
  })
})

describe('legal-template-comment.delete (LB-1482, LB-1483)', () => {
  it('proof.template-comment-who-may-delete: an Editor cannot delete someone else’s thread', async () => {
    as('u-grace')
    await expect(deleteCommentThread('c-nda-2')).rejects.toMatchObject({ code: 'not-allowed' })
    expect(s().comments.some((c) => c.id === 'c-nda-2')).toBe(true)
  })

  it('proof.template-comment-delete-undo-brings-it-back: the whole thread goes, and Undo brings it back as it was', async () => {
    as('u-lena')
    await deleteCommentThread('c-nda-1')
    expect(s().comments.some((c) => c.id === 'c-nda-1')).toBe(false)
    expect(s().activity[0]).toMatchObject({ kind: 'comment-deleted', who: 'u-lena', threadId: 'c-nda-1' })
    await undoDeleteThread('c-nda-1')
    const c = s().comments.find((x) => x.id === 'c-nda-1')!
    expect(c).toMatchObject({ status: 'open' })
    expect(c.replies.length).toBe(1)
    expect(s().activity.some((a) => a.kind === 'comment-deleted')).toBe(false)
  })

  it('proof.template-comment-delete-asks-takes-the-thread-keeps-the-line: the commented line stays after a delete', async () => {
    as('u-sana')
    await deleteCommentThread('c-nda-2')
    expect(s().activity.some((a) => a.kind === 'commented' && a.threadId === 'c-nda-2')).toBe(true)
  })
})

describe('legal-template-suggestion.create (LB-1491, LB-1492)', () => {
  const change = { blockId: 'b12', delete: 'one copy', insert: 'two copies' }

  it('proof: a tracked change is kept as a waiting suggestion and leaves the draft as it was', async () => {
    as('u-grace')
    const was = { text: block('mutual-nda', 'b12'), at: tpl('mutual-nda').lastUpdated }
    const sg = await createSuggestion('mutual-nda', change)
    expect(sg).toMatchObject({ state: 'waiting', authorId: 'u-grace', kind: 'wording' })
    expect(block('mutual-nda', 'b12')).toBe(was.text)
    expect(tpl('mutual-nda').lastUpdated).toBe(was.at)
    expect(s().activity[0]).toMatchObject({ kind: 'change-suggested', who: 'u-grace' })
  })

  it('only someone who may change the template makes one: a Commenter’s is refused, from Clavia or from Word', async () => {
    as('u-sana')
    await expect(createSuggestion('mutual-nda', change)).rejects.toMatchObject({ code: 'not-allowed' })
    await expect(createSuggestion('mutual-nda', change, { via: 'word', authorId: 'u-sana' })).rejects.toMatchObject({ code: 'not-allowed' })
    expect(waitingSuggestionsOf('mutual-nda').length).toBe(1)
  })

  it('a tracked change from Word is kept in Word mode too, under the Word user’s name', async () => {
    useTemplateStore.setState({ settings: { ...s().settings, templateEditMode: 'word' } })
    const sg = await createSuggestion('mutual-nda', change, { via: 'word', authorId: 'u-grace' })
    expect(sg.authorId).toBe('u-grace')
  })

  it('no suggestion on an Archived template', async () => {
    await expect(createSuggestion('supplier-nda-2024', { blockId: 'b3', insert: 'x' }, { via: 'word', authorId: 'u-matt' })).rejects.toMatchObject({ code: 'read-only' })
  })
})

describe('legal-template-suggestion.accept and reject (LB-1477, LB-1478, LB-1479)', () => {
  it('the owner or a Legal Admin accepts: the change goes into the draft, Last updated moves, the author is named in Activity', async () => {
    const at = tpl('mutual-nda').lastUpdated
    await acceptSuggestion('s-nda-1')
    expect(block('mutual-nda', 'b14')).toContain('non-exclusive jurisdiction')
    expect(tpl('mutual-nda').lastUpdated).not.toBe(at)
    expect(s().suggestions.find((x) => x.id === 's-nda-1')!.state).toBe('accepted')
    expect(s().activity[0]).toMatchObject({ kind: 'change-accepted', who: 'u-roger', aboutUserId: 'u-grace', detail: 'Governing Law' })
    expect(waitingSuggestionsOf('mutual-nda')).toEqual([])
  })

  it('only once: an accept or reject of a settled suggestion changes nothing', async () => {
    await acceptSuggestion('s-nda-1')
    const text = block('mutual-nda', 'b14')
    await expect(rejectSuggestion('s-nda-1')).rejects.toMatchObject({ code: 'already-settled' })
    await expect(acceptSuggestion('s-nda-1')).rejects.toMatchObject({ code: 'already-settled' })
    expect(block('mutual-nda', 'b14')).toBe(text)
    expect(s().suggestions.find((x) => x.id === 's-nda-1')!.state).toBe('accepted')
  })

  it('whole or not at all: when a write fails, the draft, the suggestion and Activity are as they were', async () => {
    const was = { text: block('mutual-nda', 'b14'), at: tpl('mutual-nda').lastUpdated, n: s().activity.length }
    useTemplateStore.setState({
      log: () => {
        throw new Error('down')
      },
    })
    await expect(acceptSuggestion('s-nda-1')).rejects.toMatchObject({ code: 'failed', message: 'The accept did not go through. Try again.' })
    expect(block('mutual-nda', 'b14')).toBe(was.text)
    expect(tpl('mutual-nda').lastUpdated).toBe(was.at)
    expect(s().suggestions.find((x) => x.id === 's-nda-1')!.state).toBe('waiting')
    expect(s().activity.length).toBe(was.n)
  })

  it('an Editor cannot accept their own suggestion; nobody accepts in Word mode', async () => {
    as('u-grace')
    await expect(acceptSuggestion('s-nda-1')).rejects.toMatchObject({ code: 'not-allowed' })
    as('u-roger')
    useTemplateStore.setState({ settings: { ...s().settings, templateEditMode: 'word' } })
    await expect(acceptSuggestion('s-nda-1')).rejects.toMatchObject({ code: 'word-mode' })
    expect(s().suggestions.find((x) => x.id === 's-nda-1')!.state).toBe('waiting')
  })

  it('a rejected change leaves the draft and Last updated as they were', async () => {
    const was = { text: block('mutual-nda', 'b14'), at: tpl('mutual-nda').lastUpdated }
    await rejectSuggestion('s-nda-1')
    expect(block('mutual-nda', 'b14')).toBe(was.text)
    expect(tpl('mutual-nda').lastUpdated).toBe(was.at)
    expect(s().activity[0]).toMatchObject({ kind: 'change-rejected', aboutUserId: 'u-grace' })
  })

  it('accepting one marks another on the same words as changed; a gone text says it is no longer valid', async () => {
    as('u-grace')
    const other = await createSuggestion('mutual-nda', { blockId: 'b14', delete: 'exclusive', insert: 'sole' })
    as('u-roger')
    await acceptSuggestion('s-nda-1')
    const o = s().suggestions.find((x) => x.id === other.id)!
    expect(o.textChangedSince).toBe(true)
    expect(suggestionStanding({ ...o, change: { blockId: 'gone' } }, tpl('mutual-nda').blocks)).toBe('gone')
  })

  it('every waiting suggestion of one author at once', async () => {
    as('u-grace')
    await createSuggestion('mutual-nda', { blockId: 'b12', insert: ' Promptly.' })
    as('u-roger')
    expect(await settleAllFrom('mutual-nda', 'u-grace', 'accepted')).toBe(2)
    expect(block('mutual-nda', 'b12')).toMatch(/Promptly\.$/)
  })

  it('a placeholder among accepted words adds its field', async () => {
    as('u-grace')
    const sg = await createSuggestion('mutual-nda', { blockId: 'b12', insert: ' within {{return_days}}' })
    as('u-roger')
    await acceptSuggestion(sg.id)
    expect(tpl('mutual-nda').fields.some((f) => f.key === 'return_days')).toBe(true)
  })

  it('applyChange puts the words where the text was, or at its place when that text is gone', () => {
    expect(applyChange('a b c', { blockId: 'x', delete: 'b', insert: 'B' })).toBe('a B c')
    expect(applyChange('a c', { blockId: 'x', delete: 'b', insert: 'B', at: 2 })).toBe('a Bc')
  })
})

describe('legal-template.share (LB-1489, LB-1490)', () => {
  it('anyone in the company is added as Editor or Commenter, at once; a removal takes access at once; nothing else changes', async () => {
    const at = tpl('mutual-nda').lastUpdated
    await shareTemplate('mutual-nda', 'u-priya', 'editor')
    expect(tpl('mutual-nda').sharedWith).toContainEqual({ userId: 'u-priya', role: 'editor' })
    expect(maySeeDraft(tpl('mutual-nda'), s().people.find((p) => p.id === 'u-priya'))).toBe(true)
    await shareTemplate('mutual-nda', 'u-priya', 'commenter')
    expect(tpl('mutual-nda').sharedWith.filter((x) => x.userId === 'u-priya')).toEqual([{ userId: 'u-priya', role: 'commenter' }])
    await shareTemplate('mutual-nda', 'u-priya', null)
    expect(maySeeDraft(tpl('mutual-nda'), s().people.find((p) => p.id === 'u-priya'))).toBe(false)
    expect(tpl('mutual-nda').lastUpdated).toBe(at)
  })

  it('the owner is first and stays; a Commenter shares nothing; an Editor shares', async () => {
    await expect(shareTemplate('mutual-nda', tpl('mutual-nda').owner, null)).rejects.toMatchObject({ code: 'not-allowed' })
    as('u-sana')
    await expect(shareTemplate('mutual-nda', 'u-ben', 'editor')).rejects.toMatchObject({ code: 'not-allowed' })
    as('u-grace')
    await shareTemplate('mutual-nda', 'u-ben', 'commenter')
    expect(tpl('mutual-nda').sharedWith).toContainEqual({ userId: 'u-ben', role: 'commenter' })
  })

  it('a template with no conversation gets one; every template of the same chat gets the same list', async () => {
    const other = tpl('reseller')
    expect(other.chatId).toBeUndefined()
    await shareTemplate('reseller', 'u-ben', 'editor')
    expect(tpl('reseller').chatId).toBeTruthy()
    s().update('reseller', { chatId: tpl('mutual-nda').chatId })
    await shareTemplate('mutual-nda', 'u-lena', 'commenter')
    expect(tpl('reseller').sharedWith).toContainEqual({ userId: 'u-lena', role: 'commenter' })
  })

  it('an Editor taken off the list, or made a Commenter, can change nothing more from Word; their waiting suggestions still wait', async () => {
    await shareTemplate('mutual-nda', 'u-grace', 'commenter')
    await expect(createSuggestion('mutual-nda', { blockId: 'b12', insert: 'x' }, { via: 'word', authorId: 'u-grace' })).rejects.toMatchObject({ code: 'not-allowed' })
    await shareTemplate('mutual-nda', 'u-grace', null)
    await expect(createSuggestion('mutual-nda', { blockId: 'b12', insert: 'x' }, { via: 'word', authorId: 'u-grace' })).rejects.toMatchObject({ code: 'not-allowed' })
    expect(waitingSuggestionsOf('mutual-nda').map((x) => x.authorId)).toEqual(['u-grace'])
    const made = await addCommentsFromWord('mutual-nda', [{ authorId: 'u-grace', text: 'after removal' }])
    expect(made).toEqual([])
    expect(viewerNow().person?.id).toBe('u-roger')
  })
})
