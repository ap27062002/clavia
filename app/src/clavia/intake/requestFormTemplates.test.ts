// LB-1580, LB-1554: the request form offers the templates Legal Intake | List Templates answers, by the key
// Create Request reads. The send is a fake: no tenant is called.
import { describe, expect, it } from 'vitest'
import { TemplateError } from '@/clavia/templates/api/_shared'
import { templateRetry } from '@/data/templateCall'
import {
  LIST_TEMPLATES,
  NO_LIST,
  choicesOnTheForm,
  listTemplatesRequest,
  listedOf,
  offerLine,
  offerStateOf,
  offeredOf,
  readOffered,
  type ListedTemplate,
} from './requestFormTemplates'

const tpl = (p: Partial<ListedTemplate>): ListedTemplate => ({ key: 'tpl-1', title: 'Mutual NDA', kind: 'nda', version: 1, requestType: 'NDA', ...p })

describe('what the form asks for (Legal Intake | List Templates)', () => {
  it('names the List Templates platform_automation row', () => {
    expect(LIST_TEMPLATES).toBe('LEGAL_INTAKE_LIST_TEMPLATES')
  })

  it('calls the automation the row names, through the callables app, synchronously, with no input', () => {
    expect(listTemplatesRequest('auto-1')).toEqual({
      context: { appName: 'callables', resourceName: 'callables_call_automation' },
      inputs: { automationId: 'auto-1', synchronous: true, parameters: {} },
    })
  })
})

describe("reading List Templates' answer", () => {
  it('the templates at response.templates', () => {
    expect(listedOf({ response: { templates: [tpl({ key: 'a' }), tpl({ key: 'b' })] } }).map((t) => t.key)).toEqual(['a', 'b'])
  })

  it('an answer with no templates is an empty library, and a row that is not an object is dropped', () => {
    expect(listedOf({ response: { templates: [] } })).toEqual([])
    expect(listedOf({ response: {} })).toEqual([])
    expect(listedOf({ response: { templates: [null, 'x', tpl({ key: 'a' })] } }).map((t) => t.key)).toEqual(['a'])
  })

  it('an envelope with no answer in it fails the read, never an empty library', () => {
    for (const envelope of [undefined, null, '', {}, { response: '' }]) expect(() => listedOf(envelope)).toThrow(NO_LIST)
  })

  it("a refusal fails the read with the server's words, and is not tried again", () => {
    let failure: unknown
    try {
      listedOf({ response: { ok: false, error: 'You may not read the templates.' } })
    } catch (e) {
      failure = e
    }
    expect(failure).toBeInstanceOf(TemplateError)
    expect((failure as Error).message).toBe('You may not read the templates.')
    expect(templateRetry(0, failure)).toBe(false)
    expect(() => listedOf({ response: { ok: false } })).toThrow(NO_LIST)
  })

  it('a read with no answer is tried once more', () => {
    let failure: unknown
    try {
      listedOf({})
    } catch (e) {
      failure = e
    }
    expect(templateRetry(0, failure)).toBe(true)
    expect(templateRetry(1, failure)).toBe(false)
  })
})

describe('what the form offers', () => {
  it("each template once, by its key — the id Create Request finds a template by — in the server's order", () => {
    const offered = offeredOf([
      tpl({ key: 'tpl-b', title: 'Mutual NDA' }),
      tpl({ key: 'tpl-a', title: 'Vendor MSA', type: 'msa' }),
      tpl({ key: 'tpl-b', title: 'Mutual NDA' }),
    ])
    expect(offered.map((t) => t.id)).toEqual(['tpl-b', 'tpl-a'])
    expect(offered[1]).toEqual({ id: 'tpl-a', name: 'Vendor MSA', typeName: 'Master Services Agreement' })
  })

  it('the six stored before the library, with no type, language or jurisdiction, are offered by their request type', () => {
    expect(offeredOf([{ key: 'std-nda', title: 'Standard NDA', requestType: 'NDA' }])).toEqual([{ id: 'std-nda', name: 'Standard NDA', typeName: 'NDA' }])
  })

  it('never a row with no key', () => {
    expect(offeredOf([tpl({ key: '' }), tpl({ key: undefined }), tpl({ key: '  ' }), tpl({ key: 'p' })]).map((t) => t.id)).toEqual(['p'])
  })

  it('a row with no title is named as the Templates list names it', () => {
    expect(offeredOf([tpl({ title: '' })])[0]!.name).toBe('Untitled template')
  })
})

describe('one read of List Templates', () => {
  it('sends the one call and offers what it answers', async () => {
    const sent: unknown[] = []
    const offered = await readOffered('auto-1', async (request) => {
      sent.push(request)
      return { response: { templates: [tpl({ key: 'tpl-a', title: 'Vendor MSA' }), { key: 'std-nda', title: 'Standard NDA', requestType: 'NDA' }] } }
    })
    expect(sent).toEqual([listTemplatesRequest('auto-1')])
    expect(offered.map((t) => t.name)).toEqual(['Vendor MSA', 'Standard NDA'])
  })

  it('offers none when the library has none Published', async () => {
    await expect(readOffered('auto-1', async () => ({ response: { templates: [] } }))).resolves.toEqual([])
  })

  it('a failed call fails the whole offer', async () => {
    await expect(readOffered('auto-1', async () => Promise.reject(new Error('502')))).rejects.toThrow('502')
  })
})

describe('the choices on the form', () => {
  const offered = offeredOf([tpl({ key: 'tpl-a', title: 'Vendor MSA' }), tpl({ key: 'tpl-b', title: 'Mutual NDA' })])

  it('a choice still offered stays; one archived or deleted since is gone, by the name it had when picked', () => {
    const { live, gone } = choicesOnTheForm(['tpl-a', 'tpl-c'], offered, { 'tpl-a': 'Vendor MSA', 'tpl-c': 'SaaS MSA' })
    expect(live.map((t) => t.id)).toEqual(['tpl-a'])
    expect(gone).toEqual([{ id: 'tpl-c', name: 'SaaS MSA' }])
  })

  it('a gone one with no name kept is still named', () => {
    expect(choicesOnTheForm(['tpl-z'], offered, {}).gone).toEqual([{ id: 'tpl-z', name: 'A template' }])
  })
})

describe('the Our templates tile', () => {
  const s = { read: false, readFailed: false, rowFailed: false, noAutomation: false }

  it('loads while the row or the templates are read, and is ready once the templates are in', () => {
    expect(offerStateOf(s)).toBe('loading')
    expect(offerStateOf({ ...s, read: true })).toBe('ready')
  })

  it('fails when the read fails, when the row cannot be read, or when the row names no automation', () => {
    expect(offerStateOf({ ...s, readFailed: true })).toBe('failed')
    expect(offerStateOf({ ...s, rowFailed: true })).toBe('failed')
    expect(offerStateOf({ ...s, noAutomation: true })).toBe('failed')
  })

  it('says the read is out, that it failed, or how many it can offer', () => {
    expect(offerLine('loading', 0)).toBe('Loading templates…')
    expect(offerLine('failed', 0)).toBe('The templates could not be loaded')
    expect(offerLine('ready', 3)).toBe('3 approved, ready to fill')
    expect(offerLine('ready', 0)).toBe('0 approved, ready to fill')
  })
})
