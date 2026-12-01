// The empty New Chat box is one text line with the buttons row under it, and grows as text is typed
// (LB-1409; screen.composer.box, proof.new-chat-composer-stays-one-row-at-two-widths). The build drew
// it two text rows tall: the box asked for 2 rows when its host gave none, and the stylesheet's floor
// was 88px, about two and a bit lines. These tests read the source and the sheet so a later edit
// cannot quietly bring the two rows back; composerBox.dom.test.ts draws the box and reads it.

import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const source = readFileSync(resolve(__dirname, 'Composer.tsx'), 'utf8')
const sheet = readFileSync(resolve(__dirname, '../clavia.css'), 'utf8')

/** The body of one rule, by the selector that opens it. */
function rule(selector: string): string {
  const start = sheet.indexOf(`\n${selector} {`)
  if (start < 0) throw new Error(`no ${selector} rule in clavia.css`)
  const open = sheet.indexOf('{', start)
  const close = sheet.indexOf('}', open)
  return sheet.slice(open + 1, close)
}

/** One declaration's value, from a rule's body. */
const value = (body: string, property: string): string => {
  const match = new RegExp(`(?:^|;)\\s*${property}: ([^;]+)`).exec(body)
  if (!match) throw new Error(`no ${property}`)
  return match[1]!.trim()
}

/** One line of the box's own words, plus the padding above and below them. */
function oneLine(body: string): { line: number; vertical: number } {
  const line = Number(value(body, 'font-size').replace('px', '')) * Number(/line-height: ([\d.]+)/.exec(body)![1])
  const sides = value(body, 'padding').split(/\s+/)
  return { line, vertical: Number(sides[0]!.replace('px', '')) + Number((sides[2] ?? sides[0])!.replace('px', '')) }
}

describe('the composer box starts at one line', () => {
  it('asks for one row when its host gives no rows', () => {
    expect(source).toContain('rows={rows ?? 1}')
  })

  it('gives New Chat\u2019s empty home box the prototype\u2019s 52px floor, so it measures 113px (Harshal Kotti 2026-12-01)', () => {
    // the prototype's #ta.cetx holds min-height 52px (two 22px lines and 4px under them, padding
    // 0 10px 4px); with the box's 16px + 6px padding and the 32px bar, the empty box is 113px. A host
    // that wants another height says how many rows; the docked box keeps its 26px
    const richSheet = readFileSync(resolve(__dirname, 'input/rich-input.css'), 'utf8')
    expect(richSheet).toMatch(/font: 400 14px\/26px/)
    expect(richSheet).toMatch(/padding: 0 10px 4px;/)
    expect(source).toContain('const richFloor = (lines: number) => 26 * lines + 4')
    expect(source).toContain('const HOME_FLOOR = 52')
    expect(source).toContain('minHeight={mini ? 26 : rows ? richFloor(rows) : HOME_FLOOR}')
  })

  it('carries a floor of one line, not two, on New Chat\u2019s own box alone', () => {
    // the floor left the shared rule, where it reached every box: Projects, a new playbook and the
    // docked box each bring their own, and the greeting box is the one with none (LB-1409, comment 2)
    const shared = rule('.ask textarea')
    expect(shared).not.toContain('min-height')
    const box = oneLine(shared)
    const min = Number(value(rule('.thread-dock.lb-copilot-dock.is-opening > .ask textarea'), 'min-height').replace('px', ''))
    expect(min).toBeGreaterThanOrEqual(Math.floor(box.vertical + box.line))
    expect(min).toBeLessThan(box.vertical + 2 * box.line)
  })
})
