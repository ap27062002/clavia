// @vitest-environment happy-dom
// The table screen's discard of ONE preview column (LB-1883), each against the book row that decides it
// (legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu):
//   - Delete column on a preview column's menu takes that one column and its answers out, leaving every
//     other preview column as it is, with no ask and no Undo;
//   - × on the column card after a preview takes that one preview column out, while any other column's ×
//     only closes the card;
//   - both are off while that column's 5 rows are still being read, as the toolbar's Discard is.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { toast } from 'sonner'

vi.mock('sonner', () => ({ toast: Object.assign(vi.fn(), { success: vi.fn(), error: vi.fn(), info: vi.fn() }) }))

const { default: ReviewTableScreen } = await import('./ReviewTableScreen')
const { addColumn, listRows, resetReviewTables, reviewTablesStore, setReviewTablesLatency } = await import('@/data/reviewTables')

let root: Root
let host: HTMLElement

const settle = async () => {
  await act(async () => {
    await new Promise((r) => setTimeout(r, 10))
  })
}

const mount = async () => {
  root = createRoot(host)
  await act(async () => {
    root.render(
      createElement(
        MemoryRouter,
        { initialEntries: ['/review-tables/rt-northwind'] },
        createElement(Routes, null, createElement(Route, { path: '/review-tables/:tableId', element: createElement(ReviewTableScreen) })),
      ),
    )
  })
  await settle()
}

const click = async (el: HTMLElement | null) => {
  expect(el).toBeTruthy()
  await act(async () => el!.click())
  await settle()
}

const text = () => host.textContent ?? ''
const columnHead = (name: string) => [...host.querySelectorAll<HTMLElement>('.rt .h [data-col]')].find((c) => c.textContent?.includes(name))
const barButton = (label: string) => [...host.querySelectorAll<HTMLElement>('.rv-bar button')].find((b) => b.textContent?.includes(label))
const menuItem = (label: string) =>
  [...document.body.querySelectorAll<HTMLElement>('.rv-ac-hm [role="menuitem"]')].find((b) => b.textContent === label)
const columnMenuItem = (label: string) =>
  [...document.body.querySelectorAll<HTMLElement>('.menu [role="menuitem"]')].find((b) => b.textContent === label)

/** Open the column card from the toolbar's Add columns › Manually. */
const openCard = async () => {
  await click(barButton('Add columns'))
  await click(menuItem('Manually'))
  return host.querySelector<HTMLElement>('.ced.cf2')!
}

const typePrompt = async (card: HTMLElement, value: string) => {
  const prompt = card.querySelector<HTMLTextAreaElement>('.cf2-pb textarea')!
  const setValue = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!
  await act(async () => {
    setValue.call(prompt, value)
    prompt.dispatchEvent(new Event('input', { bubbles: true }))
  })
  await settle()
}

const cardButton = (card: HTMLElement, label: string) => [...card.querySelectorAll<HTMLElement>('.cf button')].find((b) => b.textContent === label)!

/** A preview column of the sample table, read for its first 5 rows. */
const previewColumn = async (name: string, question: string) => {
  const rows = await listRows('rt-northwind')
  return (await addColumn('rt-northwind', name, question, 'text', { preview: true, rowIds: rows.map((r) => r.id) }))!
}

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  resetReviewTables()
  setReviewTablesLatency(0)
  host = document.createElement('div')
  document.body.appendChild(host)
  await mount()
})

afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('discard one preview column (LB-1883)', () => {
  it('takes it out from its menu\u2019s Delete column, says "Removed the preview of <name>" and offers no Undo', async () => {
    const cap = await previewColumn('Cap amount', 'What is the cap amount?')
    const law = await previewColumn('Governing law', 'Which law governs?')
    await click(columnHead('Cap amount'))
    await click(columnMenuItem('Delete column'))
    expect(reviewTablesStore().columns.some((c) => c.id === cap.id)).toBe(false)
    expect(reviewTablesStore().answers.some((a) => a.columnId === cap.id)).toBe(false)
    // the other preview column stays, with its own answers
    expect(reviewTablesStore().columns.some((c) => c.id === law.id)).toBe(true)
    expect(reviewTablesStore().answers.some((a) => a.columnId === law.id)).toBe(true)
    expect(toast.success).toHaveBeenCalledWith('Removed the preview of Cap amount')
    // no ask first and no Undo: the toast holds no Undo button
    expect(host.querySelector('.rv-toast .rv-tu')).toBeNull()
  })

  it('keeps Delete column on a column that is not a preview on removeColumn and its 10-second Undo', async () => {
    await click(columnHead('Our side'))
    await click(columnMenuItem('Delete column'))
    expect(text()).toContain('Our side removed.')
    expect(host.querySelector<HTMLElement>('.rv-toast .rv-tu')?.textContent).toBe('Undo')
    expect(toast.success).not.toHaveBeenCalled()
  })

  it('takes the preview column out from the card\u2019s \u00d7 after a preview, and closes the card', async () => {
    const card = await openCard()
    await typePrompt(card, 'What is the cap amount?')
    await click(cardButton(card, 'Preview'))
    const column = reviewTablesStore().columns.find((c) => c.question === 'What is the cap amount?')!
    await act(async () => {
      await new Promise((r) => setTimeout(r, 1000))
    })
    await click(host.querySelector<HTMLElement>('.ced.cf2 .cf2-x'))
    expect(reviewTablesStore().columns.some((c) => c.id === column.id)).toBe(false)
    expect(reviewTablesStore().answers.some((a) => a.columnId === column.id)).toBe(false)
    expect(host.querySelector('.ced.cf2')).toBeNull()
    expect(toast.success).toHaveBeenCalledWith(`Removed the preview of ${column.name}`)
    expect(host.querySelector('.rv-toast .rv-tu')).toBeNull()
  })

  it('only closes the card on \u00d7 for a column that is not a preview', async () => {
    const column = reviewTablesStore().columns[0]!
    await click(columnHead(column.name))
    await click(columnMenuItem('Edit question'))
    expect(host.querySelector('.ced.cf2')).toBeTruthy()
    await click(host.querySelector<HTMLElement>('.ced.cf2 .cf2-x'))
    expect(host.querySelector('.ced.cf2')).toBeNull()
    expect(reviewTablesStore().columns.some((c) => c.id === column.id)).toBe(true)
  })

  it('keeps the card\u2019s \u00d7 off while that column\u2019s 5 rows are still being read', async () => {
    const card = await openCard()
    await typePrompt(card, 'What is the cap amount?')
    await click(cardButton(card, 'Preview'))
    const close = host.querySelector<HTMLButtonElement>('.ced.cf2 .cf2-x')!
    expect(close.disabled).toBe(true)
    const column = reviewTablesStore().columns.find((c) => c.question === 'What is the cap amount?')!
    await act(async () => {
      await new Promise((r) => setTimeout(r, 1000))
    })
    expect(host.querySelector<HTMLButtonElement>('.ced.cf2 .cf2-x')!.disabled).toBe(false)
    expect(reviewTablesStore().columns.some((c) => c.id === column.id)).toBe(true)
  })

  it('keeps Delete column off on a preview column whose 5 rows are still being read', async () => {
    const card = await openCard()
    await typePrompt(card, 'What is the cap amount?')
    await click(cardButton(card, 'Preview'))
    const added = reviewTablesStore().columns.find((c) => c.question === 'What is the cap amount?')!
    // the toolbar box still reads Previewing, so the 5 rows are being read
    expect(text()).toContain('Previewing 1 column…')
    await click(columnHead(added.name))
    const del = columnMenuItem('Delete column')!
    expect(del.getAttribute('aria-disabled')).toBe('true')
    // and it takes nothing out while the 5 rows are read
    await click(del)
    expect(reviewTablesStore().columns.some((c) => c.id === added.id)).toBe(true)
    await act(async () => {
      await new Promise((r) => setTimeout(r, 1000))
    })
    // the reading ended, and the menu is still open, so the row is pickable again
    const after = columnMenuItem('Delete column')!
    expect(after.getAttribute('aria-disabled')).toBeNull()
  })
})
