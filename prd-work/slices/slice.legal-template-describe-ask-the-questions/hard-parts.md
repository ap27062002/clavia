---
id: hard-parts.slice.legal-template-describe-ask-the-questions
kind: hard-parts
slice: slice.legal-template-describe-ask-the-questions
change: chg.2026-11-30.legal-template-describe-ask-the-questions
status: draft
---

# Hard parts: slice.legal-template-describe-ask-the-questions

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
| hp.no-second-round | More than four positions | the canned run asks one round; a type with five open positions loses the fifth silently | code.1 | fe:clavia/templates/api/chat.ts ".slice(0, 4 - qs.length)" | proof: a type with more than four open points asks a second round (owed to the agent task) | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| What is canned and must be real later? | hp.no-second-round |
| Two people at once? | does not apply: the run is one chat; a free name is conv.template-drafting.r.a-taken-name-gets-a-number |
| A step that fails half way? | does not apply in memory; owed to the backend task (tasks.md) |
| Law or privacy door? | does not apply: no new door; the decided rules are built as written |
