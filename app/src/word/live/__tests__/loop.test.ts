import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { WordAddinComment, WordAddinSyncInput, WordAddinSyncResult } from '@/data/automationTypes'
import { createLiveSync, versionOf, type LiveSyncState, type WordPort } from '../loop'
import type { AddinEdit, CommentOp } from '../protocol'

// The loop on a made-up Word and a scripted automation: when it calls, in what order, one at a time.

function fakeWord() {
  const port = {
    text: 'Hello',
    comments: [] as WordAddinComment[] | null,
    written: [] as AddinEdit[],
    made: [] as CommentOp[],
    writeAnswer: 'written' as 'written' | 'skipped',
    onEdit: undefined as (() => void) | undefined,
    readText: vi.fn(async () => port.text),
    readFile: vi.fn(async () => btoa(port.text)),
    readComments: vi.fn(async () => port.comments && port.comments.map((c) => ({ ...c }))),
    writeEdit: vi.fn(async (edit: AddinEdit) => {
      port.written.push(edit)
      if (port.writeAnswer === 'written') port.text += ' +page'
      return port.writeAnswer
    }),
    applyCommentOps: vi.fn(async (ops: CommentOp[]) => {
      port.made.push(...ops)
      if (port.comments) port.comments = port.comments.map((c) => ({ ...c, resolved: true }))
      return ops.length
    }),
    watchEdits: vi.fn(async (onEdit: () => void) => {
      port.onEdit = onEdit
      return () => (port.onEdit = undefined)
    }),
  }
  return port satisfies WordPort
}

type Answer = WordAddinSyncResult | ((input: WordAddinSyncInput) => WordAddinSyncResult)

function automation(script: Partial<Record<WordAddinSyncInput['op'], Answer[]>> = {}) {
  const calls: WordAddinSyncInput[] = []
  let inFlight = 0
  let most = 0
  const defaults: Record<WordAddinSyncInput['op'], WordAddinSyncResult> = {
    find: { ok: true, documentId: 'e_doc', readOnly: false },
    apply: { ok: true, action: 'merged' },
    changes: { ok: true, edits: [], inStep: true },
    comments: { ok: true, ops: [] },
  }
  const call = vi.fn(async (input: WordAddinSyncInput) => {
    calls.push(input)
    inFlight++
    most = Math.max(most, inFlight)
    await new Promise((r) => setTimeout(r, 100))
    inFlight--
    const next = script[input.op]?.shift()
    return typeof next === 'function' ? next(input) : (next ?? defaults[input.op])
  })
  return { call, calls, ops: () => calls.map((c) => c.op + (c.op === 'apply' && c.comments ? '+c' : '')), most: () => most }
}

const edit: Record<string, unknown> = {
  kind: 'replace',
  wordWas: ['Hello'],
  after: null,
  before: null,
  paragraphs: [{ style: 'Normal', runs: [{ t: 'Hi', mark: 'ins' }] }],
}

describe('the add-in’s live sync loop', () => {
  let shown = true
  beforeEach(() => {
    vi.useFakeTimers()
    shown = true
  })
  afterEach(() => vi.useRealTimers())

  const start = (port: ReturnType<typeof fakeWord>, auto: ReturnType<typeof automation>, url = 'https://contoso.sharepoint.com/sites/legal/Clavia/RQ-1 NDA.docx') => {
    const states: LiveSyncState[] = []
    const loop = createLiveSync({ port, call: auto.call, url, visible: () => shown, onState: (s) => states.push(s) })
    void loop.start()
    return { loop, states }
  }

  it('finds the document by Word’s address, then sends Word’s file once', async () => {
    const port = fakeWord()
    port.comments = null
    const auto = automation()
    const { loop } = start(port, auto)
    await vi.advanceTimersByTimeAsync(500)
    expect(auto.calls[0]).toEqual({ op: 'find', url: 'https://contoso.sharepoint.com/sites/legal/Clavia/RQ-1 NDA.docx' })
    expect(auto.calls[1]).toEqual({ op: 'apply', documentId: 'e_doc', fileB64: btoa('Hello') })
    loop.stop()
  })

  it('stops for good on a file that is not a Clavia document, or one that is read only', async () => {
    for (const found of [{ ok: false, error: 'this Word file is not a document of yours in Clavia' }, { ok: true, documentId: 'e_doc', readOnly: true }]) {
      const port = fakeWord()
      const auto = automation({ find: [found] })
      const { states } = start(port, auto)
      await vi.advanceTimersByTimeAsync(10_000)
      expect(auto.ops()).toEqual(['find'])
      expect(states.at(-1)?.k).toBe('off')
    }
  })

  it('a Word edit is sent ~1 s after it settles', async () => {
    const port = fakeWord()
    port.comments = null
    const auto = automation()
    const { loop } = start(port, auto)
    await vi.advanceTimersByTimeAsync(300)
    port.text = 'Hello there'
    port.onEdit!()
    await vi.advanceTimersByTimeAsync(500)
    port.onEdit!()
    await vi.advanceTimersByTimeAsync(900)
    expect(auto.ops()).toEqual(['find', 'apply'])
    await vi.advanceTimersByTimeAsync(300)
    expect(auto.calls.at(-1)).toEqual({ op: 'apply', documentId: 'e_doc', fileB64: btoa('Hello there') })
    loop.stop()
  })

  it('a busy apply is sent again after ~1 s', async () => {
    const port = fakeWord()
    port.comments = null
    const auto = automation({ apply: [{ ok: false, busy: true }, { ok: false, busy: true }] })
    const { loop } = start(port, auto)
    // find and the first apply take 100 ms each, then a 1 s wait
    await vi.advanceTimersByTimeAsync(1300)
    expect(auto.ops()).toEqual(['find', 'apply', 'apply'])
    await vi.advanceTimersByTimeAsync(1100)
    expect(auto.ops()).toEqual(['find', 'apply', 'apply', 'apply'])
    loop.stop()
  })

  it('still busy after every try: the pane says so and backs off', async () => {
    const port = fakeWord()
    port.comments = null
    const auto = automation({ apply: Array.from({ length: 10 }, () => ({ ok: false, busy: true })) })
    const { loop, states } = start(port, auto)
    // find, then 10 tries of 100 ms and a 1 s wait each
    await vi.advanceTimersByTimeAsync(11_200)
    expect(auto.ops().filter((op) => op === 'apply')).toHaveLength(10)
    expect(states.at(-1)?.k).toBe('trouble')
    loop.stop()
  })

  it('every 2 s asks for the page’s changes, writes them, then sends Word’s file', async () => {
    const port = fakeWord()
    port.comments = null
    const auto = automation({ changes: [{ ok: true, edits: [edit] }] })
    const { loop } = start(port, auto)
    await vi.advanceTimersByTimeAsync(2500)
    expect(port.written).toHaveLength(1)
    expect(auto.ops()).toEqual(['find', 'apply', 'changes', 'apply'])
    expect(auto.calls.at(-1)).toMatchObject({ op: 'apply', fileB64: btoa('Hello +page') })
    loop.stop()
  })

  it('a skipped edit (cursor in it) sends nothing; the next poll asks again', async () => {
    const port = fakeWord()
    port.comments = null
    port.writeAnswer = 'skipped'
    const auto = automation({ changes: [{ ok: true, edits: [edit] }, { ok: true, edits: [edit] }] })
    const { loop } = start(port, auto)
    await vi.advanceTimersByTimeAsync(4500)
    expect(auto.ops()).toEqual(['find', 'apply', 'changes', 'changes'])
    expect(port.written).toHaveLength(2)
    loop.stop()
  })

  it('with Word untouched, an edit is written even where the cursor rests (not typing)', async () => {
    const port = fakeWord()
    port.comments = null
    const auto = automation({ changes: [{ ok: true, edits: [edit] }] })
    const { loop } = start(port, auto)
    await vi.advanceTimersByTimeAsync(2500)
    expect(port.writeEdit).toHaveBeenCalledWith(expect.anything(), { typing: false })
    loop.stop()
  })

  it('while Word is typed into, the edit is written as typing; ~2 s after the typing stops, not', async () => {
    const port = fakeWord()
    port.comments = null
    const auto = automation({
      changes: [
        { ok: true, edits: [edit] },
        { ok: true, edits: [edit] },
      ],
    })
    const { loop } = start(port, auto)
    await vi.advanceTimersByTimeAsync(500)
    // Word typed into just before the first poll: its file goes, then the poll after writes as typing
    port.text = 'Hello there'
    port.onEdit?.()
    port.writeAnswer = 'skipped'
    await vi.advanceTimersByTimeAsync(3000)
    expect(port.writeEdit).toHaveBeenNthCalledWith(1, expect.anything(), { typing: true })
    port.writeAnswer = 'written'
    await vi.advanceTimersByTimeAsync(2500)
    expect(port.writeEdit).toHaveBeenLastCalledWith(expect.anything(), { typing: false })
    loop.stop()
  })

  it('needApply: Word’s file goes first', async () => {
    const port = fakeWord()
    port.comments = null
    const auto = automation({ changes: [{ ok: true, needApply: true, edits: [] }] })
    const { loop } = start(port, auto)
    await vi.advanceTimersByTimeAsync(2300)
    expect(auto.ops()).toEqual(['find', 'apply', 'changes', 'apply'])
    loop.stop()
  })

  it('a Word edit waiting is sent before the page’s changes are asked for', async () => {
    const port = fakeWord()
    port.comments = null
    const auto = automation()
    const { loop } = start(port, auto)
    await vi.advanceTimersByTimeAsync(300)
    // typed where Word gives no paragraph event: the poll's text check finds it
    port.text = 'Hello, typed'
    await vi.advanceTimersByTimeAsync(2000)
    expect(auto.ops()).toEqual(['find', 'apply', 'apply'])
    loop.stop()
  })

  it('comments: changed in Word are sent with the file; else the page’s comment changes are made', async () => {
    const port = fakeWord()
    port.comments = [{ id: '1', author: 'Dev', text: 'Why?', quote: 'Hello', resolved: false, replies: [] }]
    const auto = automation({ comments: [{ ok: true, ops: [{ op: 'resolve', id: '1' }] }] })
    const { loop } = start(port, auto)
    // first poll: Word's comments were never sent
    await vi.advanceTimersByTimeAsync(2400)
    expect(auto.ops()).toEqual(['find', 'apply', 'changes', 'apply+c'])
    // second poll: unchanged, so the page is asked, its resolve is made, and the file goes again
    await vi.advanceTimersByTimeAsync(2600)
    expect(auto.ops()).toEqual(['find', 'apply', 'changes', 'apply+c', 'changes', 'comments', 'apply+c'])
    expect(auto.calls[5]).toEqual({ op: 'comments', documentId: 'e_doc', word: [expect.objectContaining({ id: '1', resolved: false })] })
    expect(port.made).toEqual([{ op: 'resolve', id: '1' }])
    // third poll: in step
    await vi.advanceTimersByTimeAsync(2600)
    expect(auto.ops().slice(7)).toEqual(['changes', 'comments'])
    loop.stop()
  })

  it('one call in flight at a time, whatever comes in meanwhile', async () => {
    const port = fakeWord()
    const auto = automation({ changes: [{ ok: true, edits: [edit] }] })
    const { loop } = start(port, auto)
    for (let i = 0; i < 40; i++) {
      port.text += '.'
      port.onEdit?.()
      await vi.advanceTimersByTimeAsync(250)
    }
    expect(auto.most()).toBe(1)
    loop.stop()
  })

  it('a hidden pane makes no calls, and catches up when shown', async () => {
    const port = fakeWord()
    port.comments = null
    const auto = automation()
    const { loop } = start(port, auto)
    await vi.advanceTimersByTimeAsync(300)
    shown = false
    const before = auto.calls.length
    await vi.advanceTimersByTimeAsync(10_000)
    expect(auto.calls.length).toBe(before)
    shown = true
    loop.wake()
    await vi.advanceTimersByTimeAsync(300)
    expect(auto.calls.length).toBeGreaterThan(before)
    loop.stop()
  })

  it('a failed poll waits longer, and says so', async () => {
    const port = fakeWord()
    port.comments = null
    const auto = automation({ changes: [{ ok: false, error: 'down' }, { ok: false, error: 'down' }] })
    const { loop, states } = start(port, auto)
    await vi.advanceTimersByTimeAsync(2300)
    expect(states.at(-1)).toEqual({ k: 'trouble', why: 'down' })
    // the next try is 4 s later, not 2
    await vi.advanceTimersByTimeAsync(2500)
    expect(auto.ops().filter((o) => o === 'changes')).toHaveLength(1)
    await vi.advanceTimersByTimeAsync(2000)
    expect(auto.ops().filter((o) => o === 'changes')).toHaveLength(2)
    loop.stop()
  })

  it('the add-in’s own write does not count as a Word edit', async () => {
    const port = fakeWord()
    port.comments = null
    port.writeEdit.mockImplementation(async (e: AddinEdit) => {
      port.written.push(e)
      port.text += ' +page'
      port.onEdit?.()
      return 'written'
    })
    const auto = automation({ changes: [{ ok: true, edits: [edit] }] })
    const { loop } = start(port, auto)
    await vi.advanceTimersByTimeAsync(3500)
    expect(auto.ops()).toEqual(['find', 'apply', 'changes', 'apply'])
    loop.stop()
  })
})

// LB-561: each version opens as its own working Word file
// (legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file), and its session
// is editorFile.versions["<n>"]. `find` names the version of the open file; every later call says it,
// so with v1 and v2 both open in Word, v1's file never lands in v2's session (or the reverse).
describe('the version the open Word file is (LB-561)', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  const run = (found: WordAddinSyncResult, extra: Parameters<typeof automation>[0] = {}) => {
    const port = fakeWord()
    port.comments = [{ id: '1', author: 'Dev', text: 'Why?', quote: 'Hello', resolved: false, replies: [] }]
    const auto = automation({ find: [found], comments: [{ ok: true, ops: [{ op: 'resolve', id: '1' }] }], ...extra })
    const states: LiveSyncState[] = []
    const loop = createLiveSync({ port, call: auto.call, url: 'https://contoso.sharepoint.com/sites/legal/Clavia/RQ-1 NDA v1.docx', visible: () => true, onState: (s) => states.push(s) })
    void loop.start()
    return { port, auto, loop, states }
  }

  it('sends the version find gave on every apply, changes and comments', async () => {
    const { auto, loop, states } = run({ ok: true, documentId: 'e_doc', readOnly: false, version: 1 })
    await vi.advanceTimersByTimeAsync(5000)
    expect(auto.ops()).toEqual(['find', 'apply', 'changes', 'apply+c', 'changes', 'comments', 'apply+c'])
    expect(auto.calls[0]).toEqual({ op: 'find', url: 'https://contoso.sharepoint.com/sites/legal/Clavia/RQ-1 NDA v1.docx' })
    expect(auto.calls[1]).toEqual({ op: 'apply', documentId: 'e_doc', fileB64: btoa('Hello'), version: 1 })
    expect(auto.calls[2]).toEqual({ op: 'changes', documentId: 'e_doc', version: 1 })
    expect(auto.calls[3]).toEqual({ op: 'apply', documentId: 'e_doc', fileB64: btoa('Hello'), comments: true, version: 1 })
    expect(auto.calls[5]).toEqual({ op: 'comments', documentId: 'e_doc', word: [expect.objectContaining({ id: '1' })], version: 1 })
    expect(auto.calls.slice(1).every((c) => 'version' in c && c.version === 1)).toBe(true)
    expect(states.at(-1)).toEqual({ k: 'live', documentId: 'e_doc', version: 1 })
    loop.stop()
  })

  it('a needApply apply and a Word edit’s apply say the version too', async () => {
    const { port, auto, loop } = run({ ok: true, documentId: 'e_doc', readOnly: false, version: 2 }, { changes: [{ ok: true, needApply: true, edits: [] }] })
    await vi.advanceTimersByTimeAsync(2400)
    expect(auto.ops().slice(0, 4)).toEqual(['find', 'apply', 'changes', 'apply'])
    expect(auto.calls[3]).toEqual({ op: 'apply', documentId: 'e_doc', fileB64: btoa('Hello'), version: 2 })
    port.text = 'Hello there'
    port.onEdit!()
    await vi.advanceTimersByTimeAsync(3000)
    const applies = auto.calls.filter((c) => c.op === 'apply')
    expect(applies.some((c) => c.op === 'apply' && c.fileB64 === btoa('Hello there'))).toBe(true)
    expect(applies.every((c) => c.op === 'apply' && c.version === 2)).toBe(true)
    loop.stop()
  })

  it('find names no version: none is sent, so the automation keeps its default; nothing is guessed', async () => {
    for (const version of [undefined, 0, -1, 1.5, Number.NaN]) {
      const { auto, loop } = run({ ok: true, documentId: 'e_doc', readOnly: false, ...(version === undefined ? {} : { version }) })
      await vi.advanceTimersByTimeAsync(5000)
      expect(auto.ops()).toEqual(['find', 'apply', 'changes', 'apply+c', 'changes', 'comments', 'apply+c'])
      for (const c of auto.calls) expect(c).not.toHaveProperty('version')
      loop.stop()
    }
  })

  it('two Word files of one document, v1 and v2: each pane sends only its own version', async () => {
    const one = run({ ok: true, documentId: 'e_doc', readOnly: false, version: 1 })
    const two = run({ ok: true, documentId: 'e_doc', readOnly: false, version: 2 })
    await vi.advanceTimersByTimeAsync(5000)
    expect(one.auto.calls.slice(1).map((c) => ('version' in c ? c.version : undefined))).toEqual(Array(6).fill(1))
    expect(two.auto.calls.slice(1).map((c) => ('version' in c ? c.version : undefined))).toEqual(Array(6).fill(2))
    one.loop.stop()
    two.loop.stop()
  })

  it('versionOf takes a stored version number only', () => {
    expect(versionOf({ version: 3 })).toBe(3)
    expect(versionOf({ version: '2' })).toBe(2)
    expect(versionOf({})).toBeUndefined()
    expect(versionOf({ version: 0 })).toBeUndefined()
    expect(versionOf({ version: '' })).toBeUndefined()
    expect(versionOf({ version: 'v1' })).toBeUndefined()
    expect(versionOf({ version: null })).toBeUndefined()
    expect(versionOf({ version: 2.5 })).toBeUndefined()
  })
})
