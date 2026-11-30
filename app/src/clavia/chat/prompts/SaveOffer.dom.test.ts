// @vitest-environment happy-dom
// The save offer is spent (once per session, and its event) only once it is drawn under the message;
// a box replaced right after its send hands the offer to the next box
// (chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, describe, expect, it, vi } from 'vitest'

const event = vi.fn()
let answer: (show: boolean) => void = () => undefined
vi.mock('./usePromptAccess', () => ({ usePromptAccess: () => ({ allowed: true }) }))
vi.mock('./PromptEditor', () => ({ default: () => null }))
vi.mock('@/data/prompts', async (real) => ({
  ...(await real<typeof import('@/data/prompts')>()),
  promptEvent: (e: string) => event(e),
  useOfferCalls: () => ({
    check: () => new Promise<boolean>((r) => (answer = r)),
    answer: () => Promise.resolve(),
  }),
}))

const { useSaveOffer } = await import('./SaveOffer')

const TEXT = 'Review the indemnity clause in the attached MSA for the business team'
let sent: (t: string) => void = () => undefined
function Box() {
  const offer = useSaveOffer()
  sent = offer.sent
  return offer.node
}
const roots: Root[] = []
const mount = () => {
  const el = document.createElement('div')
  document.body.append(el)
  const root = createRoot(el)
  roots.push(root)
  act(() => root.render(createElement(Box)))
  return root
}
const flush = () => act(async () => new Promise((r) => setTimeout(r, 20)))

afterEach(() => {
  roots.splice(0).forEach((r) => act(() => r.unmount()))
  document.body.innerHTML = ''
})

describe('the save offer', () => {
  it('is not spent while its message is not drawn, and a replaced box hands it to the next', async () => {
    const first = mount()
    act(() => sent(TEXT))
    act(() => first.unmount())
    await act(async () => answer(true))
    expect(event).not.toHaveBeenCalled()

    mount()
    await flush()
    expect(event).not.toHaveBeenCalled()
    expect(document.querySelector('.pro')).toBeNull()

    const msg = document.createElement('div')
    msg.className = 'msg-user'
    msg.textContent = TEXT
    document.body.append(msg)
    await flush()
    expect(document.querySelector('.pro')).not.toBeNull()
    expect(event).toHaveBeenCalledTimes(1)
    expect(event).toHaveBeenCalledWith('prompt_offer_shown')
  })
})
