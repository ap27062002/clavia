---
id: hard-parts.slice.legal-template-describe-run-the-steps
kind: hard-parts
slice: slice.legal-template-describe-run-the-steps
change: chg.2026-11-30.legal-template-describe-run-the-steps
status: draft
---

# Hard parts: slice.legal-template-describe-run-the-steps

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
| hp.cases-not-built | Cases 3, 7 and 8 are not built | each needs the agent to read files and ask case-specific first questions; the canned run has none | code.1 | fe:clavia/templates/api/chatLibrary.ts "else if (mode === 'extract' && /their paper\|supplier paper\|vendor form\|procurement\|their form/i.test(words)) r.out = 'their-paper'" | proof: proof.describe-managed-services-asks-how-the-new-line-differs; proof: proof.describe-their-procurement-form-made-ours-flags-their-clauses; proof: proof.describe-a-consultancy-version-asks-about-the-clash-with-clause-7 | kept |
| hp.steps-are-canned | The research and check steps are canned | the counts and results are fixed; the real ones depend on what the person may open | code.2 | fe:clavia/templates/api/chat.ts "const signed = 12" | proof: proof.describe-reads-the-twenty-newest-signed-ndas-ana-may-open (owed) | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| What is canned and must be real later? | hp.cases-not-built, hp.steps-are-canned |
| Two people at once? | does not apply: the run is one chat; a free name is conv.template-drafting.r.a-taken-name-gets-a-number |
| A step that fails half way? | does not apply in memory; owed to the backend task (tasks.md) |
| Law or privacy door? | does not apply: no new door; the decided rules are built as written |
