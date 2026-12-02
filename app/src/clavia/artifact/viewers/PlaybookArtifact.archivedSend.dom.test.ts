// @vitest-environment happy-dom
// LB-1359: an archived playbook's chat takes no message, so Send to Clavia — the comments pane's
// control that sends a thread INTO that chat — is not offered on it
// (chat-thread.playbook-thread.r.an-archived-playbooks-chat-takes-no-message: "with no box that
// takes a message and nothing to send"). A draft the owner works in keeps it.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const ME = 'u1'
const ROW = { id: 'r1', playbook_key: 'pb-1', name: 'Mine', status: 'draft' as string, ownerUserId: ME, published_version: null, version: 1 }
const PB = {
  id: 'pb-1',
  name: 'Mine',
  description: '',
  status: 'draft' as string,
  owner: 'Me',
  updated: '',
  version: 1,
  clauses: [],
  versions: [],
  published: 0,
}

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
// the pane is stood in for: what matters here is the `isOwner` flag the canvas hands it, which is
// what offers Send to Clavia on a thread (PlaybookCommentsPane: `onSend={canComment && isOwner ? …}`)
vi.mock('@/clavia/playbooks/PlaybookComments', () => ({
  onVersion: () => true,
  openCount: () => 0,
  PlaybookCommentButton: ({ onToggle }: { onToggle: () => void }) =>
    createElement('button', { type: 'button', 'data-comment': '', onClick: onToggle }, 'Comment'),
  PlaybookCommentsPane: ({ isOwner }: { isOwner: boolean }) => createElement('div', { 'data-pane': '', 'data-is-owner': String(isOwner) }),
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
    useSignedInUser: () => ({ userId: ME, loading: false }),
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

const openWithComments = async () => {
  await act(async () => {
    useArtifactStore.getState().openArtifact({ kind: 'playbook', props: { playbookId: 'pb-1' } } as never, { route: '/playbooks/pb-1', full: true, fromList: true })
    root.render(createElement(MemoryRouter, { initialEntries: ['/playbooks/pb-1'] }, createElement(PlaybookArtifactLive, { entityId: 'pb-1' })))
  })
  const button = host.querySelector('[data-comment]') as HTMLButtonElement | null
  expect(button).not.toBeNull()
  await act(async () => button!.click())
}
const paneOwner = () => host.querySelector('[data-pane]')?.getAttribute('data-is-owner')

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  ROW.status = 'draft'
  PB.status = 'draft'
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})

afterEach(async () => {
  await act(async () => root.unmount())
  useArtifactStore.getState().close()
  document.body.innerHTML = ''
})

describe('Send to Clavia on an archived playbook (LB-1359)', () => {
  it('is not offered on an archived playbook, whose chat takes no message, and is kept on a draft', async () => {
    ROW.status = 'archived'
    PB.status = 'archived'
    await openWithComments()
    expect(paneOwner()).toBe('false')

    await act(async () => root.unmount())
    useArtifactStore.getState().close()
    document.body.innerHTML = ''
    host = document.createElement('div')
    document.body.appendChild(host)
    root = createRoot(host)

    ROW.status = 'draft'
    PB.status = 'draft'
    await openWithComments()
    expect(paneOwner()).toBe('true')
  })
})