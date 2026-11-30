// LB-1335: a playbook opened full screen by its link closes back to the Playbooks list, as one
// opened from a list does — the Home button keeps its word, not its old destination
// (canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list).
import { describe, expect, it, vi } from 'vitest'
import { closeTo } from './PlaybookArtifact'

describe('PlaybookArtifact closeTo', () => {
  it('closes the canvas and goes to the Playbooks list, from a list or from its link', () => {
    for (const open of [{ page: true }, { page: true, fromList: true }, { fromList: true }]) {
      const close = vi.fn()
      const navigate = vi.fn()
      closeTo(open, close, navigate)
      expect(close).toHaveBeenCalledTimes(1)
      expect(navigate).toHaveBeenCalledWith('/playbooks')
    }
  })

  it('closes the canvas and goes nowhere for a playbook opened beside a chat', () => {
    const close = vi.fn()
    const navigate = vi.fn()
    closeTo({}, close, navigate)
    expect(close).toHaveBeenCalledTimes(1)
    expect(navigate).not.toHaveBeenCalled()
  })
})
