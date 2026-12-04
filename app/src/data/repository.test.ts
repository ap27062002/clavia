import { describe, expect, it } from 'vitest'
import {
  DEFAULT_SORT,
  END_WINDOW_LABEL,
  END_WINDOWS,
  NO_COUNTERPARTY,
  NO_FILTERS,
  REPOSITORY_DELETE,
  REPOSITORY_DOWNLOAD,
  REPOSITORY_GET,
  REPOSITORY_LIST,
  REPOSITORY_UPDATE,
  activeFilterCount,
  callRequest,
  counterpartiesOf,
  counterpartyCell,
  chipLabel,
  endDateValues,
  formatDay,
  isNoCounterparty,
  isRepositoryListRead,
  listParams,
  mergeRowsPage,
  orBlank,
  confirmForOf,
  parseDeleteAnswer,
  parseDownloadAnswer,
  parseGetAnswer,
  parseListAnswer,
  parseShareAnswer,
  parseUpdateAnswer,
  readOf,
  readRepositoryUrl,
  repositoryDocumentPath,
  shownFields,
  todayIso,
  toRow,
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
      url('cp=Acme%2C+Inc.&cp=Birch+Labs&type=msa&type=dpa&status=expired&source=sharepoint&end=next30&end=none&from=2026-01-01&to=2026-03-31&q=nda&sort=endDate&dir=asc&group=type'),
    )
    expect(s).toEqual({
      filters: {
        counterparty: ['Acme, Inc.', 'Birch Labs'],
        type: ['msa', 'dpa'],
        status: ['expired'],
        source: ['sharepoint'],
        endDate: { windows: ['next30', 'none'], from: '2026-01-01', to: '2026-03-31' },
      },
      q: 'nda',
      sort: { field: 'endDate', dir: 'asc' },
      group: 'type',
    })
  })

  it('a URL holding every LB-888 window round-trips through write then read, in order (LB-888)', () => {
    const state: RepositoryUrlState = { filters: { ...NO_FILTERS, endDate: { windows: [...END_WINDOWS], from: '', to: '' } }, q: '', sort: DEFAULT_SORT, group: '' }
    const out = writeRepositoryUrl(url(''), state)
    expect(out.getAll('end')).toEqual(['ended', 'next30', 'next31to90', 'later', 'none'])
    expect(readRepositoryUrl(out)).toEqual(state)
  })

  it('drops values outside the closed sets, a half range, and an unknown sort or group', () => {
    const s = readRepositoryUrl(url('type=lease&status=open&source=box&end=soon&from=2026-01-01&sort=colour&group=owner'))
    expect(s.filters).toEqual(NO_FILTERS)
    expect(s.sort).toEqual(DEFAULT_SORT)
    expect(s.group).toBe('')
  })

  it('a bookmark from before LB-888 is not crashed by: "passed" maps to "ended", "next90" is dropped (no safe split)', () => {
    expect(readRepositoryUrl(url('end=passed')).filters.endDate.windows).toEqual(['ended'])
    expect(readRepositoryUrl(url('end=next90')).filters.endDate.windows).toEqual([])
    expect(readRepositoryUrl(url('end=next90&end=later')).filters.endDate.windows).toEqual(['later'])
    // "passed" and the real "ended" tick together still read back as one window, not two
    expect(readRepositoryUrl(url('end=passed&end=ended')).filters.endDate.windows).toEqual(['ended'])
  })

  it('a range given backwards is the same range', () => {
    expect(readRepositoryUrl(url('from=2026-05-01&to=2026-02-01')).filters.endDate).toEqual({ windows: [], from: '2026-02-01', to: '2026-05-01' })
  })

  it('writes what it reads, leaves defaults out, and keeps other params', () => {
    const state: RepositoryUrlState = {
      filters: { ...NO_FILTERS, counterparty: ['Acme, Inc.'], endDate: { windows: ['later'], from: '2026-01-01', to: '2026-02-01' } },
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

  // LB-921: the grouped page-level read (no `group` named) also asks for the first groups' own
  // rows, in the one call, so the list need not make one more call per group.
  it('sends firstGroups and groupLimit on the grouped page-level read', () => {
    const p = listParams(state, '2026-11-14', { offset: 0, firstGroups: 12, groupLimit: 25 })
    expect(p.firstGroups).toBe(12)
    expect(p.groupLimit).toBe(25)
  })
  it('never sends firstGroups or groupLimit on one group\'s own read', () => {
    const p = listParams(state, '2026-11-14', { offset: 0, group: 'Acme Corp', firstGroups: 12, groupLimit: 25 })
    expect('firstGroups' in p).toBe(false)
    expect('groupLimit' in p).toBe(false)
  })
  it('never sends firstGroups or groupLimit when not grouped at all', () => {
    const ungrouped = readRepositoryUrl(url('status=active'))
    const p = listParams(ungrouped, '2026-11-14', { offset: 0, firstGroups: 12, groupLimit: 25 })
    expect('firstGroups' in p).toBe(false)
    expect('groupLimit' in p).toBe(false)
  })
  it('omits firstGroups/groupLimit entirely when not given, even on the grouped page-level read', () => {
    const p = listParams(state, '2026-11-14', { offset: 0 })
    expect('firstGroups' in p).toBe(false)
    expect('groupLimit' in p).toBe(false)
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
    expect(endDateValues({ windows: ['next30'], from: '2025-01-02', to: '2025-02-05' })).toEqual(['Next 30 days', '2 Jan 2025 – 5 Feb 2025'])
  })
})

describe('the End date windows, status first (legal-repository-document.r.end-date-windows-count-from-today, LB-888)', () => {
  it('offers the five LB-888 gives, in this order, then Custom… (drawn separately, see RepositoryListScreen)', () => {
    expect(END_WINDOWS).toEqual(['ended', 'next30', 'next31to90', 'later', 'none'])
  })
  it('labels each one exactly as the ticket gives it', () => {
    expect(END_WINDOW_LABEL).toEqual({
      ended: 'Already ended',
      next30: 'Next 30 days',
      next31to90: 'Next 31–90 days',
      later: 'Later',
      none: 'No end date',
    })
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
      facets: {
        status: [{ value: 'active', label: 'Active', count: 20 }],
        counterparty: [{ value: 'Birch Labs Inc.', count: 1 }],
        // the five LB-888 windows, each read back by its own value (legal-repository-document.r.end-date-windows-count-from-today)
        endDate: [
          { value: 'ended', label: 'Already ended', count: 2 },
          { value: 'next30', label: 'Next 30 days', count: 1 },
          { value: 'next31to90', label: 'Next 31–90 days', count: 1 },
          { value: 'later', label: 'Later', count: 2 },
          { value: 'none', label: 'No end date', count: 1 },
        ],
      },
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
    expect(p.rows[0]).toMatchObject({ typeLabel: 'Mutual Non-Disclosure Agreement', fileFormat: 'pdf' })
    expect(p.rows[1]).toMatchObject({ name: 'Scan', counterparty: '', type: 'other', typeLabel: 'Other', statusLabel: 'Expired', sourceLabel: 'Device upload' })
    expect(p.total).toBe(2)
    expect(p.all).toBe(24)
    expect(p.facets.status).toEqual([{ value: 'active', label: 'Active', count: 20 }])
    expect(p.facets.counterparty).toEqual([{ value: 'Birch Labs Inc.', label: 'Birch Labs Inc.', count: 1 }])
    expect(p.facets.type).toEqual([])
    expect(p.groups[1]).toEqual({ value: '', name: 'No counterparty', count: 1 })
    expect(p.inProcess).toEqual([{ importId: 'i1', fileName: 'Acme MSA.pdf', stepLabel: 'Checking signatures' }])
    expect(p.hasMore).toBe(true)
    // each End date window's count is read from facets.endDate by its LB-888 value, and the
    // five counts add to "all" (24 here only because this fixture's facets are a trimmed sample)
    expect(p.facets.endDate.map((f) => [f.value, f.count])).toEqual([
      ['ended', 2],
      ['next30', 1],
      ['next31to90', 1],
      ['later', 2],
      ['none', 1],
    ])
  })

  // LB-921: `groupRows`, the page-level `firstGroups` ask's own answer — each group's first
  // batch, shaped like a single group's own read.
  it('reads groupRows into RepositoryList.groupRows, one entry per group', () => {
    const p = parseListAnswer({
      response: {
        ok: true,
        rows: [],
        groups: [{ value: 'Birch Labs Inc.', name: 'Birch Labs Inc.', count: 2 }, { value: '', name: 'No counterparty', count: 1 }],
        groupRows: [
          { value: 'Birch Labs Inc.', rows: [{ id: 'd1', name: 'Birch Labs Mutual NDA' }], hasMore: true },
          { value: '', rows: [{ id: 'd2', name: 'Scan' }], hasMore: false },
        ],
      },
    })
    expect(p.ok).toBe(true)
    if (!p.ok) return
    expect(p.groupRows).toHaveLength(2)
    expect(p.groupRows?.[0]).toMatchObject({ value: 'Birch Labs Inc.', hasMore: true })
    expect(p.groupRows?.[0]?.rows.map((r) => r.id)).toEqual(['d1'])
    expect(p.groupRows?.[1]).toMatchObject({ value: '', hasMore: false })
  })

  it('leaves groupRows entirely absent (not an empty array) when the server says nothing about it', () => {
    const p = parseListAnswer({ response: { ok: true, rows: [], groups: [{ value: 'Acme', name: 'Acme', count: 1 }] } })
    expect(p.ok).toBe(true)
    if (!p.ok) return
    expect(p.groupRows).toBeUndefined()
    expect('groupRows' in p).toBe(false)
  })

  it('a groupRows row with no id is dropped, as any row is', () => {
    const p = parseListAnswer({ response: { ok: true, rows: [], groupRows: [{ value: 'x', rows: [{ name: 'no id' }], hasMore: false }] } })
    expect(p.ok).toBe(true)
    if (!p.ok) return
    expect(p.groupRows?.[0]?.rows).toEqual([])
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

describe('the document switcher\'s own pages (mergeRowsPage)', () => {
  const row = (id: string): RepositoryRow => ({
    id,
    name: id,
    counterparty: '',
    counterparties: [],
    type: '',
    typeLabel: '',
    status: '',
    statusLabel: '',
    endDate: '',
    source: '',
    sourceLabel: '',
    fileFormat: '',
    access: '',
    canEdit: true,
    canShare: false,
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
    expect(p.document).toMatchObject({ id: 'd1', typeLabel: 'Master Services Agreement', statusLabel: 'Active', signedDate: '2025-03-06', fileUrl: 'u' })
    expect(p.fields.map((f) => f.key)).toEqual(['Governing law', 'Effective date'])
    expect(p.fields[1]!.kind).toBe('date')
    expect(p.deleted).toBe(false)
    expect(p.notFound).toBe(false)
  })
  // LB-925: Get says, with a Clavia document, its request's number, whether it still exists and
  // whether this reader may open it (legal-repository-document.r.the-read-says-what-the-request-is)
  it('reads a Clavia document\'s request, and whether the reader may open it', () => {
    const read = (doc: Record<string, unknown>) => {
      const p = parseGetAnswer({ response: { ok: true, document: { id: 'd1', name: 'Birch Labs DPA', ...doc }, fields: [] } })
      if (!p.ok || !p.document) throw new Error('no document')
      const { requestNumber, requestExists, requestCanOpen } = p.document
      return { requestNumber, requestExists, requestCanOpen }
    }
    expect(read({ source: 'clavia', requestNumber: 'RQ-1042', requestExists: true, requestCanOpen: true })).toEqual({ requestNumber: 'RQ-1042', requestExists: true, requestCanOpen: true })
    expect(read({ source: 'clavia', requestNumber: 'RQ-1042', requestExists: true, requestCanOpen: false })).toEqual({ requestNumber: 'RQ-1042', requestExists: true, requestCanOpen: false })
    // a gone request is never openable, whatever canOpen says
    expect(read({ source: 'clavia', requestNumber: 'RQ-1042', requestExists: false, requestCanOpen: true })).toEqual({ requestNumber: 'RQ-1042', requestExists: false, requestCanOpen: false })
    // an older Clavia document (no backfill), and a server that sends nothing yet
    expect(read({ source: 'clavia' })).toEqual({ requestNumber: '', requestExists: false, requestCanOpen: false })
    // only a Clavia document has a request
    expect(read({ source: 'device-upload', requestNumber: 'RQ-1042', requestExists: true, requestCanOpen: true })).toEqual({ requestNumber: '', requestExists: false, requestCanOpen: false })
  })
  // LB-872: Get (v17) keeps a cleared field in `fields`, `value: ""` and `cleared: true`
  it('reads a cleared field as cleared, and any other field as not', () => {
    const p = parseGetAnswer({
      response: {
        ok: true,
        document: { id: 'd1', name: 'MSA' },
        fields: [
          { key: 'Purpose', kind: 'text', value: '', read: 'Software', sourceSentence: 's', highlight: false, cleared: true },
          { key: 'Term', kind: 'text', value: '4 years', read: '4 years', sourceSentence: 's', highlight: false },
        ],
      },
    })
    expect(p.ok).toBe(true)
    if (!p.ok) return
    expect(p.fields.map((f) => [f.key, f.value, f.cleared])).toEqual([
      ['Purpose', '', true],
      ['Term', '4 years', false],
    ])
  })
  // LB-926: Get (v31) says whether the document keeps a certificate of completion
  it('reads hasCertificate only from a plain true', () => {
    const has = (v: unknown) => {
      const p = parseGetAnswer({ response: { ok: true, document: { id: 'd1', name: 'MSA', hasCertificate: v }, fields: [] } })
      return p.ok ? p.document?.hasCertificate : undefined
    }
    expect(has(true)).toBe(true)
    expect(has(false)).toBe(false)
    // a server older than LB-926 sends nothing; a string is not a yes
    expect(has(undefined)).toBe(false)
    expect(has('true')).toBe(false)
  })
  it('a deleted document is an answer that says so', () => {
    expect(parseGetAnswer({ response: { ok: false, deleted: true, error: 'This document was deleted.' } })).toEqual({
      ok: true,
      deleted: true,
      notFound: false,
      fields: [],
      message: 'This document was deleted.',
    })
  })
  // LB-876: an id that never named a document reads as "not found", never the same message as a
  // document that really was deleted
  it('an id that never named a document is "not found", distinctly from deleted', () => {
    expect(parseGetAnswer({ response: { ok: false, deleted: false, notFound: true, error: 'Document not found.' } })).toEqual({
      ok: true,
      deleted: false,
      notFound: true,
      fields: [],
      message: 'Document not found.',
    })
  })
  it('a refusal carries forbidden', () => {
    expect(parseGetAnswer({ response: { ok: false, forbidden: true } })).toMatchObject({ ok: false, forbidden: true })
  })
})

// legal-repository-field.c.shown: a value, its key kept once (document order), never the name
// of one of the eight Document Fields (legal-repository-field.00-about.md "never one with a
// blank value, never one key twice, never a key that repeats a Document Field").
describe('what "Custom Fields" shows (shownFields)', () => {
  const f = (key: string, value = 'x'): RepositoryField => ({ key, kind: 'text', value, read: value, sourceSentence: '', highlight: false })

  it('drops a blank value', () => {
    expect(shownFields([f('Term', '4 years'), f('Notice period', '')]).map((x) => x.key)).toEqual(['Term'])
  })

  it('keeps a value a Legal user cleared, blank, in its same place (LB-872)', () => {
    const cleared: RepositoryField = { ...f('Purpose', ''), cleared: true }
    expect(shownFields([f('Term', '4 years'), cleared, f('Notice period', ''), f('Governing law')]).map((x) => x.key)).toEqual(['Term', 'Purpose', 'Governing law'])
  })

  it('keeps a repeated key once, in its first (document) place', () => {
    const governing1 = f('Governing law', 'England and Wales')
    const governing2 = f('Governing law', 'England and Wales')
    expect(shownFields([f('Term', '4 years'), governing1, governing2]).map((x) => x.key)).toEqual(['Term', 'Governing law'])
  })

  it('never shows a key that names one of the eight Document Fields', () => {
    expect(shownFields([f('Term', '4 years'), f('End date', '2030-01-01'), f('Counterparty', 'Acme')]).map((x) => x.key)).toEqual(['Term'])
  })

  it('keeps the document\'s own order', () => {
    expect(shownFields([f('Payment terms'), f('Liability cap'), f('Governing law')]).map((x) => x.key)).toEqual(['Payment terms', 'Liability cap', 'Governing law'])
  })

  // LB-894: Renewal is dropped as a Document Field (not every document type has one); a
  // document that has it carries it as a custom field like any other, so a field literally
  // named "Renewal" must show in Custom Fields rather than being swallowed as a duplicate of a
  // Document Field row that no longer exists.
  it('shows a custom field named "Renewal" normally (LB-894)', () => {
    expect(shownFields([f('Term', '4 years'), f('Renewal', 'Auto')]).map((x) => x.key)).toEqual(['Term', 'Renewal'])
  })
  // LB-894: Last renewal is gone too (dec.2026-11-18.renewal-is-only-a-custom-field), so a custom
  // field of that name is no longer taken for a Document Field
  it('shows a custom field named "Last renewal" normally (LB-894)', () => {
    expect(shownFields([f('Last renewal', '1 Jan 2026')]).map((x) => x.key)).toEqual(['Last renewal'])
  })
  it('drops Renewal and Last renewal a server still sends from the document', () => {
    const p = parseGetAnswer({
      response: { ok: true, document: { id: 'd1', status: 'expired', renewal: 'auto', renewalLabel: 'Auto', lastRenewal: 'Auto-renewed on 1 Jan 2026' }, fields: [] },
    })
    expect(p.ok && p.document).not.toHaveProperty('renewal')
    expect(p.ok && p.document).not.toHaveProperty('lastRenewal')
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
  // LB-926: Download v27 takes `what`; the app sends its own parameters, so the name must be
  // in the binding's parameters and overridable list, as LB-921 did for List's new inputs
  it('Download passes what through', () => {
    expect(REPOSITORY_DOWNLOAD).not.toBeNull()
    expect(REPOSITORY_DOWNLOAD!.overridable).toContain('what')
    expect((REPOSITORY_DOWNLOAD!.storedInputs.parameters as Record<string, string>).what).toBe('{{what}}')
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
    // the app's own full label, whatever short words the server's TYPES map still sends (LB-1654)
    expect(p.document).toMatchObject({ id: 'd1', typeLabel: 'Master Services Agreement' })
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
    expect(p).toEqual({ ok: true, deleted: true, stale: false, needsConfirm: false, confirmFor: [], warning: '', changed: false, message: 'This document was deleted.' })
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

// LB-871: a Status set by hand (PM answer on LB-871, 17 Nov 2026;
// q.legal-repository-document-hand-set-status-storage) and the warning that clears it
describe('a Status set by hand, in Get and Update (LB-871)', () => {
  it('Get reads statusSet, statusSetOn and statusWorkedOut; status is the server\'s, never worked out again', () => {
    const p = parseGetAnswer({
      response: { ok: true, document: { id: 'd1', status: 'expired', statusSet: 'expired', statusSetOn: '2026-11-17', statusWorkedOut: 'active', endDate: '2030-01-01', renewal: 'manual' }, fields: [] },
    })
    expect(p.ok && p.document).toMatchObject({ status: 'expired', statusLabel: 'Expired', statusSet: 'expired', statusSetOn: '2026-11-17', statusWorkedOut: 'active' })
  })
  it('a server that sends none of them: all three read as empty', () => {
    const p = parseGetAnswer({ response: { ok: true, document: { id: 'd1', status: 'active' }, fields: [] } })
    expect(p.ok && p.document).toMatchObject({ statusSet: '', statusSetOn: '', statusWorkedOut: '' })
  })
  it('a statusSet that is not Active or Expired reads as none, and drops its day', () => {
    const p = parseGetAnswer({ response: { ok: true, document: { id: 'd1', status: 'active', statusSet: 'bogus', statusSetOn: '2026-11-17' }, fields: [] } })
    expect(p.ok && p.document).toMatchObject({ statusSet: '', statusSetOn: '' })
  })
  it('Update reads them too', () => {
    const p = parseUpdateAnswer({ response: { ok: true, changed: true, document: { id: 'd1', status: 'active', statusSet: 'active', statusSetOn: '2026-11-17', statusWorkedOut: 'expired' }, message: 'Status set to Active.' } })
    expect(p.ok && p.document).toMatchObject({ statusSet: 'active', statusSetOn: '2026-11-17', statusWorkedOut: 'expired' })
  })
  it('needsConfirm for the Status set by hand: confirmFor ["status"]', () => {
    const p = parseUpdateAnswer({ response: { ok: false, needsConfirm: true, confirmFor: ['status'], warning: 'End date affects Status.', document: { id: 'd1' } } })
    expect(p).toMatchObject({ ok: true, needsConfirm: true, confirmFor: ['status'], warning: 'End date affects Status.' })
  })
  it('needsConfirm for both: confirmFor ["status", "erase"], in that order whatever order it came in', () => {
    const p = parseUpdateAnswer({ response: { ok: false, needsConfirm: true, confirmFor: ['erase', 'status'], warning: 'w', document: { id: 'd1' } } })
    expect(p).toMatchObject({ ok: true, needsConfirm: true, confirmFor: ['status', 'erase'] })
  })
  it('an old server\'s needsConfirm, with no confirmFor, is the erase warning it always was', () => {
    const p = parseUpdateAnswer({ response: { ok: false, needsConfirm: true, warning: 'X ended more than 7 years ago.', document: { id: 'd1' } } })
    expect(p).toMatchObject({ ok: true, needsConfirm: true, confirmFor: ['erase'] })
  })
  it('confirmForOf: unknown kinds are dropped; none left means erase', () => {
    expect(confirmForOf(['status', 'nope'])).toEqual(['status'])
    expect(confirmForOf(['nope'])).toEqual(['erase'])
    expect(confirmForOf(undefined)).toEqual(['erase'])
    expect(confirmForOf([])).toEqual(['erase'])
  })
  it('no needsConfirm: confirmFor is empty', () => {
    const p = parseUpdateAnswer({ response: { ok: true, changed: true, document: { id: 'd1' } } })
    expect(p.ok && p.confirmFor).toEqual([])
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

describe('every counterparty name (legal-repository-document.r.several-counterparty-names-on-the-list)', () => {
  it('reads counterparties in order, the first as counterparty', () => {
    const r = toRow({ id: 'd1', name: 'Tri-Party MSA', counterparty: 'Acme Corp', counterparties: ['Acme Corp', ' Beta   LLC '] })
    expect(r?.counterparties).toEqual(['Acme Corp', 'Beta LLC'])
    expect(r?.counterparty).toBe('Acme Corp')
  })

  it('falls back to the one counterparty of an older answer, and none for a blank or "-"', () => {
    expect(counterpartiesOf({ counterparty: 'Birch Labs' })).toEqual(['Birch Labs'])
    expect(counterpartiesOf({ counterpartyName: '-' })).toEqual([])
    expect(counterpartiesOf({ counterparties: [] })).toEqual([])
    expect(toRow({ id: 'd2', counterparties: [], counterparty: 'stale' })?.counterparty).toBe('')
  })

  it('the cell shows the first name and +N', () => {
    expect(counterpartyCell(['Acme Corp', 'Beta LLC'])).toBe('Acme Corp +1')
    expect(counterpartyCell(['Acme Corp', 'Beta LLC', 'Gamma'])).toBe('Acme Corp +2')
    expect(counterpartyCell(['Acme Corp'])).toBe('Acme Corp')
    expect(counterpartyCell([])).toBe('')
  })
})

describe('what a person may do with a row (legal-repository-document.r.viewer-and-editor)', () => {
  it('reads access, canEdit and canShare', () => {
    expect(toRow({ id: 'd1', access: 'viewer', canEdit: false, canShare: false })).toMatchObject({ access: 'viewer', canEdit: false, canShare: false })
    expect(toRow({ id: 'd1', access: 'editor', canEdit: true, canShare: true })).toMatchObject({ access: 'editor', canEdit: true, canShare: true })
  })

  it('an answer that says nothing keeps editing on (the server checks) and offers no Share', () => {
    expect(toRow({ id: 'd1' })).toMatchObject({ canEdit: true, canShare: false })
  })

  it("Get's document carries them too, and a noAccess refusal says so", () => {
    const p = parseGetAnswer({ response: { ok: true, document: { id: 'd1', name: 'MSA', counterparties: ['A', 'B'], canEdit: false, canShare: false, access: 'viewer' }, fields: [] } })
    expect(p.ok && p.document).toMatchObject({ counterparties: ['A', 'B'], canEdit: false, access: 'viewer' })
    expect(parseGetAnswer({ response: { ok: false, noAccess: true, error: 'You do not have access to this document.' } })).toEqual({
      ok: false,
      forbidden: false,
      noAccess: true,
      error: 'You do not have access to this document.',
    })
  })

  it('readOf carries noAccess to the page', () => {
    expect(readOf({ ok: false, forbidden: false, noAccess: true, error: 'x' }, false, null, () => 0, 'f')).toMatchObject({ noAccess: true, error: 'x' })
  })
})

describe("Share's answer (legal-repository-document.share)", () => {
  it('reads the owner, the Viewers (never the owner, each once) and General access', () => {
    const p = parseShareAnswer({ response: { ok: true, owner: 'u1', viewers: ['u2', 'u1', 'u3', 'u2', ''], generalAccess: 'everyone', notAdded: [], message: '' } })
    expect(p).toEqual({ ok: true, owner: 'u1', viewers: ['u2', 'u3'], generalAccess: 'everyone', notAdded: [], message: '' })
  })

  it('anything but everyone is Restricted', () => {
    const p = parseShareAnswer({ response: { ok: true, owner: 'u1', viewers: [], generalAccess: 'odd' } })
    expect(p.ok && p.generalAccess).toBe('restricted')
  })

  it("keeps an invite's notAdded and its message", () => {
    const p = parseShareAnswer({ response: { ok: true, owner: 'u1', viewers: [], notAdded: ['u9'], message: 'One person was not added: only Legal users can be shared with.' } })
    expect(p.ok && p.notAdded).toEqual(['u9'])
    expect(p.ok && p.message).toBe('One person was not added: only Legal users can be shared with.')
  })

  it('a refusal keeps its own words, and never takes a missing ok as success', () => {
    expect(parseShareAnswer({ response: { ok: false, error: 'Only the owner or a Legal Admin can share this document.' } })).toEqual({
      ok: false,
      forbidden: false,
      deleted: false,
      error: 'Only the owner or a Legal Admin can share this document.',
    })
    expect(parseShareAnswer({ response: { ok: false, deleted: true, error: 'This document was deleted.' } })).toMatchObject({ ok: false, deleted: true })
    expect(parseShareAnswer({ response: {} })).toMatchObject({ ok: false, error: 'Something went wrong' })
  })

  it("a document's own address", () => {
    expect(repositoryDocumentPath('e_1')).toBe('/repository/e_1')
  })
})
