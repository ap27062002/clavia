// @vitest-environment happy-dom
// The Ask Clavia tab on the Google Doc (LB-1077): the Word pane's Ask screen, with the Google
// document tools handed to its copilot while the tab is mounted, as the request document does.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import type { AskPlace } from '@/ask/AskScreen'
import { DocumentHostProvider } from '@/documentHost/context'
import { CLIENT_TOOL_EVENTS } from '@/documentHost/web/clientTools'

import { sampleDoc } from '../../dev/fakeDocs'
import { googleDocsHostFrom } from '../../googleDocsHost'

let place: AskPlace | undefined
vi.mock('@/ask/AskScreen', () => ({
  default: ({ place: given }: { place: AskPlace }) => {
    place = given
    return createElement('p', null, 'Ask')
  },
}))

const { default: GoogleAsk, GOOGLE_CHAT_SOURCE } = await import('../GoogleAsk')

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

let root: Root
let container: HTMLElement
const sent: { type: string; detail: { copilotId?: string; data: unknown } }[] = []
const listen = (event: Event) => sent.push({ type: event.type, detail: (event as CustomEvent).detail })

async function settle() {
  for (let i = 0; i < 5; i++) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
  }
}

const say = (type: string, copilotId: string, data?: unknown) =>
  window.dispatchEvent(new CustomEvent(type, { detail: { source: 'unifyapps', type, copilotId, data } }))

beforeEach(() => {
  place = undefined
  sent.length = 0
  window.addEventListener(CLIENT_TOOL_EVENTS.register, listen)
  window.addEventListener(CLIENT_TOOL_EVENTS.result, listen)
  window.addEventListener(CLIENT_TOOL_EVENTS.contextResult, listen)
  container = document.createElement('div')
  document.body.appendChild(container)
  root = createRoot(container)
})

afterEach(() => {
  act(() => root.unmount())
  container.remove()
  window.removeEventListener(CLIENT_TOOL_EVENTS.register, listen)
  window.removeEventListener(CLIENT_TOOL_EVENTS.result, listen)
  window.removeEventListener(CLIENT_TOOL_EVENTS.contextResult, listen)
})

async function mount() {
  const doc = sampleDoc()
  const transport = doc.transport()
  const host = googleDocsHostFrom(transport)
  await act(async () => {
    root.render(createElement(DocumentHostProvider, { host }, createElement(GoogleAsk, { transport })))
  })
  await settle()
  return doc
}

describe('the Ask Clavia tab on the Google Doc', () => {
  it('opens Ask on the Google Doc’s own place: its tag, its url, and a Google Docs prompt naming it', async () => {
    await mount()
    expect(place?.chatSource).toBe(GOOGLE_CHAT_SOURCE)
    expect(place?.chatFor).toMatch(/^https:\/\/docs\.google\.com\/document\/d\/.+\/edit$/)
    const context = place?.context() ?? ''
    expect(context).toContain('Google Docs')
    expect(context).toContain('"Northwind NDA"')
    expect(context).toContain('suggestion')
    expect(context).not.toContain('{{')
  })

  it('hands the copilot the Google tools while mounted, and answers its calls from the Google Doc', async () => {
    await mount()
    const knock = sent.find((event) => event.type === CLIENT_TOOL_EVENTS.register)
    const names = (knock!.detail.data as { tools: { name: string; description: string }[] }).tools
    expect(names.map((tool) => tool.name)).toEqual(['get_doc_overview', 'get_doc_selection', 'read_doc_section', 'search_doc_text', 'propose_doc_edits', 'verify_doc'])
    // word.js's context channel is offered, as its register says
    expect((knock!.detail.data as { context?: boolean }).context).toBe(true)
    expect(names.find((tool) => tool.name === 'propose_doc_edits')?.description).toContain('Google Docs suggestion')

    say(CLIENT_TOOL_EVENTS.ready, 'copilot-1')
    say(CLIENT_TOOL_EVENTS.invoke, 'copilot-1', { toolCallId: 'call-1', name: 'get_doc_overview', input: {} })
    await settle()
    const result = sent.find((event) => event.type === CLIENT_TOOL_EVENTS.result)
    const answer = JSON.parse((result!.detail.data as { content: { text: string }[] }).content[0].text)
    expect(answer.success).toBe(true)
    expect(answer.result.title).toBe('Northwind NDA')
  })

  it('answers a turn’s context request with the Google Doc’s blocks, and the person’s words last', async () => {
    await mount()
    say(CLIENT_TOOL_EVENTS.ready, 'copilot-1')
    say(CLIENT_TOOL_EVENTS.context, 'copilot-1', { requestId: 'turn-1', userText: 'Is the term ok?' })
    await settle()
    const reply = sent.find((event) => event.type === CLIENT_TOOL_EVENTS.contextResult)
    const data = reply!.detail.data as { requestId: string; isError: boolean; blocks: { type: string; text: string }[] }
    expect(data.requestId).toBe('turn-1')
    expect(data.isError).toBe(false)
    expect(data.blocks[0].text).toMatch(/^<doc_state>/)
    expect(data.blocks[0].text).toContain('"Northwind NDA"')
    expect(data.blocks[1].text).toMatch(/^<user_selection>/)
    expect(data.blocks[data.blocks.length - 1].text).toBe('Is the term ok?')
  })

  it('stops answering once the tab is gone', async () => {
    await mount()
    say(CLIENT_TOOL_EVENTS.ready, 'copilot-1')
    act(() => root.unmount())
    root = createRoot(container)
    say(CLIENT_TOOL_EVENTS.invoke, 'copilot-1', { toolCallId: 'call-2', name: 'get_doc_overview', input: {} })
    await settle()
    expect(sent.some((event) => event.type === CLIENT_TOOL_EVENTS.result)).toBe(false)
  })
})

describe('the context a new chat starts with', () => {
  it('takes a title holding "$&" or "{{today}}" as it is', async () => {
    const { googleDocsContext } = await import('../GoogleAsk')
    const context = googleDocsContext('Deal $& {{today}} NDA')
    expect(context).toContain("Deal $& {{today}} NDA")
    expect(context).not.toContain('{{title}}')
  })
})
