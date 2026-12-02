// The add-on's own shell (gdocs-addon/Code.gs and Sidebar.html, LB-1077), which Apps Script runs
// and nothing else tests. Code.gs is loaded into a node `vm` context with small fakes of the Apps
// Script services it calls; Sidebar.html's script is run with a fake frame and google.script.run.
// What is proved is the shell's guard: the page is trusted to ask, not to do anything.
//
// These check Code.gs's own logic against fakes, not how Apps Script really behaves: the fakes
// know no tables, no tabs beyond one, no images, and none of what DocumentApp's getText() really
// answers for a paragraph holding a suggestion. Those need a real Google Doc.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

import { describe, expect, it, vi } from 'vitest'

import { OPS } from '../bridge/protocol'

const read = (name: string) => readFileSync(fileURLToPath(new URL(`../../../../gdocs-addon/${name}`, import.meta.url)), 'utf8')
const CODE = read('Code.gs')
const SIDEBAR = read('Sidebar.html')

// ─── Code.gs ─────────────────────────────────────────────────────────────────

interface FakeParagraph {
  getText: () => string
  editAsText: () => { partOf: string }
}

interface Shell {
  [name: string]: unknown
  Docs: { Documents: { get: ReturnType<typeof vi.fn>; batchUpdate: ReturnType<typeof vi.fn> } }
  props: Map<string, string>
  selected: { element: unknown; from?: number; to?: number }[] | undefined
}

const paragraph = (text: string): FakeParagraph => ({ getText: () => text, editAsText: () => ({ partOf: text }) })

/** One API body paragraph, from its runs: plain words, or { text, ins | del } for a suggestion. */
type ApiRun = string | { text: string; ins?: boolean; del?: boolean }
function apiDoc(paragraphs: ApiRun[][]) {
  let at = 1
  const content = paragraphs.map((runs) => {
    const elements = [...runs, '\n'].map((run) => {
      const r = typeof run === 'string' ? { text: run } : run
      return {
        textRun: {
          content: r.text,
          ...(r.ins ? { suggestedInsertionIds: ['s.1'] } : {}),
          ...(r.del ? { suggestedDeletionIds: ['s.1'] } : {}),
        },
      }
    })
    const length = elements.reduce((sum, element) => sum + element.textRun.content.length, 0)
    const element = { startIndex: at, endIndex: at + length, paragraph: { elements } }
    at += length
    return element
  })
  return { tabs: [{ tabProperties: { tabId: 't.0' }, documentTab: { body: { content } } }] }
}

/** Code.gs in a fresh context: `body` is DocumentApp's paragraphs, `api` what the Docs service reads. */
function loadShell({ body = [] as string[], api = apiDoc([]) as unknown } = {}): Shell {
  const props = new Map<string, string>()
  let shell = { props } as Shell
  const appParagraphs = body.map(paragraph)
  const document = {
    getId: () => 'doc-1',
    getBody: () => ({ getParagraphs: () => appParagraphs }),
    newRange: () => {
      const parts: { element: unknown; from?: number; to?: number }[] = []
      const builder = {
        addElement: (element: unknown, from?: number, to?: number) => {
          parts.push({ element, ...(from !== undefined ? { from, to } : {}) })
          return builder
        },
        build: () => parts,
      }
      return builder
    },
    setSelection: (parts: Shell['selected']) => {
      shell.selected = parts
    },
    getSelection: () => null,
  }
  const context = vm.createContext({
    DocumentApp: { getActiveDocument: () => document, getUi: () => ({}) },
    Docs: {
      Documents: {
        get: vi.fn(() => api),
        batchUpdate: vi.fn(() => ({ replies: [] })),
      },
    },
    PropertiesService: {
      getUserProperties: () => ({
        getProperty: (key: string) => props.get(key) ?? null,
        setProperty: (key: string, value: string) => props.set(key, value),
        deleteProperty: (key: string) => props.delete(key),
      }),
    },
    HtmlService: { createTemplateFromFile: () => ({ evaluate: () => ({ setTitle: () => ({}) }) }) },
  })
  vm.runInContext(CODE, context)
  shell = Object.assign(context, shell) as unknown as Shell
  return shell
}

const call = (shell: Shell, name: string, ...args: unknown[]) => (shell[name] as (...a: unknown[]) => unknown)(...args)

/** What a refusal says, as Sidebar.html reads it: the error's message is JSON { status, message }. */
function refusal(run: () => unknown): { status: number; message: string } {
  try {
    run()
  } catch (error) {
    return JSON.parse((error as Error).message) as { status: number; message: string }
  }
  throw new Error('expected a refusal')
}

const insert = { insertText: { location: { index: 1 }, text: 'x' } }

describe('Code.gs, the add-on’s server side', () => {
  it('names the same server functions as the app’s protocol', () => {
    const shell = loadShell()
    for (const name of Object.values(OPS)) expect(typeof shell[name]).toBe('function')
  })

  it('refuse_ throws JSON { status, message }', () => {
    const shell = loadShell()
    expect(refusal(() => call(shell, 'refuse_', 418, 'no tea'))).toEqual({ status: 418, message: 'no tea' })
  })

  it('docs_ passes a Google failure on with its details.code, and one with none as 500', () => {
    const shell = loadShell()
    const google = Object.assign(new Error('raw'), { details: { code: 403, message: 'The caller does not have permission' } })
    expect(refusal(() => call(shell, 'docs_', () => { throw google }))).toEqual({ status: 403, message: 'The caller does not have permission' })
    expect(refusal(() => call(shell, 'docs_', () => { throw new Error('boom') }))).toEqual({ status: 500, message: 'boom' })
    expect(call(shell, 'docs_', () => 'fine')).toBe('fine')
  })

  it('batchUpdate takes only the review’s own request kinds', () => {
    const shell = loadShell()
    for (const request of [{ replaceAllText: {} }, { deleteTab: {} }, { insertText: {}, deleteContentRange: {} }, {}, null]) {
      expect(refusal(() => call(shell, 'claviaBatchUpdate', [request]))).toEqual(expect.objectContaining({ status: 400 }))
    }
    expect(shell.Docs.Documents.batchUpdate).not.toHaveBeenCalled()
    call(shell, 'claviaBatchUpdate', [insert, { acceptSuggestion: { suggestionId: 's' } }])
    expect(shell.Docs.Documents.batchUpdate).toHaveBeenCalledWith({ requests: [insert, { acceptSuggestion: { suggestionId: 's' } }] }, 'doc-1')
  })

  it('batchUpdate holds 1 to 200 requests, and nothing else', () => {
    const shell = loadShell()
    expect(refusal(() => call(shell, 'claviaBatchUpdate', []))).toEqual(expect.objectContaining({ status: 400 }))
    expect(refusal(() => call(shell, 'claviaBatchUpdate', 'insertText'))).toEqual(expect.objectContaining({ status: 400 }))
    expect(refusal(() => call(shell, 'claviaBatchUpdate', Array(201).fill(insert)))).toEqual(
      expect.objectContaining({ status: 400, message: 'A write must hold 1 to 200 requests' }),
    )
    expect(shell.Docs.Documents.batchUpdate).not.toHaveBeenCalled()
    call(shell, 'claviaBatchUpdate', Array(200).fill(insert))
    expect(shell.Docs.Documents.batchUpdate).toHaveBeenCalledTimes(1)
  })

  it('writeControl keeps only SUGGEST and a string requiredRevisionId', () => {
    const shell = loadShell()
    const sent = () => shell.Docs.Documents.batchUpdate.mock.lastCall?.[0] as { writeControl?: unknown }
    call(shell, 'claviaBatchUpdate', [insert], { writeMode: 'SUGGEST', requiredRevisionId: 'r1', targetRevisionId: 'x', extra: 1 })
    expect(sent().writeControl).toEqual({ writeMode: 'SUGGEST', requiredRevisionId: 'r1' })
    call(shell, 'claviaBatchUpdate', [insert], { writeMode: 'EDIT', requiredRevisionId: 7 })
    expect(sent()).not.toHaveProperty('writeControl')
    call(shell, 'claviaBatchUpdate', [insert])
    expect(sent()).not.toHaveProperty('writeControl')
  })

  it('claviaGet passes only the known view options', () => {
    const shell = loadShell()
    call(shell, 'claviaGet', { includeTabsContent: true, suggestionsViewMode: 'SUGGESTIONS_INLINE', fields: 'x', commentsViewMode: 'COMMENTS_VIEW_MODE_INCLUDED' })
    expect(shell.Docs.Documents.get).toHaveBeenLastCalledWith('doc-1', {
      includeTabsContent: true,
      suggestionsViewMode: 'SUGGESTIONS_INLINE',
      commentsViewMode: 'COMMENTS_VIEW_MODE_INCLUDED',
    })
    call(shell, 'claviaGet', undefined)
    expect(shell.Docs.Documents.get).toHaveBeenLastCalledWith('doc-1', {})
  })

  it('claviaSaveToken keeps a string token of at most 8000 characters, and nothing else', () => {
    const shell = loadShell()
    for (const token of [undefined, null, 42, { token: 'x' }, '', 'x'.repeat(8001)]) {
      expect(refusal(() => call(shell, 'claviaSaveToken', token))).toEqual({ status: 400, message: 'Not a token' })
    }
    expect(shell.props.size).toBe(0)
    call(shell, 'claviaSaveToken', 'x'.repeat(8000))
    expect(call(shell, 'claviaToken')).toBe('x'.repeat(8000))
    call(shell, 'claviaClearToken')
    expect(call(shell, 'claviaToken')).toBeNull()
  })
})

describe('Code.gs, Go to’s selection', () => {
  const TERM = 'The term is two years.'

  it('selects part of a paragraph whose words match exactly', () => {
    const shell = loadShell({ body: ['Title', TERM], api: apiDoc([['Title'], [TERM]]) })
    // 'Title\n' is 1..7; the term's 'term' is 11..15
    call(shell, 'claviaSelect', { startIndex: 11, endIndex: 15, tabId: null })
    expect(shell.selected).toEqual([{ element: { partOf: TERM }, from: 4, to: 7 }])
  })

  it('refuses a header’s or a footer’s range, never selecting body words at its indexes', () => {
    const shell = loadShell({ body: [TERM], api: apiDoc([[TERM]]) })
    expect(refusal(() => call(shell, 'claviaSelect', { startIndex: 1, endIndex: 5, segmentId: 'kix.header' }))).toEqual(
      expect.objectContaining({ status: 400 }),
    )
    expect(shell.selected).toBeUndefined()
  })

  it('finds a paragraph the other side redlined, whichever words DocumentApp reads, and selects it whole', () => {
    const api = apiDoc([['The term is ', { text: 'two', del: true }, { text: 'three', ins: true }, ' years.']])
    // reading the inline words exactly, the API's offsets hold: only the part asked for
    const inline = loadShell({ body: ['The term is twothree years.'], api })
    call(inline, 'claviaSelect', { startIndex: 1, endIndex: 5 })
    expect(inline.selected).toEqual([{ element: { partOf: 'The term is twothree years.' }, from: 0, to: 3 }])
    for (const reads of ['The term is two years.', 'The term is three years.', 'The term  is three years. ']) {
      const shell = loadShell({ body: [reads], api })
      call(shell, 'claviaSelect', { startIndex: 1, endIndex: 5 })
      expect(shell.selected).toEqual([{ element: expect.objectContaining({ getText: expect.any(Function) }) }])
    }
  })

  it('refuses a redlined paragraph found only far from where the API has it', () => {
    const api = apiDoc([['The term is ', { text: 'two', del: true }, { text: 'three', ins: true }, ' years.']])
    const far = loadShell({ body: ['a', 'b', 'c', 'd', 'The term is three years.'], api })
    expect(refusal(() => call(far, 'claviaSelect', { startIndex: 1, endIndex: 5 }))).toEqual(
      expect.objectContaining({ status: 404, message: expect.stringContaining('not where it was') }),
    )
    expect(far.selected).toBeUndefined()
  })

  it('refuses a paragraph whose words are not there, or are there twice as near', () => {
    const missing = loadShell({ body: ['Something else.'], api: apiDoc([[TERM]]) })
    expect(refusal(() => call(missing, 'claviaSelect', { startIndex: 1, endIndex: 5 }))).toEqual(expect.objectContaining({ status: 404 }))
    // the API's paragraph 1 sits between two DocumentApp paragraphs that both read as it
    const twice = loadShell({ body: [TERM, 'Other', TERM], api: apiDoc([['Other'], [TERM], ['Other']]) })
    expect(refusal(() => call(twice, 'claviaSelect', { startIndex: 8, endIndex: 12 }))).toEqual(expect.objectContaining({ status: 409 }))
    expect(twice.selected).toBeUndefined()
  })

  it('matchParagraph_: exact first, then squashed readings; null for none', () => {
    const shell = loadShell()
    const variants = { inline: 'a  b', original: 'a b', accepted: 'a c' }
    expect(call(shell, 'matchParagraph_', ['x', 'a  b', 'a b'], variants, 2)).toEqual({ index: 1, exact: true })
    expect(call(shell, 'matchParagraph_', ['x', 'a c'], variants, 0)).toEqual({ index: 1, exact: false })
    expect(call(shell, 'matchParagraph_', ['x', 'y'], variants, 0)).toBeNull()
    // a loose match is trusted within 3 paragraphs of the API's place, never further off
    expect(call(shell, 'matchParagraph_', ['x', 'x', 'x', 'x', 'a c'], variants, 1)).toEqual({ index: 4, exact: false })
    expect(call(shell, 'matchParagraph_', ['x', 'x', 'x', 'x', 'x', 'a c'], variants, 1)).toBeNull()
    // an exact match is not held to it: its words are the API's own
    expect(call(shell, 'matchParagraph_', ['x', 'x', 'x', 'x', 'x', 'a  b'], variants, 0)).toEqual({ index: 5, exact: true })
    // an empty paragraph has no words to tell apart: the first nearest, never 'ambiguous'
    expect(call(shell, 'matchParagraph_', ['', 'x', ''], { inline: '', original: '', accepted: '' }, 1)).toEqual({ index: 0, exact: true })
  })
})

// ─── Sidebar.html ────────────────────────────────────────────────────────────

const APP = 'https://app.example'

function loadSidebar() {
  const script = SIDEBAR.slice(SIDEBAR.lastIndexOf('<script>') + '<script>'.length, SIDEBAR.lastIndexOf('</script>'))
  const posted: unknown[] = []
  const contentWindow = { postMessage: (message: unknown, origin: string) => posted.push({ message, origin }) }
  const frame = { src: `${APP}/login?returnTo=%2Fgdocs`, contentWindow, addEventListener: () => undefined }
  const listeners: ((event: unknown) => void)[] = []
  const win = { addEventListener: (_kind: string, listener: (event: unknown) => void) => listeners.push(listener) }
  const ran: { fn: string; args: unknown[] }[] = []
  let fail: unknown
  const run = new Proxy({}, {
    get: (_target, name: string) => {
      if (name === 'withSuccessHandler' || name === 'withFailureHandler') {
        return (handler: (value: unknown) => void) => {
          if (name === 'withFailureHandler') failHandler = handler
          return run
        }
      }
      return (...args: unknown[]) => {
        ran.push({ fn: name, args })
        if (fail !== undefined) failHandler?.(fail)
      }
    },
  })
  let failHandler: ((value: unknown) => void) | undefined
  new Function('window', 'document', 'google', 'URL', script)(win, { getElementById: () => frame }, { script: { run } }, URL)
  const message = (data: unknown, from: { source?: unknown; origin?: string } = {}) => {
    for (const listener of listeners) listener({ source: from.source ?? contentWindow, origin: from.origin ?? APP, data })
  }
  return { ran, posted, message, failWith: (error: unknown) => (fail = error), other: {} }
}

const callMessage = (op: string, args?: unknown) => ({ channel: 'clavia-gdocs', kind: 'call', id: 1, op, args })

describe('Sidebar.html, the relay', () => {
  it('relays the same ops as the app’s protocol, to the same server functions', () => {
    const block = /var OPS = \{([^}]*)\}/.exec(SIDEBAR)?.[1] ?? ''
    const ops = Object.fromEntries([...block.matchAll(/(\w+): '(\w+)'/g)].map((match) => [match[1], match[2]]))
    expect(ops).toEqual(OPS)
  })

  it('relays a known op with its args', () => {
    const sidebar = loadSidebar()
    sidebar.message(callMessage('batchUpdate', [[insert], { writeMode: 'SUGGEST' }]))
    expect(sidebar.ran).toEqual([{ fn: 'claviaBatchUpdate', args: [[insert], { writeMode: 'SUGGEST' }] }])
  })

  it('relays nothing for an unknown op, args that are not a list, another channel, origin or frame', () => {
    const sidebar = loadSidebar()
    sidebar.message(callMessage('eval', ['1']))
    sidebar.message(callMessage('constructor'))
    sidebar.message(callMessage('toString'))
    sidebar.message(callMessage('get', { includeTabsContent: true }))
    sidebar.message({ ...callMessage('get', []), channel: 'other' })
    sidebar.message(callMessage('get', []), { origin: 'https://evil.example' })
    sidebar.message(callMessage('get', []), { source: sidebar.other })
    expect(sidebar.ran).toEqual([])
  })

  it('passes a Code.gs refusal on as the reply’s status and error, to the app’s origin only', () => {
    const sidebar = loadSidebar()
    sidebar.failWith(new Error('Exception: {"status":403,"message":"read only"}'))
    sidebar.message(callMessage('batchUpdate', [[insert]]))
    expect(sidebar.posted).toEqual([
      { message: { channel: 'clavia-gdocs', kind: 'reply', id: 1, ok: false, error: 'read only', status: 403 }, origin: APP },
    ])
  })
})
