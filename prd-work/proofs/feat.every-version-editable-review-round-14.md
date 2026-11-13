---
id: proof-review.every-version-editable.round-14
kind: proof-review
slice: feat.every-version-editable
reviewed_by: proof-reviewer-lb-561-round-14
round: 14
status: done
---

# Proof review: feat.every-version-editable, round 14

Scope: closing round. Re-check of round 13's findings r13.01-r13.04
(prd-work/proofs/feat.every-version-editable-review-round-13.md) on the two rows they name, as written in
prd/proofs.md now, judged against legal-document/add.md (r.who-may-add), legal-document/edit-in-place.md
(r.restart-approval-after-a-closed-tab), legal-intake-settings/legal-intake-create-request.md and
feature-intake-submit.md. The two request-delete rows passed in round 13 and were not re-read. The other 42 rows
are agreed and were not re-read. Book only; nothing was run.

Status of round 13's findings:
- r13.01 (blocking): fixed. Priya now ticks Mutual NDA before picking Empty Paper.docx, and the book runs
  templates before files (legal-intake-create-request.md:287), so a paper is made before the failing one; the expected
  checks the editable-doc and stored-file counts against Q0 and names the Mutual NDA first draft in fail if.
- r13.02 (not blocking): partly fixed, still open. Q0 is now read after Priya picks both, so the count side is right.
  But the expected still says "no row, file or doc names Empty Paper.docx", and the book says the form stores the file
  as it is picked (feature-intake-submit.md:29). That stored file is inside Q0 and names Empty Paper.docx, so a right
  build fails the row. Drop "file" from that phrase, or say the pick-time file does not count.
- r13.03 (blocking): fixed. Ben edits v1 and closes after Ana; Ana closes two tabs; v1 must hold exactly 2 marks, one
  each; Ana's Keep it must leave Ben's mark; Ben is asked at his next open.
- r13.04 (blocking): fixed for the Restart approval run (v3 holds Ben's mark across it and must keep it). Its other
  half, the run where Priya answers the approval of v3, is still not tested with another version marked: see r14.01.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 2 |
| findings, blocking | 1 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | does it still pass? | verdict |
|---|---|---|---|
| proof.ana-types-into-v1-in-place | agreed, not re-read | n/a | pass |
| proof.two-versions-typed-at-once-meet-no-clash | agreed, not re-read | n/a | pass |
| proof.an-edit-clears-v2s-approval | agreed, not re-read | n/a | pass |
| proof.editing-v1-waiting-for-approval-asks-to-restart | agreed, not re-read | n/a | pass |
| proof.ana-marks-v1-and-v3-each-their-own | agreed, not re-read | n/a | pass |
| proof.accept-all-on-v1-leaves-v3s-marks | agreed, not re-read | n/a | pass |
| proof.v1-opens-as-its-own-word-file | agreed, not re-read | n/a | pass |
| proof.v2s-word-file-comes-back-after-v3-came | agreed, not re-read | n/a | pass |
| proof.a-delete-erases-every-versions-doc | agreed, not re-read | n/a | pass |
| proof.a-thread-on-v1-stays-when-v1-is-edited | agreed, not re-read | n/a | pass |
| proof.v1s-word-file-carries-v1s-threads | agreed, not re-read | n/a | pass |
| proof.a-signed-nda-locks-every-version | agreed, not re-read | n/a | pass |
| proof.a-comparison-takes-v1-as-it-stands | agreed, not re-read | n/a | pass |
| proof.a-new-version-while-v2-is-on-show-is-v4 | agreed, not re-read | n/a | pass |
| proof.v3-keeps-its-own-doc-when-v4-comes | agreed, not re-read | n/a | pass |
| proof.a-word-session-on-v1-refuses-sending-v3 | agreed, not re-read | n/a | pass |
| proof.the-last-stored-version-keeps-its-live-doc | agreed, not re-read | n/a | pass |
| proof.an-edited-v1-leaves-as-it-stands | agreed, not re-read | n/a | pass |
| proof.a-cleared-approval-writes-one-line-and-tells-nobody | agreed, not re-read | n/a | pass |
| proof.a-word-edit-clears-v2s-approval | agreed, not re-read | n/a | pass |
| proof.ana-edits-v1-and-v3-in-one-burst | agreed, not re-read | n/a | pass |
| proof.a-kept-comparison-is-made-again-when-opened | agreed, not re-read | n/a | pass |
| proof.a-delete-removes-each-versions-word-file | agreed, not re-read | n/a | pass |
| proof.a-word-comment-on-v1-is-a-v1-thread-at-the-next-sync | agreed, not re-read | n/a | pass |
| proof.a-chat-proposes-into-v2-while-v1-is-on-show | agreed, not re-read | n/a | pass |
| proof.ana-accepts-one-and-rejects-one-of-clavias-changes-on-v2 | agreed, not re-read | n/a | pass |
| proof.a-file-becomes-the-northwind-nda-and-then-its-v2 | agreed, not re-read | n/a | pass |
| proof.deleting-the-nda-takes-its-threads-and-keeps-the-email | agreed, not re-read | n/a | pass |
| proof.each-download-of-v1-is-a-fresh-copy-for-its-presser | agreed, not re-read | n/a | pass |
| proof.ana-edits-v3-twice-in-one-burst-and-once-after | agreed, not re-read | n/a | pass |
| proof.leaving-v2-after-edits-and-restarting-asks-priya-again | agreed, not re-read | n/a | pass |
| proof.priya-reads-the-marks-and-cannot-type | agreed, not re-read | n/a | pass |
| proof.the-first-open-in-word-makes-rq-1750s-folder-once | agreed, not re-read | n/a | pass |
| proof.an-old-v1-opens-as-its-own-word-copy | agreed, not re-read | n/a | pass |
| proof.an-untouched-word-session-on-v1-closes-with-no-version | agreed, not re-read | n/a | pass |
| proof.reconnecting-v1s-word-file-catches-up-in-order | agreed, not re-read | n/a | pass |
| proof.switching-to-v1-shows-v1s-own-run | agreed, not re-read | n/a | pass |
| proof.no-save-as-version-on-any-version | agreed, not re-read | n/a | pass |
| proof.an-empty-docx-adds-nothing-and-says-why | agreed, not re-read | n/a | pass |
| proof.only-legal-and-priya-while-submitting-add | (a) r13.01's build: the submit run adds papers one by one and on the failing paper deletes the request and legal_document rows but leaves the editable doc and stored file it made for the Mutual NDA first draft: no, Priya now ticks Mutual NDA first and the run takes templates before files (legal-intake-create-request.md:287 "in template order and then file order"), so that draft is made before Empty Paper.docx fails, and the editable-doc and stored-file counts against Q0 catch it; (b) undo removes the editable doc but keeps the draft's stored file: no, the stored-file count catches it; (c) the dialog still calls Add per paper after the request: no, run part and the refused Priya call catch it; (d) a right build that keeps the file the form stored when Priya picked Empty Paper.docx (feature-intake-submit.md:29 "the form uploads the file to platform storage as it is picked") | (a)-(c) no; (d) a right build fails the row, see r13.02, still open | fix (wording, not blocking) |
| proof.a-delete-is-refused-while-a-copy-cannot-be-erased | agreed, not re-read | n/a | pass |
| proof.a-request-delete-is-refused-while-a-copy-cannot-be-erased | pass, not re-read (passed in round 13) | n/a | pass |
| proof.a-request-without-copies-goes-with-its-thread-and-keeps-its-email | pass, not re-read (passed in round 13) | n/a | pass |
| proof.a-closed-tab-after-editing-v1-asks-at-the-next-open | (a) r13.03's builds: one mark slot per version that the latest closer overwrites: no, Ben closes after Ana and v1 must hold 2 marks naming Ana and Ben; a new mark per close: no, Ana closes T1 and T2 and v1 must hold exactly 2; Keep it clears every mark on the version: no, Ben's mark must stay after Ana's Keep it; (b) r13.04's build on the Restart path: Legal Document \| Approval writes the version list back with every mark cleared: no, v3 holds Ben's mark at Restart approval on v1 and must keep it; (c) the answered-approval path of the same automation (Priya approves v3) clears every version's mark, not only v3's: yes, at that moment v1 has no mark (Ana's Keep it after the reload cleared it) and no other version holds one, so nothing reads another version's mark across that run; (d) a mark kept after the reload-then-Keep it: no, Ana's last open in B1 would show a dialog for v1 | yes for (c) | fix |
| proof.ben-edits-v2-and-v3-in-word-one-line-each | agreed, not re-read | n/a | pass |
| proof.ana-sends-edited-v1-from-the-send-dialog | agreed, not re-read | n/a | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| r13.02 | proof.only-legal-and-priya-while-submitting-add | wrong-answer | still open from round 13: Q0 is now read after the pick, but the expected still says "no row, file or doc names Empty Paper.docx"; the form stores that file as it is picked (feature-intake-submit.md:29 "the form uploads the file to platform storage as it is picked"), the run never wrote it, and the Q0 count keeps it, so a right build fails this phrase | drop "file" from "no row, file or doc names Empty Paper.docx" (keep the Q0 count), or say the file the form stored at pick time does not count | no |
| r14.01 | proof.a-closed-tab-after-editing-v1-asks-at-the-next-open | wrong-build-passes | the rule says the mark is cleared once "the approval is answered" and "every writer of the version list shall keep the mark it does not change". The answer path of Legal Document \| Approval is the one writer meant to clear marks, so the likeliest bug is that it clears every version's marks. When Priya approves v3, v1's mark was already cleared by Ana's Keep it after the reload, and no other version holds a mark, so a build whose approve answer writes the version list back with all marks cleared passes. Round 13's r13.04 named this run; the fix covered only the Restart approval run | leave a mark standing on another version when Priya approves v3: e.g. Ben edits v1 (now waiting on the new ask) and closes his tab before Priya approves v3; expected: after Priya approves v3, v1's entry still holds Ben's mark and Ben's next open shows the dialog naming v1 (change "on Ben's last open no dialog shows" to match); fail if: the answer to v3's approval clears another version's mark | yes |
