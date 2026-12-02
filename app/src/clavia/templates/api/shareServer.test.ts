// LB-1714 — legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends: "a share" arriving for a
// template that is already deleted is refused, and the page that sent it reads the template again so it shows
// "This template has been deleted." The share list is Read shares, so the re-read is the dialog's own list.
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { shareOnServer } from '@/clavia/templates/api/shareServer'
import { bindTemplateCalls, type TemplateSend } from '@/data/templateCall'

type Sent = Parameters<TemplateSend>[0]
let sent: Sent[]
let written: number

const serve = (reply: (p: Record<string, unknown>) => unknown) =>
  bindTemplateCalls({
    send: async (request) => {
      sent.push(request)
      return { response: reply(request.inputs.parameters as Record<string, unknown>) }
    },
    written: () => void written++,
  })

const failure = async (p: Promise<unknown>) => {
  try {
    await p
  } catch (e) {
    return e
  }
  throw new Error('it did not fail')
}

const params = (i = 0) => {
  const { __internals__, ...rest } = sent[i]!.inputs.parameters as Record<string, unknown>
  void __internals__
  return rest
}

beforeEach(() => {
  sent = []
  written = 0
})

afterEach(() => bindTemplateCalls(null))

describe('a share on a server template (LB-1714)', () => {
  it('sends Manage share with the role, and a removal as role none', async () => {
    serve(() => ({ ok: true, data: {} }))
    await shareOnServer('e_tpl1', 'u-priya', 'editor')
    expect(params()).toEqual({ op: 'share', templateId: 'e_tpl1', userId: 'u-priya', role: 'editor' })
    await shareOnServer('e_tpl1', 'u-priya', null)
    expect(params(1)).toEqual({ op: 'share', templateId: 'e_tpl1', userId: 'u-priya', role: 'none' })
    // the dialog reads the list again once for the whole run (sharesWritten), not here
    expect(written).toBe(0)
  })

  it('legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends: a refusal for a gone template reads the page again', async () => {
    serve(() => ({ ok: false, code: 'deleted', error: 'This template has been deleted.' }))
    await failure(shareOnServer('e_tpl1', 'u-priya', 'editor'))
    expect(written).toBe(1)
  })

  it('a refusal that changed nothing reads nothing', async () => {
    serve(() => ({ ok: false, code: 'needs_chat', error: 'This template has no chat yet.' }))
    await failure(shareOnServer('e_tpl1', 'u-priya', 'editor'))
    expect(written).toBe(0)
  })
})
