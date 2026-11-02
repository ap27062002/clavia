# Notes: playbooks-reviewer-1 (round 1, 2026-11-02)

I wrote no book page. I edited no page. I wrote only this file and `prd-work/review/playbooks-round-1.md`.

## How I worked
- **Quote check.** A script (in my scratchpad) found every `fe:`, `be:`, `live:` and `pm:` quote in
  scope and checked it on its stated line: 697 quotes. Every part-2 quote is on its line. The 22 that
  moved are intake rows of glossary.md and features.md, which belong to other parts.
- **Versions.** I listed the version files on disk for every cited automation. Only the actions
  tables cite an old file (r1.16).
- **Today rules.** I listed every rule block by status: 58 `today`, 97 `decided`, 3 `unknown`. I read
  45 `today` rules in their code, with about 20 lines around each quote. I read whole Groovy blocks
  for publish v3, duplicate v2, import v3 and restore v2, and the step list of archive v1.
- **Starts.** I opened the start of all 20 action pages, in the code or in its PM row.
- **PM rows.** I read rows 92-98 and 192-227 against the pages.

## After my pass: what the writers' notes had flagged
- The journey writer flagged the import-by-an-editor clash (my r1.02) and Nora's clone (my r1.01).
  The writers fixed the rules (round 3 of playbooks-writer.md), but the journeys still say the old
  thing.
- The journey writer asked whether clauses of an archived playbook can be edited. The PM answered at
  row 226, and the clause rule follows it. But import and Restore version still write clauses on an
  archived playbook (r1.06, r1.07). No one flagged those.
- playbooks-writer.md has f.playbook-change-owner-stamp. I raised it as r1.22, because if the stamp
  cannot be set, it is a one-way door on stored data shape.
- Nobody flagged the foreign key on `playbook_clause` (r1.09), the stale-row write by the sheet
  (r1.04), the editor wording on set-audience (r1.10), or the same-time n/a reasons (r1.11).

## For round 2
- Check the integrator has repointed the 4 link rows (r1.15). Then K53 and K55 can compare them.
- Re-read r1.04 once the developers say whether the sheet should re-read the row before its save.
