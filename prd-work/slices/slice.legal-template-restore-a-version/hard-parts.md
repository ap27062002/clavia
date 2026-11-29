---
id: hard-parts.slice.legal-template-restore-a-version
kind: hard-parts
slice: slice.legal-template-restore-a-version
change: chg.2026-11-30.legal-template-restore-a-version
status: draft
---

# Hard parts: slice.legal-template-restore-a-version

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | part-3-templates/legal-template/restore-a-version.md | n/a: read in place, written after the build | 2 |
| code | fe:clavia/templates/api/publish.ts and the slice's screens | n/a: read in place | 6 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | none: one template, a handful of versions | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.restore-is-not-publish | Restore writes the draft only: no version, no status change, nothing in use moves. | Restore sits on the same band as published versions, so it is easy to mix with publish. | book.1; code.1 | see legal-template.restore-a-version.r.writes-the-version-into-the-draft | legal-template.restore-a-version.r.writes-the-version-into-the-draft; proof: after a restore Details reads v4 · v3 published | kept |
| hp.in-memory-only | Everything is in the browser's store; the backend automation is owed. | Rules about two people at once, lost answers and failed writes are only simulated. | code.2 | see legal-template.restore-a-version.r.who-may | out of slice: the backend task in tasks.md | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two at once | does not apply: covered by the in-memory one-step write |
| half-done step | hp.in-memory-only |
| people part way | does not apply: no session spans this action |
| scale | does not apply: one template at a time |
