// New Chat's Add menu: a connected drive's submenu and the Create rows (plusMenu.ts, LB-1562).
import { describe, expect, it } from 'vitest'
import { recentListInput, type CloudRow } from './cloudDrives'
import {
  CREATE_ROWS,
  DRIVE_ROWS_ENABLED,
  DRIVE_SUB_TEXT,
  closesSub,
  cloudRowHasSub,
  createModeHint,
  createModeLabel,
  createRowsFor,
  createTypeOf,
  opensSub,
  recentHasHead,
  recentView,
  sharePointRowHasSub,
  withCreateMode,
} from './plusMenu'

const row = (id: string, isFolder = false): CloudRow => ({ id, name: `${id}.pdf`, isFolder, typeText: 'PDF', modified: '—' })

// The four drive rows are off until the connectors are supported: no row opens a submenu, whatever
// the organization's connections say (dec.2026-12-01.the-drive-rows-are-plain-names-and-off, LB-1735)
describe('which rows open a submenu', () => {
  it('no drive row opens one while the rows are off', () => {
    expect(DRIVE_ROWS_ENABLED).toBe(false)
    for (const s of ['add', 'connect', 'loading', 'unavailable'] as const) expect(cloudRowHasSub(s)).toBe(false)
    for (const s of ['add', 'connect', 'loading', 'unavailable', 'misconfigured'] as const) expect(sharePointRowHasSub(s)).toBe(false)
  })
})

describe('recentView', () => {
  it('no list for the drive (SharePoint): nothing above Browse, and no heading', () => {
    const v = recentView({ listed: false, loading: true, rows: [row('a')] })
    expect(v).toEqual({ kind: 'none' })
    expect(recentHasHead(v)).toBe(false)
  })
  it('a loading line while the list is read', () => {
    const v = recentView({ listed: true, loading: true })
    expect(v).toEqual({ kind: 'loading' })
    expect(recentHasHead(v)).toBe(true)
  })
  it('a failed read is one line with the reason', () => {
    expect(recentView({ listed: true, loading: false, error: 'Google Drive didn’t answer.' })).toEqual({ kind: 'failed', words: 'Google Drive didn’t answer.' })
  })
  it('files only, at most three, in the order the list gave (newest first)', () => {
    const v = recentView({ listed: true, loading: false, rows: [row('f', true), row('a'), row('b'), row('c'), row('d')] })
    expect(v.kind === 'files' && v.files.map((f) => f.id)).toEqual(['a', 'b', 'c'])
  })
  it('empty, or only folders: nothing above Browse', () => {
    expect(recentView({ listed: true, loading: false, rows: [] })).toEqual({ kind: 'none' })
    expect(recentView({ listed: true, loading: false, rows: [row('f', true)] })).toEqual({ kind: 'none' })
  })
})

describe('the recent list call', () => {
  it('asks Cloud List Files for recent files, at most three, naming no connection (the organization’s is found by the server)', () => {
    expect(recentListInput('gdrive')).toEqual({ appName: 'gdrive', recent: true, limit: 3 })
    expect(recentListInput('dropbox')).toEqual({ appName: 'dropbox', recent: true, limit: 3 })
  })
})

describe('the submenu words and keys', () => {
  it('reads as the prototype', () => {
    expect(DRIVE_SUB_TEXT.recentIn('Google Drive')).toBe('Recent in Google Drive')
    expect(DRIVE_SUB_TEXT.browse('OneDrive')).toBe('Browse OneDrive')
  })
  it('Right opens it; Left and Escape close it', () => {
    expect(opensSub('ArrowRight')).toBe(true)
    expect(opensSub('ArrowDown')).toBe(false)
    expect(closesSub('ArrowLeft')).toBe(true)
    expect(closesSub('Escape')).toBe(true)
    expect(closesSub('ArrowRight')).toBe(false)
  })
})

describe('Create rows', () => {
  it('Document, Presentation and Sheet, in the prototype’s order and marks, and no App row (LB-1750)', () => {
    expect(CREATE_ROWS.map((r) => [r.label, r.mark])).toEqual([
      ['Document', 'edoc'],
      ['Presentation', 'pres'],
      ['Sheet', 'sheet'],
    ])
  })
  it('each puts the box in its "Create …" mode', () => {
    expect(CREATE_ROWS.map(createModeLabel)).toEqual(['Create document', 'Create presentation', 'Create sheet'])
  })
  it('each mode has its own empty-line hint', () => {
    expect(CREATE_ROWS.map(createModeHint)).toEqual([
      'Describe the document you want',
      'Describe the presentation you want',
      'Describe the sheet you want',
    ])
  })
  it('each mark is sent as the platform’s own type (LB-1750)', () => {
    expect(CREATE_ROWS.map((r) => createTypeOf(r.mark))).toEqual(['DOCUMENT', 'PRESENTATION', 'SHEET'])
  })
  it('draws only the rows the answering agent can make, and every row while the flags are unknown (LB-1750)', () => {
    // nothing read yet, or a read that failed: every row stays, never all hidden
    expect(createRowsFor(undefined).map((r) => r.label)).toEqual(['Document', 'Presentation', 'Sheet'])
    // one capability on: its row alone
    expect(createRowsFor({ createPPTX: true }).map((r) => r.label)).toEqual(['Presentation'])
    expect(createRowsFor({ createDocxOrPdf: true }).map((r) => r.label)).toEqual(['Document'])
    expect(createRowsFor({ createExcel: true }).map((r) => r.label)).toEqual(['Sheet'])
    // all three on, as Clavia on QA (v147)
    expect(createRowsFor({ createDocxOrPdf: true, createPPTX: true, createExcel: true }).map((r) => r.label)).toEqual([
      'Document',
      'Presentation',
      'Sheet',
    ])
    // none on: no rows, so the Create heading is not drawn either
    expect(createRowsFor({ createDocxOrPdf: false, createPPTX: false, createExcel: false })).toEqual([])
    // a flag that is off or a name that is not there hides only its own row
    expect(createRowsFor({ createDocxOrPdf: false, createExcel: true }).map((r) => r.label)).toEqual(['Sheet'])
  })
})

describe('withCreateMode: one Create mode at a time', () => {
  const tag = { label: '@Grace' }
  const doc = { label: 'Create document', create: 'edoc' as const }
  const sheet = { label: 'Create sheet', create: 'sheet' as const }
  it('adds the mode beside the other pills', () => {
    expect(withCreateMode([tag], doc)).toEqual([tag, doc])
  })
  it('another kind replaces the mode, and the other pills stay', () => {
    expect(withCreateMode([doc, tag], sheet)).toEqual([tag, sheet])
  })
  it('the same kind again keeps the list as it is', () => {
    const now = [tag, doc]
    expect(withCreateMode(now, { ...doc })).toBe(now)
  })
})
