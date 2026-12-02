// @vitest-environment happy-dom
// A second press on the conversation's name closes its name menu (Atlas LB-1329,
// chat-thread.r.the-name-menu-closes-on-a-second-press): the name's own handler used to set the menu
// unconditionally, and it stops the click's propagation, so PopMenu's outside-press listener never
// hears it. The handler now closes the menu it opened. The first press opens it, the second closes
// it, the third opens it again, and Escape still closes it.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@unifyapps/app-builder-sdk/copilot', () => ({ useCopilotStatus: () => ({ chatId: 'e_case_1', isGenerating: false }) }))
vi.mock('sonner', () => ({ toast: () => undefined }))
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

async function render() {
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(createElement(MemoryRouter, { initialEntries: ['/chat'] }, createElement(CaseChatHeader, { onCanSend: () => undefined })))
  })
}

/** The press the browser sends for a click on a button: pointerdown, then click. */
async function press(el: HTMLElement) {
  await act(async () => {
    el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true }))
    el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
  })
  // PopMenu's plain click listener is added on the next tick, so a press right after opening is
  // only heard once that tick has passed
  await act(async () => {
    await new Promise((r) => setTimeout(r, 5))
  })
}

const menus = () => document.querySelectorAll('[role="menu"]').length

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('CaseChatHeader name menu (LB-1329)', () => {
  it('opens on the first press, closes on the second and opens again on the third', async () => {
    await render()
    const name = host.querySelector<HTMLButtonElement>('button.thread-title')
    expect(name).not.toBeNull()

    expect(menus()).toBe(0)
    await press(name!)
    expect(menus()).toBe(1)
    await press(name!)
    expect(menus()).toBe(0)
    await press(name!)
    expect(menus()).toBe(1)
  })

  it('still closes on Escape', async () => {
    await render()
    const name = host.querySelector<HTMLButtonElement>('button.thread-title')!
    await press(name)
    expect(menus()).toBe(1)
    await act(async () => {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
    })
    expect(menus()).toBe(0)
  })
})
