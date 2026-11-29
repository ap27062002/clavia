---
id: hard-parts.slice.legal-template-version-open-publish-box
kind: hard-parts
slice: slice.legal-template-version-open-publish-box
change: chg.2026-11-30.legal-template-version-open-publish-box
status: draft
---

# Hard parts: slice.legal-template-version-open-publish-box

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | part-3-templates/legal-template-version/open-publish-box.md | n/a: read in place, written after the build | 3 |
| code | fe:clavia/templates/api/publish.ts and the slice's screens | n/a: read in place | 6 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | none: one template, a handful of versions | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.three-button-states | Published vs Publish depends on the version in use, the newest version Clavia saved, and edits since. | A version Clavia saved and nobody published counts as a change; a draft equal to the version in use does not. | book.1; code.1 | see legal-template-version.open-publish-box.r.the-button-follows-the-state | legal-template-version.open-publish-box.r.the-button-follows-the-state; proof: Mutual NDA with Clavia's v5 over v4 reads Publish v5 | kept |
| hp.in-memory-only | Everything is in the browser's store; the backend automation is owed. | Rules about two people at once, lost answers and failed writes are only simulated. | code.2 | see legal-template-version.open-publish-box.r.the-button-follows-the-state | out of slice: the backend task in tasks.md | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two at once | does not apply: covered by the in-memory one-step write |
| half-done step | hp.in-memory-only |
| people part way | does not apply: no session spans this action |
| scale | does not apply: one template at a time |
