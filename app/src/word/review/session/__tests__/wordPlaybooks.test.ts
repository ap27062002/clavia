import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// The data wrappers are hooks. Here they are called as plain functions, with React's memo hooks
// and every network hook stood in, to check what they send and when they refuse to send.
const network = vi.hoisted(() => ({
  call: vi.fn(),
  mutateAsync: vi.fn(),
  create: vi.fn(),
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
  useCreateRecord: () => network.create,
}))
vi.mock('@/data/callable', () => ({
  useCallable: () => ({ call: network.call }),
}))

const data = await import('@/data/wordPlaybooks')

const document = { documentText: 'MUTUAL NDA\nThe parties agree…', trackedChanges: [] }

beforeEach(() => {
  Object.values(network).forEach((fn) => fn.mockReset())
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('the analysis and Edit with AI on this workspace', () => {
  it('point at the data sources made on orbit, for the automations the old add-in ran', () => {
    expect(data.ANALYSE_PLAYBOOK_DOCUMENT.id).toBe('e_6ae4e0ef417713780eed649c')
    expect(data.ANALYSE_PLAYBOOK_DOCUMENT.automationId).toBe('6a6748003e134e549715ae8c')
    expect(data.REFINE_PLAYBOOK_CLAUSE.id).toBe('e_6ae4e0ef417713780eed649f')
    expect(data.REFINE_PLAYBOOK_CLAUSE.automationId).toBe('6ab4da6257877b064e8fe265')
    expect(data.isAnalysisSetUp).toBe(true)
    expect(data.isRefineSetUp).toBe(true)
  })

  it('saves the document first, then sends its text, tracked changes and the playbook', async () => {
    network.mutateAsync.mockResolvedValue({ response: { id: 'doc_1', properties: {} } })
    network.call.mockResolvedValue({ issue: [] })
    const { analyse } = data.useAnalysePlaybook()

    await analyse(document, 'art_1')

    // the read, then the save, both before the analysis
    expect(network.mutateAsync).toHaveBeenCalledTimes(2)
    expect(network.mutateAsync.mock.invocationCallOrder[1]).toBeLessThan(network.call.mock.invocationCallOrder[0])
    expect(network.call).toHaveBeenCalledWith({
      documentText: document.documentText,
      trackedChanges: document.trackedChanges,
      artifactsId: 'art_1',
    })
  })

  it('sends Edit with AI the clause and the instruction as given', async () => {
    network.call.mockResolvedValue({ updatedClauseText: 'shorter wording' })
    const refine = data.useRefinePlaybookClause()
    const input = { id: 'art_1', clauseId: 'c', provisionName: 'Term', clauseText: 'a', updatedClauseText: 'b', userQuery: 'shorter' }

    await refine(input)

    expect(network.call).toHaveBeenCalledWith(input)
  })
})

describe('saving the open document where the analysis reads it', () => {
  const tracked = [{ kind: 'Added', author: 'Counterparty Legal', date: '2026-10-28', text: 'ten (10)' }]
  const saveCall = () => network.mutateAsync.mock.calls[1][0].data

  it('writes both fields onto the existing row, with the object checks off', async () => {
    network.mutateAsync.mockResolvedValueOnce({
      response: { id: 'doc_1', properties: { documentText: 'old', trackedChanges: [] } },
    })
    await data.useSaveDocument()({ ...document, trackedChanges: tracked })

    expect(network.mutateAsync.mock.calls[0][0].data.inputs).toMatchObject({
      object_type: 'chargepoint_document_text',
      numberOfRecordsToFetch: 'SINGLE',
    })
    expect(saveCall().id).toBe(data.SAVE_DOCUMENT.id)
    expect(saveCall().inputs).toMatchObject({
      object_type: 'chargepoint_document_text',
      skipSchemaValidation: true,
      recordId: 'doc_1',
      updateFields: [
        { fieldName: 'properties.documentText', actionType: 'SET', setValue: document.documentText },
        { fieldName: 'properties.trackedChanges', actionType: 'SET', setValue: tracked },
      ],
    })
    expect(network.create).not.toHaveBeenCalled()
  })

  it('creates the row with the text only when there is none, then writes both fields', async () => {
    network.mutateAsync.mockResolvedValueOnce({ id: 'e_node_id', response: null })
    network.create.mockResolvedValue({ id: 'doc_new' })
    await data.useSaveDocument()({ ...document, trackedChanges: tracked })

    expect(network.create).toHaveBeenCalledWith({ documentText: document.documentText })
    expect(saveCall().inputs.recordId).toBe('doc_new')
  })

  it('stops with a message when the row could not be made', async () => {
    network.mutateAsync.mockResolvedValueOnce({ response: null })
    network.create.mockResolvedValue(undefined)

    await expect(data.useSaveDocument()(document)).rejects.toThrow('could not be saved')
    expect(network.mutateAsync).toHaveBeenCalledTimes(1)
  })
})

describe('reading the analysis reply', () => {
  it('tells a playbook-name answer apart from a review', () => {
    expect(data.selectAskedForPlaybook({ playbookName: 'Mutual NDA' })).toBe(true)
    expect(data.selectIssues({ playbookName: 'Mutual NDA' })).toEqual([])
    expect(data.selectAskedForPlaybook({ issue: [] })).toBe(false)
    expect(data.selectAskedForPlaybook({ issue: [{ provision: 'Term' }] })).toBe(false)
    expect(data.selectAskedForPlaybook(undefined)).toBe(false)
    expect(data.selectAskedForPlaybook({ playbookName: null })).toBe(false)
  })

  it('reads the recommended name, trimmed, and nothing for a blank one', () => {
    expect(data.selectRecommendedName({ playbookName: '  Mutual NDA ' })).toBe('Mutual NDA')
    expect(data.selectRecommendedName({ playbookName: ' ' })).toBeUndefined()
  })

  it('reads the reworded clause, and nothing for an empty one', () => {
    expect(data.selectRefinedWording({ updatedClauseText: 'New.', diffHtml: '<ins>New.</ins>' })).toEqual({
      wording: 'New.',
      diffHtml: '<ins>New.</ins>',
    })
    expect(data.selectRefinedWording({ updatedClauseText: '  ' })).toBeUndefined()
  })
})
