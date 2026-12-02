// @vitest-environment happy-dom
// Settings › Skills, an uploaded .md file whose front matter gives a name and no description
// (LB-1316): the tab opens "Create a skill" filled with what the file has — the name filled, the
// description empty, Create skill off — and adds nothing (skill.create-skill.r.upload-a-md-file).
// The fallback (the file name for the name, the first line of text for the description) stays for a
// file with no front matter at all. Only the reads and the action are mocked.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const action = vi.fn()

vi.mock('@/data/skills', async (real) => ({
  ...(await real<typeof import('@/data/skills')>()),
  useSkills: function UseSkills() {
    return { skills: [], loading: false, error: null }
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
  document.body.innerHTML = ''
})

const click = (el: Element | null | undefined) => act(() => (el as HTMLElement).click())
const flush = async () => {
  for (let i = 0; i < 4; i++) await act(async () => Promise.resolve())
}
const named = (words: string) =>
  [...document.querySelectorAll('button')].find((b) => b.textContent?.trim() === words) ??
  [...document.querySelectorAll('button')].find((b) => b.textContent?.includes(words))
const nameBox = () => document.querySelector<HTMLInputElement>('.sk-create input:not([type="file"])')
const descriptionBox = () => document.querySelector<HTMLTextAreaElement>('.sk-create textarea')
const createButton = () => [...document.querySelectorAll<HTMLButtonElement>('.sk-create button')].find((b) => b.textContent?.trim() === 'Create skill')

/** Opens Add Skill › Upload Skill and picks a file named `fileName` holding `md`. */
const pick = async (fileName: string, md: string) => {
  click(named('Add Skill'))
  click(named('Upload Skill'))
  const input = document.querySelector<HTMLInputElement>('input[type="file"]')!
  Object.defineProperty(input, 'files', { value: [new File([md], fileName, { type: 'text/markdown' })], configurable: true })
  await act(async () => {
    input.dispatchEvent(new Event('change', { bubbles: true }))
    await Promise.resolve()
  })
  await flush()
}

describe('Settings › Skills: an uploaded .md file with front matter keeps only what it gives (LB-1316)', () => {
  it('a name and no description opens "Create a skill" with the name filled, the description empty, Create skill off, and adds nothing', async () => {
    await pick('lease-review.md', '---\nname: lease-review\n---\nBody line.')
    expect(action).not.toHaveBeenCalled()
    const dialog = document.querySelector('.sk-create')
    expect(dialog).not.toBeNull()
    expect(nameBox()?.value).toBe('lease-review')
    expect(descriptionBox()?.value).toBe('')
    expect(createButton()?.disabled).toBe(true)
  })

  it('a description and no name opens "Create a skill" with the description filled and the name empty', async () => {
    await pick('lease-review.md', '---\ndescription: Review a lease\n---\nBody line.')
    expect(action).not.toHaveBeenCalled()
    expect(nameBox()?.value).toBe('')
    expect(descriptionBox()?.value).toBe('Review a lease')
    expect(createButton()?.disabled).toBe(true)
  })

  it('front matter with neither a name nor a description opens "Create a skill" with both boxes empty and adds nothing', async () => {
    await pick('lease-review.md', '---\n---\nBody line.')
    expect(action).not.toHaveBeenCalled()
    expect(document.querySelector('.sk-create')).not.toBeNull()
    expect(nameBox()?.value).toBe('')
    expect(descriptionBox()?.value).toBe('')
    expect(createButton()?.disabled).toBe(true)
  })

  it('front matter holding only other keys opens "Create a skill" with both boxes empty too', async () => {
    await pick('lease-review.md', '---\nallowed-tools: Read\n---\nBody line.')
    expect(action).not.toHaveBeenCalled()
    expect(document.querySelector('.sk-create')).not.toBeNull()
    expect(nameBox()?.value).toBe('')
    expect(descriptionBox()?.value).toBe('')
    expect(createButton()?.disabled).toBe(true)
  })

  it('a file with no front matter still takes the file name and the first line of text and adds the skill', async () => {
    action.mockResolvedValue('e_new')
    await pick('lease-review.md', '# Review a lease\n\nSteps')
    expect(document.querySelector('.sk-create')).toBeNull()
    expect(action).toHaveBeenCalledWith({ op: 'create', name: 'lease-review', description: 'Review a lease', body: '# Review a lease\n\nSteps' })
  })

  it('front matter that gives both name and description adds the skill and opens no dialog', async () => {
    action.mockResolvedValue('e_new')
    await pick('lease-review.md', '---\nname: lease-review\ndescription: Review a lease\n---\nCheck the rent.')
    expect(document.querySelector('.sk-create')).toBeNull()
    expect(action).toHaveBeenCalledWith({ op: 'create', name: 'lease-review', description: 'Review a lease', body: 'Check the rent.' })
  })
})
