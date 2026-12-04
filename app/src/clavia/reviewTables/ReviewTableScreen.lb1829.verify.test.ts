// @vitest-environment happy-dom
// LB-1829 verify, against the book rows that decide it:
//   - legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer: Undo on Answer updated puts back
//     only that answer as it was before the Accept, verified or edited as it was, with the new reading
//     waiting under it again with Accept and Reject, and writes History's line for the undid re-run.
//   - legal-review-table.r.undo-stays-10-seconds: the message with Undo stays 10 seconds.
//   - legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing: an act on a removed answer changes
//     nothing.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

const { default: ReviewTableScreen } = await import('./ReviewTableScreen')
const { listAnswers, listHistory, resetReviewTables, reviewTablesStore, setReviewTablesLatency, undoAccept } =
  await import('@/data/reviewTables')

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

const click = async (el: HTMLElement | null | undefined) => {
  expect(el).toBeTruthy()
  await act(async () => el!.click())
  await settle()
}

/** A click on a cell waits before it opens the card (so a double-click can edit in the cell instead). */
const clickCell = async (el: HTMLElement | null | undefined) => {
  expect(el).toBeTruthy()
  await act(async () => el!.click())
  await act(async () => {
    await new Promise((r) => setTimeout(r, 300))
  })
  await settle()
}

const waitingCell = () =>
  [...host.querySelectorAll<HTMLElement>('.rt .c.cell')].find((c) => c.textContent?.includes('Yes · 30 days')) ?? null

const acceptButton = () =>
  [...host.querySelectorAll<HTMLElement>('.rv-side.pop .altbox button')].find((b) => b.textContent === 'Accept')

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

describe('LB-1829 Undo after an Accept', () => {
  it('ask 1: Answer updated carries Undo while it shows', async () => {
    const waiting = reviewTablesStore().answers.find((a) => a.waiting)!
    await clickCell(waitingCell())
    await click(acceptButton())

    const toast = host.querySelector<HTMLElement>('.rv-toast')
    expect(toast?.textContent).toContain('Answer updated')
    expect(toast?.querySelector<HTMLElement>('.rv-tu')?.textContent).toBe('Undo')
    expect(reviewTablesStore().answers.find((a) => a.id === waiting.id)?.value).toBe('No')
  })

  it('ask 2: Undo puts back only that answer as it was, with the new reading waiting again', async () => {
    const answersBefore = (await listAnswers('rt-northwind')).map((a) => ({ ...a }))
    const waiting = answersBefore.find((a) => a.waiting)!
    const old = waiting.value

    await clickCell(waitingCell())
    await click(acceptButton())
    expect(reviewTablesStore().answers.find((a) => a.id === waiting.id)?.value).toBe('No')

    await click(host.querySelector<HTMLElement>('.rv-toast .rv-tu'))

    const after = (await listAnswers('rt-northwind')).find((a) => a.id === waiting.id)!
    expect(after.value).toBe(old)
    expect(after.verified).toBe(true)
    expect(after.verifiedBy).toBe(waiting.verifiedBy)
    expect(after.needsReview).toBe(waiting.needsReview)
    expect(after.waiting).toEqual(waiting.waiting)

    // only that answer: every other answer is exactly as it was
    const restAfter = (await listAnswers('rt-northwind')).filter((a) => a.id !== waiting.id)
    const restBefore = answersBefore.filter((a) => a.id !== waiting.id)
    expect(restAfter).toEqual(restBefore)

    // the message and its Undo are gone, and the toast says nothing
    expect(host.querySelector<HTMLElement>('.rv-toast')).toBeNull()

    // read back: reopening the card shows the old answer, Verified by Grace, with the reading under it
    await clickCell(waitingCell())
    const card = host.querySelector<HTMLElement>('.rv-side.pop')!
    expect(card.querySelector<HTMLElement>('.cp-v')?.textContent).toBe(old)
    expect(card.querySelector<HTMLElement>('.cp-st.ok')?.textContent).toContain('Verified by Grace Coleman')
    expect(card.querySelector<HTMLElement>('.altbox .alv')?.textContent).toBe(waiting.waiting!.value)
    expect([...card.querySelectorAll<HTMLElement>('.altbox button')].map((b) => b.textContent)).toEqual(['Accept', 'Reject'])
  })

  it('ask 3: History\u2019s newest line reads undid the re-run and went back to the old answer', async () => {
    const waiting = reviewTablesStore().answers.find((a) => a.waiting)!
    const old = waiting.value

    await clickCell(waitingCell())
    await click(acceptButton())
    await click(host.querySelector<HTMLElement>('.rv-toast .rv-tu'))

    const newest = (await listHistory('rt-northwind')).at(-1)!
    expect(newest.what).toBe(`undid the re-run and went back to ${old}`)
    expect(newest.actorId).toBe('roger')

    // read back: the reopened card's History shows that line, after the person's name
    // (legal-review-answer.reread.t.history-undid-rerun)
    await clickCell(waitingCell())
    await click(host.querySelector<HTMLElement>('.rv-side.pop button[aria-label="History"]'))
    const line = [...host.querySelectorAll<HTMLElement>('.rv-side.pop .hs li p')].at(-1)!
    expect(line.querySelector('b')?.textContent).toBe('Roger Bennett')
    expect(line.textContent?.replace('Roger Bennett ', '')).toBe(`undid the re-run and went back to ${old}`)
  })

  it('ask 2 (edited): an answer edited by hand comes back edited as it was, with the reading waiting', async () => {
    const { acceptRerun, setAnswer } = await import('@/data/reviewTables')
    await act(async () => {
      await setAnswer('rt-northwind', 'row-3', 'col-2', '1 Mar 2027')
    })
    const edited = (await listAnswers('rt-northwind')).find((a) => a.rowId === 'row-3' && a.columnId === 'col-2')!
    const accepted = (await act(async () => acceptRerun('rt-northwind', edited.id, '1 Apr 2027')))!

    await act(async () => {
      await undoAccept(accepted)
    })
    const after = (await listAnswers('rt-northwind')).find((a) => a.id === edited.id)!
    expect(after.value).toBe('1 Mar 2027')
    expect(after.verified).toBe(edited.verified)
    expect(after.editedByHand).toBe(edited.editedByHand)
    expect(after.waiting).toEqual(edited.waiting)
  })

  it('time: the message and its Undo go after 10 seconds', async () => {
    await clickCell(waitingCell())
    await click(acceptButton())
    expect(host.querySelector<HTMLElement>('.rv-toast')).not.toBeNull()

    await act(async () => {
      await new Promise((r) => setTimeout(r, 10_200))
    })
    expect(host.querySelector<HTMLElement>('.rv-toast')).toBeNull()
  }, 15_000)

  it('deleted-link: an Undo for an answer that is gone changes nothing', async () => {
    const waiting = reviewTablesStore().answers.find((a) => a.waiting)!
    await clickCell(waitingCell())
    await click(acceptButton())
    const accepted = reviewTablesStore().answers.find((a) => a.id === waiting.id)!
    const historyBefore = (await listHistory('rt-northwind')).length
    const answersBefore = await listAnswers('rt-northwind')

    expect(await act(async () => undoAccept({ ...accepted, id: 'ans-gone', kind: 'answer', before: waiting }))).toBe(false)
    expect((await listHistory('rt-northwind')).length).toBe(historyBefore)
    expect(await listAnswers('rt-northwind')).toEqual(answersBefore)
  })
})