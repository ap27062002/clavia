---
id: hard-parts.slice.legal-template-reclaim-into-the-draft
kind: hard-parts
slice: slice.legal-template-reclaim-into-the-draft
change: chg.2026-11-30.legal-template-reclaim-into-the-draft
status: draft
---

# Hard parts: slice.legal-template-reclaim-into-the-draft

Written after the build, by reading the book pages and the code; the finder agents were not run for this slice, so section 1 counts no finder files.

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the action pages named in cases.md section 2 | not written: read by hand after the build | 0 |
| code | the files in today.md section 3 | not written: read by hand after the build | 0 |
| reference | none: Legal Brain copies no product | not written | 0 |
| findings | prd-work/findings/part-3-templates.md | not written | 0 |
| scale | one template per call; no list read | not written | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.paragraph-diff | Matching Word paragraphs back to blocks | the build matches by position; inserting a paragraph in Word shifts every later block id, so a waiting suggestion can land on the wrong block | code | fe:clavia/templates/api/word.ts "changedIds.has(x.change.blockId) ? { ...x, textChangedSince: true } : x" | proof: proof.template-tracked-changes-come-back-as-their-authors-suggestions with a paragraph inserted above | kept |
| hp.no-timer | No idle timer in the browser | the session close is a backend event | code | fe:clavia/templates/page/word/WordSessionSim.tsx "const r = await reclaimIntoTheDraft(t.id, { paras: textToParas(text) }, { keepOpen })" | o.01 | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two at once | two sessions: covered by test |
| half-done step | unreadable: edge slice |
| linked thing gone | deleted: t.06 |
| people part way | archive while open: other slice |
| history and privacy | no Activity line of its own |
