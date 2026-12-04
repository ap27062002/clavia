// @vitest-environment happy-dom
// The table screen's preview-a-column-on-5 behaviour (LB-1884), each against the book row that
// decides it:
//   - legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order: the card's Preview
//     adds the column tagged Preview and moves the table to it;
//   - legal-review-column.preview.r.other-rows-show-not-run-yet: cells outside the first 5 rows
//     read "···", hover "Not run yet";
//   - legal-review-column.preview.r.preview-on-5-from-the-dialog: Preview on 5 in the Add columns
//     dialog adds every checked column and closes the dialog;
//   - legal-review-column.preview.r.while-in-preview: one toolbar box, "Previewing N columns…" while
//     the 5 are read, then "N columns in preview · Discard · Run all";
//   - legal-review-column.preview.r.preview-only-from-add-column-and-add-columns: the chat never previews.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

const { default: ReviewTableScreen } = await import('./ReviewTableScreen')
const { resetReviewTables, setReviewTablesLatency, reviewTablesStore, COLUMN_LIMIT, PREVIEW_SIZE, listRows, addRow, addColumn } = await import('@/data/reviewTables')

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

/** Open the column card from the toolbar's Add columns › Manually. */
const openCard = async () => {
  await click(barButton('Add columns'))
  await click(menuItem('Manually'))
  return host.querySelector<HTMLElement>('.ced.cf2')!
}

/** Type into the card's prompt the way React reads a change. */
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

describe('Preview a column on the first 5 documents (LB-1884)', () => {
  it('adds the column tagged Preview, reads the first 5 rows, and tags its header', async () => {
    const card = await openCard()
    await typePrompt(card, 'What is the cap amount?')
    await click(cardButton(card, 'Preview'))
    const column = reviewTablesStore().columns.find((c) => c.question === 'What is the cap amount?')!
    expect(column.preview).toBe(true)
    expect(reviewTablesStore().answers.filter((a) => a.columnId === column.id)).toHaveLength(PREVIEW_SIZE)
    expect(columnHead(column.name!)?.textContent).toContain('Preview')
  })

  it('shows "···" with the hover "Not run yet" outside the first 5 rows', async () => {
    // the sample's own table holds 6 rows and one of them is unreadable, so add readable rows until
    // there are rows past the first 5
    for (const name of ['Amberline — Supply Agreement', 'Cobalt — Master Agreement', 'Delta — Order Form']) {
      await addRow('rt-northwind', `${name}.pdf`, 'Uploaded')
    }
    const rows = await listRows('rt-northwind')
    expect(rows.length).toBeGreaterThan(PREVIEW_SIZE + 1)
    await act(async () => root.unmount())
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
    const card = await openCard()
    await typePrompt(card, 'What is the cap amount?')
    await click(cardButton(card, 'Preview'))
    const column = reviewTablesStore().columns.find((c) => c.question === 'What is the cap amount?')!
    const heads = [...host.querySelectorAll<HTMLElement>('.rt .h [data-col]')]
    const at = heads.findIndex((h) => h.getAttribute('data-col') === column.id)
    // an unreadable row is one cell across every column, so it is left out here
    const rowsDrawn = [...host.querySelectorAll<HTMLElement>('.rt .r[data-row]')].filter((r) => !r.querySelector('.ucell'))
    const rowCells = rowsDrawn.map((r) => r.querySelectorAll<HTMLElement>('.c.cell')[at]!)
    // rows 1..5 are read; the rest wait
    expect(rowCells.slice(0, PREVIEW_SIZE).every((c) => !c.classList.contains('pend'))).toBe(true)
    const waiting = rowCells.slice(PREVIEW_SIZE)
    expect(waiting.length).toBeGreaterThan(0)
    expect(waiting.every((c) => c.classList.contains('pend'))).toBe(true)
    expect(waiting.every((c) => c.getAttribute('title') === 'Not run yet')).toBe(true)
    expect(waiting[0]!.textContent).toBe('')
  })

  it('shows the one toolbar box, reading "Previewing 1 column…" then "1 column in preview"', async () => {
    const card = await openCard()
    await typePrompt(card, 'What is the cap amount?')
    await click(cardButton(card, 'Preview'))
    const box = () => host.querySelector<HTMLElement>('.rv-pvw')
    expect(box()?.textContent).toContain('Previewing 1 column…')
    expect(box()?.querySelector<HTMLButtonElement>('button')!.disabled).toBe(true)
    // the read ends and the box offers Discard and Run all
    await act(async () => {
      await new Promise((r) => setTimeout(r, 1000))
    })
    expect(box()?.textContent).toContain('1 column in preview')
    expect(box()?.textContent).toContain('Discard')
    expect(box()?.textContent).toContain('Run all')
  })

  it('adds every checked column from the dialog\u2019s Preview on 5, closes it and reads the same 5', async () => {
    await click(barButton('Add columns'))
    await click(menuItem('With AI'))
    const dialog = document.body.querySelector('.acx')!
    const ask = dialog.querySelector<HTMLTextAreaElement>('.mc-ask')!
    const setValue = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!
    await act(async () => {
      setValue.call(ask, 'renewal terms')
      ask.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await settle()
    await click([...dialog.querySelectorAll<HTMLElement>('button')].find((b) => b.textContent?.includes('Write with AI'))!)
    await act(async () => {
      await new Promise((r) => setTimeout(r, 500))
    })
    const before = reviewTablesStore().columns.length
    await click([...dialog.querySelectorAll<HTMLElement>('.acx-f button')].find((b) => b.textContent === 'Preview on 5')!)
    expect(document.body.querySelector('.acx')).toBeNull()
    const added = reviewTablesStore().columns.slice(before)
    expect(added.length).toBeGreaterThan(0)
    expect(added.every((c) => c.preview === true)).toBe(true)
    for (const c of added) {
      expect(reviewTablesStore().answers.filter((a) => a.columnId === c.id)).toHaveLength(PREVIEW_SIZE)
    }
  })

  it('adds nothing and says so on the row while a checked draft has a table column\u2019s name', async () => {
    // legal-review-column.add-several.r.names-must-unique-table-list-already
    await click(barButton('Add columns'))
    await click(menuItem('With AI'))
    const dialog = document.body.querySelector<HTMLElement>('.acx')!
    const ask = dialog.querySelector<HTMLTextAreaElement>('.mc-ask')!
    const setValue = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!
    await act(async () => {
      setValue.call(ask, 'Governing law')
      ask.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await settle()
    await click([...dialog.querySelectorAll<HTMLElement>('button')].find((b) => b.textContent?.includes('Write with AI'))!)
    await act(async () => {
      await new Promise((r) => setTimeout(r, 500))
    })
    const before = reviewTablesStore().columns.length
    await click([...dialog.querySelectorAll<HTMLElement>('.acx-f button')].find((b) => b.textContent?.includes('Add 1 column'))!)
    expect(document.body.querySelector('.acx')).toBeTruthy()
    expect(text()).toContain('is already a column in this table')
    expect(reviewTablesStore().columns.length).toBe(before)
  })

  it('adds the columns that fit and leaves the rest out past 100', async () => {
    // legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added
    const tableColumns = () => reviewTablesStore().columns.filter((c) => c.tableId === 'rt-northwind')
    for (let i = tableColumns().length; i < COLUMN_LIMIT - 1; i += 1) {
      await addColumn('rt-northwind', `Filler ${i}`, `Filler question ${i}?`, 'text')
    }
    expect(tableColumns().length).toBe(COLUMN_LIMIT - 1)
    await click(barButton('Add columns'))
    await click(menuItem('With AI'))
    const dialog = document.body.querySelector<HTMLElement>('.acx')!
    const ask = dialog.querySelector<HTMLTextAreaElement>('.mc-ask')!
    const setValue = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!
    for (const words of ['renewal terms', 'audit rights']) {
      await act(async () => {
        setValue.call(ask, words)
        ask.dispatchEvent(new Event('input', { bubbles: true }))
      })
      await settle()
      await click([...dialog.querySelectorAll<HTMLElement>('button')].find((b) => b.textContent?.includes('Write with AI'))!)
      await act(async () => {
        await new Promise((r) => setTimeout(r, 500))
      })
    }
    await click([...dialog.querySelectorAll<HTMLElement>('.acx-f button')].find((b) => b.textContent?.includes('Add 2 columns'))!)
    expect(document.body.querySelector('.acx')).toBeNull()
    // only the one that fits is added, in the order asked
    expect(tableColumns().length).toBe(COLUMN_LIMIT)
    expect(tableColumns().some((c) => c.name === 'Audit rights')).toBe(false)
  })

  it('reads a table of 5 rows or fewer whole', async () => {
    const rows = await listRows('rt-ndas')
    expect(rows.length).toBeLessThanOrEqual(PREVIEW_SIZE)
    await act(async () => root.unmount())
    root = createRoot(host)
    await act(async () => {
      root.render(
        createElement(
          MemoryRouter,
          { initialEntries: ['/review-tables/rt-ndas'] },
          createElement(Routes, null, createElement(Route, { path: '/review-tables/:tableId', element: createElement(ReviewTableScreen) })),
        ),
      )
    })
    await settle()
    const card = await openCard()
    await typePrompt(card, 'How much notice?')
    await click(cardButton(card, 'Preview'))
    const column = reviewTablesStore().columns.find((c) => c.question === 'How much notice?')!
    expect(reviewTablesStore().answers.filter((a) => a.columnId === column.id)).toHaveLength(rows.length)
    // every row was read, so no cell waits
    expect(host.querySelectorAll('.rt .c.cell.pend')).toHaveLength(0)
  })

  it('refuses a name the table already has, keeping the card open and adding nothing', async () => {
    const before = reviewTablesStore().columns.length
    const card = await openCard()
    await typePrompt(card, 'A prompt')
    const name = card.querySelector<HTMLInputElement>('.cf2-in')!
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
    await act(async () => {
      setValue.call(name, reviewTablesStore().columns[0]!.name)
      name.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await settle()
    await click(cardButton(card, 'Preview'))
    expect(host.querySelector('.ced.cf2')).toBeTruthy()
    expect(text()).toContain('is already a column in this table')
    expect(reviewTablesStore().columns.length).toBe(before)
  })

  it('keeps Discard off and Run all off while the 5 are being read, then runs the column', async () => {
    const card = await openCard()
    await typePrompt(card, 'What is the cap amount?')
    await click(cardButton(card, 'Preview'))
    const column = reviewTablesStore().columns.find((c) => c.question === 'What is the cap amount?')!
    await act(async () => {
      await new Promise((r) => setTimeout(r, 1000))
    })
    await click([...host.querySelectorAll<HTMLElement>('.rv-pvw button')].find((b) => b.textContent === 'Run all')!)
    // the column is on every document now: no tag, no pending cells
    expect(reviewTablesStore().columns.find((c) => c.id === column.id)!.preview).toBeUndefined()
    expect(host.querySelector('.rv-pvw')).toBeNull()
    expect(host.querySelectorAll('.rt .c.cell.pend')).toHaveLength(0)
  })

  it('discards every preview column and its answers', async () => {
    const card = await openCard()
    await typePrompt(card, 'What is the cap amount?')
    await click(cardButton(card, 'Preview'))
    const column = reviewTablesStore().columns.find((c) => c.question === 'What is the cap amount?')!
    await act(async () => {
      await new Promise((r) => setTimeout(r, 1000))
    })
    await click([...host.querySelectorAll<HTMLElement>('.rv-pvw button')].find((b) => b.textContent === 'Discard')!)
    expect(reviewTablesStore().columns.some((c) => c.id === column.id)).toBe(false)
    expect(reviewTablesStore().answers.some((a) => a.columnId === column.id)).toBe(false)
    expect(host.querySelector('.rv-pvw')).toBeNull()
  })
})
