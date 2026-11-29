// @vitest-environment happy-dom
// Settings › Skills, Create a skill: the name and description boxes show "100 of 100" once the text nears
// their limit, tied to the box with aria-describedby, so a person sees the limit before the text stops
// (skill.create-skill.r.length-limits, screen.settings.skills-create-submit, LB-1379). Only the reads are mocked.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const action = vi.fn()

vi.mock('@/data/skills', async (real) => ({
  ...(await real<typeof import('@/data/skills')>()),
  useSkills: () => ({ skills: [], loading: false, error: null }),
  useSkillAction: () => action,
}))

const { SkillsTab } = await import('./SkillsTab')

let root: Root
let host: HTMLElement

beforeEach(() => {
  action.mockReset()
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  act(() => root.render(createElement(SkillsTab)))
})
afterEach(() => {
  act(() => root.unmount())
  host.remove()
})

const click = (el: Element | null | undefined) => act(() => (el as HTMLElement).click())
const button = (words: string) => [...document.querySelectorAll('button')].find((b) => b.textContent?.trim() === words)
const menuItem = (words: string) => [...document.querySelectorAll('[role="menuitem"]')].find((b) => b.textContent?.includes(words))
const openCreate = () => {
  click(button('Add Skill'))
  click(menuItem('Create Skill Manually'))
}
const typeIn = (el: HTMLInputElement | HTMLTextAreaElement, words: string) => {
  act(() => {
    const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype
    Object.getOwnPropertyDescriptor(proto, 'value')!.set!.call(el, words)
    el.dispatchEvent(new Event('input', { bubbles: true }))
  })
}
const field = <T extends HTMLElement>(id: string) => document.getElementById(id) as T | null
const count = (id: string) => document.getElementById(id)?.textContent ?? null
const describedBy = (el: HTMLElement) => el.getAttribute('aria-describedby')

describe('Settings › Skills: the name and description boxes show their count near the limit', () => {
  it('shows nothing under Skill name at 89 characters, and 90 of 100 from the 90th, tied to the box', () => {
    openCreate()
    const name = field<HTMLInputElement>('sk-name')
    expect(name).not.toBeNull()
    // an empty box shows no count either
    expect(count('sk-name-count')).toBeNull()
    expect(count('sk-description-count')).toBeNull()
    typeIn(name!, 'a'.repeat(89))
    expect(count('sk-name-count')).toBeNull()
    expect(describedBy(name)).toBeNull()

    typeIn(name, 'a'.repeat(90))
    expect(count('sk-name-count')).toBe('90 of 100')
    expect(describedBy(name)).toBe('sk-name-count')

    typeIn(name, 'a'.repeat(100))
    expect(count('sk-name-count')).toBe('100 of 100')
  })

  it('shows nothing under Description at 919 characters, and 920 of 1024 from the 920th, tied to the box', () => {
    openCreate()
    const description = field<HTMLTextAreaElement>('sk-description')!
    typeIn(description, 'b'.repeat(919))
    expect(count('sk-description-count')).toBeNull()
    expect(describedBy(description)).toBeNull()

    typeIn(description, 'b'.repeat(920))
    expect(count('sk-description-count')).toBe('920 of 1024')
    expect(describedBy(description)).toBe('sk-description-count')

    typeIn(description, 'b'.repeat(1024))
    expect(count('sk-description-count')).toBe('1024 of 1024')
  })

  it('keeps the boxes at 100 and 1024 characters', () => {
    openCreate()
    expect(field<HTMLInputElement>('sk-name')!.getAttribute('maxlength')).toBe('100')
    expect(field<HTMLTextAreaElement>('sk-description')!.getAttribute('maxlength')).toBe('1024')
  })

  it('puts the count under its own box, and takes it away when the text goes back below the limit', () => {
    openCreate()
    const name = field<HTMLInputElement>('sk-name')!
    typeIn(name, 'a'.repeat(95))
    const line = field<HTMLSpanElement>('sk-name-count')!
    expect(line.textContent).toBe('95 of 100')
    expect(name.nextElementSibling).toBe(line)
    expect(count('sk-description-count')).toBeNull()

    typeIn(name, 'a'.repeat(89))
    expect(count('sk-name-count')).toBeNull()
    expect(describedBy(name)).toBeNull()
  })

  it('keeps the count under a box when a create is refused and the refusal shows under the boxes', async () => {
    action.mockRejectedValue(new Error('A skill name can be at most 100 characters. Nothing was saved.'))
    openCreate()
    typeIn(field<HTMLInputElement>('sk-name')!, 'a'.repeat(90))
    typeIn(field<HTMLTextAreaElement>('sk-description')!, 'b'.repeat(920))
    click(button('Create skill'))
    await act(async () => {
      await Promise.resolve()
    })
    expect(count('sk-name-count')).toBe('90 of 100')
    expect(count('sk-description-count')).toBe('920 of 1024')
    expect(document.querySelector('[role="alert"]')?.textContent).toBe(
      'A skill name can be at most 100 characters. Nothing was saved.',
    )
  })
})
