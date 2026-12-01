// A prompt row's edit, delete and pin buttons are drawn as the prototype draws them (Atlas LB-1753,
// dec.2026-12-01.the-prompt-row-buttons-match-the-prototype): the acts show on the row the pointer is
// on, the row the keyboard is inside and the row the keyboard has moved to (the prototype's `.pr.k`),
// and a pinned prompt's pin stays in sight while its row is not hovered, with 30 pixels of room held
// for it. The stylesheet is the whole of the behaviour, so the rules themselves are read here.

import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const sheet = readFileSync(resolve(__dirname, 'prompts.css'), 'utf8')

describe('the prompt row acts', () => {
  it('shows them on hover, on keyboard focus inside the row, and on the row the keyboard has moved to', () => {
    const rule = sheet.match(/^\.prl-acts \{([^}]*)\}/m)
    expect(rule, 'no .prl-acts rule in prompts.css').not.toBeNull()
    expect(rule![1]).toMatch(/visibility:\s*hidden/)
    const shown = sheet.match(/^\.prl-row:hover \.prl-acts,[^}]*\}/m)
    expect(shown, 'no rule showing .prl-acts on hover').not.toBeNull()
    expect(shown![0]).toMatch(/\.prl-row\.act \.prl-acts/)
  })

  it('keeps a pinned prompt’s pin in sight while its row is not hovered', () => {
    const pinned = sheet.match(/^\.prl-act\.is-on \{([^}]*)\}/m)
    expect(pinned, 'no .prl-act.is-on rule in prompts.css').not.toBeNull()
    expect(pinned![1]).toMatch(/visibility:\s*visible/)
  })

  it('holds 30 pixels of room for a pinned prompt’s pin, and 84 once the row is hovered', () => {
    const held = sheet.match(/^\.prl-row\.is-pinned \.prl-name \{([^}]*)\}/m)
    expect(held, 'no rule holding room for a pinned prompt’s pin').not.toBeNull()
    expect(held![1]).toMatch(/padding-right:\s*30px/)
    const hovered = sheet.match(/^\.prl-row:hover \.prl-name,[^}]*\}/m)
    expect(hovered, 'no rule widening the row’s name on hover').not.toBeNull()
    expect(hovered![0]).toMatch(/padding-right:\s*84px/)
    // the hovered rule must come after the pinned one, or a hovered pinned row keeps 30 pixels
    expect(sheet.indexOf(hovered![0])).toBeGreaterThan(sheet.indexOf(held![0]))
  })
})
