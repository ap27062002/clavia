import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

// LB-587. The copilot orders a turn's messages by time, then groups them into replies. The SDK puts
// the steps (thought messages) that come after a reply under it as loose `intermediateThoughts`
// lines, so a turn whose answer was saved before its tool steps showed the answer, then "Let's make
// use of the tool Update Draft." below it, unfolded. patches/sdk2/@unifyapps%2Fapp-builder-sdk@0.10.3.patch
// folds every step of the turn into one collapsible "Thoughts" block above its replies, so a turn with
// two bot messages does not get a second Thoughts header either.
// This reads the grouping function out of the installed SDK and runs it, so it fails when the patch
// did not apply or a new SDK brings the old grouping back.

const dist = join(__dirname, '../../../node_modules/@unifyapps/app-builder-sdk/dist')

const Kt = { Response: 'RESPONSE', Thought: 'THOUGHT', Citation: 'CITATION' }
const wt = { User: 'Fan', Bot: 'Bot' }
const pt = { isEmptyMessage: (m: Msg) => !m.blocks?.length }


type Msg = {
  messageId: string
  messageType: string
  blocks?: unknown[]
  additional?: { internalMessageType?: string; thoughtType?: string; thoughtGroupId?: string }
}
type Group = { type: string; messages?: Msg[]; thoughts: Msg[]; intermediateThoughts?: Msg[] }
type GroupFn = (args: { messages: Msg[]; isGeneratingResponse?: boolean }) => Group[]

function groupReplies(): GroupFn {
  for (const file of readdirSync(dist).filter((name) => name.endsWith('.js'))) {
    const source = readFileSync(join(dist, file), 'utf8')
    // SDK 0.10.3's minified names: `im` adds the conclusion step, `wl` closes a reply group and `lm`
    // groups the turn; `Ge`, `et`, `Oe` and `We` are the message-type enums, the message helper and
    // the shared empty array. A new SDK renames them: find the function that reads
    // `intermediateThoughts` and update these.
    const start = source.indexOf('const im = (e) => {')
    const end = source.indexOf('}, dM = (e) =>', start)
    if (start === -1 || end === -1) continue
    const body = source.slice(start, end + 1)
    return new Function('Ge', 'et', 'Oe', 'We', `${body};\nreturn lm;`)(Kt, wt, pt, []) as GroupFn
  }
  throw new Error('the SDK no longer has the reply grouping this test reads')
}

const text = (id: string): Msg => ({ messageId: id, messageType: wt.Bot, blocks: [{ blockType: 'Typography' }] })
const user = (id: string): Msg => ({ messageId: id, messageType: wt.User, blocks: [{ blockType: 'Typography' }] })
const step = (id: string): Msg => ({ ...text(id), additional: { internalMessageType: Kt.Thought } })

const ids = (ms: Msg[] | undefined) => (ms ?? []).filter((m) => m.messageId !== 'CONCLUSION_THOUGHT_ID').map((m) => m.messageId)

describe('a turn keeps its steps in the Thoughts block above its reply (LB-587)', () => {
  const group = groupReplies()

  it('steps saved before the reply sit above it, as before', () => {
    const [ask, reply] = group({ messages: [user('u'), step('s1'), text('a')] })
    expect(ask!.messages!.map((m) => m.messageId)).toEqual(['u'])
    expect(ids(reply!.thoughts)).toEqual(['s1'])
    expect(reply!.intermediateThoughts).toBeUndefined()
  })

  it('steps saved after the reply fold into its thoughts above, not loose lines under it', () => {
    const groups = group({ messages: [user('u'), step('s0'), text('a'), step('s1'), step('s2')] })
    expect(groups).toHaveLength(2)
    expect(ids(groups[1]!.thoughts)).toEqual(['s0', 's1', 's2'])
    expect(groups[1]!.intermediateThoughts).toBeUndefined()
  })

  it('the same while the reply is still being written', () => {
    const groups = group({ messages: [user('u'), text('a'), step('s1')], isGeneratingResponse: true })
    expect(ids(groups[1]!.thoughts)).toEqual(['s1'])
    expect(groups[1]!.intermediateThoughts).toBeUndefined()
  })

  it('a turn with two replies keeps one Thoughts block, every step in it, above both', () => {
    const groups = group({ messages: [user('u'), step('s0'), text('a'), step('s1'), text('b'), step('s2')] })
    expect(groups.map((g) => ids(g.messages))).toEqual([['u'], ['a', 'b']])
    expect(ids(groups[1]!.thoughts)).toEqual(['s0', 's1', 's2'])
    expect(groups.some((g) => g.intermediateThoughts)).toBe(false)
  })

  it('steps with no reply yet stay a thoughts group of their own', () => {
    const groups = group({ messages: [user('u'), step('s1')] })
    expect(groups[1]).toMatchObject({ type: Kt.Thought })
    expect(ids(groups[1]!.thoughts)).toEqual(['s1'])
  })
})
