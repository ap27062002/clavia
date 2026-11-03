import { describe, expect, it, vi } from 'vitest'
import {
  archiveWords,
  NOT_CHANGED,
  oneAtATime,
  RESTORED_TO_DRAFTS,
  restoredVersionWords,
  titleMenuItems,
  unarchiveWords,
  type TitleMenuState,
} from './playbookTitleMenu'
import { LEGAL_TEAM_ID, TEAM_ADMIN_ROLE_ID } from '@/data/members'
import type { Viewer } from '@/data/playbookAccess'

const ME = '116306'
const OTHER = '116363'
// the Viewer shape `useSignedInUser` gives and the role tests read (@/data/playbookAccess).
// "Legal" is the server create gate's test: the Legal app role, or a workspace Admin role.
const LEGAL_ROLE = '6ae6e7c2bb03e47586493e1f'
const WORKSPACE_ADMIN = '66f6619ee1b7374cd11869e1'
const LEGAL: Viewer = { userId: ME, teamIds: [], roleIds: [LEGAL_ROLE] }
const ADMIN: Viewer = { userId: ME, teamIds: [], roleIds: [WORKSPACE_ADMIN] }
// on the Legal team, even its Teams-by-Roles Admin, but holding no Legal role: the server refuses
const TEAM_ONLY: Viewer = { userId: ME, teamIds: [LEGAL_TEAM_ID], roleIds: [TEAM_ADMIN_ROLE_ID] }
const NON_LEGAL: Viewer = { userId: ME, teamIds: ['some-other-team'], roleIds: [] }
const theirPublished = { ownerUserId: OTHER, published_version: 1 }
const theirDraft = { ownerUserId: OTHER }

const owner: TitleMenuState = { mine: true, editor: true, editable: true, hasVersions: true, viewingOld: false, archived: false, row: { ownerUserId: ME, published_version: 2 }, me: LEGAL }

describe('titleMenuItems', () => {
  // obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu
  it('the owner of a playbook not archived gets Archive, above Delete', () => {
    expect(titleMenuItems(owner)).toEqual(['rename', 'versions', 'clone', 'archive', 'delete'])
  })

  it('an archived playbook offers Restore in place of Archive, and no Rename', () => {
    expect(titleMenuItems({ ...owner, archived: true, editable: false })).toEqual(['versions', 'clone', 'restore', 'delete'])
  })

  // obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu, .r.which-version-is-restored
  it('Restore version sits beside Versions only while an older version is on screen', () => {
    expect(titleMenuItems({ ...owner, viewingOld: true, editable: false })).toEqual(['versions', 'restore-version', 'clone', 'archive', 'delete'])
    expect(titleMenuItems(owner)).not.toContain('restore-version')
  })

  // obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored
  it('Restore version is not offered on an archived playbook', () => {
    expect(titleMenuItems({ ...owner, archived: true, viewingOld: true, editable: false })).not.toContain('restore-version')
  })

  // obj-lb-playbook.lb-playbook-archive-archive.r.only-the-owner-archives
  it('anyone but the owner gets Clone alone: no Archive, Restore, Restore version or Delete', () => {
    const reader: TitleMenuState = { mine: false, editor: false, editable: false, hasVersions: true, viewingOld: false, archived: false, row: theirPublished, me: LEGAL }
    expect(titleMenuItems(reader)).toEqual(['clone'])
    expect(titleMenuItems({ ...reader, viewingOld: true })).toEqual(['clone'])
    expect(titleMenuItems({ ...reader, archived: true })).toEqual(['clone'])
  })

  it('no Versions item before there is a version', () => {
    expect(titleMenuItems({ ...owner, hasVersions: false })).toEqual(['rename', 'clone', 'archive', 'delete'])
  })
})

describe("Clone in the playbook's title menu (obj-lb-playbook.lb-playbook-duplicate)", () => {
  const legalViewer: TitleMenuState = { ...owner, mine: false, editor: false, editable: false, row: theirPublished }
  it('is never offered to a Non-Legal person (r.only-legal-may-copy)', () => {
    expect(titleMenuItems({ ...legalViewer, me: NON_LEGAL })).toEqual([])
    expect(titleMenuItems({ ...owner, me: NON_LEGAL })).not.toContain('clone')
  })
  it('is not offered for Legal team membership alone, with no Legal role (the server refuses it)', () => {
    expect(titleMenuItems({ ...legalViewer, me: TEAM_ONLY })).toEqual([])
    expect(titleMenuItems({ ...owner, me: TEAM_ONLY })).not.toContain('clone')
  })
  it('is offered to someone holding the Legal role reading a published playbook', () => {
    expect(titleMenuItems(legalViewer)).toEqual(['clone'])
  })
  it('is not offered to someone else on a playbook never published (r.clone-is-offered-only-where-it-can-run)', () => {
    expect(titleMenuItems({ ...legalViewer, row: theirDraft })).toEqual([])
    expect(titleMenuItems({ ...owner, row: { ownerUserId: ME } })).toContain('clone')
  })
  it('gives a workspace Admin no more: Clone on a published playbook, none on another\'s never-published draft', () => {
    expect(titleMenuItems({ ...legalViewer, me: ADMIN, row: theirDraft })).toEqual([])
    expect(titleMenuItems({ ...legalViewer, me: ADMIN })).toEqual(['clone'])
  })
  it('is not offered while the row is still loading', () => {
    expect(titleMenuItems({ ...legalViewer, row: {} })).toEqual([])
  })
  it('keeps Restore version for an editor who may not clone', () => {
    expect(titleMenuItems({ ...legalViewer, editor: true, viewingOld: true, me: NON_LEGAL })).toEqual(['restore-version'])
  })
})

describe('oneAtATime', () => {
  it('a second press while the first call is out makes no call, and the mark clears after', async () => {
    const busy = { current: false }
    const marks: (string | null)[] = []
    let finish: () => void = () => {}
    const task = vi.fn(() => new Promise<void>((r) => (finish = r)))
    const first = oneAtATime(busy, (m) => marks.push(m), 'archive', task)
    expect(await oneAtATime(busy, (m) => marks.push(m), 'archive', task)).toBe(false)
    finish()
    expect(await first).toBe(true)
    expect(task).toHaveBeenCalledTimes(1)
    expect(marks).toEqual(['archive', null])
    expect(busy.current).toBe(false)
  })

  it('a task that throws still clears the guard', async () => {
    const busy = { current: false }
    await expect(oneAtATime(busy, () => {}, 'x', () => Promise.reject(new Error('no')))).rejects.toThrow('no')
    expect(busy.current).toBe(false)
  })
})

// obj-lb-playbook.lb-playbook-archive-unarchive.r.the-screen-reads-it-again-and-says-so, .t.toast
describe('unarchiveWords', () => {
  it('says Restored to drafts. when the answer says it unarchived, published before or not', () => {
    expect(unarchiveWords({ success: true, action_taken: 'unarchive', message: 'Playbook p was unarchived and restored to drafts.' })).toEqual({ ok: true, words: RESTORED_TO_DRAFTS })
  })

  it('never says it is published again', () => {
    expect(unarchiveWords({ success: true, action_taken: 'unarchive' }).words).not.toMatch(/published/i)
  })

  it('an answer with no success, or one that did something else, is not a restore', () => {
    expect(unarchiveWords({ action_taken: 'unarchive' })).toEqual({ ok: false, words: NOT_CHANGED })
    expect(unarchiveWords({ success: true, action_taken: 'none', message: 'Nothing to do.' })).toEqual({ ok: false, words: 'Nothing to do.' })
    expect(unarchiveWords(undefined)).toEqual({ ok: false, words: NOT_CHANGED })
  })
})

// obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu
describe('archiveWords', () => {
  it('names the playbook when the answer says it archived', () => {
    expect(archiveWords({ success: true, action_taken: 'archive' }, 'Vendor MSA')).toEqual({ ok: true, words: '“Vendor MSA” was archived.' })
    expect(archiveWords({ success: true, action_taken: 'archive' }, '')).toEqual({ ok: true, words: '“Untitled playbook” was archived.' })
  })

  it('anything else shows the automation’s words, or that nothing changed', () => {
    expect(archiveWords({ success: true, action_taken: 'none', message: 'Playbook p is already archived. Nothing was written.' }, 'X')).toEqual({ ok: false, words: 'Playbook p is already archived. Nothing was written.' })
    expect(archiveWords({}, 'X')).toEqual({ ok: false, words: NOT_CHANGED })
  })
})

// obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft
describe('restoredVersionWords', () => {
  it('says which version the draft holds, and that nothing is published', () => {
    expect(restoredVersionWords(2, { kept_cited: [] })).toBe('Restored v2 into the draft. Publish to make it live.')
    expect(restoredVersionWords(2)).toBe('Restored v2 into the draft. Publish to make it live.')
  })

  it('names the clauses the automation kept because a review cites them, by title where known', () => {
    const titles = new Map([['pb-a', 'Audit rights']])
    expect(restoredVersionWords(1, { kept_cited: ['pb-a'] }, (k) => titles.get(k))).toBe(
      'Restored v1 into the draft. Kept because a review cites it: Audit rights. Publish to make it live.',
    )
    expect(restoredVersionWords(1, { kept_cited: ['pb-a', 'pb-b'] }, (k) => titles.get(k))).toBe(
      'Restored v1 into the draft. Kept because a review cites them: Audit rights, pb-b. Publish to make it live.',
    )
  })
})
