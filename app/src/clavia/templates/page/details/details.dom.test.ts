// @vitest-environment happy-dom
// Area B on screen: Details read only for a Commenter, an archived template and an older version on show;
// changeable for the owner; Settings › Templates greyed for a non Legal Admin and saving at once for one.
import { act, createElement, type ReactNode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import type { TemplateVersion } from '@/clavia/data/templates'
import { setLatency } from '@/clavia/templates/api/_shared'
import { PageContext, type PageCtx } from '@/clavia/templates/page/context'
import DetailsTab from '@/clavia/templates/page/details/DetailsTab'
import ActivityTab from '@/clavia/templates/page/details/ActivityTab'
import TemplateEditModeSection from '@/clavia/templates/settings/TemplateEditModeSection'
import { can, isReadOnly, isWordMode, mayChangeRole, viewerNow } from '@/clavia/templates/who'

const s = () => useTemplateStore.getState()
let root: Root
let host: HTMLElement

function ctxFor(id: string, viewing?: TemplateVersion): PageCtx {
  const t = s().templates.find((x) => x.id === id)!
  const viewer = viewerNow()
  const older = !!viewing
  const noop = () => {}
  return {
    t,
    viewer,
    viewing,
    setViewing: noop,
    readOnly: isReadOnly(t, older),
    readOnlyForMe: !mayChangeRole(t, viewer.person) || isReadOnly(t, older),
    wordMode: isWordMode(viewer.settings),
    can: (a) => can(a, t, viewer, older),
    shown: t,
    sideTab: 'details',
    setSideTab: noop,
    commentsOpen: false,
    setCommentsOpen: noop,
    lit: null,
    setLit: noop,
    caret: { current: null },
    sheet: { current: null },
    selection: null,
    setSelection: noop,
  }
}

const render = (node: ReactNode) => act(() => root.render(node))
const page = (id: string, child: () => ReactNode, viewing?: TemplateVersion) => render(createElement(PageContext.Provider, { value: ctxFor(id, viewing) }, child()))
const picks = () => [...host.querySelectorAll<HTMLButtonElement>('button[aria-haspopup="listbox"]')].map((b) => b.getAttribute('aria-label'))

beforeEach(() => {
  setLatency(0)
  s().reset()
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})
afterEach(() => {
  act(() => root.unmount())
  host.remove()
})

describe('Details (LB-1460, LB-1461)', () => {
  it('the owner changes Type, Jurisdiction and Language; Owner and the worked-out rows read only', async () => {
    await page('mutual-nda', () => createElement(DetailsTab))
    expect(picks()).toEqual(['Change type', 'Change jurisdiction', 'Change language'])
    expect(host.textContent).toContain('Roger Bennett')
    expect(host.textContent).toContain('v5 · v4 published')
  })

  it('legal-template.set-detail.x.lena-reads-details: a Commenter opens no list', async () => {
    s().signInAs('u-sana')
    await page('mutual-nda', () => createElement(DetailsTab))
    expect(picks()).toEqual([])
    expect(host.textContent).toContain('United Kingdom — England and Wales')
  })

  it('legal-template.set-detail.x.old-msa-details-are-read-only: an archived template opens no list', async () => {
    await page('supplier-nda-2024', () => createElement(DetailsTab))
    expect(picks()).toEqual([])
  })

  it('proof.tp-an-older-version-on-show-is-read-only-and-back-to-latest-takes-typing-again: the version’s details, read only', async () => {
    s().update('mutual-nda', { jurisdiction: 'Germany' })
    const v3 = s().templates.find((x) => x.id === 'mutual-nda')!.versions[2]!
    await page('mutual-nda', () => createElement(DetailsTab), v3)
    expect(picks()).toEqual([])
    expect(host.textContent).toContain('England and Wales')
    expect(host.textContent).not.toContain('Germany')
  })

  it('picking a jurisdiction from the list saves at once', async () => {
    await page('msa-short', () => createElement(DetailsTab))
    const btn = host.querySelector<HTMLButtonElement>('button[aria-label="Change jurisdiction"]')!
    await act(async () => btn.click())
    const q = document.querySelector<HTMLInputElement>('.mx-tpk-q')!
    expect(q).toBeTruthy()
    const germany = [...document.querySelectorAll<HTMLButtonElement>('.mx-tpk-row')].find((b) => b.textContent?.includes('Germany') && !b.textContent.includes('—'))!
    await act(async () => germany.click())
    await act(async () => {})
    expect(s().templates.find((x) => x.id === 'msa-short')!.jurisdiction).toBe('Germany')
  })
})

describe('Activity (legal-template.r.who-sees-activity)', () => {
  it('the reader is You, newest first', async () => {
    await page('mutual-nda', () => createElement(ActivityTab))
    const first = host.querySelector('.tpl-act-i')!.textContent
    expect(first).toContain('Clavia saved v5 on Grace Coleman’s ask')
    expect(host.textContent).toContain('You published v4')
  })
  it('someone who sees only the published version gets no Activity', async () => {
    s().signInAs('u-ben')
    await page('mutual-nda', () => createElement(ActivityTab))
    expect(host.querySelector('.tpl-act')).toBeNull()
  })
})

describe('Settings › Templates (LB-1450, LB-1451)', () => {
  const radios = () => [...host.querySelectorAll<HTMLButtonElement>('[role="radio"]')]
  it('legal-intake-settings.set-template-edit-mode.x.a-lawyer-sees-it-greyed', async () => {
    s().signInAs('u-grace')
    await render(createElement(TemplateEditModeSection))
    expect(radios().map((r) => [r.textContent, r.disabled, r.getAttribute('aria-checked')])).toEqual([
      ['Edit in Word', true, 'false'],
      ['Edit in Clavia', true, 'true'],
    ])
  })
  it('legal-intake-settings.set-template-edit-mode.x.ana-picks-word: saved at once', async () => {
    await render(createElement(TemplateEditModeSection))
    await act(async () => radios()[0]!.click())
    await act(async () => {})
    expect(s().settings.templateEditMode).toBe('word')
    expect(radios()[0]!.getAttribute('aria-checked')).toBe('true')
  })
  it('legal-intake-settings.set-template-edit-mode.x.no-sharepoint-no-word-mode', async () => {
    useTemplateStore.setState((x) => ({ settings: { ...x.settings, sharePointConnected: false } }))
    await render(createElement(TemplateEditModeSection))
    expect(radios()[0]!.disabled).toBe(true)
    expect(host.textContent).toContain('Connect SharePoint first')
  })
  it('legal-intake-settings.set-template-edit-mode.x.nobody-set-it: Edit in Clavia shows picked', async () => {
    useTemplateStore.setState((x) => ({ settings: { ...x.settings, templateEditMode: '' } }))
    await render(createElement(TemplateEditModeSection))
    expect(radios()[1]!.getAttribute('aria-checked')).toBe('true')
  })
})
