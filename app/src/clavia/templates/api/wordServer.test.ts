// Download on the server (LB-1552): a template the server knows is downloaded through Legal Template | Word
// {op:'download', key}, then POST /api/file/signed-url {fileDetails: data.file}, as the wiring guide's row says. The
// server and the file service are faked here only, in the guide's reply shapes; no app file reads a mock flag.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import type { Template } from '@/clavia/data/templates'
import { setLatency } from '@/clavia/templates/api/_shared'
import { NO_FILE, downloadTemplate, refusalWords } from '@/clavia/templates/api/word'
import { LEGAL_TEMPLATE_WORD } from '@/data/callables'
import { FILE_FAILED, FILE_NOT_ALLOWED } from '@/data/signedFile'
import { bindTemplateCalls } from '@/data/templateCall'

vi.mock('sonner', () => ({ toast: Object.assign(vi.fn(), { dismiss: vi.fn() }) }))
vi.mock('@/clavia/templates/api/word', async (real) => ({ ...(await real<typeof import('@/clavia/templates/api/word')>()), saveFile: vi.fn() }))

const ID = 'e_6b0c1'
const KEY = 'tpl-6b0c9f'
const FILE = { name: 'Server NDA.docx', source: 'enc-123', sourceType: 'S3', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }
const DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
/** the page's origin: the tenant, as when deployed (the tests run in node, which has no location) */
const PAGE = 'https://tenant.example'

type Answer = { ok: boolean; code?: string; error?: string; data?: unknown }
let wordAnswer: Answer
let wordCalls: { id: string; p: Record<string, unknown> }[]
let written: number
let removed: number
let fetchCalls: { url: string; init?: RequestInit }[]
let signedUrlAnswer: { status: number; body: unknown }
let fileAnswer: { status: number; type: string }

function serverRow(): Template {
  return {
    id: ID,
    serverKey: KEY,
    name: 'Server NDA',
    status: 'published',
    type: 'mutual_nda',
    language: 'English',
    jurisdiction: '',
    placeholderStyle: 'square',
    fields: [],
    blocks: [{ p: 'The stand-in’s words, never sent for a server template.' }],
    description: '',
    owner: '518514',
    createdOn: new Date(0).toISOString(),
    lastUpdated: new Date(0).toISOString(),
    sharedWith: [],
    versions: [],
  }
}

beforeEach(() => {
  setLatency(0)
  useTemplateStore.getState().reset()
  wordCalls = []
  written = 0
  removed = 0
  fetchCalls = []
  wordAnswer = { ok: true, data: { fileName: 'Server NDA.docx', file: FILE, layout: 'upload', which: 'published', version: 2 } }
  signedUrlAnswer = { status: 200, body: { url: '/api/file/download/enc-123?preview=false' } }
  fileAnswer = { status: 200, type: DOCX }
  bindTemplateCalls({
    send: async (request) => {
      const r = request as { id: string; inputs: { parameters: Record<string, unknown> } }
      const { __internals__: _, ...p } = r.inputs.parameters
      wordCalls.push({ id: r.id, p })
      return { response: wordAnswer }
    },
    written: () => void written++,
    removed: () => void removed++,
  })
  vi.stubGlobal('location', { origin: PAGE })
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init?: RequestInit) => {
      fetchCalls.push({ url, init })
      if (url.endsWith('/api/file/signed-url'))
        return new Response(JSON.stringify(signedUrlAnswer.body), { status: signedUrlAnswer.status, headers: { 'Content-Type': 'application/json' } })
      return new Response(new Blob(['PK…docx'], { type: fileAnswer.type }), { status: fileAnswer.status })
    }),
  )
})
afterEach(() => {
  bindTemplateCalls(null)
  vi.unstubAllGlobals()
})

describe('LB-1552 Download of a server template: Word download, then the signed URL (the wiring guide’s row)', () => {
  it('a list row: Word {op:"download", key} goes to LEGAL_TEMPLATE_WORD; the file comes through POST /api/file/signed-url {fileDetails: data.file}', async () => {
    const got = await downloadTemplate(ID, KEY)
    expect(wordCalls).toEqual([{ id: LEGAL_TEMPLATE_WORD.id, p: { op: 'download', key: KEY } }])
    expect(fetchCalls[0]!.url).toMatch(/\/api\/file\/signed-url$/)
    expect(fetchCalls[0]!.init?.method).toBe('POST')
    expect(JSON.parse(String(fetchCalls[0]!.init?.body))).toEqual({ fileDetails: FILE })
    // the answered path is the platform's: fetched with the session
    expect(fetchCalls[1]!.url).toBe(`${PAGE}/api/file/download/enc-123?preview=false`)
    expect(fetchCalls[1]!.init?.credentials).not.toBe('omit')
    expect(got).toMatchObject({ fileName: 'Server NDA.docx', layout: 'upload', which: 'published', version: 2 })
    expect(got.blob.type).toBe(DOCX)
  })

  it('a page: the row a server read wrote is downloaded by its key, never from the stand-in’s blocks; nothing is written', async () => {
    useTemplateStore.getState().add(serverRow())
    const got = await downloadTemplate(ID)
    expect(wordCalls.map((c) => c.p)).toEqual([{ op: 'download', key: KEY }])
    expect(got.fileName).toBe('Server NDA.docx')
    // legal-template.download.r.a-docx-with-placeholders-in-the-style: store nothing, write nothing
    expect(written).toBe(0)
    expect(useTemplateStore.getState().activity.filter((a) => a.templateId === ID)).toEqual([])
  })

  it('layout "plain" (no uploaded file) is handed over the same way; a server name not ending in .docx gets it', async () => {
    wordAnswer = { ok: true, data: { fileName: 'Server NDA', file: FILE, layout: 'plain', which: 'draft' } }
    const got = await downloadTemplate(ID, KEY)
    expect(got).toMatchObject({ fileName: 'Server NDA.docx', layout: 'plain', which: 'draft' })
    // a dot in the name is not an extension: "Mutual.NDA" is saved as "Mutual.NDA.docx"
    wordAnswer = { ok: true, data: { fileName: 'Mutual.NDA', file: FILE } }
    expect((await downloadTemplate(ID, KEY)).fileName).toBe('Mutual.NDA.docx')
    wordAnswer = { ok: true, data: { fileName: 'Mutual NDA.DOCX', file: FILE } }
    expect((await downloadTemplate(ID, KEY)).fileName).toBe('Mutual NDA.DOCX')
  })

  it('an https address on another host is fetched with no cookies, no app headers and no referrer', async () => {
    signedUrlAnswer = { status: 200, body: { url: 'https://storage.example/bucket/enc-123?sig=1' } }
    await downloadTemplate(ID, KEY)
    expect(fetchCalls[1]!.url).toBe('https://storage.example/bucket/enc-123?sig=1')
    expect(fetchCalls[1]!.init?.credentials).toBe('omit')
    expect(fetchCalls[1]!.init?.headers).toBeUndefined()
    expect(fetchCalls[1]!.init?.referrerPolicy).toBe('no-referrer')
  })

  it('security: an address the URL parser reads as another host never gets the session or the app headers', async () => {
    // a string check on '/' and '//' lets these through; resolved, each is https://evil.com/x
    for (const url of ['/\\evil.com/x', '/\t/evil.com/x', '/\t\t/evil.com/x', '//evil.com/x']) {
      fetchCalls = []
      signedUrlAnswer = { status: 200, body: { url } }
      await downloadTemplate(ID, KEY)
      expect(new URL(fetchCalls[1]!.url).origin).toBe('https://evil.com')
      expect(fetchCalls[1]!.init?.credentials).toBe('omit')
      expect(fetchCalls[1]!.init?.headers).toBeUndefined()
      expect(fetchCalls[1]!.init?.referrerPolicy).toBe('no-referrer')
    }
    // an http: address on another host is refused, never fetched
    fetchCalls = []
    signedUrlAnswer = { status: 200, body: { url: 'http://storage.example/enc-123' } }
    await expect(downloadTemplate(ID, KEY)).rejects.toMatchObject({ code: 'failed', message: FILE_FAILED })
    expect(fetchCalls).toHaveLength(1)
    // the platform's own origin outside /api/file/ is refused, so no other platform path gets the session
    fetchCalls = []
    signedUrlAnswer = { status: 200, body: { url: '/api/session/get-session-token' } }
    await expect(downloadTemplate(ID, KEY)).rejects.toMatchObject({ code: 'failed' })
    expect(fetchCalls).toHaveLength(1)
    // not an http(s) address at all
    fetchCalls = []
    signedUrlAnswer = { status: 200, body: { url: 'javascript:alert(1)' } }
    await expect(downloadTemplate(ID, KEY)).rejects.toMatchObject({ code: 'failed' })
    expect(fetchCalls).toHaveLength(1)
  })

  it('the platform’s own /api/file/ path gets the session and the app’s headers, resolved on the platform’s origin', async () => {
    await downloadTemplate(ID, KEY)
    expect(fetchCalls[1]!.url).toBe(`${PAGE}/api/file/download/enc-123?preview=false`)
    expect(fetchCalls[1]!.init?.credentials).not.toBe('omit')
    expect(fetchCalls[1]!.init?.headers).toBeDefined()
  })

  it('proof.template-download-and-open-in-word-on-a-deleted-template-say-so: not_found is said in the server’s words, and the cached reads are dropped', async () => {
    wordAnswer = { ok: false, code: 'not_found', error: 'This template has been deleted.' }
    const e = await downloadTemplate(ID, KEY).catch((x: unknown) => x)
    expect(e).toMatchObject({ code: 'not-found' })
    expect(refusalWords(e)).toBe('This template has been deleted.')
    expect(removed).toBe(1)
    expect(fetchCalls).toEqual([])
  })

  it('proof.template-download-of-a-draft-nora-may-not-see-is-refused: forbidden is said in the server’s words; nothing is fetched', async () => {
    wordAnswer = { ok: false, code: 'forbidden', error: 'You do not have permission to do this.' }
    const e = await downloadTemplate(ID, KEY).catch((x: unknown) => x)
    expect(e).toMatchObject({ code: 'not-allowed' })
    expect(refusalWords(e)).toBe('You do not have permission to do this.')
    expect(removed).toBe(0)
    expect(fetchCalls).toEqual([])
  })

  it('an answer with no file says the file could not be made (the server’s why when it gives one)', async () => {
    wordAnswer = { ok: true, data: { fileName: 'Server NDA.docx' } }
    await expect(downloadTemplate(ID, KEY)).rejects.toMatchObject({ code: 'failed', message: NO_FILE })
    wordAnswer = { ok: true, data: { why: 'The template has no wording yet.' } }
    await expect(downloadTemplate(ID, KEY)).rejects.toMatchObject({ message: 'The template has no wording yet.' })
    expect(fetchCalls).toEqual([])
  })

  it('the signed-url call or the file failing is a TemplateError "failed" in readable words, with the status kept for the logs', async () => {
    signedUrlAnswer = { status: 500, body: {} }
    const e1 = await downloadTemplate(ID, KEY).catch((x: unknown) => x)
    expect(e1).toMatchObject({ code: 'failed', status: 500, step: 'signed-url' })
    expect(refusalWords(e1)).toBe(FILE_FAILED)
    // no url, and a body that is not JSON
    signedUrlAnswer = { status: 200, body: {} }
    await expect(downloadTemplate(ID, KEY)).rejects.toMatchObject({ code: 'failed', message: FILE_FAILED })
    signedUrlAnswer = { status: 200, body: '<html>gateway</html>' }
    await expect(downloadTemplate(ID, KEY)).rejects.toMatchObject({ code: 'failed', message: FILE_FAILED })
    // 401 and 403 have their own words
    for (const status of [401, 403]) {
      signedUrlAnswer = { status, body: {} }
      await expect(downloadTemplate(ID, KEY)).rejects.toMatchObject({ code: 'failed', status, message: FILE_NOT_ALLOWED })
    }
    signedUrlAnswer = { status: 200, body: { url: '/api/file/download/enc-123' } }
    fileAnswer = { status: 404, type: DOCX }
    await expect(downloadTemplate(ID, KEY)).rejects.toMatchObject({ code: 'failed', status: 404, step: 'file', message: FILE_FAILED })
    fileAnswer = { status: 403, type: DOCX }
    await expect(downloadTemplate(ID, KEY)).rejects.toMatchObject({ status: 403, message: FILE_NOT_ALLOWED })
  })

  it('the row ⋯ and the header: "Preparing <name>…" while the server builds it, then the file is saved and "Downloading <name>.docx" shows', async () => {
    const { toast } = await import('sonner')
    const { saveFile } = await import('@/clavia/templates/api/word')
    const { downloadAndSay } = await import('@/clavia/templates/page/word/downloadEntry')
    vi.mocked(toast).mockClear()
    expect(await downloadAndSay(ID, KEY, 'Server NDA')).toBe(true)
    expect(vi.mocked(toast)).toHaveBeenNthCalledWith(1, 'Preparing Server NDA…', { id: `template-download-${ID}` })
    expect(vi.mocked(toast.dismiss)).toHaveBeenCalledWith(`template-download-${ID}`)
    expect(vi.mocked(saveFile)).toHaveBeenCalledWith(expect.any(Blob), 'Server NDA.docx')
    expect(vi.mocked(toast)).toHaveBeenLastCalledWith('Downloading Server NDA.docx', { closeButton: true })
  })

  it('no double send: a second press on the same template while the first is going sends nothing; another template goes', async () => {
    const { downloadAndSay } = await import('@/clavia/templates/page/word/downloadEntry')
    const first = downloadAndSay(ID, KEY, 'Server NDA')
    const again = downloadAndSay(ID, KEY, 'Server NDA')
    const other = downloadAndSay('e_other', 'tpl-other', 'Other')
    expect(await again).toBe(false)
    expect(await first).toBe(true)
    expect(await other).toBe(true)
    expect(wordCalls.map((c) => c.p.key)).toEqual([KEY, 'tpl-other'])
    // once it has landed, the next press goes
    expect(await downloadAndSay(ID, KEY)).toBe(true)
    expect(wordCalls).toHaveLength(3)
  })

  it('the page passes the key its Read get answered: it wins over a store row that holds another key', async () => {
    useTemplateStore.getState().add({ ...serverRow(), serverKey: 'tpl-stale' })
    await downloadTemplate(ID, KEY)
    expect(wordCalls.map((c) => c.p)).toEqual([{ op: 'download', key: KEY }])
  })
})

describe('a template only the in-memory store holds keeps the stand-in download', () => {
  it('no Word call and no fetch: the browser builds the .docx as before', async () => {
    const got = await downloadTemplate('mutual-nda')
    expect(wordCalls).toEqual([])
    expect(fetchCalls).toEqual([])
    expect(got.fileName).toBe('Mutual NDA.docx')
    expect(got.layout).toBeUndefined()
  })
})
