// @vitest-environment happy-dom
// The Settings window's own keys (LB-1408, the standard window keys of LB-1331): Tab goes round the
// window's own controls and never out into the page body — after the last box on General it comes
// back to the first control — and Escape still closes the window (screen.settings.k.keyboard).
// The last box is Instructions for Clavia; the turned-off Company name box is never a Tab stop
// (screen.settings.general-company-name). Only the reads behind General are mocked.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/data/intakeRecords', () => ({
  useCompanyName: () => ({ name: 'Lumen Legal', loading: false }),
  useIntakeSettings: () => ({ data: [], loading: false }),
}))
vi.mock('@/data/userProfile', () => ({
  useUserProfile: () => ({ profile: { fullName: 'Ada Lovelace', alias: 'Ada', instructions: '' }, loading: false }),
  useSaveProfileField: () => () => Promise.resolve(),
}))
vi.mock('@/data/saveSettings', () => ({ useSaveSettingsField: () => () => Promise.resolve() }))
// a lawyer: not a legal admin, so the Company name box is greyed and disabled
vi.mock('@/data/members', () => ({ isLegalAdmin: () => false }))
vi.mock('@/data/signedInUser', () => ({ useSignedInUser: () => ({ userId: '7', roleIds: [] }) }))
vi.mock('@/clavia/templates/settings/TemplateEditModeSection', () => ({ default: () => null }))

const { default: SettingsModal } = await import('./SettingsModal')
const { useSettingsModal } = await import('./settingsStore')

let root: Root
let host: HTMLElement
beforeEach(() => {
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
  useSettingsModal.getState().close()
})
afterEach(() => {
  act(() => root.unmount())
  document.body.innerHTML = ''
  useSettingsModal.getState().close()
})

const render = () => act(() => root.render(createElement(SettingsModal, { name: 'Ada Lovelace' })))
const win = () => document.querySelector<HTMLElement>('.pb-dlg.sm-dlg')!
const tab = (shift = false) =>
  act(() => void document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: shift, bubbles: true, cancelable: true })))

describe('Settings window keys (screen.settings.k.keyboard, LB-1408)', () => {
  it('the General boxes take Tab in order and the turned-off Company name box is not a stop', () => {
    act(() => useSettingsModal.getState().open('general'))
    render()

    const boxes = [...win().querySelectorAll<HTMLElement>('input, textarea')]
    expect(boxes.filter((el) => !(el as HTMLInputElement).disabled).map((el) => el.id)).toEqual(['sm-full-name', 'sm-call-me', 'sm-notes'])
    expect(win().querySelector<HTMLInputElement>('#sm-company')!.disabled).toBe(true)
  })

  it('Tab past the last box stays inside the window and comes back to its first control', () => {
    act(() => useSettingsModal.getState().open('general'))
    render()

    const notes = win().querySelector<HTMLElement>('#sm-notes')!
    notes.focus()
    expect(document.activeElement).toBe(notes)
    tab()
    expect(win().contains(document.activeElement)).toBe(true)
    expect(document.activeElement).toBe(win().querySelector('.sm-nav-i'))
  })

  it('the window opened from the app traps Tab too (it is mounted closed, then opened)', () => {
    // the app mounts SettingsModal while Settings is closed, so the window's own box appears on a
    // later render — the trap must still be installed when it does (LB-1408)
    render()
    act(() => useSettingsModal.getState().open('general'))

    const notes = win().querySelector<HTMLElement>('#sm-notes')!
    notes.focus()
    tab()
    expect(win().contains(document.activeElement)).toBe(true)
    expect(document.activeElement).toBe(win().querySelector('.sm-nav-i'))
  })

  it('Shift+Tab off the first control stays inside too', () => {
    act(() => useSettingsModal.getState().open('general'))
    render()

    const first = win().querySelector<HTMLElement>('.sm-nav-i')!
    first.focus()
    tab(true)
    expect(win().contains(document.activeElement)).toBe(true)
    expect(document.activeElement).toBe(win().querySelector('#sm-notes'))
  })

  it('Escape closes the window', async () => {
    act(() => useSettingsModal.getState().open('general'))
    render()
    expect(document.querySelector('.pb-dlg.sm-dlg')).not.toBeNull()

    await act(async () => {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
      await new Promise((r) => setTimeout(r, 250))
    })
    expect(useSettingsModal.getState().tab).toBeNull()
  })
})
