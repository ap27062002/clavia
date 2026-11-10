import { describe, expect, it } from 'vitest'

import {
  COMMENTS_NOT_READ,
  filterThreads,
  playbookCommentAnswer,
  playbookCommentsOf,
  playbookCommentsRead,
  spotChanged,
  type PlaybookComment,
} from './playbookComments'

const okList = {
  response: { success: true, current_version: 2, is_owner: true, rows: [{ id: 'a', playbookId: 'p', text: 'one', status: 'open' }] },
}

// LB-341, obj-lb-playbook.r.the-comments-panel-says-a-read-failed
describe('playbookCommentsRead', () => {
  it('shows the threads of a read that answered success: true', () => {
    const out = playbookCommentsRead(okList, null)
    expect(out.error).toBeUndefined()
    expect(out.threads.map((t) => t.id)).toEqual(['a'])
    expect(out).toMatchObject({ currentVersion: 2, isOwner: true })
  })

  it('a read that fails after threads were shown keeps no old thread, only the error', () => {
    const failure = new Error('network down')
    // the query keeps its last good data beside the new error
    const out = playbookCommentsRead(okList, failure)
    expect(out.threads).toEqual([])
    expect(out.isOwner).toBe(false)
    expect(out.currentVersion).toBeUndefined()
    expect(out.error).toBe(failure)
  })

  it('an answer with no status is not taken as success', () => {
    const out = playbookCommentsRead({ response: { rows: okList.response.rows } }, null)
    expect(out.threads).toEqual([])
    expect((out.error as Error).message).toBe(COMMENTS_NOT_READ)
    expect((playbookCommentsRead({}, null).error as Error).message).toBe(COMMENTS_NOT_READ)
    expect((playbookCommentsRead({ response: { success: 'true', rows: [] } }, null).error as Error).message).toBe(COMMENTS_NOT_READ)
  })

  it('a refusal answered as success: false shows its own reason', () => {
    const out = playbookCommentsRead({ response: { success: false, message: 'Not found.' } }, null)
    expect(out.threads).toEqual([])
    expect((out.error as Error).message).toBe('Not found.')
    expect((playbookCommentsRead({ response: { success: false, message: ' ' } }, null).error as Error).message).toBe(COMMENTS_NOT_READ)
  })

  it('before the first answer there is no error and no thread', () => {
    expect(playbookCommentsRead(undefined, null)).toEqual({ threads: [], isOwner: false, error: undefined })
  })
})

describe('playbookCommentAnswer', () => {
  it('passes an answer with success: true', () => {
    expect(() => playbookCommentAnswer({ response: { success: true } }, 'The reply was not saved.')).not.toThrow()
  })

  it('a refusal throws its own words', () => {
    expect(() => playbookCommentAnswer({ response: { success: false, message: 'Only the author may edit it.' } }, 'x')).toThrow('Only the author may edit it.')
  })

  it('an answer with no status is a failure, with the fallback words', () => {
    expect(() => playbookCommentAnswer({ response: {} }, 'The comment was not saved.')).toThrow('The comment was not saved.')
    expect(() => playbookCommentAnswer({}, 'This thread could not be deleted.')).toThrow('This thread could not be deleted.')
    expect(() => playbookCommentAnswer(undefined, 'The thread was not resolved.')).toThrow('The thread was not resolved.')
  })
})

const thread = (over: Partial<PlaybookComment>): PlaybookComment => ({
  id: 't',
  comment_key: 't',
  text: 'words',
  mentions: [],
  status: 'open',
  replies: [],
  ...over,
})

describe('playbookCommentsOf', () => {
  it('reads stored rows flat or as properties, drops removed ones, and keeps the clause pin', () => {
    const out = playbookCommentsOf({
      response: {
        success: true,
        current_version: 3,
        is_owner: true,
        rows: [
          { id: 'a', properties: { playbookId: 'p', playbookClauseId: 'c1', version: 2, text: 'one', status: 'open', author: { userId: '7', name: 'Ana' } } },
          { id: 'b', playbookId: 'p', text: 'two', status: 'resolved' },
          { id: 'c', properties: { playbookId: 'p', text: 'gone', removed: true } },
        ],
      },
    })
    expect(out.currentVersion).toBe(3)
    expect(out.isOwner).toBe(true)
    expect(out.threads.map((t) => t.id)).toEqual(['a', 'b'])
    expect(out.threads[0]).toMatchObject({ clause_id: 'c1', version: 2, who_user_id: '7', text: 'one' })
    expect(out.threads[1]?.status).toBe('resolved')
  })

  it('answers nothing for a missing or refused read', () => {
    expect(playbookCommentsOf(undefined).threads).toEqual([])
    expect(playbookCommentsOf({ response: { success: false, message: 'no' } }).threads).toEqual([])
  })
})

describe('filterThreads', () => {
  const all = [thread({ id: '1', who_user_id: '7' }), thread({ id: '2', status: 'resolved' }), thread({ id: '3', who_user_id: '8', status: 'resolved' })]
  it('Open, Resolved and Mine, as ChargePoint has them', () => {
    expect(filterThreads(all, 'open', '7').map((t) => t.id)).toEqual(['1'])
    expect(filterThreads(all, 'resolved', '7').map((t) => t.id)).toEqual(['2', '3'])
    expect(filterThreads(all, 'mine', '8').map((t) => t.id)).toEqual(['3'])
    expect(filterThreads(all, 'mine', undefined)).toEqual([])
  })
})

describe('spotChanged', () => {
  const now = new Map([['c1', 'Liability is capped at fees paid']])
  it('a thread on the playbook as a whole never moves', () => {
    expect(spotChanged(thread({}), now)).toBe(false)
  })
  it('a thread whose clause is gone has moved', () => {
    expect(spotChanged(thread({ clause_id: 'c9' }), now)).toBe(true)
  })
  it('a thread whose quoted words the clause no longer holds has moved', () => {
    expect(spotChanged(thread({ clause_id: 'c1', quote: 'capped at fees' }), now)).toBe(false)
    expect(spotChanged(thread({ clause_id: 'c1', quote: 'uncapped' }), now)).toBe(true)
  })
})
