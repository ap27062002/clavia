// @vitest-environment happy-dom
// The Gathering edits count over a run (LB-842): it rises with the clauses finished, a later look
// that reads fewer verdict rows does not lower it, a new run starts again at 0, and nothing
// running shows 0.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { useFinishedProgress } from '../useFinishedProgress'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

interface Props {
  startedAt: number | undefined
  finished: number
  total: number
}

let root: Root
let container: HTMLElement
let shown: number[] = []

function Probe({ startedAt, finished, total }: Props) {
  const value = useFinishedProgress(startedAt, finished, total)
  shown.push(value)
  return null
}

// renders the hook with these props and gives back what it settled on
const look = (props: Props) => {
  act(() => {
    root.render(createElement(Probe, props))
  })
  return shown[shown.length - 1]
}

beforeEach(() => {
  shown = []
  container = document.createElement('div')
  root = createRoot(container)
})

afterEach(() => {
  act(() => {
    root.unmount()
  })
})

describe('useFinishedProgress', () => {
  it('rises as clauses finish', () => {
    expect(look({ startedAt: 1000, finished: 0, total: 10 })).toBe(0)
    expect(look({ startedAt: 1000, finished: 3, total: 10 })).toBe(3)
    expect(look({ startedAt: 1000, finished: 7, total: 10 })).toBe(7)
  })

  it('is not lowered by a later look with fewer verdict rows', () => {
    look({ startedAt: 1000, finished: 6, total: 10 })
    expect(look({ startedAt: 1000, finished: 2, total: 10 })).toBe(6)
    expect(look({ startedAt: 1000, finished: 0, total: 10 })).toBe(6)
    expect(look({ startedAt: 1000, finished: 8, total: 10 })).toBe(8)
  })

  it('never passes the total', () => {
    expect(look({ startedAt: 1000, finished: 14, total: 10 })).toBe(10)
  })

  it('starts again at 0 with a new run', () => {
    look({ startedAt: 1000, finished: 9, total: 10 })
    expect(look({ startedAt: 2000, finished: 0, total: 10 })).toBe(0)
    expect(look({ startedAt: 2000, finished: 2, total: 10 })).toBe(2)
  })

  it('shows 0 when nothing is running, and a run after it starts from 0', () => {
    look({ startedAt: 1000, finished: 9, total: 10 })
    expect(look({ startedAt: undefined, finished: 10, total: 10 })).toBe(0)
    expect(look({ startedAt: 3000, finished: 0, total: 10 })).toBe(0)
  })
})
