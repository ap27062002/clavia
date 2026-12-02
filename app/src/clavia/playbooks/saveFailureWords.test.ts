import { describe, expect, it } from 'vitest'

import { PLAYBOOK_DELETED, SAVE_FAILED, saveCanBeRetried, saveFailureWords } from '@/clavia/playbooks/saveFailureWords'

describe('saveFailureWords', () => {
  it('says the playbook was deleted, with no key, for a save after a real delete', () => {
    const words = saveFailureWords('Refused: No playbook found with key playbook-47w46j. Nothing was written.')
    expect(words).toBe(PLAYBOOK_DELETED)
    expect(words).not.toContain('playbook-47w46j')
    expect(saveCanBeRetried(words)).toBe(false)
  })
  it("gives the book's save-failed words, with no key, for a clause deleted elsewhere", () => {
    const words = saveFailureWords('Refused: Clause playbook-uywlqm-c2u473 is not on this playbook. Nothing was written.')
    expect(words).toBe(SAVE_FAILED)
    expect(saveCanBeRetried(words)).toBe(true)
  })
  it("keeps any other refusal in the automation's own words", () => {
    const other = 'Refused: Only the owner of this playbook can edit it. Nothing was written.'
    expect(saveFailureWords(other)).toBe(other)
    expect(saveCanBeRetried(other)).toBe(true)
  })
})
