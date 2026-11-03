import { beforeEach, describe, expect, it, vi } from 'vitest'

// `useCompareDocuments` (LB-194) is a hook. Here it is called as a plain function, with React's
// memo hooks and the SDK's mutation hook stood in, to check what it sends and when it refuses.
const network = vi.hoisted(() => ({ mutateAsync: vi.fn() }))
// stood in per test: `null` for the refusal, a fake data source to check the envelope
const bound = vi.hoisted(() => ({ current: null as null | Record<string, unknown> }))

vi.mock('react', async (load) => ({
  ...(await load<typeof import('react')>()),
  useCallback: (callback: unknown) => callback,
  useMemo: (make: () => unknown) => make(),
}))
vi.mock('@unifyapps/app-builder-sdk/hooks/workflow', () => ({
  useExecuteWorkflowNodeMutation: () => ({ mutateAsync: network.mutateAsync, isPending: false, error: null, reset: () => {} }),
  useExecuteWorkflowNode: () => ({ data: undefined, isLoading: false, error: undefined, refetch: () => {} }),
}))
// data.ts reads the SDK's query key at load; intakeActions only needs its `readsFrom` here
vi.mock('@/lib/data', () => ({ readsFrom: () => {} }))
vi.mock('@/data/compareBinding', () => ({
  get COMPARE_BINDING() {
    return bound.current
  },
}))

import { COMPARE_BINDING } from '@/data/compareBinding'
import { useCompareDocuments } from '@/data/intakeActions'

const input = { fromDocumentId: 'doc-a', toDocumentId: 'doc-a', fromVersion: 1, toVersion: 3, saveAs: 'document' as const }

beforeEach(() => {
  network.mutateAsync.mockReset()
  bound.current = null
})

it('ships bound to the "Legal Document Compare" data source', async () => {
  const real = await vi.importActual<typeof import('@/data/compareBinding')>('@/data/compareBinding')
  expect(real.COMPARE_BINDING?.id).toBe('e_6ae98fd4ae865d00f414d983')
  expect(real.COMPARE_BINDING?.automationId).toBe('6add049d4c0e205463f2d4de')
})

describe('useCompareDocuments while Compare has no data source', () => {
  it('reads the stand-in binding', () => {
    expect(COMPARE_BINDING).toBeNull()
  })

  it('refuses with a sentence and never sends a call', async () => {
    const { compareDocuments } = useCompareDocuments()
    await expect(compareDocuments(input)).rejects.toThrowError('Compare is not connected yet.')
    expect(network.mutateAsync).not.toHaveBeenCalled()
  })
})

describe('useCompareDocuments once it has a data source', () => {
  beforeEach(() => {
    bound.current = { id: 'e_compare_source', context: { k: 'ctx' }, automationId: '6add049d4c0e205463f2d4de', storedInputs: { stored: 1 }, overridable: [] }
  })

  it('sends integer versions and drops the keys left out', async () => {
    network.mutateAsync.mockResolvedValue({ response: { ok: true, documentId: 'doc-c', title: 'MSA redline' } })
    const { compareDocuments } = useCompareDocuments()
    await expect(compareDocuments({ ...input, name: undefined })).resolves.toMatchObject({ ok: true, title: 'MSA redline' })
    expect(network.mutateAsync).toHaveBeenCalledTimes(1)
    const sent = network.mutateAsync.mock.calls[0]![0].data
    expect(sent.id).toBe('e_compare_source')
    expect(sent.context).toEqual({ k: 'ctx' })
    expect(sent.inputs.stored).toBe(1)
    const { __internals__, ...parameters } = sent.inputs.parameters
    expect(__internals__).toBeDefined()
    expect(parameters).toEqual({ fromDocumentId: 'doc-a', toDocumentId: 'doc-a', fromVersion: 1, toVersion: 3, saveAs: 'document' })
    expect(typeof parameters.fromVersion).toBe('number')
  })

  it("throws the automation's own error when it refuses", async () => {
    network.mutateAsync.mockResolvedValue({ response: { ok: false, error: 'old: v1 is a file with no text' } })
    const { compareDocuments } = useCompareDocuments()
    await expect(compareDocuments(input)).rejects.toThrowError('old: v1 is a file with no text')
  })

  it('treats an unreadable envelope as a failure, not a comparison made', async () => {
    network.mutateAsync.mockResolvedValue(undefined)
    const { compareDocuments } = useCompareDocuments()
    await expect(compareDocuments(input)).rejects.toThrowError('These versions could not be compared.')
  })
})
