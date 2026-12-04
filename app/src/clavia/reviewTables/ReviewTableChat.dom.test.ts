// @vitest-environment happy-dom
// The chat column beside a review table (feat.review-table-chat, LB-1989): the intro turn's counts
// and its 3-new-documents note, pressing a suggestion, the reading row with Stop, the Close chat /
// Show chat toggle coming back as it was, and the two chat changes read back on the table's own
// store (kind.review-chat-change, hp.one-store).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { askInChat, listColumns, listRows, resetReviewTables, setAnswer, setReviewTablesLatency, type ReviewTableRecord } from '@/data/reviewTables'

// the ask box is the app's own Composer: the SDK pieces it reaches are faked here, as the chat's own
// box tests fake them (CopilotDock.send.dom.test.ts)
vi.mock('@unifyapps/app-builder-sdk/copilot.css', () => ({}))
vi.mock('@unifyapps/app-builder-sdk/hooks/upload', () => ({
  useUppy: () => ({
    files: [],
    isUploading: false,
    isReady: true,
    error: undefined,
    addFiles: () => Promise.resolve([]),
    removeFile: () => undefined,
    clearFiles: () => undefined,
    retryFile: () => undefined,
  }),
}))
vi.mock('@/clavia/chat/useSharePoint', () => ({
  useSharePoint: () => ({ row: 'unavailable', baseUrl: undefined, refetchToken: async () => '', connect: () => undefined }),
}))
vi.mock('@/data/organizationConnections', () => ({
  useOrganizationConnections: () => ({ loading: false, failed: false, answer: { success: true } }),
}))
vi.mock('@/data/cloudDrives', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/cloudDrives')>()
  return { ...actual, useCloudCopyFile: () => async () => ({}) }
})
vi.mock('@/data/composerPlatform', () => ({
  useAgentStandardTools: () => undefined,
  useAgentSkills: () => ({ data: undefined, isLoading: false }),
  useAgentCreateTools: () => ({ createDocxOrPdf: false, createPPTX: false, createExcel: false }),
}))
vi.mock('@/data/repositoryPicker', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repositoryPicker')>()
  return { ...actual, useRepositoryCopyToChat: () => async () => ({ files: [], failed: [] }) }
})
vi.mock('@/clavia/chat/tagSources', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/clavia/chat/tagSources')>()
  return { ...actual, useTagSources: () => ({ people: [], kinds: [], loading: false, problems: [] }) }
})
vi.mock('@/data/improvePrompt', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/improvePrompt')>()
  return { ...actual, useImprovePrompt: () => async () => ({ kind: 'same' }) }
})
vi.mock('@/data/composerEvents', () => ({ useComposerEvent: () => () => undefined }))
vi.mock('@/clavia/chat/prompts/usePromptAccess', () => ({ usePromptAccess: () => ({ allowed: false, me: {} }) }))
vi.mock('@/data/prompts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/prompts')>()
  return {
    ...actual,
    useOfferCalls: () => ({ check: async () => false, answer: async () => ({}) }),
    usePromptList: () => ({ pinned: [], rest: [] }),
  }
})
vi.mock('@/data/signedInUser', () => ({ useSignedInUser: () => ({ loading: false, userId: 'u1' }) }))
vi.mock('@/data/chatModels', () => ({
  useChatModelPick: () => ({ models: [], loading: false, failed: false, show: false, pick: 'auto', setPick: () => undefined }),
}))

const { default: ReviewTableChat } = await import('./ReviewTableChat')
const { getReviewTable } = await import('@/data/reviewTables')

setReviewTablesLatency(0)

let root: Root
let host: HTMLElement

const TABLE: ReviewTableRecord = {
  id: 'rt-northwind',
  name: 'Northwind acquisition: material contracts',
  status: 'active',
  ownerId: 'roger',
  documents: 59,
  sources: ['Repository'],
  lastUpdated: '2026-12-02T14:05:00Z',
  newCount: 3,
}

const settle = async (ms = 5) => {
  await act(async () => {
    await new Promise((r) => setTimeout(r, ms))
  })
}

const draw = async () => {
  await act(async () => {
    root.render(createElement(ReviewTableChat, { table: TABLE, onClose: () => undefined, onOpenDocument: () => undefined, onTableChanged: () => undefined }))
  })
  await settle()
}

const press = async (label: string) => {
  const button = [...host.querySelectorAll('button')].find((b) => b.textContent?.trim().startsWith(label))
  expect(button, `no button reading “${label}”`).toBeTruthy()
  await act(async () => {
    button!.click()
  })
}

beforeEach(() => {
  resetReviewTables()
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})

afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('the chat column beside a review table', () => {
  it('opens with the intro turn: the table’s counts, the 3-new-documents note and the ask line', async () => {
    await draw()
    expect(host.textContent).toContain('Read the review table')
    expect(host.textContent).toContain('The table is open beside this chat: 59 documents and 7 columns.')
    expect(host.textContent).toContain('1 answer is verified, 65 need review and 1 is flagged.')
    expect(host.textContent).toContain('3 new documents arrived in the data room since the last sync.')
    expect(host.textContent).toContain('Ask about what the table shows, or tell me to add, change or remove a column.')
    // the book removed the design's table-versions line (accepted B)
    expect(host.textContent).not.toContain('Each change is saved as a new version.')
  })

  it('shows up to three suggestions under the latest answer only', async () => {
    await draw()
    const rows = [...host.querySelectorAll('.sx-sg button')].map((b) => b.textContent?.replace(/\s+/g, ' ').trim())
    expect(rows).toEqual([
      'Which contracts need consent on a change of control?',
      'Sync the 3 new documents',
      'Add a column for termination for convenience',
    ])
  })

  it('sends a pressed suggestion as a user bubble and draws the reading row with Stop', async () => {
    await draw()
    await press('Which contracts need consent on a change of control?')
    // the person's bubble, and the reading row while the answer is on its way
    expect([...host.querySelectorAll('.sx-u')].map((e) => e.textContent)).toContain('Which contracts need consent on a change of control?')
    expect(host.textContent).toContain('Reading the table…')
    expect(host.textContent).toContain('Stop')
    // Stop keeps what was read
    await press('Stop')
    expect(host.textContent).toContain('Stopped after')
    await settle(1000)
    // the answer lands, with its citations and its own suggestions
    expect(host.textContent).toContain('14 agreements need the customer’s consent before a change of control')
    expect([...host.querySelectorAll('.sx-c')].map((b) => b.textContent)).toContain('Silverline Payroll')
    expect([...host.querySelectorAll('.sx-sg button')].map((b) => b.textContent?.replace(/\s+/g, ' ').trim())).toEqual([
      'What still needs review?',
      'Add a column for termination for convenience',
    ])
  })

  it('adds the column a chat change asks for, on the table’s own store, with Undo', async () => {
    const before = (await listColumns(TABLE.id)).length
    await draw()
    await press('Add a column for termination for convenience')
    await settle(1000)
    expect(host.textContent).toContain('Added Termination for convenience')
    expect((await listColumns(TABLE.id)).map((c) => c.name)).toContain('Termination for convenience')
    expect((await listColumns(TABLE.id)).length).toBe(before + 1)
    await press('Undo')
    expect((await listColumns(TABLE.id)).length).toBe(before)
  })

  it('adds the documents a sync brings in, on the table’s own store', async () => {
    const before = (await listRows(TABLE.id)).length
    await draw()
    await press('Sync the 3 new documents')
    await settle(1000)
    expect(host.textContent).toContain('Syncing 3 new documents now.')
    expect((await listRows(TABLE.id)).length).toBe(before + 3)
    const table = await getReviewTable(TABLE.id)
    expect(table?.documents).toBe(before + 3)
  })

  it('says the filter a which-ones answer set, with Undo (legal-review-view.change-from-chat.r.filter-value-show-only-ones-days)', async () => {
    // every row answers the same, so more than 5 match and the card asks with Filter the table
    const governing = (await listColumns(TABLE.id)).find((c) => c.name === 'Governing law')!
    const rows = await listRows(TABLE.id)
    for (const row of rows) await setAnswer(TABLE.id, row.id, governing.id, 'England and Wales')
    await draw()
    const box = host.querySelector<HTMLTextAreaElement>('textarea')!
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!
    await act(async () => {
      setter.call(box, 'which ones have England and Wales in Governing law?')
      box.dispatchEvent(new InputEvent('input', { bubbles: true }))
    })
    await act(async () => host.querySelector<HTMLButtonElement>('button[aria-label="Send"]')!.click())
    await settle(1000)
    await press('Filter the table')
    await settle(1000)
    // the change line says the table was filtered, never that documents were added
    const line = host.querySelector('.sx-done')?.textContent ?? ''
    expect(line).toContain('The table was filtered.')
    expect(line).not.toContain('documents were added')
    await press('Undo')
    await settle(1000)
    expect(host.querySelector('.sx-done')).toBeNull()
  })

  it('draws a which-ones answer from the cells: These N, one chip each with its value', async () => {
    // one row's Governing law answers England and Wales, so its chip names the document and the value
    const opened: [string, string][] = []
    await act(async () => {
      await askInChat(TABLE.id, 'which ones have England and Wales in Governing law?')
    })
    await act(async () => {
      root.render(
        createElement(ReviewTableChat, {
          table: TABLE,
          onClose: () => undefined,
          onOpenDocument: () => undefined,
          onOpenCell: (rowId: string, columnId: string) => opened.push([rowId, columnId]),
          onTableChanged: () => undefined,
        }),
      )
    })
    await settle()
    expect(host.textContent).toContain('These 1:')
    const chips = [...host.querySelectorAll<HTMLElement>('.sx-chip')]
    expect(chips).toHaveLength(1)
    expect(chips[0]?.textContent).toContain('Northwind — Share Purchase Agreement.docx')
    expect(chips[0]?.textContent).toContain('England and Wales')
    // a chip selects its cell in the table beside (t.these-n "each a chip that selects its cell")
    await act(async () => {
      chips[0]!.click()
    })
    expect(opened).toEqual([['row-1', 'col-7']])
  })

  it('offers Read the other N on a stopped reading, and its press draws the rest beside it', async () => {
    await draw()
    await press('Which contracts need consent on a change of control?')
    await press('Stop')
    // the stopped row keeps its words and offers the rest, counted from the store's own rows
    expect(host.textContent).toContain('Stopped after')
    const rest = [...host.querySelectorAll('button')].find((b) => b.textContent?.trim().startsWith('Read the other'))
    expect(rest, 'no Read the other N on the stopped row').toBeTruthy()
    await act(async () => {
      rest!.click()
    })
    await settle()
    // the rest runs as its own row beside the stopped reading, which keeps its own line
    // (legal-review-reading.stop.r.the-row-becomes-stopped-after, hp.one-reading-row)
    expect(host.textContent).toContain('Reading the table…')
    expect(host.textContent).toContain('Stopped after')
    expect([...host.querySelectorAll('.sx-stop')].map((b) => b.textContent?.trim())).toEqual(['Read the other 6', 'Stop'])
    // once its rest is read the button goes, and the stopped reading still reads Stopped after N of M
    // (legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice)
    await settle(2000)
    expect(host.textContent).toContain('Stopped after')
    expect(host.textContent).not.toContain('Read the other')
    expect(host.textContent).not.toContain('Reading the table…')
  })

  it('answers a question from the table first: a cited document opens beside the chat', async () => {
    const opened: string[] = []
    await act(async () => {
      root.render(
        createElement(ReviewTableChat, {
          table: TABLE,
          onClose: () => undefined,
          onOpenDocument: (d) => opened.push(d.name),
          onTableChanged: () => undefined,
        }),
      )
    })
    await settle()
    await press('Which contracts need consent on a change of control?')
    await settle(1000)
    await act(async () => {
      const cite = [...host.querySelectorAll('.sx-c')].find((b) => b.textContent === 'Silverline Payroll')
      cite?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })
    await settle()
    expect(opened).toEqual(['Silverline Payroll – Master Agreement 5'])
  })
})
