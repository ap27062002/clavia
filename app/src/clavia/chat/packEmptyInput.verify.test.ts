// @vitest-environment node
// Verify tier for LB-1186: chat-thread.build-a-deal-review-pack.k.empty-input — a deal review pack
// asked for with nothing to build from draws no card and says "There's nothing to build a pack from
// yet. Run a review or comparison first.", decided by engineering (Harshal Kotti, 2026-11-30) and
// carried by dec.2026-11-30.a-pack-with-nothing-to-build-from-says-so. The pack job stays
// `ours: no-code-yet`, so no app code changes; the expected result is the book's own proof row
// (proof.pack-with-nothing-to-build-from-says-so, prd/proofs.md), read here as text, the shape
// app/src/clavia/intake/readOnReturn.verify.test.ts uses for a book-only change.
// LB_PRD_DIR points a red run at another copy of prd/ (used once, at origin/main).
import { readFileSync } from 'node:fs'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const PRD = process.env.LB_PRD_DIR ?? join(__dirname, '../../../../prd')

const PACK = 'part-1-chat/chat-thread/build-a-deal-review-pack.md'
const PROOFS = 'generated/proofs.md'
const DECISION = 'decisions/dec.2026-11-30.a-pack-with-nothing-to-build-from-says-so.md'

const QUESTION = 'q.chat-thread-build-a-deal-review-pack-nothing-to-build-from'
const RULE = 'chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline'
const PROOF = 'proof.pack-with-nothing-to-build-from-says-so'
const DEC = 'dec.2026-11-30.a-pack-with-nothing-to-build-from-says-so'
const WORDS = "There's nothing to build a pack from yet. Run a review or comparison first."

/** the six empty-input case rows of the pack's own jobs that deferred this case to the question */
const CASE_ROWS: [string, string][] = [
  ['chat-turn.build-a-table.k.empty-input', 'part-1-chat/chat-turn/build-a-table.md'],
  ['chat-turn.write-a-document.k.empty-input', 'part-1-chat/chat-turn/write-a-document.md'],
  ['chat-turn.draft-an-email.k.empty-input', 'part-1-chat/chat-turn/draft-an-email.md'],
  ['chat-turn.switch-on-the-email-tool.k.empty-input', 'part-1-chat/chat-turn/switch-on-the-email-tool.md'],
  ['chat-turn.instruct-the-document-tool.k.empty-input', 'part-1-chat/chat-turn/instruct-the-document-tool.md'],
  ['chat-turn.hand-the-review-state-to-the-agent.k.empty-input', 'part-1-chat/chat-turn/hand-the-review-state-to-the-agent.md'],
]

const read = (page: string) => readFileSync(join(PRD, page), 'utf8')
const flat = (text: string) => text.replace(/\s+/g, ' ').trim()

/** the fenced block (```rule, ```question, ```decision) holding `id: <id>`, as its field lines */
function fieldsOf(page: string, id: string, fence: string) {
  const text = read(page)
  const at = text.indexOf(`${fence}\nid: ${id}\n`)
  expect(at, `${id} has a ${fence} block on ${page}`).toBeGreaterThanOrEqual(0)
  const body = text.slice(at + fence.length + 1)
  const block = body.slice(0, body.indexOf('```'))
  return (name: string) => new RegExp(`^${name}: (.*)$`, 'm').exec(block)?.[1] ?? ''
}

/** the whole md row whose first cell is `id` */
const rowOf = (page: string, id: string) =>
  flat(read(page).split('\n').find((l) => l.startsWith(`| ${id} |`)) ?? '')

describe('a pack asked for with nothing to build from says so (LB-1186)', () => {
  it('the pack page keeps ours: no-code-yet, so this is a book change, not code (chat-thread.build-a-deal-review-pack)', () => {
    expect(/\nours: no-code-yet\n/.test(read(PACK))).toBe(true)
  })

  it('the nothing-to-build-from question is answered by engineering on 2026-11-30, with the pack reply words (q.chat-thread-build-a-deal-review-pack-nothing-to-build-from)', () => {
    const field = fieldsOf(PACK, QUESTION, '```question')
    expect(field('status')).toBe('answered')
    const answer = flat(field('answer'))
    expect(answer).toContain('decided by engineering (Harshal Kotti) on 2026-11-30')
    expect(answer).toContain('no card is drawn')
    expect(answer).toContain(WORDS)
    expect(answer).toContain(DEC)
  })

  it('the pack rule no longer lists the answered question, and keeps its own sentence (chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline)', () => {
    const field = fieldsOf(PACK, RULE, '```rule')
    expect(field('questions')).toBe('[q.chat-thread-build-a-deal-review-pack-from-a-comparison]')
    expect(field('proofs')).toBe('[]')
    expect(flat(read(PACK))).toContain('build four things from the redline as it stands')
  })

  it('the decision records engineering as the decider, two-way, answering the question (dec.2026-11-30.a-pack-with-nothing-to-build-from-says-so)', () => {
    expect(existsSync(join(PRD, DECISION)), `${DECISION} exists`).toBe(true)
    const field = fieldsOf(DECISION, DEC, '```decision')
    expect(field('decided_by')).toBe('engineering (Harshal Kotti, 2026-11-30)')
    expect(field('door')).toBe('two-way')
    expect(field('answers')).toBe(`[${QUESTION}]`)
    expect(field('chosen')).toContain('it says there is nothing to build from and names the job to run first')
    expect(flat(read(DECISION))).toContain(WORDS)
  })

  it('prd/proofs.md carries the row: no card, no output, nothing made, and the words (proof.pack-with-nothing-to-build-from-says-so)', () => {
    const row = rowOf(PROOFS, PROOF)
    expect(row).toContain(RULE)
    expect(row).toContain('chat-thread.build-a-deal-review-pack.k.empty-input')
    expect(row).toContain('chat-turn.build-a-table.k.empty-input')
    expect(row).toContain('chat-turn.draft-an-email.k.empty-input')
    expect(row).toContain('chat-turn.write-a-document.k.empty-input')
    expect(row).toContain(WORDS)
    expect(row).toContain('the reply carries no card')
    expect(row).toContain('no output opens in the panel or the editor')
  })

  it('every empty-input case row of the pack\'s own jobs names the answered question (k.empty-input)', () => {
    for (const [id, page] of CASE_ROWS) {
      const row = rowOf(page, id)
      expect(row, `${id} on ${page}`).toContain(QUESTION)
    }
  })

  it('the pack\'s answer page reads the question as answered, so it is not still open (prd/answers)', () => {
    const page = flat(read('answers/chat-thread-build-a-deal-review-pack.md'))
    expect(page).toContain(QUESTION)
    expect(page).toContain('answered')
  })
})
