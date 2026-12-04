// @vitest-environment happy-dom
// A page still open on a table that is deleted closes with the rule's own words (LB-1951):
// legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends — a save from the page
// writes nothing, and the page shows "This review table was deleted." (also
// legal-review-table.r.losing-access-closes-the-table-with-its-message).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

const { default: ReviewTableScreen } = await import('./ReviewTableScreen')
const { deleteReviewTable, resetReviewTables, reviewTablesStore, setAnswer, setReviewTablesLatency } = await import('@/data/reviewTables')

let root: Root
let host: HTMLElement

const settle = async () => {
  await act(async () => {
    await new Promise((r) => setTimeout(r, 10))
  })
}

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  resetReviewTables()
  setReviewTablesLatency(0)
  host = document.createElement('div')
  document.body.appendChild(host)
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
})

afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('the page still open when its table is deleted (LB-1951)', () => {
  it('closes with "This review table was deleted." and a save from it writes nothing', async () => {
    expect(host.textContent).toContain('Northwind acquisition: material contracts')
    const answersBefore = reviewTablesStore().answers.length
    expect(answersBefore).toBeGreaterThan(0)

    await act(async () => {
      await deleteReviewTable('rt-northwind')
    })
    await settle()
    expect(host.textContent).toContain('This review table was deleted.')

    // the save Grace's open page sends writes nothing: the table's own answers are gone with it and
    // the save puts none back
    const answersAfterDelete = reviewTablesStore().answers.length
    expect(reviewTablesStore().answers.some((a) => a.tableId === 'rt-northwind')).toBe(false)
    await act(async () => {
      await setAnswer('rt-northwind', 'row-1', 'col-1', 'Buyer')
    })
    await settle()
    expect(reviewTablesStore().answers.length).toBe(answersAfterDelete)
    expect(reviewTablesStore().answers.some((a) => a.tableId === 'rt-northwind')).toBe(false)
    expect(host.textContent).toContain('This review table was deleted.')
  })
})
