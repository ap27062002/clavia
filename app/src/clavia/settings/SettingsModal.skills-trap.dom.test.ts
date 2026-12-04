// @vitest-environment happy-dom
// A window opened over Settings keeps Tab too (LB-1408, the standard window keys of LB-1331). The Skills
// windows are portaled outside .sm-win, so without a trap of their own the Settings window answered their
// Tab and threw the focus back to the Settings side nav. Renders Settings on Skills, opens the skill
// editor, and proves Tab from its last control stays inside the editor.
// Only the reads behind the two windows are mocked.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const MARKDOWN = '---\nname: NDA review\ndescription: Checks an NDA\n---\nBody'

vi.mock('@/data/skills', async (real) => ({
  ...(await real<typeof import('@/data/skills')>()),
  useSkills: () => ({
    skills: [
      { id: 's1', name: 'NDA review', description: 'Checks an NDA', body: 'Body', markdown: MARKDOWN, updatedAt: Date.now(), mine: true },
    ],
    loading: false,
    error: null,
  }),
  useSkillAction: () => vi.fn(),
}))
vi.mock('@/data/intakeRecords', () => ({
  useCompanyName: () => ({ name: 'Lumen Legal', loading: false }),
  useIntakeSettings: () => ({ data: [], loading: false }),
}))
vi.mock('@/data/userProfile', () => ({
  useUserProfile: () => ({ profile: { fullName: 'Ada Lovelace', alias: 'Ada', instructions: '' }, loading: false }),
  useSaveProfileField: () => () => Promise.resolve(),
}))
vi.mock('@/data/saveSettings', () => ({ useSaveSettingsField: () => () => Promise.resolve() }))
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
const click = (el: Element | null | undefined) => act(() => (el as HTMLElement).click())
const tab = (shift = false) =>
  act(() => void document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: shift, bubbles: true, cancelable: true })))
const editor = () => document.querySelector<HTMLElement>('.pb-dlg.sk-editor')

describe('a window over Settings keeps Tab (LB-1408)', () => {
  it('Tab inside the skill editor stays inside it, and never reaches the Settings side nav', () => {
    act(() => useSettingsModal.getState().open('skills'))
    render()
    click(document.querySelector('button.sk-name'))
    const box = editor()
    expect(box).not.toBeNull()

    const stops = [...box!.querySelectorAll<HTMLElement>('button:not([disabled]), textarea')]
    const last = stops[stops.length - 1]!
    last.focus()
    tab()
    expect(box!.contains(document.activeElement)).toBe(true)
    expect(document.activeElement?.closest('.sm-nav')).toBeNull()
  })

  it('Shift+Tab inside the skill editor stays inside it too', () => {
    act(() => useSettingsModal.getState().open('skills'))
    render()
    click(document.querySelector('button.sk-name'))
    const box = editor()
    const first = box!.querySelector<HTMLElement>('button[aria-label="Back to skills"]')!
    first.focus()
    tab(true)
    expect(box!.contains(document.activeElement)).toBe(true)
    expect(document.activeElement?.closest('.sm-nav')).toBeNull()
  })

  it('the first Tab in Create a skill stays in the dialog, never on the Settings side nav', () => {
    act(() => useSettingsModal.getState().open('skills'))
    render()
    click(document.querySelector('button[aria-label="Search skills"]'))
    click(document.querySelector('button[aria-haspopup="menu"]'))
    click([...document.querySelectorAll('button[role="menuitem"]')].find((b) => b.textContent?.includes('Create Skill Manually')))
    const create = document.querySelector<HTMLElement>('.pb-dlg.sk-create')
    expect(create).not.toBeNull()

    tab()
    expect(create!.contains(document.activeElement)).toBe(true)
    expect(document.activeElement?.closest('.sm-nav')).toBeNull()
  })
})
