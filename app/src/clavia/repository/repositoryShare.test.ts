// Share, the row menu and the counterparty boxes (LB-864): the pure rules the screens follow.
import { describe, expect, it, vi } from 'vitest'
import type { MenuEntry } from '@/clavia/chat/PopMenu'
import type { RepositoryRow, RepositoryShareAnswer } from '@/data/repository'
import { rowMenuItems } from './repositoryRowMenu'
import { addName, removeName, replaceName } from './RepositoryCounterparties'
import { afterChange, everyoneLabel, inviteIds, peopleCount } from './RepositoryShareDialog'

const row = (over: Partial<RepositoryRow> = {}): RepositoryRow => ({
  id: 'd1',
  name: 'Birch Labs NDA',
  counterparty: '',
  counterparties: [],
  type: 'mutual_nda',
  typeLabel: 'Mutual NDA',
  status: 'active',
  statusLabel: 'Active',
  endDate: '',
  source: 'device-upload',
  sourceLabel: 'Device upload',
  fileFormat: 'pdf',
  access: 'editor',
  canEdit: true,
  canShare: true,
  ...over,
})
const labels = (items: MenuEntry[]) => items.map((i) => ('rule' in i ? '—' : i.label))
const acts = () => ({ onOpen: vi.fn(), onShare: vi.fn(), onDownload: vi.fn(), onDeleteRequest: vi.fn() })

describe("a row's ⋯ menu (screen.repository-list.row-more)", () => {
  it('an Editor gets View details, Share, Download, a divider, Delete, in that order', () => {
    expect(labels(rowMenuItems(row(), acts()))).toEqual(['View details', 'Share', 'Download', '—', 'Delete'])
  })

  // legal-repository-document.share.x.a-viewer-sees-no-share
  it('a Viewer gets View details and Download, with no Share and no Delete', () => {
    expect(labels(rowMenuItems(row({ access: 'viewer', canEdit: false, canShare: false }), acts()))).toEqual(['View details', 'Download'])
  })

  it('Share runs Share with the row', () => {
    const a = acts()
    const r = row()
    const share = rowMenuItems(r, a).find((i) => !('rule' in i) && i.label === 'Share')
    if (share && !('rule' in share)) share.run?.()
    expect(a.onShare).toHaveBeenCalledWith(r)
  })
})

describe('the counterparty boxes (legal-repository-document.set-counterparty)', () => {
  it('a saved box replaces that one name and keeps the others in order', () => {
    expect(replaceName(['Acme Corp', 'Beta LLC'], 0, 'Acme GmbH')).toEqual(['Acme GmbH', 'Beta LLC'])
  })
  it('Add counterparty adds the name at the end', () => {
    expect(addName(['Acme Corp'], 'Beta LLC')).toEqual(['Acme Corp', 'Beta LLC'])
    expect(addName([], 'Acme Corp')).toEqual(['Acme Corp'])
  })
  it('the × takes that name off, and the last one leaves none', () => {
    expect(removeName(['Acme Corp', 'Beta LLC'], 1)).toEqual(['Acme Corp'])
    expect(removeName(['Acme Corp'], 0)).toEqual([])
  })
  it('a name typed twice is two names; the × takes off only the one pressed', () => {
    expect(removeName(['Acme', 'Acme'], 1)).toEqual(['Acme'])
  })
})

const shared: RepositoryShareAnswer = { owner: 'ana', viewers: ['meera'], generalAccess: 'everyone', notAdded: [], message: '' }

describe('the Share dialog (legal-repository-document.share)', () => {
  it('"People with access (n)" counts the Owner and each Viewer', () => {
    expect(peopleCount(shared)).toBe(2)
    expect(peopleCount({ owner: 'ana', viewers: [] })).toBe(1)
  })

  it('Invite sends the people picked, never the owner or a Viewer already there, each once', () => {
    expect(inviteIds(['raj', 'ana', 'meera', 'raj'], shared)).toEqual(['raj'])
    expect(inviteIds([], shared)).toEqual([])
  })

  it('Invite shows the new Viewers at once and sets General access back to Restricted, as Playbook Share does', () => {
    expect(afterChange(shared, { documentId: 'd1', op: 'invite', userIds: ['raj'] })).toEqual({ ...shared, viewers: ['meera', 'raj'], generalAccess: 'restricted' })
  })

  it('Remove access takes that Viewer off at once', () => {
    expect(afterChange(shared, { documentId: 'd1', op: 'remove', userId: 'meera' }).viewers).toEqual([])
  })

  it('General access changes at once and keeps the Viewers', () => {
    expect(afterChange(shared, { documentId: 'd1', op: 'access', access: 'restricted' })).toEqual({ ...shared, generalAccess: 'restricted' })
  })

  it('reads "Everyone at <workspace>", or the plain words with no workspace name', () => {
    expect(everyoneLabel('Clavia')).toBe('Everyone at Clavia')
    expect(everyoneLabel(undefined)).toBe('Everyone at the workspace')
  })
})
