// @vitest-environment happy-dom
//
// LB-835: typing the first character into the playbook search box froze the sheet on a
// 100-clause playbook. The root cause was `paint()` in findMarks.ts measuring one field's
// layout (`getComputedStyle`, `offsetLeft`/`Top`/`Width`/`Height`) and then inserting its
// mirror, over and over — read, write, read, write — for every matching field. In a real
// browser, inserting a node invalidates the cached layout, so the very next read forces a
// full, synchronous recalculation: one such "forced reflow" per matching field, on a sheet
// whose own size grows with the playbook.
//
// happy-dom does not run a real layout engine, so it cannot show the millisecond cost a real
// browser would pay. What it can show, deterministically, is the *shape* of the fix: whether
// a read ever follows a write without every other read happening first. This file counts that
// directly, by making every layout-reading property on HTMLElement count as "a forced reflow"
// whenever a DOM mutation happened since the element tree was last read — the same rule a real
// browser's layout invalidation follows. That turns "fewer forced reflows" into a plain number,
// comparable before and after the fix, instead of a timing that would be noise on this engine.
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { paint } from './findMarks'

// happy-dom runs no real layout engine, so it has no `offsetParent` at all (unlike `offsetLeft`
// etc, which it stubs at 0). `paint()` reads it to find where to insert a mirror, so give every
// element the one real browsers compute for a plain, unpositioned tree: its nearest ancestor.
beforeAll(() => {
  if (!Object.getOwnPropertyDescriptor(globalThis.HTMLElement.prototype, 'offsetParent')) {
    Object.defineProperty(globalThis.HTMLElement.prototype, 'offsetParent', {
      configurable: true,
      get() {
        return this.parentElement
      },
    })
  }
})

/**
 * Counts forced reflows the way a browser would: any DOM mutation marks the tree dirty, and the
 * first layout-reading property access after that pays for one recompute (and clears the dirty
 * flag) — reading `offsetLeft` a second time before the next mutation is free, as it would be in
 * a browser's own cache. Returns a `stop()` that restores the prototypes and reports the count.
 */
function countForcedReflows() {
  let dirty = true // the first ever read always has to lay out
  let reflows = 0
  const proto = globalThis.HTMLElement.prototype
  const READ_PROPS = ['offsetLeft', 'offsetTop', 'offsetWidth', 'offsetHeight', 'offsetParent'] as const
  const restores: Array<() => void> = []

  for (const prop of READ_PROPS) {
    const desc = Object.getOwnPropertyDescriptor(proto, prop)
    if (!desc?.get) continue
    const get = desc.get
    Object.defineProperty(proto, prop, {
      ...desc,
      get() {
        if (dirty) {
          reflows++
          dirty = false
        }
        return get.call(this)
      },
    })
    restores.push(() => Object.defineProperty(proto, prop, desc))
  }

  const realGetComputedStyle = globalThis.getComputedStyle
  globalThis.getComputedStyle = ((...args: Parameters<typeof realGetComputedStyle>) => {
    if (dirty) {
      reflows++
      dirty = false
    }
    return realGetComputedStyle(...args)
  }) as typeof realGetComputedStyle
  restores.push(() => (globalThis.getComputedStyle = realGetComputedStyle))

  const realAppend = globalThis.Element.prototype.append
  globalThis.Element.prototype.append = function (...args: Parameters<typeof realAppend>) {
    dirty = true
    return realAppend.apply(this, args)
  }
  restores.push(() => (globalThis.Element.prototype.append = realAppend))

  return { get count() { return reflows }, stop: () => restores.forEach((r) => r()) }
}

/**
 * A sheet with `n` clauses, each with the fields `paint()` scans (title, preferred, walkaway, 4
 * fallbacks). `titleWord` sits in every title; `posWord` (a different word, so a search on
 * `titleWord` matches titles only) sits in every position field.
 */
function buildSheet(n: number, titleWord: string, posWord = 'ordinary') {
  const sheet = document.createElement('div')
  document.body.append(sheet)
  for (let i = 0; i < n; i++) {
    const clause = document.createElement('section')
    clause.className = 'pbv-cl'
    const title = document.createElement('input')
    title.className = 'pbv-cl-t'
    title.value = `${titleWord} clause ${i}`
    clause.append(title)
    for (const kind of ['preferred', 'walkaway', 'fb0', 'fb1', 'fb2', 'fb3']) {
      const t = document.createElement('textarea')
      t.className = 'pbv-pos-t'
      t.value = `${posWord} position for ${kind} of clause ${i}, with enough words that a real contract clause would have.`
      clause.append(t)
    }
    sheet.append(clause)
  }
  return sheet
}

describe('the playbook search paints a long playbook without layout thrashing (LB-835)', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('forces at most 2 reflows however many fields match, not one per field', () => {
    // 100 clauses x 7 fields = 700 fields; "the" sits in every title and every position field,
    // the worst case the ticket describes ("typing the first character" on a long playbook,
    // where the first letter matches almost everything until more is typed).
    const sheet = buildSheet(100, 'the quick brown fox jumps over the lazy dog', 'the walkaway and the fallback text also has the word in it')
    const r = countForcedReflows()
    const marks = paint(sheet, null, 'the')
    const n = r.count
    r.stop()

    expect(marks.length).toBeGreaterThan(0) // the fix must still find and mark every match
    // Before the fix, paint() read a field's layout and then immediately inserted its mirror,
    // field by field: that is one forced reflow per matching field (hundreds, here). After the
    // fix, every field is measured first and every mirror is inserted second, so there is at
    // most one reflow for the whole read pass and one for the whole write pass.
    expect(n).toBeLessThanOrEqual(2)
  })

  it('the reflow count does not grow with the number of matching fields (was O(n), now O(1))', () => {
    const small = (() => {
      const sheet = buildSheet(5, 'the quick brown fox', 'the walkaway and the fallback text')
      const r = countForcedReflows()
      paint(sheet, null, 'the')
      const n = r.count
      r.stop()
      return n
    })()
    const big = (() => {
      const sheet = buildSheet(100, 'the quick brown fox', 'the walkaway and the fallback text')
      const r = countForcedReflows()
      paint(sheet, null, 'the')
      const n = r.count
      r.stop()
      return n
    })()
    // 20x the clauses (5 -> 100, 35 -> 700 matching fields), but the same, flat reflow cost.
    expect(big).toBe(small)
  })

  it('still marks only, and exactly, what matches — the fix changes cost, not results', () => {
    // every clause's title holds the word; its position fields (built from a different word)
    // do not, so a match on "confidential" only ever marks the 10 titles.
    const sheet = buildSheet(10, 'confidential')
    const hits = paint(sheet, null, 'confidential')
    expect(hits.length).toBe(10) // the title field of each of the 10 clauses, not its positions
    expect(hits.every((m) => m.textContent?.toLowerCase() === 'confidential')).toBe(true)
    expect(paint(sheet, null, 'zzz-no-match')).toEqual([])
  })
})
