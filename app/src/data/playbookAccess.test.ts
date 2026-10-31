import { describe, expect, it } from 'vitest'

import { audienceOf, canEdit, canSee, cleanLinkName, defaultLinkName, detailsPath, isLinkName, isOwner, ownerTab } from './playbookAccess'
import { usersOf } from './users'
import { clonedName } from '@/clavia/playbooks/useClonePlaybook'

const ME = '116306'
const OTHER = '116363'

describe('who owns a playbook', () => {
  it('is the user who created the row, and nobody owns a row with no stamp', () => {
    expect(isOwner({ ownerUserId: ME }, ME)).toBe(true)
    expect(isOwner({ ownerUserId: OTHER }, ME)).toBe(false)
    expect(isOwner({ ownerUserId: undefined }, ME)).toBe(false)
    expect(isOwner({ ownerUserId: ME }, undefined)).toBe(false)
    expect(canEdit({ ownerUserId: ME }, ME)).toBe(true)
  })
  it('puts it under Yours or Shared with you', () => {
    expect(ownerTab({ ownerUserId: ME }, ME)).toBe('yours')
    expect(ownerTab({ ownerUserId: OTHER }, ME)).toBe('shared')
  })
})

describe('who may see a playbook', () => {
  it('the owner always, whatever its status', () => {
    for (const status of ['draft', 'live', 'archived'] as const) expect(canSee({ ownerUserId: ME, status }, ME)).toBe(true)
  })
  it("never someone else's draft or archive", () => {
    expect(canSee({ ownerUserId: OTHER, status: 'draft' }, ME)).toBe(false)
    expect(canSee({ ownerUserId: OTHER, status: 'archived', audience: 'workspace' }, ME)).toBe(false)
  })
  it('a published playbook: everyone at the workspace, the default for one published before', () => {
    expect(canSee({ ownerUserId: OTHER, status: 'live', audience: 'workspace' }, ME)).toBe(true)
    expect(canSee({ ownerUserId: OTHER, status: 'live' }, ME)).toBe(true)
    expect(audienceOf({ ownerUserId: OTHER, status: 'live' })).toBe('workspace')
    expect(audienceOf({ ownerUserId: OTHER, status: 'draft', audience: 'workspace' })).toBeUndefined()
  })
  it('restricted: only the people on its list', () => {
    const row = { ownerUserId: OTHER, status: 'live' as const, audience: 'restricted' as const, shared_with: ['116052'] }
    expect(canSee(row, ME)).toBe(false)
    expect(canSee({ ...row, shared_with: [ME] }, ME)).toBe(true)
  })
  it('nobody who is not signed in', () => {
    expect(canSee({ ownerUserId: OTHER, status: 'live' }, undefined)).toBe(false)
  })
})

describe('the link name', () => {
  it('is the title cut to 33, a dash and the last 6 of the key, at most 40', () => {
    expect(defaultLinkName('Master Services Agreement', 'playbook-1z26lt')).toBe('master-services-agreement-1z26lt')
    const long = defaultLinkName('A very long playbook title that runs past the limit', 'playbook-abcdef123')
    expect(long.length).toBeLessThanOrEqual(40)
    expect(long.endsWith('-def123')).toBe(true)
    expect(long.split('-').slice(0, -1).join('-').length).toBeLessThanOrEqual(33)
    expect(defaultLinkName('', 'pb-xy12zz')).toBe('playbook-xy12zz')
  })
  it('is cleaned as typed and checked', () => {
    expect(cleanLinkName('  My NDA  Playbook! ')).toBe('my-nda-playbook')
    expect(isLinkName('my-nda')).toBe(true)
    expect(isLinkName('ab')).toBe(false)
    expect(isLinkName('a--b')).toBe(false)
    expect(isLinkName('-ab')).toBe(false)
    expect(isLinkName('x'.repeat(41))).toBe(false)
  })
  it('opens /playbooks/<name>/details', () => {
    expect(detailsPath('my-nda-1z26lt')).toBe('/playbooks/my-nda-1z26lt/details')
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
  it('is named "<name> (Cloned)"', () => {
    expect(clonedName('NDA')).toBe('NDA (Cloned)')
    expect(clonedName('  ')).toBe('Untitled playbook (Cloned)')
  })
})
