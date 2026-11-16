import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { isOutsideMenu, onPressInFrame } from '@/clavia/chat/menuOutside'

// a tiny stand-in for DOM nodes: `contains` is all isOutsideMenu reads (tests run in node)
interface Box {
  kids: Box[]
  contains: (n: unknown) => boolean
}
const box = (...kids: Box[]): Box => {
  const b: Box = { kids, contains: (n) => n === b || b.kids.some((k) => k.contains(n)) }
  return b
}
const asNode = (b: Box | null) => b as unknown as Node | null

describe('isOutsideMenu (LB-224: one row menu open at a time)', () => {
  const item = box()
  const menu = box(item)
  const opener = box()
  const otherOpener = box()
  const inside = [asNode(menu), null, asNode(opener)]

  it('a press on another row’s ⋯ is outside, so the open menu closes', () => {
    expect(isOutsideMenu(asNode(otherOpener), inside)).toBe(true)
  })
  it('a press on the menu or one of its items is inside', () => {
    expect(isOutsideMenu(asNode(item), inside)).toBe(false)
    expect(isOutsideMenu(asNode(menu), inside)).toBe(false)
  })
  it('a press on its own opener is left to the opener, which toggles it', () => {
    expect(isOutsideMenu(asNode(opener), inside)).toBe(false)
  })
  it('no target is not a press outside', () => {
    expect(isOutsideMenu(null, inside)).toBe(false)
  })
})

// a stand-in window: its `blur` listener and which element has the focus
const fakeWin = () => {
  let blur: (() => void) | null = null
  const w = {
    active: 'BODY',
    blurred: 0,
    addEventListener: (_: string, f: () => void) => (blur = f),
    removeEventListener: () => (blur = null),
    document: {} as { activeElement: { tagName: string } },
    blur: () => blur?.(),
    listening: () => !!blur,
  }
  Object.defineProperty(w.document, 'activeElement', {
    get: () => ({ tagName: w.active, blur: () => ((w.active = 'BODY'), w.blurred++) }),
  })
  return w
}

describe('onPressInFrame (LB-901: a press in the Word preview closes the menu)', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('the focus moving into a frame closes it', () => {
    const w = fakeWin()
    const close = vi.fn()
    onPressInFrame(close, undefined, w as unknown as Window)
    w.active = 'IFRAME'
    w.blur()
    vi.runAllTimers()
    expect(close).toHaveBeenCalledTimes(1)
  })
  it('leaving the tab (focus not on a frame) keeps it open', () => {
    const w = fakeWin()
    const close = vi.fn()
    onPressInFrame(close, undefined, w as unknown as Window)
    w.blur()
    vi.runAllTimers()
    expect(close).not.toHaveBeenCalled()
  })
  it('after unsubscribe, nothing closes, even a blur already waiting', () => {
    const w = fakeWin()
    const close = vi.fn()
    const off = onPressInFrame(close, undefined, w as unknown as Window)
    w.active = 'IFRAME'
    w.blur()
    off()
    vi.runAllTimers()
    expect(close).not.toHaveBeenCalled()
    expect(w.listening()).toBe(false)
  })
  it('two blurs in a row close it once', () => {
    const w = fakeWin()
    const close = vi.fn()
    onPressInFrame(close, undefined, w as unknown as Window)
    w.active = 'IFRAME'
    w.blur()
    w.blur()
    vi.runAllTimers()
    expect(close).toHaveBeenCalledTimes(1)
  })
  it('a frame inside the menu is not outside', () => {
    const w = fakeWin()
    const close = vi.fn()
    onPressInFrame(close, () => true, w as unknown as Window)
    w.active = 'IFRAME'
    w.blur()
    vi.runAllTimers()
    expect(close).not.toHaveBeenCalled()
  })
  it('a frame still holding the focus as the menu opens is let go of, so a press back in it is heard', () => {
    const w = fakeWin()
    w.active = 'IFRAME'
    onPressInFrame(vi.fn(), undefined, w as unknown as Window)
    expect(w.blurred).toBe(1)
    expect(w.active).toBe('BODY')
  })
})
