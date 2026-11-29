---
id: hard-parts.slice.legal-template-describe-base-and-draft
kind: hard-parts
slice: slice.legal-template-describe-base-and-draft
change: chg.2026-11-30.legal-template-describe-base-and-draft
status: draft
---

# Hard parts: slice.legal-template-describe-base-and-draft

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched action | n/a: read inline | 0 |
| code | app/src/clavia/templates/api/chat.ts, chatLibrary.ts, chat/* | n/a: read inline | 2 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/ part-3-templates | n/a: read inline | 0 |
| scale | read limits in the code: none in this slice (in memory) | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.both-is-not-merged | Both is not really merged | merging company wording with market standard needs the agent; the canned code drafts market standard and names the company template | code.1 | fe:clavia/templates/api/chat.ts "if (d.basisPick === 'both') void 0" | proof: proof.describe-basis-from-two-published-ndas with Both picked (owed) | kept |
| hp.draft-is-one-write | Making the draft is one in-memory write | the real automation writes a template, its first version and a history row; a failure half way is not modelled | code.2 | fe:clavia/templates/api/chat.ts "const t = makeDraft(r, {" | out of slice: the backend task for startDescribing | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| What is canned and must be real later? | hp.both-is-not-merged, hp.draft-is-one-write |
| Two people at once? | does not apply: the run is one chat; a free name is conv.template-drafting.r.a-taken-name-gets-a-number |
| A step that fails half way? | does not apply in memory; owed to the backend task (tasks.md) |
| Law or privacy door? | does not apply: no new door; the decided rules are built as written |
