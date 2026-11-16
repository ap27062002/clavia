---
id: chg.2026-11-16.lb-897-a-lost-run-answer-keeps-the-list
kind: change
title: A lost run answer keeps the list, instead of showing a gateway's own page (LB-897)
slice: slice.lb-897-a-lost-run-answer-keeps-the-list
status: open
skill_version: git:c887d863 files:882d9a07
---

# A lost run answer keeps the list, instead of showing a gateway's own page (LB-897)

## 1. Why
LB-897 (QA, 16 Nov 2026): "Run for long playbook, showing time out intermittently... take 2-3
reruns." On QA, a run longer than about 4 minutes (RUN_TIMEOUT_MS) hit a gateway that answered
502, 503 or 504 with its own HTML page. The pane took that answer as the run failing, so the whole
list, Added cards and their Undo too, was replaced by "Couldn't run the playbook: <html><head><title>504
Gateway Time-out...". A 58-clause run took 6 to 7 minutes and the pane gave up at 4 while the run
went on. The book already says the pane keeps showing the list while a run goes, and shows
"Couldn't run the playbook" with the reason only after a run that failed
(legal-document.run-playbook.r.the-pane-shows-words-states) — this is a **code** bug, not a book
bug: the book was right, the code did not follow it for a lost gateway answer, and did not give
the pane a wait long enough for a real long run. No book row changes: the one touched row below
keeps its text exactly as the book already has it, so decide-cases and the plan-tasks that follow
this slice can point at the fixed code against the same unchanged rule. The book names no number
for the pane's own wait (o.01 in today.md): the 4-to-10-minute change is a tuning number, not a
book fact, so it is noted as an open point, not written into the book.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.run-playbook.r.the-pane-shows-words-states | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it for a lost gateway answer too, whatever that answer's body or status, and must wait long enough for a real long run before showing the failed state; why: d.01, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-897-a-lost-run-answer-keeps-the-list
why: LB-897, a lost gateway answer (a 502, 503 or 504, or its own HTML page) was shown as the run failing, with that page's HTML as the reason, and the pane's own wait was shorter than a real long run; the book was already right, the code was wrong
decisions: []
added: []
changed: [legal-document.run-playbook.r.the-pane-shows-words-states]
removed: []
```

### part-4-requests/legal-document/run-playbook.md, 2. Rules

#### legal-document.run-playbook.r.the-pane-shows-words-states · The pane's states are the Word add-in's
**While** a request document's Playbook tab is open, **the system shall** show the Word add-in's states and no others: before a run, the chosen playbook's clauses with the line "These are the playbook’s clauses. Run it to check your document against them." and Run; while a run goes, the list with a note at its foot that counts how many of the playbook's clauses have finished their run, never going down and never more than the total; after a run that failed, "Couldn't run the playbook" with the reason, Re-run playbook and Run another playbook; and a search or filter with nothing in it says so, with a way back to all clauses.
