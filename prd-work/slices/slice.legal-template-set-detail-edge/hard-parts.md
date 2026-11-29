---
id: hard-parts.slice.legal-template-set-detail-edge
kind: hard-parts
slice: slice.legal-template-set-detail-edge
change: chg.2026-11-30.legal-template-set-detail-edge
status: draft
---

# Hard parts: slice.legal-template-set-detail-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | part-3-templates/legal-template/set-detail.md | n/a: read in place, written after the build | 2 |
| code | fe:clavia/templates/api/publish.ts and the slice's screens | n/a: read in place | 5 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | none: one template, a handful of versions | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.older-version-refusal | An older version on show is read only, but the server is never told what the page shows. | The in-memory API refuses Archived only; the older-version refusal is on the screen. | book.1; code.1 | see legal-template.set-detail.r.read-only-details-take-no-change | legal-template.set-detail.r.read-only-details-take-no-change; proof: an older version on show opens no list | kept |
| hp.two-changes-at-once | Two people change one detail at once: the later is kept and both lines are written. | Last write wins in memory; the real backend must not merge or drop a line. | book.2; code.2 | see legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail | legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail; proof: two changes keep the later | kept |
| hp.in-memory-only | Everything is in the browser's store; the backend automation is owed. | Rules about two people at once, lost answers and failed writes are only simulated. | code.3 | see legal-template.set-detail.r.read-only-details-take-no-change | out of slice: the backend task in tasks.md | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two at once | hp.two-changes-at-once |
| half-done step | hp.in-memory-only |
| people part way | does not apply: no session spans this action |
| scale | does not apply: one template at a time |
