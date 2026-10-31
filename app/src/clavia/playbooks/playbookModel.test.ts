// The editor's pure rules, testable without rendering it.
import { describe, expect, it } from 'vitest'

import { UNKNOWN_USER } from '@/data'
import { editedSince, toPlaybook, toVersion, versionTimestamp } from '@/clavia/playbooks/playbookModel'

describe('editedSince', () => {
  const was = { clause_key: 'k', starting_position: 'A', fallback_1: 'B', clause_order: 1 }
  it('keeps only the fields edited here, so a change made elsewhere to the others stands', () => {
    expect(editedSince({ ...was, fallback_1: 'B2' }, was)).toEqual({ fallback_1: 'B2' })
  })
  it('is empty when nothing was edited here', () => {
    expect(editedSince({ ...was }, was)).toEqual({})
  })
  it('counts every field of a clause that is new here', () => {
    expect(editedSince(was, undefined)).toEqual(was)
  })
})

describe('who owns a playbook and who changed it last', () => {
  const names = new Map([['116306', 'hk']])
  const userName = (id: string | undefined) => (id ? names.get(id) : undefined)
  const row = {
    id: 'e_1',
    playbook_key: 'playbook-a',
    status: 'draft' as const,
    // a member key an older row still carries: never read
    owner: 'ana.ruiz',
    ownerUserId: '116306',
    lastModifiedBy: '116306',
  }

  it('names the platform user who created the row, not the stored member key', () => {
    expect(toPlaybook(row, [], [], userName).owner).toBe('hk')
  })

  it('names the platform user who saved it last', () => {
    expect(toPlaybook(row, [], [], userName).updatedBy).toBe('hk')
  })

  it('says Unknown user for an id this app cannot see, and falls back to nobody else', () => {
    const pb = toPlaybook({ ...row, ownerUserId: '109625', lastModifiedBy: '-1' }, [], [], userName)
    expect(pb.owner).toBe(UNKNOWN_USER)
    expect(pb.updatedBy).toBe(UNKNOWN_USER)
  })

  it('credits a version to the user whose run wrote it, over the stored label', () => {
    const v = { id: 'v', version_key: 'playbook-a-v1', playbook: 'playbook-a', number: 1, by: 'ana-ruiz', by_label: 'Ana Ruiz', ownerUserId: '116306' }
    expect(toVersion(v, 'A', userName).by).toBe('hk')
  })

  it('keeps the stored label only for a version written from outside the app', () => {
    const v = { id: 'v', version_key: 'playbook-a-v1', playbook: 'playbook-a', number: 1, by_label: 'Assistant', ownerUserId: '51870' }
    expect(toVersion(v, 'A', userName).by).toBe('Assistant')
  })
})

describe("a version's title and when it was taken, as the version menu shows them", () => {
  const userName = () => undefined
  const base = { id: 'v', version_key: 'playbook-a-v2', playbook: 'playbook-a', number: 2 }

  it('is titled by its own name, else the name its snapshot was taken under', () => {
    expect(toVersion({ ...base, name: 'Tighter caps' }, 'A', userName).name).toBe('Tighter caps')
    expect(toVersion({ ...base, snapshot: JSON.stringify({ name: 'Old name', clauses: [] }) }, 'A', userName).name).toBe('Old name')
    expect(toVersion(base, 'A', userName).name).toBe('v2')
    expect(toVersion({ ...base, snapshot: '{not json' }, 'A', userName).name).toBe('v2')
  })

  it('cannot be opened when its snapshot cannot be read', () => {
    expect(toVersion({ ...base, snapshot: '{not json' }, 'A', userName).snap.unreadable).toBe(true)
    expect(toVersion({ ...base, snapshot: JSON.stringify({ clauses: [] }) }, 'A', userName).snap.unreadable).toBeUndefined()
  })

  const now = new Date(2026, 9, 31, 15, 0)
  const at = (y: number, m: number, d: number) => new Date(y, m, d, 9, 5).getTime()
  it('says Today, Yesterday, and N days ago inside a week, with the 24-hour time', () => {
    expect(versionTimestamp(at(2026, 9, 31), now)).toEqual({ date: 'Today', time: '09:05' })
    expect(versionTimestamp(at(2026, 9, 30), now).date).toBe('Yesterday')
    expect(versionTimestamp(at(2026, 9, 25), now).date).toBe('6 days ago')
  })
  it('then the date, with the year once it is another year', () => {
    expect(versionTimestamp(at(2026, 9, 24), now).date).toBe('Oct 24')
    expect(versionTimestamp(at(2025, 2, 3), now).date).toBe('3 Mar 2025')
  })
})
