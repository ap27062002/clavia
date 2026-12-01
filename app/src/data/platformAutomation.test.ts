// LB-1554: a platform automation is found by its platform_automation row, whose id is a fixed name and whose
// automation is at properties.automationId.
import { describe, expect, it } from 'vitest'
import { automationIdsOf, callAutomation } from './platformAutomation'

describe('automationIdsOf', () => {
  it("each row's automation id, by the row's id", () => {
    const found = {
      objects: [
        { id: 'LEGAL_INTAKE_LIST_TEMPLATES', properties: { automationId: '6add09274c0e205463f33859' } },
        { id: 'COPILOT_LOOKUP', properties: { automationId: 'lookup-1' } },
      ],
    }
    expect(automationIdsOf(found)).toEqual({ LEGAL_INTAKE_LIST_TEMPLATES: '6add09274c0e205463f33859', COPILOT_LOOKUP: 'lookup-1' })
  })

  it('leaves out a row with no automation id, and reads nothing from no answer', () => {
    expect(automationIdsOf({ objects: [{ id: 'A', properties: {} }, { id: 'B', properties: { automationId: '' } }, { properties: { automationId: 'x' } }] })).toEqual({})
    expect(automationIdsOf(undefined)).toEqual({})
  })
})

describe('callAutomation', () => {
  it('goes through the callables app, synchronously, with the parameters given', () => {
    expect(callAutomation('a1', {})).toEqual({
      context: { appName: 'callables', resourceName: 'callables_call_automation' },
      inputs: { automationId: 'a1', synchronous: true, parameters: {} },
    })
  })
})
