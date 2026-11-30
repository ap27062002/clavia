import { describe, expect, it } from 'vitest'
import { closeTo, leadButton } from './leadButton'

describe('leadButton', () => {
  it('leads the link page with Home, or Back when the list opened it', () => {
    expect(leadButton({ page: true })).toEqual({ label: 'Home', icon: 'home' })
    expect(leadButton({ page: true, fromList: true })).toEqual({ label: 'Back', icon: 'back' })
  })
  it('leads a playbook opened over the list with Back to Playbooks, and one beside a chat with nothing', () => {
    expect(leadButton({ fromList: true })).toEqual({ label: 'Back to Playbooks', icon: 'back' })
    expect(leadButton({})).toBeNull()
  })
})

describe('closeTo', () => {
  it('closes a playbook opened over the list back to the list, and one beside a chat to nowhere', () => {
    expect(closeTo({ fromList: true })).toBe('/playbooks')
    expect(closeTo({})).toBeNull()
  })
  it('closes the link page to the Playbooks list, as one opened from a list does', () => {
    expect(closeTo({ page: true, fromList: true })).toBe('/playbooks')
    expect(closeTo({ page: true })).toBe('/playbooks')
  })
})
