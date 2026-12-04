---
slice: slice.legal-review-answer-unverify
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: loop-LB-1922
made_at: 2026-12-04T01:20:00Z
status: draft
slice_kind: bug
---

# Today: taking the verification off an answer

The code was read on branch agent/loop-lrbd6e1219a1200870ee5558d7, off origin/main (217936b408f).
The table screen, its cells and its card are on main from LB-1988 (e8ee598983c, PR #1293), so the
ticket's "no screen (backend only)" and "the cell card is not built" are stale.

## 1. The ask

> Take the verification off an answer. A person who may review the row clicks Verified on a Verified
> answer, in its card or on its open entry in the answers panel ("Verified · click to unverify"). The
> answer goes back to Not yet verified and keeps its value; who verified it and when are emptied.
> "Verification removed" shows with Undo, and History gets one line. Verified is the same place on
> screen as Verify, shown in its pressed state, so it has its own control id
> (screen.review-cell-card.verified). Nothing of it is built (`ours: no-code-yet`).

(Atlas LB-1922, routed by the book part part-10-review-tables, page
`prd/part-10-review-tables/legal-review-answer/unverify.md`, book text version 8e6768191cd0.)

Seeds given to find_touched.py: legal-review-answer.unverify.r.clicking-verified-sets-not-yet-verified,
legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification,
legal-review-answer.unverify.r.undo-verifies-it-again,
legal-review-answer.unverify.r.the-needs-review-mark-after-an-unverify.

## 2. Rows it touches

| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision all four rules are decided by | n/a: the decision is read, not changed |
| legal-review-answer | part-10-review-tables/legal-review-answer/00-about.md | reads | the thing the action acts on | n/a: the thing's own shape is read, not changed |
| legal-review-answer.c.is-in-the-queue | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the Needs review rule: what puts an answer in the review queue | n/a: the condition is read, not changed |
| legal-review-answer.f.citations | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the clicking rule: citations are left as they are | n/a: the field is read, not changed |
| legal-review-answer.f.flagged-by | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the clicking rule: the flag and who flagged are left as they are | n/a: the field is read, not changed |
| legal-review-answer.f.needs-review | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the clicking rule and the Needs review rule | n/a: the field is read, not changed |
| legal-review-answer.f.reasoning | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the clicking rule: the reasoning is left as it is | n/a: the field is read, not changed |
| legal-review-answer.f.review-state | part-10-review-tables/legal-review-answer/00-about.md | reads | named by three rules: the state an unverify sets back to Not yet verified | n/a: the field is read, not changed |
| legal-review-answer.f.unreadable | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the clicking rule: the unreadable mark is left as it is | n/a: the field is read, not changed |
| legal-review-answer.f.value | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the clicking rule: the value is kept | n/a: the field is read, not changed |
| legal-review-answer.f.verified-by | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the clicking rule and the undo rule: emptied by an unverify, put back by Undo | n/a: the field is read, not changed |
| legal-review-answer.f.verified-on | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the clicking rule and the undo rule: emptied by an unverify, put back by Undo | t.04 |
| legal-review-answer.r.an-answer-keeps-a-history-of-every-act | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the message rule: the History the line is added to | n/a: the rule is read, not changed |
| legal-review-answer.r.what-an-undo-writes-in-history | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the undo rule: what Undo writes in History | n/a: the rule is read, not changed |
| legal-review-answer.s.not-yet-verified | part-10-review-tables/legal-review-answer/00-about.md | reads | named by three rules: the state the answer goes back to | n/a: the state is read, not changed |
| legal-review-answer.s.verified | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the clicking rule and the undo rule: the state it leaves and Undo returns to | n/a: the state is read, not changed |
| legal-review-answer.unverify | part-10-review-tables/legal-review-answer/unverify.md | changes | the action this slice builds; the code must follow it (target text kept) | t.08 |
| legal-review-answer.unverify.k.time | part-10-review-tables/legal-review-answer/unverify.md | reads | named by the undo rule: the time case | n/a: the case row is read, not changed |
| legal-review-answer.unverify.r.clicking-verified-sets-not-yet-verified | part-10-review-tables/legal-review-answer/unverify.md | changes | the rule the card's control must follow (target text kept) | t.01, t.03 |
| legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification | part-10-review-tables/legal-review-answer/unverify.md | changes | the rule the message with Undo and the History line must follow (target text kept) | t.05, t.06, t.10 |
| legal-review-answer.unverify.r.undo-verifies-it-again | part-10-review-tables/legal-review-answer/unverify.md | changes | the rule Undo must follow (target text kept) | t.09 |
| legal-review-answer.unverify.r.the-needs-review-mark-after-an-unverify | part-10-review-tables/legal-review-answer/unverify.md | changes | the rule the mark must follow (target text kept) | t.07 |
| legal-review-answer.unverify.t.click-to-unverify | part-10-review-tables/legal-review-answer/unverify.md | changes | the words and hover of the control must match (target text kept) | t.02 |
| legal-review-answer.unverify.t.verification-removed | part-10-review-tables/legal-review-answer/unverify.md | changes | the message's words must match (target text kept) | t.05 |
| legal-review-answer.unverify.t.history-removed-the-verification | part-10-review-tables/legal-review-answer/unverify.md | changes | History's line must match (target text kept) | t.06 |
| legal-review-answer.unverify.x.matt-undoes-the-unverify | part-10-review-tables/legal-review-answer/unverify.md | reads | named by the undo rule: its example | n/a: the example is read, not changed |
| legal-review-answer.unverify.x.matt-unverifies-pylon | part-10-review-tables/legal-review-answer/unverify.md | reads | named by two rules: the happy-path example | n/a: the example is read, not changed |
| legal-review-answer.unverify.x.the-mark-after-unverify | part-10-review-tables/legal-review-answer/unverify.md | reads | named by the Needs review rule: its example | n/a: the example is read, not changed |
| legal-review-table.c.may-review-the-row | part-10-review-tables/legal-review-table/00-about.md | reads | named by the clicking rule: who may take a verification off | n/a: the condition is read, not changed |
| legal-review-table.r.messages-appear-as-in-intake | part-10-review-tables/legal-review-table/00-about.md | reads | named by the message rule: the one message area | n/a: the rule is read, not changed |
| legal-review-table.r.undo-stays-10-seconds | part-10-review-tables/legal-review-table/00-about.md | reads | named by the undo rule: Undo stays 10 seconds | n/a: the rule is read, not changed |

## 3. Code read

| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| pm:request-2026-11-30-review-tables.md | n/a | n/a | yes | from touched.json: the PM request the four rules quote; it is a source line of the book, not code, and no claim of this slice cites it |
| fe:data/reviewTables.ts | n/a | n/a | yes | added by reader: the sample store's answer writes — `verifyAnswer(tableId, answerId, verified)` sets `verified` and clears `verifiedBy`, and `touch` writes one History line per write |
| fe:data/reviewTablesSample.ts | n/a | n/a | yes | added by reader: the sample answer's fields — `verifiedBy` exists and no verified-on does |
| fe:clavia/reviewTables/ReviewTableScreen.tsx | n/a | n/a | yes | added by reader: the cell card's Verified control, its words and its message |
| fe:clavia/reviewTables/reviewTable.ts | n/a | n/a | yes | added by reader: `needsReview()` derives the mark, so it is not the `verified` flag |

None of these files are versioned (`<name>_<n>.<ext>`) book sources, so T5 (highest version) does not
apply to them.

## 4. What the code does now

| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The card's Verified control is drawn in its pressed state and calls `onVerify(!answer?.verified)`, so one control in one place does Verify and Unverify. | legal-review-answer.unverify.r.clicking-verified-sets-not-yet-verified | fe:clavia/reviewTables/ReviewTableScreen.tsx "onClick={() => onVerify(!answer?.verified)}" | yes |
| t.02 | Its words are not the book's: the control's title reads `Verified` and its aria-label `Unverify`, where the words and hover must read "Verified · click to unverify". | legal-review-answer.unverify.t.click-to-unverify | fe:clavia/reviewTables/ReviewTableScreen.tsx "aria-label={answer?.verified ? 'Unverify' : 'Verify'}" | no |
| t.03 | `verifyAnswer(tableId, answerId, false)` sets `verified` false and empties `verifiedBy`, and leaves the value, empty kind, reasoning, citations, flag and unreadable mark as they are. | legal-review-answer.unverify.r.clicking-verified-sets-not-yet-verified | fe:data/reviewTables.ts "a.verifiedBy = undefined" | no |
| t.04 | No verified-on is stored on an answer: the sample answer carries `verifiedBy` and no date, so when it was verified is nowhere and Undo has no date to put back. | legal-review-answer.f.verified-on | fe:data/reviewTablesSample.ts "verifiedBy?: string" | no |
| t.05 | An unverify shows a plain success toast reading "Not yet verified"; there is no message reading "Verification removed" and no Undo on it. | legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification | fe:clavia/reviewTables/ReviewTableScreen.tsx "toast.success(on ? 'Verified' : 'Not yet verified')" | no |
| t.06 | An unverify writes the History line "unverified an answer", not the book's "removed the verification". | legal-review-answer.unverify.t.history-removed-the-verification | fe:data/reviewTables.ts "touch(tableId, 'unverified an answer')" | no |
| t.07 | The Needs review mark does not come back on an unverify: the mark is derived from `needsReview`/`waiting` beside the state, a verify ends it, and an unverify sets none. | legal-review-answer.unverify.r.the-needs-review-mark-after-an-unverify | fe:clavia/reviewTables/reviewTable.ts "!answer.verified && !answer.flagged" | yes |
| t.08 | The card's Verified control goes through the one store call `verifyAnswer(table.id, a.id, on)`, which is the call any screen's Verified control presses. | legal-review-answer.unverify | fe:clavia/reviewTables/ReviewTableScreen.tsx "void verifyAnswer(table.id, a.id, on)" | yes |
| t.09 | The store hands back the answer itself and keeps no copy of who verified it or when, so the unverify path returns nothing Undo could put back. | legal-review-answer.unverify.r.undo-verifies-it-again | fe:data/reviewTables.ts "return { ...a }" | no |
| t.10 | The only Undo the screen has is the row and column removal one: `runUndo` calls `undoRemove(undo.removed)`, and no Undo exists for a verification. | legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification | fe:clavia/reviewTables/ReviewTableScreen.tsx "await undoRemove(undo.removed)" | no |

## 5. Hidden links

### Searched

| kind | how I searched | found |
|---|---|---|
| json | `grep -rn "verifiedBy\|verified" app/src/data/reviewTablesSample.ts backend/entities` and the inventory's `json_id_paths`: the answer lives in a TypeScript module, and no JSON field, filter or object holds a review answer | 0 |
| used-by | `grep -rn "verifyAnswer" app/src`: the store's own test and the table screen's card call it; nothing else keeps an answer's verification | 0 |
| history | `grep -n "history\|touch(" app/src/data/reviewTables.ts`: `touch()` pushes one line per write and nothing outside the table reads it back | 0 |
| timer | `grep -rn "setTimeout" app/src/data/reviewTables.ts app/src/clavia/reviewTables/ReviewTableScreen.tsx`: the store's own latency and the Undo's 10 seconds; no scheduled job reads an answer | 0 |
| shared-code | `grep -rn "reviewTables" app/src`: one module serves the list screen and the table screen, so both read the one store | 0 |
| copy | `grep -n "verifiedBy\|verified" app/src/data/reviewTables.ts` on `duplicateReviewTable`: a duplicate copies the table's own record only, so a copied table carries no verification of this answer | 0 |

### Found

None: no hidden link of any of the six kinds reaches this change.

## 6. Book and code disagree

| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | legal-review-answer.unverify.t.click-to-unverify | the control's words and hover read "Verified · click to unverify" | the title reads "Verified" and the aria-label "Unverify" | wrong-fact |
| d.02 | t.03, t.04 | legal-review-answer.f.verified-on | an unverify empties verified-by and verified-on, and an answer carries when it was verified, written with verified-by and emptied with it | it empties verified-by, and no verified-on is stored anywhere | wrong-fact |
| d.04 | t.05 | legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification | "Verification removed" shows in the one message area with Undo | a plain toast reads "Not yet verified", with no Undo | wrong-fact |
| d.05 | t.06 | legal-review-answer.unverify.t.history-removed-the-verification | History's line reads "removed the verification", after the person's name | the line reads "unverified an answer" | wrong-fact |
| d.06 | t.09 | legal-review-answer.unverify.r.undo-verifies-it-again | Undo sets the answer Verified again, by the person and on the date it had before | nothing keeps that person or date for Undo | wrong-fact |
| d.07 | t.10 | legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification | the Undo on the message puts the verification back | the screen's only Undo is the row and column removal one | wrong-fact |

## 7. Already true?

Answer: no
- t.01 (one control in one place, drawn pressed, toggling the state), t.07 (the Needs review mark does
  not come back) and t.08 (the one store call every screen's Verified control presses) already match
  the book and are kept.
- t.02 to t.06, t.09 and t.10 do not: the book names the control's words, the emptied verified-on,
  the "Verification removed" message with Undo for 10 seconds and History's own line, and Undo putting
  the verification back by the person and on the date it had; the app has none of them. The code must
  follow the book.

## 8. Open points for decide-cases

| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The ticket asks for a worked example for these rules: the page carries three examples, each `proof: none`, and a proof row in `prd/data/proofs.json` is write-proofs' work, not a book page this step may write. | no | t.01 |
| o.02 | The verified-on the unverify empties and Undo puts back is a new field on the sample answer, in memory for the session: no stored shape, object, automation or data source changes. | no | t.04 |
| o.03 | Undo restores the person and the date the unverify took off, from what the unverify hands back, not from whoever pressed Undo. | no | t.09 |
| o.04 | The message is the one message area the row and column removals already use (the screen's `rv-toast`), with Undo for 10 seconds. | no | t.05 |
