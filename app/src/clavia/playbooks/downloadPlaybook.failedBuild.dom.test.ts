// @vitest-environment happy-dom
// LB-1276 verify (review): a row's Download whose .docx cannot be built says Download's one refusal
// (obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version: "when there is no published
// version to give, it says \"Couldn't download this playbook. Try again.\" and saves nothing") and saves
// nothing, instead of failing silently. The file's own shape is proved in downloadPlaybook.test.ts.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import type { PlaybookClauseRow, PlaybookRow } from '@/data'

const toastFn = vi.fn()
vi.mock('sonner', () => ({
  toast: Object.assign(toastFn, { dismiss: vi.fn(), success: vi.fn(), error: vi.fn() }),
}))

const saveBlob = vi.fn()
vi.mock('@/lib/saveFile', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/saveFile')>()
  return { ...actual, saveBlob }
})

// writing the package fails, so `playbookAsWord` answers a rejected promise
vi.mock('jszip', () => ({
  default: class {
    file() {}
    async generateAsync() {
      throw new Error('zip failed')
    }
  },
}))

const clauseRows: PlaybookClauseRow[] = [
  {
    id: 'c1',
    clause_key: 'pb-1-c1',
    playbook: 'pb-1',
    section: 'Risk',
    section_order: 1,
    clause_order: 1,
    title: 'Liability cap',
    starting_position: '12 months of fees',
  },
]

vi.mock('@/data', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data')>()
  return {
    ...actual,
    usePlaybookClauses: () => ({ clauses: clauseRows, loading: false, error: undefined }),
    usePlaybookVersions: () => ({ versions: [], loading: false, error: undefined }),
  }
})

const { PlaybookDownload } = await import('./downloadPlaybook')

const ROW: PlaybookRow = { id: 'p1', playbook_key: 'pb-1', name: 'Vendor MSA', published_version: 1 }

let root: Root
let host: HTMLElement

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  saveBlob.mockClear()
  toastFn.mockClear()
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})

afterEach(async () => {
  await act(async () => root.unmount())
  document.body.innerHTML = ''
})

describe("a playbook row's Download when the .docx cannot be built (LB-1276)", () => {
  it('says it could not download the playbook, and saves no file', async () => {
    await act(async () => {
      root.render(createElement(PlaybookDownload, { row: ROW, mine: true, onDone: vi.fn() }))
    })
    for (let i = 0; i < 50 && toastFn.mock.calls.length === 0; i++) {
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 5))
      })
    }
    expect(saveBlob).not.toHaveBeenCalled()
    expect(toastFn).toHaveBeenCalledWith("Couldn't download this playbook. Try again.")
  })
})
