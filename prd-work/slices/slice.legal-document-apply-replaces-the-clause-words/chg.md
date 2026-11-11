---
id: chg.2026-11-11.legal-document-apply-replaces-the-clause-words
kind: change
title: Apply replaces the clause's words, and adds no copy of the next sentence
slice: slice.legal-document-apply-replaces-the-clause-words
status: open
---

# Apply replaces the clause's words, and adds no copy of the next sentence

## 1. Why
LB-586: Nishtha Sharma found that Apply left an unneeded sentence in the document; Naman Kumar traced it to `LB | review.analyse_document`. The book is right (Apply puts the picked wording in place of the clause's words); the review handed Apply a quoted sentence paired with a paragraph-length suggestion. The fix is on orbit UAT, v15, deployed; this PR adds its export `be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json`. No app code changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.apply-suggestion.r.apply-writes-into-the-live-document | changed | part-4-requests/legal-document/apply-suggestion.md | rule text kept; the code must follow it; why: rule-differs:legal-document.apply-suggestion.r.apply-writes-into-the-live-document.duplicated-sentence, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.legal-document-apply-replaces-the-clause-words
why: Apply added a second copy of the sentence after the clause, because the review's original and suggestion covered different words
decisions: []
added: []
changed: [legal-document.apply-suggestion.r.apply-writes-into-the-live-document]
removed: []
```

### part-4-requests/legal-document/apply-suggestion.md, 2. Rules

#### legal-document.apply-suggestion.r.apply-writes-into-the-live-document · Apply writes the picked wording into the document, as the Word add-in writes into Word
**When** a person who may apply picks a position on a card and presses Apply as tracked change, **the system shall** put the picked wording in place of the clause's words in the live doc of the version on show (legal-document.apply-suggestion.r.apply-works-on-the-version-on-show; the built pane writes the newest only, see legal-document.run-playbook §1) as a tracked change in that person's name, with the time, and mark the card applied with Undo; **when** they pick Apply without tracking, **the system shall** put the words in plainly with no mark; **when** they pick Apply with comment, **the system shall** put them in as a tracked change and add their comment on those words.
