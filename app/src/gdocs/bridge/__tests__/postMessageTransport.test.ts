// The real transport (LB-1077) over a fake sidebar page: request ids, pinned origins, timeouts
// that answer `unanswered`, Google's refusals as DocsError, and the engine end to end through it.
import { afterEach, describe, expect, it, vi } from 'vitest'

import { googleDocsHostFrom } from '../../googleDocsHost'
import { sampleDoc, TERM, TERM_NEW } from '../../dev/fakeDocs'
import { term } from '../../dev/__tests__/helpers'
import { connectToSidebar, type FrameWindow, type Timeouts } from '../postMessageTransport'
import { parseOrigins, sidebarOrigins } from '../../config'
import { CHANNEL, isSidebarOrigin } from '../protocol'
import { DocsError } from '../transport'
import { fakeFrame, SIDEBAR } from './fakeSidebar'

const INLINE = { includeTabsContent: true, suggestionsViewMode: 'SUGGESTIONS_INLINE' } as const

/** Connects with the fake sidebar's origin as the one listed origin. */
const connect = (win: FrameWindow, timeouts: Partial<Timeouts> = {}) => connectToSidebar(win, timeouts, [SIDEBAR])

afterEach(() => {
  vi.useRealTimers()
})

describe('the sidebar origin', () => {
  it('takes only the origins listed exactly, never a pattern', () => {
    const allowed = [SIDEBAR]
    expect(isSidebarOrigin(SIDEBAR, allowed)).toBe(true)
    expect(isSidebarOrigin('https://n-x1-0-script.googleusercontent.com', allowed)).toBe(false)
    expect(isSidebarOrigin('https://docs.google.com', allowed)).toBe(false)
    expect(isSidebarOrigin(`${SIDEBAR}.evil.com`, allowed)).toBe(false)
    expect(isSidebarOrigin(SIDEBAR.replace('https:', 'http:'), allowed)).toBe(false)
    expect(isSidebarOrigin(SIDEBAR, [])).toBe(false)
  })

  it('reads the list from VITE_GDOCS_SIDEBAR_ORIGINS, comma separated, empty by default', () => {
    expect(sidebarOrigins({ MODE: 'production' })).toEqual([])
    expect(sidebarOrigins({ MODE: 'test', VITE_GDOCS_SIDEBAR_ORIGINS: ` ${SIDEBAR} , https://n-b-1-script.googleusercontent.com,,` })).toEqual([
      SIDEBAR,
      'https://n-b-1-script.googleusercontent.com',
    ])
    expect(parseOrigins('http://insecure.example, https://a.example/path, *.googleusercontent.com')).toEqual([])
  })
})

describe('the postMessage transport', () => {
  it('asks for the hello, then posts every call to the origin the hello came from', async () => {
    const doc = sampleDoc()
    const frame = fakeFrame(doc.transport())
    const link = connect(frame.win)
    expect(frame.posted[0]).toEqual({ message: { channel: CHANNEL, kind: 'hello?' }, targetOrigin: '*' })
    frame.hello('tok-1')
    expect(await link.hello).toEqual({ channel: CHANNEL, kind: 'hello', token: 'tok-1' })

    const read = await link.transport.get(INLINE)
    expect(read.title).toBe('Northwind NDA')
    const call = frame.posted[1]
    expect(call.targetOrigin).toBe(SIDEBAR)
    expect(call.message).toMatchObject({ channel: CHANNEL, kind: 'call', op: 'get', args: [INLINE] })
    link.close()
  })

  it('gives each call its own id and pairs each answer with its call', async () => {
    const frame = fakeFrame(sampleDoc().transport())
    const link = connect(frame.win)
    frame.hello()
    const [first, second] = await Promise.all([link.transport.get(INLINE), link.transport.selectionText()])
    expect(first.documentId).toBe('doc-1')
    expect(second).toBe('')
    const ids = frame.posted.slice(1).map((post) => (post.message as { id: number }).id)
    expect(new Set(ids).size).toBe(2)
    link.close()
  })

  it('hears nobody but the window that framed it, from the sidebar origin', async () => {
    vi.useFakeTimers()
    const frame = fakeFrame(sampleDoc().transport())
    const link = connect(frame.win, { hello: 1000 })
    // the right origin from another window, and the parent from another origin
    frame.deliver({ channel: CHANNEL, kind: 'hello', token: 'stolen' }, SIDEBAR, {})
    frame.hello('stolen', 'https://evil.com')
    vi.advanceTimersByTime(1000)
    expect(await link.hello).toBeNull()
    link.close()
  })

  it('ignores a hello from an unlisted *-script.googleusercontent.com origin, and hears a listed one', async () => {
    vi.useFakeTimers()
    const other = 'https://n-attacker-0-script.googleusercontent.com'
    const refused = fakeFrame(sampleDoc().transport())
    const ignoring = connect(refused.win, { hello: 1000 })
    refused.hello('stolen', other)
    vi.advanceTimersByTime(1000)
    expect(await ignoring.hello).toBeNull()
    ignoring.close()

    const listed = fakeFrame(sampleDoc().transport())
    const hearing = connectToSidebar(listed.win, { hello: 1000 }, [other, SIDEBAR])
    listed.hello('tok-ok')
    expect(await hearing.hello).toEqual({ channel: CHANNEL, kind: 'hello', token: 'tok-ok' })
    hearing.close()
  })

  it('with no origin listed, refuses every hello at once (the pane shows not connected)', async () => {
    const frame = fakeFrame(sampleDoc().transport())
    const link = connectToSidebar(frame.win, {}, [])
    frame.hello('tok-1')
    expect(await link.hello).toBeNull()
    const error = (await link.transport.get(INLINE).catch((caught: unknown) => caught)) as DocsError
    expect(error.unanswered).toBe(true)
    link.close()
  })

  it('once it knows the sidebar, ignores a second sidebar origin', async () => {
    const frame = fakeFrame()
    frame.answers = false
    const link = connect(frame.win)
    frame.hello()
    await link.hello
    const pending = link.transport.selectionText()
    await Promise.resolve()
    const id = (frame.posted[1].message as { id: number }).id
    frame.deliver({ channel: CHANNEL, kind: 'reply', id, ok: true, data: 'forged' }, 'https://n-other-1-script.googleusercontent.com', frame.win.parent)
    frame.deliver({ channel: CHANNEL, kind: 'reply', id, ok: true, data: 'real' }, SIDEBAR, frame.win.parent)
    expect(await pending).toBe('real')
    link.close()
  })

  it('throws DocsError unanswered when the sidebar never says hello', async () => {
    vi.useFakeTimers()
    const frame = fakeFrame(sampleDoc().transport())
    const link = connect(frame.win, { hello: 500 })
    const read = link.transport.get(INLINE)
    vi.advanceTimersByTime(500)
    const error = await read.catch((caught: unknown) => caught)
    expect(error).toBeInstanceOf(DocsError)
    expect((error as DocsError).unanswered).toBe(true)
    link.close()
  })

  it('a call with no answer in time is unanswered, a write given longer than a read', async () => {
    vi.useFakeTimers()
    const frame = fakeFrame(sampleDoc().transport())
    frame.answers = false
    const link = connect(frame.win, { read: 100, write: 1000 })
    frame.hello()
    await link.hello
    const read = link.transport.get(INLINE).catch((caught: unknown) => caught)
    const write = link.transport.batchUpdate([]).catch((caught: unknown) => caught)
    let writeDone = false
    void write.then(() => (writeDone = true))
    await vi.advanceTimersByTimeAsync(150)
    expect(((await read) as DocsError).unanswered).toBe(true)
    expect(writeDone).toBe(false)
    await vi.advanceTimersByTimeAsync(1000)
    expect(((await write) as DocsError).unanswered).toBe(true)
    link.close()
  })

  it("hands Google's refusal on as DocsError with its HTTP status", async () => {
    const doc = sampleDoc()
    doc.failNext = { on: 'batchUpdate', error: new DocsError('Invalid requests[0]: revision', { status: 400 }) }
    const frame = fakeFrame(doc.transport())
    const link = connect(frame.win)
    frame.hello()
    const error = (await link.transport.batchUpdate([]).catch((caught: unknown) => caught)) as DocsError
    expect(error).toBeInstanceOf(DocsError)
    expect(error.status).toBe(400)
    expect(error.unanswered).toBe(false)
    link.close()
  })

  it('asks the add-on to keep and to forget the token', async () => {
    const frame = fakeFrame()
    const link = connect(frame.win)
    frame.hello()
    await link.saveToken('tok-2')
    await link.clearToken()
    expect(frame.saved).toEqual(['tok-2', null])
    link.close()
  })

  it('runs the engine end to end: apply as a suggestion, then undo it', async () => {
    const doc = sampleDoc()
    const frame = fakeFrame(doc.transport())
    const link = connect(frame.win)
    frame.hello()
    const host = googleDocsHostFrom(link.transport)
    expect(host.available).toBe(true)

    const text = await host.readText()
    expect((text.data as { text: string }).text).toContain(TERM)

    const applied = await host.apply({ clause: term(), records: {}, mode: 'tracked' })
    expect(applied.level).toBe('success')
    expect(doc.paragraphs()).toContain(TERM_NEW)
    expect(doc.pendingSuggestions().some((suggestion) => suggestion.author === doc.user)).toBe(true)

    const undone = await host.undo({ clause: term(), records: applied.records })
    expect(undone.code).toBe('reverted')
    expect(doc.paragraphs()).toContain(TERM)
    expect(doc.pendingSuggestions().every((suggestion) => suggestion.author !== doc.user)).toBe(true)
    link.close()
  })
})
