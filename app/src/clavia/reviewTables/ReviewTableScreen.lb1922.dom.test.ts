// @vitest-environment happy-dom
// The cell card's Verified control and the unverify's message (LB-1922), each against the book row
// that decides it:
//   - legal-review-answer.unverify.t.click-to-unverify: the control's hover reads
//     "Verified · click to unverify";
//   - legal-review-answer.unverify.r.clicking-verified-sets-not-yet-verified: clicking it sets the
//     answer back to Not yet verified, keeping its value;
//   - legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification: the one
//     message area shows "Verification removed" with Undo, and the answer's History gets its line;
//   - legal-review-answer.unverify.r.undo-verifies-it-again: Undo verifies it again, by the person and
//     on the date it had before, not by whoever pressed Undo.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

const { default: ReviewTableScreen } = await import('./ReviewTableScreen')
const { resetReviewTables, setReviewTablesLatency, reviewTablesStore } = await import('@/data/reviewTables')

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

const cells = () => [...host.querySelectorAll<HTMLElement>('.rt .c.cell')]
const text = () => host.textContent ?? ''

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

describe('the Verified control on the cell card (LB-1922)', () => {
  it('reads Verified · click to unverify on a verified answer', async () => {
    await clickCell(cells()[0]!) // Our side, row 1: already Verified
    const verify = host.querySelector<HTMLElement>('.rv-side.pop .ci[aria-label="Unverify"]')
    expect(verify?.getAttribute('title')).toBe('Verified · click to unverify')
    expect(verify?.className).toContain('on')
    expect(verify?.className).toContain('ok')
  })

  it('takes the verification off, keeps the value, and shows Verification removed with Undo', async () => {
    await clickCell(cells()[0]!)
    await click(host.querySelector<HTMLElement>('.rv-side.pop .ci[aria-label="Unverify"]'))
    const answer = reviewTablesStore().answers.find((a) => a.id === 'ans-1')!
    expect(answer.verified).toBe(false)
    expect(answer.verifiedBy).toBeUndefined()
    expect(answer.value).toBe('Buyer')
    expect(text()).toContain('Verification removed')
    const undo = host.querySelector<HTMLElement>('.rv-toast .rv-tu')
    expect(undo?.textContent).toBe('Undo')
    // the control is back to Verify, in the same place
    expect(host.querySelector('.rv-side.pop .ci[aria-label="Verify"]')).toBeTruthy()
  })

  it('puts the verification back on Undo, by the person and on the date it had before', async () => {
    const before = reviewTablesStore().answers.find((a) => a.id === 'ans-1')!
    const wasBy = before.verifiedBy
    await clickCell(cells()[0]!)
    await click(host.querySelector<HTMLElement>('.rv-side.pop .ci[aria-label="Unverify"]'))
    await click(host.querySelector<HTMLElement>('.rv-toast .rv-tu'))
    const after = reviewTablesStore().answers.find((a) => a.id === 'ans-1')!
    expect(after.verified).toBe(true)
    expect(after.verifiedBy).toBe(wasBy)
    expect(after.verifiedOn).toBe(before.verifiedOn)
  })

  it('adds one History line, removed the verification', async () => {
    await clickCell(cells()[0]!)
    await click(host.querySelector<HTMLElement>('.rv-side.pop .ci[aria-label="Unverify"]'))
    const history = reviewTablesStore().history
    expect(history[history.length - 1]!.what).toBe('removed the verification')
  })

  it('says nothing when the call is refused, so no act that wrote nothing is reported', async () => {
    // the card is drawn for the person on screen (Roger), but the call is refused: the signed-in
    // person the store acts as is a View one (legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer)
    await clickCell(cells()[0]!)
    const store = reviewTablesStore()
    store.meId = 'grace'
    store.people = store.people.map((p) => (p.id === 'grace' ? { ...p, legalAdmin: false } : p))
    store.roles.push({ tableId: 'rt-northwind', personId: 'grace', role: 'view' })

    await click(host.querySelector<HTMLElement>('.rv-side.pop .ci[aria-label="Unverify"]'))

    const answer = reviewTablesStore().answers.find((a) => a.id === 'ans-1')!
    expect(answer.verified).toBe(true)
    expect(text()).not.toContain('Verification removed')
    expect(host.querySelector('.rv-toast .rv-tu')).toBeNull()
  })
})
