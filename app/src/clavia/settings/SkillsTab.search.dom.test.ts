// @vitest-environment happy-dom
// Settings › Skills search (screen.settings.skills-search, LB-1407): "Escape empties the box". The Settings
// modal listens for Escape on the window before the box sees it, so the box holding words and the focus
// claims that Escape; an empty box, or the focus elsewhere, lets Escape close Settings. Only the reads are mocked.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/data/skills', async (real) => ({
  ...(await real<typeof import('@/data/skills')>()),
  useSkills: () => ({
    skills: [
      { id: 's1', name: 'NDA review', description: 'Checks an NDA', body: '', markdown: '', updatedAt: Date.now(), mine: true },
      { id: 's2', name: 'Lease notes', description: 'Reads a lease', body: '', markdown: '', updatedAt: Date.now(), mine: true },
    ],
    loading: false,
    error: null,
  }),
  useSkillAction: () => vi.fn(),
}))

const { SkillsTab } = await import('./SkillsTab')
const { default: ClaviaDialog } = await import('@/clavia/shared/ClaviaDialog')

let root: Root
let host: HTMLElement
const onClose = vi.fn()

beforeEach(() => {
  vi.useFakeTimers()
  onClose.mockReset()
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  act(() =>
    root.render(createElement(ClaviaDialog, { label: 'Settings', className: 'sm-dlg', onClose }, () => createElement(SkillsTab))),
  )
})
afterEach(() => {
  act(() => root.unmount())
  host.remove()
  vi.useRealTimers()
})

const rows = () => document.querySelectorAll('.sm-skills tbody tr').length
const box = () => document.querySelector<HTMLInputElement>('input[aria-label="Search skills"]')
const escape = () =>
  act(() => {
    ;(document.activeElement ?? document.body).dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    vi.advanceTimersByTime(200)
  })
const typeInBox = (words: string) =>
  act(() => {
    const input = box()!
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
    set.call(input, words)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
const openBox = () => act(() => document.querySelector<HTMLButtonElement>('button[aria-label="Search skills"]')!.click())

describe('Settings › Skills search: Escape (screen.settings.skills-search)', () => {
  it('Escape in a box holding words empties it, shows every row again and keeps Settings open', () => {
    const before = rows()
    openBox()
    expect(document.activeElement).toBe(box())
    typeInBox('zzqx')
    expect(document.body.textContent).toContain('No skills match your search')

    escape()
    expect(onClose).not.toHaveBeenCalled()
    expect(box()?.value).toBe('')
    expect(rows()).toBe(before)
  })

  it('the next Escape, with the box empty, closes Settings', () => {
    openBox()
    typeInBox('nda')
    escape()
    escape()
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('words in the box but the focus elsewhere: Escape closes Settings', () => {
    openBox()
    typeInBox('nda')
    act(() => box()!.blur())
    escape()
    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
