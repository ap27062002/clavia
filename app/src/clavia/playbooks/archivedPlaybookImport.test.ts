// LB-1359: an archived playbook takes no import — the import automation skips it, writes nothing
// for it, and gives the reason that it must be restored to a draft first
// (obj-lb-playbook.lb-playbook-import-from-eb.r.an-archived-playbook-takes-no-import, its source
// be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json). The refusal is what the shut
// box leaves standing: the chat cannot ask for the change at all, and a message sent round the
// screen still lands nowhere. The test reads the export, the way
// app/src/data/intakeDraftingNameKept.test.ts reads a change whose artefact is a file.
import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = resolve(__dirname, '../../../..')
const ENTITIES = 'backend/entities/WORKFLOW_DEFINITION'
const RULE = 'obj-lb-playbook.lb-playbook-import-from-eb.r.an-archived-playbook-takes-no-import'

// Rides LB-1735 although it is not that ticket's behaviour: main pinned _37.json for the clause rule
// below, and the export has since been re-saved as _44.json, so main's test is red on its own. The
// loop's PR body names this commit and why.
/** the export is re-saved on every automation change, so read the newest version, not a pinned one */
function newestExport(id: string): string {
  const version = (f: string) => Number(f.slice(f.lastIndexOf('_') + 1, -'.json'.length))
  const file = readdirSync(resolve(root, ENTITIES))
    .filter((n) => n.startsWith(`${id}_`) && n.endsWith('.json'))
    .sort((a, b) => version(b) - version(a))[0]!
  return `${ENTITIES}/${file}`
}

const IMPORT = newestExport('6ae1a3d90b29da15b98ab40e')

/** every string in the export, so a match is not tied to one field of the JSON shape */
function strings(node: unknown, out: string[] = []): string[] {
  if (typeof node === 'string') out.push(node)
  else if (Array.isArray(node)) node.forEach((v) => strings(v, out))
  else if (node && typeof node === 'object') Object.values(node as Record<string, unknown>).forEach((v) => strings(v, out))
  return out
}

const script = () => strings(JSON.parse(readFileSync(resolve(root, IMPORT), 'utf8'))).join('\n').replace(/\\n/g, '\n')

describe('an archived playbook takes no import (LB-1359)', () => {
  it('is skipped before any clause is written, with the reason to restore it to a draft first', () => {
    const body = script()
    // the guard reads the playbook's stored status
    expect(body).toContain("txt(existing['status']).equalsIgnoreCase('archived')")
    // and returns before the write, with the rule's reason
    const guard = body.slice(body.indexOf("txt(existing['status']).equalsIgnoreCase('archived')"))
    const rest = guard.slice(0, guard.indexOf('\n  }'))
    expect(rest).toContain('is archived, so this import was not applied. Restore it to a draft first. Nothing was written for it.')
    expect(rest).toContain('skipped <<')
    expect(rest).toContain('return')
    // nothing is written in the guard itself
    expect(rest).not.toContain('insert')
    expect(rest).not.toContain('update')
  })

  it('a clause write on an archived playbook is refused, and says to restore it to a draft first', () => {
    // obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only: "refuse every clause
    // write on it … write nothing, and say to restore it to a draft first"
    const body = strings(JSON.parse(readFileSync(resolve(root, newestExport('6ae9162c9be7ac5b0797fb4b')), 'utf8')))
      .join('\n')
      .replace(/\\n/g, '\n')
    expect(body).toContain('This playbook is archived. Restore it to drafts first to change it. Nothing was written.')
  })

  it('the book states the rule as decided, under the archive decision', () => {
    const page = readFileSync(resolve(root, 'prd/part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md'), 'utf8').replace(/\s+/g, ' ')
    expect(page).toContain(`#### ${RULE} · An archived playbook takes no import`)
    const block = page.split(`#### ${RULE}`)[1]!.split('```rule')[1]!.split('```')[0]!
    expect(block).toContain('status: decided')
    expect(block).toContain('decision: dec.2026-11-02.playbook-delete-and-archive')
  })
})