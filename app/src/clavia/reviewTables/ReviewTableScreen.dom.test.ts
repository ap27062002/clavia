// @vitest-environment happy-dom
// The table screen's own behaviour (LB-1988), each against the book row that decides it:
//   - every cell state draws (reading, Not run, Needs review, Verified, Flagged, Not applicable, unreadable);
//   - the cell card opens on a cell and its Verify / Flag / Run again act on the answer;
//   - Accept and Reject show under a waiting re-run reading;
//   - the column menu holds the book's items and no Move left / Move right;
//   - Delete column and Remove from table go at once with an Undo that stays 10 seconds.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

// the chat column's own drawing is ReviewTableChat.dom.test.ts's; here it stands in as its own
// markup (the `aside.sx`), so the screen test reads only where the column sits
vi.mock('./ReviewTableChat', () => ({
  default: () => createElement('aside', { className: 'sx' }),
}))

const { default: ReviewTableScreen } = await import('./ReviewTableScreen')
const {
  applyChatChange,
  chatViewFilter,
  resetReviewTables,
  reviewTablesStore,
  setReviewTablesLatency,
} = await import('@/data/reviewTables')

let root: Root
let host: HTMLElement

const settle = async () => {
  await act(async () => {
    await new Promise((r) => setTimeout(r, 10))
  })
}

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
const header = () => host.querySelector('.rvh .rv-h2')?.textContent
const columnHead = (name: string) => [...host.querySelectorAll<HTMLElement>('.rt .h [data-col]')].find((c) => c.textContent?.includes(name))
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

describe('the table screen (LB-1988)', () => {
  it('draws the header, the grid, every column head and the footer', () => {
    expect(header()).toBe('Northwind acquisition: material contracts')
    expect(columnHead('Our side')).toBeTruthy()
    expect(columnHead('Renewal date')).toBeTruthy()
    expect(cells().length).toBeGreaterThan(0)
    // the footer's progress line and its counts (feat.review-table-review.scope.progress-line)
    expect(text()).toContain('answers verified')
    expect(text()).toContain('documents ·')
    expect(text()).toContain('columns')
    expect(host.querySelector('.rv-foot .vpb')).toBeTruthy()
  })

  it('draws the cell states the sample holds: Verified, Flagged, Needs review, Not applicable and unreadable', () => {
    expect(host.querySelector('.rt .vok')).toBeTruthy()
    expect(host.querySelector('.rt .fgk')).toBeTruthy()
    expect(host.querySelector('.rt .nrd')).toBeTruthy()
    expect(text()).toContain('Not applicable')
    expect(host.querySelector('.rt .c.cell.ucell')).toBeTruthy()
  })

  it('opens the cell card on a click, with the column name and the answer', async () => {
    await clickCell(cells()[0]!)
    expect(host.querySelector('.rv-side.pop')).toBeTruthy()
    expect(host.querySelector('.rv-side.pop .cp-h b')?.textContent).toBe('Our side')
    expect(host.querySelector('.rv-side.pop .cp-v')?.textContent).toBe('Buyer')
    // the reasoning, with its citation number
    expect(host.querySelector('.rv-side.pop .rsn')?.textContent).toContain('1')
  })

  it('verifies and flags from the card', async () => {
    await clickCell(cells()[0]!) // Our side, row 1: already Verified
    const verify = host.querySelector<HTMLElement>('.rv-side.pop .ci[aria-label="Unverify"]')
    expect(verify).toBeTruthy()
    await click(verify)
    expect(reviewTablesStore().answers.find((a) => a.id === 'ans-1')?.verified).toBe(false)

    const flag = host.querySelector<HTMLElement>('.rv-side.pop .ci[aria-label="Flag"]')
    await click(flag)
    expect(reviewTablesStore().answers.find((a) => a.id === 'ans-1')?.flagged).toBe(true)
    // Flag gives the comment box focus, reading Say why you flagged it (optional)
    // (legal-review-answer.flag.r.flag-opens-the-comment-box)
    const box = host.querySelector<HTMLTextAreaElement>('.rv-side.pop .cbox textarea')
    expect(box?.getAttribute('placeholder')).toBe('Say why you flagged it (optional)')
    expect(document.activeElement).toBe(box)
  })

  it('turns the answer into its field in the cell on a double-click, without opening the card', async () => {
    const cell = cells().find((c) => c.textContent?.includes('30 Jun 2027'))!
    await act(async () => {
      cell.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }))
    })
    await settle()
    // legal-review-answer.edit.r.double-click-edits-in-place
    const field = cell.querySelector<HTMLInputElement>('input')
    expect(field?.value).toBe('30 Jun 2027')
    expect(host.querySelector('.rv-side.pop')).toBeNull()
  })

  it('shows Accept and Reject under a waiting re-run reading, and Accept makes it the answer', async () => {
    // the sample holds one waiting reading on Helix's Auto-renewal
    const waiting = reviewTablesStore().answers.find((a) => a.waiting)!
    const cell = [...host.querySelectorAll<HTMLElement>('.rt .c.cell')].find((c) => c.textContent?.includes('Yes · 30 days'))
    await clickCell(cell ?? cells()[0]!)
    const accept = [...host.querySelectorAll<HTMLElement>('.rv-side.pop .altbox button')].find((b) => b.textContent === 'Accept')
    expect(accept).toBeTruthy()
    expect(text()).toContain('New reading from a re-run')
    await click(accept)
    expect(reviewTablesStore().answers.find((a) => a.id === waiting.id)?.value).toBe('No')
    expect(reviewTablesStore().answers.find((a) => a.id === waiting.id)?.waiting).toBeUndefined()
  })

  it('Rejects a waiting re-run reading with no message, and History reads kept <old> over the re-run <new>', async () => {
    // legal-review-answer.reject-rerun.r.no-message-after-a-reject, .t.history-kept
    const waiting = reviewTablesStore().answers.find((a) => a.waiting)!
    const cell = [...host.querySelectorAll<HTMLElement>('.rt .c.cell')].find((c) => c.textContent?.includes('Yes · 30 days'))
    await clickCell(cell ?? cells()[0]!)
    const reject = [...host.querySelectorAll<HTMLElement>('.rv-side.pop .altbox button')].find((b) => b.textContent === 'Reject')
    await click(reject)

    const answer = reviewTablesStore().answers.find((a) => a.id === waiting.id)!
    expect(answer.waiting).toBeUndefined()
    expect(answer.value).toBe('Yes · 30 days’ notice')
    expect(host.querySelector('.rv-toast')).toBeNull()
    const newest = reviewTablesStore().history.filter((h) => h.tableId === 'rt-northwind').at(-1)
    expect(newest?.what).toBe('kept Yes · 30 days’ notice over the re-run No')
    await click(host.querySelector<HTMLElement>('.rv-side.pop [aria-label="History"]'))
    expect(text()).toContain('kept Yes · 30 days’ notice over the re-run No')
  })

  it('opens the column menu in the book\u2019s order, with no Move left or Move right', async () => {
    await click(columnHead('Our side'))
    const items = [...document.body.querySelectorAll<HTMLElement>('.menu [role="menuitem"]')].map((b) => b.textContent)
    expect(items).toEqual([
      'Edit question',
      'Run again',
      'Verify all in this column',
      'Sort A to Z',
      'Sort Z to A',
      'Clear sort',
      'Filter by this column',
      'Hide column',
      'Delete column',
    ])
    expect(items).not.toContain('Move left')
    expect(items).not.toContain('Move right')
  })

  it('deletes a column at once and shows an Undo that puts it back', async () => {
    const before = reviewTablesStore().columns.length
    await click(columnHead('Our side'))
    const del = [...document.body.querySelectorAll<HTMLElement>('.menu [role="menuitem"]')].find((b) => b.textContent === 'Delete column')!
    await click(del)
    expect(reviewTablesStore().columns.length).toBe(before - 1)
    const undo = host.querySelector<HTMLElement>('.rv-toast .rv-tu')
    expect(undo?.textContent).toBe('Undo')
    await click(undo)
    expect(reviewTablesStore().columns.length).toBe(before)
  })

  it('removes a row at once from its ⋯ and shows an Undo that puts it back', async () => {
    const before = reviewTablesStore().rows.length
    await click(host.querySelector<HTMLElement>('.rt .r[data-row] .rmb'))
    const remove = [...document.body.querySelectorAll<HTMLElement>('.menu [role="menuitem"]')].find((b) => b.textContent === 'Remove from table')!
    await click(remove)
    expect(reviewTablesStore().rows.length).toBe(before - 1)
    await click(host.querySelector<HTMLElement>('.rv-toast .rv-tu'))
    expect(reviewTablesStore().rows.length).toBe(before)
  })

  it('closes the cell card on Escape and on a press outside (legal-review-answer.r.a-click-opens-the-card, legal-review-table.r.escape-closes-the-topmost-first)', async () => {
    const pressOutside = async () => {
      await act(async () => document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true })))
      await settle()
    }
    await clickCell(cells()[0]!)
    expect(host.querySelector('.rv-side.pop')).toBeTruthy()
    await act(async () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })))
    await settle()
    expect(host.querySelector('.rv-side.pop')).toBeNull()
    await clickCell(cells()[0]!)
    expect(host.querySelector('.rv-side.pop')).toBeTruthy()
    await pressOutside()
    expect(host.querySelector('.rv-side.pop')).toBeNull()
  })

  it('closes the column card and the Add columns dialog on Escape', async () => {
    const escape = async () => {
      await act(async () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })))
      await settle()
    }
    await click(columnHead('Our side'))
    await click([...document.body.querySelectorAll<HTMLElement>('.menu [role="menuitem"]')].find((b) => b.textContent === 'Edit question')!)
    expect(host.querySelector('.ced.cf2')).toBeTruthy()
    await escape()
    expect(host.querySelector('.ced.cf2')).toBeNull()

    const add = [...host.querySelectorAll<HTMLElement>('.rv-bar button')].find((b) => b.textContent?.includes('Add columns'))!
    await click(add)
    await click([...document.body.querySelectorAll<HTMLElement>('.rv-ac-hm [role="menuitem"]')].find((b) => b.textContent === 'With AI')!)
    expect(host.querySelector('.acx-bg')).toBeTruthy()
    await escape()
    expect(host.querySelector('.acx-bg')).toBeNull()
  })

  it('opens the Add columns menu with With AI, Manually and From a template', async () => {
    const add = [...host.querySelectorAll<HTMLElement>('.rv-bar button')].find((b) => b.textContent?.includes('Add columns'))!
    await click(add)
    const items = [...document.body.querySelectorAll<HTMLElement>('.rv-ac-hm [role="menuitem"]')].map((b) => b.textContent)
    expect(items).toEqual(['With AI', 'Manually', 'From a template'])
  })

  it('opens the column card on Manually, with the seven answer types', async () => {
    const add = [...host.querySelectorAll<HTMLElement>('.rv-bar button')].find((b) => b.textContent?.includes('Add columns'))!
    await click(add)
    const man = [...document.body.querySelectorAll<HTMLElement>('.rv-ac-hm [role="menuitem"]')].find((b) => b.textContent === 'Manually')!
    await click(man)
    expect(host.querySelector('.ced.cf2')).toBeTruthy()
    await click(host.querySelector('.ced.cf2 .cf2-fmt'))
    const types = [...host.querySelectorAll<HTMLElement>('.ced.cf2 .cf2-tm [role="option"]')].map((b) => b.textContent)
    expect(types).toEqual(['Free text', 'Single select', 'Multi-select', 'Yes / No', 'Date', 'Number', 'Currency'])
  })

  it('adds a column through the card, at the end', async () => {
    const add = [...host.querySelectorAll<HTMLElement>('.rv-bar button')].find((b) => b.textContent?.includes('Add columns'))!
    await click(add)
    await click([...document.body.querySelectorAll<HTMLElement>('.rv-ac-hm [role="menuitem"]')].find((b) => b.textContent === 'Manually')!)
    const prompt = host.querySelector<HTMLTextAreaElement>('.ced.cf2 .cf2-pb textarea')!
    // React reads a change through its own value tracker, so the field is set the way a person's typing is
    const setValue = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!
    await act(async () => {
      setValue.call(prompt, 'What notice must be given?')
      prompt.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await settle()
    const save = [...host.querySelectorAll<HTMLElement>('.ced.cf2 .cf button')].find((b) => b.textContent === 'Add')!
    await click(save)
    const names = reviewTablesStore().columns.map((c) => c.question)
    expect(names[names.length - 1]).toBe('What notice must be given?')
  })

  it('turns a Single select answer into its own option chips, one to pick (legal-review-answer.edit.r.a-select-answer-is-picked-from-its-options)', async () => {
    // Our side is a Single select column; its answer is Buyer
    const cell = cells().find((c) => c.textContent?.includes('Buyer'))!
    await clickCell(cell)
    const card = host.querySelector('.rv-side.pop')!
    await click(card.querySelector<HTMLElement>('[aria-label="Edit answer"]'))
    const chips = [...card.querySelectorAll<HTMLElement>('form.ced2 .eo-list .eo')]
    expect(chips.length).toBeGreaterThan(0)
    // no free-text field: the answer is picked, never typed
    expect(card.querySelector('form.ced2 input')).toBeNull()
    expect(chips.every((c) => c.getAttribute('aria-checked') === 'true' || c.getAttribute('aria-checked') === 'false')).toBe(true)
  })

  it('offers Yes and No for a Yes / No answer (legal-review-answer.edit.r.a-yes-no-answer-is-yes-or-no)', async () => {
    // Assignment needs consent is a Yes / No column; its row-1 answer is Yes
    const heads = [...host.querySelectorAll<HTMLElement>('.rt .h [data-col]')]
    const at = heads.findIndex((c) => c.textContent?.includes('Assignment needs consent'))
    expect(at).toBeGreaterThanOrEqual(0)
    const row = cells().filter((c) => c.closest('[data-row]') === host.querySelector('.rt .r[data-row]'))
    await clickCell(row[at]!)
    const card = host.querySelector('.rv-side.pop')!
    await click(card.querySelector<HTMLElement>('[aria-label="Edit answer"]'))
    const labels = [...card.querySelectorAll<HTMLElement>('form.ced2 .eo-list .eo')].map((b) => b.textContent)
    expect(labels).toEqual(['Yes', 'No'])
  })

  it('shows no chat and no Show chat for a View person (legal-review-chat.open-a-table.r.view-opens-table-without-chat-full)', async () => {
    // the sample's signed-in person is a Legal Admin and the owner of Northwind, so View is set on a
    // table they do not own (Supplier renewals, owned by Matt) in the store's own instance
    const store = reviewTablesStore() as unknown as {
      people: { id: string; legalAdmin?: boolean }[]
      roles: { tableId: string; personId: string; role: string }[]
    }
    const me = store.people.find((p) => p.id === 'roger')!
    me.legalAdmin = false
    // the sample already shares rt-supplier with roger, so that share is lowered to View
    // (roleOn answers with the first share it finds)
    const share = store.roles.find((r) => r.tableId === 'rt-supplier' && r.personId === 'roger')
    if (share) share.role = 'view'
    else store.roles.push({ tableId: 'rt-supplier', personId: 'roger', role: 'view' })
    // a fresh Router, so the table is read again on the new route
    await act(async () => root.unmount())
    await mount('rt-supplier')
    expect(host.querySelector('.rv-role')?.textContent).toContain('view only')
    expect(host.querySelector('button[aria-label="Show chat"]')).toBeNull()
    expect(host.querySelector('aside.sx')).toBeNull()
  })

  it('draws the chat on the left and the table on the right (legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left)', async () => {
    const split = () => host.querySelector('.rv-split')!
    // with no chat, the table stands alone
    expect(split().querySelector('aside.sx')).toBeNull()
    await click(host.querySelector<HTMLElement>('button[aria-label="Show chat"]'))
    const kids = [...split().children]
    expect(kids[0]?.tagName).toBe('ASIDE')
    expect(kids[0]?.classList.contains('sx')).toBe(true)
    expect(kids[kids.length - 1]?.classList.contains('rv-page')).toBe(true)
  })

  it('a footer count replaces the chat filter, and a second click takes the count off (legal-review-view.filter.r.the-footer-counts-filter)', async () => {
    const ids = reviewTablesStore().rows.slice(0, 2).map((r) => r.id)
    await act(async () => {
      await applyChatChange('rt-northwind', { kind: 'filter', label: 'Governing law is England and Wales', rowIds: ids })
    })
    await settle()
    expect(host.querySelectorAll('.r[data-row]').length).toBe(ids.length)
    expect(chatViewFilter('rt-northwind')?.rowIds).toEqual(ids)

    const need = [...host.querySelectorAll<HTMLElement>('.rv-foot button')].find((b) => /need.*review/.test(b.textContent ?? ''))!
    await click(need)
    // the footer's count filter replaces the chat's rule: no chat filter stands
    expect(chatViewFilter('rt-northwind')).toBe(null)
    expect(host.querySelector('.rv-foot button.on')?.getAttribute('aria-pressed')).toBe('true')
    expect(host.querySelectorAll('.r[data-row] .cell.dim').length).toBeGreaterThan(0)

    await click(need)
    expect(host.querySelector('.rv-foot button.on')).toBeNull()
    expect(host.querySelectorAll('.r[data-row] .cell.dim').length).toBe(0)
  })

  it('shows the selection bar when rows are ticked, and removes them at once', async () => {
    await click(host.querySelector<HTMLElement>('.rt .r[data-row] .cb'))
    expect(host.querySelector('.rv-sel.on')?.textContent).toContain('1 selected')
    const before = reviewTablesStore().rows.length
    await click(host.querySelector<HTMLElement>('.rv-sel .srm'))
    expect(reviewTablesStore().rows.length).toBe(before - 1)
  })
})

describe('the Add from Repository picker (LB-1825)', () => {
  const openPicker = async () => {
    // the host is the app root the dialogs portal into, as the app has it (ClaviaDialog: the
    // first .cv-app, else the body) — without it the picker lands inside the closing menu
    host.className = 'cv-app'
    await click([...host.querySelectorAll<HTMLElement>('.rv-bar button')].find((b) => b.textContent?.includes('Add files')))
    await click([...document.querySelectorAll<HTMLElement>('.rv-ac-hm .rv-mrow')].find((b) => b.textContent === 'Add from Repository'))
  }
  const searchBox = () => document.querySelector<HTMLInputElement>('input[aria-label="Search documents"]')
  const pickerRows = () => [...document.querySelectorAll<HTMLElement>('.rpk .rk-row:not(.h)')]
  const addButton = () => document.querySelector<HTMLButtonElement>('.rpk-f button.rv-btn.dark')

  it('shows the filters\u2019 own words and keeps Add N rows off when nothing matches (legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match)', async () => {
    await openPicker()
    await click(pickerRows()[0])
    expect(addButton()?.textContent).toContain('Add 1 row')
    await act(async () => {
      const box = searchBox()!
      // React reads a change through its own value tracker, as the other field tests here do
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(box, 'zzz-no-such-document')
      box.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await settle()
    expect(pickerRows()).toHaveLength(0)
    expect(document.querySelector('.rpk .rk-none')?.textContent).toBe('No documents match these filters. Clear a filter to see more.')
    expect(addButton()?.disabled).toBe(true)
    expect(addButton()?.className).toContain('off')
  })
})

describe('a column renamed to a taken or empty name (LB-1845)', () => {
  const nameField = () => host.querySelector<HTMLInputElement>('.ced.cf2 .cf2-in')!

  /** React reads a change through its own value tracker, so the field is set the way a person's typing is. */
  const typeName = async (value: string) => {
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
    const field = nameField()
    await act(async () => {
      setValue.call(field, value)
      field.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await settle()
  }

  const openEdit = async (name: string) => {
    await click(columnHead(name))
    await click([...document.body.querySelectorAll<HTMLElement>('.menu [role="menuitem"]')].find((b) => b.textContent === 'Edit question')!)
  }

  const save = async () => {
    await click([...host.querySelectorAll<HTMLElement>('.ced.cf2 .cf button')].find((b) => b.textContent === 'Save')!)
  }

  it('keeps the card open with the typed name and says the name is taken', async () => {
    await openEdit('Renewal date')
    await typeName('  our SIDE ')
    await save()
    // legal-review-column.add.t.name-taken
    const err = host.querySelector('.ced.cf2 .cf2-err')
    expect(err?.textContent).toBe('our SIDE is already a column in this table. Give this one another name.')
    expect(host.querySelector('.ced.cf2')).toBeTruthy()
    expect(nameField().value).toBe('  our SIDE ')
    // the caret sits at the end of the typed name, so the next letter goes there
    expect(document.activeElement).toBe(nameField())
    expect(nameField().selectionStart).toBe(nameField().value.length)
    expect(reviewTablesStore().columns.find((c) => c.name === 'Renewal date')).toBeTruthy()
  })

  it('refuses the same taken name on Add, and adds nothing', async () => {
    const add = [...host.querySelectorAll<HTMLElement>('.rv-bar button')].find((b) => b.textContent?.includes('Add columns'))!
    await click(add)
    await click([...document.body.querySelectorAll<HTMLElement>('.rv-ac-hm [role="menuitem"]')].find((b) => b.textContent === 'Manually')!)
    await typeName('Governing law')
    const setValue = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!
    const prompt = host.querySelector<HTMLTextAreaElement>('.ced.cf2 .cf2-pb textarea')!
    await act(async () => {
      setValue.call(prompt, 'Which law applies?')
      prompt.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await settle()
    const before = reviewTablesStore().columns.length
    await click([...host.querySelectorAll<HTMLElement>('.ced.cf2 .cf button')].find((b) => b.textContent === 'Add')!)
    // legal-review-column.add.r.a-name-already-in-the-table-is-refused
    expect(host.querySelector('.ced.cf2 .cf2-err')?.textContent).toBe('Governing law is already a column in this table. Give this one another name.')
    expect(reviewTablesStore().columns.length).toBe(before)
  })

  it('saves no rename when the name is cleared, and keeps the old name', async () => {
    await openEdit('Renewal date')
    await typeName('')
    await save()
    expect(host.querySelector('.ced.cf2')).toBeNull()
    expect(reviewTablesStore().columns.find((c) => c.name === 'Renewal date')).toBeTruthy()
  })

  it('shows a prompt\u2019s mention as the column name in the cell card too, not its stored id', async () => {
    const { editColumn } = await import('@/data/reviewTables')
    const columns = reviewTablesStore().columns
    const renewal = columns.find((c) => c.name === 'Renewal date')!
    const auto = columns.find((c) => c.name === 'Auto-renewal')!
    await act(async () => {
      await editColumn('rt-northwind', auto.id, { question: `The last day to give notice: @${renewal.id} minus 30 days.` })
    })
    await settle()
    // legal-review-column.r.a-mention-uses-the-same-rows-answer: the one prompt reads the same on both surfaces
    expect(columnHead('Auto-renewal')?.getAttribute('title')).toBe('The last day to give notice: @Renewal date minus 30 days.')
    const cell = cells().find((c) => c.textContent?.includes('Yes \u00b7 60 days'))
    await clickCell(cell ?? cells()[0]!)
    const title = host.querySelector<HTMLElement>('.rv-side.pop .cp-h b')?.getAttribute('title')
    expect(title).toBe('The last day to give notice: @Renewal date minus 30 days.')
    expect(title).not.toContain(`@${renewal.id}`)
  })

  it('shows a renamed column at once in its header and in a prompt that mentions it', async () => {
    await openEdit('Renewal date')
    await typeName('End date')
    await save()
    expect(columnHead('End date')).toBeTruthy()
    expect(columnHead('Renewal date')).toBeUndefined()

    // a prompt that mentions it draws the new name, and the mention still holds the column
    const { editColumn } = await import('@/data/reviewTables')
    const columns = reviewTablesStore().columns
    const renewal = columns.find((c) => c.name === 'End date')!
    const notice = columns.find((c) => c.name === 'Auto-renewal')!
    await act(async () => {
      await editColumn('rt-northwind', notice.id, { question: `Notice: @${renewal.id} minus 30 days.` })
    })
    await settle()
    expect(columnHead('Auto-renewal')?.getAttribute('title')).toBe('Notice: @End date minus 30 days.')
  })
})
