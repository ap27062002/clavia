// SHELL — opening a template page with Read get (LB-1544): the answer as the template the page draws, and the
// server rights for the controls W1 wires. The replies are the wiring guide's shapes.
import { describe, expect, it } from 'vitest'
import type { Template } from '@/clavia/data/templates'
import { blockOf, hasWording, rightsSay, serverMay, serverMayOnThread, templateOf, type GetAnswer } from '@/clavia/templates/page/pageRead'
import { headerMay, wordButtonKind } from '@/clavia/templates/page/word/wordLines'

const DRAFT_READER: GetAnswer = {
  template: {
    id: 'e_6b0c1',
    key: 'tpl-6b0c9f',
    name: 'Mutual NDA',
    publishedName: 'Mutual NDA',
    status: 'published',
    version: 2,
    latestVersion: 3,
    publishedVersion: 2,
    owner: '518514',
    type: 'mutual_nda',
    language: 'English',
    jurisdiction: 'England and Wales',
    placeholderStyle: 'square',
    description: '',
    fields: [{ key: 'counterparty', name: 'Counterparty', example: 'e.g. Northwind Ltd', from: '', places: 3 }],
    suggestedFields: [],
    artifactId: '6b0c-doc',
    chatId: '6b0c-chat',
    clonedFrom: '',
    lastUpdated: 1796000000000,
    createdOn: 1795000000000,
    rev: 12,
    revision: 41,
  },
  rights: { owner: true, admin: false, legal: true, role: 'editor', seeDraft: true, change: true, editContent: true, manage: true, comment: true, readOnly: false, wordMode: false, clone: true, share: true, publish: true },
  mode: 'clavia',
  hasUnpublishedChanges: true,
  waitingSuggestions: 2,
  publish: { nothing: false, next: 3, makesNew: true, firstTime: false },
}

describe('the template the page draws (Read get)', () => {
  it('a time of 0 is a time not set: the page keeps the time it had, never 1 Jan 1970', () => {
    const before = templateOf(DRAFT_READER, 'tpl-6b0c9f')
    const t = templateOf({ ...DRAFT_READER, template: { ...DRAFT_READER.template!, createdOn: 0, lastUpdated: 0 } }, 'tpl-6b0c9f', before)
    expect(t.createdOn).toBe(before.createdOn)
    expect(t.lastUpdated).toBe(before.lastUpdated)
  })


  it('someone who sees the draft: the row, its fields, times from epoch ms; the wording waits for the doc read', () => {
    const t = templateOf(DRAFT_READER, 'tpl-6b0c9f')
    expect(t).toMatchObject({
      id: 'e_6b0c1',
      name: 'Mutual NDA',
      status: 'published',
      type: 'mutual_nda',
      language: 'English',
      jurisdiction: 'England and Wales',
      placeholderStyle: 'square',
      owner: '518514',
      chatId: '6b0c-chat',
      fields: [{ key: 'counterparty', name: 'Counterparty', example: 'e.g. Northwind Ltd' }],
      blocks: [],
      versions: [],
      sharedWith: [],
      createdOn: new Date(1795000000000).toISOString(),
      lastUpdated: new Date(1796000000000).toISOString(),
    })
  })

  it('a re-read keeps what the answer does not carry (wording, versions, share list) and takes the rest from the server', () => {
    const before = { ...templateOf(DRAFT_READER, 'x'), blocks: [{ p: 'Kept.' }], versions: [{ number: 1 }], sharedWith: [{ userId: 'u', role: 'editor' }] } as unknown as Template
    const t = templateOf({ ...DRAFT_READER, template: { ...DRAFT_READER.template!, status: 'archived', name: 'Renamed' } }, 'x', before)
    expect(t).toMatchObject({ status: 'archived', name: 'Renamed', blocks: [{ p: 'Kept.' }], versions: [{ number: 1 }], sharedWith: [{ userId: 'u', role: 'editor' }] })
  })

  it('a published-only viewer gets the published version, never the draft: its name, details, fields and wording', () => {
    const answer: GetAnswer = {
      template: { ...DRAFT_READER.template!, name: 'Mutual NDA (draft name)', language: 'German' },
      rights: { seeDraft: false, clone: true },
      published: {
        n: 2,
        blocks: [
          { id: 'b1', t: 'h1', v: 'Mutual NDA' },
          { id: 'b2', t: 'p', v: 'The parties agree.' },
        ],
        fields: [{ key: 'counterparty', name: 'Counterparty', example: '' }],
        details: { name: 'Mutual NDA', type: 'mutual_nda', language: 'English', jurisdiction: 'England and Wales', placeholderStyle: 'curly' },
      },
    }
    const t = templateOf(answer, 'tpl-6b0c9f')
    expect(t).toMatchObject({ name: 'Mutual NDA', language: 'English', placeholderStyle: 'curly', blocks: [{ id: 'b1', h: 'Mutual NDA' }, { id: 'b2', p: 'The parties agree.' }] })
  })

  it('a version block: p is a paragraph, h1–h6 a heading', () => {
    expect(blockOf({ id: 'a', t: 'p', v: 'x' })).toEqual({ id: 'a', p: 'x' })
    expect(blockOf({ t: 'h3', v: 'y' })).toEqual({ h: 'y' })
    expect(blockOf({})).toEqual({ p: '' })
  })
})

describe('the page controls the server rights decide (legal-template.r.every-control-shows-only-to-who-may)', () => {
  it('archive, restore, delete and clone follow rights; every other action is left to its own area', () => {
    const manage = { manage: true, clone: false }
    expect(rightsSay('archive', manage, 'published')).toBe(true)
    expect(rightsSay('archive', manage, 'archived')).toBe(false)
    expect(rightsSay('restore', manage, 'archived')).toBe(true)
    expect(rightsSay('delete', manage, 'draft')).toBe(true)
    expect(rightsSay('clone', manage, 'draft')).toBe(false)
    expect(rightsSay('delete', {}, 'draft')).toBe(false)
    // LB-1546: publish, restore a version and set a detail follow rights too
    expect(rightsSay('publish', manage, 'draft')).toBe(false)
    expect(rightsSay('restore-a-version', manage, 'draft')).toBe(true)
    // LB-1588 legal-template.share.r.who-may: the server's share right, in any status
    expect(rightsSay('share', manage, 'draft')).toBe(false)
    for (const st of ['draft', 'published', 'archived'] as const) expect(rightsSay('share', { share: true }, st)).toBe(true)
  })

  it('LB-1548 legal-template-comment.add.r.only-those-who-may-comment, r.who-sees-the-threads-on-the-draft, r.an-archived-templates-threads-are-read-only', () => {
    const commenter = { seeDraft: true, comment: true }
    expect(rightsSay('comment', commenter, 'draft')).toBe(true)
    // Word mode does not stop a comment: comments are made in Clavia
    expect(rightsSay('comment', { ...commenter, wordMode: true }, 'published')).toBe(true)
    expect(rightsSay('comment', { seeDraft: true }, 'draft')).toBe(false)
    expect(rightsSay('comment', { comment: true, seeDraft: false }, 'published')).toBe(false)
    expect(rightsSay('comment', commenter, 'archived')).toBe(false)
    expect(rightsSay('comment', { ...commenter, readOnly: true }, 'draft')).toBe(false)
    for (const a of ['comment-resolve', 'comment-delete'] as const) {
      expect(rightsSay(a, { seeDraft: true }, 'draft')).toBe(true)
      expect(rightsSay(a, { seeDraft: false, manage: true }, 'draft')).toBe(false)
      expect(rightsSay(a, { seeDraft: true, manage: true }, 'archived')).toBe(false)
    }
  })

  it('LB-1548 resolve.r.who-may-resolve-and-reopen and delete.r.who-may: the owner, a Legal Admin (manage) or the thread\'s author', () => {
    expect(serverMayOnThread(true, { manage: true }, 'u2', 'u1')).toBe(true)
    expect(serverMayOnThread(true, { comment: true }, 'u1', 'u1')).toBe(true)
    // an Editor or a Commenter on someone else's thread
    expect(serverMayOnThread(true, { comment: true, change: true }, 'u2', 'u1')).toBe(false)
    // no one signed in, or a thread with no author, is never "the author"
    expect(serverMayOnThread(true, { comment: true }, '', '')).toBe(false)
    expect(serverMayOnThread(true, { comment: true }, 'u1', undefined)).toBe(false)
    // the page says no (archived, an older version on show): never, whoever it is
    expect(serverMayOnThread(false, { manage: true }, 'u1', 'u1')).toBe(false)
  })

  it('LB-1548 legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle, r.how-a-suggestion-is-accepted, r.nothing-is-settled-while-read-only', () => {
    const owner = { seeDraft: true, manage: true }
    expect(rightsSay('suggestion-settle', owner, 'draft')).toBe(true)
    expect(rightsSay('suggestion-settle', owner, 'published')).toBe(true)
    // an Editor, on her own suggestion too
    expect(rightsSay('suggestion-settle', { seeDraft: true, change: true, editContent: true }, 'draft')).toBe(false)
    // Word mode: accepted in Word, never in Clavia
    expect(rightsSay('suggestion-settle', { ...owner, wordMode: true }, 'draft')).toBe(false)
    expect(rightsSay('suggestion-settle', owner, 'archived')).toBe(false)
    expect(rightsSay('suggestion-settle', { ...owner, readOnly: true }, 'draft')).toBe(false)
  })

  it('LB-1550: the wording, fields, placeholders and style need editContent, never read only or in Word mode; the name needs change, Word mode or not', () => {
    const edit = { change: true, editContent: true }
    for (const a of ['update', 'field-add', 'field-rename', 'field-delete', 'field-delete-placeholder', 'set-placeholder-style'] as const) {
      expect(rightsSay(a, edit, 'draft')).toBe(true)
      expect(rightsSay(a, { change: true }, 'draft')).toBe(false)
      expect(rightsSay(a, { ...edit, wordMode: true }, 'draft')).toBe(false)
      expect(rightsSay(a, { ...edit, readOnly: true }, 'draft')).toBe(false)
      expect(rightsSay(a, edit, 'archived')).toBe(false)
    }
    expect(rightsSay('rename', { change: true, wordMode: true }, 'published')).toBe(true)
    expect(rightsSay('rename', { change: true, readOnly: true }, 'published')).toBe(false)
    expect(rightsSay('rename', { editContent: true }, 'draft')).toBe(false)
  })

  it('LB-1491, LB-1492 Track changes (legal-template.update.r.tracked-changes-in-the-clavia-editor): who may change the draft, in Clavia mode, never read only or archived; never a Commenter', () => {
    const edit = { seeDraft: true, change: true, editContent: true }
    expect(rightsSay('suggestion-create', edit, 'draft')).toBe(true)
    expect(rightsSay('suggestion-create', edit, 'published')).toBe(true)
    // legal-template-suggestion.create.r.only-who-may-change-makes-one: a Commenter, or anyone who only reads
    expect(rightsSay('suggestion-create', { seeDraft: true, comment: true }, 'draft')).toBe(false)
    expect(rightsSay('suggestion-create', { seeDraft: true, editContent: true }, 'draft')).toBe(false)
    // Word mode: Track changes is Word's own (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia)
    expect(rightsSay('suggestion-create', { ...edit, wordMode: true }, 'draft')).toBe(false)
    // r.no-suggestion-while-read-only
    expect(rightsSay('suggestion-create', { ...edit, readOnly: true }, 'draft')).toBe(false)
    expect(rightsSay('suggestion-create', edit, 'archived')).toBe(false)
  })
})

describe('a server template: its rights alone, and only what W1 wires (legal-template.r.every-control-shows-only-to-who-may)', () => {
  const all = DRAFT_READER.rights
  it('archive, restore, delete, clone, publish, restore a version, set a detail, the editor and comments follow rights; Edit with Chat follows change; share follows share (LB-1588); Open in Word and use are offered to no one yet', () => {
    expect(serverMay('archive', all, 'published')).toBe(true)
    expect(serverMay('clone', all, 'published')).toBe(true)
    // LB-1546
    for (const a of ['publish', 'restore-a-version', 'set-detail'] as const) expect(serverMay(a, all, 'draft')).toBe(true)
    // set-detail.r.read-only-details-take-no-change: a template the server calls read only takes no detail change
    expect(serverMay('set-detail', { ...all, readOnly: true }, 'draft')).toBe(false)
    // LB-1550 wires the editor
    expect(serverMay('update', all, 'draft')).toBe(!!all?.editContent)
    expect(serverMay('rename', all, 'draft')).toBe(!!all?.change)
    // LB-1491 wires Track changes: who may change the draft
    expect(serverMay('suggestion-create', all, 'draft')).toBe(!!all?.change && !!all?.editContent)
    for (const a of ['open-in-editor', 'use'] as const) expect(serverMay(a, all, 'draft')).toBe(false)
    // LB-1588 wires Share: the server's share right
    expect(serverMay('share', all, 'draft')).toBe(!!all?.share)
    expect(serverMay('share', { ...all, share: false }, 'draft')).toBe(false)
    // Edit with Chat follows the right to change, never on an archived template
    expect(serverMay('edit-with-chat', all, 'draft')).toBe(!!all?.change && !all?.readOnly)
    expect(serverMay('edit-with-chat', all, 'archived')).toBe(false)
  })
  it('LB-1552 legal-template.download.r.who-may: everyone the server answered rights to may download, in any status; Open in Word stays hidden', () => {
    for (const status of ['draft', 'published', 'archived'] as const) {
      expect(serverMay('download', all, status)).toBe(true)
      // a Commenter, or a person who sees only the published version: no right at all to change, still a download
      expect(serverMay('download', { seeDraft: false, comment: true }, status)).toBe(true)
      expect(serverMay('open-in-editor', all, status)).toBe(false)
    }
    // no rights in the answer: nothing, never the stand-in's rule
    expect(serverMay('download', undefined, 'published')).toBe(false)
  })
  it('no rights in the answer offers nothing, never the stand-in rule', () => {
    expect(serverMay('archive', undefined, 'published')).toBe(false)
    expect(serverMay('delete', undefined, 'draft')).toBe(false)
  })
  it('the page has wording to draw only from a published-only answer; the draft is in the doc', () => {
    expect(hasWording(DRAFT_READER)).toBe(false)
    expect(hasWording({ published: { blocks: [] } })).toBe(true)
  })
  it('the row a server read wrote carries the key it was read by', () => {
    expect(templateOf(DRAFT_READER, 'asked').serverKey).toBe('tpl-6b0c9f')
  })
})

describe('LB-1552 the header in Clavia mode (legal-template.download.r.the-header-download-in-clavia-mode, screen.template-page.download)', () => {
  // the page's `can` on a server template while an older version is on show: every action says no
  const olderOnShow = () => false
  const COMMENTER: Pick<GetAnswer, 'rights'> = { rights: { seeDraft: false, comment: true, role: 'commenter' } }
  it('Download for everyone who may see the template, a Commenter included, in any status, with no Open in Word', () => {
    for (const status of ['draft', 'published', 'archived'] as const)
      for (const answer of [DRAFT_READER, COMMENTER]) {
        const may = headerMay((a) => serverMay(a, answer.rights, status), answer, status)
        expect(wordButtonKind(false, may)).toBe('download')
      }
  })
  it('an older version on show keeps the header Download, as the row Download', () => {
    expect(wordButtonKind(false, headerMay(olderOnShow, DRAFT_READER, 'published'))).toBe('download')
    expect(wordButtonKind(false, headerMay(olderOnShow, COMMENTER, 'published'))).toBe('download')
  })
  it('no rights in the answer: no Download; a store-only template keeps the page rule', () => {
    expect(wordButtonKind(false, headerMay(olderOnShow, {}, 'published'))).toBeNull()
    expect(wordButtonKind(false, headerMay(() => true, undefined, 'published'))).toBe('download')
  })
  it('Word mode on a server template: Open in Word has no server call, so nothing is drawn (not built yet)', () => {
    const may = headerMay((a) => serverMay(a, DRAFT_READER.rights, 'draft'), DRAFT_READER, 'draft')
    expect(wordButtonKind(true, may)).toBeNull()
  })
})
