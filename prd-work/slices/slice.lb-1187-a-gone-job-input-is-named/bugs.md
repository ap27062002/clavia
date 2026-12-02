---
slice: slice.lb-1187-a-gone-job-input-is-named
kind: bugs
---

# Bugs: slice.lb-1187-a-gone-job-input-is-named

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.a-job-input-gone-was-never-answered | S1 | The nine chat jobs each had a deleted-link case row that pointed at one shared question, q.chat-thread-a-job-input-is-gone, and the book never answered it, so a Redline sent against a playbook put away before Send had no rule saying what the reply does. Atlas LB-1187. Engineering decided it on 2026-11-30 (Harshal Kotti): the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another. | be:entities/ai_agent/clavia_agent_2919.json "judging it against a playbook, the law" | book | write-prd action-page-writer: it wrote every chat job's deleted-link case row as a pointer at one shared question, and the question was never answered for months, so nine jobs carried an open case with no rule behind it; the line-1 answer needed a person's or engineering's call on what a gone input does, and nothing pushed that question up from the case rows that named it | chg.2026-11-30.lb-1187-a-gone-job-input-is-named | proof.a-redline-whose-playbook-was-put-away-before-send-says-so-and-runs-nothing |

Kind of miss: a case row answers a real case by pointing at a shared question, and the shared
question stays open, so the case is answered on paper and by nothing else.

The book error is fixed by this slice (the question is answered, the Redline gains the rule, and
the other jobs' rows carry the answer). The job itself stays `ours: no-code-yet`.