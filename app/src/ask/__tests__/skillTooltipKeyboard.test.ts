// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'

import { watchSkillTooltipKeyboard } from '../skillTooltipKeyboard'

/** The "/" menu as the SDK draws it: one option row per skill, its first child the Tooltip anchor. */
function menu(ids: string[]) {
  const list = document.createElement('div')
  list.setAttribute('role', 'listbox')
  for (const id of ids) {
    const row = document.createElement('div')
    row.setAttribute('role', 'option')
    row.setAttribute('data-skill-id', id)
    row.setAttribute('aria-selected', 'false')
    const anchor = document.createElement('div')
    anchor.className = 'h-full w-full'
    row.append(anchor)
    list.append(row)
  }
  document.body.append(list)
  return list
}

const row = (list: Element, id: string) => list.querySelector(`[data-skill-id="${id}"]`)!
const anchor = (list: Element, id: string) => row(list, id).firstElementChild!
const flush = () => new Promise((resolve) => setTimeout(resolve, 0))

function events(el: Element) {
  const seen: string[] = []
  el.addEventListener('mouseover', () => seen.push('over'))
  el.addEventListener('mouseout', () => seen.push('out'))
  return seen
}

let stop: (() => void) | undefined
afterEach(() => {
  stop?.()
  stop = undefined
  document.body.innerHTML = ''
})

describe('watchSkillTooltipKeyboard', () => {
  it('opens the card of the row ↑/↓ highlights, and closes the one before it', async () => {
    const list = menu(['a', 'b'])
    const a = events(anchor(list, 'a'))
    const b = events(anchor(list, 'b'))
    stop = watchSkillTooltipKeyboard()

    row(list, 'a').setAttribute('aria-selected', 'true')
    await flush()
    expect(a).toEqual(['over'])

    row(list, 'a').setAttribute('aria-selected', 'false')
    row(list, 'b').setAttribute('aria-selected', 'true')
    await flush()
    expect(a).toEqual(['over', 'out'])
    expect(b).toEqual(['over'])
  })

  it('hands the card back to the mouse once it moves off the highlighted row', async () => {
    const list = menu(['a', 'b'])
    const a = events(anchor(list, 'a'))
    stop = watchSkillTooltipKeyboard()

    row(list, 'a').setAttribute('aria-selected', 'true')
    await flush()
    anchor(list, 'b').dispatchEvent(new MouseEvent('mousemove', { bubbles: true }))
    expect(a).toEqual(['over', 'out'])
  })

  it('sends nothing for rows that are not skills, and nothing after cleanup', async () => {
    const other = document.createElement('div')
    other.setAttribute('role', 'option')
    other.setAttribute('aria-selected', 'false')
    other.append(document.createElement('div'))
    document.body.append(other)
    const spy = vi.fn()
    other.firstElementChild!.addEventListener('mouseover', spy)
    stop = watchSkillTooltipKeyboard()
    other.setAttribute('aria-selected', 'true')
    await flush()
    expect(spy).not.toHaveBeenCalled()

    const list = menu(['a'])
    const a = events(anchor(list, 'a'))
    stop()
    stop = undefined
    row(list, 'a').setAttribute('aria-selected', 'true')
    await flush()
    expect(a).toEqual([])
  })
})
