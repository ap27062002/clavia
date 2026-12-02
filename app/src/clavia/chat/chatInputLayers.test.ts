// New Chat's opening state stacks the ground layers (::before/::after) under three painted children:
// the head, the ask box and the row under it (.ask-under). The ask box must rise ABOVE .ask-under, or
// its own menus (the + menu, Prompts, Auto, @) — z-index 40 inside .ask — paint under the .ask-under
// row (Harshal Kotti 2026-12-01: "Prompts ⌄" drew over "Upload files"/"Upload folder"). Both the box
// and the row are positioned children at z-index 2, so .ask must be lifted to 3 for its menu to win.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const sheet = readFileSync(resolve(__dirname, 'chat-input.css'), 'utf8')
const plusSheet = readFileSync(resolve(__dirname, 'composer-plus.css'), 'utf8')

/** The rule whose selector list contains `selector`, as its selector list and its body. */
function rule(selector: string): { selector: string; body: string } {
  const at = sheet.indexOf(`\n${selector}`)
  if (at < 0) throw new Error(`no ${selector} in chat-input.css`)
  const open = sheet.indexOf('{', at)
  const close = sheet.indexOf('}', open)
  return { selector: sheet.slice(at + 1, open).trim(), body: sheet.slice(open + 1, close) }
}

/** One declaration's value, from a rule's body. */
function value(body: string, property: string): number {
  const match = new RegExp(`(?:^|;)\\s*${property}: ([^;]+)`).exec(body)
  if (!match) throw new Error(`no ${property}`)
  return Number.parseFloat(match[1]!)
}

describe('New Chat opening: the ask box paints above the row under it', () => {
  it('gives .ask a higher z-index than .ask-under in .is-opening', () => {
    // the shared group rule puts the head, the box and the row under it at 2
    const shared = rule('.lb-copilot-dock.is-opening .home-head,')
    expect(shared.selector).toContain('.lb-copilot-dock.is-opening > .ask')
    expect(shared.selector).toContain('.lb-copilot-dock.is-opening > .ask-under')
    const askUnder = value(shared.body, 'z-index')

    // .ask alone is lifted above it, after that rule
    const askRule = rule('.lb-copilot-dock.is-opening > .ask {')
    const ask = value(askRule.body, 'z-index')
    expect(ask).toBeGreaterThan(askUnder)
    expect(askUnder).toBe(2)
  })
})

// A disabled row shows no background at all (LB-1735): the + menu's hover and open-submenu rules
// must not paint a disabled button, since the drives stay off (DRIVE_ROWS_ENABLED false).
describe('the + menu paints no disabled row', () => {
  it('guards the hover and the open submenu row with :not(:disabled)', () => {
    expect(rule('.plusmenu.cpa-menu button:hover:not(:disabled) {').body).toContain('background: var(--ci-hover)')
    expect(rule('.plusmenu.cpa-menu button.is-sub-open:not(:disabled) {').body).toContain('background: var(--ci-hover)')
    expect(plusSheet).toContain('.plusmenu button:focus-visible:not(:disabled) { outline: none; background: var(--cv-hover); }')
  })
})
