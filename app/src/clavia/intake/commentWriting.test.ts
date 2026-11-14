// PHASE 1 (./commentWriting; Apoorva Ankit, LB-506): the side pane beside a request's document is
// off, and the document's comments are read only. Replies stay nested, mentions stay names, and
// the comments are read again every minute while the Comments tab is on screen.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { CommentRow, People } from '@/data'
import { CommentCard, CommentsEmpty, COMMENTS_READ_ONLY_EMPTY } from './CommentsPane'
import {
  commentRights,
  COMMENTS_POLL_MS,
  mayStartComment,
  pollReads,
  pollsComments,
  rowCommentsOpen,
  rowCommentsTab,
  selectionStartsComment,
} from './commentWriting'

const USERS = [
  { id: '101', name: 'Grace Coleman', email: 'grace@example.com' },
  { id: '102', name: 'Matt Rivera', email: 'matt@example.com' },
]
const people = {
  me: { userId: '101', name: 'Grace Coleman', email: 'grace@example.com', roleIds: ['legal'], teamIds: [], loading: false, error: null },
  users: USERS,
  byId: new Map(USERS.map((u) => [u.id, u])),
  loading: false,
  error: null,
} as unknown as People

// Grace's own thread, assigned to Matt, naming him, with one reply from him
const thread = {
  id: 'c1',
  comment_key: 'CM-1',
  document: 'd1',
  version: 1,
  text: 'Can @Matt Rivera check the cap?',
  mentions: [{ user_id: '102', name: 'Matt Rivera' }],
  who_user_id: '101',
  owner_user_id: '101',
  who_label: 'Grace Coleman',
  assignee: '102',
  assignee_name: 'Matt Rivera',
  status: 'replied',
  replies: [{ id: 'r1', who_user_id: '102', owner_user_id: '102', who_label: 'Matt Rivera', text: 'Two years is fine.', at: 1 }],
  at: 1,
} as unknown as CommentRow

const card = (writing: boolean) =>
  renderToStaticMarkup(
    createElement(CommentCard, {
      comment: thread,
      people,
      open: true,
      elsewhere: false,
      replying: false,
      changingStatus: false,
      onOpen: () => undefined,
      onReply: () => undefined,
      onResolve: () => undefined,
      onReopen: () => undefined,
      replyTags: true,
      ...(writing ? { onEdit: async () => true, onDelete: () => undefined, onReassign: () => undefined } : {}),
      ...commentRights(thread, true, '101', writing),
    }),
  )

describe('a thread with comment writing off (Phase 1)', () => {
  it('offers no reply box, no @mention input, no status change, no ⋯ and no reassign', () => {
    const html = card(false)
    expect(html).not.toContain('@mention or reply')
    expect(html).not.toContain('Change status')
    expect(html).not.toContain('More actions')
    expect(html).not.toContain('Change assignee')
    expect(html).not.toContain('Mark done')
    expect(html).toContain('is-static')
  })

  it('still nests the reply under its thread, draws the mention as a name, and says who has it', () => {
    const html = card(false)
    expect(html).toContain('wd-thread')
    expect(html).toContain('Two years is fine.')
    expect(html).toContain('Matt Rivera')
    expect(html).toContain('Assigned to')
  })

  it('with writing on, legal gets the reply box and the controls, as before', () => {
    const html = card(true)
    expect(html).toContain('@mention or reply')
    expect(html).toContain('Change status')
    expect(html).toContain('More actions')
    expect(html).toContain('Change assignee')
  })
})

describe('who may write, with the switch', () => {
  it('off: nobody, legal included, may reply, change a status or start a comment', () => {
    expect(commentRights(thread, true, '101', false)).toEqual({ canReply: false, canChangeStatus: false })
    expect(commentRights(thread, false, '102', false)).toEqual({ canReply: false, canChangeStatus: false })
    expect(mayStartComment(true, false)).toBe(false)
  })

  it('on: the rules of ./commentWays, unchanged', () => {
    expect(commentRights(thread, true, '999', true)).toEqual({ canReply: true, canChangeStatus: true })
    // Matt is named: he may reply, but not resolve someone else's thread
    expect(commentRights(thread, false, '102', true)).toEqual({ canReply: true, canChangeStatus: false })
    // someone neither named nor the author may do neither
    expect(commentRights(thread, false, '555', true)).toEqual({ canReply: false, canChangeStatus: false })
    expect(mayStartComment(true, true)).toBe(true)
    expect(mayStartComment(false, true)).toBe(false)
  })

  it('the empty Comments line offers nothing to do while writing is off', () => {
    const off = renderToStaticMarkup(createElement(CommentsEmpty, { anchorable: true, canStart: false, writing: false }))
    expect(off).toContain(COMMENTS_READ_ONLY_EMPTY)
    expect(off).not.toContain('reply')
    const on = renderToStaticMarkup(createElement(CommentsEmpty, { anchorable: true, canStart: true, writing: true }))
    expect(on).toContain('Select any words in the document and choose Comment.')
  })
})

describe('the side pane, with the switch', () => {
  it("off: a row's comment count opens the Comments tab, and selecting words offers nothing", () => {
    expect(rowCommentsOpen(false)).toBe('tab')
    expect(selectionStartsComment(false, true)).toBe(false)
    expect(selectionStartsComment(true, false)).toBe(false)
  })

  it("off: the Comments tab opens on the version the row counted, so its list matches the number", () => {
    // the row shows v2 of a document (index 1): the tab opens that document on v2, not the newest
    expect(rowCommentsTab('d1', 1)).toEqual({ doc: 'd1', v: 2, tab: 'comments' })
    expect(rowCommentsTab('d2', 0)).toEqual({ doc: 'd2', v: 1, tab: 'comments' })
  })

  it('on: the count opens the pane, and selecting words starts a comment while writing is on', () => {
    expect(rowCommentsOpen(true)).toBe('pane')
    expect(selectionStartsComment(true, true)).toBe(true)
  })
})

describe('live statuses: when the comments are read again', () => {
  it('every minute while the Comments tab is on screen, or a document is open in Word', () => {
    expect(COMMENTS_POLL_MS).toBe(60_000)
    expect(pollsComments({ editingInWord: false, commentsTab: true, visible: true })).toBe(true)
    expect(pollsComments({ editingInWord: true, commentsTab: false, visible: true })).toBe(true)
  })

  it("the Comments tab's minute reads the comments alone; a Word session's reads the documents too", () => {
    expect(pollReads({ editingInWord: false })).toEqual(['comments'])
    expect(pollReads({ editingInWord: true })).toEqual(['documents', 'comments'])
  })

  it('not on another tab with nothing open in Word, and never while the browser tab is hidden', () => {
    expect(pollsComments({ editingInWord: false, commentsTab: false, visible: true })).toBe(false)
    expect(pollsComments({ editingInWord: false, commentsTab: true, visible: false })).toBe(false)
    expect(pollsComments({ editingInWord: true, commentsTab: true, visible: false })).toBe(false)
  })
})

describe('the switches themselves', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.resetModules()
  })

  const read = async () => await vi.importActual<typeof import('./commentWriting')>('./commentWriting')

  it('are off when the build leaves them unset, or sets anything but 1', async () => {
    for (const value of ['', '0', 'true']) {
      vi.stubEnv('VITE_SIDE_PANE', value)
      vi.stubEnv('VITE_COMMENT_WRITING', value)
      vi.resetModules()
      const m = await read()
      expect(m.SIDE_PANE).toBe(false)
      expect(m.COMMENT_WRITING).toBe(false)
    }
  })

  it('are on when the build sets them to 1', async () => {
    vi.stubEnv('VITE_SIDE_PANE', '1')
    vi.stubEnv('VITE_COMMENT_WRITING', '1')
    vi.resetModules()
    const m = await read()
    expect(m.SIDE_PANE).toBe(true)
    expect(m.COMMENT_WRITING).toBe(true)
  })
})
