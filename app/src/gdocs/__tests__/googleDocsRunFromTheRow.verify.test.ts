// @vitest-environment node
// Verify tier for LB-1302's review fixes: the Clavia sidebar in Google Docs drops the
// pick-before-Run step too, so Run sits on each playbook row as the request pane's now does.
// The book-only fix touches three rows, and each is read here:
//   screen.google-docs-sidebar.playbook-pick and screen.google-docs-sidebar.run
//     (prd/screens/part-7-contracts.md)
//   google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does
//     (prd/part-7-contracts/google-docs-add-on/run-playbook.md)
// On the base branch the same test fails: the two screen rows said the sidebar picks the playbook
// the next Run uses, and the rule said a person picks a playbook in the sidebar and presses Run.
// LB_PRD_DIR points a red run at another copy of prd/ (used once, against the base's).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const PRD = process.env.LB_PRD_DIR ?? join(__dirname, '../../../../prd')
const SCREENS = 'screens/part-7-contracts.md'
const PAGE = 'part-7-contracts/google-docs-add-on/run-playbook.md'
const ANSWER_PAGE = 'answers/google-docs-add-on-run-playbook.md'

const read = (page: string) => readFileSync(join(PRD, page), 'utf8')
const flat = (text: string) => text.replace(/\s+/g, ' ').trim()

/** The whole md row whose first cell is `id`: the real row, not the summary link row above it. */
const rowOf = (page: string, id: string) => {
  const rows = read(page)
    .split('\n')
    .filter((line) => line.startsWith(`| ${id} |`))
  const real = rows.find((line) => line.includes('target, no code yet')) ?? rows[0] ?? ''
  return flat(real)
}

/** The heading's words after the `·`, then the clause under it, up to its ```rule block. */
function clauseOf(page: string, id: string) {
  const text = read(page)
  const at = text.indexOf(`#### ${id}`)
  expect(at, `${id} is on ${page}`).toBeGreaterThanOrEqual(0)
  const after = text.slice(at + `#### ${id}`.length)
  const nl = after.indexOf('\n')
  const body = after.slice(nl)
  const fence = body.indexOf('```rule')
  expect(fence, `${id} has a rule block`).toBeGreaterThanOrEqual(0)
  return flat(body.slice(0, fence))
}

const PICK_ROW = 'screen.google-docs-sidebar.playbook-pick'
const RUN_ROW = 'screen.google-docs-sidebar.run'
const RULE = 'google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does'

// the phrasings the review asked to be gone: the sidebar's pick-before-Run step
const OLD_PICK = 'it picks the playbook the next Run uses'
const OLD_PLACE = 'under the picked playbook'
const OLD_WHEN = 'picks a playbook in the sidebar and presses Run'

describe('the Clavia sidebar in Google Docs drops the pick-before-Run step (LB-1302)', () => {
  it('the playbook list row holds the playbooks with their Run, and no pick step before it (screen.google-docs-sidebar.playbook-pick)', () => {
    const row = rowOf(SCREENS, PICK_ROW)
    expect(row).toContain('the playbooks this person may see, each with its clause count and Run')
    expect(row).toContain("pressing a row's Run starts that playbook's run at once")
    expect(row).not.toContain('picks the playbook')
    expect(row).not.toContain(OLD_PICK)
  })

  it('Run sits on each playbook row in the sidebar, not under a picked playbook (screen.google-docs-sidebar.run)', () => {
    const row = rowOf(SCREENS, RUN_ROW)
    expect(row).toContain('| Run |')
    expect(row).toContain("on each playbook's row in the sidebar's Playbook pane")
    expect(row).toContain('google-docs-add-on.run-playbook')
    expect(row).not.toContain(OLD_PLACE)
  })

  it('the run rule is a person pressing Run on a playbook row, with no pick step before it (google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does)', () => {
    const clause = clauseOf(PAGE, RULE)
    expect(clause).toContain("presses Run on a playbook's row in the sidebar")
    expect(clause).not.toContain(OLD_WHEN)
    // it still keeps the Word pane as the reference, as the decided rule says
    expect(clause).toContain("the Word pane's Playbook tab")
  })

  it('the action answer page places Run the same way, on each playbook row in the sidebar (google-docs-add-on.run-playbook)', () => {
    const page = flat(read(ANSWER_PAGE))
    expect(page).toContain("on each playbook's row in the sidebar's Playbook pane")
    expect(page).not.toContain(OLD_PLACE)
  })

  it('the sidebar agrees with the request pane it copies: both put Run on each row, none names a step before it', () => {
    const requestRows = [
      rowOf('screens/part-4-requests.md', 'screen.request-doc-playbook.choose-playbook'),
      rowOf('screens/part-4-requests.md', 'screen.request-doc-playbook.run'),
    ].join(' ')
    expect(requestRows).toContain("pressing a row's Run starts that playbook's run at once")
    expect(requestRows).toContain("on each playbook's row in the Playbook tab")
    // every screen row of the sidebar is free of the step the request pane dropped
    const sidebarRows = read(SCREENS)
      .split('\n')
      .filter((line) => line.startsWith('| screen.google-docs-sidebar.'))
      .join('\n')
    expect(sidebarRows).not.toContain(OLD_PICK)
    expect(sidebarRows).not.toContain(OLD_PLACE)
  })
})
