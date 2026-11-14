import { describe, expect, it } from 'vitest'

import wordSystemPrompt from '../wordSystemPrompt.txt?raw'

// LB-824: the prompt told the model to "narrate steps... while working", which is how routing
// and tool-selection narration ("closest fit playbook is... but let me check...", "Selection is
// non-empty -> route to...") ended up in the visible answer. The rest of the prompt already says
// not to narrate tool mechanics (see the <...> tag rule and the chat-response-shape rule) - this
// line contradicted that, so it is gone rather than reworded.
describe('wordSystemPrompt', () => {
  it('never tells the model to narrate its steps while working', () => {
    expect(wordSystemPrompt).not.toMatch(/narrate steps/i)
  })

  it('still tells the model not to narrate tool mechanics', () => {
    expect(wordSystemPrompt).toMatch(/never narrate tool mechanics/i)
  })

  it('tells the model never to narrate routing or tool choice in the reply', () => {
    expect(wordSystemPrompt).toMatch(/never narrate routing or tool choice/i)
  })
})
