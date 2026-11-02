import { describe, expect, it } from 'vitest'

import { filterThreads, playbookCommentsOf, spotChanged, type PlaybookComment } from './playbookComments'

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
