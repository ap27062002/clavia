// @vitest-environment happy-dom
// Below 1000 px a page drawn in the conversation's place — the chat gate, the no-access page, the
// loader, the page that says the chat could not be checked — keeps the whole main area and the docked
// side view steps aside (LB-1418, decided by engineering on 2026-11-30). The flag those pages set on
// `.main` is the whole mechanism, so it is tested here: the flag itself, and the media rule that reads
// it. A later edit that drops the flag, renames it, or gives it the wrong tracks takes the gate's
// Clone off screen again, which is the bug this ticket is.

import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

import { gateMain } from './gateMainArea'

const sheet = readFileSync(resolve(__dirname, '../clavia.css'), 'utf8')

/** The body of the @media (max-width: 1000px) block, braces balanced. */
function narrowRule(): string {
  const start = sheet.indexOf('@media (max-width: 1000px) {')
  if (start < 0) throw new Error('no @media (max-width: 1000px) block in clavia.css')
  let depth = 0
  for (let i = sheet.indexOf('{', start); i < sheet.length; i += 1) {
    if (sheet[i] === '{') depth += 1
    else if (sheet[i] === '}') {
      depth -= 1
      if (depth === 0) return sheet.slice(sheet.indexOf('{', start) + 1, i)
    }
  }
  throw new Error('the @media (max-width: 1000px) block never closes')
}

describe('the flag a page of the chat sets on .main', () => {
  it('is set while the page shows and taken off when it leaves', () => {
    const main = document.createElement('div')
    gateMain(main, true)
    expect(main.dataset.gate).toBe('on')
    gateMain(main, false)
    expect(main.dataset.gate).toBeUndefined()
  })

  it('does nothing without a .main to mark', () => {
    expect(() => gateMain(null, true)).not.toThrow()
  })
})

describe('the max-width 1000px rule', () => {
  it('keeps the canvas covering the conversation, as before', () => {
    expect(narrowRule()).toContain('.main[data-artifact="open"] { grid-template-columns: 0 0 minmax(0, 1fr); }')
  })

  it('gives a page in the conversation\'s place the whole main area and the panel no width', () => {
    expect(narrowRule()).toContain('.main[data-artifact="open"][data-gate="on"] { grid-template-columns: minmax(0, 1fr) 0 0; }')
  })

  it('is written once: no later rule puts the docked panel back over the page', () => {
    expect(sheet.split('[data-gate="on"]')).toHaveLength(2)
  })
})
