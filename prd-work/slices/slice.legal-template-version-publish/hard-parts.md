---
id: hard-parts.slice.legal-template-version-publish
kind: hard-parts
slice: slice.legal-template-version-publish
change: chg.2026-11-30.legal-template-version-publish
status: draft
---

# Hard parts: slice.legal-template-version-publish

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | part-3-templates/legal-template-version/publish.md | n/a: read in place, written after the build | 3 |
| code | fe:clavia/templates/api/publish.ts and the slice's screens | n/a: read in place | 6 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | none: one template, a handful of versions | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.clavia-version-no-new-number | A version Clavia saved is put in use without a new number; only changes no version has make one. | Two kinds of version (Clavia-saved, published) share one number line that is never reused. | book.1; code.1 | see legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use | legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use; proof: Clavia's v5 goes in use as v5 | kept |
| hp.in-memory-only | Everything is in the browser's store; the backend automation is owed. | Rules about two people at once, lost answers and failed writes are only simulated. | code.2 | see legal-template-version.publish.r.who-may | out of slice: the backend task in tasks.md | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two at once | does not apply: covered by the in-memory one-step write |
| half-done step | hp.in-memory-only |
| people part way | does not apply: no session spans this action |
| scale | does not apply: one template at a time |
