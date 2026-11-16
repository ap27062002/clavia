// Share's binding (LB-864): `Legal Repository | Share` now has a data source, so the dialog
// stops saying "Share is not connected yet." `useRepositoryShare` is a hook; here its live branch
// is called as a plain function, with the SDK's mutation hook and React Query's client stood in,
// the same way `useCompareDocuments` is tested in compareDocuments.test.ts.
import { beforeEach, describe, expect, it, vi } from 'vitest'

const network = vi.hoisted(() => ({ mutateAsync: vi.fn() }))

vi.mock('@unifyapps/app-builder-sdk/hooks/workflow', () => ({
  useExecuteWorkflowNodeMutation: () => ({ mutateAsync: network.mutateAsync, isPending: false, error: null, reset: () => {} }),
  useExecuteWorkflowNode: () => ({ data: undefined, isLoading: false, error: undefined, refetch: () => {} }),
}))
vi.mock('@tanstack/react-query', () => ({
  useQueryClient: () => ({ invalidateQueries: vi.fn() }),
}))

import { REPOSITORY_SHARE, callRequest, useRepositoryShare } from './repository'

beforeEach(() => {
  network.mutateAsync.mockReset()
})

describe.skipIf(!REPOSITORY_SHARE)('the Share binding (Legal Repository | Share, 6af9b6f1a8d78841dab06c2b)', () => {
  it('goes through its own data source, e_6af9fb9a557699707ff640b5', () => {
    expect(REPOSITORY_SHARE?.id).toBe('e_6af9fb9a557699707ff640b5')
    expect(REPOSITORY_SHARE?.automationId).toBe('6af9b6f1a8d78841dab06c2b')
  })

  it('a call carries the whole context and storedInputs, with real parameters, not the stored templates', () => {
    const req = callRequest(REPOSITORY_SHARE!, { op: 'read', documentId: 'd1' }) as {
      context: unknown
      id: string
      inputs: { automationId: string; version: string; runtimeConnections: unknown; synchronous: boolean; parameters: Record<string, unknown> }
    }
    expect(req.context).toEqual(REPOSITORY_SHARE!.context)
    expect(req.id).toBe(REPOSITORY_SHARE!.id)
    expect(req.inputs.automationId).toBe('6af9b6f1a8d78841dab06c2b')
    expect(req.inputs.version).toBe('-1')
    expect(req.inputs.synchronous).toBe(true)
    expect(req.inputs.parameters.op).toBe('read')
    expect(req.inputs.parameters.documentId).toBe('d1')
    // the stored `{{userIds}}` etc templates are replaced, never sent as literal strings
    expect(req.inputs.parameters.userIds).toBeUndefined()
    expect(req.inputs.parameters.userId).toBeUndefined()
    expect(req.inputs.parameters.access).toBeUndefined()
  })

  it('takes documentId, op, userIds, userId and access as inputs', () => {
    expect(REPOSITORY_SHARE?.overridable).toEqual(['documentId', 'op', 'userIds', 'userId', 'access'])
  })

  it('useRepositoryShare is the live hook now the data source exists: available is true', () => {
    const { available } = useRepositoryShare()
    expect(available).toBe(true)
  })

  it('a run sends the call and reads who has access back', async () => {
    network.mutateAsync.mockResolvedValue({ response: { ok: true, owner: 'ana', viewers: ['raj'], generalAccess: 'restricted' } })
    const { run } = useRepositoryShare()
    const res = await run({ documentId: 'd1', op: 'read' })
    expect(network.mutateAsync).toHaveBeenCalledTimes(1)
    const sent = network.mutateAsync.mock.calls[0]![0] as { data: { inputs: { parameters: Record<string, unknown> } } }
    expect(sent.data.inputs.parameters.documentId).toBe('d1')
    expect(sent.data.inputs.parameters.op).toBe('read')
    expect(res).toMatchObject({ ok: true, owner: 'ana', viewers: ['raj'], generalAccess: 'restricted' })
  })
})
