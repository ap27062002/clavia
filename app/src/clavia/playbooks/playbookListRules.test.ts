import { describe, expect, it, vi } from 'vitest'

import {
  clauseCell,
  clauseCountFor,
  copyRowLink,
  downloadsCurrent,
  inStatusView,
  listErrorLine,
  listNotes,
  playbookRowMenu,
  refusalReason,
  DUPLICATING,
  rowFailureWords,
  rowMenuItems,
  runOnce,
  shownName,
  type RowMenuState,
} from './playbookListRules'
import type { PlaybookChatRights, Viewer } from '@/data/playbookAccess'
import type { LegalAccess } from '@/data/access'
import { appBase } from '@/lib/appBase'

describe('the status views of the Playbooks list', () => {
  // PB-20: an archived playbook showed under the default "Any status"
  it('leaves archived playbooks out of Any status', () => {
    expect(inStatusView('any', 'live')).toBe(true)
    expect(inStatusView('any', 'draft')).toBe(true)
    expect(inStatusView('any', undefined)).toBe(true)
    expect(inStatusView('any', 'archived')).toBe(false)
  })
  it('shows each status under its own view', () => {
    expect(inStatusView('archived', 'archived')).toBe(true)
    expect(inStatusView('archived', 'live')).toBe(false)
    expect(inStatusView('draft', undefined)).toBe(true)
    expect(inStatusView('live', 'draft')).toBe(false)
  })
})

// decided 2026-11-17 (pm:request-2026-11-17-playbook-roles-and-teams.md): a Legal Admin does
// everything on every playbook. Archive and Delete became the Admin's ALONE, the owner included
// among those refused — reversing PR #773's owner-archive. Rename joined Restore as owner-or-admin.
// Share stays owner-only: who sets the audience is still open (q.obj-lb-playbook-who-sets-the-audience).
describe("a row's menu (obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download)", () => {
  const ME = '116306'
  const OTHER = '116363'
  // side and level are two roles read from the settings' `legalAccess`
  // (dec.2026-11-19.side-and-level-roles-given-by-six-teams); made-up ids
  const access: LegalAccess = {
    legalSideRoleIds: ['role-legal'],
    nonLegalSideRoleIds: ['role-non-legal'],
    adminRoleIds: ['role-admin'],
    seniorRoleIds: ['role-senior'],
    juniorRoleIds: [],
  }
  // "Legal" is the create and copy test: the Legal access side role, any level
  const LEGAL: Viewer = { userId: ME, roleIds: ['role-legal', 'role-senior'], access }
  const NON_LEGAL: Viewer = { userId: ME, roleIds: ['role-non-legal', 'role-senior'], access }
  const ADMIN: Viewer = { userId: ME, roleIds: ['role-legal', 'role-admin'], access }
  // an owner who also holds the Legal Admin flag: archive/delete come from being an Admin, not
  // from owning the row
  const OWNER_ADMIN = ADMIN
  const OWNERS_MENU = ['View', 'Edit with Chat', 'Rename', 'Share', 'Duplicate', 'Copy Link', 'Download']
  type Row = RowMenuState['row']
  const row = (r: Partial<Row>): Row => ({ ownerUserId: ME, status: 'draft', published_version: undefined, ...r })
  const noop = () => {}
  const actions = {
    view: noop,
    'edit-with-chat': noop,
    rename: noop,
    share: noop,
    duplicate: noop,
    archive: noop,
    restore: noop,
    'copy-link': noop,
    download: noop,
    delete: noop,
  }
  const labels = (s: Partial<RowMenuState> & { row: Row }) =>
    playbookRowMenu(rowMenuItems({ me: LEGAL, sharing: true, ...s }), actions).map((m) => m.label)

  it("gives the owner of a draft the prototype's six items, with Copy Link and Download, no Archive or Delete", () => {
    expect(labels({ row: row({}) })).toEqual(OWNERS_MENU)
  })
  it('gives the owner of a published playbook the same items, still no Archive or Delete', () => {
    expect(labels({ row: row({ status: 'live', published_version: 2 }) })).toEqual(OWNERS_MENU)
  })
  it("gives someone else's published playbook View, Duplicate, Copy Link and Download only", () => {
    expect(labels({ row: row({ ownerUserId: OTHER, status: 'live', published_version: 3 }) })).toEqual(['View', 'Duplicate', 'Copy Link', 'Download'])
  })
  it("offers no Duplicate on someone else's never-published playbook, where the copy cannot run", () => {
    expect(labels({ row: row({ ownerUserId: OTHER, status: 'draft' }) })).toEqual(['View', 'Copy Link', 'Download'])
  })
  it('offers no Duplicate to someone with no Legal role, on their own playbook or another', () => {
    expect(labels({ row: row({}), me: NON_LEGAL })).toEqual(['View', 'Edit with Chat', 'Rename', 'Share', 'Copy Link', 'Download'])
    expect(labels({ row: row({ ownerUserId: OTHER, status: 'live', published_version: 1 }), me: NON_LEGAL })).toEqual(['View', 'Copy Link', 'Download'])
  })
  it("leaves Edit with Chat, Rename and Share off an archived playbook, which reads only, and gives its owner Restore but not Delete", () => {
    expect(labels({ row: row({ status: 'archived', published_version: 2 }) })).toEqual(['View', 'Duplicate', 'Restore', 'Copy Link', 'Download'])
    expect(labels({ row: row({ ownerUserId: OTHER, status: 'archived', published_version: 2 }) })).toEqual(['View', 'Duplicate', 'Copy Link', 'Download'])
  })

  // obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives,
  // obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes
  it('gives Archive and Delete to a Legal Admin alone, on someone else\'s draft, published or archived playbook', () => {
    expect(labels({ row: row({ ownerUserId: OTHER, status: 'draft' }), me: ADMIN })).toEqual(['View', 'Edit with Chat', 'Rename', 'Archive', 'Copy Link', 'Download', 'Delete'])
    expect(labels({ row: row({ ownerUserId: OTHER, status: 'live', published_version: 1 }), me: ADMIN })).toEqual(['View', 'Edit with Chat', 'Rename', 'Duplicate', 'Archive', 'Copy Link', 'Download', 'Delete'])
    expect(labels({ row: row({ ownerUserId: OTHER, status: 'archived', published_version: 1 }), me: ADMIN })).toEqual(['View', 'Duplicate', 'Restore', 'Copy Link', 'Download', 'Delete'])
  })
  it('gives no Archive or Delete on another\'s playbook to a Non-Legal Admin, a share Admin, or a Legal Senior', () => {
    const live = row({ ownerUserId: OTHER, status: 'live', published_version: 3 })
    // not on the Legal side, so no Duplicate either (obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy)
    expect(labels({ row: live, me: { userId: ME, roleIds: ['role-non-legal', 'role-admin'], access } })).toEqual(['View', 'Copy Link', 'Download'])
    expect(labels({ row: live, me: { userId: ME, roleIds: ['role-share-admin'], access } })).toEqual(['View', 'Copy Link', 'Download'])
    expect(labels({ row: live, me: LEGAL })).toEqual(['View', 'Duplicate', 'Copy Link', 'Download'])
  })
  // reversing PR #773: the owner archiving or deleting their OWN row is refused now — only an
  // Admin may, and an owner who also holds the Admin flag gets it as the Admin, not as the owner
  it("refuses Archive and Delete to the owner of their own row, unless they are also a Legal Admin", () => {
    expect(labels({ row: row({}), me: LEGAL })).not.toContain('Archive')
    expect(labels({ row: row({}), me: LEGAL })).not.toContain('Delete')
    expect(labels({ row: row({ status: 'archived' }), me: LEGAL })).not.toContain('Delete')
    expect(labels({ row: row({}), me: OWNER_ADMIN })).toContain('Archive')
    expect(labels({ row: row({}), me: OWNER_ADMIN })).toContain('Delete')
    expect(labels({ row: row({ status: 'archived' }), me: OWNER_ADMIN })).toContain('Restore')
  })
  it('gives Rename to a Legal Admin on someone else\'s row too, not only the owner', () => {
    expect(labels({ row: row({ ownerUserId: OTHER, status: 'draft' }), me: ADMIN })).toContain('Rename')
    // never on an archived row, like the owner's own
    expect(labels({ row: row({ ownerUserId: OTHER, status: 'archived' }), me: ADMIN })).not.toContain('Rename')
  })
  // Rename is every editor's (screen.playbooks-list-screen.rename); a chat Commenter is no editor
  it('gives a chat Contributor who does not own the row, and is not an Admin, Rename but none of Archive, Restore or Delete', () => {
    const CONTRIBUTOR: PlaybookChatRights = { canSend: true, canComment: true }
    const COMMENTER: PlaybookChatRights = { canSend: false, canComment: true }
    expect(labels({ row: row({ ownerUserId: OTHER, status: 'draft' }), chat: CONTRIBUTOR })).not.toContain('Archive')
    expect(labels({ row: row({ ownerUserId: OTHER, status: 'draft' }), chat: CONTRIBUTOR })).toContain('Rename')
    expect(labels({ row: row({ ownerUserId: OTHER, status: 'draft' }), chat: COMMENTER })).not.toContain('Rename')
    expect(labels({ row: row({ ownerUserId: OTHER, status: 'archived', published_version: 1 }), chat: CONTRIBUTOR })).not.toContain('Restore')
    expect(labels({ row: row({ ownerUserId: OTHER, status: 'archived', published_version: 1 }), chat: CONTRIBUTOR })).not.toContain('Delete')
  })
  // obj-lb-playbook.c.may-edit: Edit with Chat on a row the person does not own, when their own
  // grant on its chat is Admin or Contributor — never a Commenter, and never merely a Legal
  // Admin who is not also a chat editor (obj-lb-playbook.r.editors-are-the-owner-and-chat-openers)
  describe('Edit with Chat on a row this person does not own', () => {
    const CONTRIBUTOR: PlaybookChatRights = { canSend: true, canComment: true }
    const COMMENTER: PlaybookChatRights = { canSend: false, canComment: true }
    it('shows for a Contributor (or an Admin) on the row\'s chat', () => {
      expect(labels({ row: row({ ownerUserId: OTHER, status: 'draft' }), chat: CONTRIBUTOR })).toContain('Edit with Chat')
    })
    it('does not show for a Commenter on the row\'s chat', () => {
      expect(labels({ row: row({ ownerUserId: OTHER, status: 'draft' }), chat: COMMENTER })).not.toContain('Edit with Chat')
    })
    // obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, decided 2026-11-23 (LB-997)
    it('shows for a Legal Admin on every playbook, without a share on its chat', () => {
      expect(labels({ row: row({ ownerUserId: OTHER, status: 'draft' }), me: ADMIN })).toContain('Edit with Chat')
      expect(labels({ row: row({ ownerUserId: OTHER, status: 'archived', published_version: 1 }), me: ADMIN })).not.toContain('Edit with Chat')
    })
    it('shows for a Legal Admin who is ALSO a Contributor on the row\'s chat', () => {
      expect(labels({ row: row({ ownerUserId: OTHER, status: 'draft' }), me: ADMIN, chat: CONTRIBUTOR })).toContain('Edit with Chat')
    })
    it('does not show for an outsider who only sees the row because it is published', () => {
      expect(labels({ row: row({ ownerUserId: OTHER, status: 'live', published_version: 1 }) })).not.toContain('Edit with Chat')
    })
  })
  it('leaves Share off while the app turns sharing off', () => {
    expect(labels({ row: row({}), sharing: false })).not.toContain('Share')
  })
  it('never gives Share to a Legal Admin on someone else\'s row: who sets the audience is still open', () => {
    expect(labels({ row: row({ ownerUserId: OTHER }), me: ADMIN })).not.toContain('Share')
  })
  it('gives a signed-out or unknown viewer no owner item', () => {
    expect(labels({ row: row({}), me: { roleIds: [] } })).toEqual(['View', 'Copy Link', 'Download'])
  })
  it('runs the action of the item picked, with its row', () => {
    const picked = Object.fromEntries(Object.keys(actions).map((k) => [k, vi.fn()])) as unknown as Record<keyof typeof actions, ReturnType<typeof vi.fn>>
    const items = rowMenuItems({ row: row({}), me: LEGAL, sharing: true })
    const menu = playbookRowMenu<{ id: string }>(items, picked)
    menu.forEach((m, i) => void m.onSelect({ id: String(i) }))
    expect(picked.view).toHaveBeenCalledWith({ id: '0' })
    expect(picked.rename).toHaveBeenCalledWith({ id: '2' })
    expect(picked['copy-link']).toHaveBeenCalledWith({ id: '5' })
    // every item the row offers runs exactly once; the owner alone gets no Archive/Delete now
    for (const k of items) expect(picked[k]).toHaveBeenCalledTimes(1)
    expect(picked.archive).not.toHaveBeenCalled()
    expect(picked.restore).not.toHaveBeenCalled()
    expect(picked.delete).not.toHaveBeenCalled()
  })
})

describe("a row's Copy Link (obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published)", () => {
  const copied = async (row: Parameters<typeof copyRowLink>[0]) => {
    const writeText = vi.fn(async (_: string) => {})
    vi.stubGlobal('location', { origin: 'https://clavia.example' })
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    const said: string[] = []
    const ok = await copyRowLink(row, (w) => said.push(w))
    vi.unstubAllGlobals()
    return { url: writeText.mock.calls[0]?.[0], said, ok }
  }
  it("copies a published playbook's link page", async () => {
    const r = await copied({ playbook_key: 'nda', status: 'live', unique_name: 'nda-x1y2z3' })
    expect(r.url).toBe(`https://clavia.example${appBase()}/playbooks/nda-x1y2z3/details`)
    expect(r.ok).toBe(true)
    expect(r.said).toEqual(['Link copied.'])
  })
  it("copies a draft's or an archived playbook's own page", async () => {
    expect((await copied({ playbook_key: 'nda', status: 'draft', unique_name: undefined })).url).toBe(`https://clavia.example${appBase()}/playbooks/nda`)
    expect((await copied({ playbook_key: 'nda', status: 'archived', unique_name: 'nda-x1y2z3' })).url).toBe(`https://clavia.example${appBase()}/playbooks/nda`)
  })
  it('copies its own page for a published playbook with no link name', async () => {
    expect((await copied({ playbook_key: 'nda', status: 'live', unique_name: undefined })).url).toBe(`https://clavia.example${appBase()}/playbooks/nda`)
  })
})

describe("a row's Download (obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version)", () => {
  it('gives the owner the playbook as it reads now', () => {
    expect(downloadsCurrent({ ownerUserId: '1' }, '1')).toBe(true)
  })
  it('gives anyone else the version published', () => {
    expect(downloadsCurrent({ ownerUserId: '1' }, '2')).toBe(false)
    expect(downloadsCurrent({ ownerUserId: '1' }, undefined)).toBe(false)
  })
})

describe('the error line (obj-lb-playbook.r.the-list-says-what-went-wrong)', () => {
  const refused = (message: string) => Object.assign(new Error('[UAFetchError] POST https://x/internal : [req-1]'), { payload: { message } })
  it("shows a refused read's own reason", () => {
    expect(listErrorLine(refused('You do not have access to OBJ_lb_playbook'))).toBe(
      'These playbooks could not be loaded. You do not have access to OBJ_lb_playbook',
    )
  })
  it('keeps the fixed sentence when the failure carries no reason', () => {
    expect(listErrorLine(new Error('unexpected fetch response: no response.objects'))).toBe(
      'These playbooks could not be loaded. Check your connection and try again.',
    )
    expect(listErrorLine(refused(''))).toBe('These playbooks could not be loaded. Check your connection and try again.')
  })
  it('never shows the internal log line', () => {
    expect(listErrorLine(refused('Refused'))).not.toContain('UAFetchError')
    expect(refusalReason(new Error('[UAFetchError] x'))).toBeUndefined()
  })
})

describe('a Clauses cell', () => {
  const ok = { loading: false, error: undefined, complete: true }
  it('shows the count once the read answered whole, and 0 for a playbook it found no clause for', () => {
    expect(clauseCell(12, ok)).toBe(12)
    expect(clauseCell(undefined, ok)).toBe(0)
  })
  it('shows a dash, never 0, while out, when it failed and when it was cut', () => {
    expect(clauseCell(12, { ...ok, loading: true })).toBe('—')
    expect(clauseCell(undefined, { ...ok, error: new Error('x') })).toBe('—')
    expect(clauseCell(300, { ...ok, complete: false })).toBe('—')
  })
})

describe("a Clauses figure for a row that is not the reader's own (LB-1277)", () => {
  const ok = { loading: false, error: undefined, complete: true }
  // the published version holds two clauses; the playbook's own clause rows hold three, because a
  // clause was added after publishing. A non-owner is shown the published version.
  const published = {
    id: 'v1',
    version_key: 'pb-3-v1',
    playbook: 'pb-3',
    number: 1,
    snapshot: JSON.stringify({ name: 'Theirs', clauses: [{ id: 'a' }, { id: 'b' }] }),
  }
  const counts = new Map([['pb-3', 3]])
  const versions = new Map([['pb-3', [published]]])
  const row = { playbook_key: 'pb-3', status: 'live' as const, published_version: 1 }

  it("counts the published version's clauses, not every clause row the playbook has", () => {
    expect(clauseCountFor({ row, owner: false, counts, versions })).toBe(2)
  })
  it("counts every clause row for the owner, who is shown the draft", () => {
    expect(clauseCountFor({ row, owner: true, counts, versions })).toBe(3)
  })
  it('counts the draft\'s own clauses for a never-published playbook, which is what anyone let in is shown', () => {
    expect(clauseCountFor({ row: { ...row, published_version: undefined }, owner: false, counts, versions })).toBe(3)
  })
  it('says nothing when the published version row is not in the read, so the cell shows a dash', () => {
    expect(clauseCountFor({ row, owner: false, counts, versions: new Map() })).toBe('unknown')
    expect(clauseCell(clauseCountFor({ row, owner: false, counts, versions: new Map() }), ok)).toBe('—')
  })
  it('says nothing when the published version carries no readable saved text', () => {
    const unreadable = new Map([['pb-3', [{ ...published, snapshot: '{not json' }]]])
    expect(clauseCountFor({ row, owner: false, counts, versions: unreadable })).toBe('unknown')
    expect(clauseCell('unknown', ok)).toBe('—')
  })
  it('counts 0 for a playbook the clause read found no clause for', () => {
    expect(clauseCountFor({ row: { ...row, published_version: undefined }, owner: false, counts: new Map(), versions })).toBe(0)
  })
})

describe('the lines under the table', () => {
  const ok = { loading: false, error: undefined, complete: true }
  const notes = (over: Partial<Parameters<typeof listNotes>[0]>) =>
    listNotes({ playbooksCut: false, playbooksLimit: 200, counts: ok, clausesLimit: 300, ...over })
  it('says nothing when every read answered whole', () => {
    expect(notes({})).toEqual([])
  })
  it('says the playbook read was cut', () => {
    expect(notes({ playbooksCut: true })).toEqual(['Only the first 200 playbooks could be read.'])
  })
  it('says the clause count was cut', () => {
    expect(notes({ counts: { ...ok, complete: false } })).toEqual(['Clause counts are not shown: there are more than 300 clauses to count.'])
  })
  it('says the clause count failed, with a refusal reason when there is one', () => {
    expect(notes({ counts: { ...ok, error: new Error('internal') } })).toEqual(['Clause counts could not be loaded.'])
    expect(notes({ counts: { ...ok, error: Object.assign(new Error('x'), { payload: { message: 'Not allowed' } }) } })).toEqual([
      'Clause counts could not be loaded. Not allowed',
    ])
  })
  it('says both when both reads were cut, and nothing about counts while they load', () => {
    expect(notes({ playbooksCut: true, counts: { ...ok, complete: false } })).toHaveLength(2)
    expect(notes({ playbooksCut: true, counts: { ...ok, loading: true } })).toEqual(['Only the first 200 playbooks could be read.'])
  })
})

describe("a row action that fails (obj-lb-playbook.lb-playbook-duplicate.r.a-copy-that-fails-says-so)", () => {
  const DUP = "Couldn't duplicate this playbook. Try again."
  it("shows the list's sentence when the call never landed, never the browser's words", () => {
    expect(rowFailureWords(new TypeError('Failed to fetch'), DUP)).toBe(DUP)
    expect(rowFailureWords(new Error('[UAFetchError] POST https://x/y : [req-1]'), DUP)).toBe(DUP)
    expect(rowFailureWords(undefined, DUP)).toBe(DUP)
  })
  it("keeps a refusal's own words, from the automation or the network layer", () => {
    const refused = Object.assign(new Error('Only Legal may copy a playbook.'), { result: { success: false, message: 'Only Legal may copy a playbook.' } })
    expect(rowFailureWords(refused, DUP)).toBe('Only Legal may copy a playbook.')
    expect(rowFailureWords(Object.assign(new Error('x'), { payload: { message: 'Not allowed.' } }), DUP)).toBe('Not allowed.')
  })
  it("uses the control's sentence when a refusal carries no words", () => {
    expect(rowFailureWords(Object.assign(new Error(''), { payload: {} }), DUP)).toBe(DUP)
  })
})

describe("a row's Duplicate while its copy is being made", () => {
  it('runs once for two clicks while the first call is out', async () => {
    const flag = { current: false }
    let finish!: () => void
    const run = vi.fn(() => new Promise<void>((r) => (finish = r)))
    const busy: boolean[] = []
    const first = runOnce(flag, run, (b) => busy.push(b))
    expect(await runOnce(flag, run)).toBe(false)
    finish()
    expect(await first).toBe(true)
    expect(run).toHaveBeenCalledTimes(1)
    expect(busy).toEqual([true, false])
    // free again once the call came back, even after a failure
    await expect(runOnce(flag, () => Promise.reject(new Error('no')))).rejects.toThrow('no')
    expect(flag.current).toBe(false)
  })
  it('reads "Duplicating…" and cannot be picked while out', () => {
    const noop = () => undefined
    const actions = { view: noop, 'edit-with-chat': noop, rename: noop, share: noop, duplicate: noop, 'copy-link': noop, download: noop, delete: noop }
    const [view, dup] = playbookRowMenu(['view', 'duplicate'], actions, { duplicate: DUPLICATING })
    expect(dup).toMatchObject({ label: 'Duplicating…', disabled: true })
    expect(view.disabled).toBeUndefined()
    expect(playbookRowMenu(['duplicate'], actions)[0]).toMatchObject({ label: 'Duplicate' })
    expect(playbookRowMenu(['duplicate'], actions)[0].disabled).toBeUndefined()
  })
})

describe('shownName', () => {
  it('shows and sorts a playbook with no name as Untitled playbook', () => {
    expect(shownName('')).toBe('Untitled playbook')
    expect(shownName('   ')).toBe('Untitled playbook')
    expect(shownName(undefined)).toBe('Untitled playbook')
    expect(shownName('NDA')).toBe('NDA')
    const sorted = ['', 'admin testing', 'Zeta', 'untouched'].map((n) => shownName(n).toLowerCase()).sort()
    expect(sorted).toEqual(['admin testing', 'untitled playbook', 'untouched', 'zeta'])
  })
})
