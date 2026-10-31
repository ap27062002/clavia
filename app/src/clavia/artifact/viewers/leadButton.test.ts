import { describe, expect, it } from 'vitest'
import { leadButton } from './leadButton'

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
