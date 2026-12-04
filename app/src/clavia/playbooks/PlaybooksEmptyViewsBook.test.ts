// LB-1282: the Playbooks list draws a second line under each of its four empty titles, and the
// Intake list draws a title and a line for every view. Neither set of words was in the book, so the
// book now holds them under dec.2026-11-30.playbooks-list-empty-state-second-lines. No app code
// decides these words, so the check reads the book itself, as app/src/data/intakeDraftingNameKept.test.ts
// reads a rule and its decision for a change whose artefact is not a screen.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = resolve(__dirname, '../../../..')
const read = (p: string) => readFileSync(resolve(root, p), 'utf8')
/** one line of words, so a sentence the markdown wraps is matched whole */
const flat = (s: string) => s.replace(/\s+/g, ' ')

const SCREEN = read('app/src/clavia/playbooks/PlaybooksListScreen.tsx')
const INTAKE = read('app/src/clavia/intake/IntakeListScreen.tsx')
const PLAYBOOKS_PAGE = flat(read('prd/screens/part-2-playbooks.md'))
const REQUESTS_PAGE = flat(read('prd/screens/part-4-requests.md'))
const THING_PAGE = flat(read('prd/part-2-playbooks/obj-lb-playbook/00-about.md'))
const DECISION = read('prd/decisions/dec.2026-11-30.playbooks-list-empty-state-second-lines.md')
const PROOFS = flat(read('prd/generated/proofs.md'))

const RULE = 'obj-lb-playbook.r.an-empty-playbooks-view-says-what-would-fill-it'
const LINES = [
  'Define playbooks with baselines, fallbacks, and negotiation guidelines for contract reviews',
  'Nothing is published yet. Publish a draft and reviews will start using it.',
  'No drafts. New Playbook starts one.',
  'Nothing is archived.',
]
const INTAKE_PAIRS = [
  'No open requests. Everything the business asked for is done.',
  'Nothing is with you right now.',
  'Every open request has someone on it.',
  'You are not following any request.',
  'No requests yet. The first ask from the business will show up here.',
]

describe('the empty views of the two lists say what the book says (LB-1282)', () => {
  it('the code still draws each line the book now holds', () => {
    for (const line of LINES) expect(SCREEN).toContain(line)
    for (const line of INTAKE_PAIRS) expect(INTAKE).toContain(line)
  })

  it('the book holds all four Playbooks lines word for word, on the screen and in the rule', () => {
    for (const line of LINES) {
      expect(PLAYBOOKS_PAGE).toContain(line)
      expect(THING_PAGE).toContain(line)
    }
  })

  it('the rule is decided by the engineering decision and carries an example and a source outside the code', () => {
    const block = THING_PAGE.split(`#### ${RULE}`)[1]!.split('```rule')[1]!.split('```')[0]!
    expect(block).toContain('status: decided')
    expect(block).toContain('decision: dec.2026-11-30.playbooks-list-empty-state-second-lines')
    expect(block).toContain('obj-lb-playbook.x.an-archived-view-with-nothing-in-it')
    expect(block).toContain('pm:request-2026-10-31-composer-plus-menu.md')
    expect(DECISION).toContain('id: dec.2026-11-30.playbooks-list-empty-state-second-lines')
    expect(DECISION).toContain('door: two-way')
    expect(DECISION).toContain('decided_by: engineering')
    expect(DECISION).toContain(RULE)
  })

  it("the Intake list's own titles and lines are recorded on its screen row", () => {
    const row = REQUESTS_PAGE.split('| screen.intake-list |')[1]!.split('\n')[0]!
    for (const line of INTAKE_PAIRS) expect(row).toContain(line)
    expect(row).toContain('No requests match these filters')
  })

  it('a proof row holds the four Playbooks lines, and the list’s empty state names it', () => {
    expect(PROOFS).toContain('| proof.playbook-list-empty-views-second-lines |')
    const proof = PROOFS.split('| proof.playbook-list-empty-views-second-lines |')[1]!.split('\n')[0]!
    expect(proof).toContain(RULE)
    for (const line of LINES) expect(proof).toContain(line)
    expect(PROOFS).toContain('| screen.playbooks-list-screen | empty | proof.playbook-list-empty-views-second-lines |')
  })
})