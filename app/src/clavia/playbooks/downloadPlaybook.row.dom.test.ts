// @vitest-environment happy-dom
// LB-1276 verify: Download on a Playbooks list row gives a Word `.docx`
// (obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version, feat.playbooks-list.step.download).
// The row's own rule: the owner gets a Word `.docx` of the playbook as it reads now, anyone else the version
// published, and with nothing published it says "Couldn't download this playbook. Try again." and saves nothing.
// The file's own shape (the package, the styles) is proved in downloadPlaybook.test.ts; this file proves the
// component picks the right playbook and saves the file under its name and type, or says why it did not.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import JSZip from 'jszip'

import type { PlaybookClauseRow, PlaybookRow, PlaybookVersionRow } from '@/data'

const toastFn = vi.fn()
const toastDismiss = vi.fn()
vi.mock('sonner', () => ({
  toast: Object.assign(toastFn, { dismiss: toastDismiss, success: vi.fn(), error: vi.fn() }),
}))

const saveBlob = vi.fn()
vi.mock('@/lib/saveFile', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/saveFile')>()
  return { ...actual, saveBlob }
})

// the playbook as it reads now: one clause the owner is still drafting
const clauseRows: PlaybookClauseRow[] = [
  {
    id: 'c1',
    clause_key: 'pb-1-c1',
    playbook: 'pb-1',
    section: 'Risk',
    section_order: 1,
    clause_order: 1,
    title: 'Liability cap',
    starting_position: 'QA clause B after publish',
  },
]
// the version published before that clause was added
const versionRows: PlaybookVersionRow[] = [
  {
    id: 'v1',
    version_key: 'pb-1-v1',
    playbook: 'pb-1',
    number: 1,
    name: 'Version 1',
    snapshot: JSON.stringify({
      name: 'Vendor MSA',
      description: '',
      clauses: [
        {
          id: 'c1',
          topic: 'Liability cap',
          section: 'Risk',
          covers: '',
          preferred: 'QA clause A',
          walkaway: '',
          preferred_language: '',
          walkaway_language: '',
          fallbacks: [],
        },
      ],
    }),
  },
]

let versions: PlaybookVersionRow[] = versionRows
vi.mock('@/data', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data')>()
  return {
    ...actual,
    usePlaybookClauses: () => ({ clauses: clauseRows, loading: false, error: undefined }),
    usePlaybookVersions: () => ({ versions, loading: false, error: undefined }),
  }
})

const { PlaybookDownload, PLAYBOOK_DOCX_TYPE } = await import('./downloadPlaybook')

const ROW: PlaybookRow = { id: 'p1', playbook_key: 'pb-1', name: 'Vendor MSA', published_version: 1 }

let root: Root
let host: HTMLElement

/** Everything the saved .docx says, read back the way Word reads the package. */
async function savedText(): Promise<string> {
  const [blob] = saveBlob.mock.calls[0] as [Blob, string]
  const zip = await JSZip.loadAsync(await blob.arrayBuffer())
  const document = await zip.file('word/document.xml')!.async('string')
  return [...document.matchAll(/<w:t[^>]*>([^<]*)<\/w:t>/g)]
    .map((m) => m[1].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'))
    .join('')
}

async function download(mine: boolean) {
  await act(async () => {
    root.render(createElement(PlaybookDownload, { row: ROW, mine, onDone: vi.fn() }))
  })
  // the save is made from the promise the effect starts, and building the zip is async:
  // let the microtasks and the macrotasks it needs all run
  for (let i = 0; i < 50 && saveBlob.mock.calls.length === 0 && toastFn.mock.calls.length === 0; i++) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 5))
    })
  }
}

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  versions = versionRows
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

describe("a playbook row's Download (LB-1276)", () => {
  it('the owner gets a Word .docx of the playbook as it reads now', async () => {
    await download(true)
    expect(saveBlob).toHaveBeenCalledTimes(1)
    const [blob, name] = saveBlob.mock.calls[0] as [Blob, string]
    expect(name).toBe('Vendor MSA.docx')
    expect(blob.type).toBe(PLAYBOOK_DOCX_TYPE)
    expect(await savedText()).toContain('QA clause B after publish')
    expect(toastFn).not.toHaveBeenCalled()
  })

  it('anyone else gets the version published, without the owner’s later change', async () => {
    await download(false)
    expect(saveBlob).toHaveBeenCalledTimes(1)
    const [, name] = saveBlob.mock.calls[0] as [Blob, string]
    expect(name).toBe('Vendor MSA.docx')
    const text = await savedText()
    expect(text).toContain('QA clause A')
    expect(text).not.toContain('QA clause B after publish')
  })

  it('with nothing published a non-owner is told, and no file is saved', async () => {
    versions = []
    await download(false)
    expect(saveBlob).not.toHaveBeenCalled()
    expect(toastFn).toHaveBeenCalledWith("Couldn't download this playbook. Try again.")
  })

  it('writes nothing: the file is built in the browser, with no call to the store', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
    await download(true)
    expect(saveBlob).toHaveBeenCalledTimes(1)
    expect(fetchSpy).not.toHaveBeenCalled()
    fetchSpy.mockRestore()
  })
})
