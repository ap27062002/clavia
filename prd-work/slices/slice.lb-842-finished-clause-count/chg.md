---
id: chg.2026-11-15.lb-842-finished-clause-count
kind: change
title: Gathering edits counts the clauses whose run has finished
slice: slice.lb-842-finished-clause-count
status: open
---

# Gathering edits counts the clauses whose run has finished

## 1. Why
LB-842: the "Gathering edits ••• N of M" pill's N came from a clock estimate, not a count of
clauses the analysis had actually finished judging. `fe:review/logic/runProgress.ts`'s
`countFinished` now counts clauses whose row holds a verdict, and `useFinishedProgress` keeps the
highest count shown so a slow poll never shows fewer. The rule's own words also said "about" how
many clauses are done, describing the old estimate; that wording was corrected directly on the
book page (not through this change note) to say the note counts how many clauses have finished
their run. By the time this slice is read, the book and the code already agree.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.run-playbook.r.the-pane-shows-words-states | changed | part-4-requests/legal-document/run-playbook.md | text kept unchanged here (the rule's own words were already corrected on the page by a sibling commit); the code's count now matches it; why: rule-differs:legal-document.run-playbook.r.the-pane-shows-words-states.clock-estimate-not-finished-count, t.02, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.lb-842-finished-clause-count
why: the running pill's note counted a clock estimate instead of the clauses actually finished; the code now counts finished clauses, matching the rule's own corrected words
decisions: []
added: []
changed: [legal-document.run-playbook.r.the-pane-shows-words-states]
removed: []
```

### part-4-requests/legal-document/run-playbook.md, 2. Rules

#### legal-document.run-playbook.r.the-pane-shows-words-states · The pane's states are the Word add-in's
**While** a request document's Playbook tab is open, **the system shall** show the Word add-in's states and no others: before a run, the chosen playbook's clauses with the line "These are the playbook’s clauses. Run it to check your document against them." and Run; while a run goes, the list with a note at its foot that counts how many of the playbook's clauses have finished their run, never going down and never more than the total; after a run that failed, "Couldn't run the playbook" with the reason, Re-run playbook and Run another playbook; and a search or filter with nothing in it says so, with a way back to all clauses.
