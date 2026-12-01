import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

// LB-1562. The chat box sends a tagged item as `@<label>`, and its label can hold spaces ("QA test
// only - LB-1261 area-1 30183"). The copilot SDK draws a sent message's `@word` as a chip, so it
// drew "QA" as a chip and the rest as words. patches/sdk2/@unifyapps%2Fapp-builder-sdk@0.10.3.patch
// makes the sent message's renderer match the labels its `additional.mentions` names first,
// longest first. This reads the installed SDK, so it fails when the patch did not apply.

type Part = string | { kind: string; id: string; label?: string; whole?: boolean; raw: string }
type Known = { id: string; label: string }[]

const dist = join(__dirname, '../../../node_modules/@unifyapps/app-builder-sdk/dist')

function patched(): { known: (m: unknown) => Known; split: (text: string, known: Known, rest: (t: string) => Part[]) => Part[] } {
  for (const file of readdirSync(dist).filter((name) => name.endsWith('.js'))) {
    const source = readFileSync(join(dist, file), 'utf8')
    const at = source.indexOf('/* lb-known-mentions: start */')
    if (at === -1) continue
    const code = source.slice(at, source.indexOf('/* lb-known-mentions: end */'))
    return new Function(`${code}; return { known: lbKnownMentions, split: lbSplitKnown }`)()
  }
  throw new Error('the SDK patch that draws a known mention whole did not apply')
}

const { known, split } = patched()
// a stand-in for the SDK's own splitter: `@word` as a one-word mention
const rest = (t: string): Part[] =>
  t.split(/((?<!\S)@\S+)/).filter(Boolean).map((p) => (p.startsWith('@') ? { kind: 'mention', id: p.slice(1), raw: p } : p))

const LABEL = 'QA test only - LB-1261 area-1 30183'
const stored = [{ type: 'PLAYBOOK', id: 'pb-7', metadata: { name: LABEL } }]

describe('a sent message draws each tagged item as one whole chip', () => {
  it('matches the full label with spaces as one mention', () => {
    expect(split(`check @${LABEL} and tail`, known(stored), rest)).toEqual([
      'check ',
      { kind: 'mention', id: 'pb-7', label: LABEL, whole: true, raw: `@${LABEL}` },
      ' and tail',
    ])
  })

  it('takes the longest label first', () => {
    const k = known([
      { id: 'a', metadata: { name: 'NDA' } },
      { id: 'b', metadata: { name: 'NDA playbook v2' } },
    ])
    expect(split('see @NDA playbook v2 and @NDA', k, rest)).toEqual([
      'see ',
      { kind: 'mention', id: 'b', label: 'NDA playbook v2', whole: true, raw: '@NDA playbook v2' },
      ' and ',
      { kind: 'mention', id: 'a', label: 'NDA', whole: true, raw: '@NDA' },
    ])
  })

  it('reads the label the send carries too, and leaves unknown @words to the usual splitter', () => {
    const k = known([{ kind: 'playbook', id: 'p', label: 'Sales MSA' }])
    expect(split('@Sales MSA vs @other', k, rest)).toEqual([
      { kind: 'mention', id: 'p', label: 'Sales MSA', whole: true, raw: '@Sales MSA' },
      ' vs ',
      { kind: 'mention', id: 'other', raw: '@other' },
    ])
  })

  it('does not match a longer word', () => {
    const k = known([{ id: 'n', metadata: { name: 'NDA' } }])
    expect(split('see @NDAs', k, rest)).toEqual(['see ', { kind: 'mention', id: 'NDAs', raw: '@NDAs' }])
  })

  // the message in the bug: the pill sat right after a word, so the text holds "laybook@QA …"
  it('matches a known label with no space before its @, and puts a space before the chip', () => {
    const name = 'QA test only - part-2-playbooks-screens - 5'
    const k = known([{ type: 'PLAYBOOK', id: 'pb-5', metadata: { name } }])
    expect(split(`Give me sumary of this laybook@${name}`, k, rest)).toEqual([
      'Give me sumary of this laybook',
      ' ',
      { kind: 'mention', id: 'pb-5', label: name, whole: true, raw: `@${name}` },
    ])
  })

  it('draws every kind the send carries whole: playbook, template and artifact', () => {
    const k = known([
      { type: 'PLAYBOOK', id: 'p1', metadata: { name: 'NDA playbook - 2' } },
      { type: 'TEMPLATE', id: 't1', metadata: { name: 'MSA template v3' } },
      { type: 'ARTIFACT', id: 'a1', metadata: { name: 'Redline (final).docx' } },
    ])
    expect(split('use @NDA playbook - 2,@MSA template v3 and@Redline (final).docx.', k, rest)).toEqual([
      'use ',
      { kind: 'mention', id: 'p1', label: 'NDA playbook - 2', whole: true, raw: '@NDA playbook - 2' },
      ',',
      ' ',
      { kind: 'mention', id: 't1', label: 'MSA template v3', whole: true, raw: '@MSA template v3' },
      ' and',
      ' ',
      { kind: 'mention', id: 'a1', label: 'Redline (final).docx', whole: true, raw: '@Redline (final).docx' },
      '.',
    ])
  })

  it('two pills side by side are two chips with a space between', () => {
    const k = known([
      { id: 'a', metadata: { name: 'Sales MSA - 1' } },
      { id: 'b', metadata: { name: 'Vendor NDA 2' } },
    ])
    expect(split('@Sales MSA - 1@Vendor NDA 2', k, rest)).toEqual([
      { kind: 'mention', id: 'a', label: 'Sales MSA - 1', whole: true, raw: '@Sales MSA - 1' },
      ' ',
      { kind: 'mention', id: 'b', label: 'Vendor NDA 2', whole: true, raw: '@Vendor NDA 2' },
    ])
  })

  it('an @ that names no known label stays to the usual splitter, an email among them', () => {
    const k = known([{ id: 'n', metadata: { name: 'NDA' } }])
    expect(split('mail ann@acme.com about @NDA', k, rest)).toEqual([
      'mail ann@acme.com about ',
      { kind: 'mention', id: 'n', label: 'NDA', whole: true, raw: '@NDA' },
    ])
  })

  it('the message shown at send carries the tagged items, so it is whole before the server copy', () => {
    const sources = readdirSync(dist)
      .filter((name) => name.endsWith('.js'))
      .map((name) => readFileSync(join(dist, name), 'utf8'))
    expect(sources.some((s) => s.includes('mentions: Ge.referenceMentions?.length ? Ge.referenceMentions : void 0'))).toBe(true)
    expect(sources.some((s) => s.includes('...lbMentions ? { mentions: lbMentions } : void 0'))).toBe(true)
  })

  it('after a reload the stored message names its tagged items, and the renderer reads them from it', () => {
    const sources = readdirSync(dist)
      .filter((name) => name.endsWith('.js'))
      .map((name) => readFileSync(join(dist, name), 'utf8'))
    // the stored turn's `additional.mentions` (what the send's referenceMentions became) feed the splitter
    expect(sources.some((s) => s.includes('L($)?.message?.additional?.mentions, lbKnown = y(() => lbKnownMentions(lbMentions)'))).toBe(true)
    // the stored shape: { type, id, metadata: { name } }
    expect(known([{ type: 'TEMPLATE', id: 't9', metadata: { name: 'MSA - 9' } }])).toEqual([{ id: 't9', label: 'MSA - 9' }])
  })

  it('with no known labels is the usual splitter', () => {
    expect(split(`check @${LABEL}`, known(undefined), rest)).toEqual(rest(`check @${LABEL}`))
    expect(known([{ id: 'x' }, null, { id: '', label: 'y' }])).toEqual([])
  })
})
