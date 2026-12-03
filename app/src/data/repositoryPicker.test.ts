import { describe, expect, it } from 'vitest'
import { NO_PICKER_FILTERS, copiedFile, copyFailedNote, groupsInput, joinGroupPages, looksLikeLink, parseCopy, parseGroups, resolveRefusal } from './repositoryPicker'

// shapes from backend/docs/features/chat-input/ledger-repo.json and the automations' own code
const item = (id: string, counterparties: string[] = ['Lumen Analytics Ltd'], type = 'msa') => ({
  id,
  name: `QA-${id}`,
  counterparty: counterparties[0] ?? '',
  counterparties,
  type,
  typeLabel: type.toUpperCase(),
  updatedAt: 1764460800000,
})

describe('what each read sends (Legal Repository | Groups)', () => {
  it('All asks for the sample: three groups of each kind, three documents each', () => {
    expect(groupsInput({ kind: 'all' })).toEqual({ sample: { groups: 3, rows: 3 } })
  })

  it('a tab asks for its groups a page at a time, three documents under each, numbers as numbers', () => {
    expect(groupsInput({ kind: 'groups', by: 'counterparty' })).toEqual({ groupBy: 'counterparty', sample: { rows: 3 }, limit: 50 })
    expect(groupsInput({ kind: 'groups', by: 'type' }, '50')).toEqual({ groupBy: 'type', sample: { rows: 3 }, limit: 50, cursor: '50' })
  })

  it('a search asks for a flat page of what matched', () => {
    expect(groupsInput({ kind: 'search', q: 'orchard' })).toEqual({ search: 'orchard', limit: 50 })
    expect(groupsInput({ kind: 'search', q: 'orchard' }, '50')).toMatchObject({ cursor: '50' })
  })
})

describe("the picker's filtered list (Groups with filters)", () => {
  it('sends the search and every filter, a page at a time', () => {
    const filters = { ...NO_PICKER_FILTERS, counterparty: ['Acme', ''], format: ['PDF'], modifiedDays: 30 as const }
    expect(groupsInput({ kind: 'list', q: '', filters })).toEqual({ filters, limit: 50 })
    expect(groupsInput({ kind: 'list', q: 'msa', filters }, '50')).toEqual({ search: 'msa', filters, limit: 50, cursor: '50' })
  })

  it('reads each row with its owner, format and when it last changed, and the facets with No counterparty as an empty value', () => {
    const page = parseGroups({
      totals: { all: 3, counterparty: 2, type: 1, matched: 2 },
      groups: [],
      items: [{ ...item('a'), owner: 'u1', format: 'pdf', modifiedAt: 1764460800000 }, { ...item('b'), createdOn: 5 }],
      facets: {
        counterparty: [{ value: 'Acme', label: 'Acme', count: 2 }, { value: '', label: 'No counterparty', count: 0 }],
        type: [{ value: 'msa', label: 'MSA', count: 2 }],
        format: [{ value: 'PDF', label: 'PDF', count: 1 }, { value: 'DOC', label: 'DOC', count: 1 }],
        owner: [{ value: 'u1', label: 'u1', count: 1 }],
      },
      cursor: '',
    })
    expect(page.items[0]).toMatchObject({ owner: 'u1', format: 'PDF', modifiedAt: 1764460800000 })
    // an older answer's updatedAt is when it last changed
    expect(page.items[1]!.modifiedAt).toBe(1764460800000)
    expect(page.facets!.counterparty[1]).toEqual({ value: '', label: 'No counterparty', count: 0 })
    expect(page.facets!.format.map((f) => f.value)).toEqual(['PDF', 'DOC'])
  })

  it('keeps the first page facets when pages are joined, and an answer with none has none', () => {
    const one = parseGroups({ totals: { all: 2 }, items: [item('x')], facets: { counterparty: [{ value: 'A', label: 'A', count: 2 }] }, cursor: '1' })
    const two = parseGroups({ totals: { all: 2 }, items: [item('y')], cursor: '' })
    expect(joinGroupPages([one, two])!.facets!.counterparty).toHaveLength(1)
    expect(two.facets).toBeUndefined()
  })
})

describe('what Groups answers', () => {
  it('keeps the server totals, each group with every id, and the cursor', () => {
    const page = parseGroups({
      success: true,
      totals: { all: 42, counterparty: 23, type: 7 },
      groups: [
        { by: 'counterparty', key: 'Lumen Analytics Ltd', label: 'Lumen Analytics Ltd', count: 17, docIds: Array.from({ length: 17 }, (_, i) => `d${i}`), items: [item('d0'), item('d1'), item('d2')] },
        { by: 'type', key: 'mutual_nda', label: 'Mutual NDA', count: 18, docIds: ['n0'], items: [item('n0', [], 'mutual_nda')] },
      ],
      items: [],
      cursor: '',
    })
    expect(page.totals).toEqual({ all: 42, counterparty: 23, type: 7 })
    expect(page.groups[0]).toMatchObject({ kind: 'counterparty', value: 'Lumen Analytics Ltd', count: 17 })
    expect(page.groups[0]!.docIds).toHaveLength(17)
    expect(page.groups[0]!.shown).toHaveLength(3)
    expect(page.groups[1]).toMatchObject({ kind: 'type', value: 'mutual_nda', label: 'Mutual Non-Disclosure Agreement' })
    expect(page.cursor).toBe('')
  })

  it('reads a search page as flat items, with how many matched', () => {
    const page = parseGroups({ totals: { all: 42, counterparty: 23, type: 7, matched: 2 }, groups: [], items: [item('o1', ['Orchard Cloud Systems Ltd']), item('o2')], cursor: '' })
    expect(page.items.map((d) => d.id)).toEqual(['o1', 'o2'])
    expect(page.totals.matched).toBe(2)
  })

  it('joins pages in order, keeping a group or a document a later page repeats once', () => {
    const one = parseGroups({ totals: { all: 9, counterparty: 3, type: 1 }, groups: [{ by: 'counterparty', key: 'A', label: 'A', count: 1, docIds: ['a'], items: [] }], items: [item('x')], cursor: '1' })
    const two = parseGroups({ totals: { all: 9, counterparty: 3, type: 1 }, groups: [{ by: 'counterparty', key: 'A', label: 'A', count: 1, docIds: ['a'], items: [] }, { by: 'counterparty', key: 'B', label: 'B', count: 1, docIds: ['b'], items: [] }], items: [item('x'), item('y')], cursor: '' })
    const joined = joinGroupPages([one, two])!
    expect(joined.groups.map((g) => g.value)).toEqual(['A', 'B'])
    expect(joined.items.map((d) => d.id)).toEqual(['x', 'y'])
    expect(joined.cursor).toBe('')
    expect(joinGroupPages([])).toBeUndefined()
  })
})

describe('a pasted link (Legal Repository | Resolve Link)', () => {
  it('sends a web address, an app path to a document, or a bare id', () => {
    expect(looksLikeLink('https://qa.unifyapps.com/repository/e_6b06eb159d432e551cb49f9d')).toBe(true)
    expect(looksLikeLink('e_6b06eb159d432e551cb49f9d')).toBe(true)
    expect(looksLikeLink('/a/clavia/repository/e_6b06eb159d432e551cb49f9d')).toBe(true)
    expect(looksLikeLink('https://google.com/foo')).toBe(true)
  })

  it('searches words that are no link', () => {
    expect(looksLikeLink('orchard')).toBe(false)
    expect(looksLikeLink('hello world')).toBe(false)
    expect(looksLikeLink('e_123')).toBe(false)
    expect(looksLikeLink('  ')).toBe(false)
  })

  it('says in plain words why a link adds nothing', () => {
    expect(resolveRefusal('NOT_FOUND', '')).toBe('No Repository document matches that link.')
    expect(resolveRefusal('NOT_ALLOWED', '')).toBe('You do not have access to this document.')
    expect(resolveRefusal('BAD_INPUT', 'That is not a Repository link.')).toBe('That is not a Repository link.')
  })
})

describe('Copy To Chat lands as the same files an upload makes', () => {
  const answer = {
    success: true,
    files: [
      { id: 'e_6b0d2c763efb1e5d6abfbdc2', name: 'QA-1125-MSA-Orchard.pdf', url: '/api/file/asset/download/e_6b0d2c763efb1e5d6abfbdc2', source: '/api/file/asset/download/e_6b0d2c763efb1e5d6abfbdc2', sourceType: 'URL', type: 'FILE', fileType: 'pdf', mimeType: 'application/pdf', size: 5851, docId: 'e_6b06eb159d432e551cb49f9d' },
    ],
    failed: [
      { docId: 'e_1', reason: 'NOT_FOUND', message: 'This document is not in the Repository.' },
      { docId: 'e_2', reason: 'NOT_ALLOWED', message: '' },
      { docId: 'e_3', reason: 'NOT_FOUND', message: '' },
    ],
  }

  it('makes each copied file a finished upload, with its stored url', () => {
    const { files } = parseCopy(answer)
    expect(files).toEqual([
      { id: 'e_6b0d2c763efb1e5d6abfbdc2', name: 'QA-1125-MSA-Orchard.pdf', size: 5851, type: 'application/pdf', status: 'success', progress: 100, url: '/api/file/asset/download/e_6b0d2c763efb1e5d6abfbdc2' },
    ])
  })

  it('gives a copied picture its own url to draw', () => {
    expect(copiedFile({ id: 'e_p', name: 'scan.png', url: '/api/file/x', mimeType: 'image/png', size: 10 })).toMatchObject({ previewUrl: '/api/file/x' })
  })

  it('counts a file with no url as not added', () => {
    expect(parseCopy({ files: [{ id: 'e_x', docId: 'e_d' }], failed: [] }).failed).toEqual([{ docId: 'e_d', reason: 'FAILED', message: '' }])
  })

  it('names in one toast how many could not be added and why', () => {
    expect(copyFailedNote(parseCopy(answer).failed)).toBe('3 documents could not be added: 2 no longer in the Repository, 1 not shared with you.')
    expect(copyFailedNote([{ docId: 'e', reason: 'FAILED', message: '' }])).toBe('1 document could not be added: the file could not be copied.')
  })
})
