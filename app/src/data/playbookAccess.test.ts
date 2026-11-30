import { describe, expect, it, vi } from 'vitest'

import {
  LINK_PATH_AFTER,
  LINK_PATH_BEFORE,
  NOTHING_TO_PUBLISH,
  audienceChanged,
  audienceOf,
  canEdit,
  canSee,
  defaultLinkName,
  detailsPath,
  detailsUrl,
  linkHost,
  linkPageState,
  mayArchiveOrDeletePlaybook,
  mayPublishPlaybook,
  mayRestorePlaybook,
  rowOpensAt,
  isOwner,
  linkCandidate,
  linkNameWrites,
  linkStatusOf,
  normalizeLinkInput,
  ownerTab,
  publishGate,
  publishedWords,
  sharingOf,
} from './playbookAccess'
import { usersOf } from './users'
import type { LegalAccess } from './access'
import { appBase } from '@/lib/appBase'
import { clonedName } from '@/clavia/playbooks/useClonePlaybook'

const ME = '116306'
const OTHER = '116363'
// a Legal Admin: the Legal access side role and the Admin level role, from `legalAccess`
// (dec.2026-11-19.side-and-level-roles-given-by-six-teams); made-up ids
const ACCESS: LegalAccess = {
  legalSideRoleIds: ['role-legal'],
  nonLegalSideRoleIds: ['role-non-legal'],
  adminRoleIds: ['role-admin'],
  seniorRoleIds: ['role-senior'],
  juniorRoleIds: [],
}
const ADMIN = { userId: ME, roleIds: ['role-legal', 'role-admin'], access: ACCESS }
const NOT_ADMIN = { userId: ME, roleIds: [], access: ACCESS }

/** The viewer object every `canSee` call must hand in: id, admin flag, chat rights. */
const viewer = (userId: string | undefined, opts?: { admin?: boolean; chat?: { canSend: boolean; canComment: boolean } }) => ({
  userId,
  admin: opts?.admin ?? false,
  chat: opts?.chat,
})

describe('who owns a playbook', () => {
  it('is the user who created the row, and nobody owns a row with no stamp', () => {
    expect(isOwner({ ownerUserId: ME }, ME)).toBe(true)
    expect(isOwner({ ownerUserId: OTHER }, ME)).toBe(false)
    expect(isOwner({ ownerUserId: undefined }, ME)).toBe(false)
    expect(isOwner({ ownerUserId: ME }, undefined)).toBe(false)
    expect(canEdit({ ownerUserId: ME }, viewer(ME))).toBe(true)
  })
  it('lets the owner edit, and nobody else while no chat is shared and they are not a Legal Admin', () => {
    expect(canEdit({ ownerUserId: OTHER }, viewer(ME))).toBe(false)
  })
  // obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, decided 2026-11-17
  it('lets a Legal Admin edit any playbook, their own and anybody else\'s, with no chat at all', () => {
    expect(canEdit({ ownerUserId: OTHER }, viewer(ME, { admin: true }))).toBe(true)
    expect(canEdit({ ownerUserId: ME }, viewer(ME, { admin: true }))).toBe(true)
  })
  it('puts it under Yours or Shared with you', () => {
    expect(ownerTab({ ownerUserId: ME }, ME)).toBe('yours')
    expect(ownerTab({ ownerUserId: OTHER }, ME)).toBe('shared')
  })
})

// decided 2026-11-17 (pm:request-2026-11-17-playbook-roles-and-teams.md): a Legal Admin does
// everything on every playbook; archive and delete are the Admin's ALONE now, the owner
// included among those refused — reversing PR #773's owner-archive. Restore and Publish stayed
// the owner's too, beside the Admin.
describe('who may archive, delete, restore and publish a playbook (decided 2026-11-17)', () => {
  const row = { ownerUserId: ME }

  it('archive and delete are a Legal Admin\'s alone, never the owner\'s', () => {
    expect(mayArchiveOrDeletePlaybook(ADMIN)).toBe(true)
    expect(mayArchiveOrDeletePlaybook(NOT_ADMIN)).toBe(false)
  })

  it('restore is the owner\'s, or a Legal Admin\'s on any playbook', () => {
    expect(mayRestorePlaybook(row, NOT_ADMIN)).toBe(true)
    expect(mayRestorePlaybook({ ownerUserId: OTHER }, NOT_ADMIN)).toBe(false)
    expect(mayRestorePlaybook({ ownerUserId: OTHER }, ADMIN)).toBe(true)
  })

  it('publish is the owner\'s, or a Legal Admin\'s on any playbook', () => {
    expect(mayPublishPlaybook(row, NOT_ADMIN)).toBe(true)
    expect(mayPublishPlaybook({ ownerUserId: OTHER }, NOT_ADMIN)).toBe(false)
    expect(mayPublishPlaybook({ ownerUserId: OTHER }, ADMIN)).toBe(true)
  })
})

describe('who may see a playbook', () => {
  it('the owner always, whatever its status', () => {
    for (const status of ['draft', 'live', 'archived'] as const) expect(canSee({ ownerUserId: ME, status }, viewer(ME))).toBe(true)
  })
  it("never someone else's draft or archive", () => {
    expect(canSee({ ownerUserId: OTHER, status: 'draft' }, viewer(ME))).toBe(false)
    expect(canSee({ ownerUserId: OTHER, status: 'archived', audience: 'workspace' }, viewer(ME))).toBe(false)
  })
  it('a published playbook: everyone at the workspace, the default for one published before', () => {
    expect(canSee({ ownerUserId: OTHER, status: 'live', audience: 'workspace' }, viewer(ME))).toBe(true)
    expect(canSee({ ownerUserId: OTHER, status: 'live' }, viewer(ME))).toBe(true)
    expect(audienceOf({ ownerUserId: OTHER, status: 'live' })).toBe('workspace')
    expect(audienceOf({ ownerUserId: OTHER, status: 'draft', audience: 'workspace' })).toBeUndefined()
  })
  it('restricted: only the people on its list', () => {
    const row = { ownerUserId: OTHER, status: 'live' as const, audience: 'restricted' as const, shared_with: ['116052'] }
    expect(canSee(row, viewer(ME))).toBe(false)
    expect(canSee({ ...row, shared_with: [ME] }, viewer(ME))).toBe(true)
  })
  it('nobody who is not signed in', () => {
    expect(canSee({ ownerUserId: OTHER, status: 'live' }, viewer(undefined))).toBe(false)
  })
})

// obj-lb-playbook.r.an-admin-reads-drafts-too (LB-766): a Legal Admin sees every playbook,
// draft and archived included, whoever it is shared with
describe('an Admin on the Legal team sees every playbook', () => {
  it("sees someone else's draft, live and archived playbook with the admin flag", () => {
    for (const status of ['draft', 'live', 'archived'] as const) {
      expect(canSee({ ownerUserId: OTHER, status }, viewer(ME, { admin: true }))).toBe(true)
    }
  })
  it('sees a restricted playbook even when not on its shared_with list, with the admin flag', () => {
    const row = { ownerUserId: OTHER, status: 'live' as const, audience: 'restricted' as const, shared_with: ['116052'] }
    expect(canSee(row, viewer(ME, { admin: true }))).toBe(true)
    expect(canSee(row, viewer(ME, { admin: false }))).toBe(false)
  })
  // the published, restricted playbook from the bug report: an Admin sees it on the list, its
  // page, its link page and any direct call, even though the audience's own list leaves them out
  it('sees a published, restricted playbook with the admin flag, whoever its audience names', () => {
    const row = { ownerUserId: OTHER, status: 'live' as const, audience: 'restricted' as const, shared_with: ['116052'] }
    expect(canSee(row, viewer(ME, { admin: true }))).toBe(true)
  })
  it('still needs someone signed in: the admin flag alone does not let an anonymous caller in', () => {
    expect(canSee({ ownerUserId: OTHER, status: 'draft' }, viewer(undefined, { admin: true }))).toBe(false)
  })
  it('a non-admin, non-owner, non-chat caller still sees nothing of a draft or archive', () => {
    expect(canSee({ ownerUserId: OTHER, status: 'draft' }, viewer(ME, { admin: false }))).toBe(false)
    expect(canSee({ ownerUserId: OTHER, status: 'archived' }, viewer(ME))).toBe(false)
  })
})

// obj-lb-playbook.c.may-see: anyone the playbook's chat is shared with, in any role including
// Commenter, sees a published playbook even when the audience's own list leaves them out
describe('a chat sharer sees a playbook the audience alone would hide', () => {
  it('sees a draft owned by someone else, as a Contributor or a Commenter', () => {
    const draft = { ownerUserId: OTHER, status: 'draft' as const }
    expect(canSee(draft, viewer(ME, { chat: { canSend: true, canComment: true } }))).toBe(true)
    expect(canSee(draft, viewer(ME, { chat: { canSend: false, canComment: true } }))).toBe(true)
  })
  it('sees a published, restricted playbook they are not named in', () => {
    const restricted = { ownerUserId: OTHER, status: 'live' as const, audience: 'restricted' as const, shared_with: ['116052'] }
    expect(canSee(restricted, viewer(ME, { chat: { canSend: false, canComment: true } }))).toBe(true)
    expect(canSee(restricted, viewer(ME))).toBe(false)
  })
  // LB-912, round 2: a removed chat share leaves the case record's own row in place with an
  // empty roleIds, rather than deleting it; that still resolves to a PlaybookChatRights object
  // (every field false), which must read as "not shared" — not as "a chat object was passed"
  it('does not see a draft from a chat object whose rights are all false (access removed)', () => {
    const draft = { ownerUserId: OTHER, status: 'draft' as const }
    expect(canSee(draft, viewer(ME, { chat: { canSend: false, canComment: false } }))).toBe(false)
  })
})

describe("the list's Shared / Private chip", () => {
  it('is Private while only the owner can see it', () => {
    expect(sharingOf({ ownerUserId: ME, status: 'draft', audience: 'workspace' })).toBe('Private')
    expect(sharingOf({ ownerUserId: ME, status: 'live', audience: 'restricted', shared_with: [] })).toBe('Private')
    expect(sharingOf({ ownerUserId: ME, status: 'live', audience: 'restricted', shared_with: [ME] })).toBe('Private')
  })
  it('is Shared once anyone else can see it', () => {
    expect(sharingOf({ ownerUserId: ME, status: 'live', audience: 'workspace' })).toBe('Shared')
    expect(sharingOf({ ownerUserId: ME, status: 'live' })).toBe('Shared')
    expect(sharingOf({ ownerUserId: ME, status: 'live', audience: 'restricted', shared_with: [OTHER] })).toBe('Shared')
  })
})

describe('the link name', () => {
  it('is the title cut so the end fits, a dash and the last 6 of the key, at most 40', () => {
    expect(defaultLinkName('Master Services Agreement', 'playbook-1z26lt')).toBe('master-services-agreement-1z26lt')
    const long = defaultLinkName('A very long playbook title that runs past the limit', 'playbook-abcdef123')
    expect(long.length).toBeLessThanOrEqual(40)
    expect(long.endsWith('-def123')).toBe(true)
    expect(long.split('-').slice(0, -1).join('-').length).toBeLessThanOrEqual(33)
  })
  // PB-14: a copy's key is made from its title, so the key's end was added a second time
  it('does not add the end of the key again when the title already ends with it', () => {
    expect(defaultLinkName('Parity Test NDA (Cloned)', 'parity-test-nda-cloned')).toBe('parity-test-nda-cloned')
    expect(defaultLinkName('Parity Test NDA copy', 'parity-test-nda-copy')).toBe('parity-test-nda-copy')
    expect(defaultLinkName('Parity Test NDA copy', 'playbook-1z26lt')).toBe('parity-test-nda-copy-1z26lt')
  })
  it('is just the end of the key when the title gives nothing', () => {
    expect(defaultLinkName('', 'pb-xy12zz')).toBe('xy12zz')
    expect(defaultLinkName('!!!', 'pb-xy12zz')).toBe('xy12zz')
  })
  it('is kept as typed: lower case, one dash for each run of other characters, no dash in front', () => {
    expect(normalizeLinkInput('  My NDA  Playbook! ')).toBe('my-nda-playbook-')
    expect(normalizeLinkInput('--a--b')).toBe('a-b')
    expect(normalizeLinkInput('x'.repeat(41))).toBe('x'.repeat(40))
  })
  it('keeps a dash at the end while typing and drops it when committed', () => {
    expect(normalizeLinkInput('my-')).toBe('my-')
    expect(linkCandidate('my-')).toBe('my')
    expect(linkCandidate('my---')).toBe('my')
  })
  // obj-lb-playbook.set-link-name.r.the-link-name-shape, decided 2026-11-30
  // (dec.2026-11-30.the-link-name-box-keeps-a-dash-while-typing): the box may show a dash at the
  // end while the name is being typed, and Publish's own moment of setting it drops that dash, so
  // the name that is written carries none.
  it('the box may show a dash at the end while typing, and the committed name carries none', () => {
    // while typing, the dash at the end stays in the box
    expect(normalizeLinkInput('vendor-')).toBe('vendor-')
    expect(normalizeLinkInput('vendor msa!')).toBe('vendor-msa-')
    // the moment the name is set — Publish's commit — takes it away
    expect(linkCandidate(normalizeLinkInput('vendor-'))).toBe('vendor')
    expect(linkCandidate(normalizeLinkInput('vendor msa!'))).toBe('vendor-msa')
  })
  // proof.playbook-link-name-keeps-the-dash-at-the-end-while-typing: the whole chain the row
  // states — while the name is being typed the box shows vendor-msa-, the name set at Publish is
  // vendor-msa, and the link the playbook carries is /playbooks/vendor-msa/details
  it("while typing, the box shows the dash at the end: 'Vendor MSA!' reads vendor-msa-", () => {
    expect(normalizeLinkInput('Vendor MSA!')).toBe('vendor-msa-')
  })
  it('when the name is set at Publish, the dash at the end is gone: vendor-msa', () => {
    expect(linkCandidate(normalizeLinkInput('Vendor MSA!'))).toBe('vendor-msa')
  })
  it('the link the playbook carries is /playbooks/vendor-msa/details, with no dash at the end', () => {
    expect(detailsPath(linkCandidate(normalizeLinkInput('Vendor MSA!')))).toBe('/playbooks/vendor-msa/details')
  })
  it('bad input: a run of other characters is one dash while typing, and the set name is clean', () => {
    expect(normalizeLinkInput('Vendor  MSA!')).toBe('vendor-msa-')
    expect(linkCandidate(normalizeLinkInput('Vendor  MSA!'))).toBe('vendor-msa')
    expect(normalizeLinkInput('--a--b')).toBe('a-b')
  })
  it('empty input: an emptied name goes back to the offered one, and a dash at the end is never an error', () => {
    expect(linkCandidate(normalizeLinkInput('   '))).toBe('')
    expect(defaultLinkName('Vendor MSA!', 'playbook-a1b2c3')).toBe('vendor-msa-a1b2c3')
    expect(linkStatusOf({ name: '-', settled: '-', checking: false, available: true })).toBe('empty')
    expect(linkStatusOf({ name: 'my-nda-', settled: 'my-nda', checking: false, available: true })).toBe('available')
  })
  it('opens /playbooks/<name>/details', () => {
    expect(detailsPath('my-nda-1z26lt')).toBe('/playbooks/my-nda-1z26lt/details')
  })
  // The Publish dialog shows [before][name][after]; it must read as the path the link opens,
  // not /playbooks/<name>, which the app reads as a playbook key and opens nothing.
  it('is shown in the Publish dialog whole, as the path Copy link opens', () => {
    const name = 'qa-wt-manual-nda-cqof3q'
    expect(`${LINK_PATH_BEFORE}${name}${LINK_PATH_AFTER}`).toBe(detailsPath(name))
  })
  it('is shown whole, host first: with the scheme it is the link Copy link copies', () => {
    vi.stubGlobal('location', { origin: 'https://clavia.example', host: 'clavia.example' })
    const name = 'qa-wt-manual-nda-cqof3q'
    expect(`https://${linkHost()}${LINK_PATH_BEFORE}${name}${LINK_PATH_AFTER}`).toBe(detailsUrl(name))
    vi.unstubAllGlobals()
  })
})

describe('the link status', () => {
  const at = (name: string, settled: string, checking: boolean, available?: boolean) => linkStatusOf({ name, settled, checking, available })
  it('is checking while typing has not stopped, or the lookup is out', () => {
    expect(at('my-nd', 'my-n', false, true)).toBe('checking')
    expect(at('my-nda', 'my-nda', true)).toBe('checking')
    expect(at('my-nda', 'my-nda', false)).toBe('checking')
  })
  it('is taken or available as the lookup answers', () => {
    expect(at('my-nda', 'my-nda', false, false)).toBe('taken')
    expect(at('my-nda', 'my-nda', false, true)).toBe('available')
  })
  it('is empty when nothing can be committed, and a dash at the end is never an error', () => {
    expect(at('', '', false, true)).toBe('empty')
    expect(at('-', '-', false, true)).toBe('empty')
    expect(at('my-nda-', 'my-nda', false, true)).toBe('available')
  })
  it('has no shortest length, as the enterprise chat has none', () => {
    expect(at('a', 'a', false, true)).toBe('available')
  })
})

describe('the audience', () => {
  it('changes with the scope, and with the people only when Restricted', () => {
    expect(audienceChanged({ audience: 'workspace', people: [] }, { audience: 'workspace', people: [] })).toBe(false)
    expect(audienceChanged({ audience: 'restricted', people: [] }, { audience: 'workspace', people: [] })).toBe(true)
    expect(audienceChanged({ audience: 'restricted', people: ['a', 'b'] }, { audience: 'restricted', people: ['b', 'a'] })).toBe(false)
    expect(audienceChanged({ audience: 'restricted', people: ['a'] }, { audience: 'restricted', people: ['b'] })).toBe(true)
    expect(audienceChanged({ audience: 'workspace', people: ['a'] }, { audience: 'workspace', people: [] })).toBe(false)
  })
  it('says who can view it once published', () => {
    expect(publishedWords('workspace', 3)).toMatch(/^Anyone signed in to your workspace/)
    expect(publishedWords('restricted', 2)).toMatch(/^Only you and the people you added/)
    expect(publishedWords('restricted', 0)).toBe('Only you can view this playbook. Everything else stays private.')
  })
})

describe('the Publish gate', () => {
  it('a first publish waits for a free name, and says why', () => {
    expect(publishGate({ linkSet: false, linkStatus: 'available', contentChanged: true, audienceChanged: true })).toEqual({ canPublish: true })
    expect(publishGate({ linkSet: false, linkStatus: 'taken', contentChanged: true, audienceChanged: true }).reason).toBe('This URL is already taken. Try another slug')
    expect(publishGate({ linkSet: false, linkStatus: 'checking', contentChanged: true, audienceChanged: true }).reason).toBe('Checking availability…')
    expect(publishGate({ linkSet: false, linkStatus: 'empty', contentChanged: true, audienceChanged: true }).canPublish).toBe(false)
  })
  it('once the link is set, the name no longer gates; something new to publish does', () => {
    expect(publishGate({ linkSet: true, linkStatus: 'taken', contentChanged: true, audienceChanged: false }).canPublish).toBe(true)
    expect(publishGate({ linkSet: true, linkStatus: 'taken', contentChanged: false, audienceChanged: true }).canPublish).toBe(true)
    expect(publishGate({ linkSet: true, linkStatus: 'available', contentChanged: false, audienceChanged: false })).toEqual({ canPublish: false, reason: NOTHING_TO_PUBLISH })
  })
})

describe('where Publish sends the link name (LB-1299, LB-1356)', () => {
  const name = 'vendor-msa'
  it("an owner's first publish sends it with the publish, never on its own", () => {
    expect(linkNameWrites({ viewerIsOwner: true, linkSet: false, contentChanged: true, name })).toEqual({ withPublish: name })
  })
  it('a viewer who is not the owner sends it nowhere, Legal Admin included', () => {
    expect(linkNameWrites({ viewerIsOwner: false, linkSet: false, contentChanged: true, name })).toEqual({})
    expect(linkNameWrites({ viewerIsOwner: false, linkSet: false, contentChanged: false, name })).toEqual({})
  })
  it('an owner whose press publishes nothing sends it on its own; a set link is never sent again', () => {
    expect(linkNameWrites({ viewerIsOwner: true, linkSet: false, contentChanged: false, name })).toEqual({ separately: name })
    expect(linkNameWrites({ viewerIsOwner: true, linkSet: true, contentChanged: true, name })).toEqual({})
  })
})

describe('the people search', () => {
  it('reads the lookup array, skipping the platform itself', () => {
    expect(
      usersOf({ response: { objects: [{ id: 116363, name: 'saumya', contactDetails: { email: 's@x.io' } }, { id: '-1', name: 'System' }, { id: '116052', username: 'ui' }] } }),
    ).toEqual([
      { id: '116363', name: 'saumya', email: 's@x.io' },
      { id: '116052', name: 'ui' },
    ])
    expect(usersOf(undefined)).toEqual([])
  })
})

describe('a clone', () => {
  // PB-19: Clone and the list's Duplicate name a copy one way
  it('is named "<name> copy", as Duplicate names it', () => {
    expect(clonedName('NDA')).toBe('NDA copy')
    expect(clonedName('  ')).toBe('Untitled playbook copy')
  })
})

describe('the link keeps the path the app is mounted under', () => {
  it('reads the mount path the build bakes in, as the router does', () => {
    expect(appBase('/c/6a1b2c/')).toBe('/c/6a1b2c')
    expect(appBase('/')).toBe('')
    expect(appBase('./')).toBe('')
  })
  it('puts it between the origin and /playbooks/<name>/details', () => {
    vi.stubGlobal('location', { origin: 'https://clavia.example' })
    expect(detailsUrl('nda-x1y2z3')).toBe(`https://clavia.example${appBase()}/playbooks/nda-x1y2z3/details`)
    vi.unstubAllGlobals()
  })
})

describe("a playbook's link page", () => {
  const live = { ownerUserId: 'o', status: 'live' as const, audience: 'restricted' as const, shared_with: ['v'] }
  it('waits while the playbook or the person is still being read', () => {
    expect(linkPageState({ ready: false, row: live, viewer: viewer('v') })).toBe('loading')
  })
  it('is broken when no playbook holds the name, or the one that does is not published (the owner included)', () => {
    expect(linkPageState({ ready: true, row: undefined, viewer: viewer('v') })).toBe('broken')
    expect(linkPageState({ ready: true, row: { ...live, status: 'draft' }, viewer: viewer('o') })).toBe('broken')
  })
  it('says so to someone it is not shared with', () => {
    expect(linkPageState({ ready: true, row: live, viewer: viewer('x') })).toBe('access')
  })
  it('shows the playbook to its owner and to the people it is shared with', () => {
    expect(linkPageState({ ready: true, row: live, viewer: viewer('o') })).toBe('shown')
    expect(linkPageState({ ready: true, row: live, viewer: viewer('v') })).toBe('shown')
  })
  // the bug: a Legal Admin opening another's published, restricted playbook by its link used
  // to read "you need access" because the link page checked neither the admin flag nor the
  // chat — the two rights the list and the page itself already checked
  it('shows a restricted playbook to an Admin not on its shared_with list', () => {
    expect(linkPageState({ ready: true, row: live, viewer: viewer('x', { admin: true }) })).toBe('shown')
  })
  it('shows a restricted playbook to anyone its chat is shared with, Commenter included', () => {
    expect(linkPageState({ ready: true, row: live, viewer: viewer('x', { chat: { canSend: false, canComment: true } }) })).toBe('shown')
  })
  it('an outsider with neither right still sees "you need access"', () => {
    expect(linkPageState({ ready: true, row: live, viewer: viewer('x') })).toBe('access')
  })
})

describe('where a Playbooks row opens', () => {
  const row = { playbook_key: 'pb-1', ownerUserId: 'o', status: 'live' as const, audience: 'workspace' as const, unique_name: 'nda-abc123' }
  it("opens the owner's own in its chat", () => {
    expect(rowOpensAt(row, viewer('o'))).toEqual({ path: '/playbooks/pb-1', edit: true })
  })
  it("opens anyone else's published one on its link page", () => {
    expect(rowOpensAt(row, viewer('v'))).toEqual({ path: '/playbooks/nda-abc123/details', edit: false })
  })
  it('opens one with no link yet on its own page', () => {
    expect(rowOpensAt({ ...row, unique_name: undefined }, viewer('v'))).toEqual({ path: '/playbooks/pb-1', edit: false })
    // the same encoded path the copied page link carries
    expect(rowOpensAt({ ...row, playbook_key: 'a/b?c' }, viewer('o')).path).toBe('/playbooks/a%2Fb%3Fc')
  })
  // a Legal Admin edits every playbook in place too (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook),
  // so a row they do not own opens on its own editable page, not the read-only link page
  it('opens anyone else\'s published one on its own editable page for a Legal Admin', () => {
    expect(rowOpensAt(row, viewer('v', { admin: true }))).toEqual({ path: '/playbooks/pb-1', edit: true })
  })
})

describe('an owner stamp the platform returns as a number', () => {
  // the platform stamps ownerUserId as a number (109625) while the signed-in id is a string;
  // the comparison used to call .trim() on the number and throw, emptying every list
  const numeric = { ownerUserId: 109625 as unknown as string, status: 'live' as const }

  it('is still its owner, compared as text', () => {
    expect(isOwner(numeric, '109625')).toBe(true)
    expect(isOwner(numeric, '1')).toBe(false)
  })

  it('does not throw, and a workspace playbook stays visible to everyone signed in', () => {
    expect(() => canSee(numeric, viewer('42'))).not.toThrow()
    expect(canSee(numeric, viewer('42'))).toBe(true)
  })
})
