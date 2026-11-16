// `callable.ts` decides whether an automation said yes or no. These tests exist because
// three copies of this logic drifted apart in the real codebase (LB-54): two of them lost
// the `Object.assign` that carries the outcome onto the thrown error, which silently made
// `failureResult()` useless for every intake and review refusal. Nothing caught it.

import { describe, expect, it } from 'vitest'
import { failureMessage, failureResult, unwrap } from '@/data/callable'

type Outcome = { success?: boolean; message?: string; problems?: string[] }

describe('unwrap', () => {
  it('returns the automation response', () => {
    expect(unwrap<Outcome>({ response: { success: true, message: 'done' } }, 'fallback')).toEqual({
      success: true,
      message: 'done',
    })
  })

  it('throws the automation own message when it refuses', () => {
    expect(() => unwrap<Outcome>({ response: { success: false, message: 'Cannot delete' } }, 'fb'))
      .toThrowError('Cannot delete')
  })

  it('falls back to the given sentence when a refusal carries no message', () => {
    expect(() => unwrap<Outcome>({ response: { success: false } }, 'could not publish'))
      .toThrowError('could not publish')
  })

  // The regression that actually happened. A screen that wants to point at the clauses a
  // publish refused has no other way to reach them once this has thrown.
  it('attaches the whole outcome to the thrown error', () => {
    try {
      unwrap<Outcome>({ response: { success: false, message: 'no', problems: ['a', 'b'] } }, 'fb')
      expect.unreachable('should have thrown')
    } catch (failure) {
      expect(failureResult<Outcome>(failure)?.problems).toEqual(['a', 'b'])
    }
  })

  // Tests for the FAILING value, not truthiness. `if (!result.success)` would throw for
  // every automation whose output carries no `success` field — which is all four Legal
  // Intake automations, since they signal refusal with `error` or `ok: false` instead.
  it('does not throw when there is no success field at all', () => {
    expect(() => unwrap({ response: { ok: false, error: 'nope' } }, 'fb')).not.toThrow()
  })

  it('survives a missing response and a null envelope', () => {
    expect(unwrap({}, 'fb')).toEqual({})
    expect(unwrap(null, 'fb')).toEqual({})
  })
})

describe('failureResult', () => {
  it('is undefined when the call never landed, so there is no outcome to read', () => {
    expect(failureResult(new Error('network died'))).toBeUndefined()
    expect(failureResult(null)).toBeUndefined()
  })
  it("reads the SDK's own refusal, which carries the outcome on .envelope.response", () => {
    // what the SDK throws for a reported success:false, before `unwrap` ever runs
    const sdkFailure = Object.assign(new Error('Finish these 2 clauses before you publish: Audit, Notices.'), {
      name: 'AutomationFailedError',
      envelope: { response: { success: false, problems: [{ clause_key: 'k', clause_title: 'Audit' }] } },
    })
    expect(failureResult<Outcome>(sdkFailure)?.problems).toEqual([{ clause_key: 'k', clause_title: 'Audit' }])
  })
})

describe('failureMessage', () => {
  // The two endings one `catch` sees. A landed refusal was rethrown with the automation's
  // words already on `.message`; a call that never landed rejects with the network layer's
  // error, whose `.message` is a raw `[UAFetchError] … : [id]` log line — an internal URL
  // and a request id, shown to a lawyer. The human sentence is on `.payload`.
  it('prefers the payload sentence over a raw fetch error', () => {
    const failure = { message: '[UAFetchError] /api/x : [abc]', payload: { message: 'Not allowed' } }
    expect(failureMessage(failure, 'fb')).toBe('Not allowed')
  })

  // A run that stopped answers 500 with the platform's one sentence for every failure; the
  // automation's own reason is the root cause (LB Word pane: a playbook with no clauses).
  it('reads the root cause behind the platform\'s generic run failure', () => {
    const payload = {
      message: 'Workflow execution failed',
      rootCauseMessage: 'Refused: the snapshot of playbook p-1 version 1 holds no scoreable clauses. Nothing was written.',
      output: { message: 'Refused: (output)' },
    }
    expect(failureMessage({ message: '[UAFetchError] /api/x : [abc]', payload }, 'fb')).toBe(
      'Refused: the snapshot of playbook p-1 version 1 holds no scoreable clauses. Nothing was written.',
    )
  })

  it('reads the output message when a stopped run has no root cause', () => {
    const payload = { message: 'Workflow execution failed', output: { message: 'Refused: no clauses' } }
    expect(failureMessage({ payload }, 'fb')).toBe('Refused: no clauses')
  })

  it('keeps the generic sentence when a stopped run carries no reason at all', () => {
    expect(failureMessage({ payload: { message: 'Workflow execution failed' } }, 'fb')).toBe('Workflow execution failed')
  })

  it('keeps the generic sentence when a stopped run crashed rather than refused', () => {
    const payload = {
      message: 'Workflow execution failed',
      rootCauseMessage: 'NullPointerException at node n_12 reading record e_6ae1a3d90b29da15b98ab40e',
      output: { message: 'internal: lookup failed' },
    }
    expect(failureMessage({ payload }, 'fb')).toBe('Workflow execution failed')
  })

  it('leaves a specific message alone even when a root cause is present', () => {
    const payload = { message: 'Not allowed', rootCauseMessage: 'stack detail' }
    expect(failureMessage({ payload }, 'fb')).toBe('Not allowed')
  })

  it('reads errorMessage when payload has no message', () => {
    expect(failureMessage({ payload: { errorMessage: 'bad input' } }, 'fb')).toBe('bad input')
  })

  it('falls back when a payload is present but empty', () => {
    expect(failureMessage({ payload: {} }, 'fb')).toBe('fb')
  })

  it('uses an Error message when there is no payload', () => {
    expect(failureMessage(new Error('This playbook is live'), 'fb')).toBe('This playbook is live')
  })

  it('falls back for anything else thrown', () => {
    expect(failureMessage('a bare string', 'fb')).toBe('fb')
    expect(failureMessage(undefined, 'fb')).toBe('fb')
  })
})

// LB-897: a gateway's own HTML page reached the pane as the failure's words
// ("Couldn't run the playbook: <html><head><title>504 Gateway Time-out…").
describe('failureMessage never shows a web page', () => {
  const PAGE = '<html><head><title>504 Gateway Time-out</title></head><body>504 Gateway Time-out</body></html>'

  it('shows the fallback for a page in the payload or the error', () => {
    expect(failureMessage({ payload: { message: PAGE } }, 'Something went wrong.')).toBe('Something went wrong.')
    expect(failureMessage(new Error(PAGE), 'Something went wrong.')).toBe('Something went wrong.')
    expect(failureMessage(new Error('<!DOCTYPE html><html></html>'), 'Something went wrong.')).toBe('Something went wrong.')
  })

  it('still shows words a server sent', () => {
    expect(failureMessage({ payload: { message: 'Playbook not found.' } }, 'x')).toBe('Playbook not found.')
    expect(failureMessage(new Error('Fees must be < 5% of the total.'), 'x')).toBe('Fees must be < 5% of the total.')
  })
})
