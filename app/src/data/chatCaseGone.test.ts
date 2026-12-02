// The read behind "This chat is already gone." (LB-1189): a delete that failed, read again to tell
// a chat another tab already deleted from a real refusal. `useChatCaseGone` is a hook; here it is
// called as a plain function, with the SDK's hooks and React's memo hooks stood in, the way
// `useRepositoryShare` is tested in repositoryShare.test.ts.
import { beforeEach, describe, expect, it, vi } from 'vitest'

const network = vi.hoisted(() => ({ mutateAsync: vi.fn() }))

vi.mock('react', async (load) => ({
  ...(await load<typeof import('react')>()),
  useCallback: (callback: unknown) => callback,
  useMemo: (make: () => unknown) => make(),
}))
vi.mock('@unifyapps/app-builder-sdk/hooks/object', () => ({
  getFindEntitiesByIdsQueryKey: (objectType: string) => [objectType],
  useFindEntitiesByIds: () => ({
    data: { objects: [{ id: 'COPILOT_LOOKUP', properties: { automationId: 'lookup-1' } }] },
    isLoading: false,
  }),
}))
vi.mock('@unifyapps/app-builder-sdk/hooks/workflow', () => ({
  executeWorkflowNode: vi.fn(),
  getExecuteWorkflowNodeQueryKey: () => ['workflow-node'],
  throwIfAutomationFailed: (answer: unknown) => answer,
  useExecuteWorkflowNode: () => ({ data: undefined, isLoading: false, isError: false, isSuccess: false, refetch: () => {} }),
  useExecuteWorkflowNodeMutation: () => ({ mutateAsync: network.mutateAsync, isPending: false, error: null, reset: () => {} }),
}))

import { caseIsGone, CHAT_ALREADY_GONE, useChatCaseGone } from '@/data/chatCase'

beforeEach(() => {
  network.mutateAsync.mockReset()
})

describe('caseIsGone', () => {
  it('is true only for a landed read that finds no case', () => {
    expect(caseIsGone({ response: { object: {} } })).toBe(true)
    expect(caseIsGone({ objects: [] })).toBe(true)
    expect(caseIsGone(undefined)).toBe(true)
  })

  it('is false for a read that answers the case', () => {
    expect(caseIsGone({ response: { object: { e_1: { properties: { subject: 'Renewal stop' } } } } })).toBe(false)
    expect(caseIsGone({ objects: [{ properties: { subject: 'Renewal stop' } }] })).toBe(false)
  })
})

describe('useChatCaseGone', () => {
  it('reads the one case by its id through the copilot lookup, and says it is gone', async () => {
    network.mutateAsync.mockResolvedValue({ response: { object: {} } })
    await expect(useChatCaseGone()('e_1')).resolves.toBe(true)
    expect(network.mutateAsync).toHaveBeenCalledWith({
      data: {
        context: { appName: 'callables', resourceName: 'callables_call_automation' },
        inputs: {
          automationId: 'lookup-1',
          synchronous: true,
          parameters: { lookupType: 'ENTITY_ID:service_hub_case', keys: ['e_1'], type: 'ByKeys' },
        },
      },
    })
  })

  it('says it is not gone when the read answers the case', async () => {
    network.mutateAsync.mockResolvedValue({ response: { object: { e_1: { properties: { subject: 'Renewal stop' } } } } })
    await expect(useChatCaseGone()('e_1')).resolves.toBe(false)
  })

  it('says it is not gone when the read itself fails, so a real refusal keeps its own sentence', async () => {
    network.mutateAsync.mockRejectedValue(new Error('[UAFetchError] boom'))
    await expect(useChatCaseGone()('e_1')).resolves.toBe(false)
  })

  it('names the words the failed delete says instead', () => {
    expect(CHAT_ALREADY_GONE).toBe('This chat is already gone.')
  })
})
