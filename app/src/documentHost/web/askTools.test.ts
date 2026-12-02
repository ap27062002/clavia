import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { ASK_TOOLS, runAskTool, toolCatalogue, type AskDocAccess } from './askTools'
import { CLIENT_NAME, CLIENT_TOOL_EVENTS, startClientTools } from './clientTools'
import type { WebDoc } from './read'
import { writableBlock } from './replace'

// LB-554: Ask Clavia's tools on a request document answer word.js's names, inputs and shapes from
// the live document, write nothing, and reach the copilot through its client-tools channel.

const block = (id: string, md: string, type = 'paragraph', level?: number) => ({ ...writableBlock(id, md, `h-${id}`), type, level })
const doc: WebDoc = {
  revision: 4,
  blocks: [
    block('b0', '# Mutual NDA', 'heading', 1),
    block('b1', '## 1. Term', 'heading', 2),
    block('b2', 'This Agreement lasts for two (2) years.'),
    block('b3', 'Either party may end it on thirty days’ notice.'),
    block('b4', '## 2. Governing Law', 'heading', 2),
    block('b5', 'This Agreement is governed by the laws of <del data-name="Priya" data-at="1">Texas</del><ins data-name="Priya" data-at="1">New York</ins>.'),
  ],
}
const access = (over: Partial<AskDocAccess> = {}): AskDocAccess => ({ title: () => 'Mutual NDA', read: async () => doc, selection: () => '', ...over })
const run = (name: string, input: Record<string, unknown> = {}, a = access()) => runAskTool(name, input, a)

describe('Ask Clavia’s document tools on a request document', () => {
  it('offers the five tools, with the same names as word.js and none that write directly', () => {
    expect(toolCatalogue().map((t) => t.name)).toEqual(['get_doc_overview', 'get_doc_selection', 'read_doc_section', 'search_doc_text', 'propose_doc_edits'])
    expect(ASK_TOOLS.some((t) => t.name === 'edit_doc_text' || t.name === 'execute_office_js')).toBe(false)
  })

  it('get_doc_overview: title, outline, full text as the page reads it, and tracked changes', async () => {
    const answer = await run('get_doc_overview')
    expect(answer.success).toBe(true)
    const r = (answer as { result: Record<string, unknown> }).result
    expect(r.title).toBe('Mutual NDA')
    expect(r.paragraphCount).toBe(6)
    expect(r.headings).toEqual([
      { index: 0, level: 1, text: 'Mutual NDA' },
      { index: 1, level: 2, text: '1. Term' },
      { index: 4, level: 2, text: '2. Governing Law' },
    ])
    expect(r.fullText).toContain('This Agreement is governed by the laws of New York.')
    expect(r.fullText).not.toContain('Texas')
    expect(r.trackedChanges).toEqual([
      { type: 'Deleted', author: 'Priya', paragraph_index: 5, text: 'Texas' },
      { type: 'Added', author: 'Priya', paragraph_index: 5, text: 'New York' },
    ])
  })

  it('get_doc_selection: the selected words and their paragraph, or a cursor', async () => {
    expect(await run('get_doc_selection')).toEqual({ success: true, result: { kind: 'cursor' } })
    const answer = await run('get_doc_selection', {}, access({ selection: () => 'two (2) years' }))
    expect(answer).toEqual({
      success: true,
      result: { kind: 'range', selectedText: 'two (2) years', paragraphCount: 1, paragraph_indices: [2], enclosingParagraphText: 'This Agreement lasts for two (2) years.' },
    })
  })

  it('read_doc_section: by heading to the next heading of its level, or by paragraph range', async () => {
    const byHeading = await run('read_doc_section', { heading: '1. Term' })
    expect(byHeading).toEqual({
      success: true,
      result: { paragraphStart: 1, paragraphEnd: 4, paragraphCount: 3, text: '[1] [Heading2] 1. Term\n[2] This Agreement lasts for two (2) years.\n[3] Either party may end it on thirty days’ notice.' },
    })
    const byRange = await run('read_doc_section', { paragraph_start: 2, paragraph_end: 3 })
    expect(byRange).toEqual({ success: true, result: { paragraphStart: 2, paragraphEnd: 3, paragraphCount: 1, text: '[2] This Agreement lasts for two (2) years.' } })
    expect((await run('read_doc_section', { heading: 'Payment' })).success).toBe(false)
    expect((await run('read_doc_section', {})).success).toBe(false)
  })

  it('read_doc_section: paragraph_start alone reads a window, not one paragraph', async () => {
    const answer = await run('read_doc_section', { paragraph_start: 2 })
    expect(answer).toEqual({
      success: true,
      result: {
        paragraphStart: 2,
        paragraphEnd: 6,
        paragraphCount: 4,
        text: '[2] This Agreement lasts for two (2) years.\n[3] Either party may end it on thirty days’ notice.\n[4] [Heading2] 2. Governing Law\n[5] This Agreement is governed by the laws of New York.',
      },
    })
  })

  it('read_doc_section: a cut-off read says how to read the rest, with both ends', async () => {
    const long = 'x'.repeat(20000)
    const big: WebDoc = { revision: 1, blocks: [0, 1, 2, 3].map((i) => block(`p${i}`, `${i} ${long}`)) }
    const answer = await run('read_doc_section', { paragraph_start: 0, paragraph_end: 4 }, access({ read: async () => big }))
    const r = (answer as { result: Record<string, unknown> }).result
    expect(r).toMatchObject({ paragraphStart: 0, paragraphEnd: 1, paragraphCount: 1 })
    expect(r.truncated).toBe('Section spans 4 paragraphs (indices 0..3); showing first 1. Call again with paragraph_start=1, paragraph_end=4 to read the rest.')
  })

  it('search_doc_text: paragraph_index and a snippet, quotes normalized, the exact case first', async () => {
    const answer = await run('search_doc_text', { query: "thirty days' notice" })
    expect(answer).toEqual({ success: true, result: { matches: [{ paragraph_index: 3, snippet: 'Either party may end it on thirty days’ notice.' }], total_matches: 1 } })
    expect((await run('search_doc_text', { query: 'a\nb' })).success).toBe(false)
  })

  // LB-819: as Word's searchAnyCase, a miss in the exact case is asked again in any case
  it('search_doc_text: a phrase in another case is found, in the same shape', async () => {
    expect(await run('search_doc_text', { query: 'GOVERNING LAW' })).toEqual({ success: true, result: { matches: [{ paragraph_index: 4, snippet: '2. Governing Law' }], total_matches: 1 } })
    expect(await run('search_doc_text', { query: 'THIRTY' })).toEqual({ success: true, result: { matches: [{ paragraph_index: 3, snippet: 'Either party may end it on thirty days’ notice.' }], total_matches: 1 } })
  })

  it('search_doc_text: an exact-case hit is not widened to other cases', async () => {
    const cased: WebDoc = { revision: 1, blocks: [block('n0', 'NOTICE'), block('n1', 'Notice is given in writing.')] }
    const answer = await run('search_doc_text', { query: 'Notice' }, access({ read: async () => cased }))
    expect(answer).toEqual({ success: true, result: { matches: [{ paragraph_index: 1, snippet: 'Notice is given in writing.' }], total_matches: 1 } })
  })

  it('search_doc_text: a phrase in no case is a miss with a message', async () => {
    const answer = await run('search_doc_text', { query: 'indemnify' })
    expect(answer).toEqual({ success: true, result: { matches: [], total_matches: 0, message: expect.stringContaining('No matches in any case') } })
  })

  it('propose_doc_edits: checks each edit against the document and writes nothing', async () => {
    let reads = 0
    const answer = await run(
      'propose_doc_edits',
      {
        edits: [
          { id: 'term-1', section: '1. Term', old_text: 'two (2) years', new_text: 'three (3) years' },
          { id: 'gone-1', old_text: 'The Supplier shall indemnify', new_text: 'x' },
        ],
      },
      access({ read: async () => (reads++, doc) }),
    )
    expect(answer.success).toBe(true)
    const r = (answer as { result: Record<string, unknown> }).result
    expect(r.pending_review).toBe(true)
    expect(r.edits).toEqual([{ id: 'term-1', section: '1. Term', old_text: 'two (2) years', new_text: 'three (3) years' }])
    expect(r.invalid_edits).toEqual([{ id: 'gone-1', error: expect.stringContaining("That wording isn't in the document any more.") }])
    expect(reads).toBe(1)
  })

  it('propose_doc_edits: every edit failing is an error the model can act on', async () => {
    const answer = await run('propose_doc_edits', { edits: [{ old_text: 'Agreement', new_text: 'Contract' }] })
    expect(answer).toEqual({ success: false, error: expect.stringContaining('more than once') })
  })

  it("answers a document it can't read, and an unknown tool, in words", async () => {
    expect((await run('get_doc_overview', {}, access({ read: async () => null }))).success).toBe(false)
    expect(await run('edit_doc_text', {})).toEqual({ success: false, error: 'There is no tool called "edit_doc_text" on this document.' })
  })
})

describe('handing the tools to the copilot', () => {
  const events: CustomEvent[] = []
  const listen = (e: Event) => events.push(e as CustomEvent)
  beforeEach(() => {
    // the copilot channel is window events; node has EventTarget and CustomEvent
    ;(globalThis as { window?: unknown }).window = new EventTarget()
    events.length = 0
    window.addEventListener(CLIENT_TOOL_EVENTS.register, listen)
    window.addEventListener(CLIENT_TOOL_EVENTS.result, listen)
  })
  afterEach(() => {
    delete (globalThis as { window?: unknown }).window
  })
  const fire = (type: string, detail: unknown) => window.dispatchEvent(new CustomEvent(type, { detail }))
  const settle = () => new Promise((r) => setTimeout(r, 0))

  it('knocks, registers with the copilot that says Ready, and answers its calls', async () => {
    const stop = startClientTools(access())
    expect(events[0].detail).toMatchObject({ source: 'unifyapps', type: CLIENT_TOOL_EVENTS.register, data: { clientName: CLIENT_NAME } })
    expect(events[0].detail.copilotId).toBeUndefined()

    fire(CLIENT_TOOL_EVENTS.ready, { source: 'unifyapps', type: CLIENT_TOOL_EVENTS.ready, copilotId: 'cp-1' })
    expect(events[1].detail).toMatchObject({ copilotId: 'cp-1', data: { clientName: 'DOC' } })
    expect(events[1].detail.data.tools.map((t: { name: string }) => t.name)).toContain('propose_doc_edits')

    fire(CLIENT_TOOL_EVENTS.invoke, { source: 'unifyapps', type: CLIENT_TOOL_EVENTS.invoke, copilotId: 'cp-1', data: { toolCallId: 't1', name: 'search_doc_text', input: { query: 'two (2)' } } })
    await settle()
    const result = events[2].detail
    expect(result).toMatchObject({ type: CLIENT_TOOL_EVENTS.result, copilotId: 'cp-1', data: { toolCallId: 't1', isError: false } })
    expect(JSON.parse(result.data.content[0].text)).toMatchObject({ success: true, result: { total_matches: 1 } })
    stop()
  })

  // LB-1077: the Google sidebar keys the cards a proposal gives by the call, so it gets the call's id
  it('hands each run the id of the call it answers', async () => {
    const seen: (string | undefined)[] = []
    const echo = { name: 'echo', description: '', inputSchema: {}, run: async (_i: unknown, _d: unknown, call?: { toolCallId?: string }) => {
      seen.push(call?.toolCallId)
      return { success: true as const, result: null }
    } }
    const stop = startClientTools(access(), [echo])
    fire(CLIENT_TOOL_EVENTS.ready, { source: 'unifyapps', copilotId: 'cp-1' })
    fire(CLIENT_TOOL_EVENTS.invoke, { source: 'unifyapps', copilotId: 'cp-1', data: { toolCallId: 'call-7', name: 'echo', input: {} } })
    await settle()
    expect(seen).toEqual(['call-7'])
    stop()
  })

  it('leaves another copilot alone, and answers a replayed call the same way', async () => {
    const stop = startClientTools(access())
    fire(CLIENT_TOOL_EVENTS.ready, { source: 'unifyapps', copilotId: 'cp-1' })
    fire(CLIENT_TOOL_EVENTS.ready, { source: 'unifyapps', copilotId: 'cp-2' })
    fire(CLIENT_TOOL_EVENTS.invoke, { source: 'unifyapps', copilotId: 'cp-2', data: { toolCallId: 'x', name: 'get_doc_overview', input: {} } })
    await settle()
    expect(events.filter((e) => e.detail.type === CLIENT_TOOL_EVENTS.result)).toHaveLength(0)
    const call = { source: 'unifyapps', copilotId: 'cp-1', data: { toolCallId: 't9', name: 'get_doc_selection', input: {} } }
    fire(CLIENT_TOOL_EVENTS.invoke, call)
    fire(CLIENT_TOOL_EVENTS.invoke, call)
    await settle()
    const results = events.filter((e) => e.detail.type === CLIENT_TOOL_EVENTS.result)
    expect(results).toHaveLength(2)
    expect(results[0].detail.data).toEqual(results[1].detail.data)
    stop()
  })

  // google-docs-add-on.ask-clavia.r.a-document-tool-that-fails-or-stalls: the watchdog's retry of
  // a call that hangs runs it once more, and the second ask's answer reaches the copilot
  it('runs a hanging call once more when it is asked again, and answers from the ask that settles', async () => {
    let reads = 0
    const hangsOnce = access({
      read: () => {
        reads += 1
        return reads === 1 ? new Promise<WebDoc>(() => undefined) : Promise.resolve(doc)
      },
    })
    const stop = startClientTools(hangsOnce)
    fire(CLIENT_TOOL_EVENTS.ready, { source: 'unifyapps', copilotId: 'cp-1' })
    const call = { source: 'unifyapps', copilotId: 'cp-1', data: { toolCallId: 'stall', name: 'get_doc_overview', input: {} } }
    fire(CLIENT_TOOL_EVENTS.invoke, call)
    await settle()
    expect(events.filter((e) => e.detail.type === CLIENT_TOOL_EVENTS.result)).toHaveLength(0)
    fire(CLIENT_TOOL_EVENTS.invoke, call)
    await settle()
    const results = events.filter((e) => e.detail.type === CLIENT_TOOL_EVENTS.result)
    expect(reads).toBe(2)
    expect(results).toHaveLength(1)
    expect(results[0].detail.data).toMatchObject({ toolCallId: 'stall', isError: false })
    // asked a third time: no third read, the settled answer again
    fire(CLIENT_TOOL_EVENTS.invoke, call)
    await settle()
    expect(reads).toBe(2)
    stop()
  })

  // word.js's context channel (LB-1077): offered only by a host that builds turn context
  it('offers no context channel without a builder: the request document registers as it did', async () => {
    window.addEventListener(CLIENT_TOOL_EVENTS.contextResult, listen)
    const stop = startClientTools(access())
    expect(events[0].detail.data.context).toBeUndefined()
    fire(CLIENT_TOOL_EVENTS.ready, { source: 'unifyapps', copilotId: 'cp-1' })
    fire(CLIENT_TOOL_EVENTS.context, { source: 'unifyapps', copilotId: 'cp-1', data: { requestId: 'r1', userText: 'hi' } })
    await settle()
    expect(events.filter((e) => e.detail.type === CLIENT_TOOL_EVENTS.contextResult)).toHaveLength(0)
    stop()
  })

  it('with a builder: says context, answers a turn’s request once per id, and a failed build as an error block', async () => {
    window.addEventListener(CLIENT_TOOL_EVENTS.contextResult, listen)
    let builds = 0
    const stop = startClientTools(access(), ASK_TOOLS, {
      context: async (userText) => {
        builds += 1
        if (userText === 'boom') throw new Error('Could not read the document')
        return ['<doc_state>\nx\n</doc_state>', userText]
      },
    })
    expect(events[0].detail.data.context).toBe(true)
    fire(CLIENT_TOOL_EVENTS.ready, { source: 'unifyapps', copilotId: 'cp-1' })
    // another copilot's request is not ours
    fire(CLIENT_TOOL_EVENTS.context, { source: 'unifyapps', copilotId: 'cp-2', data: { requestId: 'r0', userText: 'x' } })
    const request = { source: 'unifyapps', copilotId: 'cp-1', data: { requestId: 'r1', userText: 'Is the term ok?' } }
    fire(CLIENT_TOOL_EVENTS.context, request)
    fire(CLIENT_TOOL_EVENTS.context, request)
    await settle()
    const replies = events.filter((e) => e.detail.type === CLIENT_TOOL_EVENTS.contextResult)
    expect(builds).toBe(1)
    expect(replies).toHaveLength(2)
    expect(replies[0].detail).toMatchObject({ copilotId: 'cp-1', data: { requestId: 'r1', isError: false } })
    expect(replies[0].detail.data.blocks).toEqual([
      { type: 'text', text: '<doc_state>\nx\n</doc_state>' },
      { type: 'text', text: 'Is the term ok?' },
    ])
    expect(replies[1].detail.data).toEqual(replies[0].detail.data)

    fire(CLIENT_TOOL_EVENTS.context, { source: 'unifyapps', copilotId: 'cp-1', data: { requestId: 'r2', userText: 'boom' } })
    await settle()
    const failed = events.filter((e) => e.detail.type === CLIENT_TOOL_EVENTS.contextResult).pop()
    expect(failed?.detail.data).toEqual({ requestId: 'r2', isError: true, blocks: [{ type: 'text', text: 'Could not read the document' }] })
    stop()
  })
})
