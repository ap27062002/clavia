// @vitest-environment happy-dom
// Settings › Templates on screen (LB-1450, LB-1451, LB-1545; legal-intake-settings.set-template-edit-mode): the mode
// is the settings row's, a pick is Legal Intake | Save Settings `templateEditMode`, and after it the store and every
// Templates read follow. The reads and the save are faked; nothing reaches a tenant.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import type { OrganizationStatus } from '@/data/connectors'
import { TEMPLATE_READS } from '@/data/templateCall'

const row = vi.fn<() => { data: { templateEditMode?: unknown }[] | undefined; loading: boolean }>()
const org = vi.fn<() => { loading: boolean; failed: boolean; answer: OrganizationStatus | undefined }>()
const me = vi.fn<() => { admin: boolean }>()
const save = vi.fn<(field: string, value: string) => Promise<void>>()

vi.mock('@/data/intakeRecords', () => ({ useIntakeSettings: () => row() }))
vi.mock('@/data/organizationConnections', () => ({ useOrganizationConnections: () => org() }))
vi.mock('@/data/signedInUser', () => ({ useSignedInUser: () => me() }))
vi.mock('@/data/members', () => ({ isLegalAdmin: (u: { admin: boolean }) => u.admin }))
vi.mock('@/data/saveSettings', () => ({ useSaveSettingsField: () => save }))

const { default: TemplateEditModeSection } = await import('./TemplateEditModeSection')

const CONNECTED = { loading: false, failed: false, answer: { success: true, sharepoint: true } }
let root: Root
let host: HTMLElement
let client: QueryClient

beforeEach(() => {
  useTemplateStore.getState().reset()
  row.mockReturnValue({ data: [{ templateEditMode: 'clavia' }], loading: false })
  org.mockReturnValue(CONNECTED)
  me.mockReturnValue({ admin: true })
  save.mockReset().mockResolvedValue(undefined)
  client = new QueryClient()
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})
afterEach(() => {
  act(() => root.unmount())
  host.remove()
})

const render = () => act(() => root.render(createElement(QueryClientProvider, { client }, createElement(TemplateEditModeSection))))
const radios = () => [...host.querySelectorAll<HTMLButtonElement>('[role="radio"]')]
const shown = () => radios().map((r) => [r.textContent, r.disabled, r.getAttribute('aria-checked')])
const click = (i: number) => act(async () => radios()[i]!.click())

describe('Settings › Templates (legal-intake-settings.set-template-edit-mode)', () => {
  it('x.a-lawyer-sees-it-greyed: someone not a Legal Admin sees the row’s mode, greyed, and a click sends nothing', async () => {
    me.mockReturnValue({ admin: false })
    row.mockReturnValue({ data: [{ templateEditMode: 'word' }], loading: false })
    render()
    expect(shown()).toEqual([
      ['Edit in Word', true, 'true'],
      ['Edit in Clavia', true, 'false'],
    ])
    await click(1)
    expect(save).not.toHaveBeenCalled()
  })

  it('x.ana-picks-word: saved at once through Save Settings; the store and every Templates read follow', async () => {
    const invalidate = vi.spyOn(client, 'invalidateQueries')
    render()
    await click(0)
    expect(save).toHaveBeenCalledWith('templateEditMode', 'word')
    expect(useTemplateStore.getState().settings.templateEditMode).toBe('word')
    expect(invalidate).toHaveBeenCalledWith({ queryKey: [TEMPLATE_READS] })
  })

  it('shows the pick while it saves, with both greyed', async () => {
    let done!: () => void
    save.mockReturnValue(new Promise<void>((r) => (done = r)))
    render()
    await click(0)
    expect(shown()).toEqual([
      ['Edit in Word', true, 'true'],
      ['Edit in Clavia', true, 'false'],
    ])
    await act(async () => done())
    expect(radios().every((r) => !r.disabled)).toBe(true)
  })

  it('picking the mode already set saves nothing', async () => {
    render()
    await click(1)
    expect(save).not.toHaveBeenCalled()
  })

  it('x.nobody-set-it: an empty row shows Edit in Clavia picked', () => {
    row.mockReturnValue({ data: [{}], loading: false })
    render()
    expect(radios()[1]!.getAttribute('aria-checked')).toBe('true')
  })

  it('x.no-sharepoint-no-word-mode: Edit in Word greyed with "Connect SharePoint first"; Clavia stays pickable', async () => {
    org.mockReturnValue({ loading: false, failed: false, answer: { success: true, sharepoint: false } })
    row.mockReturnValue({ data: [{ templateEditMode: 'word' }], loading: false })
    render()
    expect(radios()[0]!.disabled).toBe(true)
    expect(radios()[0]!.title).toBe('Connect SharePoint first')
    // a Word mode already set stays picked while the connection is down (dec.2026-11-30)
    expect(radios()[0]!.getAttribute('aria-checked')).toBe('true')
    expect(host.textContent).toContain('Connect SharePoint first')
    await click(1)
    expect(save).toHaveBeenCalledWith('templateEditMode', 'clavia')
  })

  it('x.the-save-fails: the mode set shows picked again, with "The setting was not saved."', async () => {
    save.mockRejectedValue(new Error('Request failed with status code 500'))
    render()
    await click(0)
    expect(radios()[1]!.getAttribute('aria-checked')).toBe('true')
    expect(host.querySelector('[role="alert"]')?.textContent).toBe('The setting was not saved.')
    expect(useTemplateStore.getState().settings.templateEditMode).toBe('clavia')
  })

  it('a server refusal shows its own words', async () => {
    save.mockRejectedValue(Object.assign(new Error('x'), { result: { success: false, message: 'Connect SharePoint first' } }))
    render()
    await click(0)
    expect(host.querySelector('[role="alert"]')?.textContent).toBe('Connect SharePoint first')
  })

  it('while the row is read, a ring stands in for the choice', () => {
    row.mockReturnValue({ data: undefined, loading: true })
    render()
    expect(radios()).toHaveLength(0)
    expect(host.textContent).toContain('Loading…')
  })
})
