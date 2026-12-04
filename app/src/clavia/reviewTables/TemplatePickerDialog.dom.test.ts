// @vitest-environment happy-dom
// The Start-from-a-template picker (LB-1987, screen.review-template-picker), each state against the
// book row that decides it:
//   - nothing ticked: Templates 4, the open template's six fields, Select all, 0 of 6 fields selected,
//     Cancel and greyed Add columns (legal-review-table.start-from-a-template.r.the-picked-fields-
//     become-a-chip);
//   - one field ticked, some ticked (the Select all box shows the some mark), all ticked;
//   - picks across two templates, each template keeping its own ticks and its count;
//   - Add columns hands every ticked field over, template by template
//     (.r.fields-of-several-templates);
//   - the pencil opens the Edit field card with the book's seven answer types and no Clause text
//     (dec.2026-12-02.seven-answer-types-with-yes-no).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { resetReviewTables, setReviewTablesLatency } from '@/data/reviewTables'
import TemplatePickerDialog from './TemplatePickerDialog'
import type { TemplateChip } from './templatePicker'

setReviewTablesLatency(0)

let root: Root
let host: HTMLElement
let added: TemplateChip[] = []
let closed = 0

const settle = async () => {
  await act(async () => {
    await new Promise((r) => setTimeout(r, 5))
  })
}
const click = async (el: Element | null | undefined) => {
  await act(async () => (el as HTMLElement).click())
  await settle()
}
const rows = () => [...document.querySelectorAll<HTMLElement>('.rt-tpl-row')]
const fieldRows = () => rows().filter((r) => r.getAttribute('role') === 'checkbox')
const rowFor = (name: string) => fieldRows().find((r) => r.getAttribute('aria-label') === name)!
const templateRows = () => [...document.querySelectorAll<HTMLElement>('.rt-tpl-b')]
const addButton = () => [...document.querySelectorAll<HTMLButtonElement>('.rt-acx-f button')].find((b) => b.textContent?.startsWith('Add'))!
const selectedWords = () => document.querySelector('.rt-tpl-hd span')?.textContent
const allBox = () => document.querySelector('.rt-tpl-row.tp-all .rt-cbx')!

beforeEach(async () => {
  resetReviewTables()
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  added = []
  closed = 0
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(createElement(TemplatePickerDialog, { onClose: () => (closed += 1), onAddColumns: (c: TemplateChip[]) => (added = c) }))
  })
  await settle()
})

afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('the Start from a template picker', () => {
  it('opens with Templates 4, the first template’s six fields, Select all, 0 of 6 and Add columns off', async () => {
    expect(document.querySelector('.rt-acx-h b')?.textContent).toBe('Start from a template')
    expect(document.querySelector('.rt-tpl-lh')?.textContent).toContain('Templates')
    expect(document.querySelector('.rt-tpl-lh em')?.textContent).toBe('4')
    expect(templateRows().map((b) => b.querySelector('.t')?.textContent)).toEqual([
      'Renewal basics',
      'Supplier basics',
      'Change of control',
      'Contract basics',
    ])
    expect(document.querySelector('.rt-tpl-hd b')?.textContent).toBe('Renewal basics')
    expect(fieldRows().map((r) => r.getAttribute('aria-label'))).toEqual([
      'Expiry',
      'Auto-renewal',
      'Notice period',
      'Price increases',
      'Termination for convenience',
      'Renewal owner',
    ])
    expect(rows()[0]?.textContent).toContain('Select all')
    expect(selectedWords()).toBe('0 of 6 fields selected')
    expect(addButton().textContent).toBe('Add columns')
    expect(addButton().className).toContain('off')
  })

  it('ticks one field, and the count follows', async () => {
    await click(rowFor('Expiry'))
    expect(rowFor('Expiry').getAttribute('aria-checked')).toBe('true')
    expect(rowFor('Expiry').querySelector('.rt-cbx')?.className).toContain('on')
    expect(selectedWords()).toBe('1 of 6 fields selected')
    expect(addButton().textContent).toBe('Add column')
    expect(addButton().className).not.toContain('off')
  })

  it('shows the some mark on Select all with three of six ticked, and the on mark with all six', async () => {
    await click(rowFor('Expiry'))
    await click(rowFor('Notice period'))
    await click(rowFor('Renewal owner'))
    expect(selectedWords()).toBe('3 of 6 fields selected')
    expect(allBox().className).toContain('some')

    await click(rows()[0])
    expect(selectedWords()).toBe('6 of 6 fields selected')
    expect(allBox().className).toContain('on')
    expect(addButton().textContent).toBe('Add 6 columns')
  })

  it('keeps each template’s ticks and shows the open template’s count on its row', async () => {
    await click(rowFor('Expiry'))
    await click(rowFor('Notice period'))
    expect(templateRows()[0]?.querySelector('.rt-tpl-n')?.textContent).toBe('2')

    await click(templateRows()[1])
    expect(document.querySelector('.rt-tpl-hd b')?.textContent).toBe('Supplier basics')
    expect(selectedWords()).toBe('0 of 6 fields selected')
    await click(rowFor('Liability cap'))
    expect(templateRows()[1]?.querySelector('.rt-tpl-n')?.textContent).toBe('1')
    expect(templateRows()[0]?.querySelector('.rt-tpl-n')?.textContent).toBe('2')

    await click(addButton())
    expect(added.map((c) => c.name)).toEqual(['Renewal basics', 'Supplier basics'])
    expect(added[0]?.fields).toEqual(['Expiry', 'Notice period'])
    expect(added[1]?.fields).toEqual(['Liability cap'])
  })

  it('Cancel closes it and hands nothing over', async () => {
    await click(rowFor('Expiry'))
    await click([...document.querySelectorAll('.rt-acx-f button')].find((b) => b.textContent === 'Cancel'))
    expect(closed).toBe(1)
    expect(added).toEqual([])
  })
})

describe('the Edit field card', () => {
  it('opens from a field row’s pencil with the book’s seven answer types and no Clause text', async () => {
    await click(rowFor('Expiry').querySelector('.rt-tpl-ed'))
    expect(document.querySelector('.rt-acx-h b')?.textContent).toBe('Edit field')
    expect(document.querySelector('.rt-acx-nm')?.getAttribute('value')).toBe('Expiry')
    expect(document.querySelector('.rt-acx-at .rt-acx-tp span')?.textContent).toBe('Date')

    await click(document.querySelector('.rt-acx-tp'))
    const options = [...document.querySelectorAll<HTMLElement>('.rt-acx-tpmenu [role="option"]')].map((b) => b.textContent)
    expect(options).toEqual(['Free text', 'Single select', 'Multi-select', 'Yes / No', 'Date', 'Number', 'Currency'])
    expect(options.some((o) => o?.includes('Clause'))).toBe(false)
  })

  it('Write with AI writes the question, and Save keeps the field’s new words', async () => {
    await click(rowFor('Notice period').querySelector('.rt-tpl-ed'))
    await click(document.querySelector('.rt-acx-wai'))
    const prompt = document.querySelector<HTMLTextAreaElement>('.rt-acx-pb2 textarea')!
    expect(prompt.value).toBe('What does each document say about notice period? Quote the clause and give its number.')

    await click([...document.querySelectorAll('.rt-acx-f button')].find((b) => b.textContent === 'Save'))
    expect(document.querySelector('.rt-acx-h b')?.textContent).toBe('Start from a template')
    await click(rowFor('Notice period'))
    await click(addButton())
    expect(added[0]?.columns).toEqual([
      { name: 'Notice period', question: prompt.value, type: 'text' },
    ])
  })
})
