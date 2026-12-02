// @vitest-environment happy-dom
// LB-1373: a rename typed in the header that fails keeps the STORED name on screen, says
// "Couldn't rename this artifact. Try again." with Retry, and Retry sends the rename again so the
// name is stored (obj-lb-playbook.rename.r.a-failed-rename-says-so,
// obj-lb-playbook.rename.t.failed-header).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const ME = 'u1'
const ROW = { id: 'r1', playbook_key: 'pb-1', name: 'NDA', status: 'draft' as const, ownerUserId: ME, version: 1 }
/** every call the edit automation got, and whether the next one is refused */
const calls: Array<Record<string, unknown>> = []
let failNext = true
let lastToast: { message: string; action?: { label: string; onClick: () => void } } | undefined

vi.mock('sonner', () => ({
  toast: (message: string, opts?: { action?: { label: string; onClick: () => void } }) => {
    lastToast = { message, action: opts?.action }
  },
}))
vi.mock('@unifyapps/app-builder-sdk/hooks/workflow', async (real) => ({
  ...(await real<object>()),
  useExecuteWorkflowNodeMutation: () => ({
    mutateAsync: async (args: unknown) => {
      const parameters = (args as { data: { inputs: { parameters: Record<string, unknown> } } }).data.inputs.parameters
      calls.push(parameters)
      if (failNext) {
        failNext = false
        throw new Error('Workflow execution failed')
      }
      return { response: { success: true } }
    },
    isPending: false,
    error: undefined,
    reset: () => undefined,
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
    usePlaybook: () => ({ playbook: ROW, loading: false, error: undefined, reread: async () => ROW }),
    usePlaybookClauses: () => ({ clauses: [], loading: false, error: undefined }),
    usePlaybookVersions: () => ({ versions: [], loading: false, error: undefined }),
    useUserNames: () => ({ lookup: { names: new Map<string, string>() }, loading: false }),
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

const headerName = () => host.querySelector('.deck-title-name')?.textContent
const open = async () => {
  await act(async () => {
    useArtifactStore.getState().openArtifact({ kind: 'playbook', props: { playbookId: 'pb-1' } } as never, { route: '/playbooks/pb-1', full: true, fromList: true })
    root.render(createElement(MemoryRouter, { initialEntries: ['/playbooks/pb-1'] }, createElement(PlaybookArtifactLive, { entityId: 'pb-1' })))
  })
}
/** the header's Rename, then typing the name and pressing Enter (the title menu's way in) */
const renameTo = async (name: string) => {
  await act(async () => (host.querySelector('.deck-title-btn') as HTMLButtonElement).click())
  // the menu is a portal on document.body
  const item = [...document.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')].find((b) => b.textContent?.trim() === 'Rename')
  await act(async () => item!.click())
  const field = host.querySelector('[aria-label="Artifact name"]') as HTMLElement
  await act(async () => {
    field.textContent = name
    field.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
  })
}

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  calls.length = 0
  failNext = true
  lastToast = undefined
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})

afterEach(async () => {
  await act(async () => root.unmount())
  useArtifactStore.getState().close()
  document.body.innerHTML = ''
})

describe('a header rename that fails (LB-1373)', () => {
  it('says so with Retry and keeps the stored name on the header', async () => {
    await open()
    await renameTo('NDA 2')
    expect(calls.map((c) => c.op)).toEqual(['rename'])
    expect(lastToast?.message).toBe("Couldn't rename this artifact. Try again.")
    expect(lastToast?.action?.label).toBe('Retry')
    // the book keeps the stored name until the new one is saved
    expect(headerName()).toBe('NDA')
    // and the rename is not sent again on its own: the stored name stands until Retry is pressed
    await act(async () => {
      await new Promise((r) => setTimeout(r, 900))
    })
    expect(calls.map((c) => c.op)).toEqual(['rename'])
  })

  it('Retry sends the rename again and the header shows the new name once it is stored', async () => {
    await open()
    await renameTo('NDA 2')
    await act(async () => lastToast!.action!.onClick())
    expect(calls.map((c) => c.op)).toEqual(['rename', 'rename'])
    expect(calls[1]).toMatchObject({ playbook_key: 'pb-1', name: 'NDA 2' })
    expect(headerName()).toBe('NDA 2')
  })
})
