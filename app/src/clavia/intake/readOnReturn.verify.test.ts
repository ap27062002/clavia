// @vitest-environment node
// Verify tier for LB-1349 (PR #988, review comments 2 and 3): the rule
// legal-request.r.the-page-reads-again-when-it-comes-back-into-view names its proof row
// (proof.the-page-reads-again-on-return, prd/proofs.md) and its two open PM questions, so neither
// the failed re-read nor unsaved words live only in PR #1009's body. The behaviour the proof
// checks is readOnReturn's own (src/clavia/intake/readOnReturn.dom.test.ts) and the page's wiring.
// LB_PRD_DIR points a red run at another copy of prd/ (used once, at f77e6e854^).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const PRD = process.env.LB_PRD_DIR ?? join(__dirname, '../../../../prd')
const ABOUT = 'part-4-requests/legal-request/00-about.md'
const PROOFS = 'generated/proofs.md'

const RULE = 'legal-request.r.the-page-reads-again-when-it-comes-back-into-view'
const EXAMPLE = 'legal-request.x.a-note-posted-in-another-tab-shows'
const PROOF = 'proof.the-page-reads-again-on-return'
const Q_FAILED = 'q.legal-request-what-a-failed-re-read-on-return-shows'
const Q_UNSAVED = 'q.legal-request-unsaved-words-when-the-page-reads-again'

const read = (page: string) => readFileSync(join(PRD, page), 'utf8')
const flat = (text: string) => text.replace(/\s+/g, ' ').trim()

/** The fenced block (```rule, ```example, ```question) holding `id: <id>`, as its field lines. */
function fieldsOf(page: string, id: string, fence: string) {
  const text = read(page)
  const at = text.indexOf(`${fence}\nid: ${id}\n`)
  expect(at, `${id} has a ${fence} block on ${page}`).toBeGreaterThanOrEqual(0)
  const body = text.slice(at + fence.length + 1)
  const block = body.slice(0, body.indexOf('```'))
  return (name: string) => new RegExp(`^${name}: (.*)$`, 'm').exec(block)?.[1] ?? ''
}

/** The whole md row whose first cell is `id`. */
const rowOf = (page: string, id: string) =>
  flat(read(page).split('\n').find((l) => l.startsWith(`| ${id} |`)) ?? '')

describe('the re-read rule names its proof and its open questions (LB-1349)', () => {
  it('the rule names proof.the-page-reads-again-on-return, not an empty list (legal-request.r.the-page-reads-again-when-it-comes-back-into-view)', () => {
    expect(fieldsOf(ABOUT, RULE, '```rule')('proofs')).toBe(`[${PROOF}]`)
  })

  it('the example that shows the note names the same row (legal-request.x.a-note-posted-in-another-tab-shows)', () => {
    expect(fieldsOf(ABOUT, EXAMPLE, '```example')('proof')).toBe(PROOF)
  })

  it('prd/proofs.md carries the row, naming both book ids and the once-each read the test counts (proof.the-page-reads-again-on-return)', () => {
    const row = rowOf(PROOFS, PROOF)
    expect(row).toContain(RULE)
    expect(row).toContain(EXAMPLE)
    expect(row).toContain('reads the request (legalRequest), its activity (legalActivity) and its documents (legalDocument) once each')
    expect(row).toContain('a return inside a second of the last read reads again, or a hidden tab reads')
  })

  it('the rule names both questions, so neither lives only in the PR body (legal-request.r.the-page-reads-again-when-it-comes-back-into-view)', () => {
    expect(fieldsOf(ABOUT, RULE, '```rule')('questions')).toBe(`[${Q_FAILED}, ${Q_UNSAVED}]`)
  })

  it('the failed re-read is an open question on the rule, with a recommended answer and a two-way door (q.legal-request-what-a-failed-re-read-on-return-shows)', () => {
    const field = fieldsOf(ABOUT, Q_FAILED, '```question')
    expect(field('blocks')).toBe(`[${RULE}]`)
    expect(field('status')).toBe('open')
    expect(field('door')).toBe('two-way')
    expect(field('recommended')).toBe('the page stays as it is and says the update could not be read, with Try again')
  })

  it('unsaved words under the re-read are an open question on the rule, with a recommended answer and a two-way door (q.legal-request-unsaved-words-when-the-page-reads-again)', () => {
    const field = fieldsOf(ABOUT, Q_UNSAVED, '```question')
    expect(field('blocks')).toBe(`[${RULE}]`)
    expect(field('status')).toBe('open')
    expect(field('door')).toBe('two-way')
    expect(field('recommended')).toBe('the typed words stay and their save goes ahead as usual')
  })
})
