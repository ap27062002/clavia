import { afterEach, describe, expect, it, vi } from 'vitest'
import { keepTitle } from '@/clavia/chat/keepTitle'

// tests run in node: a document and a MutationObserver just big enough for keepTitle
type Watcher = { fire: () => void; on: boolean }
const watchers: Watcher[] = []
class FakeObserver {
  private w: Watcher
  constructor(cb: () => void) {
    this.w = { fire: cb, on: false }
    watchers.push(this.w)
  }
  observe() {
    this.w.on = true
  }
  disconnect() {
    this.w.on = false
  }
}
const write = (doc: { title: string }, title: string) => {
  doc.title = title
  watchers.filter((w) => w.on).forEach((w) => w.fire())
}

afterEach(() => {
  vi.unstubAllGlobals()
  watchers.length = 0
})

// PB-21: the copilot's page renderer set the tab to "Homepage" once the chat started
describe('the tab title while a chat is open', () => {
  it('puts the app title back when something else writes it, and stops when asked', () => {
    vi.stubGlobal('MutationObserver', FakeObserver)
    const doc = { title: 'Clavia Legal App', head: {} }
    const stop = keepTitle(doc as unknown as Document, 'Clavia Legal App')
    write(doc, 'Homepage')
    expect(doc.title).toBe('Clavia Legal App')
    stop()
    write(doc, 'Homepage')
    expect(doc.title).toBe('Homepage')
  })

  it('does nothing with no title to keep', () => {
    vi.stubGlobal('MutationObserver', FakeObserver)
    const doc = { title: 'Homepage', head: {} }
    keepTitle(doc as unknown as Document, '')
    expect(doc.title).toBe('Homepage')
    expect(watchers).toHaveLength(0)
  })
})
