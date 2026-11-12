---
id: chg.2026-11-12.ask-clavia-clause-chip
kind: change
title: The Ask Clavia tab draws a named clause as a chip that selects it
slice: slice.ask-clavia-clause-chip
status: open
skill_version: git:24bf3033 files:c680f140
---

# The Ask Clavia tab draws a named clause as a chip that selects it

## 1. Why
LB-530: Apoorva Ankit asked for the clause chip on 2026-11-07. The rule is in the book (chg.2026-11-12.ask-clause-chip); the code follows it with PR #518.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.ask-in-pane.r.a-named-clause-is-a-chip | changed | part-4-requests/legal-document/ask-in-pane.md | target text kept; the code must follow it; why: rule-differs:legal-document.ask-in-pane.r.a-named-clause-is-a-chip.clause-is-plain-text, t.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.ask-clavia-clause-chip
why: the Ask Clavia tab follows legal-document.ask-in-pane.r.a-named-clause-is-a-chip
decisions: []
added: []
changed: [legal-document.ask-in-pane.r.a-named-clause-is-a-chip]
removed: []
```

### part-4-requests/legal-document/ask-in-pane.md, 2. Rules

#### legal-document.ask-in-pane.r.a-named-clause-is-a-chip · A clause Clavia names in its answer is a chip that selects it in the document
**When** Clavia's answer in the Ask Clavia tab names a clause of the open document that it redrafted, analysed or flagged in that turn, **the system shall** draw the clause's heading as a small blue chip with an arrow ("Indemnification ↗"), and a click on the chip **shall** select that clause in the document; a chip whose clause is no longer in the document **shall** say so when clicked and select nothing.
