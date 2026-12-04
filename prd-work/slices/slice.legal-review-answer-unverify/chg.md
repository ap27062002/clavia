---
id: chg.2026-12-04.legal-review-answer-unverify
kind: change
title: Taking the verification off an answer is built on the table's cell card
slice: slice.legal-review-answer-unverify
status: open
---

# Taking the verification off an answer is built on the table's cell card

## 1. Why

Atlas LB-1922 asks for legal-review-answer.unverify: a person who may review the row presses Verified
on a Verified answer and the verification comes off, with "Verification removed" and Undo, and one
History line. The book's page already names the action, its four rules and its three screen-text rows,
all `status: decided` (dec.2026-10-27.pm-is-the-reference), so this is a code error: the app has the
control and the store call, and lacks the words, the verified-on, the message with Undo and History's
line. Every row below keeps the book's own text and the code follows it; no page of `prd/` changes.
The sample store standing in for the backend is the ticket's own decision and has no book row. The
ticket's "Screen: no screen (backend only)" and "the cell card is not built" are stale: LB-1988
(e8ee598983c, PR #1293) built the table screen, its cells and its card.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-review-answer.unverify | changed | part-10-review-tables/legal-review-answer/unverify.md | target text kept; the code must follow it: taking the verification off an answer, from its card, with Undo and History; why: t.01, d.01, d.04, d.06 |
| legal-review-answer.unverify.r.clicking-verified-sets-not-yet-verified | changed | part-10-review-tables/legal-review-answer/unverify.md | target text kept; the code must follow it: the state goes back to Not yet verified, verified-by and verified-on are emptied, and the value, empty kind, reasoning, citations, flag and unreadable mark stay; why: t.02, t.03, d.02 |
| legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification | changed | part-10-review-tables/legal-review-answer/unverify.md | target text kept; the code must follow it: the one message area shows Verification removed with Undo, and History gets one line; why: t.05, t.06, d.04, d.05, d.07 |
| legal-review-answer.unverify.r.undo-verifies-it-again | changed | part-10-review-tables/legal-review-answer/unverify.md | target text kept; the code must follow it: Undo sets only that answer Verified again, by the person and on the date it had before; why: t.09, d.06 |
| legal-review-answer.unverify.r.the-needs-review-mark-after-an-unverify | changed | part-10-review-tables/legal-review-answer/unverify.md | target text kept; the code must follow it: the Needs review mark does not come back, and the answer is in the queue only when it carries the mark; why: t.07 |
| legal-review-answer.unverify.t.click-to-unverify | changed | part-10-review-tables/legal-review-answer/unverify.md | target text kept; the code must follow it: the control's words and hover read Verified · click to unverify; why: t.02, d.01 |
| legal-review-answer.unverify.t.verification-removed | changed | part-10-review-tables/legal-review-answer/unverify.md | target text kept; the code must follow it: the message reads Verification removed, with Undo for 10 seconds; why: t.05, d.04 |
| legal-review-answer.unverify.t.history-removed-the-verification | changed | part-10-review-tables/legal-review-answer/unverify.md | target text kept; the code must follow it: History's line reads removed the verification, after the person's name; why: t.06, d.05 |

## 3. New and changed rows in full

```change
id: chg.2026-12-04.legal-review-answer-unverify
why: taking the verification off an answer is built on the table's cell card; every book row keeps its text and the code follows it
decisions: []
added: []
changed: [legal-review-answer.unverify, legal-review-answer.unverify.r.clicking-verified-sets-not-yet-verified, legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification, legal-review-answer.unverify.r.undo-verifies-it-again, legal-review-answer.unverify.r.the-needs-review-mark-after-an-unverify, legal-review-answer.unverify.t.click-to-unverify, legal-review-answer.unverify.t.verification-removed, legal-review-answer.unverify.t.history-removed-the-verification]
removed: []
```

### part-10-review-tables/legal-review-answer/unverify.md, 2. Rules

#### legal-review-answer.unverify.r.clicking-verified-sets-not-yet-verified · Clicking Verified sets Not yet verified
**When** a person who may review the row clicks Verified on an answer, **the system shall** set its review state to Not yet verified, empty legal-review-answer.f.verified-by and legal-review-answer.f.verified-on, and leave its value, empty kind, reasoning, citations, flag and unreadable mark as they are.

#### legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification · Verification removed shows with Undo, and History gets one line
**When** a person takes a verification off, **the system shall** confirm it in the one message area with legal-review-answer.unverify.t.verification-removed and its Undo (legal-review-table.r.messages-appear-as-in-intake), and add legal-review-answer.unverify.t.history-removed-the-verification to the answer's History.

#### legal-review-answer.unverify.r.undo-verifies-it-again · Undo puts the verification back
**When** a person presses Undo on the Verification removed message while it shows (legal-review-table.r.undo-stays-10-seconds), **the system shall** send a second call that sets only that answer Verified again, by the person and on the date it had before.

#### legal-review-answer.unverify.r.the-needs-review-mark-after-an-unverify · The Needs review mark after an unverify
**When** an answer that Clavia had marked Needs review is verified and then unverified, **the system shall** not show the mark again, since a person has looked: the answer is Not yet verified with no Needs review mark; the answer is in the review queue only when it carries the mark (legal-review-answer.c.is-in-the-queue).

### part-10-review-tables/legal-review-answer/unverify.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-answer.unverify.t.click-to-unverify | screen.review-cell-card.verified | Verified · click to unverify | the answer is Verified; clicking sets it back to Not yet verified and keeps its value | legal-review-answer.unverify.r.clicking-verified-sets-not-yet-verified | n/a: no code yet |
| legal-review-answer.unverify.t.verification-removed | screen.review-cell-card.verified | Verification removed | the answer is Not yet verified again, its value unchanged; Undo for 10 seconds verifies it again, by whoever had verified it | legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification | n/a: no code yet |
| legal-review-answer.unverify.t.history-removed-the-verification | screen.review-side-panel.tab-history | removed the verification | History's line, after the person's name, for taking the verification off | legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification | n/a: no code yet |
