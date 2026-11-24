// @vitest-environment happy-dom
// The connect popup posts its answer with target origin `*`, so only OUR popup's message, on the
// app's own origin, is taken (screen.deployments; backend note, step 4). Another window posting the
// same shape is ignored, and a channel message naming another app is too.
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CONNECTION_CREATED_EVENT_TYPE, OAUTH_CHANNEL } from '@/data/ownConnection'
import { listenForConnection } from './connectPopup'

const created = (id: string, extra: Record<string, unknown> = {}) => ({
  type: CONNECTION_CREATED_EVENT_TYPE,
  connection: { id, name: 'Clavia Slack', ...extra },
})
const post = (data: unknown, source: unknown, origin = window.location.origin) =>
  window.dispatchEvent(new MessageEvent('message', { data, source: source as MessageEventSource, origin }))
const popupWindow = () => ({ closed: false, close: vi.fn() }) as unknown as Window

let stop: () => void = () => {}
afterEach(() => stop())

describe('listenForConnection', () => {
  it('ignores a message whose source is not the popup, and takes the popup’s own', () => {
    const popup = popupWindow()
    const stranger = { closed: false } as unknown as Window
    const onMade = vi.fn()
    stop = listenForConnection(popup, onMade)

    post(created('evil'), stranger)
    post(created('evil'), null)
    expect(onMade).not.toHaveBeenCalled()

    post({ type: 'something-else' }, popup)
    expect(onMade).not.toHaveBeenCalled()

    post(created('c1'), popup)
    expect(onMade).toHaveBeenCalledWith({ id: 'c1', name: 'Clavia Slack' })
    expect(popup.close).toHaveBeenCalled()

    // heard once: a second message after it is not a second connect
    post(created('c2'), popup)
    expect(onMade).toHaveBeenCalledTimes(1)
  })

  it('ignores the popup’s message from another origin', () => {
    const popup = popupWindow()
    const onMade = vi.fn()
    stop = listenForConnection(popup, onMade)
    post(created('evil'), popup, 'https://evil.example.com')
    expect(onMade).not.toHaveBeenCalled()
    post(created('c1'), popup)
    expect(onMade).toHaveBeenCalledTimes(1)
  })

  it('takes no window message when there is no popup', () => {
    const onMade = vi.fn()
    stop = listenForConnection(null, onMade)
    post(created('c1'), null)
    post(created('c1'), window)
    expect(onMade).not.toHaveBeenCalled()
  })

  it('a channel message for another app is ignored; one for ours, or naming no app, is taken', async () => {
    const onMade = vi.fn()
    const sender = new BroadcastChannel(OAUTH_CHANNEL)
    try {
      stop = listenForConnection(popupWindow(), onMade, () => {}, 'slack')
      sender.postMessage(created('other', { appName: 'gmail' }))
      await new Promise((r) => setTimeout(r, 20))
      expect(onMade).not.toHaveBeenCalled()
      sender.postMessage(created('mine', { appName: 'slack' }))
      await vi.waitFor(() => expect(onMade).toHaveBeenCalledWith({ id: 'mine', name: 'Clavia Slack' }))
      stop()

      const onMade2 = vi.fn()
      stop = listenForConnection(popupWindow(), onMade2, () => {}, 'slack')
      sender.postMessage(created('plain'))
      await vi.waitFor(() => expect(onMade2).toHaveBeenCalledWith({ id: 'plain', name: 'Clavia Slack' }))
    } finally {
      sender.close()
    }
  })

  it('a channel message after the listening stopped is not taken', async () => {
    const onMade = vi.fn()
    const sender = new BroadcastChannel(OAUTH_CHANNEL)
    try {
      listenForConnection(popupWindow(), onMade, () => {}, 'slack')()
      sender.postMessage(created('late'))
      await new Promise((r) => setTimeout(r, 20))
      expect(onMade).not.toHaveBeenCalled()
    } finally {
      sender.close()
    }
  })
})
