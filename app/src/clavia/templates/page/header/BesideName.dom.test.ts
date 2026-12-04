// @vitest-environment happy-dom
// screen.template-page.beside-name (legal-template.update): the template's name in the header of the template beside
// its chat is renamed where it is written. Enter keeps it and says Renamed; Escape and an emptied name put the old one
// back; the server's refusal is said in its words and the old name comes back; whoever may not rename reads plain text.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const shared = vi.hoisted(() => ({
  renames: [] as [string, string][],
  refuse: undefined as Error | undefined,
  toasts: [] as string[],
}))

vi.mock('sonner', () => ({ toast: (m: string) => void shared.toasts.push(m) }))
vi.mock('@/clavia/templates/api/editor', () => ({
  renameTemplate: async (id: string, name: string) => {
    shared.renames.push([id, name])
    if (shared.refuse) throw shared.refuse
    return name
  },
}))

const { default: BesideName } = await import('./BesideName')
const { BesideNameSlot } = await import('./besideSlot')
const { PageContext } = await import('@/clavia/templates/page/context')
const { TemplateError } = await import('@/clavia/templates/api/_shared')

let root: Root
let host: HTMLDivElement
let slotEl: HTMLSpanElement
const claims: boolean[] = []

const flush = () => act(async () => void (await Promise.resolve()))

function mount(may: boolean) {
  const ctx = { t: { id: 'tpl-1', name: 'Mutual NDA' }, can: (a: string) => a === 'rename' && may }
  act(() => {
    root.render(
      createElement(
        BesideNameSlot.Provider,
        { value: { el: slotEl, claim: (on: boolean) => void claims.push(on) } },
        createElement(PageContext.Provider, { value: ctx as never }, createElement(BesideName)),
      ),
    )
  })
}

const field = () => slotEl.querySelector<HTMLElement>('[role="textbox"]')
const type = (v: string) => {
  const el = field()!
  act(() => el.focus())
  el.textContent = v
}
const key = (k: string) => act(() => void field()!.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true })))

beforeEach(() => {
  shared.renames = []
  shared.refuse = undefined
  shared.toasts = []
  claims.length = 0
  host = document.createElement('div')
  slotEl = document.createElement('span')
  document.body.append(host, slotEl)
  root = createRoot(host)
})
afterEach(() => {
  act(() => root.unmount())
  host.remove()
  slotEl.remove()
})

describe('the name in the header of the template beside its chat', () => {
  it('is drawn into the slot, named Name with the tooltip Rename, and claims it from the panel', () => {
    mount(true)
    const el = field()!
    expect(el.textContent).toBe('Mutual NDA')
    expect(el.getAttribute('aria-label')).toBe('Name')
    expect(el.getAttribute('title')).toBe('Rename')
    expect(el.getAttribute('contenteditable')).toBe('plaintext-only')
    expect(claims).toEqual([true])
  })

  it('Enter keeps the new name, through the same rename call, and says Renamed', async () => {
    mount(true)
    type('  Mutual   NDA v2 ')
    key('Enter')
    await flush()
    expect(shared.renames).toEqual([['tpl-1', 'Mutual NDA v2']])
    expect(shared.toasts).toEqual(['Renamed'])
    expect(field()!.textContent).toBe('Mutual NDA v2')
  })

  it('a press elsewhere keeps it too', async () => {
    mount(true)
    type('Supplier NDA')
    act(() => field()!.blur())
    await flush()
    expect(shared.renames).toEqual([['tpl-1', 'Supplier NDA']])
  })

  it('a press elsewhere while another window has the focus leaves the name as it was and saves nothing', async () => {
    mount(true)
    type('Supplier NDA')
    const hasFocus = document.hasFocus
    document.hasFocus = () => false
    try {
      act(() => field()!.blur())
      await flush()
    } finally {
      document.hasFocus = hasFocus
    }
    expect(shared.renames).toEqual([])
    expect(shared.toasts).toEqual([])
    expect(field()!.textContent).toBe('Supplier NDA')
  })

  it('Escape puts the old name back and saves nothing', async () => {
    mount(true)
    type('Something else')
    key('Escape')
    await flush()
    expect(shared.renames).toEqual([])
    expect(shared.toasts).toEqual([])
    expect(field()!.textContent).toBe('Mutual NDA')
  })

  it('an emptied name puts the old one back and saves nothing', async () => {
    mount(true)
    type('   ')
    key('Enter')
    await flush()
    expect(shared.renames).toEqual([])
    expect(field()!.textContent).toBe('Mutual NDA')
  })

  it("the server's refusal is said in its words and the old name comes back", async () => {
    shared.refuse = new TemplateError('name-taken', 'A template with that name already exists.', 'legal-template.update.r.renaming-a-published-template')
    mount(true)
    type('Taken name')
    key('Enter')
    await flush()
    expect(shared.toasts).toEqual(['A template with that name already exists.'])
    expect(field()!.textContent).toBe('Mutual NDA')
  })

  it('whoever may not rename reads plain text, with no caret to take', () => {
    mount(false)
    expect(field()).toBeNull()
    const plain = slotEl.querySelector('.deck-title-name')!
    expect(plain.textContent).toBe('Mutual NDA')
    expect(plain.hasAttribute('contenteditable')).toBe(false)
  })
})
