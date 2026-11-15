---
id: chg.2026-11-15.lb-841-clause-with-no-wording
kind: change
title: a suggestion sent with none of the document's words finds its clause
slice: slice.lb-841-clause-with-no-wording
status: open
---

# a suggestion sent with none of the document's words finds its clause

## 1. Why
LB-841: the analysis sometimes sends a fallback or not-acceptable clause with no `clauseText`, no
`original` and no tracked-change segments, because its own `clauseText` was dropped for not being
word for word in the document. Apply had no words to replace and the list showed no section
number for that row. `fe:review/logic/clauseWording.ts` now finds the clause's current wording in
the document from its reasons' verified quotes, widened only to neighbouring sentences the
proposed wording carries over, and finds nothing rather than guessing when that is not clear. No
book row's words change; the book already says Apply puts the picked wording in place of the
clause's words, which the code could not do for this case until now.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.apply-suggestion.r.apply-writes-into-the-live-document | changed | part-4-requests/legal-document/apply-suggestion.md | text kept unchanged; the code now finds a clause's wording from the document when the analysis sent none, so Apply can put the picked wording in its place; why: rule-differs:legal-document.apply-suggestion.r.apply-writes-into-the-live-document.clause-with-no-wording-not-found, d.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.lb-841-clause-with-no-wording
why: a clause the analysis sent with no wording had nothing for Apply to replace; the code now finds the clause's wording from the document itself, and the book's rule is kept as written
decisions: []
added: []
changed: [legal-document.apply-suggestion.r.apply-writes-into-the-live-document]
removed: []
```

### part-4-requests/legal-document/apply-suggestion.md, 2. Rules

#### legal-document.apply-suggestion.r.apply-writes-into-the-live-document · Apply writes the picked wording into the document, as the Word add-in writes into Word
**When** a person who may apply picks a position on a card and presses Apply as tracked change, **the system shall** put the picked wording in place of the clause's words in the live doc of the version on show (legal-document.apply-suggestion.r.apply-works-on-the-version-on-show; the built pane writes the newest only, see legal-document.run-playbook §1) as a tracked change in that person's name, with the time, and mark the card applied with Undo; **when** they pick Apply without tracking, **the system shall** put the words in plainly with no mark; **when** they pick Apply with comment, **the system shall** put them in as a tracked change and add their comment on those words.
