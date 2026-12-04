// @vitest-environment happy-dom
// The table screen's Undo after an Accept (LB-1829), against the book row that decides it:
//   - legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer: Answer updated carries Undo
//     while it shows (legal-review-table.r.undo-stays-10-seconds), and pressing it puts the old answer
//     back with the new reading waiting under it again.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

const { default: ReviewTableScreen } = await import('./ReviewTableScreen')
const { listHistory, resetReviewTables, reviewTablesStore, setReviewTablesLatency } = await import('@/data/reviewTables')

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

/** A click on a cell waits before it opens the card, so a double-click can edit in the cell instead. */
const clickCell = async (el: HTMLElement | null) => {
  expect(el).toBeTruthy()
  await act(async () => el!.click())
  await act(async () => {
    await new Promise((r) => setTimeout(r, 300))
  })
  await settle()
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

describe('Undo after an Accept (LB-1829)', () => {
  it('Answer updated carries Undo, and pressing it puts the old answer back with the reading waiting again', async () => {
    const waiting = reviewTablesStore().answers.find((a) => a.waiting)!
    const old = waiting.value
    const cell = [...host.querySelectorAll<HTMLElement>('.rt .c.cell')].find((c) => c.textContent?.includes('Yes · 30 days'))
    await clickCell(cell ?? host.querySelector<HTMLElement>('.rt .c.cell'))

    const accept = [...host.querySelectorAll<HTMLElement>('.rv-side.pop .altbox button')].find((b) => b.textContent === 'Accept')
    await click(accept)
    expect(reviewTablesStore().answers.find((a) => a.id === waiting.id)?.value).toBe('No')

    // the message says Answer updated and carries Undo while it shows
    const toast = host.querySelector<HTMLElement>('.rv-toast')
    expect(toast?.textContent).toContain('Answer updated')
    const undo = toast?.querySelector<HTMLElement>('.rv-tu')
    expect(undo?.textContent).toBe('Undo')

    await click(undo)
    const after = reviewTablesStore().answers.find((a) => a.id === waiting.id)!
    expect(after.value).toBe(old)
    expect(after.verified).toBe(true)
    expect(after.verifiedBy).toBe('Grace Coleman')
    expect(after.waiting?.value).toBe('No')
    expect(host.querySelector<HTMLElement>('.rv-toast')).toBeNull()

    // read back: reopening the card shows the old answer with Accept and Reject under it again
    await clickCell(cell ?? host.querySelector<HTMLElement>('.rt .c.cell'))
    expect(host.querySelector<HTMLElement>('.rv-side.pop .cp-v')?.textContent).toBe(old)
    const buttons = [...host.querySelectorAll<HTMLElement>('.rv-side.pop .altbox button')].map((b) => b.textContent)
    expect(buttons).toEqual(['Accept', 'Reject'])

    const newest = (await listHistory('rt-northwind')).at(-1)!
    expect(newest.what).toBe(`undid the re-run and went back to ${old}`)
  })
})
