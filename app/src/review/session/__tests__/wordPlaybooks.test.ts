import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// The data wrappers are hooks. Here they are called as plain functions, with React's memo hooks
// and every network hook stood in, to check what they send and when they refuse to send.
const network = vi.hoisted(() => ({
  call: vi.fn(),
  mutateAsync: vi.fn(),
}))

vi.mock('react', async (load) => ({
  ...(await load<typeof import('react')>()),
  useCallback: (callback: unknown) => callback,
  useMemo: (make: () => unknown) => make(),
}))
vi.mock('@unifyapps/app-builder-sdk/hooks/workflow', () => ({
  useExecuteWorkflowNodeMutation: () => ({ mutateAsync: network.mutateAsync }),
}))
vi.mock('@/lib/data', () => ({
  useData: () => ({ data: undefined, loading: false, error: undefined, refetch: () => {} }),
}))
vi.mock('@/data/callable', () => ({
  useCallable: () => ({ call: network.call }),
}))
// the review's data source id is still to come from the backend, so these tests give it one;
// the one test of the binding as it ships reads the real module
vi.mock('@/data/callables', async (load) => {
  const real = await load<typeof import('@/data/callables')>()
  return { ...real, WORD_ADD_IN_REVIEW_DOCUMENT: { ...real.WORD_ADD_IN_REVIEW_DOCUMENT, id: 'e_review_source' } }
})

const data = await import('@/data/wordPlaybooks')

const input = {
  documentText: 'MUTUAL NDA\nThe parties agree…',
  playbook_key: 'playbook-saas',
  document_title: 'NDA.docx',
  document_url: 'https://acme.sharepoint.com/NDA.docx',
  document_hash: 'ab12',
}

beforeEach(() => {
  Object.values(network).forEach((fn) => fn.mockReset())
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('the review and Edit with AI on this workspace', () => {
  it('waits for the review data source id from the backend, in one named constant', async () => {
    const real = await vi.importActual<typeof import('@/data/callables')>('@/data/callables')
    expect(real.WORD_ADD_IN_REVIEW_DOCUMENT.id).toBe(real.WORD_ADD_IN_REVIEW_DOCUMENT_ID)
    expect(real.WORD_ADD_IN_REVIEW_DOCUMENT.overridable).toEqual([
      'documentText',
      'playbook_key',
      'document_title',
      'document_url',
      'document_hash',
    ])
    // the ms_addin_contract_review path is gone, its data source binding with it
    expect(Object.keys(real)).not.toContain('WORD_ADD_IN_ANALYSE_DOCUMENT_PLAYBOOK')
  })

  it('keeps Edit with AI on its data source, which takes the playbook key', () => {
    expect(data.REFINE_PLAYBOOK_CLAUSE.id).toBe('e_6ae6d003b4f0d14b27d2b56b')
    expect(data.REFINE_PLAYBOOK_CLAUSE.overridable).toContain('playbook_key')
    expect(data.REFINE_PLAYBOOK_CLAUSE.automationId).toBe('6ab4da6257877b064e8fe265')
    expect(data.isRefineSetUp).toBe(true)
  })

  it('sends the document, its title, url and hash and the playbook key, and saves nothing first', async () => {
    network.call.mockResolvedValue({ success: true, contractId: 'e_contract', contractKey: 'REQ-w1' })
    const { review } = data.usePlaybookReview()

    await expect(review(input)).resolves.toBe('REQ-w1')
    expect(network.call).toHaveBeenCalledWith(input)
    expect(network.mutateAsync).not.toHaveBeenCalled()
  })

  it('fails with a message when the review names no contract', async () => {
    network.call.mockResolvedValue({ contractId: '', contractKey: ' ' })
    const { review } = data.usePlaybookReview()

    await expect(review(input)).rejects.toThrow('could not check this document')
  })

  it('ships with the review data source set up', async () => {
    vi.resetModules()
    vi.doMock('@/data/callables', () => vi.importActual('@/data/callables'))
    const shipped = await import('@/data/wordPlaybooks')
    vi.doUnmock('@/data/callables')

    expect(shipped.isAnalysisSetUp).toBe(true)
  })

  it('never calls the review while its data source id is empty', async () => {
    vi.resetModules()
    vi.doMock('@/data/callables', async () => {
      const actual = await vi.importActual<typeof import('@/data/callables')>('@/data/callables')
      return { ...actual, WORD_ADD_IN_REVIEW_DOCUMENT: { ...actual.WORD_ADD_IN_REVIEW_DOCUMENT, id: '' } }
    })
    const unset = await import('@/data/wordPlaybooks')
    vi.doUnmock('@/data/callables')

    expect(unset.isAnalysisSetUp).toBe(false)
    const { review } = unset.usePlaybookReview()
    await expect(review(input)).rejects.toBeInstanceOf(unset.NotSetUpError)
    expect(network.call).not.toHaveBeenCalled()
  })

  it('sends Edit with AI the clause and the instruction as given', async () => {
    network.call.mockResolvedValue({ updatedClauseText: 'shorter wording' })
    const refine = data.useRefinePlaybookClause()
    const refineInput = { id: '', playbook_key: 'nda', clauseId: 'c', provisionName: 'Term', clauseText: 'a', updatedClauseText: 'b', userQuery: 'shorter' }

    await refine(refineInput)

    expect(network.call).toHaveBeenCalledWith(refineInput)
  })
})

describe('reading the review', () => {
  const sent = (call: number) => network.mutateAsync.mock.calls[call][0].data
  const contract = { id: 'e_contract', modifiedTime: 5000, properties: { contract_key: 'REQ-w1', source: 'word' } }
  const clauseRow = { id: 'e_rc_1', modifiedTime: 4000, properties: { contract: 'REQ-w1', n: 1, heading: 'Term' } }

  it('reads the contract the reply named, by key, then its review clauses by that key, in order', async () => {
    network.mutateAsync
      .mockResolvedValueOnce({ response: contract })
      .mockResolvedValueOnce({ response: { objects: [clauseRow], hasMore: false } })
    const { readReview } = data.usePlaybookReview()

    await expect(readReview('REQ-w1')).resolves.toEqual({
      contract: { id: 'e_contract', modifiedTime: 5000, contract_key: 'REQ-w1', source: 'word' },
      clauses: [{ id: 'e_rc_1', modifiedTime: 4000, contract: 'REQ-w1', n: 1, heading: 'Term' }],
    })
    expect(sent(0).inputs).toMatchObject({
      object_type: 'OBJ_lb_contract',
      numberOfRecordsToFetch: 'SINGLE',
      triggerInputCondition: {
        operator: 'AND',
        filters: [{ property: 'properties.contract_key', filter: { operator: 'EQUAL', value: 'REQ-w1' } }],
      },
    })
    expect(sent(1).inputs).toMatchObject({
      object_type: 'OBJ_lb_contract_review_clause',
      numberOfRecordsToFetch: 'MULTIPLE',
      triggerInputCondition: {
        operator: 'AND',
        filters: [{ property: 'properties.contract', filter: { operator: 'EQUAL', value: 'REQ-w1' } }],
      },
      sortBy: [
        { field: 'properties.n', order: 'ASC' },
        { field: 'id', order: 'ASC' },
      ],
      page: { limit: 300, offset: 0 },
    })
  })

  it("looks for this reader's Word review of this document and playbook, changed since the run started", async () => {
    network.mutateAsync
      .mockResolvedValueOnce({ response: { objects: [contract], hasMore: false } })
      .mockResolvedValueOnce({ response: { objects: [clauseRow], hasMore: false } })
    const { findReview } = data.usePlaybookReview()

    await expect(
      findReview({ documentHash: 'ab12', playbookKey: 'playbook-saas', userId: '109625', since: 1000 }),
    ).resolves.toMatchObject({ contract: { contract_key: 'REQ-w1' }, clauses: [{ id: 'e_rc_1' }] })
    expect(sent(0).inputs).toMatchObject({
      object_type: 'OBJ_lb_contract',
      sortBy: [{ field: 'mTm', order: 'DESC' }],
      page: { limit: 1, offset: 0 },
      triggerInputCondition: {
        operator: 'AND',
        filters: [
          { property: 'properties.source', filter: { operator: 'EQUAL', value: 'word' } },
          { property: 'properties.document_hash', filter: { operator: 'EQUAL', value: 'ab12' } },
          { property: 'properties.review_playbook_key', filter: { operator: 'EQUAL', value: 'playbook-saas' } },
          { property: 'oUId', filter: { operator: 'EQUAL', value: '109625' } },
          { property: 'mTm', filter: { operator: 'GTE', value: 1000 } },
        ],
      },
    })
    expect(sent(1).inputs).toMatchObject({ object_type: 'OBJ_lb_contract_review_clause' })
  })

  it('answers nothing while no such contract has landed, and reads no clauses', async () => {
    network.mutateAsync.mockResolvedValue({ response: { objects: [], hasMore: false } })
    const { findReview } = data.usePlaybookReview()

    await expect(
      findReview({ documentHash: 'ab12', playbookKey: 'playbook-saas', userId: '109625', since: 1000 }),
    ).resolves.toBeUndefined()
    expect(network.mutateAsync).toHaveBeenCalledTimes(1)
  })
})

describe('when a polled review is finished', () => {
  const since = 1000
  const contract = { id: 'c', contract_key: 'REQ-w1' }
  const clause = (modifiedTime?: number) => ({ id: 'rc', clause_key: 'k', contract: 'REQ-w1', n: 1, heading: 'Term', status: 'walkaway' as const, ...(modifiedTime === undefined ? {} : { modifiedTime }) })

  it('is when every clause is this run’s and the contract was written after the last of them', () => {
    expect(data.isReviewWritten({ contract: { ...contract, modifiedTime: 3000 }, clauses: [clause(2000), clause(3000)] }, since)).toBe(true)
  })

  it('is not while the contract has not been written again since its clauses', () => {
    expect(data.isReviewWritten({ contract: { ...contract, modifiedTime: 1500 }, clauses: [clause(2000)] }, since)).toBe(false)
  })

  it('is not while a clause is still an earlier run’s, or there are none', () => {
    expect(data.isReviewWritten({ contract: { ...contract, modifiedTime: 3000 }, clauses: [clause(2000), clause(500)] }, since)).toBe(false)
    expect(data.isReviewWritten({ contract: { ...contract, modifiedTime: 3000 }, clauses: [] }, since)).toBe(false)
  })

  it('does not hold a missing stamp against the run', () => {
    expect(data.isReviewWritten({ contract, clauses: [clause()] }, since)).toBe(true)
  })
})

describe('reading the replies', () => {
  it('reads the contract key, and nothing for a blank one', () => {
    expect(data.selectContractKey({ contractId: 'e_c', contractKey: ' REQ-w1 ' })).toBe('REQ-w1')
    expect(data.selectContractKey({ contractKey: '' })).toBeUndefined()
    expect(data.selectContractKey(undefined)).toBeUndefined()
  })

  it('reads the reworded clause, and nothing for an empty one', () => {
    expect(data.selectRefinedWording({ updatedClauseText: 'New.', diffHtml: '<ins>New.</ins>' })).toEqual({
      wording: 'New.',
      diffHtml: '<ins>New.</ins>',
    })
    expect(data.selectRefinedWording({ updatedClauseText: '  ' })).toBeUndefined()
  })
})
