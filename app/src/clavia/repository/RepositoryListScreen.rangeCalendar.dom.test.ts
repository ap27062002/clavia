// @vitest-environment happy-dom
// Atlas LB-886: Repository → End date filter → Custom range… The calendar's header ("November
// 2026") did nothing when clicked, and its weekday heads read "M T W T F S S" — its own one-off
// row — rather than DatePicker.tsx's "Mo Tu We Th Fr Sa Su", the row every other date field in
// the app (Intake's due-date picker, the Repository document page's date fields) uses.
//
// screen.repository-end-date-calendar (prd/screens/part-6-vault.md) already says this calendar
// is "built like Intake's own date picker ... in look and keys", quoting the PM request directly
// ("make sure this calendar picker and all is same as it is for the intake fields") — a code
// error, not a book gap. This test proves the header now opens a month grid, then a year grid
// (day → month → year, as DatePicker.tsx), and that picking a month or a year narrows back down,
// with the Back/Apply footer and the "Pick a start date" hint kept.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { RepositoryDeleteResult, RepositoryDownloadResult, RepositoryList, RepositoryRead } from '@/data/repository'

const ANSWER: RepositoryList = {
  rows: [],
  total: 0,
  all: 0,
  facets: { counterparty: [], type: [], status: [], source: [], endDate: [] },
  groups: [],
  inProcess: [],
  hasMore: false,
}
const listRead: RepositoryRead<RepositoryList> = {
  available: true,
  loading: false,
  forbidden: false,
  data: ANSWER,
  updatedAt: 1,
  refetch: () => undefined,
}

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  return {
    ...actual,
    useRepositoryList: () => listRead,
    useRepositoryDownload: () => ({
      run: async (): Promise<RepositoryDownloadResult> => ({ ok: false, forbidden: false, deleted: false, error: '' }),
      downloading: false,
    }),
    useRepositoryDelete: () => ({
      run: async (): Promise<RepositoryDeleteResult> => ({ ok: false, forbidden: false, deleted: false, error: '' }),
      deleting: false,
    }),
  }
})

// LB-731: Head now reads the person's own SharePoint connection the way the chat composer does
// (useSharePoint.ts, which calls useSignedInUser -> a live query client this narrow screen test
// has none of); not what this ticket tests, so it stands in as always hidden.
vi.mock('@/clavia/chat/useSharePoint', () => ({
  useSharePoint: () => ({ row: 'loading' as const, baseUrl: undefined, refetchToken: async () => undefined, connect: () => undefined }),
}))

const { default: RepositoryListScreen } = await import('./RepositoryListScreen')

let root: Root
let host: HTMLElement

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  host.className = 'cv-app'
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(
      createElement(
        MemoryRouter,
        { initialEntries: ['/repository'] },
        createElement(Routes, null, createElement(Route, { path: '/repository', element: createElement(RepositoryListScreen) })),
      ),
    )
  })
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

/** Opens the End date chip, then "Custom range…", landing on the day-view calendar. */
async function openRangeCalendar() {
  const chip = [...host.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent?.trim().startsWith('End date'))
  expect(chip, 'no End date chip').toBeTruthy()
  await act(async () => chip!.click())
  const custom = [...document.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent?.includes('Custom range'))
  expect(custom, 'no Custom range… row').toBeTruthy()
  await act(async () => custom!.click())
}

describe('the custom-range calendar behaves like the app\'s own date picker (LB-886)', () => {
  it('weekday heads are DatePicker.tsx\'s own two-letter row, not a one-off', async () => {
    await openRangeCalendar()
    const wk = document.querySelector('[data-calendar-weekdays]')
    expect(wk?.textContent).toBe('MoTuWeThFrSaSu')
  })

  it('clicking the header opens a month grid, then a year grid (day → month → year)', async () => {
    await openRangeCalendar()
    const header = () => document.querySelector<HTMLButtonElement>('[data-calendar-head] [data-calendar-heading]')
    expect(header()).toBeTruthy()
    expect(document.querySelector('[data-calendar-days]')).toBeTruthy() // day grid first
    expect(document.querySelector('[data-calendar-zoom]')).toBeFalsy()

    await act(async () => header()!.click())
    const monthGrid = document.querySelector('[data-calendar-zoom]')
    expect(monthGrid, 'no month grid after the first header click').toBeTruthy()
    expect(monthGrid!.querySelectorAll('button').length).toBe(12)

    await act(async () => header()!.click())
    const yearGrid = document.querySelector('[data-calendar-zoom]')
    expect(yearGrid, 'no year grid after the second header click').toBeTruthy()
    expect(yearGrid!.querySelectorAll('button').length).toBe(12)
    // at the top, the header is disabled rather than a dead-end button (DatePicker.tsx's own rule)
    expect(header()!.disabled).toBe(true)
  })

  it('picking a year narrows to its months, picking a month narrows to its days', async () => {
    await openRangeCalendar()
    const header = () => document.querySelector<HTMLButtonElement>('[data-calendar-head] [data-calendar-heading]')
    await act(async () => header()!.click()) // -> month
    await act(async () => header()!.click()) // -> year
    const firstYearBtn = document.querySelector<HTMLButtonElement>('[data-calendar-zoom] button')!
    const pickedYear = firstYearBtn.textContent
    await act(async () => firstYearBtn.click())
    // narrowed to the month grid, for that year
    const monthGrid = document.querySelector('[data-calendar-zoom]')
    expect(monthGrid).toBeTruthy()
    expect(document.querySelector('[data-calendar-days]')).toBeFalsy()
    expect(header()!.textContent).toBe(pickedYear)

    const firstMonthBtn = document.querySelector<HTMLButtonElement>('[data-calendar-zoom] button')!
    await act(async () => firstMonthBtn.click())
    // narrowed all the way back to the day grid
    expect(document.querySelector('[data-calendar-days]')).toBeTruthy()
    expect(document.querySelector('[data-calendar-zoom]')).toBeFalsy()
  })

  it('keeps the range parts: the hint, Back and Apply', async () => {
    await openRangeCalendar()
    expect(document.querySelector('.rp-cal-line')?.textContent).toBe('Pick a start date')
    const back = [...document.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent?.trim() === 'Back')
    const apply = [...document.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent?.trim() === 'Apply')
    expect(back, 'no Back').toBeTruthy()
    expect(apply, 'no Apply').toBeTruthy()
    expect(apply!.disabled).toBe(true) // off until both days are picked
  })

  it('a range can start in one year and end in another, reached through the year grid', async () => {
    await openRangeCalendar()
    const header = () => document.querySelector<HTMLButtonElement>('[data-calendar-head] [data-calendar-heading]')
    const inMonthDay = () => document.querySelector<HTMLButtonElement>('[data-calendar-days] [data-calendar-day]:not([data-outside])')!
    // start: the 1st of the month shown
    const startLabel = inMonthDay().getAttribute('aria-label')
    await act(async () => inMonthDay().click())
    // zoom out to years, page forward one block of 12, pick its first year, then its first month
    await act(async () => header()!.click())
    await act(async () => header()!.click())
    const next = document.querySelector<HTMLButtonElement>('[data-calendar-head] button[aria-label="Next years"]')
    expect(next, 'no Next years arrow in the year view').toBeTruthy()
    await act(async () => next!.click())
    const year = document.querySelector<HTMLButtonElement>('[data-calendar-zoom] button')!
    const endYear = year.textContent!
    await act(async () => year.click())
    await act(async () => document.querySelector<HTMLButtonElement>('[data-calendar-zoom] button')!.click())
    expect(header()!.textContent).toBe(`January ${endYear}`)
    // end: the 1st of that month, in another year
    const endLabel = inMonthDay().getAttribute('aria-label')
    await act(async () => inMonthDay().click())
    expect(endLabel).toContain(endYear)
    expect(startLabel).not.toContain(endYear)
    // the start pick survived the trip through the month and year views
    expect(document.querySelector('.rp-cal-line')?.textContent).not.toBe('Pick a start date')
    const apply = [...document.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent?.trim() === 'Apply')
    expect(apply!.disabled).toBe(false)
  })
})
