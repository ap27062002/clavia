// @vitest-environment happy-dom
// LB-1277: a row that is not the reader's own shows the clauses of the version they may open — the
// published version the Version cell names — so the Clauses figure and the Version cell on one row
// are always about the same version (obj-lb-playbook.r.the-list-figures,
// dec.2026-11-29.a-read-only-playbook-shows-its-version).
//
// The published playbook below has 2 clauses saved in its published version and a third clause row
// added after publishing, which is what the owner's draft holds. A reader who is not the owner is
// shown the published version, so their Clauses figure must read 2 and their Version cell v1.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const ME = 'u1'
// the owner's draft holds three clause rows; the published v1 holds two of them
const CLAUSE_ROWS = [
  { id: 'c1', clause_key: 'pb-3-a', playbook: 'pb-3', section: 'General', section_order: 1, clause_order: 1, title: 'A' },
  { id: 'c2', clause_key: 'pb-3-b', playbook: 'pb-3', section: 'General', section_order: 1, clause_order: 2, title: 'B' },
  { id: 'c3', clause_key: 'pb-3-c', playbook: 'pb-3', section: 'General', section_order: 1, clause_order: 3, title: 'C' },
]
const PUBLISHED = {
  id: 'v1',
  version_key: 'pb-3-v1',
  playbook: 'pb-3',
  number: 1,
  snapshot: JSON.stringify({ name: 'Theirs', clauses: [{ id: 'a', topic: 'A' }, { id: 'b', topic: 'B' }] }),
}
const ROWS = [
  { id: 'r3', playbook_key: 'pb-3', name: 'Theirs', status: 'live' as const, ownerUserId: 'u2', updated_at: 3, published_version: 1, version: 2 },
]

vi.mock('@/data', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data')>()
  return {
    ...actual,
    mayCreatePlaybook: () => false,
    canSee: () => true,
    isLegalAdmin: () => false,
    useAllPlaybooks: () => ({ playbooks: ROWS, loading: false, error: undefined, hasMore: false }),
    usePlaybookClauseCounts: () => ({
      counts: new Map([
        ['pb-3', CLAUSE_ROWS.length],
      ]),
      loading: false,
      error: undefined,
      complete: true,
    }),
    usePlaybookPublishedVersions: () => ({
      versions: new Map([['pb-3', [PUBLISHED]]]),
      loading: false,
      error: undefined,
      complete: true,
    }),
    useRefresh: () => async () => undefined,
    useSharingConfig: () => ({ enableArtifactSharing: true }),
    useSignedInUser: () => ({ userId: ME, loading: false }),
    useUserNames: () => ({ lookup: { names: new Map<string, string>(), loading: false }, names: new Map(), loading: false }),
    useArchivePlaybook: () => ({ archive: async () => ({}) }),
    useDuplicatePlaybook: () => ({ duplicate: async () => ({}) }),
  }
})
vi.mock('@/data/chatShare', () => ({
  SOME_CHAT_RIGHTS: { canSend: false, canComment: true },
  usePlaybooksChatAccess: () => ({ hasChat: () => false, rightsFor: () => undefined, loading: false }),
}))
vi.mock('@/clavia/chat/PopMenu', () => ({ default: () => null }))
vi.mock('@/clavia/playbooks/CopilotWarm', () => ({ default: () => null }))
vi.mock('@/clavia/playbooks/NewPlaybookDialog', () => ({ default: () => null }))
vi.mock('@/clavia/playbooks/playbookRowDialogs', () => ({ RenamePlaybookDialog: () => null, SharePlaybookDialog: () => null }))
vi.mock('@/clavia/playbooks/ConfirmDeletePlaybook', () => ({ useConfirmDeletePlaybook: () => ({ ask: () => undefined, dialog: null }) }))
vi.mock('@/clavia/playbooks/downloadPlaybook', () => ({ PlaybookDownload: () => null }))
vi.mock('@/clavia/playbooks/deletePlaybook', () => ({ useHiddenPlaybooks: () => new Set<string>(), playbookRow: () => null, flash: () => undefined, deletePlaybook: () => undefined }))
vi.mock('@/clavia/playbooks/useClonePlaybook', () => ({ clonedName: (name: string) => `${name} copy` }))
vi.mock('@/clavia/playbooks/playbookChat', () => ({ pbThreadId: (key: string) => key }))
vi.mock('@/clavia/playbooks/playbookTitleMenu', () => ({ archiveWords: () => ({ ok: true, words: 'Archived.' }), unarchiveWords: () => ({ ok: true, words: 'Restored.' }), NOT_CHANGED: 'Nothing changed.' }))

const { default: PlaybooksListScreen } = await import('./PlaybooksListScreen')

let root: Root
let host: HTMLElement

/** One row's cells, by column position: Name, Status, Clauses, Version, Owner, Last updated. */
const cellsOf = (name: string) => {
  const row = [...host.querySelectorAll('[role="row"]')].find((r) => r.textContent?.includes(name))
  return [...(row?.querySelectorAll('[role="cell"]') ?? [])].map((c) => c.textContent?.trim() ?? '')
}

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(createElement(MemoryRouter, { initialEntries: ['/playbooks'] }, createElement(PlaybooksListScreen)))
  })
})

afterEach(async () => {
  await act(async () => root.unmount())
  document.body.innerHTML = ''
})

describe("a row that is not the reader's own (LB-1277)", () => {
  it('counts the clauses of the published version the reader is shown, and names that version', async () => {
    const cells = cellsOf('Theirs')
    // three clause rows exist in the playbook; the published version holds two, and that is what
    // this reader may open — so the figure is 2 and the Version cell is v1, the same version
    expect(cells[2]).toBe('2')
    expect(cells[3]).toBe('v1')
  })
})
