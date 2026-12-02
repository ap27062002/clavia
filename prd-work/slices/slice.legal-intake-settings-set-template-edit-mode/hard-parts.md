---
id: hard-parts.slice.legal-intake-settings-set-template-edit-mode
kind: hard-parts
slice: slice.legal-intake-settings-set-template-edit-mode
change: chg.2026-11-30.legal-intake-settings-set-template-edit-mode
status: draft
---

# Hard parts: slice.legal-intake-settings-set-template-edit-mode

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | part-9-settings/legal-intake-settings/set-template-edit-mode.md | n/a: read in place, written after the build | 2 |
| code | fe:clavia/templates/api/publish.ts and the slice's screens | n/a: read in place | 5 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | none: one template, a handful of versions | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.one-value-for-every-template | One stored value changes how every template page, Open in Word button and Word file behaves from the next read. | The value lives on the company's settings row next to the company name; a save must touch only that column. | book.1; code.1 | see legal-intake-settings.set-template-edit-mode.r.a-legal-admin-picks-the-mode | legal-intake-settings.set-template-edit-mode.r.a-legal-admin-picks-the-mode; proof: picking Word turns every template's wording read only in Clavia | kept |
| hp.in-memory-only | Everything is in the browser's store; the backend automation is owed. | Rules about two people at once, lost answers and failed writes are only simulated. | code.2 | see legal-intake-settings.set-template-edit-mode.r.a-legal-admin-picks-the-mode | out of slice: the backend task in tasks.md | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two at once | does not apply: covered by the in-memory one-step write |
| half-done step | hp.in-memory-only |
| people part way | hp.one-value-for-every-template |
| scale | does not apply: one template at a time |
