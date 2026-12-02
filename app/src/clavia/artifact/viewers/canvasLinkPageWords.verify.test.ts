// @vitest-environment node
// Verify tier for LB-1168 (the Playbook link page is its own page with Home): the slice changes the
// book's words alone, so the expected results are the changed rows themselves and the code the rows
// now claim. Each test is named after the book row it stands for; the shape is
// app/src/data/intakeDraftingNameKept.test.ts's, for a change whose artefact is words rather than a
// screen. LB_PRD_DIR / LB_QA_CASES_DIR point a red run at another copy (used once, against
// 761d10de5^ , where the words "or from its link" were still in the three rules and the one row).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { closeTo, leadButton } from '@/clavia/artifact/viewers/leadButton'

const ROOT = join(__dirname, '../../../../..')
const PRD = process.env.LB_PRD_DIR ?? join(ROOT, 'prd')
const CASES = process.env.LB_QA_CASES_DIR ?? join(ROOT, 'prd-work/qa/cases')

const CLOSE = 'part-1-chat/canvas/close.md'
const SET_EXPANDED = 'part-1-chat/canvas/set-expanded.md'
const OPEN_PLAYBOOK = 'part-1-chat/canvas/open-playbook.md'
const ABOUT = 'part-1-chat/canvas/00-about.md'
const DECISION = 'decisions/dec.2026-11-29.b-the-playbook-link-page-is-its-own-page.md'
const CANVAS_CASES = 'part-1-chat/chat-canvas.json'

const RULE_CLOSE = 'canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list'
const ROW_CLOSE = 'canvas.close.t.close'
const RULE_EXPANDED = 'canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen'
const RULE_OPEN = 'canvas.open-playbook.r.a-list-opens-it-full-screen'
const FIELD_FROM_LIST = 'canvas.f.from-list'
const QA_CASE = 'qa.access.chat-canvas.details-link-closes-to-the-list'

const read = (dir: string, p: string) => readFileSync(join(dir, p), 'utf8')
const flat = (s: string) => s.replace(/\s+/g, ' ').trim()
/** the whole markdown row whose first cell is `id` */
const rowOf = (dir: string, page: string, id: string) =>
  flat(read(dir, page).split('\n').find((l) => l.startsWith(`| ${id} |`)) ?? '')
/** the fenced ```rule block holding `id: <id>` */
const ruleBlock = (dir: string, page: string, id: string) => {
  const text = read(dir, page)
  const at = text.indexOf(`\`\`\`rule\nid: ${id}\n`)
  expect(at, `${id} has a rule block on ${page}`).toBeGreaterThanOrEqual(0)
  const body = text.slice(at + '```rule\n'.length)
  return body.slice(0, body.indexOf('```'))
}
const caseById = (feature: string, id: string) =>
  (JSON.parse(read(CASES, CANVAS_CASES)) as { cases: { id: string }[] }).cases.find((c) => c.id === id)

describe('the link page is a page of its own, not a canvas a list opened (LB-1168)', () => {
  it('the close rule closes a playbook opened full screen from a list, and no longer names the link page (canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list)', () => {
    const page = flat(read(PRD, CLOSE))
    expect(page).toContain('a playbook that was opened full screen from a list is closed')
    expect(page).not.toContain('from a list or from its link')
    expect(ruleBlock(PRD, CLOSE, RULE_CLOSE)).toContain(`decision: dec.2026-11-29.b-the-playbook-link-page-is-its-own-page`)
  })

  it('the Close row belongs to a playbook opened from a list, not the link page where no Close is drawn (canvas.close.t.close)', () => {
    const row = rowOf(PRD, CLOSE, ROW_CLOSE)
    expect(row).toContain('on a playbook opened from a list it closes the canvas')
    expect(row).not.toContain('or from its link')
  })

  it('the full-screen rule speaks of a playbook opened from a list only (canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen)', () => {
    const page = flat(read(PRD, SET_EXPANDED))
    expect(page).toContain('a playbook was opened full screen from a list')
    expect(page).not.toContain('from a list or from its link')
    expect(ruleBlock(PRD, SET_EXPANDED, RULE_EXPANDED)).toContain(
      'decision: dec.2026-11-29.b-the-playbook-link-page-is-its-own-page',
    )
  })

  it("the open rule takes the whole view from the Playbooks address or a project page's own item (canvas.open-playbook.r.a-list-opens-it-full-screen)", () => {
    const page = flat(read(PRD, OPEN_PLAYBOOK))
    expect(page).toContain('opened from the Playbooks address or from a project page’s own item'.replace('’', "'"))
    expect(page).not.toContain('from its link')
    expect(ruleBlock(PRD, OPEN_PLAYBOOK, RULE_OPEN)).toContain(
      'decision: dec.2026-11-29.b-the-playbook-link-page-is-its-own-page',
    )
  })

  it('the from-a-list field says the link page reached by its own address sets no mark (canvas.f.from-list)', () => {
    const row = rowOf(PRD, ABOUT, FIELD_FROM_LIST)
    expect(row).toContain("A playbook's link page reached by its own address sets no mark")
    expect(row).toContain('it is a page of its own, led by Home rather than a back arrow')
  })

  it('the decision is engineering’s, two-way, and keeps the link page a page of its own with Home (dec.2026-11-29.b-the-playbook-link-page-is-its-own-page)', () => {
    const decision = flat(read(PRD, DECISION))
    expect(decision).toContain('door: two-way')
    expect(decision).toContain('decided_by: engineering (Harshal Kotti, 2026-11-29)')
    expect(decision).toContain(
      'chosen: the Playbook link page stays a page of its own with Home',
    )
  })

  it('the QA case reads Home on the link page with no Close, against the new book words (qa.access.chat-canvas.details-link-closes-to-the-list)', () => {
    const c = caseById('feat.chat-canvas', QA_CASE)
    expect(c, `${QA_CASE} is in ${CANVAS_CASES}`).toBeTruthy()
    const text = flat(JSON.stringify(c))
    expect(text).toContain("aria-label reads exactly 'Home'")
    expect(text).toContain("no control reading 'Close', 'Full screen' or 'Exit full screen'")
    expect(text).toContain('after the press on Home the address is /playbooks')
  })

  it('a canvas opened from a list still closes to the Playbooks list, the link page leads with Home, and one beside a chat does neither', () => {
    expect(closeTo({ fromList: true })).toBe('/playbooks')
    expect(closeTo({ page: true })).toBe('/playbooks')
    expect(closeTo({})).toBeNull()
    expect(leadButton({ page: true })).toEqual({ label: 'Home', icon: 'home' })
    expect(leadButton({ fromList: true })).toEqual({ label: 'Back to Playbooks', icon: 'back' })
    expect(leadButton({})).toBeNull()
  })
})
