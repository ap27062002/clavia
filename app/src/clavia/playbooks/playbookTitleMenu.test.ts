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

// decided 2026-11-17: a Legal Admin does everything on every playbook. Archive and Delete
// became the Admin's ALONE, the owner included among those refused (reversing PR #773's
// owner-archive); Rename, Versions and Restore stayed the owner's and joined by the Admin on
// any playbook.
const owner: TitleMenuState = { editor: true, ownerOrAdmin: true, editable: true, hasVersions: true, viewingOld: false, archived: false, archiverOrDeleter: false }
const reader: TitleMenuState = { editor: false, ownerOrAdmin: false, editable: false, hasVersions: true, viewingOld: false, archived: false, archiverOrDeleter: false }

describe('titleMenuItems', () => {
  it('the owner of a playbook not archived gets Rename, Versions and Restore — but no Archive or Delete, which are a Legal Admin\'s alone', () => {
    expect(titleMenuItems(owner)).toEqual(['rename', 'versions'])
  })

  // screen.playbook-artifact.rename: "Decided: for every editor" — a chat Contributor or Admin
  // who is not the owner renames too. Restore version is for every editor
  // (screen.playbook-artifact.restore-version), so Versions, the way to an older one, is too (LB-1375)
  it('a chat editor who is not the owner gets Rename and Versions, but no Archive or Delete', () => {
    const chatEditor: TitleMenuState = { ...owner, ownerOrAdmin: false }
    expect(titleMenuItems(chatEditor)).toEqual(['rename', 'versions'])
    expect(titleMenuItems({ ...chatEditor, viewingOld: true, editable: false })).toEqual(['versions', 'restore-version'])
    expect(titleMenuItems(reader)).toEqual([])
  })

  it('an archived playbook offers Restore for the owner, and no Rename', () => {
    expect(titleMenuItems({ ...owner, archived: true, editable: false })).toEqual(['versions', 'restore'])
  })

  // obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu, .r.which-version-is-restored
  it('Restore version sits beside Versions only while an older version is on screen', () => {
    expect(titleMenuItems({ ...owner, viewingOld: true, editable: false })).toEqual(['versions', 'restore-version'])
    expect(titleMenuItems(owner)).not.toContain('restore-version')
  })

  // obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored
  it('Restore version is not offered on an archived playbook', () => {
    expect(titleMenuItems({ ...owner, archived: true, viewingOld: true, editable: false })).not.toContain('restore-version')
  })

  it('anyone but the owner or a Legal Admin gets nothing: no Rename, Versions, Restore or Delete', () => {
    expect(titleMenuItems(reader)).toEqual([])
    expect(titleMenuItems({ ...reader, viewingOld: true })).toEqual([])
    expect(titleMenuItems({ ...reader, archived: true })).toEqual([])
  })

  it('keeps Restore version for an editor who is not the owner (a chat editor)', () => {
    expect(titleMenuItems({ ...reader, editor: true, viewingOld: true })).toEqual(['versions', 'restore-version'])
  })

  // obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives,
  // obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes (decided 2026-11-17):
  // a Legal Admin who is not the owner gets the WHOLE menu on someone else's playbook — they
  // edit it in place like the owner (Rename, Versions, Restore version), and alone archive/delete it
  it('a Legal Admin who is not the owner gets Rename, Versions and Archive (or Restore) beside Delete', () => {
    const admin = { ...reader, editor: true, ownerOrAdmin: true, editable: true, archiverOrDeleter: true }
    expect(titleMenuItems(admin)).toEqual(['rename', 'versions', 'archive', 'delete'])
    expect(titleMenuItems({ ...admin, archived: true, editable: false })).toEqual(['versions', 'restore', 'delete'])
    expect(titleMenuItems({ ...admin, viewingOld: true, editable: false })).toEqual(['versions', 'restore-version', 'archive', 'delete'])
  })

  it('no Versions item before there is a version', () => {
    expect(titleMenuItems({ ...owner, hasVersions: false })).toEqual(['rename'])
  })

  // obj-lb-playbook.lb-playbook-duplicate.r.the-title-menu-has-no-clone (LB-600)
  it('never offers Clone, to the owner or anyone else, archived or not', () => {
    for (const s of [owner, reader, { ...owner, archived: true }, { ...owner, viewingOld: true }, { ...reader, editor: true, viewingOld: true }]) {
      expect(titleMenuItems(s) as string[]).not.toContain('clone')
    }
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
