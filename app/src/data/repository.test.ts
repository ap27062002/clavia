import { describe, expect, it } from 'vitest'
import {
  DEFAULT_SORT,
  NO_COUNTERPARTY,
  NO_FILTERS,
  REPOSITORY_DELETE,
  REPOSITORY_DOWNLOAD,
  REPOSITORY_GET,
  REPOSITORY_LIST,
  REPOSITORY_UPDATE,
  activeFilterCount,
  callRequest,
  chipLabel,
  endDateValues,
  formatDay,
  isNoCounterparty,
  isRepositoryListRead,
  listParams,
  mergeNamesPage,
  mergeRowsPage,
  orBlank,
  parseDeleteAnswer,
  parseDownloadAnswer,
  parseGetAnswer,
  parseListAnswer,
  parseNamesAnswer,
  parseUpdateAnswer,
  readOf,
  readRepositoryUrl,
  shownFields,
  todayIso,
  toRow,
  withSelectedName,
  writeRepositoryUrl,
  type RepositoryField,
  type RepositoryRow,
  type RepositoryUrlState,
} from './repository'

const url = (s: string) => new URLSearchParams(s)

describe('dates read "D Mon YYYY" (legal-repository-document.r.dates-read-d-mon-yyyy)', () => {
  it('reads a calendar day as that day, never moved by a time zone', () => {
    expect(formatDay('2025-01-02')).toBe('2 Jan 2025')
    expect(formatDay('2026-12-31')).toBe('31 Dec 2026')
  })
  it('shows a blank, or anything unreadable, as "—"', () => {
    expect(formatDay('')).toBe('—')
    expect(formatDay(undefined)).toBe('—')
    expect(formatDay(null)).toBe('—')
    expect(formatDay('not a date')).toBe('—')
    expect(formatDay('2025-13-01')).toBe('—')
  })
  it('shows a timestamp as the local day', () => {
    const t = new Date(2025, 2, 6, 15, 30).getTime()
    expect(formatDay(t)).toBe('6 Mar 2025')
  })
  it('a blank cell is "—"', () => {
    expect(orBlank('')).toBe('—')
    expect(orBlank('  ')).toBe('—')
    expect(orBlank('Acme')).toBe('Acme')
  })
})

describe('"today" is the browser\'s own date (legal-repository-document.r.today-is-the-persons-own-date)', () => {
  it('is YYYY-MM-DD in local time', () => {
    expect(todayIso(new Date(2026, 10, 4, 23, 59))).toBe('2026-11-04')
    expect(todayIso(new Date(2026, 0, 1, 0, 0))).toBe('2026-01-01')
  })
})

describe('the list in the address (legal-repository-document.r.the-list-loads-as-the-intake-list-does)', () => {
  it('a plain /repository is no filters, no search, newest first, no grouping', () => {
    expect(readRepositoryUrl(url(''))).toEqual({ filters: NO_FILTERS, q: '', sort: DEFAULT_SORT, group: '' })
  })

  it('reads every filter, the search, the sort and the grouping back', () => {
    const s = readRepositoryUrl(
      url('cp=Acme%2C+Inc.&cp=Birch+Labs&type=msa&type=dpa&status=expired&source=sharepoint&end=next90&end=none&from=2026-01-01&to=2026-03-31&q=nda&sort=endDate&dir=asc&group=type'),
    )
    expect(s).toEqual({
      filters: {
        counterparty: ['Acme, Inc.', 'Birch Labs'],
        type: ['msa', 'dpa'],
        status: ['expired'],
        source: ['sharepoint'],
        endDate: { windows: ['next90', 'none'], from: '2026-01-01', to: '2026-03-31' },
      },
      q: 'nda',
      sort: { field: 'endDate', dir: 'asc' },
      group: 'type',
    })
  })

  it('drops values outside the closed sets, a half range, and an unknown sort or group', () => {
    const s = readRepositoryUrl(url('type=lease&status=open&source=box&end=soon&from=2026-01-01&sort=colour&group=owner'))
    expect(s.filters).toEqual(NO_FILTERS)
    expect(s.sort).toEqual(DEFAULT_SORT)
    expect(s.group).toBe('')
  })

  it('a range given backwards is the same range', () => {
    expect(readRepositoryUrl(url('from=2026-05-01&to=2026-02-01')).filters.endDate).toEqual({ windows: [], from: '2026-02-01', to: '2026-05-01' })
  })

  it('writes what it reads, leaves defaults out, and keeps other params', () => {
    const state: RepositoryUrlState = {
      filters: { ...NO_FILTERS, counterparty: ['Acme, Inc.'], endDate: { windows: ['passed'], from: '2026-01-01', to: '2026-02-01' } },
      q: ' nda ',
      sort: { field: 'name', dir: 'desc' },
      group: 'counterparty',
    }
    const out = writeRepositoryUrl(url('keep=1&cp=Old'), state)
    expect(out.get('keep')).toBe('1')
    expect(out.getAll('cp')).toEqual(['Acme, Inc.'])
    expect(out.get('q')).toBe('nda')
    expect(readRepositoryUrl(out)).toEqual({ ...state, q: 'nda' })
    const plain = writeRepositoryUrl(url(''), { filters: NO_FILTERS, q: '', sort: DEFAULT_SORT, group: '' })
    expect(plain.toString()).toBe('')
  })

  it('keeps a "No counterparty" tick (an empty cp) through the address and back (LB-848)', () => {
    const state: RepositoryUrlState = { filters: { ...NO_FILTERS, counterparty: ['Acme Corp', ''] }, q: '', sort: DEFAULT_SORT, group: '' }
    const out = writeRepositoryUrl(url(''), state)
    expect(out.toString()).toBe('cp=Acme+Corp&cp=')
    expect(readRepositoryUrl(out).filters.counterparty).toEqual(['Acme Corp', ''])
    expect(readRepositoryUrl(url('cp=')).filters.counterparty).toEqual([''])
    expect(readRepositoryUrl(url('cp=&cp=')).filters.counterparty).toEqual([''])
    expect(activeFilterCount(readRepositoryUrl(url('cp=')).filters)).toBe(1)
    // an empty value in any other chip is still dropped
    expect(readRepositoryUrl(url('type=&status=')).filters).toEqual(NO_FILTERS)
  })

  it('counts the ticked values, a custom range as one', () => {
    expect(activeFilterCount(NO_FILTERS)).toBe(0)
    expect(activeFilterCount({ ...NO_FILTERS, type: ['msa'], endDate: { windows: ['none'], from: '2026-01-01', to: '2026-01-02' } })).toBe(3)
  })
})

describe('List params from the address (the backend contract)', () => {
  const state = readRepositoryUrl(url('status=active&q=%20acme%20&group=counterparty'))
  it('sends today, the filters, the trimmed search, the sort, the grouping and a page of 25', () => {
    expect(listParams(state, '2026-11-14', { offset: 50 })).toEqual({
      mode: 'list',
      today: '2026-11-14',
      filters: { ...NO_FILTERS, status: ['active'] },
      search: 'acme',
      sort: { field: 'createdOn', dir: 'desc' },
      groupBy: 'counterparty',
      offset: 50,
      limit: 25,
    })
  })
  it('sends the "No counterparty" tick as counterparty [\'\'] (LB-848)', () => {
    expect(listParams(readRepositoryUrl(url('cp=')), '2026-11-14', { offset: 0 }).filters.counterparty).toEqual([''])
    expect(listParams(readRepositoryUrl(url('cp=Acme&cp=')), '2026-11-14', { offset: 0 }).filters).toEqual({ ...NO_FILTERS, counterparty: ['Acme', ''] })
  })
  it('names one group to read its rows, and never a group without grouping', () => {
    expect(listParams(state, '2026-11-14', { offset: 0, group: 'Acme Corp' }).group).toBe('Acme Corp')
    // '' is the "No counterparty" group to List, so it is sent as is
    expect(listParams(state, '2026-11-14', { offset: 0, group: '' }).group).toBe('')
    expect('group' in listParams({ ...state, group: '' }, '2026-11-14', { offset: 0, group: 'Acme Corp' })).toBe(false)
  })
})

describe('a chip says its name, the first value and " +N" (legal-repository-document.r.chips-or-within-and-and-across)', () => {
  it('reads as the book says', () => {
    expect(chipLabel('Type', [])).toBe('Type')
    expect(chipLabel('Type', ['MSA'])).toBe('Type: MSA')
    expect(chipLabel('Type', ['MSA', 'DPA', 'SoW'])).toBe('Type: MSA +2')
  })
  it('the Counterparty chip with only "No counterparty" ticked', () => {
    expect(chipLabel('Counterparty', [NO_COUNTERPARTY])).toBe('Counterparty: No counterparty')
    expect(isNoCounterparty('')).toBe(true)
    expect(isNoCounterparty(' - ')).toBe(true)
    expect(isNoCounterparty('—')).toBe(true)
    expect(isNoCounterparty('3M')).toBe(false)
    expect(isNoCounterparty('Société Générale')).toBe(false)
  })
  it('the End date chip: windows, then the range', () => {
    expect(endDateValues({ windows: ['next90'], from: '2025-01-02', to: '2025-02-05' })).toEqual(['In the next 90 days', '2 Jan 2025 – 5 Feb 2025'])
  })
})

describe("List's answer", () => {
  const answer = {
    response: {
      ok: true,
      rows: [
        { id: 'd1', name: 'Birch Labs Mutual NDA', counterparty: 'Birch Labs Inc.', type: 'mutual_nda', typeLabel: 'Mutual NDA', status: 'active', statusLabel: 'Active', endDate: '2028-09-21', source: 'clavia', sourceLabel: 'Clavia', fileFormat: 'PDF' },
        // a stored record, as `{ id, properties }`, with no labels: the closed sets fill them
        { id: 'd2', properties: { name: 'Scan', counterpartyName: '', documentType: 'other', status: 'expired', endDate: '', source: 'device-upload' } },
        { name: 'no id, not drawn' },
      ],
      total: 2,
      all: 24,
      facets: { status: [{ value: 'active', label: 'Active', count: 20 }], counterparty: [{ value: 'Birch Labs Inc.', count: 1 }] },
      groups: [{ value: 'Birch Labs Inc.', name: 'Birch Labs Inc.', count: 1 }, { value: '', name: 'No counterparty', count: 1 }],
      inProcess: [{ importId: 'i1', fileName: 'Acme MSA.pdf', stepLabel: 'Checking signatures' }],
      hasMore: true,
    },
  }

  it('reads the rows, counts, facets, groups, In process rows and hasMore', () => {
    const p = parseListAnswer(answer)
    expect(p.ok).toBe(true)
    if (!p.ok) return
    expect(p.rows.map((r) => r.id)).toEqual(['d1', 'd2'])
    expect(p.rows[0]).toMatchObject({ typeLabel: 'Mutual NDA', fileFormat: 'pdf' })
    expect(p.rows[1]).toMatchObject({ name: 'Scan', counterparty: '', type: 'other', typeLabel: 'Other', statusLabel: 'Expired', sourceLabel: 'Device upload' })
    expect(p.total).toBe(2)
    expect(p.all).toBe(24)
    expect(p.facets.status).toEqual([{ value: 'active', label: 'Active', count: 20 }])
    expect(p.facets.counterparty).toEqual([{ value: 'Birch Labs Inc.', label: 'Birch Labs Inc.', count: 1 }])
    expect(p.facets.type).toEqual([])
    expect(p.groups[1]).toEqual({ value: '', name: 'No counterparty', count: 1 })
    expect(p.inProcess).toEqual([{ importId: 'i1', fileName: 'Acme MSA.pdf', stepLabel: 'Checking signatures' }])
    expect(p.hasMore).toBe(true)
  })

  it('lists the Source chip A to Z by name, whatever order the server sends', () => {
    const p = parseListAnswer({
      response: {
        ok: true,
        rows: [],
        facets: {
          source: [
            { value: 'device-upload', label: 'Device upload', count: 3 },
            { value: 'sharepoint', count: 1 },
            { value: 'clavia', label: 'Clavia', count: 2 },
            { value: 'google-drive', label: 'Google Drive', count: 4 },
          ],
        },
      },
    })
    expect(p.ok).toBe(true)
    if (!p.ok) return
    expect(p.facets.source.map((f) => f.value)).toEqual(['clavia', 'device-upload', 'google-drive', 'sharepoint'])
  })

  it('keeps the "No counterparty" value (\'\') in the Counterparty chip, last, whatever order the server sends (LB-848)', () => {
    const p = parseListAnswer({
      response: {
        ok: true,
        rows: [],
        facets: {
          counterparty: [
            { value: '', label: 'No counterparty', count: 4 },
            { value: 'Acme Corp', label: 'Acme Corp', count: 2 },
            { value: 'Birch Labs', count: 1 },
          ],
        },
      },
    })
    expect(p.ok).toBe(true)
    if (!p.ok) return
    expect(p.facets.counterparty).toEqual([
      { value: 'Acme Corp', label: 'Acme Corp', count: 2 },
      { value: 'Birch Labs', label: 'Birch Labs', count: 1 },
      { value: '', label: 'No counterparty', count: 4 },
    ])
  })

  it('never shows a "-" counterparty as a name: an older List\'s "-" reads "No counterparty" (LB-848)', () => {
    const p = parseListAnswer({ response: { ok: true, rows: [], facets: { counterparty: [{ value: '-', label: '-', count: 3 }, { value: 'Acme Corp', count: 1 }] } } })
    expect(p.ok).toBe(true)
    if (!p.ok) return
    expect(p.facets.counterparty).toEqual([
      { value: 'Acme Corp', label: 'Acme Corp', count: 1 },
      { value: '-', label: 'No counterparty', count: 3 },
    ])
  })

  it('takes {ok:false, error} as a refusal with its reason', () => {
    expect(parseListAnswer({ response: { ok: false, error: 'Something broke.' } })).toEqual({ ok: false, forbidden: false, error: 'Something broke.' })
  })

  it('takes {ok:false, forbidden:true} as no Legal role', () => {
    expect(parseListAnswer({ response: { ok: false, forbidden: true } })).toEqual({ ok: false, forbidden: true, error: 'The Repository could not be read.' })
  })

  it('never takes an answer with no ok, nor {success:true}, as success', () => {
    expect(parseListAnswer({ response: {} }).ok).toBe(false)
    expect(parseListAnswer({ response: { success: true, rows: [] } }).ok).toBe(false)
    expect(parseListAnswer(null).ok).toBe(false)
  })

  it('a row needs an id', () => {
    expect(toRow({ name: 'x' })).toBeNull()
    expect(toRow({ documentId: 'd9', name: 'x' })?.id).toBe('d9')
  })
})

describe("List's answer in mode 'names' (the Counterparty dropdown, legal-repository-document.set-counterparty.r.the-dropdown-reads-25-names-at-a-time)", () => {
  it('reads the names, total and hasMore', () => {
    const p = parseNamesAnswer({ response: { ok: true, names: ['Acme Corp', 'Birch Labs'], total: 2, hasMore: true } })
    expect(p.ok).toBe(true)
    if (!p.ok) return
    expect(p.names).toEqual(['Acme Corp', 'Birch Labs'])
    expect(p.total).toBe(2)
    expect(p.hasMore).toBe(true)
  })

  it('drops a blank or non-string name', () => {
    const p = parseNamesAnswer({ response: { ok: true, names: ['Acme Corp', '', { odd: true }], total: 1, hasMore: false } })
    expect(p.ok).toBe(true)
    if (!p.ok) return
    expect(p.names).toEqual(['Acme Corp'])
    expect(p.hasMore).toBe(false)
  })

  it('takes {ok:false, error} as a refusal with its reason', () => {
    expect(parseNamesAnswer({ response: { ok: false, error: 'Something broke.' } })).toEqual({ ok: false, forbidden: false, error: 'Something broke.' })
  })

  it('takes {ok:false, forbidden:true} as no Legal role', () => {
    expect(parseNamesAnswer({ response: { ok: false, forbidden: true } })).toEqual({ ok: false, forbidden: true, error: 'The Repository could not be read.' })
  })

  it('never takes an answer with no ok as success', () => {
    expect(parseNamesAnswer({ response: {} }).ok).toBe(false)
    expect(parseNamesAnswer(null).ok).toBe(false)
  })
})

describe('the Counterparty dropdown\'s own pages (mergeNamesPage)', () => {
  it('appends a later page after the names already held, each name once', () => {
    expect(mergeNamesPage(['Acme Corp', 'Birch Labs'], ['Birch Labs', 'Cresto Ltd'])).toEqual(['Acme Corp', 'Birch Labs', 'Cresto Ltd'])
  })

  it('returns the same array when the page adds nothing', () => {
    const prev = ['Acme Corp']
    expect(mergeNamesPage(prev, ['Acme Corp'])).toBe(prev)
    expect(mergeNamesPage(prev, [])).toBe(prev)
  })
})

describe('the document switcher\'s own pages (mergeRowsPage)', () => {
  const row = (id: string): RepositoryRow => ({
    id,
    name: id,
    counterparty: '',
    type: '',
    typeLabel: '',
    status: '',
    statusLabel: '',
    endDate: '',
    source: '',
    sourceLabel: '',
    fileFormat: '',
  })

  it('appends a later page after the rows already held, each document once', () => {
    expect(mergeRowsPage([row('D1'), row('D2')], [row('D2'), row('D3')]).map((r) => r.id)).toEqual(['D1', 'D2', 'D3'])
  })

  it('returns the same array when the page adds nothing', () => {
    const prev = [row('D1')]
    expect(mergeRowsPage(prev, [row('D1')])).toBe(prev)
    expect(mergeRowsPage(prev, [])).toBe(prev)
  })
})

describe('keeping the current Counterparty visible (withSelectedName)', () => {
  it('leaves the page alone once the current value is already in it', () => {
    expect(withSelectedName(['Acme Corp', 'Birch Labs'], 'Acme Corp', '')).toEqual(['Acme Corp', 'Birch Labs'])
  })

  it('adds the current value to the front when it has not loaded yet, and only while not searching', () => {
    expect(withSelectedName(['Birch Labs'], 'Zephyr Holdings', '')).toEqual(['Zephyr Holdings', 'Birch Labs'])
    expect(withSelectedName(['Birch Labs'], 'Zephyr Holdings', 'birch')).toEqual(['Birch Labs'])
  })

  it('adds nothing when there is no current value', () => {
    expect(withSelectedName(['Birch Labs'], '', '')).toEqual(['Birch Labs'])
  })
})

describe("Get's answer", () => {
  it('reads the document and its fields in order', () => {
    const p = parseGetAnswer({
      response: {
        ok: true,
        document: { id: 'd1', name: 'MSA', counterparty: 'Acme', type: 'msa', status: 'active', endDate: '', renewal: '', signedDate: '2025-03-06', fileUrl: 'u' },
        fields: [
          { key: 'Governing law', kind: 'text', value: 'New York', read: 'New York', sourceSentence: 'This Agreement is governed by the laws of the State of New York.', highlight: true },
          { key: 'Effective date', kind: 'date', value: '2025-03-06', read: '2025-03-06', sourceSentence: 's', highlight: false },
          { kind: 'text' },
        ],
      },
    })
    expect(p.ok).toBe(true)
    if (!p.ok) return
    expect(p.document).toMatchObject({ id: 'd1', typeLabel: 'MSA', statusLabel: 'Active', signedDate: '2025-03-06', fileUrl: 'u' })
    expect(p.fields.map((f) => f.key)).toEqual(['Governing law', 'Effective date'])
    expect(p.fields[1]!.kind).toBe('date')
    expect(p.deleted).toBe(false)
  })
  it('a deleted document is an answer that says so', () => {
    expect(parseGetAnswer({ response: { ok: false, deleted: true, error: 'This document was deleted.' } })).toEqual({
      ok: true,
      deleted: true,
      fields: [],
      message: 'This document was deleted.',
    })
  })
  it('a refusal carries forbidden', () => {
    expect(parseGetAnswer({ response: { ok: false, forbidden: true } })).toMatchObject({ ok: false, forbidden: true })
  })
})

// legal-repository-field.c.shown: a value, its key kept once (document order), never the name
// of one of the nine Document Fields (legal-repository-field.00-about.md "never one with a
// blank value, never one key twice, never a key that repeats a Document Field").
describe('what "Custom Fields" shows (shownFields)', () => {
  const f = (key: string, value = 'x'): RepositoryField => ({ key, kind: 'text', value, read: value, sourceSentence: '', highlight: false })

  it('drops a blank value', () => {
    expect(shownFields([f('Term', '4 years'), f('Notice period', '')]).map((x) => x.key)).toEqual(['Term'])
  })

  it('keeps a repeated key once, in its first (document) place', () => {
    const governing1 = f('Governing law', 'England and Wales')
    const governing2 = f('Governing law', 'England and Wales')
    expect(shownFields([f('Term', '4 years'), governing1, governing2]).map((x) => x.key)).toEqual(['Term', 'Governing law'])
  })

  it('never shows a key that names one of the nine Document Fields', () => {
    expect(shownFields([f('Term', '4 years'), f('End date', '2030-01-01'), f('Counterparty', 'Acme')]).map((x) => x.key)).toEqual(['Term'])
  })

  it('keeps the document\'s own order', () => {
    expect(shownFields([f('Payment terms'), f('Liability cap'), f('Governing law')]).map((x) => x.key)).toEqual(['Payment terms', 'Liability cap', 'Governing law'])
  })
})

describe('a read, folded for the screen', () => {
  const refetch = () => undefined
  it('is loading until the answer comes', () => {
    expect(readOf(undefined, true, undefined, refetch, 'x')).toMatchObject({ available: true, loading: true, forbidden: false })
  })
  it('a call that never landed says the platform\'s sentence, never the raw log line', () => {
    expect(readOf(undefined, false, { payload: { message: 'Gateway timeout' } }, refetch, 'fb').error).toBe('Gateway timeout')
    expect(readOf(undefined, false, new Error('[UAFetchError] GET /x : [id]'), refetch, 'fb').error).toBe('fb')
  })
  it('a refusal keeps forbidden and the reason', () => {
    expect(readOf({ ok: false, forbidden: true, error: 'no' }, false, undefined, refetch, 'fb')).toMatchObject({ forbidden: true, error: 'no' })
  })
  it('an answer is the data', () => {
    expect(readOf({ ok: true, n: 1 }, false, undefined, refetch, 'fb').data).toEqual({ n: 1 })
  })
})

describe('the data sources', () => {
  it('List and Get go through their data sources on the global page', () => {
    expect(REPOSITORY_LIST?.id).toBe('e_6af78154bba6107ebbf1bd88')
    expect(REPOSITORY_LIST?.automationId).toBe('6af6f0d52b51f02afcc9084b')
    expect(REPOSITORY_GET?.id).toBe('e_6af78154746b8e003d208eba')
    expect(REPOSITORY_GET?.automationId).toBe('6af6f0d72b51f02afcc908f1')
  })
  it('Update goes through its own data source', () => {
    expect(REPOSITORY_UPDATE?.automationId).toBe('6af6f0d8f3a78544d06d12fe')
  })
  it('Download and Delete go through their own data sources', () => {
    expect(REPOSITORY_DOWNLOAD?.id).toBe('e_6af78155bba6107ebbf1bd92')
    expect(REPOSITORY_DOWNLOAD?.automationId).toBe('6af6f0e72b51f02afcc90e53')
    expect(REPOSITORY_DELETE?.id).toBe('e_6af78155bba6107ebbf1bd98')
    expect(REPOSITORY_DELETE?.automationId).toBe('6af6f0ddf3a78544d06d13b3')
  })
})

describe('Download\'s answer (Legal Repository | Download, legal-repository-document.download, .download-group)', () => {
  it('op one: the stored file under the document\'s name', () => {
    const p = parseDownloadAnswer({ response: { ok: true, deleted: false, url: 'https://files/x', fileName: 'Acme MSA.pdf', count: 1, message: 'Downloading Acme MSA.pdf' } })
    expect(p).toEqual({ ok: true, url: 'https://files/x', fileName: 'Acme MSA.pdf', count: 1, message: 'Downloading Acme MSA.pdf' })
  })
  it('op group: the .zip and how many documents it holds', () => {
    const p = parseDownloadAnswer({
      response: { ok: true, deleted: false, url: 'https://files/zip', fileName: 'Alpen Bank AG.zip', count: 2, message: 'Downloading 2 documents from Alpen Bank AG as one .zip file' },
    })
    expect(p.ok).toBe(true)
    if (!p.ok) return
    expect(p.count).toBe(2)
    expect(p.message).toBe('Downloading 2 documents from Alpen Bank AG as one .zip file')
  })
  // legal-repository-document.download.k.deleted-link
  it('op one on an already-gone document: a refusal with deleted set', () => {
    const p = parseDownloadAnswer({ response: { ok: false, deleted: true, error: 'This document was deleted.' } })
    expect(p).toEqual({ ok: false, forbidden: false, deleted: true, error: 'This document was deleted.' })
  })
  // legal-repository-document.download-group.r.nothing-ready-says-so
  it('op group with nothing left to put in the .zip: "Nothing to download yet."', () => {
    const p = parseDownloadAnswer({ response: { ok: false, error: 'Nothing to download yet.' } })
    expect(p).toEqual({ ok: false, forbidden: false, deleted: false, error: 'Nothing to download yet.' })
  })
  it('no Legal role: forbidden', () => {
    expect(parseDownloadAnswer({ response: { ok: false, forbidden: true, error: 'Only the legal team can use the Repository.' } })).toMatchObject({
      ok: false,
      forbidden: true,
    })
  })
})

describe('Delete\'s answer (Legal Repository | Delete, legal-repository-document.delete)', () => {
  it('op hold: ok, with the holdId and the deleted message', () => {
    const p = parseDeleteAnswer({ response: { ok: true, deleted: false, holdId: 'h1', message: 'Acme MSA deleted.' } })
    expect(p).toEqual({ ok: true, deleted: false, holdId: 'h1', message: 'Acme MSA deleted.' })
  })
  it('op undo: ok, with the "is back" message', () => {
    const p = parseDeleteAnswer({ response: { ok: true, deleted: false, holdId: 'h1', message: 'Acme MSA is back.' } })
    expect(p.ok).toBe(true)
    if (!p.ok) return
    expect(p.message).toBe('Acme MSA is back.')
  })
  // LB-740: a row still In process cannot be deleted (legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted)
  it('a row still In process: refused, never silently taken as a success', () => {
    const p = parseDeleteAnswer({ response: { ok: false, error: 'Kestrel DPA.pdf is still being imported.' } })
    expect(p).toEqual({ ok: false, forbidden: false, deleted: false, error: 'Kestrel DPA.pdf is still being imported.' })
  })
  // legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends
  it('already gone (deleted for good, or the hold was undone by someone else): a refusal with deleted set', () => {
    expect(parseDeleteAnswer({ response: { ok: false, deleted: true, error: 'This document was deleted.' } })).toEqual({
      ok: false,
      forbidden: false,
      deleted: true,
      error: 'This document was deleted.',
    })
    expect(parseDeleteAnswer({ response: { ok: false, error: 'This delete can no longer be undone.' } })).toMatchObject({ ok: false, error: 'This delete can no longer be undone.' })
  })
  it('no Legal role: forbidden', () => {
    expect(parseDeleteAnswer({ response: { ok: false, forbidden: true, error: 'Only the legal team can use the Repository.' } })).toMatchObject({
      ok: false,
      forbidden: true,
    })
  })
})

describe('Update\'s answer (Legal Repository | Update, the n_plan op switch)', () => {
  it('a normal save: changed, the new document, and the said message', () => {
    const p = parseUpdateAnswer({
      response: { ok: true, changed: true, document: { id: 'd1', name: 'MSA', counterparty: 'Acme', type: 'msa', status: 'active' }, message: 'Type set to MSA by Ravi.' },
    })
    expect(p.ok).toBe(true)
    if (!p.ok) return
    expect(p.changed).toBe(true)
    expect(p.deleted).toBe(false)
    expect(p.stale).toBe(false)
    expect(p.needsConfirm).toBe(false)
    expect(p.document).toMatchObject({ id: 'd1', typeLabel: 'MSA' })
    expect(p.message).toBe('Type set to MSA by Ravi.')
  })
  it('an unchanged save (the picked value already stood): ok, not changed', () => {
    const p = parseUpdateAnswer({ response: { ok: true, changed: false, document: { id: 'd1' } } })
    expect(p.ok).toBe(true)
    if (!p.ok) return
    expect(p.changed).toBe(false)
  })
  // legal-repository-field.edit.r.a-save-on-a-document-that-is-gone
  it('a save on a deleted or held document: an answer, not a refusal, with the deleted flag set', () => {
    const p = parseUpdateAnswer({ response: { ok: false, deleted: true, error: 'This document was deleted.' } })
    expect(p).toEqual({ ok: true, deleted: true, stale: false, needsConfirm: false, warning: '', changed: false, message: 'This document was deleted.' })
  })
  // legal-repository-document.r.two-people-change-one-document
  it('a stale page: an answer with the document read again, not a refusal', () => {
    const p = parseUpdateAnswer({
      response: { ok: false, stale: true, error: 'Someone else changed this document a moment ago. It has been read again.', document: { id: 'd1', name: 'MSA', lastUpdated: 2000 } },
    })
    expect(p.ok).toBe(true)
    if (!p.ok) return
    expect(p.stale).toBe(true)
    expect(p.document).toMatchObject({ id: 'd1', lastUpdated: '2000' })
    expect(p.message).toBe('Someone else changed this document a moment ago. It has been read again.')
  })
  // the retention-erase guard (legal-repository-document.r.the-value-and-last-updated-save-together neighbourhood)
  it('needsConfirm: the warning and the document as it stands, waiting for confirm:true', () => {
    const p = parseUpdateAnswer({ response: { ok: false, needsConfirm: true, warning: 'X ended more than 7 years ago.', document: { id: 'd1' } } })
    expect(p.ok).toBe(true)
    if (!p.ok) return
    expect(p.needsConfirm).toBe(true)
    expect(p.warning).toBe('X ended more than 7 years ago.')
  })
  it('an ordinary refusal (no Legal role, or a bad value) is a refusal', () => {
    expect(parseUpdateAnswer({ response: { ok: false, forbidden: true, error: 'no' } })).toMatchObject({ ok: false, forbidden: true, error: 'no' })
    expect(parseUpdateAnswer({ response: { ok: false, error: 'Pick a day on the calendar.' } })).toMatchObject({ ok: false, error: 'Pick a day on the calendar.' })
  })
})

describe('the call', () => {
  it('sends the parameters with the internals block, over the stored inputs', () => {
    const binding = { id: 'ds1', context: { a: 1 }, automationId: 'au', storedInputs: { version: 1, parameters: '{{p}}' }, overridable: [] }
    const req = callRequest(binding, { mode: 'list', offset: 0 })
    expect(req.id).toBe('ds1')
    expect(req.inputs.version).toBe(1)
    expect(req.inputs.parameters).toMatchObject({ mode: 'list', offset: 0, __internals__: { m: 'BUILDER' } })
  })
})

describe('a save on the details page reads the list again (LB-846, LB-847)', () => {
  it('marks every read of List out of date, in every mode, and nothing else', () => {
    const id = REPOSITORY_LIST!.id
    const key = (mode: string, of = id) => ({ queryKey: ['/api/workflow/execute/node', { id: of, inputs: { parameters: { mode } } }] })
    expect(isRepositoryListRead(key('list'), id)).toBe(true)
    expect(isRepositoryListRead(key('names'), id)).toBe(true)
    expect(isRepositoryListRead(key('switcher'), id)).toBe(true)
    expect(isRepositoryListRead(key('list', REPOSITORY_GET!.id), id)).toBe(false)
    expect(isRepositoryListRead({ queryKey: ['other'] }, id)).toBe(false)
    expect(isRepositoryListRead(key('list'), '')).toBe(false)
  })
})
