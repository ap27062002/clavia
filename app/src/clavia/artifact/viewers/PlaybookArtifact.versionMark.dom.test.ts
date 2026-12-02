// @vitest-environment happy-dom
// LB-1277: a playbook opened read-only marks the version it is reading in its header as v<n>, the
// number the Playbooks list's Version cell shows for it (canvas.open-playbook.r.always-starts-at-the-
// latest-version, dec.2026-11-29.a-read-only-playbook-shows-its-version). The owner's own canvas
// shows no mark, and the switcher's own face is not doubled by one.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const ME = 'u1'
const PUBLISHED_V = 1
// the owner is someone else, so the canvas opens on the published version, read-only
const ROW = { id: 'r1', playbook_key: 'pb-1', name: 'Theirs', status: 'live' as const, ownerUserId: 'u2', published_version: PUBLISHED_V, version: 2 }
const PB = {
  id: 'pb-1',
  name: 'Theirs',
  description: '',
  status: 'live' as const,
  owner: 'Priya',
  updated: '',
  version: 2,
  clauses: [],
  versions: [{ number: PUBLISHED_V, name: 'Version 1', when: '', by: '', snap: { name: 'Theirs', description: '', clauses: [] } }],
  published: 0,
}
let signedIn: string = ME

vi.mock('@/clavia/playbooks/usePlaybookEditor', () => ({
  usePlaybookEditor: () => ({
    playbook: PB,
    row: ROW,
    versionRows: [],
    loading: false,
    error: undefined,
    saving: false,
    saveError: null,
    clearSaveError: () => undefined,
    change: () => undefined,
    newClause: () => ({ id: 'c', topic: '', section: 'General', covers: '', preferred: '', walkaway: '', preferred_language: '', walkaway_language: '', fallbacks: [] }),
    flush: async () => undefined,
    saveNow: async () => null,
    reload: () => undefined,
    clauseRecordId: () => undefined,
  }),
}))
vi.mock('@/clavia/playbooks/PlaybookView', () => ({ default: () => createElement('div', { 'data-sheet': '' }) }))
vi.mock('@/clavia/playbooks/PlaybookComments', () => ({
  onVersion: () => true,
  openCount: () => 0,
  PlaybookCommentButton: () => null,
  PlaybookCommentsPane: () => null,
  SelectionButton: () => null,
  useClauseSelection: () => ({ selected: null, clear: () => undefined }),
}))
vi.mock('@/data/playbookComments', () => ({ usePlaybookComments: () => ({ threads: [], currentVersion: undefined }) }))
vi.mock('@/clavia/playbooks/ConfirmDeletePlaybook', () => ({ useConfirmDeletePlaybook: () => ({ ask: () => undefined, dialog: null }) }))
vi.mock('@/clavia/playbooks/deletePlaybook', () => ({ deletePlaybook: () => undefined }))
vi.mock('@/clavia/playbooks/PublishPlaybookDialog', () => ({ default: () => null }))
vi.mock('@/clavia/playbooks/PlaybookOpening', () => ({ default: () => null, openingShown: false }))
vi.mock('@/clavia/playbooks/ArtifactBlocked', () => ({ default: () => null }))
vi.mock('@/clavia/playbooks/usePlaybookChatAccess', () => ({ usePlaybookChatAccess: () => ({ rights: undefined, loading: false }) }))
vi.mock('@/data', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data')>()
  return {
    ...actual,
    useSignedInUser: () => ({ userId: signedIn, loading: false }),
    useSharingConfig: () => ({ enableArtifactSharing: true }),
    useArchivePlaybook: () => ({ archive: async () => ({}) }),
    useRestorePlaybookVersion: () => ({ restore: async () => ({}) }),
    useRefresh: () => async () => undefined,
    isLegalAdmin: () => false,
    isOwner: (row: { ownerUserId?: string }, id?: string) => String(row.ownerUserId) === String(id),
    canEdit: (row: { ownerUserId?: string }, viewer: { userId?: string }) => String(row.ownerUserId) === String(viewer.userId),
    canSee: () => true,
    mayPublishPlaybook: () => false,
    mayArchiveOrDeletePlaybook: () => false,
    mayRestorePlaybook: () => false,
  }
})

const { useArtifactStore } = await import('@/clavia/artifact/artifactStore')
const { default: PlaybookArtifactLive } = await import('./PlaybookArtifact')

let root: Root
let host: HTMLElement

/** the version tag on the header: the mark, or the switcher's own face */
const tag = () => host.querySelector('.ver-tag')?.textContent
const mark = () => host.querySelector('[data-version-mark]')

const open = async () => {
  await act(async () => {
    useArtifactStore.getState().openArtifact({ kind: 'playbook', props: { playbookId: 'pb-1' } } as never, { route: '/playbooks/pb-1', full: true, fromList: true })
    root.render(createElement(MemoryRouter, { initialEntries: ['/playbooks/pb-1'] }, createElement(PlaybookArtifactLive, { entityId: 'pb-1' })))
  })
}

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})

afterEach(async () => {
  await act(async () => root.unmount())
  useArtifactStore.getState().close()
  document.body.innerHTML = ''
})

describe('the version mark a read-only canvas draws (LB-1277)', () => {
  it("a reader who is not the owner sees v1 on the header: the version the list's Version cell names", async () => {
    signedIn = ME
    await open()
    expect(tag()).toBe('v1')
    expect(mark()).not.toBeNull()
  })

  it("the owner's own canvas shows no mark, since the newest is what they edit", async () => {
    signedIn = 'u2'
    await open()
    expect(mark()).toBeNull()
  })
})
