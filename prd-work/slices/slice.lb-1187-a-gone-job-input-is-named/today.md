---
slice: slice.lb-1187-a-gone-job-input-is-named
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1187-reader
made_at: 2026-11-30T15:05:00Z
status: draft
slice_kind: bug
---

# Today: a redline whose playbook was put away before Send

The code was read on origin/main (43a8d2efa).

## 1. The ask
> A Redline against a put-away Playbook does not say it is gone

(Atlas LB-1187, In Dev, assignee Harshal Baban Kotti. Its tracker book id was the qa case
qa.flow.chat-flows.redline-playbook-gone-before-send, and its title started "Ask PM"; the decided
rule was that a chat job's input that is gone is named and nothing runs, decided by engineering
(Harshal Kotti, 2026-11-30) as dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs.lb-1187 | rule-differs | chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs | nothing runs the redline job, so a playbook put away before Send is never named; the book had the case as an open question until engineering answered it on 2026-11-30 (dropped: the book was silent, not the code) |

Seeds given to find_touched.py: chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs | part-1-chat/chat-thread/redline-against-a-playbook.md | changes | seed; the rule this ticket adds to the book | t.01 |
| chat-thread.redline-against-a-playbook.x.the-playbook-was-put-away-before-send | part-1-chat/chat-thread/redline-against-a-playbook.md | reads | the rule's example; no code reaches it yet | n/a: the example is written from the decision |
| chat-thread.redline-against-a-playbook.k.deleted-link | part-1-chat/chat-thread/redline-against-a-playbook.md | changes | the case row now names the new rule in place of the open question | t.01 |
| chat-thread.redline-against-a-playbook | part-1-chat/chat-thread/redline-against-a-playbook.md | reads | the action the rule belongs to; it is ours: no-code-yet | n/a: the action is not changed |
| chat-thread | part-1-chat/chat-thread/00-about.md | reads | the thing whose shared question is now answered | n/a: the thing page's fields and states are not changed |
| dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs | decisions/dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs.md | reads | the decision that answers the case | n/a: the decision is written, not changed |
| proof.a-redline-whose-playbook-was-put-away-before-send-says-so-and-runs-nothing | proofs.md | reads | the proof row the decision asks for | n/a: the proof row is written, not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| pm:engineering-2026-11-30-lb-1187.md | n/a | n/a | yes | added by reader: the engineering decision's words, cited by the new rule's source |
| be:entities/ai_agent/clavia_agent_2919.json | 2919 | 2919 | yes | added by reader: the Clavia agent's instructions, which hold the words the claim quotes; it runs no redline job |
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | no | skipped: names table legal_template, which no chat job reads; it holds nothing about a gone input |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: names table legal_template; it holds nothing about a gone input |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: names table legal_template; it holds nothing about a gone input |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | 49 | 49 | no | skipped: names table legal_template; it holds nothing about a gone input |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | no | skipped: names table legal_template; it holds nothing about a gone input |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: names table legal_template; it holds nothing about a gone input |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: names table legal_template; it holds nothing about a gone input |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: names table legal_template; it holds nothing about a gone input |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | no | skipped: names table legal_template; it holds nothing about a gone input |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: names table legal_template; it holds nothing about a gone input |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names table legal_template in a type list; it holds no chat job |
| fe:data/bindings.ts | n/a | n/a | no | skipped: the generated bindings; it holds no chat job |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names table legal_template; it holds no chat job |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Nothing in the app runs the Redline job: outside Word the Clavia agent is told judging a document against a playbook is legal's and it never does it, and the home screen has no starter pill, so a playbook put away before Send is never named and no redline reply exists to say it. | chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs | be:entities/ai_agent/clavia_agent_2919.json "judging it against a playbook, the law" | yes |

## 5. Hidden links

### Searched
| kind | how i searched | found |
|---|---|---|
| json | touched.json lists no json_id_paths for this seed; the rule writes no field | 0 |
| used-by | grep app/src and backend for the redline job and the playbook chip: no caller runs a redline outside Word | 0 |
| history | the rule writes no history row | 0 |
| timer | the rule turns on no date or timer; it reads the chip at Send | 0 |
| shared-code | the composer's chip code is shared with every chat job; this slice changes no code | 0 |
| copy | no record is copied by a redline | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the rule sets no stored thing and keeps no id anywhere.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

None: the book had the case as an open question and the code runs no redline job at all, so nothing
contradicts. The book was silent and engineering answered it on 2026-11-30, carried by
chg.2026-11-30.lb-1187-a-gone-job-input-is-named.

## 7. Already true?
Answer: no
- The job is ours: no-code-yet (t.01), so nothing names a gone input yet. This slice holds the book
  rule, its example and its proof row; the job itself stays ours: no-code-yet.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: engineering answered the case, and the job is not built, so there is nothing for decide-cases
to settle.