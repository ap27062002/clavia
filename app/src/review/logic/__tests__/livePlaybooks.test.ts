import { describe, expect, it } from 'vitest'

import type { PlaybookRow as StoredPlaybookRow } from '@/data/playbooks'

import { toPlaybookRows, visiblePlaybooks } from '../livePlaybooks'

const ME = '109625'
const playbook = (key: string, over: Partial<StoredPlaybookRow> = {}): StoredPlaybookRow => ({
  id: `e_${key}`,
  playbook_key: key,
  name: key.toUpperCase(),
  status: 'live',
  ownerUserId: '116306',
  ...over,
})

describe('the playbooks the Word pane lists', () => {
  const rows = [
    playbook('mine-draft', { status: 'draft', ownerUserId: ME }),
    playbook('mine-live', { ownerUserId: ME, audience: 'restricted' }),
    playbook('workspace'),
    playbook('shared-with-me', { audience: 'restricted', shared_with: [ME] }),
    playbook('not-shared', { audience: 'restricted', shared_with: ['1'] }),
    playbook('archived', { status: 'archived' }),
  ]

  it('are the live ones this reader may see, by the app list’s own rule', () => {
    expect(visiblePlaybooks(rows, ME, true).map((row) => row.playbook_key)).toEqual([
      'mine-live',
      'workspace',
      'shared-with-me',
    ])
  })

  it('are only the reader’s own while sharing is off, and none with nobody signed in', () => {
    expect(visiblePlaybooks(rows, ME, false).map((row) => row.playbook_key)).toEqual(['mine-live'])
    expect(visiblePlaybooks(rows, undefined, true)).toEqual([])
  })

  it('are listed by key, with name, description, clause count and the version reviews score', () => {
    const [row] = toPlaybookRows(
      [playbook('saas', { name: ' SaaS ', description: ' Subscriptions ', published_version: 3, source_eb_artifact_id: 'e_art' })],
      new Map([['saas', 12]]),
      true,
    )
    expect(row).toEqual({
      id: 'saas',
      name: 'SaaS',
      description: 'Subscriptions',
      clauseCount: 12,
      publishedVersion: 3,
      sourceArtifactId: 'e_art',
    })
  })

  it('count a playbook with no clauses as none, and show no count that may be short', () => {
    expect(toPlaybookRows([playbook('empty')], new Map(), true)[0]?.clauseCount).toBe(0)
    expect(toPlaybookRows([playbook('saas')], new Map([['saas', 300]]), false)[0]).not.toHaveProperty('clauseCount')
  })

  it('leave out a row with no key: nothing could run it', () => {
    expect(toPlaybookRows([playbook(' ')], new Map(), true)).toEqual([])
  })
})
