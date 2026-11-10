---
id: proof-review.request-doc-playbook-ask.round-5
kind: proof-review
slice: feat.request-doc-playbook-ask
reviewed_by: proof-reviewer-lb-561-round-5
round: 5
status: done
---

# Proof review: feat.request-doc-playbook-ask, round 5 (LB-561)

A fresh reviewer: wrote no row, no book page and no earlier round. Read from the book only: `feature_proofs.py check` for the feature (P20 to P23, P25, P26 at 0; P24 marks 10 rows stale, as expected before `agree`), the 3 rows LB-561 changed or added and the 10 stale rows in prd/proofs.md, the rule sentences as they are now (apply-suggestion: apply-writes-into-the-live-document, apply-works-on-the-version-on-show, an-ask-card-applies-the-same-way, history; run-playbook: a-run-checks-the-document-as-word-does, where-a-run-is-kept, a-new-version-after-a-run; undo-suggestion.r.undo-takes-the-apply-back; ask-in-pane.r.clavia-answers-from-the-document; edit-in-place: a-read-only-document-says-why, an-older-versions-edit-line-names-it), legal-document.add.r.the-last-version-stored-before (status unknown) and round 4's review (now `feat.request-doc-playbook-ask-review-round-4.md`). No code was read.

Round 4 findings: pr4.01 fixed (no version is added on top of the old data any more; v1 and v2 are both stored before, v2 the newest with the one live doc, so the row no longer touches the unknown add.r.the-last-version-stored-before); pr4.02 fixed (Activity read, stored and on screen, pointing at and naming v1, history in `proves`); pr4.03 fixed (Clavia's Term card applied with v1 on show, an-ask-card-applies-the-same-way in `proves`, v2 at R2 read); pr4.04 fixed (v1 read after Apply and before Undo).

## 1. Counts
| measure | count |
|---|---|
| proofs read | 13 |
| proofs with a wrong build tried | 13 |
| rules and journey steps checked against their row | 16 |
| findings, blocking | 0 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | does it still pass? | verdict |
|---|---|---|---|
| proof.an-older-version-takes-no-apply | (a) the server takes the straight call and writes into v2's live doc; (b) the first open of v1 makes it an editable doc and lets Apply on; (c) going back to v2 leaves Apply off | no: F1, "no editable doc of v1's own", R2/T2, exactly 2 versions, all N menus read and Apply on v2 catch each | pass |
| proof.an-older-version-added-since-takes-an-apply | the apply lands in v1 but the Activity line is written from the current version v2, or quotes the clause | no: stored and screen Activity parts pointing at and naming v1, with no clause words | pass |
| proof.run-undo-and-ask-on-v1 | (a) run reads v2; (b) Undo reverts v2; (c) Clavia's tools read v2; (d) the Ask card's Apply writes the newest version; (e) the card's apply is written as Clavia's | no: 'one year', no Notices row, contract naming v1, the before-Undo read, the tool calls, v1's Term holding the card's wording as Ana's and v2 at R2 catch each | pass |
| proof.run-lists-the-nda-worst-first | run always checks the newest, ignoring the version on show | yes here (v2, the newest, is on show), but run-undo-and-ask-on-v1 catches it; the row still shows the sentence's newest-on-show case | pass |
| proof.a-new-version-keeps-the-run-on-show | Re-run checks the version Ana's page loaded (v2) after Ben's v3 lands | no: Non-solicitation after Re-run and C1 naming v3; Ana did not go back, so "the newest unless the person went back" is v3 | pass |
| proof.a-legal-admin-runs-and-applies | apply writes into a doc other than the version on show | no: v2 is on show and newest; the live doc revision and Mia's tracked change are read | pass |
| proof.a-run-going-finishes-on-its-version | the run restarts on v3 when v3 lands | no: the contract naming v2 and no Non-solicitation row catch it | pass |
| proof.apply-as-a-tracked-change | apply writes the newest whatever is on show | not by this row (newest on show); an-older-version-added-since-takes-an-apply catches it; id D kept, A0+1 and the line pointing at v2 still match the sentence now | pass |
| proof.apply-without-tracking | words go in with a mark anyway | no: 0 tracked changes in the stored paragraph | pass |
| proof.apply-with-a-comment-starts-a-thread | thread made on the old words, or confirm on with an empty box | no: 3 readings of the off button and the thread's place on Fallback 1's words | pass |
| proof.apply-and-undo-claviass-clause-card | Clavia writes the change in its own name | no: Show changes lists no change of Clavia's and the stored change is Ana's; the older-version case is in run-undo-and-ask-on-v1 | pass |
| proof.clavia-answers-quoting-the-nda | Clavia's tools read every document on the request | no: the tool calls must read v2 only, not the MSA or v1 | pass |
| proof.undo-takes-each-apply-back | Undo takes back only the tracked changes, leaving the plain words and the comment | no: G0, N0 threads and the before-Undo reads catch it | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
