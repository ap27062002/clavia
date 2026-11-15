// The Ask composer's selection chip (LB-236): what the copilot is given for the Word selection.
import { describe, expect, it } from 'vitest'

import { WORD_COPILOT_SETTINGS, wordCopilotAddOns, wordSelectionReference } from '../copilotSettings'

describe('wordSelectionReference', () => {
  it('shows a short selection whole, and sends it whole', () => {
    expect(wordSelectionReference('Confidential Information')).toEqual({
      fieldKey: 'selection',
      fieldValue: 'Confidential Information',
      name: 'Confidential Information',
      icon: 'AiText',
    })
  })

  it('cuts a long selection to 40 characters on the chip, but sends all of it', () => {
    const text = 'Information disclosed orally must be identified as confidential at the time.'
    const ref = wordSelectionReference(text)
    expect(ref.name).toBe('Information disclosed orally must be ide…')
    expect(ref.fieldValue).toBe(text)
  })

  it('trims the white space Word leaves around a selection', () => {
    expect(wordSelectionReference('  clause 4.2 \n').fieldValue).toBe('clause 4.2')
  })

  // the copilot clears its chip only when given a reference with no value; given none at all
  // it keeps the last chip, which would ride on the next message
  it('is still a reference, with no value, when nothing is selected', () => {
    expect(wordSelectionReference('')).toEqual({ fieldKey: 'selection', fieldValue: '', name: '', icon: 'AiText' })
    expect(wordSelectionReference('   ').fieldValue).toBe('')
  })
})

describe('wordCopilotAddOns', () => {
  // LB-265: the green quill, bare, not the old page's dark dotted circle or its Lottie
  it('draws Clavia as the quill, idle and thinking', () => {
    const avatar = wordCopilotAddOns('')?.agentAvatarDetails
    expect(avatar?.idle).toEqual({ type: 'IMAGE', imageUrl: expect.stringMatching(/^data:image\/svg\+xml/) })
    expect(avatar?.thinking).toEqual({ type: 'IMAGE', imageUrl: expect.stringMatching(/^data:image\/svg\+xml/) })
    const idle = decodeURIComponent(avatar?.idle?.imageUrl ?? '')
    expect(idle).toContain('xmlns="http://www.w3.org/2000/svg"')
    expect(idle).toContain('#0E5B45')
    expect(idle).not.toContain('ai-dotted')
    expect(decodeURIComponent(avatar?.thinking?.imageUrl ?? '')).toContain('cqPulse')
  })

  it('always carries the reference, selected or not', () => {
    expect(wordCopilotAddOns('')?.reference).toMatchObject({ fieldValue: '', name: '' })
    expect(wordCopilotAddOns('Term')?.reference).toMatchObject({ fieldValue: 'Term', name: 'Term' })
  })
})

describe('WORD_COPILOT_SETTINGS', () => {
  // ChargePoint's composer is one row when empty: "+", the placeholder and send. 'comfortable'
  // or a Model Switcher makes the SDK draw the two-row box instead. The skill library (LB-840) is
  // the one action: the SDK folds it into "+" and turns on "/".
  it('asks for the one-row composer, with only the skill library and no autofocus', () => {
    expect(WORD_COPILOT_SETTINGS.composer?.mode).toBe('compact')
    expect(WORD_COPILOT_SETTINGS.composer?.actions).toEqual([
      expect.objectContaining({ type: 'STANDARD', action: 'skillLibrary' }),
    ])
    expect(WORD_COPILOT_SETTINGS.composer?.autoFocus).toBe(false)
  })

  // LB-824: with thought details on, the fold's detail was the model's own routing and
  // tool-selection narration, not a plain step list. Off keeps the one-line fold
  // (legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in) without exposing it.
  it('keeps the inline thoughts fold, with its detail turned off', () => {
    expect(WORD_COPILOT_SETTINGS.appearance?.thoughtsVariant).toBe('inline')
    expect(WORD_COPILOT_SETTINGS.appearance?.enableThoughtDetails).toBe(false)
  })
})
