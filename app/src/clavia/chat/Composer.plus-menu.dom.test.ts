// @vitest-environment happy-dom
// The Add menu's rows where an agent answers (screen.composer.upload-file): the first row reads
// "Upload files" over the file picker (dec.2026-11-29.the-add-menu-holds-the-pms-list, Atlas
// LB-1218). Only the menus' and the platform's reads are mocked; the rows are the real ones.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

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

vi.mock('@/data/composerPlatform', () => ({
  useAgentStandardTools: () => undefined,
  useAgentSkills: () => ({ data: undefined, isLoading: false }),
}))

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  return {
    ...actual,
    useRepositoryDownload: () => ({ run: async () => ({ ok: false, forbidden: false, deleted: false, error: '' }), downloading: false }),
  }
})

vi.mock('@/clavia/chat/tagSources', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/clavia/chat/tagSources')>()
  return { ...actual, useTagSources: () => ({ people: [], kinds: [], loading: false }) }
})

const { default: Composer } = await import('./Composer')

let root: Root
let host: HTMLElement

beforeEach(() => {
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

describe('the composer + menu, where an agent answers', () => {
  it('draws Upload files as its first row', async () => {
    await act(async () => {
      root.render(
        createElement(Composer, {
          ariaLabel: 'Write a message',
          placeholder: 'Write a message…',
          copilot: { agentId: 'agent-1' },
          onSend: () => undefined,
        }),
      )
    })
    const plus = document.querySelector<HTMLButtonElement>('button[aria-label="Add attachments"]')
    expect(plus).not.toBeNull()
    await act(async () => plus!.click())
    const menu = document.querySelector('.plusmenu')
    expect(menu?.hasAttribute('hidden')).toBe(false)
    const rows = [...menu!.querySelectorAll('button')].map((b) => b.textContent)
    expect(rows[0]).toBe('Upload files')
  })
})
