// LB-1311: a name the person gave is kept as they gave it, never swapped for a company a lookup
// found. The behaviour lives in the words Clavia's intake-drafting skill is told: the request card
// only shows what the agent stored, so no app code decides the counterparty name. The check reads
// the changed words themselves — the skill's step 1, the book rule and its decision, and the proof
// row that is the rule's expected result — the shape app/src/word/__tests__/wordManifest.test.ts
// uses for a change whose artefact is a file rather than a screen.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = resolve(__dirname, '../../..')
const read = (p: string) => readFileSync(resolve(root, p), 'utf8')
/** one line of words, so a sentence the markdown wraps is matched whole */
const flat = (s: string) => s.replace(/\s+/g, ' ')

const SKILL = 'backend/.claude/skills/intake-drafting/SKILL.md'
const PAGE = 'prd/part-9-settings/legal-intake-settings/legal-intake-create-request.md'
const RULE = 'legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given'
const DECISION = 'dec.2026-11-30.a-name-the-person-gave-is-kept-as-given'
const PROOF = 'proof.legal-intake-a-name-no-lookup-found-is-kept-as-the-person-gave-it'

describe('a name the person gave is kept as they gave it (LB-1311)', () => {
  it("the skill's first step says a lookup's companies are only what it asks with, never the answer", () => {
    const skill = flat(read(SKILL))
    expect(skill).toContain('The companies a lookup found are only what you ask with, never the answer')
    expect(skill).toContain('when they say theirs is not one of them, store the name they gave word for word')
    expect(skill).toContain('never swap it for a company you found')
    // with no company found at all the person's name is stored just the same, and no fallback is added
    expect(skill).toContain('None is found: store the name they gave and ask for the legal name once.')
    expect(skill).not.toContain('None is found: ask for the legal name once.')
  })

  it('the book carries the rule, decided, under the engineering decision', () => {
    const page = flat(read(PAGE))
    expect(page).toContain(
      `#### ${RULE} · A name the person gave is kept as they gave it, never swapped for a company a lookup found`,
    )
    const block = page.split(`#### ${RULE}`)[1]!.split('```rule')[1]!.split('```')[0]!
    expect(block).toContain('status: decided')
    expect(block).toContain(`decision: ${DECISION}`)
    expect(block).toContain('be:.claude/skills/intake-drafting/SKILL.md "store the name they gave word for word"')
    expect(page).toContain('**shall not** match, substitute or store any company the lookup found in their place')
  })

  it("the decision is engineering's, two-way, and keeps the person's own words", () => {
    const decision = flat(read(`prd/decisions/${DECISION}.md`))
    expect(decision).toContain('decided_by: engineering (Harshal Kotti)')
    expect(decision).toContain('door: two-way')
    expect(decision).toContain(
      'chosen: the words the person gave, kept as they gave them, with no company the lookup found matched or stored in their place',
    )
    expect(decision).toContain(`changes: [${RULE}]`)
  })

  it('the proof row states the expected result the rule is judged by', () => {
    const row = flat(read('prd/proofs.md'))
      .split('\n')
      .find((l) => l.includes(`| ${PROOF} |`))
    expect(row).toBeTruthy()
    expect(row).toContain(`| ${RULE} |`)
    expect(row).toContain('| agreed |')
    expect(row).toContain('fail if: the counterparty on the card or in the row is any company the lookup found')
  })
})
