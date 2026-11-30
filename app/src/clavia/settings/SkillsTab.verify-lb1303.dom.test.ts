// @vitest-environment happy-dom
// Verify tier for LB-1303, against the book rows screen.settings.skills-search and screen.settings.skills-list
// and the proof row proof.skills-search-no-match-on-an-empty-list:
// with NO skills at all, the empty cell says "No skills yet" while the search box is empty, and says
// "No skills match your search" (never "No skills yet") once the box holds words; Escape empties the box and
// the list's own line comes back. Only the reads are mocked.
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

/** The tab's own text, so "nowhere in the tab" means what it says. */
const tabText = () => document.querySelector('.sm-skills')?.textContent ?? ''
/** The count beside the Skills title. */
const count = () => document.querySelector('.sm-skills .sm-count')?.textContent ?? ''
const emptyLine = () => document.querySelector('.sm-skills tbody tr .sm-table-empty')?.textContent?.trim() ?? null
const skillRows = () => document.querySelectorAll('.sm-skills tbody tr.sk-row').length
const box = () => document.querySelector<HTMLInputElement>('input[aria-label="Search skills"]')
const openBox = () => act(() => document.querySelector<HTMLButtonElement>('button[aria-label="Search skills"]')!.click())
const typeInBox = (words: string) =>
  act(() => {
    const input = box()!
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
    set.call(input, words)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
const escape = () =>
  act(() => {
    ;(document.activeElement ?? document.body).dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    vi.advanceTimersByTime(200)
  })

describe('Settings › Skills search on a list with no skills at all (LB-1303)', () => {
  it('empty box: the table body holds one line "No skills yet", no skill row, and the count reads 0 (screen.settings.skills-list)', () => {
    expect(emptyLine()).toBe('No skills yet')
    expect(skillRows()).toBe(0)
    expect(count()).toBe('0')
    expect(tabText()).not.toContain('No skills match your search')
  })

  it('a typed search that matches nothing: the body reads "No skills match your search", "No skills yet" is drawn nowhere, and the count is unchanged (screen.settings.skills-search, proof.skills-search-no-match-on-an-empty-list)', () => {
    const before = count()
    openBox()
    typeInBox('zzqx-no-such-skill-41')
    expect(emptyLine()).toBe('No skills match your search')
    expect(tabText()).not.toContain('No skills yet')
    expect(skillRows()).toBe(0)
    expect(count()).toBe(before)
  })

  it('Escape empties the box and the list\u2019s own line comes back (screen.settings.skills-search, proof.skills-search-no-match-on-an-empty-list)', () => {
    openBox()
    typeInBox('zzqx-no-such-skill-41')
    expect(emptyLine()).toBe('No skills match your search')
    escape()
    expect(onClose).not.toHaveBeenCalled()
    expect(box()?.value).toBe('')
    expect(emptyLine()).toBe('No skills yet')
    expect(tabText()).not.toContain('No skills match your search')
  })
})
