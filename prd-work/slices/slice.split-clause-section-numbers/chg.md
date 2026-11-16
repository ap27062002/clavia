---
id: chg.2026-11-16.split-clause-section-numbers
kind: change
title: A clause the document holds in two places shows each section, and Go to finds its quoted words
slice: slice.split-clause-section-numbers
status: open
skill_version: git:746d10f0 files:882d9a07
---

# A clause the document holds in two places shows each section, and Go to finds its quoted words

## 1. Why
Sujal Aggarwal, QA, real Word on the web, 16 Nov 2026, Mutual NDA: the playbook clause "General
Provisions" is split across the document as 8.3 Entire Agreement and 8.5 Severability, with 8.4
Assignment between them, so the run's analysis sends no `clauseText` for it. The book
(legal-document.run-playbook.r.a-clause-shows-its-section-number) only says a clause "whose place
is not found... shall show no number" — it has no case for a clause split across the document, so
before this fix the card showed no number and opening it made Word search for the clause's title,
text the document does not carry. This is a **book bug**: the book's own text no longer covers
what the app must do for a split clause, already-carried into the book by
chg.2026-11-16.split-clause-section-numbers (the book-level change note, open, pending a PM
answer). Sujal Aggarwal (engineering, playbooks owner) chose a fix in chat on 16 Nov, already
built (c0473b72): number such a clause from its reasons' quoted words (kept by the run only when
word for word in the document), one number per section, in document order, joined ", "
("8.3, 8.5"); Go to opens Word at the first quote. Apply is unchanged — such a clause still has
nothing of its own to write. This is **not yet PM-confirmed**: Legal Brain's book marks a rule
`decided` only once a PM answer confirms it (CLAUDE.md), so the rule's status moves back to
`unknown` and a new question asks Apoorva Ankit to confirm or change Sujal's built behaviour
(recommended option).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.run-playbook.r.a-clause-shows-its-section-number | changed | part-4-requests/legal-document/run-playbook.md | target text kept; already carried into the book by chg.2026-11-16.split-clause-section-numbers (done); why: rule-differs:legal-document.run-playbook.r.a-clause-shows-its-section-number.split-clause-no-number, d.01 |
| legal-document.run-playbook.x.a-split-clause-shows-each-section | changed | part-4-requests/legal-document/run-playbook.md | new example, already carried into the book; why: request |
| q.legal-document-split-clause-section-number | changed | part-4-requests/legal-document/run-playbook.md | new question, already carried into the book, open, asking Apoorva Ankit; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.split-clause-section-numbers
why: QA, 16 Nov, Mutual NDA (bug.split-clause-no-number) - a clause the document holds in two places sent no clauseText, and the book's "not found" wording had no case for it
decisions: []
added: []
changed: [legal-document.run-playbook.r.a-clause-shows-its-section-number, legal-document.run-playbook.x.a-split-clause-shows-each-section, q.legal-document-split-clause-section-number]
removed: []
bug: bug.split-clause-no-number
```

### part-4-requests/legal-document/run-playbook.md, 2. Rules

#### legal-document.run-playbook.r.a-clause-shows-its-section-number · Each clause in the review list shows its section number
**While** a run's list is on show, **the system shall** show before each clause's title the section number the document shows for that clause (for example 9.2), as Word numbers it or as it is typed at the start of the clause or of its heading; a clause with no wording of its own, because the document holds it in more than one place (for example 8.3 and 8.5, with another clause between), **shall** show each of its places' numbers once, in document order, joined by ", " (for example "8.3, 8.5"), read from the quoted words its reasons keep (kept only when word for word in the document); a clause missing from the document altogether, or one whose place cannot be found this way either, **shall** show no number. In a request document's side pane no number shows until the live doc carries Word's numbering (f.2026-11-06-the-live-doc-drops-numbering-and-tracked-changes). For now only the review list shows it, not Clavia's chat replies.
