---
id: chg.2026-11-11.legal-document-review-sheet-in-pane
kind: change
title: The review's sheets open inside the request document's side pane
slice: slice.legal-document-review-sheet-in-pane
status: open
---

# The review's sheets open inside the request document's side pane

## 1. Why
LB-541: Apoorva Ankit found View playbook clause breaking: the sheet opened across the whole page. The book is right (the pane is the Word add-in's); the code must follow it. The fix touches app/src only: `fe:review/parts/ReviewSheet.tsx`, `fe:review/sheetContainer.ts`, `fe:components/ui/sheet.tsx`, `fe:clavia/intake/DocPlaybook.tsx` and the review and page styles. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.run-playbook.r.the-pane-shows-words-states | changed | part-4-requests/legal-document/run-playbook.md | rule text kept; the code must follow it; why: rule-differs:legal-document.run-playbook.r.the-pane-shows-words-states.sheet-over-page, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.legal-document-review-sheet-in-pane
why: the review's sheets opened across the whole browser window with the whole page dimmed (LB-541)
decisions: []
added: []
changed: [legal-document.run-playbook.r.the-pane-shows-words-states]
removed: []
```

### part-4-requests/legal-document/run-playbook.md, 2. Rules

#### legal-document.run-playbook.r.the-pane-shows-words-states · The pane's states are the Word add-in's
**While** a request document's Playbook tab is open, **the system shall** show the Word add-in's states and no others: before a run, the chosen playbook's clauses with the line "These are the playbook’s clauses. Run it to check your document against them." and Run; while a run goes, the list with a note at its foot that counts about how many clauses are done; after a run that failed, "Couldn't run the playbook" with the reason, Re-run playbook and Run another playbook; and a search or filter with nothing in it says so, with a way back to all clauses.
