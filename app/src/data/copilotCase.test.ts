// The envelope `copilotCase.ts` puts on the wire, asserted here rather than only in a
// browser — this app cannot be exercised against the tenant from a dev server (every
// storage read from localhost comes back `500 forbidden application datasource`), so the
// payload shape is the one part of LB-81 that CAN be checked without a publish.
//
// What each assertion is guarding against is named on it. The shape itself came from the
// SDK's own copilot (`hooks/copilot.js`) and from the wire traffic of the working
// `/assistant`; being wrong about any of these fields fails at runtime, deep inside a
// platform automation, with an error that names no field.

import { describe, expect, it } from 'vitest'
import { browserTimezone, caseIdOf, createCasePayload } from '@/data/copilotCase'

const payload = () =>
  createCasePayload({
    automationId: '67bdf597ba32d908560a680f',
    copilotType: 'AI_AGENT',
    agentId: 'legal_intake_agent',
    legalRequestId: 'e_6ae20d6518c68d63d6db56b3',
    message: 'Who is the counterparty signing this?',
    timezoneId: 'Asia/Calcutta',
  })

describe('createCasePayload', () => {
  // The captured payload, field for field. Written out whole rather than field by field:
  // an EXTRA field is as much of a problem as a missing one here, and `toEqual` is what
  // catches one being added by accident.
  it('matches the payload the platform copilot sends, plus runtimeContext', () => {
    expect(payload()).toEqual({
      context: { appName: 'callables', resourceName: 'callables_call_automation' },
      inputs: {
        automationId: '67bdf597ba32d908560a680f',
        synchronous: true,
        parameters: {
          copilotType: 'AI_AGENT',
          aiAgentId: 'legal_intake_agent',
          message: 'Who is the counterparty signing this?',
          messageContentType: 'MARKDOWN',
          timezoneId: 'Asia/Calcutta',
          runtimeContext: { legalRequestId: 'e_6ae20d6518c68d63d6db56b3' },
        },
      },
    })
  })

  // NOT `callables_call_automation_streaming`. That resource is paired with
  // `/api/workflow/execute/node/sse`; `useExecuteWorkflowNodeMutation` posts to
  // `/api/workflow/execute/node`.
  it('uses the non-streaming callables resource', () => {
    expect(payload().context.resourceName).toBe('callables_call_automation')
  })

  // The reason this file exists at all: without `runtimeContext` the agent has no idea
  // which request is being asked about, and answers about nothing.
  it('carries the request row id in runtimeContext', () => {
    expect(payload().inputs.parameters.runtimeContext).toEqual({
      legalRequestId: 'e_6ae20d6518c68d63d6db56b3',
    })
  })

  // `id` is a dataSource id. There is no dataSource behind a platform automation, and
  // sending one would make the backend resolve it and refuse the `inputs` as
  // `forbidden datasource : invalid input` — an error that names no field.
  it('sends no dataSource id and no stored inputs', () => {
    const sent = payload() as Record<string, unknown>
    expect(sent.id).toBeUndefined()
    expect(Object.keys(sent)).toEqual(['context', 'inputs'])
    expect(Object.keys(payload().inputs)).toEqual([
      'automationId',
      'synchronous',
      'parameters',
    ])
  })

  // The contract marks `formData` required and the platform's own copilot never sends it.
  // Sending an empty one is not harmless — its own schema requires `brandMessageId`,
  // `data` and `id` inside it.
  it('omits formData, as the platform copilot does', () => {
    expect('formData' in payload().inputs.parameters).toBe(false)
  })

  // Nothing is client-generated: no uuid, no nonce, no message id. The case id is the
  // automation's to allocate, and a client-made one would create a second case.
  it('generates no ids of its own', () => {
    const keys = Object.keys(payload().inputs.parameters)
    expect(keys).not.toContain('caseId')
    expect(keys).not.toContain('messageId')
  })

  it('falls back to the browser zone when none is given', () => {
    expect(
      createCasePayload({
        automationId: 'a',
        agentId: 'legal_intake_agent',
        legalRequestId: 'e_1',
        message: 'hi',
      }).inputs.parameters.timezoneId,
    ).toBe(browserTimezone())
  })
})

describe('browserTimezone', () => {
  // An IANA NAME, never an offset — the automation stores it as a zone id.
  it('answers an IANA zone name', () => {
    expect(browserTimezone()).toMatch(/^[A-Za-z]+(\/[A-Za-z0-9_+-]+)*$/)
  })
})

describe('caseIdOf', () => {
  // The SDK's own non-streaming branch reads `u?.caseId ?? u?.response?.caseId`; the
  // streaming one reads `response.result.caseId`. Which one this resource fills has not
  // been observed, so all three are accepted.
  it('reads the id from response.caseId', () => {
    expect(caseIdOf({ response: { caseId: 'e_case1' } })).toBe('e_case1')
  })

  it('reads the id from response.result.caseId', () => {
    expect(caseIdOf({ response: { result: { caseId: 'e_case2' } } })).toBe('e_case2')
  })

  it('reads the id from the envelope root', () => {
    expect(caseIdOf({ caseId: 'e_case3' })).toBe('e_case3')
  })

  // A missing id IS the failure for this automation — it never says no with
  // `success: false`. So these all have to read as "no case", not as an empty string that
  // would be handed to `<Copilot chatId>` and silently start a fresh conversation.
  it('answers undefined when there is no id to read', () => {
    expect(caseIdOf({ response: {} })).toBeUndefined()
    expect(caseIdOf({ response: { caseId: '' } })).toBeUndefined()
    expect(caseIdOf({ response: { caseId: 42 } })).toBeUndefined()
    expect(caseIdOf({})).toBeUndefined()
    expect(caseIdOf(null)).toBeUndefined()
    expect(caseIdOf(undefined)).toBeUndefined()
  })
})
