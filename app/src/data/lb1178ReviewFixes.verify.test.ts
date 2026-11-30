// @vitest-environment node
// Verify tier for LB-1178 (PR #1008 review fixes). The change touches no app/ file — it is the two
// gap rows in prd-work/gaps/done/lb-1178.json, the book question q.legal-document-delete-when-a-copy-
// cannot-be-erased on legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased, and the rebuilt
// gap list — so each check reads those files:
//   prd-work/gaps/done/lb-1178.json : severity on the scan-gaps list, one feature for the whole slice
//   prd/part-4-requests/legal-document/delete.md : the question (open, two options, one recommended)
//     and the rule it blocks (still decided the same way; the erase-failure difference named)
//   prd-work/gaps/gaps.json : the same four rows, as join.py writes them
// LB_PRD_DIR / LB_PRD_WORK_DIR point a red run at another copy (used once, against origin/main's).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const ROOT = join(__dirname, '../../..')
const PRD = process.env.LB_PRD_DIR ?? join(ROOT, 'prd')
const WORK = process.env.LB_PRD_WORK_DIR ?? join(ROOT, 'prd-work')

const GAPS = 'gaps/done/lb-1178.json'
const DELETE_PAGE = 'part-4-requests/legal-document/delete.md'
const QUESTION = 'q.legal-document-delete-when-a-copy-cannot-be-erased'
const RULE = 'legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased'
const SLICE = 'slice.lb-1178-document-delete-and-run-races'

const readPrd = (page: string) => readFileSync(join(PRD, page), 'utf8')
const readWork = (page: string) => readFileSync(join(WORK, page), 'utf8')
const flat = (text: string) => text.replace(/\s+/g, ' ').trim()

type Row = { id: string; severity?: string; feature?: string; slice?: string; reason?: string }

const doneRows = (): Row[] => JSON.parse(readWork(GAPS)) as Row[]

/** The fenced block (```question, ```rule) holding `id: <id>`, as its field lines. */
function fieldsOf(page: string, id: string, fence: string) {
  const text = readPrd(page)
  const at = text.indexOf(`${fence}\nid: ${id}\n`)
  expect(at, `${id} has a ${fence} block on ${page}`).toBeGreaterThanOrEqual(0)
  const body = text.slice(at + fence.length + 1)
  const block = body.slice(0, body.indexOf('```'))
  return (name: string) => new RegExp(`^${name}: (.*)$`, 'm').exec(block)?.[1] ?? ''
}

/** The clause under the `#### <id>` heading, up to its rule block. */
function clauseOf(page: string, id: string) {
  const text = readPrd(page)
  const at = text.indexOf(`#### ${id}`)
  expect(at, `${id} is on ${page}`).toBeGreaterThanOrEqual(0)
  const body = text.slice(at).slice(text.slice(at).indexOf('\n'))
  const fence = body.indexOf('```rule')
  expect(fence, `${id} has a rule block`).toBeGreaterThanOrEqual(0)
  return flat(body.slice(0, fence))
}

/** The severities scan-gaps accepts, read from the check itself, never copied. */
function listedSeverities(): string[] {
  const source = readFileSync(join(ROOT, '.claude/skills/scan-gaps/scripts/common.py'), 'utf8')
  const line = source.split('\n').find((l) => l.startsWith('SEVERITIES = '))
  expect(line, 'common.py holds SEVERITIES').toBeTruthy()
  return [...line!.matchAll(/"([^"]+)"/g)].map((m) => m[1])
}

describe('LB-1178 PR #1008 review fixes: the gap rows, the rebuilt list and the erase-failure question', () => {
  it('every row of the slice carries a severity the gap-list check lists, so G4 is 0 (prd-work/gaps/done/lb-1178.json)', () => {
    const listed = listedSeverities()
    expect(listed).toContain('one-way-door')
    const rows = doneRows()
    expect(rows.length).toBe(4)
    for (const row of rows) expect(listed, `${row.id} severity`).toContain(row.severity)
    // the two rows the review named read one-way-door now, not the unlisted 'high'
    const changed = rows.filter((r) => r.severity === 'one-way-door')
    expect(changed.length).toBe(2)
    for (const row of changed) expect(row.reason).toMatch(/^cannot undo: /)
  })

  it('the four rows of one slice name one feature, so G12 is 0 (prd-work/gaps/done/lb-1178.json)', () => {
    const rows = doneRows()
    const features = new Set(rows.map((r) => r.feature))
    expect([...features]).toEqual(['feat.request-doc-playbook-ask.scope.playbook-tab'])
    for (const row of rows) expect(row.slice).toBe(SLICE)
  })

  it('the rebuilt gap list carries the same four rows with the same severity and feature (prd-work/gaps/gaps.json)', () => {
    const head = JSON.parse(readWork('gaps/gaps.json')) as { rows: Row[] }
    const mine = head.rows.filter((r) => r.slice === SLICE)
    expect(mine.map((r) => r.id).sort()).toEqual(doneRows().map((r) => r.id).sort())
    const listed = listedSeverities()
    for (const row of mine) {
      expect(listed, `${row.id} severity`).toContain(row.severity)
      expect(row.feature).toBe('feat.request-doc-playbook-ask.scope.playbook-tab')
    }
  })

  it('the erase-failure question is open on the live rule, with both options and the rule kept as the recommendation (q.legal-document-delete-when-a-copy-cannot-be-erased)', () => {
    const q = fieldsOf(DELETE_PAGE, QUESTION, '```question')
    expect(q('blocks')).toBe(`[${RULE}]`)
    expect(q('status')).toBe('open')
    expect(q('answer')).toBe('none')
    expect(q('door')).toBe('one-way')
    expect(q('options')).toContain('keep the rule: the delete goes ahead')
    expect(q('options')).toContain('change the rule: the delete stops before the row and says a copy could not be erased')
    expect(q('recommended')).toBe('keep the rule: the delete goes ahead, leaving the copy inside the platform to be purged')
  })

  it('the rule the question blocks is unchanged the way the ticket asks: the delete still goes ahead, and the difference waits on a person (legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased)', () => {
    const r = fieldsOf(DELETE_PAGE, RULE, '```rule')
    expect(r('status')).toBe('decided')
    expect(r('decision')).toBe('dec.2026-11-14.a-delete-goes-ahead-and-the-copies-wait-for-a-platform-purge')
    expect(r('questions')).toContain('q.legal-document-delete-with-no-platform-doc-delete')
    const clause = clauseOf(DELETE_PAGE, RULE)
    expect(clause).toContain('still delete the document as legal-document.delete.r.a-delete-takes-the-threads-and-the-row says')
    expect(clause).toContain('F-2026-11-30-927783')
  })
})
