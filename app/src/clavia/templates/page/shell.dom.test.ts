// @vitest-environment happy-dom
// The template page shell: a deleted template's page, and which wording it draws for whom.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { publishedVersion, textOf } from '@/clavia/data/templates'
import { setLatency } from '@/clavia/templates/api/_shared'
import { shareTemplate } from '@/clavia/templates/api/review'
import PageShell from '@/clavia/templates/page/PageShell'
import { shownFor } from '@/clavia/templates/page/shown'
import { viewerNow } from '@/clavia/templates/who'

vi.mock('sonner', () => ({ toast: Object.assign(vi.fn(), { dismiss: vi.fn() }) }))

const s = () => useTemplateStore.getState()
const tpl = (id: string) => s().templates.find((t) => t.id === id)!
const wording = (blocks: { p?: string; h?: string }[]) => blocks.map((b) => textOf(b as never)).join('\n')
let host: HTMLDivElement
let root: Root

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  setLatency(0)
  s().reset()
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
})

const drawAt = async (path: string) =>
  act(async () =>
    root.render(
      createElement(
        MemoryRouter,
        { initialEntries: [path] },
        createElement(
          Routes,
          null,
          createElement(Route, { path: '/templates', element: createElement('p', { className: 'the-list' }, 'Templates list') }),
          createElement(Route, { path: '/templates/:templateId', element: createElement(PageShell) }),
        ),
      ),
    ),
  )

describe('a deleted template’s page (legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends)', () => {
  it('proof.delete-a-deleted-template-refuses-what-a-page-still-open-sends: the page says "This template has been deleted." with the way back to the list', async () => {
    s().update('reseller', { deleted: { at: new Date().toISOString(), by: 'u-roger', statusBefore: 'published' } })
    await drawAt('/templates/reseller')
    expect(host.querySelector('.cv-empty-t')?.textContent).toBe('This template has been deleted.')
    expect(host.querySelector('.the-list')).toBeNull()
    const back = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Back to Templates')!
    expect(back).toBeTruthy()
    await act(async () => back.click())
    expect(host.querySelector('.the-list')).toBeTruthy()
  })
})

describe('which wording the page draws (canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version)', () => {
  it('proof.tp-a-card-pressed-after-the-share-is-taken-away-opens-on-the-published-version', async () => {
    const t = tpl('mutual-nda')
    const pub = publishedVersion(t)!
    expect(wording(t.blocks)).not.toBe(wording(pub.blocks)) // the draft has unpublished changes
    s().signInAs('u-grace') // an Editor sees the latest draft
    expect(shownFor(tpl('mutual-nda'), undefined, viewerNow().person)).toBe(tpl('mutual-nda'))
    s().signInAs('u-roger')
    await shareTemplate('mutual-nda', 'u-grace', null)
    s().signInAs('u-grace') // taken off the list: the published version, not the draft
    const shown = shownFor(tpl('mutual-nda'), undefined, viewerNow().person)
    expect(wording(shown.blocks)).toBe(wording(pub.blocks))
    expect(shown.name).toBe(pub.details.name)
    // an older version picked on the page still wins
    const v1 = tpl('mutual-nda').versions[0]!
    expect(shownFor(tpl('mutual-nda'), v1, viewerNow().person).blocks).toBe(v1.blocks)
  })
})
