---
id: proof-review.every-version-editable.round-10
kind: proof-review
slice: feat.every-version-editable
reviewed_by: proof-reviewer-lb-561-round-10
round: 10
status: done
---

# Proof review: feat.every-version-editable, round 10 (LB-561, closing round)

A fresh reviewer: wrote no row, no book page and no earlier round. Read from the book only, never code. Scope: the 5 rows the writer changed after round 9 (prd-work/proofs/feat.every-version-editable-review-round-9.md), each re-checked against its round-9 finding with the wrong build that round named, and read again for consistency and whether a prover can run it. Rules read: prd/part-4-requests/legal-document/add.md (r.a-versions-editable-doc-cannot-be-made, r.a-failed-add-removes-what-it-made, r.who-may-add, r.refuses-a-file-that-is-not-a-docx, the "First draft" name at line 108), edit-in-place.md (r.a-word-edit-line-per-version, r.restart-approval-after-a-closed-tab), delete.md (r.refused-until-every-copy-can-be-erased) and prd/decisions/dec.2026-11-11.nothing-is-added-when-a-versions-doc-cannot-be-made.md. `feature_proofs.py check prd --feature feat.every-version-editable`: P01 to P26 block 0; 0 rules need a row, 0 have none; 0 journey steps. The other 38 rows of the feature (43 in all, the same ids as round 9) were not re-read and keep round 9's verdict.

Round 9 findings: ev9.01 fixed, ev9.02 fixed, ev9.03 fixed, ev9.04 fixed, ev9.05 fixed, ev9.07 fixed. ev9.06, ev9.08 and ev9.09 were not blocking and are on rows outside this round's changes; not re-checked, still open as notes.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 5 |
| proofs with a wrong build tried | 5 |
| rules and journey steps checked against their row | 6 |
| findings, blocking | 0 |
| findings, not blocking | 2 |

(Section 2 has a line for all 43 rows: 5 read and tried this round, 38 not re-read with round 9's verdict. The 6 rules: add.r.a-versions-editable-doc-cannot-be-made, add.r.a-failed-add-removes-what-it-made, add.r.who-may-add, delete.r.refused-until-every-copy-can-be-erased, edit-in-place.r.a-word-edit-line-per-version, edit-in-place.r.restart-approval-after-a-closed-tab.)

## 2. Every proof
| proof | wrong build tried | does it still pass? | verdict |
|---|---|---|---|
| proof.an-empty-docx-adds-nothing-and-says-why | (ev9.01) a no-text check for the empty file, with today's fallback kept when the doc call fails (add the version read only, no editable doc, text cut); (ev9.07) an empty or damaged file refused in the browser before it is stored; (a) a Version line written and rolled back; (b) F1 to F4 left in storage; (c) a message with no reason | (ev9.01) no: damaged-nda.docx passes the .docx name-and-type check, its doc call fails, and "exactly 3 versions", "no version holds ... any text cut from damaged-nda.docx" and the fail-if on "today's fallback" catch the fallback; (ev9.07) passes, and rightly: the run part now covers only runs "that stored its file"; (a) no: A0 and no Version line; (b) no: each stored F is read; (c) no: a reason is required. One gap left in how sure the damaged file reaches the doc call (ev10.01, not blocking) | pass |
| proof.only-legal-and-priya-while-submitting-add | (ev9.02) the asker let in only for a call carrying a file, so the template's first draft at submit is refused; (a) the check reads the person named in the call; (b) the deal team let in; (c) the asker let in after the submit | (ev9.02) no: Priya ticks Mutual NDA in Our templates before Submit Request, and the expected needs 3 documents, Mutual NDA at v1 "First draft" (add.md line 108), with the fail-if on a refused or missing template draft; counts are 3 throughout; (a) no: the forged call with Ana's name; (b) no: Sam's two calls; (c) no: Priya Later.docx | pass |
| proof.a-delete-is-refused-while-a-copy-cannot-be-erased | (ev9.03) the page refuses without calling Delete while Legal Document ¦ Delete itself still deletes and erases nothing; (a) every delete refused; (b) threads or Word files removed before the refusal | (ev9.03) no: the straight Delete call as Ana must be refused with the same reason, a run must exist for it with no erase or delete step, and N0, H1 to H3, C1 and W1 are read after it; (a) no: the Acme MSA's delete must go through, A0 plus 1; (b) no: C1, W1 and the run steps are read | pass |
| proof.ben-edits-v2-and-v3-in-word-one-line-each | (ev9.04) no burst at all, one line per Word close; one line per person per version ever, no 10-minute end; (a) a per-document burst; (b) a per-version burst shared by all; (c) sync and close on separate keys | (ev9.04) no: one line per close writes 5 lines, not 3 then 4, and the minute-6 fail-if catches it; no 10-minute end writes no line at minute 17, and the fail-if catches it; (a) no: Ben's v3 line; (b) no: Ana's v2 line; (c) no: exactly 3 by A1. A right build with a window from the last edit may fail at minute 17 if the minute-6 edits come back late (ev10.02, not blocking) | pass |
| proof.a-closed-tab-after-editing-v1-asks-at-the-next-open | (ev9.05) the mark set on tab close but not on a reload after typing; (a) the ask shown to Ben; (b) the ask on every open; (c) the ask naming v3; (d) Priya told before Restart approval; (e) the mark kept after v3 is approved | (ev9.05) no: Ana types ' and its affiliates' into v1, waits for Saved and reloads with no close, and the dialog must name v1; the fail-if names "on the page reloaded after editing v1"; (a) to (e) no, as in round 9; the new step sits after Restart approval, where v1 again has a waiting ask, so it is consistent | pass |
| proof.a-delete-erases-every-versions-doc | not re-read in round 10; round 9: pass | not re-read | pass |
| proof.a-delete-removes-each-versions-word-file | not re-read in round 10; round 9: pass | not re-read | pass |
| proof.a-word-session-on-v1-refuses-sending-v3 | not re-read in round 10; round 9: pass | not re-read | pass |
| proof.an-edited-v1-leaves-as-it-stands | not re-read in round 10; round 9: pass | not re-read | pass |
| proof.deleting-the-nda-takes-its-threads-and-keeps-the-email | not re-read in round 10; round 9: pass | not re-read | pass |
| proof.a-chat-proposes-into-v2-while-v1-is-on-show | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.a-cleared-approval-writes-one-line-and-tells-nobody | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.a-comparison-takes-v1-as-it-stands | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.a-file-becomes-the-northwind-nda-and-then-its-v2 | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.a-kept-comparison-is-made-again-when-opened | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.a-new-version-while-v2-is-on-show-is-v4 | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.a-signed-nda-locks-every-version | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.a-thread-on-v1-stays-when-v1-is-edited | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.a-word-comment-on-v1-is-a-v1-thread-at-the-next-sync | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.a-word-edit-clears-v2s-approval | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.accept-all-on-v1-leaves-v3s-marks | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.an-edit-clears-v2s-approval | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.an-old-v1-opens-as-its-own-word-copy | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.an-untouched-word-session-on-v1-closes-with-no-version | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.ana-accepts-one-and-rejects-one-of-clavias-changes-on-v2 | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.ana-edits-v1-and-v3-in-one-burst | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.ana-edits-v3-twice-in-one-burst-and-once-after | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.ana-marks-v1-and-v3-each-their-own | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.ana-types-into-v1-in-place | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.each-download-of-v1-is-a-fresh-copy-for-its-presser | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.editing-v1-waiting-for-approval-asks-to-restart | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.leaving-v2-after-edits-and-restarting-asks-priya-again | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.no-save-as-version-on-any-version | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.priya-reads-the-marks-and-cannot-type | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.reconnecting-v1s-word-file-catches-up-in-order | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.switching-to-v1-shows-v1s-own-run | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.the-first-open-in-word-makes-rq-1750s-folder-once | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.the-last-stored-version-keeps-its-live-doc | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.two-versions-typed-at-once-meet-no-clash | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.v1-opens-as-its-own-word-file | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.v1s-word-file-carries-v1s-threads | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.v2s-word-file-comes-back-after-v3-came | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |
| proof.v3-keeps-its-own-doc-when-v4-comes | not re-read in round 10; round 9: pass (agreed) | not re-read | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| ev10.01 | proof.an-empty-docx-adds-nothing-and-says-why | weak-expected | the call-fails case rests on the setup's word that damaged-nda.docx reaches the doc call and fails there. A build that reads the file's text first with a strict .docx reader, refuses a file it cannot read as "no text", and keeps today's fallback for a real .docx whose doc call fails, passes: the damaged file never reaches the doc call. It passes only if the text reader cannot read a plain-text file named .docx, which the book does not say; with a reader that takes plain text (the setup's "any text cut from damaged-nda.docx" expects one) the fallback is caught. Not blocking: not a clear wrong build | optional: add "run: each damaged-nda.docx add run has a doc call step, and that step fails"; fail if: a damaged-file run refuses before any doc call | no |
| ev10.02 | proof.ben-edits-v2-and-v3-in-word-one-line-each | wrong-answer | the minute-17 session is said to hold "whether the 10 minutes count from the first line or from the last edit". The minute-6 edits may come back up to 5 minutes later (the wait allows to about minute 12), so with a window from the last edit a right build may write no line at minute 17 and the row fails it. A failing right build, not a passing wrong one | optional: start the last session at least 11 minutes after the test first sees the minute-6 edits in v2, not at a fixed minute 17 | no |
