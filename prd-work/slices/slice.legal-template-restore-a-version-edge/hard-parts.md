---
id: hard-parts.slice.legal-template-restore-a-version-edge
kind: hard-parts
slice: slice.legal-template-restore-a-version-edge
change: chg.2026-11-30.legal-template-restore-a-version-edge
status: draft
---

# Hard parts: slice.legal-template-restore-a-version-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | part-3-templates/legal-template/restore-a-version.md | n/a: read in place, written after the build | 3 |
| code | fe:clavia/templates/api/publish.ts and the slice's screens | n/a: read in place | 4 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | none: one template, a handful of versions | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.restore-under-open-sessions | Someone in Word or typing in Clavia during a restore. | The restore wins over the draft and must reach the open Word file; faked in memory with a sync stamp. | book.1; code.1 | see legal-template.restore-a-version.r.others-at-work-on-the-draft | legal-template.restore-a-version.r.others-at-work-on-the-draft; proof: a restore while someone is in Word syncs into the open file | kept |
| hp.restore-whole-or-nothing | Three writes (draft, suggestion marks, Activity) land together or not at all. | In memory `allOrNothing`; the real backend needs one transaction. | book.2; code.2 | see legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all | legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all; proof: a restore that fails leaves everything as it was | kept |
| hp.in-memory-only | Everything is in the browser's store; the backend automation is owed. | Rules about two people at once, lost answers and failed writes are only simulated. | code.3 | see legal-template.restore-a-version.r.not-on-an-archived-template | out of slice: the backend task in tasks.md | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two at once | does not apply: covered by the in-memory one-step write |
| half-done step | hp.in-memory-only |
| people part way | hp.restore-under-open-sessions |
| scale | does not apply: one template at a time |
