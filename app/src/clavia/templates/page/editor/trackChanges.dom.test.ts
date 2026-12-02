// @vitest-environment happy-dom
// Area C — Track changes in Clavia's own editor (legal-template.update.r.tracked-changes-in-the-clavia-editor,
// legal-template-suggestion.create; LB-1491, LB-1492, LB-1474), drawn inside a page context as the shell gives it.
// Named after the proof rows whose screen and stored parts they check.
import { act, createElement, useRef, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { textOf, type TemplateVersion } from '@/clavia/data/templates'
import { setLatency } from '@/clavia/templates/api/_shared'
import { acceptSuggestion, createSuggestion, trackedChange } from '@/clavia/templates/api/review'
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

function Page({ id, viewing }: { id: string; viewing?: TemplateVersion }) {
  const t = useTemplateStore((st) => st.templates.find((x) => x.id === id))!
  const viewer = useViewer()
  const [sideTab, setSideTab] = useState<SideTab | null>(null)
  const [selection, setSelection] = useState<PageCtx['selection']>(null)
  const sheet = useRef<HTMLElement | null>(null)
  const caret = useRef<Range | null>(null)
  const ctx: PageCtx = {
    t,
    viewer,
    viewing,
    setViewing: () => {},
    readOnly: isReadOnly(t, !!viewing),
    readOnlyForMe: !mayChangeRole(t, viewer.person) || isReadOnly(t, !!viewing),
    wordMode: isWordMode(viewer.settings),
    can: (a) => can(a, t, viewer, !!viewing),
    shown: viewing ? { blocks: viewing.blocks, fields: viewing.fields, name: viewing.details.name, placeholderStyle: viewing.details.placeholderStyle } : t,
    sideTab,
    setSideTab,
    commentsOpen: false,
    setCommentsOpen: () => {},
    lit: null,
    setLit: () => {},
    caret,
    sheet,
    selection,
    setSelection,
  }
  return createElement(PageContext.Provider, { value: ctx }, createElement(WordingEditor))
}

const draw = async (id: string, viewing?: TemplateVersion) => {
  // the editor binds the template doc caller to the provider (LB-1550)
  await act(async () => root.render(createElement(QueryClientProvider, { client: new QueryClient() }, createElement(Page, { id, viewing }))))
}
const q = <T extends HTMLElement = HTMLElement>(sel: string) => document.body.querySelector<T>(sel)
const trackButton = () => [...document.body.querySelectorAll<HTMLButtonElement>('.mx-tool')].find((b) => b.textContent?.includes('Track changes'))
const para = (blockId: string) => q(`[data-block-id="${blockId}"]`)!
/** Types over a paragraph's words and leaves it, which saves at once (legal-template.update.r.typing-saves-a-moment-after-it-stops). */
const typeOver = async (blockId: string, from: string, to: string) => {
  const el = para(blockId)
  await act(async () => {
    el.textContent = (el.textContent ?? '').replace(from, to)
    el.dispatchEvent(new Event('input', { bubbles: true }))
  })
  await act(async () => {
    el.dispatchEvent(new FocusEvent('focusout', { bubbles: true }))
  })
  await act(async () => new Promise((r) => setTimeout(r, 0)))
}

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  setLatency(0)
  s().reset()
  useEditorUi.setState({ tracking: null })
  host = document.createElement('div')
  host.className = 'cv-app'
  document.body.append(host)
  root = createRoot(host)
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
})

describe('Track changes in Clavia\'s editor (LB-1491, LB-1492, LB-1474)', () => {
  it('proof.tp-tracked-changes-in-clavias-editor-make-a-waiting-suggestion: an Editor with Track changes on types over words; it waits as their suggestion and the draft stays', async () => {
    s().signInAs('u-grace') // Editor on Mutual NDA
    const before = block('mutual-nda', 'b5')
    const lastUpdated = tpl('mutual-nda').lastUpdated
    await draw('mutual-nda')
    const btn = trackButton()
    expect(btn).toBeTruthy()
    expect(btn!.getAttribute('aria-pressed')).toBe('false')
    await act(async () => btn!.click())
    await act(async () => new Promise((r) => setTimeout(r, 0)))
    expect(trackButton()!.getAttribute('aria-pressed')).toBe('true')

    await typeOver('b5', 'any form', 'every form')

    const waiting = s().suggestions.filter((x) => x.templateId === 'mutual-nda' && x.state === 'waiting' && x.id !== 's-nda-1')
    expect(waiting).toHaveLength(1)
    expect(waiting[0]).toMatchObject({ authorId: 'u-grace', kind: 'wording', viaClavia: false, change: { blockId: 'b5', delete: 'any', insert: 'every' } })
    // legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was
    expect(block('mutual-nda', 'b5')).toBe(before)
    expect(tpl('mutual-nda').lastUpdated).toBe(lastUpdated)
    // the paragraph shows the draft again; the mark is SuggestionMarks'
    expect(para('b5').textContent).toBe(before)
    // legal-template-suggestion.create.r.writes-a-suggested-a-change-line, holding no words
    expect(s().activity[0]).toMatchObject({ templateId: 'mutual-nda', kind: 'change-suggested', who: 'u-grace' })
    expect(JSON.stringify(s().activity[0])).not.toContain('every')
  })

  it('proof.template-suggestion-a-tracked-change-waits: with Track changes off again, typing goes straight into the draft and makes no suggestion', async () => {
    s().signInAs('u-grace')
    await draw('mutual-nda')
    await act(async () => trackButton()!.click())
    await act(async () => new Promise((r) => setTimeout(r, 0)))
    await typeOver('b5', 'any form', 'every form')
    await act(async () => trackButton()!.click())
    await act(async () => new Promise((r) => setTimeout(r, 0)))
    expect(trackButton()!.getAttribute('aria-pressed')).toBe('false')
    await typeOver('b5', 'marked confidential', 'marked secret')
    expect(block('mutual-nda', 'b5')).toContain('marked secret')
    expect(s().suggestions.filter((x) => x.templateId === 'mutual-nda' && x.state === 'waiting' && x.id !== 's-nda-1')).toHaveLength(1)
  })

  it('proof.template-suggestion-only-who-may-change-makes-one: a Commenter gets no Track changes and no typing; a tracked change in their name or a stranger\'s is refused', async () => {
    s().signInAs('u-sana') // Commenter on Mutual NDA
    await draw('mutual-nda')
    expect(trackButton()).toBeUndefined()
    expect(para('b5').getAttribute('contenteditable')).toBe('false')
    await expect(createSuggestion('mutual-nda', { blockId: 'b9', at: 0, insert: '1x' })).rejects.toMatchObject({ code: 'not-allowed' })
    s().signInAs('u-priya') // not on the list
    await expect(createSuggestion('mutual-nda', { blockId: 'b9', at: 0, insert: '1x' })).rejects.toMatchObject({ code: 'not-allowed' })
    expect(s().suggestions.filter((x) => x.templateId === 'mutual-nda' && x.id !== 's-nda-1')).toHaveLength(0)
    expect(s().activity.some((a) => a.kind === 'change-suggested' && (a.who === 'u-sana' || a.who === 'u-priya'))).toBe(false)
  })

  it('proof.template-review-an-archived-template-is-read-only: an Archived template offers no Track changes, and a tracked change is refused', async () => {
    s().signInAs('u-roger')
    const archived = s().templates.find((t) => t.status === 'archived')!
    await draw(archived.id)
    expect(trackButton()).toBeUndefined()
    const b = archived.blocks.find((x) => x.id)!
    await expect(createSuggestion(archived.id, { blockId: b.id!, at: 0, insert: '30' })).rejects.toMatchObject({ code: 'read-only' })
  })

  it('proof.template-review-an-older-version-takes-no-suggestion: while an older version is on show there is no Track changes and no typing', async () => {
    s().signInAs('u-grace')
    const v1 = tpl('mutual-nda').versions[0]!
    await draw('mutual-nda', v1)
    expect(trackButton()).toBeUndefined()
    expect(document.body.querySelector('[contenteditable="plaintext-only"]')).toBeNull()
  })

  it('legal-template.r.in-word-mode-the-content-is-read-only-in-clavia: in Word mode Clavia offers no Track changes (it is Word\'s own)', async () => {
    useTemplateStore.setState((st) => ({ settings: { ...st.settings, templateEditMode: 'word', sharePointConnected: true } }))
    s().signInAs('u-roger')
    await draw('mutual-nda')
    expect(trackButton()).toBeUndefined()
  })
})

describe('legal-template-suggestion.create.r.how-much-is-one-suggestion: one run of typing is one suggestion', () => {
  it('a replaced word is one change: the words taken out and the words put in, at their place', () => {
    expect(trackedChange('b4', 'Payment is due within 60 days.', 'Payment is due within 30 days.')).toEqual({ blockId: 'b4', at: 22, delete: '60', insert: '30' })
    expect(trackedChange('b4', 'lasts 30 days', 'lasts thirty days')).toEqual({ blockId: 'b4', at: 6, delete: '30', insert: 'thirty' })
  })
  it('typed words are one insert; words taken out are one delete; typing taken back is none', () => {
    expect(trackedChange('b', 'Each party.', 'Each party keeps costs.')).toEqual({ blockId: 'b', at: 10, insert: ' keeps costs' })
    expect(trackedChange('b', 'Each party keeps costs.', 'Each party.')).toEqual({ blockId: 'b', at: 10, delete: ' keeps costs' })
    expect(trackedChange('b', 'same', 'same')).toBeNull()
  })
  it('a placeholder is never cut in two', () => {
    expect(trackedChange('b', 'on {{start_date}} here', 'on {{start_day}} here')).toMatchObject({ at: 3, delete: '{{start_date', insert: '{{start_day' })
  })

  it('proof.template-suggestion-a-new-placeholder-is-one-suggestion: a typed placeholder with a new field is one wording suggestion; the field comes when it is accepted', async () => {
    setLatency(0)
    s().reset()
    s().signInAs('u-grace')
    const was = block('mutual-nda', 'b5')
    const change = trackedChange('b5', was, `${was} [{{notice_address}}]`)!
    expect(change).toMatchObject({ insert: ' [{{notice_address}}]' })
    const sg = await createSuggestion('mutual-nda', change)
    expect(tpl('mutual-nda').fields.some((f) => f.key === 'notice_address')).toBe(false)
    s().signInAs('u-roger')
    await acceptSuggestion(sg.id)
    expect(tpl('mutual-nda').fields.some((f) => f.key === 'notice_address')).toBe(true)
  })
})
