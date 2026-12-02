---
id: hard-parts.slice.legal-template-set-detail
kind: hard-parts
slice: slice.legal-template-set-detail
change: chg.2026-11-30.legal-template-set-detail
status: draft
---

# Hard parts: slice.legal-template-set-detail

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | part-3-templates/legal-template/set-detail.md | n/a: read in place, written after the build | 7 |
| code | fe:clavia/templates/api/publish.ts and the slice's screens | n/a: read in place | 6 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | none: one template, a handful of versions | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.details-in-word-mode | Details stay changeable in Word mode while the wording around them is read only. | Word mode blocks every content action; set-detail must be the exception in both who.ts and the server. | book.1; code.1 | see legal-template.set-detail.r.details-work-in-word-mode | legal-template.set-detail.r.details-work-in-word-mode; proof: in Word mode details and rename work | kept |
| hp.in-memory-only | Everything is in the browser's store; the backend automation is owed. | Rules about two people at once, lost answers and failed writes are only simulated. | code.2 | see legal-template.set-detail.r.who-may | out of slice: the backend task in tasks.md | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two at once | does not apply: covered by the in-memory one-step write |
| half-done step | hp.in-memory-only |
| people part way | hp.details-in-word-mode |
| scale | does not apply: one template at a time |
