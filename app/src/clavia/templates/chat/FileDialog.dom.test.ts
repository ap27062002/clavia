// @vitest-environment happy-dom
// The Upload dialog's file name (feat.template-upload.scope.dialog), LB-1662: as the prototype's fileRow
// (template-new.js), a click on the name selects all of it, so typing replaces it, in a box that hugs it.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import FileDialog from '@/clavia/templates/chat/FileDialog'

vi.mock('sonner', () => ({ toast: Object.assign(vi.fn(), { dismiss: vi.fn(), error: vi.fn() }) }))

// LB-1776: the Add menus read the company's SharePoint connection; it is not connected by default,
// as the chat composer's own Add-menu test fakes it (Composer.plus-menu.dom.test.ts). A test below
// turns the connection on to exercise the row's wiring.
const sp = vi.hoisted(() => ({ row: 'unavailable' as string, baseUrl: undefined as string | undefined }))
vi.mock('@/clavia/chat/useSharePoint', () => ({
  useSharePoint: () => ({ row: sp.row, baseUrl: sp.baseUrl, refetchToken: async () => '', connect: () => undefined }),
}))
// Microsoft's own picker is faked, as useSharePointSource.dom.test.ts fakes it: what is checked here
// is that pressing the row opens it on the company's connection.
vi.mock('@/clavia/chat/SharePointPicker', async () => {
  const { createElement } = await import('react')
  return { SharePointPicker: ({ baseUrl }: { baseUrl: string }) => createElement('div', { 'data-testid': 'sp-picker', 'data-base': baseUrl }) }
})

// LB-1678: the Repository picker is the composer's, faked to pick two documents; the copy and Continue's check are faked
// too (repositoryFiles.test.ts holds their mapping)
const repo = vi.hoisted(() => ({
  picked: [] as string[][],
  gone: new Set<string>(),
}))
vi.mock('@/clavia/chat/RepositoryPicker', async () => {
  const { createElement } = await import('react')
  return {
    default: ({ onConfirm, onClose }: { onConfirm: (ids: string[]) => void; onClose: () => void }) =>
      createElement('button', { type: 'button', 'data-testid': 'repo-pick', onClick: () => (onConfirm(['e_doc1', 'e_doc2']), onClose()) }, 'Pick'),
  }
})
vi.mock('@/clavia/templates/chat/repositoryFiles', () => ({
  useRepositoryFiles: () => ({
    pick: async (ids: string[]) => {
      repo.picked.push(ids)
      return ids.map((id) => ({ name: `${id}.pdf`, source: 'repository', repositoryId: id, attachment: { id: `c_${id}`, name: `${id}.pdf`, source: `/f/${id}` } }))
    },
    stillThere: async (files: { repositoryId?: string }[]) => files.filter((f) => !f.repositoryId || !repo.gone.has(f.repositoryId)),
  }),
}))

let root: Root
let host: HTMLElement

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
  sp.row = 'unavailable'
  sp.baseUrl = undefined
})
afterEach(() => {
  act(() => root.unmount())
  document.body.replaceChildren()
})

const onClose = vi.fn()
const open = () => {
  const file = new File(['x'], 'Mutual NDA 2024.docx')
  act(() => root.render(createElement(TooltipProvider, null, createElement(FileDialog, { mode: 'upload', initial: [file], onClose, onGo: () => {} }))))
}
const name = () => document.querySelector<HTMLButtonElement>('.tc-nm')
const box = () => document.querySelector<HTMLInputElement>('.tc-nm-in')
const startEdit = async () => {
  await act(async () => name()!.click())
  return box()!
}
const type = (el: HTMLInputElement, v: string) => {
  const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
  act(() => {
    set.call(el, v)
    el.dispatchEvent(new Event('input', { bubbles: true }))
  })
}
const key = async (el: HTMLElement, k: string) => {
  await act(async () => {
    el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }))
  })
  await act(async () => {
    await new Promise((r) => setTimeout(r, 200))
  })
}

describe('FileDialog rename', () => {
  it('selects the whole name on a click, in a box sized to the name', async () => {
    open()
    expect(name()!.textContent).toBe('Mutual NDA 2024')
    expect(name()!.getAttribute('title')).toBeNull()
    const b = await startEdit()
    expect(document.activeElement).toBe(b)
    expect([b.selectionStart, b.selectionEnd]).toEqual([0, 'Mutual NDA 2024'.length])
    expect(b.size).toBe('Mutual NDA 2024'.length)
  })

  it('shows the Rename tip when the name is focused by the keyboard', async () => {
    open()
    await act(async () => {
      name()!.focus()
      await new Promise((r) => setTimeout(r, 300))
    })
    const tip = document.querySelector('[data-slot="tooltip-content"]')
    expect(tip?.textContent).toContain('Rename')
  })

  it('Enter keeps the new name', async () => {
    open()
    const b = await startEdit()
    type(b, 'Partner NDA')
    await key(b, 'Enter')
    expect(box()).toBeNull()
    expect(name()!.textContent).toBe('Partner NDA')
  })

  it('Escape puts the old name back and the dialog stays open with its file', async () => {
    onClose.mockClear()
    open()
    const b = await startEdit()
    type(b, 'Partner NDA')
    await key(b, 'Escape')
    expect(box()).toBeNull()
    expect(name()!.textContent).toBe('Mutual NDA 2024')
    expect(document.querySelector('.tc-dlg')).not.toBeNull()
    expect(document.querySelectorAll('.tc-f')).toHaveLength(1)
    expect(onClose).not.toHaveBeenCalled()
    // editing again starts from the old name, not what was typed
    expect((await startEdit()).value).toBe('Mutual NDA 2024')
    await key(box()!, 'Escape')
    // the next Escape, with no name being edited, is the dialog's own
    await key(document.body, 'Escape')
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('an empty name puts the old one back', async () => {
    open()
    const b = await startEdit()
    type(b, '   ')
    await key(b, 'Enter')
    expect(name()!.textContent).toBe('Mutual NDA 2024')
    expect((await startEdit()).value).toBe('Mutual NDA 2024')
  })
})

describe('FileDialog Add From the Repository (LB-1678)', () => {
  const openWith = (props: Record<string, unknown>) =>
    act(() => root.render(createElement(TooltipProvider, null, createElement(FileDialog, { mode: 'extract', onClose: () => {}, onGo: () => {}, ...props } as never))))
  const addFrom = () => [...document.querySelectorAll('button')].find((b) => b.textContent?.startsWith('Add From'))
  const item = (words: string) => [...document.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')].find((b) => b.textContent?.includes(words))
  const settle = () => act(async () => new Promise((r) => setTimeout(r, 20)))
  const pickTwo = async () => {
    await act(async () => addFrom()!.click())
    await act(async () => item('Repository')!.click())
    await act(async () => document.querySelector<HTMLButtonElement>('[data-testid="repo-pick"]')!.click())
    await settle()
  }
  const go = async () => {
    await act(async () => [...document.querySelectorAll('button')].find((b) => b.textContent === 'Continue in Chat')!.click())
    await settle()
  }

  beforeEach(() => {
    // the app root the dialogs portal into, as the app has it (ClaviaDialog: the first .cv-app, else the body)
    host.className = 'cv-app'
    repo.picked = []
    repo.gone = new Set()
  })

  it('is not offered to someone who may not use the Repository', () => {
    openWith({ repository: false })
    expect(addFrom()).toBeUndefined()
  })

  it('offers the SharePoint row once the company connection is there, and it opens the company picker', async () => {
    sp.row = 'add'
    sp.baseUrl = 'https://contoso.sharepoint.com'
    openWith({ repository: true })
    await act(async () => addFrom()!.click())
    expect([...document.querySelectorAll('[role="menuitem"]')].map((b) => b.textContent?.trim())).toEqual(['Repository', 'SharePoint'])
    await act(async () => item('SharePoint')!.click())
    const picker = document.querySelector('[data-testid="sp-picker"]')
    expect(picker).not.toBeNull()
    expect(picker!.getAttribute('data-base')).toBe('https://contoso.sharepoint.com')
  })

  it('offers the Repository alone, and lists what was picked with the Repository mark', async () => {
    openWith({ repository: true })
    await act(async () => addFrom()!.click())
    // LB-1776: with the connection unreadable the SharePoint row is greyed "SharePoint isn’t available",
    // beside the Repository (legal-template.describe-name-and-use-files.r.a-source-being-read-is-greyed)
    expect([...document.querySelectorAll('[role="menuitem"]')].map((b) => b.textContent?.trim())).toEqual(['Repository', 'SharePoint isn’t available'])
    await act(async () => item('Repository')!.click())
    await act(async () => document.querySelector<HTMLButtonElement>('[data-testid="repo-pick"]')!.click())
    await settle()
    expect(repo.picked).toEqual([['e_doc1', 'e_doc2']])
    expect([...document.querySelectorAll('.tc-f .mx-rqf-pick-n')].map((n) => n.textContent)).toEqual(['e_doc1', 'e_doc2'])
    expect(document.querySelectorAll('.tc-tile-src[title="From the Repository"]')).toHaveLength(2)
  })

  it('Continue leaves out a contract deleted from the Repository meanwhile, and goes on with the rest', async () => {
    const onGo = vi.fn()
    openWith({ repository: true, onGo })
    await pickTwo()
    repo.gone.add('e_doc2')
    await go()
    expect(onGo).toHaveBeenCalledTimes(1)
    expect(onGo.mock.calls[0]![0].map((f: { repositoryId?: string }) => f.repositoryId)).toEqual(['e_doc1'])
  })

  it('every contract gone: nothing opens and the dialog stays, without them', async () => {
    const onGo = vi.fn()
    openWith({ repository: true, onGo })
    await pickTwo()
    repo.gone = new Set(['e_doc1', 'e_doc2'])
    await go()
    expect(onGo).not.toHaveBeenCalled()
    expect(document.querySelector('.tc-dlg')).not.toBeNull()
    expect(document.querySelectorAll('.tc-f')).toHaveLength(0)
  })
})

// LB-1711: the Context hint of each dialog, as the book says it (screen.extract-contracts-dialog.context,
// screen.upload-templates-dialog.context); Extract's names no playbook (feat.template-extract.scope.playbook-wording-option)
describe('FileDialog Context hint (LB-1711)', () => {
  const hint = (mode: 'upload' | 'extract') => {
    act(() => root.render(createElement(TooltipProvider, null, createElement(FileDialog, { mode, onClose: () => {}, onGo: () => {} }))))
    return document.querySelector<HTMLTextAreaElement>('.tc-ctx-in')!.placeholder
  }

  it('Extract asks for the most recent wording, and names no playbook', () => {
    expect(hint('extract')).toBe('e.g. Keep the most recent wording where they differ')
  })

  it('Upload keeps its own hint', () => {
    expect(hint('upload')).toBe('e.g. Keep governing law as a field')
  })
})
