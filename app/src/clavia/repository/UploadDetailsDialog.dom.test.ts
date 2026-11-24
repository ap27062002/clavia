// @vitest-environment happy-dom
// Atlas LB-906: Upload details opened from Show progress is a live view of a running batch
// (legal-repository-import.r.the-failed-files-summary-words, screen.repository-upload-details.view-all):
// View all N files and Show fewer hold until it closes, the list shrinking to five or fewer drops
// the link, a reason that first fails while it is open takes no focus (hp.new-reason-steals-focus),
// and a batch that ends under it keeps the same dialog with its open reasons and its choice
// (hp.details-remounts-at-the-end, check.k.end-under-upload-details).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { NO_SOURCES, localLine, type ImportLine, type StatusAnswer } from '@/data/repositoryImport'
import { UploadCornerCard } from './UploadCornerCard'
import type { UploadBatch, UploadsApi } from './uploadsContext'

const noop = () => undefined
const api = (card: UploadBatch): UploadsApi => ({
  ready: true,
  card,
  sources: NO_SOURCES,
  choose: () => true,
  importFrom: () => true,
  cancel: noop,
  close: noop,
  retry: noop,
  retryAll: noop,
  hide: noop,
  notice: null,
  closeNotice: noop,
  openStatus: noop,
})
const status = (lines: ImportLine[], over: Partial<StatusAnswer> = {}): StatusAnswer => ({
  lines,
  total: lines.length,
  added: 0,
  notAdded: 0,
  retrying: 0,
  done: false,
  title: '',
  result: '',
  stepNo: 3,
  stepLabel: 'Checking signatures',
  progress: 40,
  canCancel: true,
  summary: [],
  detailsSubtitle: '',
  retryAll: false,
  ...over,
})
const batch = (s: StatusAnswer, phase: UploadBatch['phase'] = 'checking'): UploadBatch => ({
  key: 'up-1',
  source: 'device-upload',
  n: s.total,
  skipped: 0,
  batch: 'b1',
  phase,
  sending: false,
  local: [],
  pending: [],
  status: s,
})
const slow = (n: number, from = 1) => Array.from({ length: n }, (_, i) => localLine(`Slow ${from + i}.pdf`, 'in-process'))
const failed = (name: string, reason: string) => localLine(name, 'not-added', reason)

let root: Root
let host: HTMLElement
const draw = async (b: UploadBatch) => {
  await act(async () => root.render(createElement(UploadCornerCard, { api: api(b), onGone: noop })))
}
const dialog = () => document.body.querySelector<HTMLElement>('[role="dialog"]')
const press = async (label: string) => {
  const el = [...document.body.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent?.trim() === label)
  if (!el) throw new Error(`no button ${label}`)
  await act(async () => el.click())
  return el
}
const spinners = () => dialog()!.querySelectorAll('[aria-label="Uploading"]').length

beforeEach(() => {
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

describe('Upload details while the batch runs (screen.repository-upload-details.view-all)', () => {
  it('View all shows every file in place and Show fewer goes back to five; the choice holds while files finish, and the link goes at five or fewer', async () => {
    const reasons = [failed('Draft.docx', 'Not signed by all parties'), failed('Scan.pdf', 'Could not be read')]
    await draw(batch(status([...slow(7), ...reasons])))
    await press('Show progress')
    expect(dialog()!.textContent).toContain('7 files upload in process · 2 failed')
    expect(dialog()!.textContent).toContain('Uploading · 7 files')
    expect(spinners()).toBe(5)
    await press('View all 7 files')
    expect(spinners()).toBe(7)
    await press('Show fewer')
    expect(spinners()).toBe(5)
    await press('View all 7 files')
    // one file is added while it is open: still the full list, never back to five
    await draw(batch(status([...slow(6, 2), ...reasons, localLine('Slow 1.pdf', 'added')])))
    expect(spinners()).toBe(6)
    expect(dialog()!.textContent).toContain('Show fewer')
    // five or fewer left: no link, every file shows
    await draw(batch(status([...slow(5, 3), ...reasons])))
    expect(spinners()).toBe(5)
    expect(dialog()!.textContent).not.toMatch(/View all|Show fewer/)
  })

  it('a reason that first fails while it is open does not move focus off View all', async () => {
    await draw(batch(status(slow(7))))
    await press('Show progress')
    const link = await press('View all 7 files')
    link.focus()
    expect(document.activeElement).toBe(link)
    await draw(batch(status([...slow(6, 2), failed('Slow 1.pdf', 'Not signed by all parties')])))
    expect(dialog()!.textContent).toContain('Not signed by all parties · 1 document failed')
    expect(document.activeElement).toBe(link)
  })

  it('a batch that ends under it keeps the same dialog, its open reason and its place; the card turns to Processing completed', async () => {
    const reasons = [failed('Scan.pdf', 'Could not be read')]
    await draw(batch(status([...slow(6), ...reasons])))
    await press('Show progress')
    const before = dialog()
    // the only reason opens by itself (pm:request-2026-11-24-repository-upload-qa-round-4.md)
    expect(dialog()!.querySelector('[aria-expanded="true"]')?.textContent).toContain('Could not be read')
    expect(dialog()!.textContent).toContain('Scan.pdf')
    const unreadable = {
      reason: 'unreadable',
      label: 'Could not be read',
      heading: 'Could not be read · 1 document failed',
      retry: true,
      left: 1,
      files: [{ importId: 'i1', fileName: 'Scan.pdf', retryable: true, result: '' as const }],
    }
    const ended = status([], {
      total: 7,
      added: 6,
      notAdded: 1,
      done: true,
      title: 'Processing completed',
      result: '6 of 7 files added · 1 failed',
      summary: [unreadable],
      detailsSubtitle: '1 of 7 files could not be added.',
      retryAll: true,
    })
    await draw(batch(ended, 'done'))
    expect(dialog()).toBe(before)
    expect(dialog()!.textContent).toContain('1 of 7 files could not be added.')
    // still open, its chevron up, listing the file with its retry icon
    expect(dialog()!.querySelector('[aria-expanded="true"]')?.textContent).toContain('Could not be read')
    expect(dialog()!.textContent).toContain('Scan.pdf')
    expect(dialog()!.querySelector('[aria-label="Retry Scan.pdf"]')).not.toBeNull()
    expect(host.querySelector('.rp-up')?.textContent).toContain('Processing completed')
  })

  it('the only reason opens with its files showing, and one click folds it (LB-906)', async () => {
    const three = [failed('Draft NDA.docx', 'Not signed by all parties'), failed('Side letter.pdf', 'Not signed by all parties'), failed('MSA v2.docx', 'Not signed by all parties')]
    await draw(batch(status([...slow(1), ...three])))
    await press('Show progress')
    const lone = dialog()!.querySelector<HTMLButtonElement>('.rp-ud-tog')!
    expect(lone.textContent).toContain('Not signed by all parties · 3 documents failed')
    expect(lone.getAttribute('aria-expanded')).toBe('true')
    expect(dialog()!.textContent).toContain('Side letter.pdf')
    await act(async () => lone.click())
    expect(lone.getAttribute('aria-expanded')).toBe('false')
    expect(dialog()!.textContent).not.toContain('Side letter.pdf')
    await act(async () => lone.click())
    expect(lone.getAttribute('aria-expanded')).toBe('true')
  })

  it('with two reasons both stay folded (LB-906)', async () => {
    const three = [failed('Draft NDA.docx', 'Not signed by all parties'), failed('Side letter.pdf', 'Not signed by all parties')]
    await draw(batch(status([...slow(1), ...three, failed('Scan.pdf', 'Could not be read')])))
    await press('Show progress')
    const heads = [...dialog()!.querySelectorAll('.rp-ud-tog')].map((h) => h.getAttribute('aria-expanded'))
    expect(heads).toEqual(['false', 'false'])
    expect(dialog()!.textContent).not.toContain('Side letter.pdf')
  })

  it('a lone reason that opened by itself stays open when a second reason fails during the run (LB-906)', async () => {
    await draw(batch(status([...slow(3), failed('Draft NDA.docx', 'Not signed by all parties')])))
    await press('Show progress')
    await draw(batch(status([...slow(2), failed('Draft NDA.docx', 'Not signed by all parties'), failed('Scan.pdf', 'Could not be read')])))
    const heads = [...dialog()!.querySelectorAll('.rp-ud-tog')].map((h) => [h.textContent, h.getAttribute('aria-expanded')])
    expect(heads).toEqual([
      ['Not signed by all parties · 1 document failed', 'true'],
      ['Could not be read · 1 document failed', 'false'],
    ])
    expect(dialog()!.textContent).toContain('Draft NDA.docx')
  })
})
