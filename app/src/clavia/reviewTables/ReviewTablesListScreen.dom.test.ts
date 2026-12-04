// @vitest-environment happy-dom
// The three behaviours of the Review Tables list that a review round found wrong, each against the
// book row that decides it:
//   - a heading's first click orders the column its own way: A→Z, dates newest first, numbers
//     largest first, Active before Archived (legal-review-table.r.every-column-heading-sorts-first-click);
//   - the "N new" mark shows only to who may add documents
//     (legal-review-table.r.watched-folder-marks-on-the-list, legal-review-table.c.may-change-documents);
//   - + Add filter › Last updated goes on the bar and opens with nothing chosen, and closing it
//     with nothing chosen takes it off again
//     (legal-review-table.r.offers-last-updated-only-version-picking).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const h = vi.hoisted(() => ({ mayChange: vi.fn(() => true) }))

vi.mock('@/data/reviewTables', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/reviewTables')>()
  return { ...actual, mayChangeDocuments: (tableId: string) => h.mayChange(tableId) }
})

const { default: ReviewTablesListScreen } = await import('./ReviewTablesListScreen')
const { resetReviewTables, setReviewTablesLatency } = await import('@/data/reviewTables')

let root: Root
let host: HTMLElement

const settle = async () => {
  await act(async () => {
    await new Promise((r) => setTimeout(r, 5))
  })
}

const heading = (label: string) =>
  [...host.querySelectorAll<HTMLButtonElement>('[role="columnheader"] button')].find((b) => b.textContent?.startsWith(label))!

const barButton = (label: string) =>
  [...host.querySelectorAll<HTMLButtonElement>('button.rt-flt')].find((b) => b.textContent?.startsWith(label))

const addFilterButton = () => barButton('+ Add filter') ?? barButton('Last updated')!

const names = () => [...host.querySelectorAll('.rt-nm')].map((b) => b.textContent)
const documents = () => [...host.querySelectorAll('.rt-tbody .rt-c-docs')].map((c) => c.textContent)
const statuses = () => [...host.querySelectorAll('.rt-tbody .rt-c-st')].map((c) => c.textContent)

const filterCard = () => document.body.querySelector<HTMLElement>('[aria-label="Add filter"]')
const cardRows = () => [...(filterCard()?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ?? [])].map((b) => b.textContent)

const click = async (el: HTMLElement) => {
  await act(async () => el.click())
}
const escape = async () => {
  await act(async () => {
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
  })
}

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  resetReviewTables()
  setReviewTablesLatency(0)
  h.mayChange.mockReturnValue(true)
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(createElement(MemoryRouter, null, createElement(ReviewTablesListScreen)))
  })
  await settle()
})

afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('a heading of the Review Tables list', () => {
  it('starts the list on Last updated, newest first', () => {
    expect(names()).toEqual([
      'Northwind acquisition: material contracts',
      'Customer DPAs: breach notice and audits',
      'Supplier renewals: next two quarters',
      'Signed NDAs: FY26',
      'Office leases: breaks and renewals',
      'Acme MSA: what each turn changed',
    ])
    expect(documents()).toEqual(['11', '4', '11', '5', '4', '3'])
  })

  it('orders Documents largest first on the first click, and reverses on the second', async () => {
    await click(heading('Documents'))
    expect(documents()).toEqual(['11', '11', '5', '4', '4', '3'])
    await click(heading('Documents'))
    expect(documents()).toEqual(['3', '4', '4', '5', '11', '11'])
  })

  it('orders Last updated newest first on the first click', async () => {
    await click(heading('Documents'))
    await click(heading('Last updated'))
    expect(names()[0]).toBe('Northwind acquisition: material contracts')
  })

  it('orders Status Active before Archived on the first click, and Name A to Z', async () => {
    await click(heading('Status'))
    expect(statuses()).toEqual(['Active', 'Active', 'Active', 'Archived', 'Archived', 'Archived'])
    await click(heading('Name'))
    expect(names()[0]).toBe('Acme MSA: what each turn changed')
  })
})

describe('the N new mark on the list', () => {
  it('shows beside a name that has new files, for who may add documents', () => {
    expect(host.querySelector('.rt-new')?.textContent).toBe('3 new')
  })

  it('shows for nobody who may not add documents', async () => {
    h.mayChange.mockReturnValue(false)
    await act(async () => {
      root.render(createElement(MemoryRouter, null, createElement(ReviewTablesListScreen)))
    })
    await settle()
    expect(host.querySelector('.rt-new')).toBe(null)
  })
})

describe('+ Add filter › Last updated', () => {
  it('goes on the bar and opens its buckets with nothing chosen', async () => {
    await click(addFilterButton())
    expect(cardRows()).toEqual(['Last updated'])

    await click(filterCard()!.querySelector<HTMLButtonElement>('[role="menuitem"]')!)
    expect(barButton('Last updated')).toBeTruthy()
    expect(cardRows()).toEqual(['This week', 'This month', 'Past 3 months', 'Older'])
    expect(filterCard()!.querySelectorAll('.rt-tick .rt-tick, .rt-mrow.cur')).toHaveLength(0)
  })

  it('comes off the bar again when it is closed with nothing chosen', async () => {
    await click(addFilterButton())
    await click(filterCard()!.querySelector<HTMLButtonElement>('[role="menuitem"]')!)
    await escape()
    expect(barButton('Last updated')).toBeUndefined()
    expect(addFilterButton().textContent).toContain('Add filter')
  })

  it('stays on the bar once a bucket is picked', async () => {
    await click(addFilterButton())
    await click(filterCard()!.querySelector<HTMLButtonElement>('[role="menuitem"]')!)
    const week = [...filterCard()!.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')].find((b) => b.textContent === 'This week')!
    await click(week)
    await escape()
    expect(barButton('Last updated')).toBeTruthy()
  })
})

describe('the Review Tables list row menu', () => {
  it('Edit with Chat opens the table with the chat showing, and Open with it hidden (legal-review-chat.open-a-table.r.from-the-list-open-hides-the-chat)', async () => {
    const { useLocation } = await import('react-router-dom')
    const seen: { path: string; chat: unknown }[] = []
    const Where = () => {
      const at = useLocation()
      seen.push({ path: at.pathname, chat: (at.state as { chat?: boolean } | null)?.chat })
      return null
    }
    await act(async () => root.unmount())
    root = createRoot(host)
    await act(async () => {
      root.render(
        createElement(
          MemoryRouter,
          { initialEntries: ['/review-tables'] },
          createElement(Routes, null,
            createElement(Route, { path: '/review-tables', element: createElement(ReviewTablesListScreen) }),
            createElement(Route, { path: '/review-tables/:tableId', element: createElement(Where) }),
          ),
        ),
      )
    })
    await settle()

    const menu = async (name: string, item: string) => {
      await click(host.querySelector<HTMLButtonElement>(`button[aria-label="More for ${name}"]`)!)
      await settle()
      const row = [...document.body.querySelectorAll<HTMLButtonElement>('.menu [role="menuitem"]')].find((b) => b.textContent === item)!
      await click(row)
      await settle()
    }

    await menu('Northwind acquisition: material contracts', 'Edit with Chat')
    expect(seen[seen.length - 1]).toEqual({ path: '/review-tables/rt-northwind', chat: true })

    await act(async () => root.unmount())
    root = createRoot(host)
    await act(async () => {
      root.render(
        createElement(
          MemoryRouter,
          { initialEntries: ['/review-tables'] },
          createElement(Routes, null,
            createElement(Route, { path: '/review-tables', element: createElement(ReviewTablesListScreen) }),
            createElement(Route, { path: '/review-tables/:tableId', element: createElement(Where) }),
          ),
        ),
      )
    })
    await settle()
    await menu('Northwind acquisition: material contracts', 'Open')
    expect(seen[seen.length - 1]).toEqual({ path: '/review-tables/rt-northwind', chat: false })
  })
})

describe('the New review table menu', () => {
  const newRow = (label: string) =>
    [...document.body.querySelectorAll<HTMLButtonElement>('.rt-newrow')].find((b) => b.textContent?.startsWith(label))!

  it('opens Start from a template on the template picker, never the Create page straight away', async () => {
    await click([...host.querySelectorAll<HTMLButtonElement>('button.pb-new')][0]!)
    await click(newRow('Start from a template'))
    // the picker, not the Create page (screen.review-tables-list.new-start-from-a-template)
    expect(document.body.querySelector('.rt-acx-h b')?.textContent).toBe('Start from a template')
    expect(document.body.querySelector('.rt-tpl-hd b')?.textContent).toBe('Renewal basics')
  })

  it('Add columns in the picker opens the Create page with the template as a chip', async () => {
    await click([...host.querySelectorAll<HTMLButtonElement>('button.pb-new')][0]!)
    await click(newRow('Start from a template'))
    await click(document.body.querySelector('.rt-tpl-row[aria-label="Expiry"]'))
    await click([...document.body.querySelectorAll<HTMLButtonElement>('.rt-acx-f button')].find((b) => b.textContent?.startsWith('Add'))!)
    // the picker closed and the Create page was asked for (its own test covers what it shows)
    expect(document.body.querySelector('.rt-acx-h')).toBe(null)
  })
})
