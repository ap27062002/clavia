---
id: chg.2026-11-12.ask-clause-chip
kind: change
title: A clause Clavia names in its answer is a chip that selects it in the document (LB-530)
status: done
---

# A clause Clavia names in its answer is a chip that selects it in the document (LB-530)

## 1. Why
LB-530: Apoorva Ankit asked on 2026-11-07 for the Claude-like citation in the Word add-in: a clause Clavia redrafts or analyses shows as a blue chip, and a click highlights that clause in the document. The book had no rule for it, so it is added from his answer, with an example. The agent writes the link (unify-apps/uacode#60928); the chip and the click are legal-brain PR #518 (slice.ask-clavia-clause-chip). No object or automation of ours changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.ask-in-pane.r.a-named-clause-is-a-chip | added | part-4-requests/legal-document/ask-in-pane.md | a clause Clavia names in its answer is a chip that selects it, or says it is not found; why: request |
| legal-document.ask-in-pane.x.ana-clicks-the-term-chip | added | part-4-requests/legal-document/ask-in-pane.md | the rule's example; why: request |
| q.legal-document-ask-in-pane-clause-chip | added | part-4-requests/legal-document/ask-in-pane.md | the question, answered by Apoorva Ankit on Atlas LB-530; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.ask-clause-chip
why: LB-530, a clause Clavia names in its answer is a chip that selects it in the document
decisions: []
added: [legal-document.ask-in-pane.r.a-named-clause-is-a-chip, legal-document.ask-in-pane.x.ana-clicks-the-term-chip, q.legal-document-ask-in-pane-clause-chip]
changed: []
removed: []
```

### part-4-requests/legal-document/ask-in-pane.md, 2. Rules

#### legal-document.ask-in-pane.r.a-named-clause-is-a-chip · A clause Clavia names in its answer is a chip that selects it in the document
**When** Clavia's answer in the Ask Clavia tab names a clause of the open document that it redrafted, analysed or flagged in that turn, **the system shall** draw the clause's heading as a small blue chip with an arrow ("Indemnification ↗"), and a click on the chip **shall** select that clause in the document; a chip whose clause is no longer in the document **shall** say so when clicked and select nothing.
