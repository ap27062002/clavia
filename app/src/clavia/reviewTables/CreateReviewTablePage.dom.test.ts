// @vitest-environment happy-dom
// The Create New Review Table page's behaviour (LB-1987, screen.review-create-page), each against the
// book row that decides it:
//   - a file that is not PDF, DOC or DOCX is refused before upload, with the book's own words
//     (legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types);
//   - files picked or dropped show as chips, with their × taking one off
//     (…r.chips-show-what-was-chosen);
//   - Send is off with no text and no chip, and on with either
//     (…r.send-is-on-with-text-or-a-chip);
//   - Send makes the table in the sample store and opens it.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { resetReviewTables, reviewTablesStore, setReviewTablesLatency } from '@/data/reviewTables'

const { default: CreateReviewTablePage } = await import('./CreateReviewTablePage')

setReviewTablesLatency(0)

let root: Root
let host: HTMLElement

const settle = async () => {
  await act(async () => {
    await new Promise((r) => setTimeout(r, 5))
  })
}

const box = () => host.querySelector<HTMLTextAreaElement>('textarea')!
const send = () => host.querySelector<HTMLButtonElement>('button[aria-label="Send"]')!
const chips = () => [...host.querySelectorAll('.rt-cr-chips > span')].map((s) => s.textContent)
const pickFiles = async (names: string[]) => {
  const input = host.querySelector<HTMLInputElement>('input[type="file"]')!
  Object.defineProperty(input, 'files', {
    configurable: true,
    value: names.map((n) => new File(['x'], n)),
  })
  await act(async () => input.dispatchEvent(new Event('change', { bubbles: true })))
  await settle()
}
const type = async (words: string) => {
  await act(async () => {
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!
    setter.call(box(), words)
    box().dispatchEvent(new Event('input', { bubbles: true }))
  })
  await settle()
}

beforeEach(async () => {
  resetReviewTables()
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  window.localStorage.clear()
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(createElement(MemoryRouter, null, createElement(CreateReviewTablePage)))
  })
  await settle()
})

afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('the Create New Review Table page', () => {
  it('shows the back link, the heading, the ask box and the + menu’s four ways', async () => {
    expect(host.textContent).toContain('Review tables')
    expect(host.querySelector('h2')?.textContent).toContain('New review table')
    expect(box().getAttribute('placeholder')).toBe('Add the documents, and say what you need to know from them')

    await act(async () => host.querySelector<HTMLButtonElement>('[data-tq="plus"]')!.click())
    const rows = [...host.querySelectorAll('.rt-cr-mrow')].map((b) => b.textContent)
    expect(rows).toEqual([
      'Upload files',
      'Repository',
      'Connect SharePoint in Settings',
      'Connect Google Drive in Settings',
    ])
  })

  it('refuses a file that is not PDF, DOC or DOCX before upload, with the book’s words', async () => {
    await pickFiles(['a png of a signed page.png'])
    expect(host.textContent).toContain('Only PDF, DOC and DOCX files can be added.')
    expect(chips()).toEqual([])
  })

  it('adds the PDF, DOC and DOCX files of the same pick as chips', async () => {
    await pickFiles(['Brightline MSA.pdf', 'a png of a signed page.png'])
    expect(chips()).toEqual(['Brightline MSA.pdf'])
    expect(host.textContent).toContain('Only PDF, DOC and DOCX files can be added.')
  })

  it('adds a file dropped onto the box, and refuses a dropped PNG', async () => {
    const boxEl = host.querySelector('form')!
    const drop = async (names: string[]) => {
      const dataTransfer = { files: names.map((n) => new File(['x'], n)) }
      await act(async () => {
        const e = new Event('drop', { bubbles: true, cancelable: true })
        Object.defineProperty(e, 'dataTransfer', { value: dataTransfer })
        boxEl.dispatchEvent(e)
      })
      await settle()
    }
    await drop(['Halden supply agreement.docx'])
    expect(chips()).toEqual(['Halden supply agreement.docx'])
    await drop(['a signed page.png'])
    expect(chips()).toEqual(['Halden supply agreement.docx'])
  })

  it('takes a chip off with its ×', async () => {
    await pickFiles(['Brightline MSA.pdf'])
    await act(async () => host.querySelector<HTMLButtonElement>('.rt-cr-at button')!.click())
    expect(chips()).toEqual([])
  })

  it('keeps Send off with nothing, and on with words or a chip', async () => {
    expect(send().disabled).toBe(true)
    await type('   ')
    expect(send().disabled).toBe(true)
    await type('find the notice period')
    expect(send().disabled).toBe(false)
    await type('')
    expect(send().disabled).toBe(true)
    await pickFiles(['Brightline MSA.pdf'])
    expect(send().disabled).toBe(false)
  })

  it('makes the table in the sample store on Send, with the chips as its rows', async () => {
    await pickFiles(['Brightline MSA.pdf'])
    await type('supplier MSAs renewing next year')
    await act(async () => send().click())
    await settle()
    const store = reviewTablesStore()
    const table = store.tables[0]
    expect(table.name).toBe('supplier MSAs renewing next year')
    expect(table.sources).toEqual(['Uploaded'])
    expect(table.documents).toBe(1)
    expect(store.rows.filter((r) => r.tableId === table.id)).toHaveLength(1)
    expect(store.documents.filter((d) => d.tableId === table.id).map((d) => d.name)).toEqual(['Brightline MSA.pdf'])
  })
})
