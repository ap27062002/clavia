// Lift out's binding (LB-1034): `Legal Intake | Lift Out Joined Ask` now has a data source on QA's
// app, so the request page offers "Lift out into its own request" on a joined line
// (legal-request.lift-out-joined-ask). `useLiftOutJoinedAsk` is a hook; here its callback is called
// as a plain function, with React's useCallback and the SDK's mutation hook stood in.
import { beforeEach, describe, expect, it, vi } from 'vitest'

const network = vi.hoisted(() => ({ mutateAsync: vi.fn() }))

vi.mock('react', async (orig) => ({ ...(await orig<typeof import('react')>()), useCallback: <T,>(fn: T) => fn }))
vi.mock('@unifyapps/app-builder-sdk/hooks/workflow', async (orig) => ({
  ...(await orig<typeof import('@unifyapps/app-builder-sdk/hooks/workflow')>()),
  useExecuteWorkflowNodeMutation: () => ({ mutateAsync: network.mutateAsync, isPending: false, error: null, reset: () => {} }),
}))

import { LIFT_OUT_JOINED_ASK, liftOutReady, useLiftOutJoinedAsk } from './intakeActions'

beforeEach(() => {
  network.mutateAsync.mockReset()
})

describe('the Lift out binding (Legal Intake | Lift Out Joined Ask, 6b0177b24116f0432c094bd6)', () => {
  it('goes through the data source Code Builder made, e_6b07f6e812e2ef3120200ce9', () => {
    expect(LIFT_OUT_JOINED_ASK?.id).toBe('e_6b07f6e812e2ef3120200ce9')
    expect(LIFT_OUT_JOINED_ASK?.automationId).toBe('6b0177b24116f0432c094bd6')
    expect(LIFT_OUT_JOINED_ASK?.overridable).toEqual(['requestId', 'lineId'])
  })

  it('is bound, so the page offers Lift out: liftOutReady is true', () => {
    expect(liftOutReady).toBe(true)
  })

  it('a lift-out sends the whole context and storedInputs, with the real request and line, not the templates', async () => {
    network.mutateAsync.mockResolvedValue({ response: { ok: true, number: 'RQ-2141', status: 'lifted' } })
    const { liftOut } = useLiftOutJoinedAsk()
    const res = await liftOut({ requestId: 'r1', lineId: 'a9' })

    expect(network.mutateAsync).toHaveBeenCalledTimes(1)
    const { data } = network.mutateAsync.mock.calls[0][0] as {
      data: { context: unknown; id: string; inputs: { automationId: string; version: string; synchronous: boolean; runtimeConnections: unknown; parameters: Record<string, unknown> } }
    }
    expect(data.id).toBe('e_6b07f6e812e2ef3120200ce9')
    expect(data.context).toEqual(LIFT_OUT_JOINED_ASK!.context)
    expect(data.inputs.automationId).toBe('6b0177b24116f0432c094bd6')
    expect(data.inputs.version).toBe('-1')
    expect(data.inputs.synchronous).toBe(true)
    expect(data.inputs.runtimeConnections).toEqual({})
    expect(data.inputs.parameters.requestId).toBe('r1')
    expect(data.inputs.parameters.lineId).toBe('a9')
    expect(JSON.stringify(data.inputs.parameters)).not.toContain('{{')
    expect(res).toEqual({ ok: true, number: 'RQ-2141', status: 'lifted' })
  })

  it('a refusal comes back whole, so the page can say where the line went', async () => {
    network.mutateAsync.mockResolvedValue({ response: { ok: false, error: 'This ask was already lifted out.', number: 'RQ-2141', status: 'lifted' } })
    const { liftOut } = useLiftOutJoinedAsk()
    const res = await liftOut({ requestId: 'r1', lineId: 'a9' })
    expect(res.ok).toBe(false)
    expect(res.number).toBe('RQ-2141')
  })
})
