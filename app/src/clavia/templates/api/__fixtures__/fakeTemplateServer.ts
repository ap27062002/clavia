// TESTS ONLY. A fake of the Legal Template server for the editor's tests (LB-1550): Read get, Change and Doc, in
// the wiring guide's reply shapes; and the share list (LB-1588): Read shares and Manage share. Doc keeps one doc in memory and guards every replace and delete by the block's
// hash, as the doc service does (data/liveDoc.ts), and gives a replaced block a new id, as the service may.
// No app file imports this.
import { LEGAL_TEMPLATE_CHANGE, LEGAL_TEMPLATE_DOC, LEGAL_TEMPLATE_MANAGE, LEGAL_TEMPLATE_READ } from '@/data/callables'

export interface FakeBlock {
  id: string
  md: string
  type?: 'paragraph' | 'heading' | 'table'
  level?: number
}

type Params = Record<string, unknown>
type Answer = { ok: boolean; code?: string; error?: string; data?: unknown }

export interface FakeServer {
  doc: { revision: number; blocks: FakeBlock[] }
  /** every call's parameters, in order, with the automation it went to */
  calls: { to: 'read' | 'change' | 'manage' | 'doc'; p: Params }[]
  /** what Read get answers */
  get: Answer
  /**
   * The share list Read shares answers and Manage share changes: the owner first, then Editors and Commenters. null
   * answers as a server without the op does ("Unknown op: shares").
   */
  shares: { people: { userId?: string; groupId?: string; name: string; role: string }[]; sameChat: { key: string; name: string }[] } | null
  /** what each Change or Manage op answers (by op); a missing op answers ok with no data */
  change: Record<string, Answer | ((p: Params) => Answer)>
  /** a Doc answer that wins over the doc, e.g. a 423 */
  docRefusal: { ok: false; status: number; error: string } | null
  /** the doc read fails (no answer) */
  docDown: boolean
  /** the next N outline reads fail */
  outlineFails: number
  /** every op is refused with this reason (not a clash) */
  refuseWith: string | null
  send: (request: unknown) => Promise<unknown>
  /** another person changes a block: its words and so its hash */
  someoneTypes: (id: string, md: string) => void
}

export const hashOf = (b: FakeBlock) => `h:${b.md}`

export function fakeTemplateServer(blocks: FakeBlock[], revision = 40): FakeServer {
  let n = 0
  const s: FakeServer = {
    doc: { revision, blocks: blocks.map((b) => ({ type: 'paragraph', ...b })) },
    calls: [],
    get: {
      ok: false,
      code: 'not_found',
      error: 'This template has been deleted.',
    },
    shares: null,
    change: {},
    docRefusal: null,
    docDown: false,
    outlineFails: 0,
    refuseWith: null,
    someoneTypes: (id, md) => {
      const b = s.doc.blocks.find((x) => x.id === id)
      if (b) b.md = md
      s.doc.revision++
    },
    send: async (request) => {
      const r = request as { id: string; inputs: { parameters: Params } }
      const { __internals__: _, ...p } = r.inputs.parameters
      if (r.id === LEGAL_TEMPLATE_READ.id) {
        s.calls.push({ to: 'read', p })
        if (p.op === 'shares')
          return { response: s.shares ? { ok: true, data: structuredClone(s.shares) } : { ok: false, code: 'invalid', error: 'Unknown op: shares' } }
        return { response: s.get }
      }
      if (r.id === LEGAL_TEMPLATE_CHANGE.id || r.id === LEGAL_TEMPLATE_MANAGE.id) {
        s.calls.push({ to: r.id === LEGAL_TEMPLATE_CHANGE.id ? 'change' : 'manage', p })
        const a = s.change[String(p.op)]
        // Manage share on the list, as the server does, unless a test answers it otherwise
        if (!a && r.id === LEGAL_TEMPLATE_MANAGE.id && p.op === 'share' && s.shares) {
          const list = s.shares.people
          if (list[0]?.userId === p.userId) return { response: { ok: false, code: 'forbidden', error: 'The owner is always on the list.' } }
          const at = list.findIndex((x) => x.userId === p.userId)
          if (at >= 0) list.splice(at, 1)
          if (p.role !== 'none') list.push({ userId: String(p.userId), name: '', role: String(p.role) })
          return { response: { ok: true, data: {} } }
        }
        return {
          response: typeof a === 'function' ? a(p) : (a ?? { ok: true, data: {} }),
        }
      }
      if (r.id !== LEGAL_TEMPLATE_DOC.id) throw new Error(`no fake for ${r.id}`)
      s.calls.push({ to: 'doc', p })
      if (s.docDown)
        return {
          response: {
            ok: false,
            status: 502,
            error: 'The document service did not answer.',
          },
        }
      const path = String(p.path)
      const d = s.doc
      if (p.method === 'GET' && path.endsWith('/outline') && s.outlineFails > 0) {
        s.outlineFails--
        return { response: { ok: false, status: 502, error: 'The outline did not answer.' } }
      }
      if (p.method === 'GET' && path.endsWith('/outline'))
        return {
          response: {
            ok: true,
            body: {
              revision: d.revision,
              blocks: d.blocks.map((b) => ({
                id: b.id,
                type: b.type,
                level: b.level,
                text: b.md,
                hash: hashOf(b),
              })),
            },
          },
        }
      if (p.method === 'GET')
        return {
          response: {
            ok: true,
            body: {
              revision: d.revision,
              doc: {
                tabs: [
                  {
                    blocks: d.blocks.map((b) => ({ id: b.id, content: b.md })),
                  },
                ],
              },
            },
          },
        }
      if (s.docRefusal) return { response: s.docRefusal }
      const ops = ((p.body as { ops?: unknown[] })?.ops ?? []) as {
        op: string
        target?: { ids: string[] }
        with?: { content: string }
        ifHash?: string
      }[]
      if (s.refuseWith) return { response: { ok: true, body: { revision: d.revision, results: ops.map(() => ({ refused: s.refuseWith })) } } }
      const results = ops.map((op) => {
        if (op.op === 'insert') {
          const added = (op.with?.content ?? '').split('\n\n').map((md) => ({ id: `n${++n}`, md, type: 'paragraph' as const }))
          d.blocks.push(...added)
          return { ok: true, newIds: added.map((b) => b.id) }
        }
        const at = d.blocks.findIndex((b) => b.id === op.target?.ids[0])
        const b = d.blocks[at]
        if (!b) return { refused: 'not_found' }
        if (op.ifHash !== hashOf(b))
          return {
            refused: 'guard_mismatch',
            current: { id: b.id, content: b.md },
          }
        if (op.op === 'delete') {
          d.blocks.splice(at, 1)
          return { ok: true }
        }
        const parts = (op.with?.content ?? '').split('\n\n')
        const made = parts.map((md, k) => ({
          id: `n${++n}`,
          md,
          type: k === 0 ? b.type : ('paragraph' as const),
          level: k === 0 ? b.level : undefined,
        }))
        d.blocks.splice(at, 1, ...made)
        return {
          ok: true,
          newIds: made.map((x) => x.id),
          replaced: { [b.id]: made.map((x) => x.id) },
        }
      })
      d.revision++
      return {
        response: { ok: true, body: { revision: d.revision, results } },
      }
    },
  }
  return s
}
