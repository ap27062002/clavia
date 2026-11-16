// @vitest-environment happy-dom
// Email with Outlook without an Outlook connection of the person's own
// (legal-email.create.r.off-without-an-own-outlook-connection, dec.2026-11-17.outlook-not-connected-snackbar):
// the button stays on, a click shows the snackbar Outlook isn't connected. and no modal, and its
// Connect opens Settings › Connectors on Outlook's row. Only the connection read and the toast are mocked.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { OwnConnectionState } from '@/data/ownConnection'

const own = vi.fn<() => OwnConnectionState>()
const toast = vi.fn()
vi.mock('@/clavia/shared/useOwnConnection', () => ({ useOwnConnection: () => ({ own: own(), connect: () => undefined }) }))
vi.mock('sonner', () => ({ toast: (...a: unknown[]) => toast(...a) }))

const { useEmailOutlookButton, OUTLOOK_NOT_CONNECTED_TOAST_ID } = await import('./useEmailOutlookButton')
const { useSettingsModal } = await import('@/clavia/settings/settingsStore')

let root: Root
let host: HTMLElement
const openModal = vi.fn()

// the button as both screens draw it: Tip label, disabled and onClick from the hook
const Button = () => {
  const b = useEmailOutlookButton(true, openModal)
  return createElement('button', { type: 'button', 'aria-label': 'Email with Outlook', title: b.tip, disabled: b.disabled, onClick: b.onClick })
}
const button = () => host.querySelector('button[aria-label="Email with Outlook"]') as HTMLButtonElement
const render = () => act(() => root.render(createElement(Button)))

beforeEach(() => {
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  useSettingsModal.getState().close()
  openModal.mockReset()
  toast.mockReset()
})
afterEach(() => {
  act(() => root.unmount())
  host.remove()
})

describe('Email with Outlook with no Outlook connection of the person’s own', () => {
  it('is on and looks normal; a click shows the snackbar with Connect and opens no modal', () => {
    own.mockReturnValue('none')
    render()
    expect(button().disabled).toBe(false)
    expect(button().title).toBe('Email with Outlook')
    act(() => button().click())
    expect(openModal).not.toHaveBeenCalled()
    expect(toast).toHaveBeenCalledTimes(1)
    const [text, opts] = toast.mock.calls[0] as [string, { id: string; action: { label: string; onClick: () => void } }]
    expect(text).toBe('Outlook isn’t connected.')
    expect(opts.id).toBe(OUTLOOK_NOT_CONNECTED_TOAST_ID)
    expect(opts.action.label).toBe('Connect')
    expect(useSettingsModal.getState().tab).toBeNull()
    act(() => opts.action.onClick())
    expect(useSettingsModal.getState()).toMatchObject({ tab: 'connectors', row: 'outlook' })
    expect(openModal).not.toHaveBeenCalled()
  })

  it('a second click shows the same one snackbar, never a pile', () => {
    own.mockReturnValue('none')
    render()
    act(() => button().click())
    act(() => button().click())
    const ids = toast.mock.calls.map((c) => (c[1] as { id: string }).id)
    expect(new Set(ids).size).toBe(1)
  })

  it('once the connection is found, the next click opens the modal and shows no snackbar', () => {
    own.mockReturnValue('none')
    render()
    own.mockReturnValue('found')
    render()
    act(() => button().click())
    expect(openModal).toHaveBeenCalledTimes(1)
    expect(toast).not.toHaveBeenCalled()
  })

  it('while it is read, and when it could not be read, the button stays off with its reason', () => {
    own.mockReturnValue('loading')
    render()
    expect(button().disabled).toBe(true)
    expect(button().title).toBe('Checking your Outlook connection…')
    own.mockReturnValue('failed')
    render()
    expect(button().disabled).toBe(true)
    expect(button().title).toBe('Couldn’t check your Outlook connection. Try again later.')
  })
})
