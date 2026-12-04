// LB-2124: Versions ▸ marks the version on show, the newest one while no older version is open
import { describe, expect, it } from 'vitest'
import { shownVersion } from '@/clavia/templates/page/versions/versionsEntries'

describe('shownVersion', () => {
  it('is the newest version while no older one is open', () => {
    expect(shownVersion(undefined, 6)).toBe(6)
  })
  it('is the version picked while an older one is open', () => {
    expect(shownVersion(3, 6)).toBe(3)
  })
  it('is none while the list holds no version yet', () => {
    expect(shownVersion(undefined, undefined)).toBeUndefined()
  })
})
