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

// the drives are the organization's (dec.2026-12-01.the-drives-are-the-organizations-connections):
// Google Drive connected, OneDrive not, and nothing said of Dropbox
vi.mock('@/data/organizationConnections', () => ({
  useOrganizationConnections: () => ({ loading: false, failed: false, answer: { success: true, googleDrive: true, oneDrive: false } }),
}))
vi.mock('@/data/cloudDrives', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/cloudDrives')>()
  return {
    ...actual,
    useCloudCopyFile: () => async () => ({}),
  }
})

vi.mock('@/data/composerPlatform', () => ({
  useAgentStandardTools: () => undefined,
  useAgentSkills: () => ({ data: undefined, isLoading: false }),
  useAgentCreateTools: () => ({ createDocxOrPdf: true, createPPTX: true, createExcel: true }),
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

// the prompt library reads who is signed in and calls the server: not under test here
vi.mock('@/clavia/chat/prompts/usePromptAccess', () => ({ usePromptAccess: () => ({ allowed: false, me: {} }) }))
vi.mock('@/data/prompts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/prompts')>()
  return { ...actual, useOfferCalls: () => ({ check: async () => false, answer: async () => ({}) }), usePromptList: () => ({ pinned: [], rest: [] }) }
})

// the model picker reads who is signed in and the tenant's models: not under test here
vi.mock('@/data/signedInUser', () => ({ useSignedInUser: () => ({ loading: false, userId: 'u1' }) }))
vi.mock('@/data/chatModels', () => ({ useChatModelPick: () => ({ models: [], loading: false, show: false, pick: 'auto', setPick: () => undefined }) }))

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
    const plus = document.querySelector<HTMLButtonElement>('button[aria-label="Add files"]')
    expect(plus).not.toBeNull()
    await act(async () => plus!.click())
    const menu = document.querySelector('.plusmenu')
    expect(menu?.hasAttribute('hidden')).toBe(false)
    const rows = [...menu!.querySelectorAll('button')].map((b) => b.textContent)
    expect(rows[0]).toBe('Upload files')
  })

  // the four drive rows are off until the connectors are supported: each reads only its own name and
  // none is choosable (dec.2026-12-01.the-drive-rows-are-plain-names-and-off, LB-1735)
  it('lists the four drive rows after SharePoint, each reading only its own name and all disabled', async () => {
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
    await act(async () => document.querySelector<HTMLButtonElement>('button[aria-label="Add files"]')!.click())
    const menu = document.querySelector('.plusmenu')!
    const rows = [...menu.querySelectorAll<HTMLButtonElement>('button')]
    const sp = rows.findIndex((b) => b.textContent === 'SharePoint')
    expect(rows.slice(sp, sp + 4).map((b) => b.textContent)).toEqual(['SharePoint', 'Google Drive', 'OneDrive', 'Dropbox'])
    for (const b of rows.slice(sp, sp + 4)) {
      expect(b.disabled).toBe(true)
      expect(b.getAttribute('aria-haspopup')).toBeNull()
      expect(b.hasAttribute('data-drive')).toBe(false)
    }
    // OneDrive is not connected and Google Drive is, and neither row says Connect nor carries a
    // chevron: no submenu and no picker is reachable from the menu
    expect(menu.querySelector('.cpa-cr')).toBeNull()
    expect(menu.textContent).not.toContain('Connect')
  })
})

// New Chat's Create rows put the box in one Create mode, drawn IN the text line at its start, as the
// "Create image" mode Harshal Kotti gave as the look
// (chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section, LB-1562, LB-1750)
describe('New Chat: a Create row puts the box in its Create mode', () => {
  const onSend = vi.fn()
  const render = async (mini = false) => {
    onSend.mockReset()
    await act(async () => {
      root.render(
        createElement(Composer, {
          ariaLabel: 'Write a message',
          placeholder: 'How can I help you today?',
          copilot: { agentId: 'agent-1' },
          modelPicker: true,
          mini,
          onSend,
        }),
      )
    })
  }
  const create = async (label: string) => {
    // the docked row's + is named Add
    await act(async () => document.querySelector<HTMLButtonElement>('button[aria-label="Add files"], .ask-under button[aria-label="Add"]')!.click())
    const row = [...document.querySelectorAll<HTMLButtonElement>('.plusmenu button[role="menuitem"]')].find((b) => b.textContent === label)!
    await act(async () => row.click())
  }
  const modes = () => [...document.querySelectorAll<HTMLButtonElement>('.ci-mode')]
  const box = () => document.querySelector<HTMLElement>('.ri-box')!

  it('shows the mode in the text line, with its words, its own mark and no chip, and the box hints at it', async () => {
    await render()
    await create('Document')
    expect(modes().map((m) => m.textContent)).toEqual(['Create document'])
    const mode = modes()[0]!
    expect(mode.getAttribute('aria-label')).toBe('Remove Create document')
    // IN the text line at its start, not in the bar: the tag sits before the box, inside .ask, and
    // nothing of the mode is left in .askbar (LB-1750)
    expect(mode.closest('.ci-mode-in')).not.toBeNull()
    expect(mode.closest('.ask')).not.toBeNull()
    expect(document.querySelector('.askbar .ci-mode')).toBeNull()
    expect(document.querySelector('.ask-under .ci-mode')).toBeNull()
    expect(mode.querySelector('.fti svg')).not.toBeNull()
    expect(mode.querySelector('.ci-mode-x')).not.toBeNull()
    expect(document.querySelector('.ctx-chip')).toBeNull()
    expect(box().getAttribute('data-ph')).toBe('Describe the document you want')
  })

  it('holds one mode: another kind replaces it, the same kind keeps it', async () => {
    await render()
    await create('Document')
    await create('Sheet')
    expect(modes().map((m) => m.textContent)).toEqual(['Create sheet'])
    expect(box().getAttribute('data-ph')).toBe('Describe the sheet you want')
    await create('Sheet')
    expect(modes().map((m) => m.textContent)).toEqual(['Create sheet'])
  })

  it('its button takes it off, and the box reads as before', async () => {
    await render()
    await create('Presentation')
    await act(async () => modes()[0]!.click())
    expect(modes()).toEqual([])
    expect(box().getAttribute('data-ph')).toBe('How can I help you today?')
  })

  it('Backspace at the start of an empty box takes it off', async () => {
    await render()
    await create('Sheet')
    await act(async () => {
      box().dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true, cancelable: true }))
    })
    expect(modes()).toEqual([])
  })

  it('sends with its words leading, alone too, and clears after the send', async () => {
    await render()
    await create('Sheet')
    const send = document.querySelector<HTMLButtonElement>('button[aria-label="Send"]')!
    expect(send.disabled).toBe(false)
    await act(async () => send.click())
    expect(onSend.mock.calls[0]?.[0]).toBe('Create sheet')
    // the kind rides on the send as the platform's messageContext.create.type (LB-1750)
    expect(onSend.mock.calls[0]?.[1]).toMatchObject({ create: 'SHEET' })
    expect(modes()).toEqual([])
  })

  it('on the docked box it stands in the text line too, before the words', async () => {
    await render(true)
    await create('Sheet')
    const mode = modes()[0]!
    expect(mode.closest('.ci-mode-in')).not.toBeNull()
    expect(mode.closest('.ask')).not.toBeNull()
    expect(document.querySelector('.ask-under .ci-mode')).toBeNull()
  })

  // the indent moves the line's text without the browser moving a caret that is already there: a pick
  // on an empty box used to leave the caret drawing at the far left, over the tag, until the person
  // typed (LB-1750, Fix A). The pick re-places the caret in the same pass that sets the indent, so
  // the selection is already in the box when the pick returns — not a frame later.
  it('a pick on an empty box leaves the caret inside the box, collapsed, with the indent set', async () => {
    await render()
    await create('Document')
    const inBox = box()
    const ask = document.querySelector<HTMLElement>('.ask')!
    expect(Number.parseFloat(ask.style.getPropertyValue('--ci-mode-i'))).toBeGreaterThan(0)
    const sel = window.getSelection()!
    expect(sel.rangeCount).toBe(1)
    const range = sel.getRangeAt(0)
    expect(range.collapsed).toBe(true)
    expect(inBox.contains(range.startContainer)).toBe(true)
    expect(range.startOffset).toBe((inBox.textContent ?? '').length)
  })
})
