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

const data = await import('@/data/wordPlaybooks')

const documentText = 'MUTUAL NDA\nThe parties agree…'

beforeEach(() => {
  Object.values(network).forEach((fn) => fn.mockReset())
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('the analysis and Edit with AI on this workspace', () => {
  it('point at the data sources made on orbit', () => {
    expect(data.ANALYSE_PLAYBOOK_DOCUMENT.id).toBe('e_6ae653f2b4f0d14b27cb8b15')
    expect(data.ANALYSE_PLAYBOOK_DOCUMENT.automationId).toBe('6acf2c7d57eccf7a5e14f16b')
    expect(data.REFINE_PLAYBOOK_CLAUSE.id).toBe('e_6ae4e0ef417713780eed649f')
    expect(data.REFINE_PLAYBOOK_CLAUSE.automationId).toBe('6ab4da6257877b064e8fe265')
    expect(data.isAnalysisSetUp).toBe(true)
    expect(data.isRefineSetUp).toBe(true)
  })

  it('sends only the document text and the playbook record id, and saves nothing first', async () => {
    network.call.mockResolvedValue({ recordId: 'e_review' })
    const { analyse } = data.useAnalysePlaybook()

    await expect(analyse(documentText, 'e_playbook_1')).resolves.toBe('e_review')
    expect(network.call).toHaveBeenCalledWith({ documentText, playbookId: 'e_playbook_1' })
    expect(network.mutateAsync).not.toHaveBeenCalled()
  })

  it('fails with a message when the analysis answers no row', async () => {
    network.call.mockResolvedValue({ recordId: '' })
    const { analyse } = data.useAnalysePlaybook()

    await expect(analyse(documentText, 'e_playbook_1')).rejects.toThrow('could not review this document')
  })

  it('sends Edit with AI the clause and the instruction as given', async () => {
    network.call.mockResolvedValue({ updatedClauseText: 'shorter wording' })
    const refine = data.useRefinePlaybookClause()
    const input = { id: 'art_1', clauseId: 'c', provisionName: 'Term', clauseText: 'a', updatedClauseText: 'b', userQuery: 'shorter' }

    await refine(input)

    expect(network.call).toHaveBeenCalledWith(input)
  })
})

describe('reading the review rows', () => {
  const sent = () => network.mutateAsync.mock.calls[0][0].data

  it('reads the row the reply named, by id, and answers it flat', async () => {
    network.mutateAsync.mockResolvedValue({
      response: { id: 'e_review', modifiedTime: 5, properties: { sourceArtifactId: 'e_playbook_1' } },
    })
    const { readReview } = data.useAnalysePlaybook()

    await expect(readReview('e_review')).resolves.toMatchObject({ id: 'e_review', sourceArtifactId: 'e_playbook_1' })
    expect(sent().inputs).toMatchObject({
      object_type: 'ms_addin_contract_review',
      numberOfRecordsToFetch: 'SINGLE',
      triggerInputCondition: { operator: 'AND', filters: [{ property: 'id', filter: { operator: 'EQUAL', value: 'e_review' } }] },
    })
  })

  it("looks for this playbook's newest row since the run started, made or last changed by this reader", async () => {
    network.mutateAsync.mockResolvedValue({ response: { objects: [{ id: 'e_review', properties: {} }], hasMore: false } })
    const { findReview } = data.useAnalysePlaybook()

    await expect(findReview({ playbookId: 'e_playbook_1', userId: '109625', since: 1000 })).resolves.toMatchObject({
      id: 'e_review',
    })
    expect(sent().inputs).toMatchObject({
      object_type: 'ms_addin_contract_review',
      numberOfRecordsToFetch: 'MULTIPLE',
      sortBy: [{ field: 'mTm', order: 'DESC' }],
      page: { limit: 1, offset: 0 },
      triggerInputCondition: {
        operator: 'AND',
        filters: [
          { property: 'properties_sourceArtifactId', filter: { operator: 'EQUAL', value: 'e_playbook_1' } },
          { property: 'mTm', filter: { operator: 'GTE', value: 1000 } },
          {
            operator: 'OR',
            filters: [
              { property: 'oUId', filter: { operator: 'EQUAL', value: '109625' } },
              { property: 'lMBy', filter: { operator: 'EQUAL', value: '109625' } },
            ],
          },
        ],
      },
    })
  })

  it('answers nothing while no such row has landed', async () => {
    network.mutateAsync.mockResolvedValue({ response: { objects: [], hasMore: false } })
    const { findReview } = data.useAnalysePlaybook()

    await expect(findReview({ playbookId: 'e_playbook_1', userId: '109625', since: 1000 })).resolves.toBeUndefined()
  })
})

describe('reading the replies', () => {
  it('reads the row id, and nothing for a blank one', () => {
    expect(data.selectRecordId({ recordId: ' e_review ' })).toBe('e_review')
    expect(data.selectRecordId({ recordId: '' })).toBeUndefined()
    expect(data.selectRecordId(undefined)).toBeUndefined()
  })

  it('reads the reworded clause, and nothing for an empty one', () => {
    expect(data.selectRefinedWording({ updatedClauseText: 'New.', diffHtml: '<ins>New.</ins>' })).toEqual({
      wording: 'New.',
      diffHtml: '<ins>New.</ins>',
    })
    expect(data.selectRefinedWording({ updatedClauseText: '  ' })).toBeUndefined()
  })
})
