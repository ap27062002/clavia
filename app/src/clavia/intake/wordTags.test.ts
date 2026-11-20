// Word tags (2026-11-14): a Word mention's own words are drawn as the name, and a Word tag of
// someone off the deal team asks legal, on the thread, to add them.
// legal-comment.sync-comment.r.a-word-mention-keeps-the-words-word-shows,
// legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them,
// legal-comment.sync-comment.r.only-legal-reads-who-a-word-tag-left-off-the-deal-team
import { describe, expect, it } from 'vitest'
import { adaptComment } from '@/data/intakeRecords'
import { alreadyOnDealTeam, mentionParts, wordTagKey, wordTagLine, wordTagsToAsk } from '@/clavia/intake/mentions'
import { DISMISSED_CAP, dismissWordTags, dismissedWordTags, resetDismissedWordTags } from '@/clavia/intake/wordTagPrompt'
import { NO_ACCESS, type LegalAccess } from '@/data/access'

const request = {
  submitter_user_id: 'u-riya',
  submitter_email: 'riya@acme.com',
  assignee_user_id: 'u-vinay',
  deal_team: [{ user_id: 'u-tom' }, { email: 'sam@acme.com' }],
}
// The prompt is the PM's for legal admins and the request's assignee only (q.legal-comment-word-tag-who-is-asked:
// "Lawyer admin and assignee"). `legal` here is a legal admin; Ana is the assignee; Mia is another lawyer.
// Side and level are two roles read from the settings' `legalAccess`
// (dec.2026-11-19.side-and-level-roles-given-by-six-teams); made-up ids.
const LEGAL_ROLE = 'role-legal'
const ADMIN_ROLE = 'role-admin'
const access: LegalAccess = {
  legalSideRoleIds: [LEGAL_ROLE],
  nonLegalSideRoleIds: ['role-non-legal'],
  adminRoleIds: [ADMIN_ROLE],
  seniorRoleIds: ['role-senior'],
  juniorRoleIds: ['role-junior'],
}
const legal = { userId: 'u-admin', roleIds: [LEGAL_ROLE, ADMIN_ROLE], access, rolesKnown: true }

describe('a Word mention is drawn as the words Word shows', () => {
  it('draws a typed "@Riya" stored as Riya Sen as the name', () => {
    expect(mentionParts('Agreed @Riya, ship it', [{ name: 'Riya Sen', said: '@Riya' }])).toEqual([
      { text: 'Agreed ' },
      { text: '@Riya', at: true },
      { text: ', ship it' },
    ])
  })

  it("draws Word's picker words even with no @ in them", () => {
    expect(mentionParts('Please check Tom Hale.', [{ name: 'Tom Hale', said: 'Tom Hale' }])).toEqual([
      { text: 'Please check ' },
      { text: 'Tom Hale', at: true },
      { text: '.' },
    ])
  })

  it('still draws "@Full Name", and never a word inside a longer one', () => {
    expect(mentionParts('cc @Riya Sen', [{ name: 'Riya Sen', said: '@Riya' }])).toEqual([
      { text: 'cc ' },
      { text: '@Riya Sen', at: true },
    ])
    expect(mentionParts('cc @Riyaz', [{ name: 'Riya Sen', said: '@Riya' }])).toEqual([{ text: 'cc @Riyaz' }])
  })

  it('reads `said` and the off-the-team list from the stored row', () => {
    const c = adaptComment({
      id: 'c1',
      text: 'Agreed @Riya',
      mentions: [
        { userId: 'u-riya', name: 'Riya Sen', said: '@Riya' },
        { userId: 'u-grey', name: 'Tom Grey' },
      ],
      word: { mentionsOutside: [{ userId: 'u-grey', name: 'Tom Grey' }, { name: 'no id' }] },
    })
    expect(c.mentions).toEqual([
      { user_id: 'u-riya', name: 'Riya Sen', said: '@Riya' },
      { user_id: 'u-grey', name: 'Tom Grey' },
    ])
    expect(c.word_tags_outside).toEqual([{ user_id: 'u-grey', name: 'Tom Grey' }])
    expect(adaptComment({ id: 'c2', text: 'x' }).word_tags_outside).toBeUndefined()
  })
})

describe('wordTagsToAsk', () => {
  const c = {
    id: 'c1',
    word_tags_outside: [
      { user_id: 'u-grey', name: 'Tom Grey' },
      { user_id: 'u-tom', name: 'Tom Hale' },
      { user_id: 'u-grey', name: 'Tom Grey' },
    ],
  }

  it('asks legal about a person still off the deal team, once each', () => {
    expect(wordTagsToAsk(legal, c, request)).toEqual([{ userId: 'u-grey', name: 'Tom Grey' }])
  })

  it('drops a person added since the file was read', () => {
    const now = { ...request, deal_team: [...request.deal_team, { user_id: 'u-grey' }] }
    expect(wordTagsToAsk(legal, c, now)).toEqual([])
  })

  it('never prompts from a stale list for someone already on the deal team (RQ-2027 T1)', () => {
    // word.mentionsOutside is worked out only on the next read of the file, so after an add it can still list them
    const stale = { id: 't1', word_tags_outside: [{ user_id: '116650', name: 'LB QA Requester' }] }
    const rq = { submitter_user_id: '116646', assignee_user_id: '116647', deal_team: [{ user_id: '116650' }] }
    expect(wordTagsToAsk(legal, stale, rq)).toEqual([])
    expect(wordTagsToAsk(legal, stale, { ...rq, deal_team: [], submitter_user_id: '116650' })).toEqual([])
    expect(wordTagsToAsk(legal, stale, { ...rq, deal_team: [], assignee_user_id: '116650' })).toEqual([])
  })

  it('matches ids however the platform writes them (a number, or "116650.0")', () => {
    const stale = { id: 't1', word_tags_outside: [{ user_id: '116650', name: 'LB QA Requester' }] }
    const rq = { deal_team: [{ user_id: 116650 as unknown as string }] }
    expect(wordTagsToAsk(legal, stale, rq)).toEqual([])
    expect(wordTagsToAsk(legal, stale, { submitter_user_id: '116650.0' })).toEqual([])
    const numeric = { id: 't2', word_tags_outside: [{ user_id: 116650 as unknown as string, name: 'LB QA Requester' }] }
    expect(wordTagsToAsk(legal, numeric, { deal_team: [{ user_id: '116650' }] })).toEqual([])
  })

  it('reads userId (not id) from the stored word.mentionsOutside', () => {
    const c = adaptComment({ id: 'c7', requestId: 'rq1', status: 'open', word: { mentionsOutside: [{ userId: '103', name: 'Tom Grey' }, { id: '9', name: 'No user id' } as never] } } as never)
    expect(c.word_tags_outside).toEqual([{ user_id: '103', name: 'Tom Grey' }])
  })

  it('counts a stakeholder saved by email only as on the team', () => {
    const sam = { id: 'c2', word_tags_outside: [{ user_id: 'u-sam', name: 'Sam Patel' }] }
    expect(wordTagsToAsk(legal, sam, request, new Set(), [{ id: 'u-sam', email: 'SAM@acme.com' }])).toEqual([])
    expect(wordTagsToAsk(legal, sam, request)).toEqual([{ userId: 'u-sam', name: 'Sam Patel' }])
  })

  it('never asks anyone outside legal, or before the roles are known', () => {
    expect(wordTagsToAsk({ userId: 'u-riya', roleIds: ['role-non-legal', 'role-junior'], access, rolesKnown: true }, c, request)).toEqual([])
    expect(wordTagsToAsk({ ...legal, rolesKnown: false }, c, request)).toEqual([])
  })

  it('asks a legal admin: the Legal access side role and the Admin level role', () => {
    expect(wordTagsToAsk(legal, c, request)).toHaveLength(1)
  })

  it('does not ask a Non-Legal Admin, a share Admin, or anyone under an empty setting', () => {
    expect(wordTagsToAsk({ userId: 'u-lead', roleIds: ['role-non-legal', ADMIN_ROLE], access, rolesKnown: true }, c, request)).toEqual([])
    expect(wordTagsToAsk({ userId: 'u-lead', roleIds: [LEGAL_ROLE, 'role-share-admin'], access, rolesKnown: true }, c, request)).toEqual([])
    expect(wordTagsToAsk({ ...legal, access: NO_ACCESS }, c, request)).toEqual([])
  })

  it("asks the request's assignee, who is on the Legal side", () => {
    const assignee = { userId: 'u-vinay', roleIds: [LEGAL_ROLE, 'role-junior'], access, rolesKnown: true }
    expect(wordTagsToAsk(assignee, c, request)).toEqual([{ userId: 'u-grey', name: 'Tom Grey' }])
  })

  it('does not ask another lawyer, who is neither an admin nor the assignee', () => {
    const mia = { userId: 'u-mia', roleIds: [LEGAL_ROLE, 'role-senior'], access, rolesKnown: true }
    expect(wordTagsToAsk(mia, c, request)).toEqual([])
  })

  it('does not ask an assignee outside legal', () => {
    expect(wordTagsToAsk({ userId: 'u-vinay', roleIds: ['role-non-legal', 'role-senior'], access, rolesKnown: true }, c, request)).toEqual([])
  })

  it('leaves out what this reader dismissed, and asks nothing with no request or no list', () => {
    expect(wordTagsToAsk(legal, c, request, new Set([wordTagKey('c1', 'u-grey')]))).toEqual([])
    expect(wordTagsToAsk(legal, c, null)).toEqual([])
    expect(wordTagsToAsk(legal, { id: 'c3' }, request)).toEqual([])
  })
})

describe('the prompt', () => {
  it('says who, and why they cannot read it yet', () => {
    expect(wordTagLine([{ name: 'Tom Grey' }])).toBe(
      'Tagged in Word: Tom Grey is not on the deal team, so they cannot read this thread yet.',
    )
    expect(wordTagLine([{ name: 'Tom Grey' }, { name: 'Ana Ruiz' }])).toBe(
      'Tagged in Word: Tom Grey and Ana Ruiz are not on the deal team, so they cannot read this thread yet.',
    )
  })

  it('keeps a dismissal for the page even where the browser keeps nothing, per user', () => {
    resetDismissedWordTags()
    expect(dismissedWordTags('u-ana').size).toBe(0)
    // node has no localStorage: the dismissal is held in memory and nothing throws
    dismissWordTags('u-ana', [wordTagKey('c1', 'u-grey')])
    const c1 = { id: 'c1', word_tags_outside: [{ user_id: 'u-grey', name: 'Tom Grey' }] }
    expect(wordTagsToAsk(legal, c1, request, dismissedWordTags('u-ana'))).toEqual([])
    // another lawyer in the same browser still sees it
    expect(wordTagsToAsk(legal, c1, request, dismissedWordTags('u-mia'))).toEqual([{ userId: 'u-grey', name: 'Tom Grey' }])
    // another thread tagging the same person is still asked about
    expect(wordTagsToAsk(legal, { ...c1, id: 'c9' }, request, dismissedWordTags('u-ana'))).toEqual([{ userId: 'u-grey', name: 'Tom Grey' }])
    // no user, nothing kept
    dismissWordTags('', ['x'])
    expect(dismissedWordTags(undefined).size).toBe(0)
  })

  it('keeps only the last 500 dismissals', () => {
    resetDismissedWordTags()
    dismissWordTags('u-ana', Array.from({ length: DISMISSED_CAP + 20 }, (_, i) => `c${i}:u`))
    const kept = dismissedWordTags('u-ana')
    expect(kept.size).toBe(DISMISSED_CAP)
    expect(kept.has('c0:u')).toBe(false)
    expect(kept.has(`c${DISMISSED_CAP + 19}:u`)).toBe(true)
  })
})

describe('two lawyers adding the same person', () => {
  it('reads "already on the deal team" as done, and nothing else', () => {
    expect(alreadyOnDealTeam(new Error('Tom Grey is already on the deal team'))).toBe(true)
    expect(alreadyOnDealTeam(new Error('no UnifyApps user 103'))).toBe(false)
    expect(alreadyOnDealTeam(undefined)).toBe(false)
  })
})

describe('a mention is matched whole at both ends', () => {
  it('never inside a longer word before it', () => {
    expect(mentionParts('Atom Hale agreed', [{ name: 'Tom Hale', said: 'Tom Hale' }])).toEqual([{ text: 'Atom Hale agreed' }])
    expect(mentionParts('mail ana@Tom Hale', [{ name: 'Tom Hale' }])).toEqual([{ text: 'mail ana@Tom Hale' }])
    expect(mentionParts('(Tom Hale) agreed', [{ name: 'Tom Hale', said: 'Tom Hale' }])).toEqual([
      { text: '(' },
      { text: 'Tom Hale', at: true },
      { text: ') agreed' },
    ])
  })
})

describe('WordTagPrompt, drawn', () => {
  it('names the person and offers Dismiss and Add to deal team; nothing for nobody', async () => {
    const { createElement } = await import('react')
    const { renderToStaticMarkup } = await import('react-dom/server')
    const { QueryClient, QueryClientProvider } = await import('@tanstack/react-query')
    const { WordTagPrompt } = await import('@/clavia/intake/wordTagPrompt')
    const draw = (outside: { userId: string; name: string }[]) =>
      renderToStaticMarkup(
        createElement(QueryClientProvider, { client: new QueryClient() }, createElement(WordTagPrompt, { commentId: 'c1', requestId: 'rq1', outside, userId: 'u-ana' })),
      )
    const html = draw([{ userId: 'u-grey', name: 'Tom Grey' }])
    expect(html).toContain('Tagged in Word: Tom Grey is not on the deal team, so they cannot read this thread yet.')
    expect(html).toContain('>Dismiss<')
    expect(html).toContain('>Add to deal team<')
    expect(draw([])).toBe('')
  })
})
