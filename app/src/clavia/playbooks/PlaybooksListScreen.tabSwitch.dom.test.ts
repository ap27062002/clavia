// @vitest-environment happy-dom
// LB-1283: a switch of tab shows other rows, so the list starts again at its first row. The
// page's scroller is the Shell's `.view` section, outside the screen, so the screen keeps a ref
// on its own root and scrolls the closest `.view` — as the Intake list does when its filters are
// cleared (obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time,
// dec.2026-11-29.playbooks-tabs-fill-and-start-at-the-top).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const ME = 'u1'
const ROWS = [
  { id: 'r1', playbook_key: 'pb-1', name: 'Mine one', status: 'draft' as const, ownerUserId: ME, updated_at: 1 },
  { id: 'r2', playbook_key: 'pb-2', name: 'Mine two', status: 'draft' as const, ownerUserId: ME, updated_at: 2 },
  { id: 'r3', playbook_key: 'pb-3', name: "Priya's", status: 'live' as const, ownerUserId: 'u2', updated_at: 3, published_version: 1 },
]

vi.mock('@/data', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data')>()
  return {
    ...actual,
    mayCreatePlaybook: () => false,
    canSee: () => true,
    isLegalAdmin: () => false,
    useAllPlaybooks: () => ({ playbooks: ROWS, loading: false, error: undefined, hasMore: false }),
    usePlaybookClauseCounts: () => ({ counts: new Map(), loading: false, error: undefined, complete: true }),
    usePlaybookPublishedVersions: () => ({ versions: new Map(), loading: false, error: undefined, complete: true }),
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
let view: HTMLElement

const tab = (label: string) =>
  [...host.querySelectorAll<HTMLButtonElement>('[role="tab"]')].find((b) => b.textContent?.startsWith(label))!

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
  // the Shell's page scroller, which every screen renders inside
  view = document.createElement('section')
  view.className = 'view'
  document.body.appendChild(view)
  Object.defineProperty(view, 'scrollTop', { value: 500, writable: true })
  host = document.createElement('div')
  view.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(createElement(MemoryRouter, { initialEntries: ['/playbooks'] }, createElement(PlaybooksListScreen)))
  })
})

afterEach(async () => {
  await act(async () => root.unmount())
  vi.useRealTimers()
  document.body.innerHTML = ''
})

describe('the Playbooks list on a switch of tab (LB-1283)', () => {
  it('starts again at the first row, and the chosen tab reads as chosen', async () => {
    expect(tab('All').getAttribute('aria-selected')).toBe('true')
    expect(view.scrollTop).toBe(500)

    await act(async () => tab('Yours').click())

    expect(tab('Yours').getAttribute('aria-selected')).toBe('true')
    expect(view.scrollTop).toBe(0)
  })

  it('does nothing but choose when no page scroller is around it (never throws)', async () => {
    // the page's scroller is the Shell's `.view`; with no `.view` around it nothing throws
    host.remove()
    const bare = document.createElement('div')
    document.body.appendChild(bare)
    const bareRoot = createRoot(bare)
    await act(async () => {
      bareRoot.render(createElement(MemoryRouter, { initialEntries: ['/playbooks'] }, createElement(PlaybooksListScreen)))
    })
    await act(async () => {
      const yours = [...bare.querySelectorAll<HTMLButtonElement>('[role="tab"]')].find((b) => b.textContent?.startsWith('Yours'))!
      yours.click()
    })
    expect(bare.querySelector('[role="tab"][aria-selected="true"]')?.textContent).toContain('Yours')
    await act(async () => bareRoot.unmount())
    bare.remove()
  })
})
