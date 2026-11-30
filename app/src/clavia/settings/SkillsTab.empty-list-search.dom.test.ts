// @vitest-environment happy-dom
// Settings › Skills search with no skills at all (screen.settings.skills-search, LB-1303): a person whose list
// is empty and who types a search reads "No skills match your search", not "No skills yet" — the search's own
// words, not the list's empty line. Only the reads are mocked.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/data/skills', async (real) => ({
  ...(await real<typeof import('@/data/skills')>()),
  useSkills: () => ({ skills: [], loading: false, error: null }),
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

const box = () => document.querySelector<HTMLInputElement>('input[aria-label="Search skills"]')
const openBox = () => act(() => document.querySelector<HTMLButtonElement>('button[aria-label="Search skills"]')!.click())
const typeInBox = (words: string) =>
  act(() => {
    const input = box()!
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
    set.call(input, words)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })

describe('Settings › Skills search on a list with no skills (screen.settings.skills-search)', () => {
  it('with the box empty the table says No skills yet', () => {
    expect(document.body.textContent).toContain('No skills yet')
    expect(document.body.textContent).not.toContain('No skills match your search')
  })

  it('a typed search says No skills match your search, and no longer No skills yet', () => {
    openBox()
    typeInBox('zzqx-no-such-skill-41')
    expect(document.body.textContent).toContain('No skills match your search')
    expect(document.body.textContent).not.toContain('No skills yet')
  })
})
