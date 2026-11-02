import { describe, expect, it } from 'vitest'

import { inStatusView, NOT_FOR_ARCHIVED } from './playbookListRules'

describe('the status views of the Playbooks list', () => {
  // PB-20: an archived playbook showed under the default "Any status"
  it('leaves archived playbooks out of Any status', () => {
    expect(inStatusView('any', 'live')).toBe(true)
    expect(inStatusView('any', 'draft')).toBe(true)
    expect(inStatusView('any', undefined)).toBe(true)
    expect(inStatusView('any', 'archived')).toBe(false)
  })
  it('shows each status under its own view', () => {
    expect(inStatusView('archived', 'archived')).toBe(true)
    expect(inStatusView('archived', 'live')).toBe(false)
    expect(inStatusView('draft', undefined)).toBe(true)
    expect(inStatusView('live', 'draft')).toBe(false)
  })
})

describe('an archived row', () => {
  // PB-10: an archived playbook is restored before it is edited or shared
  it('offers neither Edit with Chat nor Share', () => {
    expect(NOT_FOR_ARCHIVED.has('Edit with Chat')).toBe(true)
    expect(NOT_FOR_ARCHIVED.has('Share')).toBe(true)
    expect(NOT_FOR_ARCHIVED.has('View')).toBe(false)
    expect(NOT_FOR_ARCHIVED.has('Delete')).toBe(false)
  })
})
