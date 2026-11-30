// @vitest-environment happy-dom
// An @ typed while the box was busy stays plain text, until the words are replaced wholesale (a sent
// box, a prompt used, an Improve rewrite or its undo, a cancelled dictation): its place then belongs
// to other words, so a new @ there opens the menu (dec.2026-11-29.tag-and-the-at-menu-wait-while-the-box-is-busy).
import { act, createElement } from 'react'
import { createRoot } from 'react-dom/client'
import { describe, expect, it } from 'vitest'
import { useTagWait } from './tagWait'

describe('useTagWait', () => {
  it('forgets the dead @ places once the text is replaced', () => {
    let wait!: ReturnType<typeof useTagWait>
    const Probe = ({ busy }: { busy: boolean }) => {
      wait = useTagWait(busy)
      return null
    }
    const root = createRoot(document.createElement('div'))
    act(() => root.render(createElement(Probe, { busy: true })))
    expect(wait.opens(4)).toBe(false)
    act(() => root.render(createElement(Probe, { busy: false })))
    expect(wait.opens(4)).toBe(false)
    act(() => wait.clear())
    expect(wait.opens(4)).toBe(true)
    act(() => root.unmount())
  })
})
