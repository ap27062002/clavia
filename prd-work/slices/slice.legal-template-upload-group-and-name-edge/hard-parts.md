---
id: hard-parts.slice.legal-template-upload-group-and-name-edge
kind: hard-parts
slice: slice.legal-template-upload-group-and-name-edge
change: chg.2026-11-30.legal-template-upload-group-and-name-edge
status: draft
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Hard parts: slice.legal-template-upload-group-and-name-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | part-3-templates/legal-template/upload-group-and-name.md and its proofs | inline (written after the build) | 0 |
| code | fe:clavia/templates/api/chat.ts, fe:clavia/templates/chat/QuestionCard.tsx | inline (written after the build) | 1 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | read limits in the in-memory api: none | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.tie-needs-real-wording | A tie needs real wording to count | which wording "most of them say" can only be counted from real file text; the build cannot see a tie | code.1 | today.md t.03 | task:upload-wording-basis-and-tie; proof: proof.upload-the-wording-question-skipped-on-a-tie-takes-the-newest | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| what if it runs twice / a lost answer | does not apply here: a settled card refuses a second answer (answerTemplateCard) |
| what if the linked thing goes mid-way | see legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved |
| what has no backend yet | hp.tie-needs-real-wording |
| who may, checked at the server | owed to the backend automation (tasks.md section 3) |
