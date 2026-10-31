// The bodies `chatCase.ts` sends, against what the enterprise chat was seen sending for the
// same actions (rename, pin, unpin, the two sidebar lists). A wrong field name here fails
// deep inside a platform automation with an error that names no field.
import { describe, expect, it } from 'vitest'
import {
  archiveParameters,
  callAutomation,
  caseRecordOf,
  caseListParameters,
  casesOf,
  deleteParameters,
  pinParameters,
  playbookKeysOf,
  renameParameters,
} from '@/data/chatCase'

describe('callAutomation', () => {
  it('goes through the callables app, synchronously', () => {
    expect(callAutomation('a1', { x: 1 })).toEqual({
      context: { appName: 'callables', resourceName: 'callables_call_automation' },
      inputs: { automationId: 'a1', synchronous: true, parameters: { x: 1 } },
    })
  })
})

describe('case actions', () => {
  it('pins by agent and case only: the caller is the person', () => {
    expect(pinParameters('e_1')).toEqual({ aiAgentId: 'clavia_agent', caseId: 'e_1' })
  })

  it('renames the subject and stops the platform summarising over it', () => {
    expect(renameParameters('e_1', 'NDA review')).toEqual({
      object_type: 'service_hub_case',
      recordId: 'e_1',
      updateFields: [
        { fieldName: 'properties.subject', actionType: 'SET', setValue: 'NDA review' },
        { fieldName: 'properties.additional.shouldSummarise', actionType: 'SET', setValue: false },
      ],
    })
  })

  it('archives by setting isArchived on the case', () => {
    expect(archiveParameters('e_1').updateFields).toEqual([{ fieldName: 'properties.isArchived', actionType: 'SET', setValue: true }])
  })

  it('deletes the case record itself', () => {
    expect(deleteParameters('e_1')).toEqual({ object_type: 'service_hub_case', entityId: 'e_1' })
  })
})

describe('caseListParameters', () => {
  it('asks for pinned conversations newest first', () => {
    expect(caseListParameters({ pinned: true })).toEqual({
      copilotType: 'AI_AGENT',
      page: { offset: 0, limit: 100 },
      isArchived: false,
      isBookmarked: true,
      aiAgentId: 'clavia_agent',
      SortBy: { field: 'cTm', order: 'DESC' },
    })
  })

  it('leaves pinned and archived conversations out of the rest', () => {
    expect(caseListParameters({ pinned: false })).toEqual({
      copilotType: 'AI_AGENT',
      page: { offset: 0, limit: 20 },
      isArchived: false,
      isBookmarked: false,
      aiAgentId: 'clavia_agent',
      excludePinSpace: true,
      excludePinAgent: true,
    })
  })
})

describe('casesOf', () => {
  it('reads the rows at response.cases', () => {
    expect(casesOf({ response: { cases: [{ caseId: 'e_1', summary: 'A' }, { nope: 1 }] } })).toEqual([{ caseId: 'e_1', summary: 'A' }])
  })

  it('is an empty list for anything else', () => {
    expect(casesOf(undefined)).toEqual([])
    expect(casesOf({ response: {} })).toEqual([])
  })
})

describe('caseRecordOf', () => {
  it('reads the name, the running cost and archived off the case', () => {
    const found = {
      objects: [{ properties: { subject: 'NDA review', isArchived: true, additional: { llmUsageDetails: { cost: 0.0073 } } } }],
    }
    expect(caseRecordOf(found)).toEqual({ subject: 'NDA review', cost: 0.0073, archived: true })
  })

  it('claims no name or cost the case does not carry', () => {
    expect(caseRecordOf({ objects: [{ properties: { subject: '  ' } }] })).toEqual({ subject: undefined, cost: undefined, archived: false })
    expect(caseRecordOf({ objects: [] })).toBeUndefined()
  })
})

describe('playbookKeysOf', () => {
  it('maps each case to the playbook its runtime context names, and leaves the rest out', () => {
    const found = {
      objects: [
        { id: 'e_1', properties: { additional: { runtimeContext: { playbookId: 'playbook-abc' } } } },
        { id: 'e_2', properties: { additional: { runtimeContext: { legalRequestId: 'e_9' } } } },
        { id: 'e_3', properties: {} },
        { id: 'e_4', properties: { additional: { runtimeContext: { intent: 'create_playbook' } } } },
      ],
    }
    expect(playbookKeysOf(found)).toEqual({ e_1: 'playbook-abc', e_4: 'new' })
  })
})
