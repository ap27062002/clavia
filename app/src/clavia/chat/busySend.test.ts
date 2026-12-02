import { describe, expect, it } from 'vitest'
import { STILL_ANSWERING, sendRefusal } from './busySend'

describe('a send pressed while the box cannot take it (LB-1173, LB-1149)', () => {
  it('refuses a press while the reply runs, and the words are the chat screen box’s', () => {
    expect(sendRefusal({ generating: true, asking: false, panel: true })).toBe('busy')
    expect(STILL_ANSWERING).toBe('Clavia is still answering — send that once it lands.')
  })

  it('refuses a press while the question card stands in the box’s place', () => {
    expect(sendRefusal({ generating: false, asking: true, panel: true })).toBe('asking')
  })

  it('refuses a press before the copilot’s input panel is drawn', () => {
    expect(sendRefusal({ generating: false, asking: false, panel: false })).toBe('no-panel')
  })

  it('sends when the box is drawn, no card is up and no reply runs', () => {
    expect(sendRefusal({ generating: false, asking: false, panel: true })).toBe(null)
  })

  it('a running reply outranks the card and the panel: the line says why', () => {
    expect(sendRefusal({ generating: true, asking: true, panel: false })).toBe('busy')
  })
})
