import { describe, expect, it, vi } from 'vitest'
import { rowMenuEntries } from './rowMenuEntries'

type Entry = { label?: string; stay?: boolean; run?: () => void }
const flush = () => new Promise((r) => setTimeout(r, 0))

describe('rowMenuEntries', () => {
  const copy = (ok: boolean) => ({ label: 'Copy Link', done: 'Copied', onSelect: () => Promise.resolve(ok) })
  const download = { label: 'Download', onSelect: () => {} }

  it('keeps the menu open for an item with done, and closes it for the rest', () => {
    const [c, d] = rowMenuEntries([copy(true), download], 'row', null, () => {}) as Entry[]
    expect(c).toMatchObject({ label: 'Copy Link', stay: true })
    expect(d).toMatchObject({ label: 'Download', stay: false })
  })
  it('says done once the item ran, and not when it answered false', async () => {
    const onRan = vi.fn()
    ;(rowMenuEntries([copy(true)], 'row', null, onRan)[0] as Entry).run!()
    await flush()
    expect(onRan).toHaveBeenCalledWith('Copy Link')
    const refused = vi.fn()
    ;(rowMenuEntries([copy(false)], 'row', null, refused)[0] as Entry).run!()
    await flush()
    expect(refused).not.toHaveBeenCalled()
  })
  it('shows done in the item place while it is the one that ran', () => {
    expect(rowMenuEntries([copy(true)], 'row', 'Copy Link', () => {})[0]).toMatchObject({ label: 'Copied', stay: true })
    expect(rowMenuEntries([copy(true)], 'row', null, () => {})[0]).toMatchObject({ label: 'Copy Link' })
  })
})
