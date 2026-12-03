// @vitest-environment happy-dom
// The template page shell: a deleted template's page, and which wording it draws for whom. Since LB-1544 it opens
// with Read get: the server is faked here (executeWorkflowNode), with the wiring guide's reply shapes.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { TooltipProvider } from '@/components/ui/tooltip'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { publishedVersion, textOf } from '@/clavia/data/templates'
import { setLatency } from '@/clavia/templates/api/_shared'
import { shareTemplate } from '@/clavia/templates/api/review'
import PageShell, { sideMemory } from '@/clavia/templates/page/PageShell'
import { shownFor } from '@/clavia/templates/page/shown'
import { viewerNow } from '@/clavia/templates/who'

vi.mock('sonner', () => ({ toast: Object.assign(vi.fn(), { dismiss: vi.fn() }) }))
vi.mock('@unifyapps/app-builder-sdk/hooks/workflow', async (real) => ({ ...(await real<object>()), executeWorkflowNode: vi.fn() }))

/** What the faked Read get answers. */
let answer: unknown = { ok: false, code: 'not_found', error: 'This template has been deleted.' }
const asked: unknown[] = []

const s = () => useTemplateStore.getState()
const tpl = (id: string) => s().templates.find((t) => t.id === id)!
const wording = (blocks: { p?: string; h?: string }[]) => blocks.map((b) => textOf(b as never)).join('\n')
let host: HTMLDivElement
let root: Root

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  setLatency(0)
  s().reset()
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
  answer = { ok: false, code: 'not_found', error: 'This template has been deleted.' }
  asked.length = 0
  Object.assign(sideMemory, { tab: 'fields', hidden: false })
  const { executeWorkflowNode } = await import('@unifyapps/app-builder-sdk/hooks/workflow')
  vi.mocked(executeWorkflowNode).mockImplementation(async (request) => {
    asked.push((request as { inputs: { parameters: unknown } }).inputs.parameters)
    return { response: answer } as never
  })
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
})

const drawAt = async (path: string, client = new QueryClient({ defaultOptions: { queries: { retry: false } } })) => {
  const routes = createElement(
    Routes,
    null,
    createElement(Route, { path: '/templates', element: createElement('p', { className: 'the-list' }, 'Templates list') }),
    createElement(Route, { path: '/templates/:templateId', element: createElement(PageShell) }),
  )
  await act(async () =>
    root.render(createElement(QueryClientProvider, { client }, createElement(TooltipProvider, null, createElement(MemoryRouter, { initialEntries: [path] }, routes)))),
  )
  // the read's answer lands, then the page draws it
  await act(async () => new Promise((r) => setTimeout(r, 0)))
}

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

describe('the page opens with Read get, by the key in its address (LB-1544)', () => {
  const SERVER_NDA = {
      ok: true,
      data: {
        template: { id: 'e_6b0c1', key: 'tpl-6b0c9f', name: 'Server NDA', status: 'draft', owner: '518514', type: 'mutual_nda', language: 'English', jurisdiction: '', placeholderStyle: 'square', fields: [], lastUpdated: 1796000000000, createdOn: 1795000000000 },
        rights: { seeDraft: true, manage: true, clone: true, publish: true, change: true, share: true, comment: true },
      },
    }

  it('asks the server by key, and draws the template it answers', async () => {
    answer = SERVER_NDA
    await drawAt('/templates/tpl-6b0c9f')
    expect(asked[0]).toMatchObject({ op: 'get', key: 'tpl-6b0c9f' })
    expect(host.textContent).toContain('Server NDA')
    expect(tpl('e_6b0c1')).toMatchObject({ name: 'Server NDA', status: 'draft', owner: '518514', serverKey: 'tpl-6b0c9f' })
  })

  it('the draft wording is in the doc, not read yet: the page says so, never an empty sheet; and nothing in-memory-only is offered', async () => {
    answer = SERVER_NDA
    await drawAt('/templates/tpl-6b0c9f')
    expect(host.querySelector('.mx-tpl-no-wording .cv-empty-t')?.textContent).toBe('The wording is not shown here yet')
    const buttons = [...host.querySelectorAll('button')].map((b) => (b.textContent ?? '') + (b.getAttribute('aria-label') ?? ''))
    // Use Template and Open in Word have no server call yet: not offered
    for (const word of ['Use Template', 'Open in Word']) expect(buttons.some((b) => b.includes(word))).toBe(false)
    // LB-1588: Share is Read shares and Manage share now, and the rights say share (legal-template.share.r.who-may)
    expect(buttons.some((b) => b === 'Share')).toBe(true)
    // LB-1546: Publish is a Manage call now, and the rights say publish
    expect(buttons.some((b) => b === 'Publish')).toBe(true)
    // LB-1552: Download is Legal Template | Word now; in Clavia mode the header offers it to everyone who sees the
    // template (legal-template.download.r.the-header-download-in-clavia-mode)
    expect(buttons.some((b) => b.includes('Download'))).toBe(true)
  })

  it('LB-1552: in Word mode (Read get mode "word") the header draws neither Open in Word (not built) nor Download', async () => {
    answer = { ...SERVER_NDA, data: { ...SERVER_NDA.data, mode: 'word' } }
    await drawAt('/templates/tpl-6b0c9f')
    const buttons = [...host.querySelectorAll('button')].map((b) => (b.textContent ?? '') + (b.getAttribute('aria-label') ?? ''))
    for (const word of ['Open in Word', 'Download']) expect(buttons.some((b) => b.includes(word))).toBe(false)
  })

  it('a template deleted after it was read never opens from the cache: the refusal wins, and its store row goes', async () => {
    answer = SERVER_NDA
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
    await drawAt('/templates/tpl-6b0c9f', client)
    expect(host.textContent).toContain('Server NDA')
    answer = { ok: false, code: 'deleted', error: 'This template has been deleted.' }
    await act(async () => client.invalidateQueries())
    await act(async () => new Promise((r) => setTimeout(r, 0)))
    expect(host.querySelector('.cv-empty-t')?.textContent).toBe('This template has been deleted.')
    expect(s().templates.some((t) => t.id === 'e_6b0c1')).toBe(false)
  })

  it('a share taken away after it was read: the ask-the-owner words, not the cached template', async () => {
    answer = SERVER_NDA
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
    await drawAt('/templates/tpl-6b0c9f', client)
    answer = { ok: false, code: 'forbidden', error: 'No.' }
    await act(async () => client.invalidateQueries())
    await act(async () => new Promise((r) => setTimeout(r, 0)))
    expect(host.querySelector('.cv-empty-t')?.textContent).toBe("You don't have access to this template. Ask its owner to share it.")
  })

  it('a read that fails (not a refusal) still opens a template only the store holds; else Couldn\'t load', async () => {
    answer = { ok: false, code: 'conflict', error: 'Try again.' }
    await drawAt('/templates/mutual-nda')
    expect(host.textContent).toContain('Mutual NDA')
    await act(async () => root.unmount())
    root = createRoot(host)
    await drawAt('/templates/tpl-unknown')
    expect(host.querySelector('.cv-empty-t')?.textContent).toBe("Couldn't load")
  })

  it('proof.page-a-draft-you-may-not-see-says-ask-the-owner: a refusal shows nothing of the template', async () => {
    answer = { ok: false, code: 'forbidden', error: 'You may not see this template.' }
    await drawAt('/templates/tpl-secret')
    expect(host.querySelector('.cv-empty-t')?.textContent).toBe("You don't have access to this template. Ask its owner to share it.")
  })

  it('a key the server does not know, that no unwired area made in this session either, reads as deleted', async () => {
    await drawAt('/templates/tpl-gone')
    expect(host.querySelector('.cv-empty-t')?.textContent).toBe('This template has been deleted.')
  })

  it('a template only the in-memory store holds (an unwired area made it) still opens from the store', async () => {
    await drawAt('/templates/mutual-nda')
    expect(host.querySelector('.cv-empty-t')).toBeNull()
    expect(host.textContent).toContain('Mutual NDA')
    // LB-1546: it cannot be published, as the server does not hold it; who would publish it is told so
    expect([...host.querySelectorAll('button')].some((b) => b.textContent === 'Publish')).toBe(false)
    expect(host.querySelector('.tpl-pub-note')?.textContent).toBe('This template is not saved yet, so it cannot be published.')
  })
})

describe('a change a deleted template refuses (LB-1714, legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends)', () => {
  const SERVER_NDA = {
    ok: true,
    data: {
      template: { id: 'e_6b0c1', key: 'tpl-6b0c9f', name: 'Server NDA', status: 'draft', owner: '518514', type: 'msa', language: 'English', jurisdiction: '', placeholderStyle: 'square', fields: [], lastUpdated: 1796000000000, createdOn: 1795000000000 },
      rights: { seeDraft: true, change: true, manage: true },
    },
  }
  /** Proof.delete-a-deleted-template-refuses-what-a-page-still-open-sends: a write the server refuses as deleted. */
  it('the refusal turns the page into the deleted state, with the way back to the list', async () => {
    answer = SERVER_NDA
    await drawAt('/templates/tpl-6b0c9f')
    expect(host.textContent).toContain('Server NDA')
    // another tab deletes it for good: the write is refused and every read of it now answers not found
    answer = { ok: false, code: 'not_found', error: 'This template has been deleted.' }
    await act(async () => host.querySelector<HTMLButtonElement>('.tpl-tab[data-k="details"]')!.click())
    await act(async () => host.querySelector<HTMLButtonElement>('button[aria-label="Change type"]')!.click())
    const dpa = [...document.querySelectorAll<HTMLButtonElement>('.mx-tpk-row')].find((b) => b.textContent?.trim() === 'Data Processing Agreement')!
    await act(async () => dpa.click())
    // the refusal re-reads the page: its turn of the event loop, then the read's own
    for (let i = 0; i < 5; i++) await act(async () => new Promise((r) => setTimeout(r, 0)))
    expect(host.querySelector('.mx-tpl-gone .cv-empty-t')?.textContent).toBe('This template has been deleted.')
    const back = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Back to Templates')!
    expect(back).toBeTruthy()
    await act(async () => back.click())
    expect(host.querySelector('.the-list')).toBeTruthy()
  })

  it('a refusal that changed nothing (a value off the book’s lists) leaves the page as it was', async () => {
    answer = SERVER_NDA
    await drawAt('/templates/tpl-6b0c9f')
    answer = { ok: false, code: 'forbidden', error: 'You do not have permission to do this.' }
    await act(async () => host.querySelector<HTMLButtonElement>('.tpl-tab[data-k="details"]')!.click())
    await act(async () => host.querySelector<HTMLButtonElement>('button[aria-label="Change type"]')!.click())
    const dpa = [...document.querySelectorAll<HTMLButtonElement>('.mx-tpk-row')].find((b) => b.textContent?.trim() === 'Data Processing Agreement')!
    await act(async () => dpa.click())
    await act(async () => new Promise((r) => setTimeout(r, 0)))
    expect(host.querySelector('.mx-tpl-gone')).toBeNull()
    expect(host.textContent).toContain('Server NDA')
  })
})

describe('the side panel’s knob and edge (legal-template.r.the-side-panel, r.one-side-open-at-a-time)', () => {
  const tab = (k: string) => host.querySelector<HTMLButtonElement>(`.tpl-tab[data-k="${k}"]`)!
  const knob = () => host.querySelector<HTMLButtonElement>('.tpl-knob')!
  const comments = () => host.querySelector<HTMLButtonElement>('.tpl-cmt-btn')!
  const on = () => host.querySelector('.tpl-tab[aria-selected="true"]')?.getAttribute('data-k') ?? null

  it('the knob brings back the tab Comments folded away, and closes Comments through its own toggle', async () => {
    await drawAt('/templates/mutual-nda')
    await act(async () => tab('details').click())
    await act(async () => comments().click())
    expect(on()).toBeNull()
    expect(comments().getAttribute('aria-pressed')).toBe('true')
    expect(knob().getAttribute('aria-label')).toBe('Show Side Panel')
    await act(async () => knob().click())
    expect(on()).toBe('details')
    expect(comments().getAttribute('aria-pressed')).toBe('false')
    // Comments' saved tab is not left stale: opened and closed again, Details comes back, not an older tab
    await act(async () => tab('fields').click())
    await act(async () => comments().click())
    await act(async () => comments().click())
    expect(on()).toBe('fields')
  })

  it('hidden with the knob, it comes back on the tab it had; the tab and the fold carry to the next template opened', async () => {
    await drawAt('/templates/mutual-nda')
    await act(async () => tab('details').click())
    await act(async () => knob().click())
    expect(on()).toBeNull()
    expect(host.querySelector('.mx-tpl.is-side-hidden')).toBeTruthy()
    await act(async () => root.unmount())
    root = createRoot(host)
    await drawAt('/templates/mutual-nda')
    expect(host.querySelector('.mx-tpl.is-side-hidden')).toBeTruthy()
    await act(async () => knob().click())
    expect(on()).toBe('details')
  })

  it('a drag of the edge still going when the page closes lets go of its window listeners', async () => {
    await drawAt('/templates/mutual-nda')
    const edge = host.querySelector<HTMLElement>('.mx-tpl-resize')!
    const off = vi.spyOn(window, 'removeEventListener')
    await act(async () => edge.dispatchEvent(new PointerEvent('pointerdown', { button: 0, clientX: 100, bubbles: true })))
    expect(off.mock.calls.some(([type]) => type === 'pointermove')).toBe(false)
    await act(async () => root.unmount())
    for (const type of ['pointermove', 'pointerup', 'pointercancel']) expect(off.mock.calls.some(([t]) => t === type)).toBe(true)
    off.mockRestore()
    root = createRoot(host)
  })
})
