// @vitest-environment happy-dom
// Area C — the editor's own handling of a placeholder typed, pasted or chosen, inside a page context as the shell
// gives it: a closing bracket makes the placeholder and the field (legal-template-field.add.r.a-closing-bracket-makes-the-placeholder),
// pasted words place only fields the template has (pastedParts), the Fields row of the field placed flashes, and a
// chosen field's places are marked on the canvas's edge (legal-template-field.r.a-selected-field-lights-every-place).
import { act, createElement, useRef, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { textOf } from '@/clavia/data/templates'
import { setLatency } from '@/clavia/templates/api/_shared'
import { PageContext, type PageCtx, type SideTab } from '@/clavia/templates/page/context'
import { useEditorUi } from '@/clavia/templates/page/editor/editorUi'
import WordingEditor from '@/clavia/templates/page/editor/WordingEditor'
import { can, isReadOnly, isWordMode, mayChangeRole, useViewer } from '@/clavia/templates/who'

vi.mock('sonner', () => ({ toast: Object.assign(vi.fn(), { dismiss: vi.fn() }) }))

const s = () => useTemplateStore.getState()
const tpl = (id: string) => s().templates.find((t) => t.id === id)!
const block = (id: string, b: string) => textOf(tpl(id).blocks.find((x) => x.id === b)!)
let host: HTMLDivElement
let root: Root

function Page({ id, lit = null }: { id: string; lit?: string | null }) {
  const t = useTemplateStore((st) => st.templates.find((x) => x.id === id))!
  const viewer = useViewer()
  const [sideTab, setSideTab] = useState<SideTab | null>(null)
  const [selection, setSelection] = useState<PageCtx['selection']>(null)
  const sheet = useRef<HTMLElement | null>(null)
  const caret = useRef<Range | null>(null)
  const ctx: PageCtx = {
    t,
    viewer,
    viewing: undefined,
    setViewing: () => {},
    readOnly: isReadOnly(t, false),
    readOnlyForMe: !mayChangeRole(t, viewer.person) || isReadOnly(t, false),
    wordMode: isWordMode(viewer.settings),
    can: (a) => can(a, t, viewer, false),
    shown: t,
    sideTab,
    setSideTab,
    commentsOpen: false,
    setCommentsOpen: () => {},
    lit,
    setLit: () => {},
    caret,
    sheet,
    selection,
    setSelection,
  }
  return createElement(PageContext.Provider, { value: ctx }, createElement(WordingEditor))
}

const draw = async (id: string, lit?: string | null) => {
  await act(async () => root.render(createElement(QueryClientProvider, { client: new QueryClient() }, createElement(Page, { id, lit }))))
}
const para = (blockId: string) => document.body.querySelector<HTMLElement>(`[data-block-id="${blockId}"]`)!
const leave = async (el: HTMLElement) => {
  await act(async () => el.dispatchEvent(new FocusEvent('focusout', { bubbles: true })))
  await act(async () => new Promise((r) => setTimeout(r, 0)))
}
/** Puts the caret at the end of the paragraph's last words. */
const caretAtEnd = (el: HTMLElement) => {
  const last = [...el.childNodes].reverse().find((n) => n.nodeType === 3) as Text
  const r = document.createRange()
  r.setStart(last, last.length)
  r.collapse(true)
  getSelection()!.removeAllRanges()
  getSelection()!.addRange(r)
}

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  setLatency(0)
  s().reset()
  useEditorUi.setState({ flash: null, at: 0 })
  host = document.createElement('div')
  host.className = 'cv-app'
  document.body.append(host)
  root = createRoot(host)
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
})

describe('a placeholder typed in the wording', () => {
  it('legal-template-field.add.r.a-closing-bracket-makes-the-placeholder: the closing bracket makes the field, places it, and flashes its row', async () => {
    await draw('mutual-nda')
    const el = para('b6')
    await act(async () => {
      el.append(' Signed by [Witness]')
      caretAtEnd(el)
      el.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await act(async () => new Promise((r) => setTimeout(r, 0)))
    const f = tpl('mutual-nda').fields.find((x) => x.name === 'Witness')
    expect(f).toBeTruthy()
    expect(block('mutual-nda', 'b6')).toContain(`Signed by {{${f!.key}}}`)
    expect(el.querySelector(`.mx-chip[data-key="${f!.key}"]`)?.textContent).toBe('[Witness]')
    expect(useEditorUi.getState().flash?.key).toBe(f!.key)
  })

  it('legal-template-field.r.one-field-per-name: a name typed in another case places the field it already is', async () => {
    await draw('mutual-nda')
    const n = tpl('mutual-nda').fields.length
    const el = para('b6')
    await act(async () => {
      el.append(' with [counterparty ]')
      caretAtEnd(el)
      el.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await act(async () => new Promise((r) => setTimeout(r, 0)))
    expect(tpl('mutual-nda').fields).toHaveLength(n)
    expect(block('mutual-nda', 'b6')).toContain('with {{counterparty}}')
  })
})

describe('words pasted into the wording', () => {
  const paste = async (el: HTMLElement, text: string) => {
    caretAtEnd(el)
    await act(async () => {
      const e = new Event('paste', { bubbles: true, cancelable: true }) as Event & { clipboardData: { getData: (k: string) => string } }
      e.clipboardData = { getData: (k: string) => (k === 'text/plain' ? text : '') }
      el.dispatchEvent(e)
    })
  }

  it('places a bracketed name a field already has, keeps an unknown one as words, makes no field, and reads a line break as a space', async () => {
    await draw('mutual-nda')
    const n = tpl('mutual-nda').fields.length
    const el = para('b6')
    await paste(el, ' Between [Counterparty] and\n[Nobody yet].')
    await leave(el)
    expect(tpl('mutual-nda').fields).toHaveLength(n)
    expect(block('mutual-nda', 'b6')).toMatch(/Between \{\{counterparty\}\} and \[Nobody yet\]\.$/)
    expect(useEditorUi.getState().flash?.key).toBe('counterparty')
  })

  it('legal-template.update.r.read-only-takes-no-typing: nothing is pasted into a paragraph that takes no typing', async () => {
    s().signInAs('u-priya') // reads only
    await draw('mutual-nda')
    const el = para('b1')
    const before = block('mutual-nda', 'b1')
    expect(el.getAttribute('contenteditable')).toBe('false')
    await paste(el, 'pasted')
    await leave(el)
    expect(block('mutual-nda', 'b1')).toBe(before)
  })
})

describe('the strip above the sheet', () => {
  it('dec.2026-12-02.the-placeholder-tip-is-removed: no tip and no close button, with no field chosen', async () => {
    await draw('mutual-nda')
    expect(document.body.querySelector('.mx-doc-hint')).toBeNull()
    expect(document.body.querySelector('.mx-hint-x')).toBeNull()
    expect(document.body.textContent).not.toContain('anywhere to add a placeholder')
  })

  it('legal-template-field.r.a-selected-field-lights-every-place: the strip comes back as the chosen field’s way through its places', async () => {
    await draw('mutual-nda', 'counterparty')
    const strip = document.body.querySelector('.mx-doc-hint')
    expect(strip?.classList.contains('is-nav')).toBe(true)
    expect(strip?.textContent).toContain('is used')
    expect(document.body.querySelector('.mx-hint-x')).toBeNull()
  })
})

describe('a chosen field on the canvas', () => {
  it('legal-template-field.r.a-selected-field-lights-every-place: one mark per place on the canvas edge, the current one in ink', async () => {
    await draw('mutual-nda', 'counterparty')
    const marks = [...document.body.querySelectorAll('.mx-tpl-rail .mx-tpl-tick')]
    const places = document.body.querySelectorAll('.mx-doc .mx-chip[data-key="counterparty"]').length
    expect(places).toBeGreaterThan(0)
    expect(marks).toHaveLength(places)
    expect(marks[0]!.classList.contains('is-cur')).toBe(true)
  })

  it('legal-template-field.r.a-selected-field-lights-every-place: the wording scrolls to a place when it is chosen or stepped to, never again on a re-render', async () => {
    // happy-dom lays nothing out, so every place reads as out of view and each scroll asked for is counted
    const scroll = vi.fn()
    const had = Element.prototype.scrollIntoView
    Element.prototype.scrollIntoView = scroll
    try {
      await draw('mutual-nda', 'counterparty')
      expect(document.body.querySelectorAll('.mx-doc .mx-chip[data-key="counterparty"]').length).toBeGreaterThan(1)
      expect(scroll).toHaveBeenCalledTimes(1)
      // the same field and place: re-renders (a person scrolling the wording re-renders it) scroll nothing
      await draw('mutual-nda', 'counterparty')
      const sc = document.body.querySelector<HTMLElement>('.mx-tpl-doc')!
      await act(async () => {
        sc.scrollTop = 400
        sc.dispatchEvent(new Event('scroll'))
      })
      await draw('mutual-nda', 'counterparty')
      expect(scroll).toHaveBeenCalledTimes(1)
      // ↓ to the next place scrolls to it, once
      await act(async () => useEditorUi.getState().setAt(1))
      expect(scroll).toHaveBeenCalledTimes(2)
      await draw('mutual-nda', 'counterparty')
      expect(scroll).toHaveBeenCalledTimes(2)
    } finally {
      Element.prototype.scrollIntoView = had
    }
  })

  it('shows no marks when no field is chosen', async () => {
    await draw('mutual-nda')
    expect(document.body.querySelectorAll('.mx-tpl-rail .mx-tpl-tick')).toHaveLength(0)
  })
})
