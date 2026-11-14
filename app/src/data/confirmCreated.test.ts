import { describe, expect, it } from 'vitest'
import { confirmCreated } from './playbookActions'

// LB-763 (screen.new-playbook-menu): New Playbook opens a playbook only after the server says
// it made it. An answer with no status, or none at all, used to be taken as success, and the
// menu went to the key the browser made up — a playbook that may not exist.
describe('a create counts only when the server confirms it', () => {
  it('opens the playbook the server says it made', () => {
    expect(confirmCreated({ success: true, playbook_key: 'playbook-abc123' }).playbook_key).toBe('playbook-abc123')
  })

  it('is not a success with no status, no answer, or no key', () => {
    expect(() => confirmCreated({ playbook_key: 'playbook-abc123' })).toThrow('This playbook could not be created.')
    expect(() => confirmCreated(undefined)).toThrow('This playbook could not be created.')
    expect(() => confirmCreated({ success: true })).toThrow('This playbook could not be created.')
    expect(() => confirmCreated({ success: true, playbook_key: '  ' })).toThrow()
  })

  it('keeps the answer on the failure, so a half-made draft is still found', () => {
    try {
      confirmCreated({ success: true, id: 'e_1' })
    } catch (failure) {
      expect((failure as { result?: { id?: string } }).result?.id).toBe('e_1')
    }
  })
})
