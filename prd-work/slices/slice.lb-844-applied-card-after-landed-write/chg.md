---
id: chg.2026-11-15.lb-844-applied-card-after-landed-write
kind: change
title: an apply whose write landed no longer ends on a Failed card
slice: slice.lb-844-applied-card-after-landed-write
status: open
---

# an apply whose write landed no longer ends on a Failed card

## 1. Why
LB-844: in the Word add-in, once an apply's write had already landed in the document, a failure
in a step after it (the font fix-up, or putting the reader's Track Changes setting back) still
turned the result into a rejected write, so the card said Failed on an edit that was really there.
`fe:word/engine/apply/run/writePhase.ts` now treats the write as done once its own sync returns;
later step failures are caught on their own and never reach the failure probe. No book row's words
change: the nearest rule, the side pane's apply-writes-into-the-live-document, already says a
successful apply marks the card applied, and the Word add-in's own apply still has no book page
(f.2026-11-13-word-ask-tab-has-no-book-page).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.apply-suggestion.r.apply-writes-into-the-live-document | changed | part-4-requests/legal-document/apply-suggestion.md | text kept unchanged; the Word add-in's apply (no page of its own) now follows it: a landed write marks the card applied even when a later closing step fails; why: sibling-differs:legal-document.apply-suggestion.r.apply-writes-into-the-live-document.word-add-in-landed-write-shown-failed, d.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.lb-844-applied-card-after-landed-write
why: a landed write in the Word add-in could still end the card on Failed when a later closing step failed; the write's own sync now decides applied or not, and later step failures are caught on their own
decisions: []
added: []
changed: [legal-document.apply-suggestion.r.apply-writes-into-the-live-document]
removed: []
```

### part-4-requests/legal-document/apply-suggestion.md, 2. Rules

#### legal-document.apply-suggestion.r.apply-writes-into-the-live-document · Apply writes the picked wording into the document, as the Word add-in writes into Word
**When** a person who may apply picks a position on a card and presses Apply as tracked change, **the system shall** put the picked wording in place of the clause's words in the live doc of the version on show (legal-document.apply-suggestion.r.apply-works-on-the-version-on-show; the built pane writes the newest only, see legal-document.run-playbook §1) as a tracked change in that person's name, with the time, and mark the card applied with Undo; **when** they pick Apply without tracking, **the system shall** put the words in plainly with no mark; **when** they pick Apply with comment, **the system shall** put them in as a tracked change and add their comment on those words.
