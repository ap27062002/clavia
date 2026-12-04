// @vitest-environment happy-dom
// The table screen's own behaviour for LB-1945, against the book rows that decide it:
//   - legal-review-answer.verify.r.off-on-two-possible-answers: the card's Verify is off while the
//     answer holds two possible answers, its hover reads Pick one of the two answers first., and a
//     press changes nothing;
//   - legal-review-answer.verify.r.undo-puts-back-only-answer-never: a verify shows Verified with
//     Undo for 10 seconds, and Undo puts back only that answer.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

// the message a press shows goes through sonner; the Toaster is not mounted in this host, so the call
// itself is what is checked
const toastMock = vi.hoisted(() =>
  Object.assign(vi.fn(), { dismiss: vi.fn(), error: vi.fn(), success: vi.fn(), info: vi.fn(), warning: vi.fn() }),
)
vi.mock('sonner', () => ({ toast: toastMock }))

const { default: ReviewTableScreen } = await import('./ReviewTableScreen')
const { resetReviewTables, setReviewTablesLatency, reviewTablesStore } = await import('@/data/reviewTables')

let root: Root
let host: HTMLElement

const settle = async () => {
  await act(async () => {
    await new Promise((r) => setTimeout(r, 10))
  })
}

const mount = async (tableId: string) => {
  root = createRoot(host)
  await act(async () => {
    root.render(
      createElement(
        MemoryRouter,
        { initialEntries: [`/review-tables/${tableId}`] },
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

const cells = () => [...host.querySelectorAll<HTMLElement>('.rt .c.cell')]

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  resetReviewTables()
  setReviewTablesLatency(0)
  toastMock.mockClear()
  host = document.createElement('div')
  document.body.appendChild(host)
})

afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('Verify off on two possible answers (LB-1945)', () => {
  it('draws Verify off with its hover on the answer that holds two readings, and a press changes nothing', async () => {
    await mount('rt-supplier')
    const two = reviewTablesStore().answers.find((a) => a.twoAnswers?.length)!
    const cell = cells().find((c) => c.textContent?.includes('60 days'))
    await clickCell(cell ?? cells()[0]!)

    const verify = host.querySelector<HTMLElement>('.rv-side.pop .ci[aria-label="Verify"]')
    expect(verify).toBeTruthy()
    expect(verify!.className).toContain('off')
    expect(verify!.getAttribute('title')).toBe('Pick one of the two answers first.')
    await click(verify)
    const after = reviewTablesStore().answers.find((a) => a.id === two.id)!
    expect(after.verified).toBe(false)
    expect(after.needsReview).toBe(true)
    expect(after.twoAnswers).toHaveLength(2)
    // no message: a refused verify says nothing
    expect(host.querySelector('.rv-toast')).toBeNull()
  })

  it('keeps Verify on for an answer that holds no two readings', async () => {
    await mount('rt-northwind')
    const cell = cells().find((c) => c.textContent?.includes('30 Jun 2027'))
    await clickCell(cell ?? cells()[0]!)
    const verify = host.querySelector<HTMLElement>('.rv-side.pop .ci[aria-label="Verify"]')
    expect(verify).toBeTruthy()
    expect(verify!.className).not.toContain('off')
    expect(verify!.getAttribute('title')).toBe('Verify')
  })

  it('Verify all in this column says the two-reading answer was left to pick first', async () => {
    // legal-review-answer.verify-all-in-a-column.t.two-possible-answers-pick-first
    await mount('rt-supplier')
    const head = [...host.querySelectorAll<HTMLElement>('.rt .h [data-col]')].find((c) =>
      c.textContent?.includes('Notice period'),
    )
    await click(head ?? null)
    const item = [...document.body.querySelectorAll<HTMLElement>('.menu [role="menuitem"]')].find(
      (b) => b.textContent === 'Verify all in this column',
    )
    await click(item ?? null)
    expect(toastMock.success).toHaveBeenCalledWith(
      '0 answers verified. One answer has two possible answers; pick one first.',
    )
  })
})

describe('Undo puts back only that answer (LB-1945)', () => {
  it('shows Verified with Undo, and Undo puts that one answer back', async () => {
    await mount('rt-northwind')
    const cell = cells().find((c) => c.textContent?.includes('30 Jun 2027'))
    await clickCell(cell ?? cells()[0]!)
    // a snapshot: reviewTablesStore() hands out the live store, which a verify mutates in place
    const before = { ...reviewTablesStore().answers.find((a) => a.id === 'ans-2')! }
    expect(before.verified).toBe(false)
    expect(before.needsReview).toBe(true)

    await click(host.querySelector<HTMLElement>('.rv-side.pop .ci[aria-label="Verify"]'))
    const toast = host.querySelector<HTMLElement>('.rv-toast')
    expect(toast?.textContent).toContain('Verified')
    expect(toast?.querySelector('.rv-tu')?.textContent).toBe('Undo')
    expect(reviewTablesStore().answers.find((a) => a.id === 'ans-2')?.verified).toBe(true)

    await click(host.querySelector<HTMLElement>('.rv-toast .rv-tu'))
    const after = reviewTablesStore().answers.find((a) => a.id === 'ans-2')!
    expect(after).toEqual(before)
    expect(after.verified).toBe(false)
    expect(after.needsReview).toBe(true)
    expect(after.verifiedBy).toBeUndefined()
  })
})
