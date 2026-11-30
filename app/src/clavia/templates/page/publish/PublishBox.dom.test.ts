// @vitest-environment happy-dom
// The Publish box on screen (legal-template-version.open-publish-box, legal-template-version.publish), LB-1546:
// drawn from the page's Read get with no call of its own; Publish vN is Manage publish. The server is faked here.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { toast } from 'sonner'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { setLatency } from '@/clavia/templates/api/_shared'
import type { GetAnswer } from '@/clavia/templates/page/pageRead'
import PublishBox from '@/clavia/templates/page/publish/PublishBox'
import { bindTemplateCalls } from '@/data/templateCall'

vi.mock('sonner', () => ({ toast: Object.assign(vi.fn(), { dismiss: vi.fn() }) }))

const s = () => useTemplateStore.getState()
let root: Root
let host: HTMLElement
let anchor: HTMLButtonElement
const onClose = vi.fn()
let sent: Record<string, unknown>[]
let reply: (p: Record<string, unknown>) => unknown

const get = (more: Partial<GetAnswer> & { template?: Partial<NonNullable<GetAnswer['template']>> } = {}): GetAnswer => ({
  rights: { publish: true, seeDraft: true },
  hasUnpublishedChanges: true,
  waitingSuggestions: 0,
  publish: { nothing: false, next: 5, makesNew: true, firstTime: false },
  ...more,
  template: { id: 'e_1', key: 'tpl-1', name: 'Mutual NDA', status: 'published', latestVersion: 5, publishedVersion: 4, ...more.template },
})

const open = (server: GetAnswer) => act(() => root.render(createElement(PublishBox, { t: s().templates[0]!, server, anchor, onClose })))
const card = () => document.querySelector('.tpl-pub')!
const buttons = () => [...card().querySelectorAll('button')].map((b) => b.textContent)
const press = async () => {
  await act(async () => [...card().querySelectorAll<HTMLButtonElement>('button')][1]!.click())
  await act(async () => {})
}

beforeEach(() => {
  setLatency(0)
  s().reset()
  onClose.mockReset()
  vi.mocked(toast).mockReset()
  sent = []
  reply = () => ({ ok: true, data: { version: 5, made: true } })
  bindTemplateCalls({
    send: async (request) => {
      const { __internals__, ...p } = request.inputs.parameters as Record<string, unknown>
      void __internals__
      sent.push(p)
      return { response: reply(p) }
    },
  })
  host = document.createElement('div')
  anchor = document.createElement('button')
  document.body.append(host, anchor)
  root = createRoot(host)
})
afterEach(() => {
  act(() => root.unmount())
  host.remove()
  anchor.remove()
  bindTemplateCalls(null)
})

describe('the Publish box (LB-1452 … LB-1455)', () => {
  it('legal-template-version.open-publish-box.x.nothing-to-publish: "v4 is published" with no button, and opening it calls nothing', async () => {
    await open(get({ hasUnpublishedChanges: false, publish: { nothing: true, next: 4 }, template: { latestVersion: 4 } }))
    expect(card().textContent).toContain('v4 is published')
    expect(card().textContent).toContain('New documents are created from this version. Change it here and publish again when it is ready.')
    expect(buttons()).toEqual([])
    expect(sent).toEqual([])
  })

  it('Cancel closes the box and sends nothing', async () => {
    await open(get())
    expect(buttons()).toEqual(['Cancel', 'Publish v5'])
    await act(async () => card().querySelector<HTMLButtonElement>('button')!.click())
    expect(onClose).toHaveBeenCalled()
    expect(sent).toEqual([])
  })

  it('Publish v5 is one Manage publish, says "v5 is published." and closes', async () => {
    await open(get({ waitingSuggestions: 1 }))
    expect(card().textContent).toContain('1 suggested change is still waiting. It won’t be in the published version.')
    await press()
    expect(sent).toEqual([{ op: 'publish', templateId: s().templates[0]!.id }])
    expect(toast).toHaveBeenCalledWith('v5 is published.')
    expect(onClose).toHaveBeenCalled()
  })

  it('a taken name shows the server’s refusal in the box, and the box stays open', async () => {
    reply = () => ({ ok: false, code: 'conflict', error: 'Another published template is called Mutual NDA. Rename this one before publishing.' })
    await open(get())
    await press()
    expect(card().querySelector('[role="alert"]')!.textContent).toBe('Another published template is called Mutual NDA. Rename this one before publishing.')
    expect(onClose).not.toHaveBeenCalled()
  })

  it('publish.r.the-version-and-the-status-land-together: a half-done publish the server put back shows its words, the box open', async () => {
    reply = () => ({ ok: false, code: 'failed', error: 'The publish did not go through. Try again.' })
    await open(get())
    await press()
    expect(card().querySelector('[role="alert"]')!.textContent).toBe('The publish did not go through. Try again.')
    expect(toast).not.toHaveBeenCalled()
    expect(onClose).not.toHaveBeenCalled()
  })
})
