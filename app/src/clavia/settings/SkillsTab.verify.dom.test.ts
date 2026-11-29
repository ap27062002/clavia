// @vitest-environment happy-dom
// Verify tier for LB-1315 (an emptied description line is a mistake, not "no change"), against the book rows
// skill.edit-skill.r.save-rewrites-the-skill, skill.create-skill.r.a-name-and-a-description and
// skill.edit-skill.r.only-the-author-changes-it:
// the happy save writes name, description and body and closes; an emptied description line refuses with
// "A skill needs a description. Nothing was saved." and keeps the editor and the text; a SKILL.md with no
// description line keeps the description the skill already has; a failed call says so and keeps the editor;
// someone else's skill opens read-only with no Save. Only the reads and the action are mocked.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const action = vi.fn()
const skill = vi.hoisted(() => ({ mine: true }))

const MARKDOWN = '---\nname: NDA review\ndescription: Checks an NDA\n---\nBody'

vi.mock('@/data/skills', async (real) => ({
  ...(await real<typeof import('@/data/skills')>()),
  useSkills: function UseSkills() {
    return {
      skills: [
        {
          id: 's1',
          name: 'NDA review',
          description: 'Checks an NDA',
          body: 'Body',
          markdown: MARKDOWN,
          updatedAt: Date.now(),
          mine: skill.mine,
        },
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
  skill.mine = true
  action.mockReset()
  action.mockResolvedValue('s1')
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})
afterEach(() => {
  act(() => root.unmount())
  host.remove()
})

const render = () => act(() => root.render(createElement(SkillsTab)))
const click = (el: Element | null | undefined) => act(() => (el as HTMLElement).click())
const button = (words: string) => [...document.querySelectorAll('button')].find((b) => b.textContent?.trim() === words)
const flush = () => act(async () => { await Promise.resolve() })
/** The dialog fades out over 150 ms before it unmounts. */
const settle = () => act(async () => { await new Promise((r) => setTimeout(r, 200)) })
const alertText = () => document.querySelector('[role="alert"]')?.textContent
const editor = () => document.querySelector<HTMLTextAreaElement>('textarea[aria-label="SKILL.md"]')

/** Opens the code view of the first skill's editor. */
const openCode = () => {
  click(document.querySelector('button.sk-name'))
  click(document.querySelector('button[aria-label="Code"]'))
}

/** Replaces the whole SKILL.md text and fires React's input event. */
const type = (value: string) =>
  act(() => {
    const box = editor()!
    const set = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!
    set.call(box, value)
    box.dispatchEvent(new Event('input', { bubbles: true }))
  })

describe('Settings › Skills: saving an edited SKILL.md (LB-1315)', () => {
  it('happy: Save writes the name, the description and the body, and the editor closes (skill.edit-skill.r.save-rewrites-the-skill)', async () => {
    render()
    openCode()
    type('---\nname: NDA review\ndescription: Checks an NDA, fast\n---\nMARIGOLD')
    click(button('Save'))
    await flush()
    await settle()
    expect(action).toHaveBeenCalledTimes(1)
    expect(action.mock.calls[0]![0]).toEqual({ op: 'update', skillId: 's1', name: 'NDA review', description: 'Checks an NDA, fast', body: 'MARIGOLD' })
    expect(editor()).toBeNull()
  })

  it('empty: an emptied description line is refused, nothing is sent, the editor stays open with the text (skill.create-skill.r.a-name-and-a-description, skill.edit-skill.k.empty-input)', async () => {
    render()
    openCode()
    type(MARKDOWN.replace('description: Checks an NDA', 'description: ""'))
    click(button('Save'))
    await flush()
    expect(action).not.toHaveBeenCalled()
    expect(alertText()).toBe('A skill needs a description. Nothing was saved.')
    expect(editor()?.value).toContain('description: ""')
    expect(button('Cancel')).not.toBeNull()
  })

  it('missing line: a SKILL.md with no description line keeps the old description (skill.edit-skill.r.save-rewrites-the-skill)', async () => {
    render()
    openCode()
    type('---\nname: NDA review\n---\nMARIGOLD')
    click(button('Save'))
    await flush()
    expect(action).toHaveBeenCalledTimes(1)
    expect(action.mock.calls[0]![0]).toMatchObject({ op: 'update', description: 'Checks an NDA', body: 'MARIGOLD' })
  })

  it('error: a save whose call never lands says so and keeps the editor (skill.edit-skill.r.a-skill-that-is-gone)', async () => {
    render()
    action.mockRejectedValue(new TypeError('Failed to fetch'))
    openCode()
    type(`${MARKDOWN} more`)
    click(button('Save'))
    await flush()
    expect(alertText()).toBe('The skill was not saved. Try again.')
    expect(editor()?.value).toContain('more')
  })

  it('not allowed: someone else\'s skill opens read-only with no Save (skill.edit-skill.r.only-the-author-changes-it)', async () => {
    skill.mine = false
    render()
    openCode()
    expect(editor()?.readOnly).toBe(true)
    expect(button('Save')).toBeUndefined()
  })
})
