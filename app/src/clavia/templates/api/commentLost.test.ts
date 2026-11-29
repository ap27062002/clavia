// Area D — a comment or reply whose answer is lost is looked for once before it is called not sent
// (legal-template-comment.add.r.a-lost-answer, LB-1480). The network is faked with setCommentFault, as
// area A fakes SharePoint with setDeleteFault.
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { setLatency } from '@/clavia/templates/api/_shared'
import { addComment, newClientId, replyToComment, setCommentFault, setLookAgainMs, type CommentCall, type LostAnswer } from '@/clavia/templates/api/review'

const s = () => useTemplateStore.getState()
const quote = { blockId: 'b12', text: 'fourteen days', start: 0 }
const mine = (text: string) => s().comments.filter((c) => c.templateId === 'mutual-nda' && c.text === text)

/** Fakes the network: the first add or reply call gets `first`, later ones go through; counts every call and look. */
function network(first: LostAnswer) {
  const calls: CommentCall[] = []
  setCommentFault((call) => {
    calls.push(call)
    if (call === 'look') return null
    return calls.filter((c) => c !== 'look').length === 1 ? first : null
  })
  return calls
}

beforeEach(() => {
  setLatency(0)
  setLookAgainMs(0)
  s().reset()
  s().signInAs('u-grace')
})
afterEach(() => {
  setCommentFault(null)
  setLookAgainMs(3_000)
})

describe('proof.template-comment-a-lost-answer-is-looked-for-once (LB-1480)', () => {
  it('order 1: the add reaches the server and its answer is lost; one look finds the thread, which is shown, and nothing says not sent', async () => {
    const calls = network('after')
    const c = await addComment('mutual-nda', 'Market standard is 30 days', quote, newClientId())
    expect(c).toMatchObject({ text: 'Market standard is 30 days', authorId: 'u-grace' })
    expect(calls).toEqual(['add', 'look']) // exactly 1 read, no second add by itself
    expect(mine('Market standard is 30 days')).toHaveLength(1)
  })

  it('order 2: a 504 that never reached the server; the look finds nothing, it says not sent, and the second press makes exactly one thread', async () => {
    const calls = network('before')
    const id = newClientId()
    await expect(addComment('mutual-nda', 'Market standard is 30 days', quote, id)).rejects.toMatchObject({
      code: 'failed',
      message: 'The comment was not sent. Try again.',
      rule: 'legal-template-comment.add.r.a-lost-answer',
    })
    expect(calls).toEqual(['add', 'look'])
    expect(mine('Market standard is 30 days')).toHaveLength(0)
    await addComment('mutual-nda', 'Market standard is 30 days', quote, id)
    expect(mine('Market standard is 30 days')).toHaveLength(1)
  })

  it('a second press of words already saved (same client id) makes no copy', async () => {
    network('after')
    const id = newClientId()
    const a = await addComment('mutual-nda', 'Market standard is 30 days', quote, id)
    const b = await addComment('mutual-nda', 'Market standard is 30 days', quote, id)
    expect(b.id).toBe(a.id)
    expect(mine('Market standard is 30 days')).toHaveLength(1)
    expect(s().activity.filter((x) => x.kind === 'commented' && x.threadId === a.id)).toHaveLength(1)
  })

  it('order 3: a reply whose answer is lost is looked for once in its thread and shows exactly once', async () => {
    const t = await addComment('mutual-nda', 'Market standard is 30 days', quote)
    const calls = network('after')
    await replyToComment(t.id, 'Lost reply run1', newClientId())
    expect(calls).toEqual(['reply', 'look'])
    const replies = s().comments.find((c) => c.id === t.id)!.replies
    expect(replies.map((r) => r.text)).toEqual(['Lost reply run1'])
  })

  it('a reply that never reached the server says not sent and keeps nothing', async () => {
    const t = await addComment('mutual-nda', 'Market standard is 30 days', quote)
    network('before')
    await expect(replyToComment(t.id, 'Lost reply run2', newClientId())).rejects.toMatchObject({ code: 'failed', message: 'The reply was not sent. Try again.' })
    expect(s().comments.find((c) => c.id === t.id)!.replies).toHaveLength(0)
  })

  it('a refusal is not a lost answer: it is said at once, with no look', async () => {
    const calls = network(null)
    s().signInAs('u-priya') // not on Mutual NDA's list
    await expect(addComment('mutual-nda', 'hello', quote)).rejects.toMatchObject({ code: 'not-allowed' })
    expect(calls).toEqual([])
  })
})
