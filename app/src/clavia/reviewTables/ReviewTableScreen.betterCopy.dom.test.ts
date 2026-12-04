// @vitest-environment happy-dom
// Upload a better copy on the table screen (LB-1874, legal-review-row.upload-a-better-copy): the row's
// line and link, the dialog, the two sentences and the Unreadable mark, each against the book row that
// decides it.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { toast } from 'sonner'

// who may change documents, so one test can be a person with Review only
const flags = vi.hoisted(() => ({ mayChange: true }))
vi.mock('@/data/reviewTables', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/reviewTables')>()
  return {
    ...actual,
    mayChangeDocuments: (...args: Parameters<typeof actual.mayChangeDocuments>) =>
      flags.mayChange && actual.mayChangeDocuments(...args),
  }
})
vi.mock('sonner', () => ({ toast: Object.assign(vi.fn(), { success: vi.fn(), error: vi.fn(), info: vi.fn() }) }))

const { default: ReviewTableScreen } = await import('./ReviewTableScreen')
const { archiveReviewTable, resetReviewTables, reviewTablesStore, setReviewTablesLatency } = await import(
  '@/data/reviewTables'
)

let root: Root
let host: HTMLElement

const settle = async () => {
  await act(async () => {
    await new Promise((r) => setTimeout(r, 10))
  })
}

/** Open the screen on one table, as the person the sample says is signed in. */
const mount = async (tableId = 'rt-northwind') => {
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

const escape = async () => {
  await act(async () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })))
  await settle()
}

const text = () => host.textContent ?? ''
const unreadableLane = () => host.querySelector<HTMLElement>('.rt .c.cell.u1')

/** The Unreadable row of Northwind. */
const unreadableRow = () => reviewTablesStore().rows.find((r) => r.unreadable && r.tableId === 'rt-northwind')!

/** A file chosen in the dialog's own input, the way a pick from the computer arrives. */
const chooseFile = async (name: string) => {
  const input = host.querySelector<HTMLInputElement>('.acx input[type="file"]')!
  expect(input).toBeTruthy()
  Object.defineProperty(input, 'files', { value: [new File(['x'], name)], configurable: true })
  await act(async () => input.dispatchEvent(new Event('change', { bubbles: true })))
  await settle()
}

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  flags.mayChange = true
  vi.mocked(toast.error).mockReset()
  vi.mocked(toast.success).mockReset()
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

describe('an unreadable row (legal-review-row.r.an-unreadable-row-says-so-under-its-name)', () => {
  it('shows the book’s line and Upload a better copy under its name for a Legal Admin', async () => {
    expect(text()).toContain('No text could be read from this file.')
    expect(unreadableLane()!.querySelector('.reup')?.textContent).toBe('Upload a better copy')
    expect(host.querySelector('.rt .c.nm.unr .ut')?.textContent).toBe('Unreadable')
  })

  it('shows no line and no link to a person who may not add documents', async () => {
    flags.mayChange = false
    await act(async () => root.unmount())
    await mount()
    expect(unreadableLane()).toBeNull()
    expect(text()).not.toContain('No text could be read from this file.')
    expect(text()).not.toContain('Upload a better copy')
    // every cell of the row still reads Unreadable
    expect(text()).toContain('Unreadable')
  })

  it('shows no link on an archived table', async () => {
    await act(async () => {
      await archiveReviewTable('rt-northwind')
    })
    await settle()
    expect(unreadableLane()).toBeNull()
    expect(text()).not.toContain('Upload a better copy')
  })
})

describe('the Upload a better copy dialog (screen.review-better-copy-dialog)', () => {
  it('opens with the book’s sentence, Choose a file and Cancel', async () => {
    await click(unreadableLane()!.querySelector('.reup'))
    const dialog = host.querySelector('.acx')!
    expect(dialog).toBeTruthy()
    expect(dialog.textContent).toContain(
      'Orbis — Services agreement.pdf has no text Clavia can read. Upload a PDF or Word copy and Clavia reads it again.',
    )
    const buttons = [...dialog.querySelectorAll<HTMLElement>('.acx-f button')].map((b) => b.textContent)
    expect(buttons).toEqual(['Cancel', 'Choose a file (PDF, DOC, DOCX)'])
  })

  it('Cancel closes it and changes nothing (screen.review-better-copy-dialog.cancel)', async () => {
    const before = { ...unreadableRow() }
    await click(unreadableLane()!.querySelector('.reup'))
    await click([...host.querySelectorAll<HTMLElement>('.acx-f button')].find((b) => b.textContent === 'Cancel')!)
    expect(host.querySelector('.acx')).toBeNull()
    expect({ ...reviewTablesStore().rows.find((r) => r.id === before.id) }).toEqual(before)
    expect(toast.success).not.toHaveBeenCalled()
  })

  it('Escape closes it (legal-review-table.r.escape-closes-the-topmost-first)', async () => {
    await click(unreadableLane()!.querySelector('.reup'))
    expect(host.querySelector('.acx')).toBeTruthy()
    await escape()
    expect(host.querySelector('.acx')).toBeNull()
  })

  it('refuses a file that is not PDF, DOC or DOCX before upload (…r.another-type-is-refused)', async () => {
    const row = unreadableRow()
    await click(unreadableLane()!.querySelector('.reup'))
    await chooseFile('page1.png')
    expect(host.querySelector('.acx')!.textContent).toContain('Only PDF, DOC and DOCX files can be added.')
    expect(reviewTablesStore().rows.find((r) => r.id === row.id)).toEqual(row)
    expect(unreadableLane()).toBeTruthy()
  })
})

describe('a chosen PDF, DOC or DOCX (…r.upload-better-copy-file-no-text)', () => {
  it('reads the row again, clears the Unreadable mark and says Its answers are in the table.', async () => {
    const row = unreadableRow()
    const assignee = row.assigneeId
    await click(unreadableLane()!.querySelector('.reup'))
    await chooseFile('Amendment 2 clean.docx')
    expect(toast.success).toHaveBeenCalledWith('Orbis — Services agreement.pdf read. Its answers are in the table.')
    const after = reviewTablesStore().rows.find((r) => r.id === row.id)!
    expect(after.unreadable).toBeUndefined()
    expect(after.file).toBe('Amendment 2 clean.docx')
    expect(after.assigneeId).toBe(assignee)
    expect(unreadableLane()).toBeNull()
    // its new answers are Not yet verified
    expect(reviewTablesStore().answers.filter((a) => a.rowId === row.id).every((a) => !a.verified)).toBe(true)
  })

  it('keeps the row Unreadable with its line and link when the copy still gives no text (…r.a-copy-still-with-no-text-stays-unreadable)', async () => {
    const row = unreadableRow()
    await click(unreadableLane()!.querySelector('.reup'))
    await chooseFile('Orbis scan.pdf')
    expect(reviewTablesStore().rows.find((r) => r.id === row.id)!.unreadable).toBe(true)
    expect(unreadableLane()).toBeTruthy()
    expect(text()).toContain('No text could be read from this file.')
    expect(unreadableLane()!.querySelector('.reup')?.textContent).toBe('Upload a better copy')
  })
})
