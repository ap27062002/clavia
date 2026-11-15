// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest'

import { watchSkillTooltipKeyboard } from '../skillTooltipKeyboard'

/**
 * The "/" menu as the SDK draws it: one option row per skill, its first child the Tooltip anchor,
 * and a focused editor that moves `aria-selected` one row per ↑/↓, as the SDK's suggestion does.
 */
function setup(ids: string[]) {
  const editor = document.createElement('div')
  editor.setAttribute('contenteditable', 'true')
  editor.tabIndex = 0
  document.body.append(editor)
  editor.focus()

  const list = document.createElement('div')
  list.setAttribute('role', 'listbox')
  for (const [i, id] of ids.entries()) {
    const row = document.createElement('div')
    row.setAttribute('role', 'option')
    row.setAttribute('data-skill-id', id)
    row.setAttribute('aria-selected', String(i === 0))
    const anchor = document.createElement('div')
    anchor.append(document.createElement('li'))
    row.append(anchor)
    list.append(row)
  }

  const keys: string[] = []
  editor.addEventListener('keydown', (e) => {
    keys.push(e.key)
    const all = [...list.querySelectorAll('[data-skill-id]')]
    const at = all.findIndex((r) => r.getAttribute('aria-selected') === 'true')
    const next = Math.max(0, Math.min(all.length - 1, at + (e.key === 'ArrowDown' ? 1 : -1)))
    all.forEach((r, i) => r.setAttribute('aria-selected', String(i === next)))
  })

  return { editor, list, keys }
}

const row = (list: Element, id: string) => list.querySelector(`[data-skill-id="${id}"]`)!
const anchor = (list: Element, id: string) => row(list, id).firstElementChild!
const selected = (list: Element) => list.querySelector('[aria-selected="true"]')?.getAttribute('data-skill-id')
const flush = async (n = 6) => {
  for (let i = 0; i < n; i++) await new Promise((resolve) => setTimeout(resolve, 0))
}

/** What each row's Tooltip sees: 'over' opens its card, 'out' closes it. */
function cards(list: Element, ids: string[]) {
  const log: Record<string, string[]> = {}
  for (const id of ids) {
    log[id] = []
    anchor(list, id).addEventListener('mouseover', (e) => e.target === anchor(list, id) && log[id].push('over'))
    anchor(list, id).addEventListener('mouseout', (e) => e.target === anchor(list, id) && log[id].push('out'))
  }
  return log
}

const moveTo = (list: Element, id: string, x: number, y: number) =>
  anchor(list, id).firstElementChild!.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, clientX: x, clientY: y }))

let stop: (() => void) | undefined
afterEach(() => {
  stop?.()
  stop = undefined
  document.body.innerHTML = ''
})

describe('the "/" menu keeps one selected row and its card, as Claude does', () => {
  it('opens the selected row card when the menu opens, and moves it with the selection', async () => {
    stop = watchSkillTooltipKeyboard()
    const { editor, list } = setup(['a', 'b'])
    const log = cards(list, ['a', 'b'])
    document.body.append(list)
    await flush()
    expect(log.a).toEqual(['over'])

    editor.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    await flush()
    expect(selected(list)).toBe('b')
    expect(log.a).toEqual(['over', 'out'])
    expect(log.b).toEqual(['over'])
  })

  it('the mouse moving onto a row selects it, one arrow key at a time, and its card follows', async () => {
    stop = watchSkillTooltipKeyboard()
    const { list, keys } = setup(['a', 'b', 'c', 'd'])
    const log = cards(list, ['a', 'b', 'c', 'd'])
    document.body.append(list)
    await flush()

    moveTo(list, 'd', 10, 40)
    await flush(12)
    expect(selected(list)).toBe('d')
    expect(keys).toEqual(['ArrowDown', 'ArrowDown', 'ArrowDown'])
    expect(log.d).toEqual(['over'])
    expect(log.a).toEqual(['over', 'out'])
  })

  it('a row sliding under a still mouse does not select it', async () => {
    stop = watchSkillTooltipKeyboard()
    const { list, keys } = setup(['a', 'b', 'c'])
    document.body.append(list)
    await flush()

    moveTo(list, 'b', 10, 20)
    await flush(8)
    expect(selected(list)).toBe('b')
    moveTo(list, 'c', 10, 20) // same place: the list moved, not the mouse
    await flush(8)
    expect(selected(list)).toBe('b')
    expect(keys).toEqual(['ArrowDown'])
  })

  it("keeps the person's own hover events from a skill row's Tooltip, so its card stays", async () => {
    stop = watchSkillTooltipKeyboard()
    const { list } = setup(['a', 'b'])
    const log = cards(list, ['a', 'b'])
    document.body.append(list)
    await flush()

    anchor(list, 'a').dispatchEvent(new MouseEvent('mouseout', { bubbles: true }))
    anchor(list, 'b').dispatchEvent(new MouseEvent('mouseover', { bubbles: true }))
    expect(log.a).toEqual(['over'])
    expect(log.b).toEqual([])
  })

  it('does nothing for rows that are not skills, and nothing after cleanup', async () => {
    stop = watchSkillTooltipKeyboard()
    const other = document.createElement('div')
    other.setAttribute('role', 'option')
    other.setAttribute('aria-selected', 'true')
    const otherAnchor = document.createElement('div')
    other.append(otherAnchor)
    const seen: string[] = []
    otherAnchor.addEventListener('mouseover', () => seen.push('over'))
    document.body.append(other)
    await flush()
    expect(seen).toEqual([])

    stop()
    stop = undefined
    const { list } = setup(['a'])
    const log = cards(list, ['a'])
    document.body.append(list)
    await flush()
    expect(log.a).toEqual([])
  })
})
