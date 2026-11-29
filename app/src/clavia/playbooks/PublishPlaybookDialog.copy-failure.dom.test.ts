// @vitest-environment happy-dom
// Atlas LB-1261 (QA run 2026-11-28, case qa.ui.playbooks-publish.url-clipboard-fails): the Publish
// dialog's URL row drew a copy icon that said nothing when the browser refused the clipboard write,
// while the Share dialog's own copy says "Could not reach the clipboard." A refused write now says
// the same words here and the tick still marks only a copy that landed
// (screen.url-field.copied-copy-link, dec.2026-11-29.the-url-copy-says-when-it-cannot-reach-the-clipboard).
// Only the dialog's reads and its publish/edit actions are mocked.
import { createElement } from 'react'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const toast = vi.fn()

vi.mock('sonner', () => ({ toast: (...a: unknown[]) => toast(...a) }))

vi.mock('@/data', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data')>()
  return {
    ...actual,
    useSignedInUser: () => ({
      userId: '1',
      email: 'ana@example.com',
      name: 'Ana',
      workspace: 'Acme',
      roleIds: [],
      teamIds: [],
      access: { legalSideRoleIds: [], nonLegalSideRoleIds: [], adminRoleIds: [], seniorRoleIds: [], juniorRoleIds: [] },
      accessLoading: false,
      loading: false,
      error: undefined,
    }),
    useSharingConfig: () => ({ enableArtifactSharing: true, publishDefaultScope: 'workspace', workspaceUserGroupId: 'all-app-users' }),
    usePublishPlaybook: () => ({ publish: async () => ({ ok: true }), isPending: false, error: null, reset: () => undefined }),
    usePlaybookEdit: () => ({ edit: async () => ({ ok: true }), isPending: false, error: null, reset: () => undefined }),
    usePlaybookByUniqueName: () => ({ playbook: undefined, loading: false, error: undefined, reread: async () => [] }),
    useUserNames: () => ({
      names: new Map<string, string>(),
      emails: new Map<string, string>(),
      loading: false,
      error: undefined,
      lookup: { names: new Map<string, string>(), loading: false },
    }),
  }
})

import { TooltipProvider } from '@/components/ui/tooltip'

const { default: PublishPlaybookDialog } = await import('./PublishPlaybookDialog')
const { CLIPBOARD_FAILED, LINK_COPIED } = await import('@/data/playbookAccess')
import type { PlaybookRow } from '@/data/playbooks'
import type { Playbook } from '@/clavia/data/playbooks'

const row = { id: 'r1', playbook_key: 'nda', status: 'live', unique_name: 'nda-x1y2z3', ownerUserId: '1', audience: 'workspace', shared_with: [] } as unknown as PlaybookRow
const pb = { id: 'nda', name: 'Vendor MSA', description: '', status: 'live', owner: 'Ana', updated: '', version: 1, clauses: [] } as unknown as Playbook

let root: Root
let host: HTMLElement

beforeEach(() => {
  toast.mockReset()
  vi.stubGlobal('location', { origin: 'https://clavia.example', host: 'clavia.example' })
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  act(() => root.unmount())
  host.remove()
  vi.unstubAllGlobals()
})

const draw = async () => {
  await act(async () => {
    root.render(
      createElement(
        TooltipProvider,
        null,
        createElement(PublishPlaybookDialog, { pb, row, saveNow: async () => null, onPublished: () => undefined, onClose: () => undefined }),
      ),
    )
  })
}

describe('the Publish dialog: a copy that cannot reach the clipboard says so (LB-1261)', () => {
  it('says "Could not reach the clipboard." and leaves the tick off when the write is refused', async () => {
    vi.stubGlobal('navigator', { clipboard: { writeText: async () => { throw new Error('refused') } } })
    await draw()
    const copy = document.querySelector<HTMLButtonElement>('button.pbp-copy')!
    await act(async () => copy.click())
    expect(toast).toHaveBeenCalledWith(CLIPBOARD_FAILED)
    expect(document.querySelector('button.pbp-copy')!.getAttribute('aria-label')).toBe('Copy link')
  })

  it('says nothing and ticks when the write lands', async () => {
    vi.stubGlobal('navigator', { clipboard: { writeText: async () => undefined } })
    await draw()
    const copy = document.querySelector<HTMLButtonElement>('button.pbp-copy')!
    await act(async () => copy.click())
    expect(toast).not.toHaveBeenCalledWith(CLIPBOARD_FAILED)
    expect(document.querySelector('button.pbp-copy')!.getAttribute('aria-label')).toBe('Copied')
    expect(LINK_COPIED).toBe('Link copied.')
  })
})
