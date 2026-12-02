---
id: hard-parts.slice.legal-template-describe-base-and-draft-edge
kind: hard-parts
slice: slice.legal-template-describe-base-and-draft-edge
change: chg.2026-11-30.legal-template-describe-base-and-draft-edge
status: draft
---

# Hard parts: slice.legal-template-describe-base-and-draft-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched action | n/a: read inline | 0 |
| code | app/src/clavia/templates/api/chat.ts, chatLibrary.ts, chat/* | n/a: read inline | 1 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/ part-3-templates | n/a: read inline | 0 |
| scale | read limits in the code: none in this slice (in memory) | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.check-to-draft-window | The time between the check and the draft | in memory the check and the copy are one synchronous step; the real automation must read the basis status in the same call that copies it | code.1 | fe:clavia/templates/api/chat.ts "&& !t.deleted && t.status === 'published')" | proof: proof.describe-the-basis-is-archived-or-deleted-before-the-draft run against the backend | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| What is canned and must be real later? | hp.check-to-draft-window |
| Two people at once? | does not apply: the run is one chat; a free name is conv.template-drafting.r.a-taken-name-gets-a-number |
| A step that fails half way? | does not apply in memory; owed to the backend task (tasks.md) |
| Law or privacy door? | does not apply: no new door; the decided rules are built as written |
