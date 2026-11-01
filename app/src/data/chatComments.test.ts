import { describe, expect, it } from 'vitest'
import { CHAT_COMMENTS } from '@/data/callables'
import { addCommentRequest, commentsOf, deleteCommentRequest, findCommentsRequest } from '@/data/chatComments'

describe('the comments calls', () => {
  const params = (r: { inputs: { parameters: Record<string, unknown> } }) => {
    const { __internals__, ...rest } = r.inputs.parameters
    return rest
  }
  it('go through the LB | chat.comments automation with its stored inputs whole', () => {
    const r = findCommentsRequest('e_1')
    expect(r.context).toEqual(CHAT_COMMENTS.context)
    expect(r.id).toBe(CHAT_COMMENTS.id)
    expect(r.inputs).toMatchObject({ automationId: CHAT_COMMENTS.automationId, version: '-1', runtimeConnections: {}, synchronous: true })
    expect(r.inputs.parameters.__internals__).toBeDefined()
  })
  it('reads one chat’s comments', () => {
    expect(params(findCommentsRequest('e_1'))).toEqual({ op: 'find', case_id: 'e_1' })
  })
  it('adds a comment as the signed-in person, the id as a number', () => {
    expect(params(addCommentRequest('e_1', '116306', 'Looks right'))).toEqual({ op: 'add', case_id: 'e_1', content: 'Looks right', user_id: 116306 })
  })
  it('deletes one comment by its id, on its chat', () => {
    expect(params(deleteCommentRequest('e_1', 'c1'))).toEqual({ op: 'delete', case_id: 'e_1', comment_id: 'c1' })
  })
  it('never leaves a {{ }} template in what it sends', () => {
    expect(JSON.stringify(addCommentRequest('e_1', '1', 'x').inputs.parameters)).not.toContain('{{')
  })
})

describe('commentsOf', () => {
  it('keeps comments with an id, oldest first', () => {
    const answer = {
      response: {
        comments: [
          { id: 'b', content: 'second', ownerUserId: 2, createdTime: 20, replyCount: 1 },
          { content: 'no id' },
          { id: 'a', content: 'first', ownerUserId: 1, createdTime: 10 },
        ],
      },
    }
    expect(commentsOf(answer)).toEqual([
      { id: 'a', content: 'first', ownerUserId: '1', createdTime: 10, replyCount: 0 },
      { id: 'b', content: 'second', ownerUserId: '2', createdTime: 20, replyCount: 1 },
    ])
  })
  it('is empty for anything else', () => {
    expect(commentsOf(undefined)).toEqual([])
    expect(commentsOf({ response: {} })).toEqual([])
  })
})
