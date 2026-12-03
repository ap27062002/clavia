// @vitest-environment happy-dom
// The review table's own screen, at /review-tables/:tableId (LB-1987, the chat column LB-1989). It
// must show nothing of a table the person is not on
// (legal-review-chat.open-a-table.r.no-access-says-ask-the-owner), the deleted words for a table that
// is gone (…r.a-deleted-tables-link-says-so), and the name and count for a table they may see.
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { setReviewTablesLatency } from '@/data/reviewTables'

// Matt owns rt-supplier and rt-leases and is on no other table, so roger's rt-northwind is one he may
// not see, and he is not a Legal Admin.
vi.mock('@/data/reviewTables', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/reviewTables')>()
  return {
    ...actual,
    sampleCurrentUser: () => ({ id: 'matt', name: 'Matt Rivera', email: 'matt.rivera@ostrander.co', ini: 'MR', title: 'Commercial counsel' }),
  }
})

// the ask box is the app's own Composer: the SDK pieces it reaches are faked here, as the chat's own
// box tests fake them (CopilotDock.send.dom.test.ts)
vi.mock('@unifyapps/app-builder-sdk/copilot.css', () => ({}))
vi.mock('@unifyapps/app-builder-sdk/hooks/upload', () => ({
  useUppy: () => ({
    files: [],
    isUploading: false,
    isReady: true,
    error: undefined,
    addFiles: () => Promise.resolve([]),
    removeFile: () => undefined,
    clearFiles: () => undefined,
    retryFile: () => undefined,
  }),
}))
vi.mock('@/clavia/chat/useSharePoint', () => ({
  useSharePoint: () => ({ row: 'unavailable', baseUrl: undefined, refetchToken: async () => '', connect: () => undefined }),
}))
vi.mock('@/data/organizationConnections', () => ({
  useOrganizationConnections: () => ({ loading: false, failed: false, answer: { success: true } }),
}))
vi.mock('@/data/cloudDrives', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/cloudDrives')>()
  return { ...actual, useCloudCopyFile: () => async () => ({}) }
})
vi.mock('@/data/composerPlatform', () => ({
  useAgentStandardTools: () => undefined,
  useAgentSkills: () => ({ data: undefined, isLoading: false }),
  useAgentCreateTools: () => ({ createDocxOrPdf: false, createPPTX: false, createExcel: false }),
}))
vi.mock('@/data/repositoryPicker', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repositoryPicker')>()
  return { ...actual, useRepositoryCopyToChat: () => async () => ({ files: [], failed: [] }) }
})
vi.mock('@/clavia/chat/tagSources', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/clavia/chat/tagSources')>()
  return { ...actual, useTagSources: () => ({ people: [], kinds: [], loading: false, problems: [] }) }
})
vi.mock('@/data/improvePrompt', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/improvePrompt')>()
  return { ...actual, useImprovePrompt: () => async () => ({ kind: 'same' }) }
})
vi.mock('@/data/composerEvents', () => ({ useComposerEvent: () => () => undefined }))
vi.mock('@/clavia/chat/prompts/usePromptAccess', () => ({ usePromptAccess: () => ({ allowed: false, me: {} }) }))
vi.mock('@/data/prompts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/prompts')>()
  return {
    ...actual,
    useOfferCalls: () => ({ check: async () => false, answer: async () => ({}) }),
    usePromptList: () => ({ pinned: [], rest: [] }),
  }
})
vi.mock('@/data/signedInUser', () => ({ useSignedInUser: () => ({ loading: false, userId: 'u1' }) }))
vi.mock('@/data/chatModels', () => ({
  useChatModelPick: () => ({ models: [], loading: false, failed: false, show: false, pick: 'auto', setPick: () => undefined }),
}))

const { default: ReviewTablePage } = await import('./ReviewTablePage')

setReviewTablesLatency(0)

let root: Root
let host: HTMLElement
// the chat column's ask box is the app's own Composer, whose hooks read through react-query
const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })

const settle = async () => {
  await act(async () => {
    await new Promise((r) => setTimeout(r, 5))
  })
}

const open = async (tableId: string) => {
  await act(async () => {
    root.render(
      createElement(
        QueryClientProvider,
        { client },
        createElement(
          MemoryRouter,
          { initialEntries: [`/review-tables/${tableId}`] },
          createElement(Routes, null, createElement(Route, { path: '/review-tables/:tableId', element: createElement(ReviewTablePage) })),
        ),
      ),
    )
  })
  await settle()
}

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})

afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('the review table placeholder', () => {
  it('shows a table the person is not on as no-access, with none of its name', async () => {
    // rt-northwind is roger's; Matt has no role on it
    await open('rt-northwind')
    expect(host.textContent).toContain("You don't have access to this review table. Ask its owner to share it.")
    expect(host.textContent).not.toContain('Northwind')
  })

  it('says the table was deleted for a table that is gone', async () => {
    await open('rt-not-here')
    expect(host.textContent).toContain('This review table was deleted.')
  })

  it('names a table the person may see, with its count and no ticket id', async () => {
    await open('rt-supplier')
    expect(host.textContent).toContain('Supplier renewals: next two quarters')
    expect(host.textContent).toContain('11 documents')
    expect(host.textContent).not.toContain('LB-1988')
  })
})
