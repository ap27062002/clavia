// @vitest-environment happy-dom
// Settings › Skills, a save or delete whose call never lands (LB-1241, LB-1242): the browser rejects with its own
// words ("Failed to fetch"); the dialog keeps the skill and shows its own sentence instead
// (skill.delete-skill, skill.edit-skill). Only the reads and the action are mocked.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const action = vi.fn()

vi.mock('@/data/skills', async (real) => ({
  ...(await real<typeof import('@/data/skills')>()),
  useSkills: function UseSkills() {
    return {
      skills: [
        { id: 's1', name: 'NDA review', description: 'Checks an NDA', body: 'Body', markdown: '---\nname: NDA review\ndescription: Checks an NDA\n---\nBody', updatedAt: Date.now(), mine: true },
      ],
      loading: false,
      error: null,
    }
  },
  useSkillAction: function UseSkillAction() {
    return action
  },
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
const flush = () => act(async () => { await Promise.resolve() })
const alertText = () => document.querySelector('[role="alert"]')?.textContent

describe('Settings › Skills: a call that never lands shows the dialog sentence, not the browser words', () => {
  it('delete: "The skill was not deleted. Try again." stays in the question', async () => {
    action.mockRejectedValue(new TypeError('Failed to fetch'))
    click(document.querySelector('button[aria-label="Actions for NDA review"]'))
    click(button('Delete'))
    click(document.querySelector('.sk-confirm .sk-danger'))
    await flush()
    expect(alertText()).toBe('The skill was not deleted. Try again.')
    expect(document.querySelector('.sk-confirm .sm-error')).not.toBeNull()
  })

  it('save: "The skill was not saved. Try again." under the editor, with the text kept', async () => {
    action.mockRejectedValue(new TypeError('Failed to fetch'))
    click(document.querySelector('button.sk-name'))
    click(document.querySelector('button[aria-label="Code"]'))
    const box = document.querySelector<HTMLTextAreaElement>('textarea[aria-label="SKILL.md"]')!
    act(() => {
      const set = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!
      set.call(box, `${box.value} more`)
      box.dispatchEvent(new Event('input', { bubbles: true }))
    })
    click(button('Save'))
    await flush()
    expect(alertText()).toBe('The skill was not saved. Try again.')
    expect(document.querySelector<HTMLTextAreaElement>('textarea[aria-label="SKILL.md"]')?.value).toContain('more')
  })

  it('an emptied description line is refused before the call, with the text kept (LB-1315)', async () => {
    click(document.querySelector('button.sk-name'))
    click(document.querySelector('button[aria-label="Code"]'))
    const box = document.querySelector<HTMLTextAreaElement>('textarea[aria-label="SKILL.md"]')!
    act(() => {
      const set = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!
      set.call(box, box.value.replace('description: Checks an NDA', 'description: ""'))
      box.dispatchEvent(new Event('input', { bubbles: true }))
    })
    click(button('Save'))
    await flush()
    expect(alertText()).toBe('A skill needs a description. Nothing was saved.')
    expect(action).not.toHaveBeenCalled()
    expect(document.querySelector<HTMLTextAreaElement>('textarea[aria-label="SKILL.md"]')?.value).toContain('description: ""')
  })

  it('a refusal that landed still shows its own words', async () => {
    action.mockRejectedValue(new Error('That skill is gone. It may have been deleted. Nothing was deleted.'))
    click(document.querySelector('button[aria-label="Actions for NDA review"]'))
    click(button('Delete'))
    click(document.querySelector('.sk-confirm .sk-danger'))
    await flush()
    expect(alertText()).toBe('That skill is gone. It may have been deleted. Nothing was deleted.')
  })
})
