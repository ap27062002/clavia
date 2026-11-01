import { describe, expect, it } from 'vitest'
import { isOutsideMenu } from '@/clavia/chat/menuOutside'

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
