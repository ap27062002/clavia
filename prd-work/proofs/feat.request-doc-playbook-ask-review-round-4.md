---
id: proof-review.request-doc-playbook-ask.round-4
kind: proof-review
slice: feat.request-doc-playbook-ask
reviewed_by: proof-reviewer-lb-561
round: 4
status: done
---

# Proof review: feat.request-doc-playbook-ask, round 4 (LB-561)

Read from the book only: `feature_proofs.py list` and `check` for the feature (P20 to P23, P25, P26 at 0; P24 marks 10 rows stale), the 3 rows LB-561 changed or added and the 10 stale rows in prd/proofs.md, the states table, the rule sentences as they are now (apply-suggestion, run-playbook, undo-suggestion, ask-in-pane, edit-in-place.r.a-read-only-document-says-why, edit-in-place.r.an-older-versions-edit-line-names-it), legal-document.add.r.the-last-version-stored-before (status unknown) and round 3's review. No code was read. Each stale row is judged against its rule's sentence now ("the version on show"). Rows of this feature that LB-561 did not touch and P24 does not mark were not re-reviewed.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 13 |
| proofs with a wrong build tried | 13 |
| rules and journey steps checked against their row | 15 |
| findings, blocking | 3 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | does it still pass? | verdict |
|---|---|---|---|
| proof.an-older-version-takes-no-apply | (a) the server takes the straight call and writes it into v2's live doc or the newest version's doc; (b) a build that makes an editable doc for v1 on first open | no: R2, R3, F1 and "v1 still has no editable doc" catch both; but the setup adds v3 on top of a v2 stored before, the case legal-document.add.r.the-last-version-stored-before leaves unknown, and the row reads "v2's live doc" and "v3's editable doc" whose shape that question decides (pr4.01) | fix |
| proof.an-older-version-added-since-takes-an-apply | the apply lands in v1, but its Activity line points at the current version v2 (or names no version), because the apply path writes the line from the document's current version | yes: no part reads Activity; no other row applies to an older version and reads Activity (pr4.02) | fix |
| proof.run-undo-and-ask-on-v1 | (a) run checks v2 whatever is on show; (b) Undo reverts v2; (c) Clavia reads v2; (d) Clavia's clause card Apply writes the newest version with v1 on show | (a), (b), (c) no: 'one year', no Notices row, contract naming v1, R2 and the run's tool calls catch them; (d) yes: no row applies one of Clavia's cards with an older version on show (pr4.03); also no part shows the apply landed on v1 before Undo (pr4.04) | fix |
| proof.run-lists-the-nda-worst-first | run always checks the newest, ignoring the version on show | yes for this row (v2, the newest, is on show), but run-undo-and-ask-on-v1 catches it with v1 on show; against the sentence now the row still shows the newest-on-show case right | pass |
| proof.a-new-version-keeps-the-run-on-show | Re-run checks the version Ana's page loaded (v2) after Ben's v3 lands | no: Non-solicitation must show after Re-run, as legal-document.run-playbook.x.a-new-version-lands says ("Re-run checks v3") | pass |
| proof.a-legal-admin-runs-and-applies | apply writes into a doc other than the version on show | no: v2 is on show and the newest; the live doc revision and Mia's tracked change are read | pass |
| proof.a-run-going-finishes-on-its-version | the run restarts on v3 when v3 lands | no: contract naming v2 and no Non-solicitation row catch it | pass |
| proof.apply-as-a-tracked-change | apply writes the newest whatever is on show | not by this row (newest on show); an-older-version-added-since-takes-an-apply catches it; the row's own parts (id D kept, A0+1, line pointing at v2) still match the sentence now | pass |
| proof.apply-without-tracking | words go in with a mark anyway | no: 0 tracked changes in the stored paragraph | pass |
| proof.apply-with-a-comment-starts-a-thread | thread made on the old words, or confirm on with an empty box | no: 3 readings of the off button and the thread's place on Fallback 1's words | pass |
| proof.apply-and-undo-claviass-clause-card | Clavia writes the change in its own name | no: Show changes lists no change of Clavia's and the stored change is Ana's; the older-version case of this rule is pr4.03 | pass |
| proof.clavia-answers-quoting-the-nda | Clavia's tools read every document on the request | no: the run's tool calls must read v2 only, not the MSA or v1 | pass |
| proof.undo-takes-each-apply-back | Undo takes back only the tracked changes, leaving the plain words and the comment | no: G0, N0 threads and the before-Undo reads catch it | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr4.01 | proof.an-older-version-takes-no-apply | seeded-wrong | the setup uploads v3 on top of v2, a version stored before every version was editable that holds the one live doc; what that does is legal-document.add.r.the-last-version-stored-before, status unknown, and the row reads "v2's live doc (R2)" and "v3's editable doc (R3)" whose shape that open question decides, so the row relies on an unknown rule | drop the v3 upload: seed v1 and v2 as old data, v2 the newest with the one live doc; the "back to the latest" part goes back to v2 (Run on v2, Apply on the Term card is on); stored: v1's file equals F1, v1 has no editable doc, v2's live doc is still at R2, exactly 2 versions | yes |
| pr4.02 | proof.an-older-version-added-since-takes-an-apply | weak-expected | an apply is a save (legal-document.apply-suggestion.r.history: "what typing into the document writes"), and a save into an older version writes its edited line pointing at that version, named v<n> (legal-document.edit-in-place.r.an-older-versions-edit-line-names-it); no part reads Activity, so an apply to v1 whose line points at v2 or names no version passes every row | read RQ-1750's Activity rows (A0) in the setup; add stored: exactly A0 plus 1 Activity rows, the new one 'edited Northwind NDA in place' by Ana pointing at v1; screen: the Activity tab's line names v1; fail if: the line points at v2 or names no version; add legal-document.apply-suggestion.r.history to proves | yes |
| pr4.03 | proof.run-undo-and-ask-on-v1 | missing-proof | legal-document.apply-suggestion.r.an-ask-card-applies-the-same-way applies "as apply-writes-into-the-live-document says", which now writes into the version on show; no row applies one of Clavia's clause cards with an older version on show, so a build whose Ask card Apply always writes the newest passes | after Clavia's answer, Ana asks 'make the term three years' with v1 on show and presses Apply (screen.request-doc-ask.card-apply) on Clavia's Term card; screen: v1's Term shows the card's wording as Ana's tracked change; stored: v1's Term paragraph holds it, v2's editable doc still at R2; add legal-document.apply-suggestion.r.an-ask-card-applies-the-same-way to proves | yes |
| pr4.04 | proof.run-undo-and-ask-on-v1 | weak-expected | nothing reads v1 after Apply and before Undo, so a run where the apply silently failed still passes the Undo parts | add screen: after Apply v1's Term shows T1 struck through and Fallback 1's words as Ana's, and the card shows Undo; fail if: the apply had not landed before Undo | no |
