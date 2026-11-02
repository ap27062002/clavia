import { describe, expect, it } from 'vitest'
import { isEarlierSubtitle, isPlaybookSubtitle } from './PlaybookCards'

describe("which copilot cards are a playbook's (LB-289)", () => {
  it("knows the latest card and a card the chat has moved past", () => {
    expect(isPlaybookSubtitle('Playbook · v3')).toBe(true)
    expect(isPlaybookSubtitle('Playbook · v1 · Latest is v3')).toBe(true)
  })

  it('leaves other cards alone', () => {
    expect(isPlaybookSubtitle('Document · v1')).toBe(false)
    expect(isPlaybookSubtitle('Playbook')).toBe(false)
  })

  it('tells an earlier card from the latest', () => {
    expect(isEarlierSubtitle('Playbook · v2 · Latest is v3')).toBe(true)
    expect(isEarlierSubtitle('Playbook · v3')).toBe(false)
  })
})
