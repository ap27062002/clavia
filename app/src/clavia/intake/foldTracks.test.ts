// The request page folds by changing `grid-template-columns` under a transition (LB-162). A
// browser only animates that property when the two track lists have the same length and every
// track pair has the same shape — `minmax(0, 1fr)` to `minmax(0, 0fr)` slides, `minmax(0, 1fr)`
// to a bare `0fr` swaps in one frame at the halfway mark, which is the jump people saw when the
// comments opened. These tests read the sheet itself so a later edit cannot quietly reintroduce it.

import { readFileSync } from 'fs'
import path from 'path'
import { describe, expect, it } from 'vitest'

// Read from disk rather than `?raw`: vitest stubs CSS imports, so `clavia.css?raw` is ''.
const sheet = readFileSync(path.resolve(__dirname, '../clavia.css'), 'utf8')
if (!sheet.includes('.rqp {')) throw new Error('clavia.css did not load')

const WIDE = '@container (min-width: 961px) {'

/** The body of the one wide-page container block: the two-column request page. */
function wideBlock(): string {
  const start = sheet.indexOf(WIDE)
  if (start < 0 || sheet.indexOf(WIDE, start + 1) >= 0) throw new Error('expected exactly one wide block')
  let depth = 0
  for (let at = sheet.indexOf('{', start); at < sheet.length; at++) {
    if (sheet[at] === '{') depth++
    if (sheet[at] === '}' && --depth === 0) return sheet.slice(start, at)
  }
  throw new Error('the wide block never closes')
}

const escape = (selector: string) => selector.replace(/[.]/g, '\\.')

/**
 * The LAST value a selector sets for a property at the given indent, since later rules win.
 * A grouped selector (`.a, .rqp.is-x {`) would be invisible to this read and so make a stale
 * rule win, so one that sets the same property is refused outright.
 */
function declared(text: string, selector: string, property: string, indent = ''): string {
  const grouped = new RegExp(`^${indent}[^{\\n]*,\\s*${escape(selector)}\\s*[,{][^}]*${property}:`, 'm')
  if (grouped.test(text)) throw new Error(`${selector} sets ${property} inside a grouped selector`)
  const rule = new RegExp(`^${indent}${escape(selector)} \\{[^}]*?${property}: ([^;!]+)`, 'gm')
  const found = [...text.matchAll(rule)].map((match) => match[1].trim())
  if (!found.length) throw new Error(`no ${property} for ${selector}`)
  return found[found.length - 1]
}

/** Split a list at its top-level separator, so `minmax(0, 1fr)` stays one item. */
function split(list: string, separator: string): string[] {
  const out: string[] = []
  let depth = 0
  let current = ''
  for (const char of list) {
    if (char === '(') depth++
    if (char === ')') depth--
    if (char === separator && depth === 0) {
      if (current.trim()) out.push(current.trim())
      current = ''
    } else current += char
  }
  if (current.trim()) out.push(current.trim())
  return out
}

/** What a track is, for interpolation: a flex size, a length, or a minmax of two of those. */
function shape(track: string): string {
  if (track.startsWith('minmax(') && track.endsWith(')')) {
    const [low, high] = split(track.slice('minmax('.length, -1), ',')
    return `minmax(${shape(low)}, ${shape(high)})`
  }
  return /fr$/.test(track) ? 'flex' : 'length'
}

const shapes = (list: string) => split(list, ' ').map(shape)

describe('the request page grid can animate its folds', () => {
  const open = declared(sheet, '.rqp', 'grid-template-columns')

  it('folds the request away for the comments without a jump', () => {
    expect(shapes(declared(sheet, '.rqp.is-cmt-focus', 'grid-template-columns'))).toEqual(shapes(open))
  })

  // the top level only: the one-column page overrides it inside a container query, on purpose
  it('folds the document away without a jump', () => {
    expect(shapes(declared(sheet, '.rqp.is-doc-hidden', 'grid-template-columns'))).toEqual(shapes(open))
  })

  it('animates the request grid at all', () => {
    expect(declared(sheet, '.rqp', 'transition')).toContain('grid-template-columns')
  })
})

describe('the comments pane grows in beside the document', () => {
  const closed = () => declared(wideBlock(), '.rqp-right', 'grid-template-columns', '  ')

  it('grows a track instead of swapping layouts', () => {
    expect(shapes(declared(wideBlock(), '.rqp-right.has-cmts', 'grid-template-columns', '  '))).toEqual(shapes(closed()))
  })

  it('starts from a closed track and animates it', () => {
    expect(split(closed(), ' ')[1]).toBe('0px')
    expect(declared(wideBlock(), '.rqp-right', 'transition', '  ')).toContain('grid-template-columns')
  })
})

describe('the shape reader', () => {
  it('keeps a function inside minmax whole', () => {
    expect(shapes('minmax(0, 1fr) minmax(clamp(1px, 2%, 3px), 0fr)')).toEqual(['minmax(length, flex)', 'minmax(length, flex)'])
  })
})
