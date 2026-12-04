// @vitest-environment happy-dom
// LB-1776: the SharePoint row the three template Add menus now draw, and the picker it opens
// (screen.create-template-page.source, screen.upload-templates-dialog.add-from-item,
// screen.extract-contracts-dialog.add-from-item;
// legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection).
//
// The company's connection is faked (useSharePoint), the picker is faked, and the real
// sourceMenu draws the row: a row is drawn after the Repository in every state but an absent
// connection — greyed "SharePoint isn’t available" while the connection is read or its state
// could not be read — and pressing the connected row opens the picker on that connection,
// with no connect dialog for the person
// (legal-template.describe-name-and-use-files.r.a-source-being-read-is-greyed, LB-1776).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { sourceMenu } from '@/clavia/templates/chat/marks'
import { useSharePointSource } from '@/clavia/templates/chat/useSharePointSource'

const row = vi.hoisted(() => ({ value: 'add' as string, reads: [] as boolean[] }))
vi.mock('@/clavia/chat/useSharePoint', () => ({
  useSharePoint: (enabled: boolean) => {
    row.reads.push(enabled)
    return { row: enabled ? row.value : 'loading', baseUrl: 'https://contoso.sharepoint.com', refetchToken: async () => 'token', connect: vi.fn() }
  },
}))
vi.mock('@/clavia/chat/SharePointPicker', () => ({
  SharePointPicker: ({ baseUrl, onClose }: { baseUrl: string; onClose: () => void }) =>
    createElement('div', { 'data-testid': 'sp-picker', 'data-base': baseUrl }, createElement('button', { type: 'button', onClick: onClose }, 'close')),
}))

let root: Root
let host: HTMLElement
beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
  row.value = 'add'
})
afterEach(() => {
  act(() => root.unmount())
  document.body.replaceChildren()
})

type Source = ReturnType<typeof useSharePointSource>

function Harness({ enabled, onLink }: { enabled: boolean; onLink: (s: Source) => void }) {
  const sp = useSharePointSource({ enabled, attached: 0, onPicked: () => {} })
  onLink(sp)
  return createElement('div', { 'data-has-row': sp.row ? 'yes' : 'no' }, sp.picker)
}

/** Renders the hook and keeps the last value it returned. */
function render(enabled = true) {
  let last: Source | undefined
  act(() => root.render(createElement(Harness, { enabled, onLink: (s: Source) => (last = s) })))
  return () => last!
}

const GREY = 'SharePoint isn’t available'

describe('the SharePoint row of the template Add menus (LB-1776)', () => {
  it('is a greyed unavailable row while the connection is read, and once it is there, the pickable row', () => {
    row.value = 'loading'
    expect(render()().row).toEqual({ label: GREY, why: GREY, disabled: true, run: expect.any(Function) })
    row.value = 'add'
    const sp = render()()
    expect(sp.row).toEqual({ label: 'SharePoint', run: expect.any(Function) })
  })

  it('is the same greyed row when the connection state could not be read, and no row when it is known absent', () => {
    row.value = 'unavailable'
    expect(render()().row).toEqual({ label: GREY, why: GREY, disabled: true, run: expect.any(Function) })
    // a company with no connection to it, or one no tenant can be read from, is offered no row at all
    // (the PR's own behaviour, legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection)
    row.value = 'connect'
    expect(render()().row).toBeUndefined()
    row.value = 'misconfigured'
    expect(render()().row).toBeUndefined()
  })

  it('is offered only while the Add menu is open, so a closed menu reads nothing', () => {
    expect(render(false)().row).toBeUndefined()
    expect(render(true)().row).toBeDefined()
  })

  it('opens Microsoft’s picker on the company connection, with no connect step', async () => {
    const sp = render()()
    expect(document.querySelector('[data-testid="sp-picker"]')).toBeNull()
    await act(async () => sp.row!.run())
    const picker = document.querySelector('[data-testid="sp-picker"]')
    expect(picker).not.toBeNull()
    expect(picker!.getAttribute('data-base')).toBe('https://contoso.sharepoint.com')
  })

  it('draws the row after the Repository, and after the upload row when there is one', () => {
    const upload = { label: 'Upload files', run: () => {} }
    const repository = () => {}
    const sharePoint = { label: 'SharePoint', run: () => {} }
    const greyed = { label: GREY, why: GREY, disabled: true, run: () => {} }
    const labels = (items: ReturnType<typeof sourceMenu>) => items.flatMap((i) => ('label' in i ? [i.label] : []))
    expect(labels(sourceMenu({ upload, repository, sharePoint, rule: false }))).toEqual(['Upload files', 'Repository', 'SharePoint'])
    expect(labels(sourceMenu({ upload: { label: 'From Computer', run: () => {} }, repository, sharePoint, rule: 'after-upload' }))).toEqual(['From Computer', 'Repository', 'SharePoint'])
    expect(labels(sourceMenu({ repository, sharePoint, rule: 'after-repository' }))).toEqual(['Repository', 'SharePoint'])
    expect(labels(sourceMenu({ repository, rule: 'after-repository' }))).toEqual(['Repository'])
    // a greyed row keeps its place after the Repository, and carries its why as the item's tooltip
    const [row0] = sourceMenu({ repository, sharePoint: greyed, rule: 'after-repository' }).filter((i) => 'label' in i && i.label === GREY)
    expect(row0).toMatchObject({ disabled: true, why: GREY })
  })
})
