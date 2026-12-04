// @vitest-environment happy-dom
// The New review table page's behaviour (LB-1987), each against the book row that decides it:
//   - opened from Start from a template it is the Create page (screen.review-create-page): the back
//     link, the heading, the ask box, and the + menu's two items, Upload files and Add from Repository
//     (screen.review-create-page.plus-menu, dec.2026-12-03.the-create-pages-plus-menu-has-two-items);
//   - a file that is not PDF, DOC or DOCX is refused before upload, with the book's own words
//     (legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types);
//   - files picked or dropped show as chips, with their × taking one off (…r.chips-show-what-was-chosen);
//   - Send is off with no text and no chip, and on with either (…r.send-is-on-with-text-or-a-chip);
//   - with no documents, Clavia asks for them (legal-review-table.start-from-a-template.r.with-no-
//     documents-clavia-asks-for-them);
//   - Send reads the documents and then shows them, then the columns, and Build table makes the table
//     from the documents still ticked and the columns still there
//     (legal-review-table.start-from-a-question.r.the-table-is-made-from-what-is-kept);
//   - opened from Start in chat it is question-first (screen.review-question-page): What do you want
//     to find out?, one ask box, All sources and the example questions
//     (legal-review-chat.send-from-the-question-page.r.the-page-asks-what-you-want-to-find-out);
//   - on that page an example question sends at once, three spaces keep Send off, and words left
//     unsent are kept as a draft in that browser and read back
//     (legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { resetReviewTables, reviewTablesStore, setReviewTablesLatency } from '@/data/reviewTables'
import { setCreateFlowStepMs } from './createPageModel'
import type { TemplateChip } from './templatePicker'

const { default: CreateReviewTablePage, EXAMPLE_QUESTIONS } = await import('./CreateReviewTablePage')

setReviewTablesLatency(0)
setCreateFlowStepMs(0)

let root: Root
let host: HTMLElement
let path = ''

function Probe() {
  path = useLocation().pathname
  return null
}

const settle = async () => {
  await act(async () => {
    await new Promise((r) => setTimeout(r, 5))
  })
}

const box = () => host.querySelector<HTMLTextAreaElement>('textarea')!
const send = () => host.querySelector<HTMLButtonElement>('button[aria-label="Send"]')!
const chips = () => [...host.querySelectorAll('.rt-tq-chips > span')].map((s) => s.textContent)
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
const click = async (el: Element | null | undefined) => {
  await act(async () => (el as HTMLElement).click())
  await settle()
}

/** Open the page on one of the two ways, with the template chips the picker handed over. */
const open = async (templateChips?: TemplateChip[]) => {
  await act(async () => {
    root.render(
      createElement(
        MemoryRouter,
        { initialEntries: [{ pathname: '/review-tables/new', state: templateChips ? { templateChips } : { question: true } } as never] },
        createElement(Probe),
        createElement(
          Routes,
          null,
          createElement(Route, { path: '/review-tables/new', element: createElement(CreateReviewTablePage) }),
          createElement(Route, { path: '/review-tables/:tableId', element: createElement('p', null, 'the table') }),
        ),
      ),
    )
  })
  await settle()
}

const TEMPLATE: TemplateChip = {
  templateId: 'tpl-renewals',
  name: 'Renewal basics',
  fields: ['Expiry', 'Auto-renewal'],
  columns: [
    { name: 'Expiry', question: 'When does the current term end?', type: 'date' },
    { name: 'Auto-renewal', question: 'Does it renew on its own, and on how much notice?', type: 'text' },
  ],
}

beforeEach(async () => {
  resetReviewTables()
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  window.localStorage.clear()
  path = ''
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})

afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('the Create page (Start from a template)', () => {
  beforeEach(async () => open([TEMPLATE]))

  it('shows the back link, the heading, the ask box and the + menu’s two items', async () => {
    expect(host.textContent).toContain('Review tables')
    expect(host.querySelector('h2')?.textContent).toContain('New review table')
    expect(box().getAttribute('placeholder')).toBe('Add the documents, and say what you need to know from them')

    await click(host.querySelector('[data-tq="plus"]'))
    const rows = [...host.querySelectorAll('.rt-tq-m [role="menuitem"]')].map((b) => b.textContent)
    expect(rows).toEqual(['Upload files', 'Add from Repository'])
  })

  it('shows the template as a chip above the text', async () => {
    expect(chips()).toEqual(['Renewal basics'])
  })

  it('refuses a file that is not PDF, DOC or DOCX before upload, with the book’s words', async () => {
    await pickFiles(['a png of a signed page.png'])
    expect(host.textContent).toContain('Only PDF, DOC and DOCX files can be added.')
    expect(chips()).toEqual(['Renewal basics'])
  })

  it('adds the PDF, DOC and DOCX files of the same pick as chips', async () => {
    await pickFiles(['Brightline MSA.pdf', 'a png of a signed page.png'])
    expect(chips()).toEqual(['Renewal basics', 'Brightline MSA.pdf'])
    expect(host.textContent).toContain('Only PDF, DOC and DOCX files can be added.')
  })

  it('adds a file dropped onto the box, and refuses a dropped PNG', async () => {
    const boxEl = host.querySelector('form')!
    const drop = async (names: string[]) => {
      await act(async () => {
        const e = new Event('drop', { bubbles: true, cancelable: true })
        Object.defineProperty(e, 'dataTransfer', { value: { files: names.map((n) => new File(['x'], n)) } })
        boxEl.dispatchEvent(e)
      })
      await settle()
    }
    await drop(['Halden supply agreement.docx'])
    expect(chips()).toEqual(['Renewal basics', 'Halden supply agreement.docx'])
    await drop(['a signed page.png'])
    expect(chips()).toEqual(['Renewal basics', 'Halden supply agreement.docx'])
  })

  it('takes a chip off with its ×', async () => {
    await pickFiles(['Brightline MSA.pdf'])
    await click(host.querySelector('.rt-tq-at button'))
    expect(chips()).toEqual(['Renewal basics'])
  })

  it('keeps Send off with nothing, and on with words or a chip', async () => {
    expect(send().disabled).toBe(false) // the template chip alone turns Send on
    await pickFiles(['Brightline MSA.pdf'])
    expect(send().disabled).toBe(false)
  })

  it('leaves the Create page’s draft alone when Start in chat is opened and left', async () => {
    await pickFiles(['Brightline MSA.pdf'])
    await type('supplier MSAs renewing next year')
    const key = Object.keys(window.localStorage).find((k) => k.startsWith('clavia.reviewTables.createDraft.'))!
    expect(JSON.parse(window.localStorage.getItem(key) ?? '{}')).toEqual({
      text: 'supplier MSAs renewing next year',
      chips: [
        { name: 'Renewal basics', source: 'template', fields: ['Expiry', 'Auto-renewal'], columns: TEMPLATE.columns },
        { name: 'Brightline MSA.pdf', source: 'computer' },
      ],
    })

    // Start in chat types its own words, then leaves without sending
    await act(async () => root.unmount())
    root = createRoot(host)
    await open()
    await type('a question that is still a draft')
    await act(async () => root.unmount())
    root = createRoot(host)
    await open([TEMPLATE])

    // the Create page's words and chips are all still there
    expect(box().value).toBe('supplier MSAs renewing next year')
    expect(chips()).toEqual(['Renewal basics', 'Brightline MSA.pdf'])
  })

  it('keeps a Create page draft of chips and no words when Start in chat is opened and left', async () => {
    // no words typed, so the Create page's draft is its chips alone
    await pickFiles(['Brightline MSA.pdf'])
    await act(async () => root.unmount())
    root = createRoot(host)
    await open()
    await type('a question that is still a draft')
    await act(async () => root.unmount())
    root = createRoot(host)
    await open([TEMPLATE])

    expect(box().value).toBe('')
    expect(chips()).toEqual(['Renewal basics', 'Brightline MSA.pdf'])
  })

  it('with no documents, asks for them in the book’s words', async () => {
    // the template chip is not a document: Send with nothing added asks for documents
    await click(send())
    expect(host.textContent).toContain('Which documents should I read?')
    expect(host.textContent).toContain('The template sets the columns; the rows come from the documents you add.')
  })

  it('reads the documents on Send, then shows them ticked, then the columns, and Build table makes the table', async () => {
    await pickFiles(['Brightline MSA.pdf'])
    await type('supplier MSAs renewing next year')
    await click(send())
    // the read list, every document ticked
    const rows = () => [...host.querySelectorAll('.rt-qf-docs label')]
    expect(rows().length).toBe(4) // four files uploaded, as the design reads four
    expect(rows().every((l) => (l.querySelector('input') as HTMLInputElement).checked)).toBe(true)
    // the columns: the card holding the words first, then the template's two picked fields
    const cards = [...host.querySelectorAll('.rt-qf-col')]
    expect(cards.map((c) => c.querySelector('b')?.textContent)).toEqual(['supplier MSAs renewing next year', 'Expiry', 'Auto-renewal'])
    expect(cards[0]?.querySelector('em')?.textContent).toBe('Your question')
    expect(host.textContent).toContain('4 documents · 3 columns')

    // untick one document and remove one column, then Build table
    await click(rows()[0]!.querySelector('input'))
    await click([...host.querySelectorAll('.rt-qf-col button')][0])
    expect(host.textContent).toContain('3 documents · 2 columns')
    await click(host.querySelector('.rt-qf-act .primary'))
    await settle()

    const store = reviewTablesStore()
    const table = store.tables[0]!
    expect(table.name).toBe('Renewal basics')
    expect(store.rows.filter((r) => r.tableId === table.id)).toHaveLength(3)
    // the templates' columns come first, then the request's own
    // (legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first)
    expect(store.columns.filter((c) => c.tableId === table.id).map((c) => c.name)).toEqual(['Auto-renewal', 'supplier MSAs renewing next year'])
    expect(path).toBe(`/review-tables/${table.id}`)
  })
})

describe('the question-first page (Start in chat)', () => {
  beforeEach(async () => open())

  it('reads What do you want to find out?, its line, one box, All sources and the examples, in that order', async () => {
    expect(host.querySelector('.rt-qf-t')?.textContent).toBe('What do you want to find out?')
    expect(host.querySelector('.rt-cr-sub')?.textContent).toBe(
      'Ask a question about your contracts. Clavia finds the ones that matter, sets up the columns and answers.',
    )
    expect(host.querySelectorAll('textarea')).toHaveLength(1)
    expect(host.querySelector('.rt-qf-scope')?.textContent).toContain('All sources')
    expect([...host.querySelectorAll('.rt-qf-ch button')].map((b) => b.textContent)).toEqual([...EXAMPLE_QUESTIONS])
  })

  it('keeps Send off with no words, and on with a question', async () => {
    expect(send().disabled).toBe(true)
    await type('   ')
    expect(send().disabled).toBe(true)
    await type('which NDAs renew in the next 90 days?')
    expect(send().disabled).toBe(false)
  })

  it('keeps words left unsent as a draft in that browser, and reads them back on the next visit', async () => {
    await type('which NDAs renew in the next 90 days?')
    const key = Object.keys(window.localStorage).find((k) => k.startsWith('clavia.reviewTables.questionDraft.'))!
    expect(key).toBeTruthy()
    expect(JSON.parse(window.localStorage.getItem(key) ?? '{}')).toEqual({ text: 'which NDAs renew in the next 90 days?', chips: [] })

    // leaving without sending, then coming back: the words are still in the box
    await act(async () => root.unmount())
    root = createRoot(host)
    await open()
    expect(box().value).toBe('which NDAs renew in the next 90 days?')

    // a draft of spaces only is no draft
    await type('   ')
    expect(window.localStorage.getItem(key)).toBe(null)
  })

  it('sends an example question at once, searching then listing what it found', async () => {
    await click([...host.querySelectorAll('.rt-qf-ch button')][0])
    expect(host.textContent).toContain('Found 6 NDAs in 2 vaults')
    expect([...host.querySelectorAll('.rt-qf-docs label')]).toHaveLength(6)
    // the columns: the five the topics need, then one holding the question, marked, with no ×
    const cards = [...host.querySelectorAll('.rt-qf-col')]
    expect(cards).toHaveLength(6)
    expect(cards.at(-1)?.querySelector('em')?.textContent).toBe('Answers your question')
    expect(cards.at(-1)?.querySelector('button')).toBe(null)
    expect(host.textContent).toContain('Build table and answer')
    expect(host.textContent).toContain('6 documents · 6 columns')
  })

  it('makes the table from what is still ticked on Build table and answer', async () => {
    await click([...host.querySelectorAll('.rt-qf-ch button')][0])
    await click(host.querySelectorAll('.rt-qf-docs label input')[0])
    await click(host.querySelector('.rt-qf-act .primary'))
    await settle()
    const store = reviewTablesStore()
    const table = store.tables[0]!
    expect(store.rows.filter((r) => r.tableId === table.id)).toHaveLength(5)
    expect(path).toBe(`/review-tables/${table.id}`)
  })
})
