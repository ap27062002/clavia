import { describe, expect, it, vi } from 'vitest'

import {
  clauseCell,
  copyRowLink,
  downloadsCurrent,
  inStatusView,
  listErrorLine,
  listNotes,
  playbookRowMenu,
  refusalReason,
} from './playbookListRules'
import { appBase } from '@/lib/appBase'

describe('the status views of the Playbooks list', () => {
  // PB-20: an archived playbook showed under the default "Any status"
  it('leaves archived playbooks out of Any status', () => {
    expect(inStatusView('any', 'live')).toBe(true)
    expect(inStatusView('any', 'draft')).toBe(true)
    expect(inStatusView('any', undefined)).toBe(true)
    expect(inStatusView('any', 'archived')).toBe(false)
  })
  it('shows each status under its own view', () => {
    expect(inStatusView('archived', 'archived')).toBe(true)
    expect(inStatusView('archived', 'live')).toBe(false)
    expect(inStatusView('draft', undefined)).toBe(true)
    expect(inStatusView('live', 'draft')).toBe(false)
  })
})

describe("a row's menu (obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download)", () => {
  it('holds Copy Link and Download, and nothing else', () => {
    const menu = playbookRowMenu({ copyLink: () => {}, download: () => {} })
    expect(menu.map((m) => m.label)).toEqual(['Copy Link', 'Download'])
    for (const gone of ['View', 'Edit with Chat', 'Rename', 'Share', 'Duplicate', 'Delete']) {
      expect(menu.map((m) => m.label)).not.toContain(gone)
    }
  })
  it('runs the action of the item picked, with its row', () => {
    const copyLink = vi.fn()
    const download = vi.fn()
    const [copy, dl] = playbookRowMenu<{ id: string }>({ copyLink, download })
    void copy!.onSelect({ id: 'a' })
    void dl!.onSelect({ id: 'b' })
    expect(copyLink).toHaveBeenCalledWith({ id: 'a' })
    expect(download).toHaveBeenCalledWith({ id: 'b' })
  })
})

describe("a row's Copy Link (obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published)", () => {
  const copied = async (row: Parameters<typeof copyRowLink>[0]) => {
    const writeText = vi.fn(async (_: string) => {})
    vi.stubGlobal('location', { origin: 'https://clavia.example' })
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    const said: string[] = []
    const ok = await copyRowLink(row, (w) => said.push(w))
    vi.unstubAllGlobals()
    return { url: writeText.mock.calls[0]?.[0], said, ok }
  }
  it("copies a published playbook's link page", async () => {
    const r = await copied({ playbook_key: 'nda', status: 'live', unique_name: 'nda-x1y2z3' })
    expect(r.url).toBe(`https://clavia.example${appBase()}/playbooks/nda-x1y2z3/details?isArtifactPreview=true`)
    expect(r.ok).toBe(true)
    expect(r.said).toEqual(['Link copied.'])
  })
  it("copies a draft's or an archived playbook's own page", async () => {
    expect((await copied({ playbook_key: 'nda', status: 'draft', unique_name: undefined })).url).toBe(`https://clavia.example${appBase()}/playbooks/nda`)
    expect((await copied({ playbook_key: 'nda', status: 'archived', unique_name: 'nda-x1y2z3' })).url).toBe(`https://clavia.example${appBase()}/playbooks/nda`)
  })
  it('copies its own page for a published playbook with no link name', async () => {
    expect((await copied({ playbook_key: 'nda', status: 'live', unique_name: undefined })).url).toBe(`https://clavia.example${appBase()}/playbooks/nda`)
  })
})

describe("a row's Download (obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version)", () => {
  it('gives the owner the playbook as it reads now', () => {
    expect(downloadsCurrent({ ownerUserId: '1' }, '1')).toBe(true)
  })
  it('gives anyone else the version published', () => {
    expect(downloadsCurrent({ ownerUserId: '1' }, '2')).toBe(false)
    expect(downloadsCurrent({ ownerUserId: '1' }, undefined)).toBe(false)
  })
})

describe('the error line (obj-lb-playbook.r.the-list-says-what-went-wrong)', () => {
  const refused = (message: string) => Object.assign(new Error('[UAFetchError] POST https://x/internal : [req-1]'), { payload: { message } })
  it("shows a refused read's own reason", () => {
    expect(listErrorLine(refused('You do not have access to OBJ_lb_playbook'))).toBe(
      'These playbooks could not be loaded. You do not have access to OBJ_lb_playbook',
    )
  })
  it('keeps the fixed sentence when the failure carries no reason', () => {
    expect(listErrorLine(new Error('unexpected fetch response: no response.objects'))).toBe(
      'These playbooks could not be loaded. Check your connection and try again.',
    )
    expect(listErrorLine(refused(''))).toBe('These playbooks could not be loaded. Check your connection and try again.')
  })
  it('never shows the internal log line', () => {
    expect(listErrorLine(refused('Refused'))).not.toContain('UAFetchError')
    expect(refusalReason(new Error('[UAFetchError] x'))).toBeUndefined()
  })
})

describe('a Clauses cell', () => {
  const ok = { loading: false, error: undefined, complete: true }
  it('shows the count once the read answered whole, and 0 for a playbook it found no clause for', () => {
    expect(clauseCell(12, ok)).toBe(12)
    expect(clauseCell(undefined, ok)).toBe(0)
  })
  it('shows a dash, never 0, while out, when it failed and when it was cut', () => {
    expect(clauseCell(12, { ...ok, loading: true })).toBe('—')
    expect(clauseCell(undefined, { ...ok, error: new Error('x') })).toBe('—')
    expect(clauseCell(300, { ...ok, complete: false })).toBe('—')
  })
})

describe('the lines under the table', () => {
  const ok = { loading: false, error: undefined, complete: true }
  const notes = (over: Partial<Parameters<typeof listNotes>[0]>) =>
    listNotes({ playbooksCut: false, playbooksLimit: 200, counts: ok, clausesLimit: 300, ...over })
  it('says nothing when every read answered whole', () => {
    expect(notes({})).toEqual([])
  })
  it('says the playbook read was cut', () => {
    expect(notes({ playbooksCut: true })).toEqual(['Showing the first 200 playbooks.'])
  })
  it('says the clause count was cut', () => {
    expect(notes({ counts: { ...ok, complete: false } })).toEqual(['Clause counts are not shown: there are more than 300 clauses to count.'])
  })
  it('says the clause count failed, with a refusal reason when there is one', () => {
    expect(notes({ counts: { ...ok, error: new Error('internal') } })).toEqual(['Clause counts could not be loaded.'])
    expect(notes({ counts: { ...ok, error: Object.assign(new Error('x'), { payload: { message: 'Not allowed' } }) } })).toEqual([
      'Clause counts could not be loaded. Not allowed',
    ])
  })
  it('says both when both reads were cut, and nothing about counts while they load', () => {
    expect(notes({ playbooksCut: true, counts: { ...ok, complete: false } })).toHaveLength(2)
    expect(notes({ playbooksCut: true, counts: { ...ok, loading: true } })).toEqual(['Showing the first 200 playbooks.'])
  })
})
