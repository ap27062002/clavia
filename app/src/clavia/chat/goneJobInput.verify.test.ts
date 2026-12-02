// @vitest-environment node
// Verify tier for LB-1187: "a redline whose playbook was put away before Send says so and runs
// nothing" (chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs,
// q.chat-thread-a-job-input-is-gone). The job is ours: no-code-yet, so no app file changes and the
// expected result lives in the book alone: the rule, its example, its proof row and the answered
// question are what this file reads and asserts. LB_PRD_DIR points a red run at another copy of prd/
// (used once, against origin/main).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const PRD = process.env.LB_PRD_DIR ?? join(__dirname, '../../../../prd')
const ABOUT = 'part-1-chat/chat-thread/00-about.md'
const PAGE = 'part-1-chat/chat-thread/redline-against-a-playbook.md'
const PROOFS = 'generated/proofs.md'
const DECISION = 'decisions/dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs.md'

const ACTION = 'chat-thread.redline-against-a-playbook'
const RULE = 'chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs'
const EXAMPLE = 'chat-thread.redline-against-a-playbook.x.the-playbook-was-put-away-before-send'
const CASE = 'chat-thread.redline-against-a-playbook.k.deleted-link'
const PROOF = 'proof.a-redline-whose-playbook-was-put-away-before-send-says-so-and-runs-nothing'
const QUESTION = 'q.chat-thread-a-job-input-is-gone'
const DEC = 'dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs'
const ANSWER =
  'the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another'

const read = (page: string) => readFileSync(join(PRD, page), 'utf8')
const flat = (text: string) => text.replace(/\s+/g, ' ').trim()

/** The fenced block (```rule, ```example, ```question, ```decision) holding `id: <id>`. */
function blockOf(page: string, id: string, fence: string) {
  const text = read(page)
  const at = text.indexOf(`${fence}\nid: ${id}\n`)
  expect(at, `${id} has a ${fence} block on ${page}`).toBeGreaterThanOrEqual(0)
  const body = text.slice(at + fence.length + 1)
  return body.slice(0, body.indexOf('```'))
}

/** One field of the fenced block holding `id`. */
const fieldOf = (page: string, id: string, fence: string, name: string) =>
  new RegExp(`^${name}: (.*)$`, 'm').exec(blockOf(page, id, fence))?.[1] ?? ''

/** The whole md row whose first cell is `id`. */
const rowOf = (page: string, id: string) =>
  flat(read(page).split('\n').find((l) => l.startsWith(`| ${id} |`)) ?? '')

/** The whole block holding `id`'s EARS sentence: the paragraph above its fence. */
function sentenceOf(page: string, id: string) {
  const text = read(page)
  const at = text.indexOf(`\`\`\`rule\nid: ${id}\n`)
  expect(at, `${id} has a rule on ${page}`).toBeGreaterThanOrEqual(0)
  return flat(text.slice(0, at).split('#### ').pop() ?? '')
}

describe('LB-1187: a redline whose playbook is gone before Send says so and runs nothing', () => {
  it('the rule is decided, names the deleted-link case and the engineering decision (chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs)', () => {
    expect(fieldOf(PAGE, RULE, '```rule', 'status')).toBe('decided')
    expect(fieldOf(PAGE, RULE, '```rule', 'decision')).toBe(DEC)
    expect(fieldOf(PAGE, RULE, '```rule', 'cases')).toBe('[deleted-link]')
    const sentence = sentenceOf(PAGE, RULE)
    expect(sentence).toContain('say in the reply which input is gone or is not theirs to open')
    expect(sentence).toContain('run nothing until the person picks another playbook')
  })

  it('the rule names its proof row, so the expected result is not only in this test (chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs)', () => {
    expect(fieldOf(PAGE, RULE, '```rule', 'proofs')).toBe(`[${PROOF}]`)
    expect(flat(blockOf(PAGE, RULE, '```rule'))).toContain(`${ANSWER}`)
  })

  it('the rule cites the engineering answer as its source, and the cited file carries that quote on one line (chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs)', () => {
    expect(flat(blockOf(PAGE, RULE, '```rule'))).toContain(ANSWER)
    expect(flat(blockOf(PAGE, RULE, '```rule'))).toContain('pm:engineering-2026-11-30-lb-1187.md')
    const cited = readFileSync(join(PRD, '..', 'prd-work', 'pm', 'engineering-2026-11-30-lb-1187.md'), 'utf8')
    expect(cited.split('\n').some((l) => l.includes(ANSWER))).toBe(true)
  })

  it('the example shows the deleted-link case: the reply names the gone playbook, nothing runs, another pick runs (chat-thread.redline-against-a-playbook.x.the-playbook-was-put-away-before-send)', () => {
    expect(fieldOf(PAGE, EXAMPLE, '```example', 'rules')).toBe(`[${RULE}]`)
    expect(fieldOf(PAGE, EXAMPLE, '```example', 'case')).toBe('deleted-link')
    const example = flat(blockOf(PAGE, EXAMPLE, '```example'))
    expect(example).toContain('the reply says the playbook the chip names is gone, or is not hers to open, and names it')
    expect(example).toContain('nothing is reviewed: no redline is drafted and no editor opens')
    expect(example).toContain('once she picks another playbook and presses Send once more, the review runs against that one')
  })

  it('the case row names the rule, not the old open question (chat-thread.redline-against-a-playbook.k.deleted-link)', () => {
    const row = rowOf(PAGE, CASE)
    expect(row).toContain('deleted-link')
    expect(row).toContain(`| ${RULE} |`)
    expect(row).not.toContain(QUESTION)
  })

  it('prd/proofs.md carries the row, naming the rule and what the reply must show (proof.a-redline-whose-playbook-was-put-away-before-send-says-so-and-runs-nothing)', () => {
    const row = rowOf(PROOFS, PROOF)
    expect(row).toContain(RULE)
    expect(row).toContain('the reply says which playbook the chip named is gone, or is not hers to open, and names it')
    expect(row).toContain('the conversation holds no redline card, no redline reply and no open editor')
    expect(row).toContain('after she picks another playbook and sends again, a redline opens against that one')
  })

  it('the shared question is answered by engineering, with who and when (q.chat-thread-a-job-input-is-gone)', () => {
    expect(fieldOf(ABOUT, QUESTION, '```question', 'status')).toBe('answered')
    expect(fieldOf(ABOUT, QUESTION, '```question', 'who')).toBe('[engineering]')
    const answer = fieldOf(ABOUT, QUESTION, '```question', 'answer')
    expect(answer).toContain(ANSWER)
    expect(answer).toContain('engineering (Harshal Kotti) on 2026-11-30')
    expect(answer).toContain(DEC)
    expect(fieldOf(ABOUT, QUESTION, '```question', 'blocks')).toContain(CASE)
  })

  it('the decision is two-way, taken by engineering, and answers the question (dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs)', () => {
    expect(fieldOf(DECISION, DEC, '```decision', 'door')).toBe('two-way')
    expect(fieldOf(DECISION, DEC, '```decision', 'decided_by')).toBe('engineering (Harshal Kotti)')
    expect(fieldOf(DECISION, DEC, '```decision', 'answers')).toBe(`[${QUESTION}]`)
    const changed = fieldOf(DECISION, DEC, '```decision', 'changes')
    expect(changed).toContain(RULE)
    expect(changed).toContain(CASE)
  })

  it('the Redline job stays ours: no-code-yet (chat-thread.redline-against-a-playbook)', () => {
    const front = read(PAGE).slice(0, read(PAGE).indexOf('\n---', 3))
    expect(new RegExp(`^ours: no-code-yet$`, 'm').test(front)).toBe(true)
  })

  it('the other chat jobs deleted-link rows carry the same answer and the decision (the brothers of this case)', () => {
    for (const page of [
      'summarise-a-contract',
      'compare-two-versions',
      'build-a-renewal-calendar',
      'build-a-deal-review-pack',
      'edit-a-document',
      'write-a-memo-on-a-document',
      'pull-an-issues-list',
    ]) {
      const row = rowOf(`part-1-chat/chat-thread/${page}.md`, `chat-thread.${page}.k.deleted-link`)
      expect(row, `chat-thread.${page}.k.deleted-link names the decision`).toContain(DEC)
      expect(row).toContain(ANSWER)
    }
  })
})
