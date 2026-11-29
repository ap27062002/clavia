// @vitest-environment happy-dom
// LB-1152: a playbook's chat had no way back to the playbook once its canvas was closed. The
// header now takes an optional quick link and draws it as the main chat's header does (LB-229):
// an icon button whose aria-label is `Open <name>`, opening beside the chat. No quick link, and
// no control is drawn (the assistant chat mounts the same shared header).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@unifyapps/app-builder-sdk/copilot', () => ({ useCopilotStatus: () => ({ chatId: 'e_case_1', isGenerating: false }) }))
vi.mock('sonner', () => ({ toast: () => undefined }))
vi.mock('@/clavia/chat/PopMenu', () => ({ default: () => null, MI: () => null }))
vi.mock('@/clavia/chat/RenameChatDialog', () => ({ default: () => null }))
vi.mock('@/clavia/chat/ShareChat', () => ({ ShareButton: () => null }))
vi.mock('@/clavia/chat/ChatComments', () => ({ CommentsButton: () => null, ChatCommentsPanel: () => null }))
vi.mock('@/data/chatShare', () => ({
  hideConversationWhile: () => false,
  useCaseAccess: () => ({ loading: false, denied: false, ownerId: 'u1', canSend: true, canEdit: true, canDelete: true, canComment: true, canShare: true }),
}))
vi.mock('@/clavia/chat/caseControls', () => ({
  useCaseControls: () => ({
    caseId: 'e_case_1',
    title: 'Mutual NDA',
    pinned: false,
    can: { canEdit: true, canDelete: true, canComment: true, canShare: true, canSend: true },
    togglePin: () => undefined,
    rename: () => undefined,
    askDelete: () => undefined,
    ownerId: 'u1',
    denied: false,
    gone: false,
    reading: false,
    loading: false,
    dialog: null,
  }),
}))

const { default: CaseChatHeader } = await import('./CaseChatHeader')

let root: Root
let host: HTMLElement

async function render(props: Record<string, unknown>) {
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(createElement(MemoryRouter, { initialEntries: ['/chat'] }, createElement(CaseChatHeader, { onCanSend: () => undefined, ...props })))
  })
}

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('CaseChatHeader quick link (LB-1152)', () => {
  it('draws Open <the name> and calls open when pressed', async () => {
    const open = vi.fn()
    await render({ quickLink: { name: 'Mutual NDA Playbook', open } })
    const button = host.querySelector<HTMLButtonElement>('button[aria-label="Open Mutual NDA Playbook"]')
    expect(button).not.toBeNull()
    expect(button?.getAttribute('title')).toBe('Mutual NDA Playbook')
    await act(async () => button?.click())
    expect(open).toHaveBeenCalledTimes(1)
  })

  it('draws nothing for a chat with no quick link, as the assistant chat mounts it', async () => {
    await render({})
    expect([...host.querySelectorAll('button')].some((b) => b.getAttribute('aria-label')?.startsWith('Open '))).toBe(false)
  })
})
