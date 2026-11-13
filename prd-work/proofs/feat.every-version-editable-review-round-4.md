---
id: proof-review.every-version-editable.round-4
kind: proof-review
slice: feat.every-version-editable
reviewed_by: proof-reviewer-lb-561-round-4
round: 4
status: done
---

# Proof review: feat.every-version-editable, round 4 (LB-561)

A fresh reviewer: wrote no row, no book page and no earlier round. Read from the book only, never code. Scope: the 37 draft rows in prd/proofs.md whose proves names a feat.every-version-editable.scope.* id (`feature_proofs.py check prd --feature feat.every-version-editable`: P20 to P26 at 0). Read in full: the 14 new rows (proof.a-word-comment-on-v1-is-a-v1-thread-at-the-next-sync to proof.switching-to-v1-shows-v1s-own-run), the 2 rewritten rows (proof.an-edited-v1-leaves-as-it-stands, proof.accept-all-on-v1-leaves-v3s-marks, each against its committed text), and the rows of round 3's findings (proof.a-cleared-approval-writes-one-line-and-tells-nobody, proof.a-word-edit-clears-v2s-approval, proof.a-kept-comparison-is-made-again-when-opened). The other 18 rows were read for a wrong build and for anything that contradicts S3's rule sentences. Each row was judged against its rule's sentence in prd-work/slices/slice.legal-document-every-version-editable/chg.md section 3 where the rule is there, else against the book page (prd/answers/legal-document-*.md, legal-comment-sync-comment.md, part-4-requests/legal-email/00-about.md). States rows read: screen.request-page, screen.request-doc-playbook, screen.home-screen.

Round 3 findings, re-checked against the rows as they stand now:
- ev3.01 (proof.an-edited-v1-leaves-as-it-stands): fixed. S3 changed the rule to "sends the newest for signature"; the row now sends v2, the newest, edited to 'thirty months', and the call names only the Northwind NDA and v2, with no file, handle or text, so the prover cannot pick the words.
- ev3.02 (proof.a-cleared-approval-writes-one-line-and-tells-nobody): fixed. Notices and mails of Priya, Ana, Ben, Mia and RQ-1750's assignee are each counted before and after 5 minutes.
- ev3.03 (proof.a-word-edit-clears-v2s-approval): fixed. v3, the newest, is approved by Priya and untouched, and must keep her approval while Ben's Word edits come back into v2 and v1.
- ev3.04 (proof.a-kept-comparison-is-made-again-when-opened): fixed. The redline's versions are read after v1's save and before Ana opens it (still 1).
- ev3.05 (proof.a-cleared-approval-writes-one-line-and-tells-nobody): fixed. A second save (' (mutual)') within 2 minutes must not add a second approval or edited line.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 37 |
| proofs with a wrong build tried | 37 |
| rules and journey steps checked against their row | 44 |
| findings, blocking | 1 |
| findings, not blocking | 2 |

(44 distinct rules in the rows' proves; the 17 ripple and kind ids beside them were checked with their rules. No journey step runs this feature's actions.)

## 2. Every proof
| proof | wrong build tried | does it still pass? | verdict |
|---|---|---|---|
| proof.ana-types-into-v1-in-place | v1 typed into but the save lands in the newest's live doc; the edited line points at the current version | no: v1's own doc holds 'eighteen months', v3 still at R3, the line must point at v1 | pass |
| proof.two-versions-typed-at-once-meet-no-clash | one clash check per document, not per version | no: the first edits on v2 and v3 must meet no clash, the second on v2 must | pass |
| proof.an-edit-clears-v2s-approval | only a typed save clears; or every version's approval cleared | no: accept on v1 and apply on v3 must clear, untouched v4 keeps its approval | pass |
| proof.editing-v1-waiting-for-approval-asks-to-restart | the dialog only on the newest; or shown to everyone who opened v1 | no: Ana is asked on v1, Ben who typed nothing is not | pass |
| proof.ana-marks-v1-and-v3-each-their-own | marks kept in one document-wide list drawn on every version | no: v1's mark must not show on v3 or v2, v2 at R2 with 0 changes | pass |
| proof.accept-all-on-v1-leaves-v3s-marks | (a) Accept all settles the newest's marks; (b) Show changes lists the newest's Clavia changes on any version; (c) the single Accept and Reject in Show changes still write to the newest's live doc while ⋯ is per version | (a), (b) no: v1 must end with 0 marks, v3 at R3 with 2 open changes, v1's list empty; (c) yes: v1 never holds a change of Clavia's, so no single Accept or Reject is pressed on an older version in this row or any other (ev4.01) | fix |
| proof.v1-opens-as-its-own-word-file | one Word file per document, made from the newest | no: v1's file holds 'one year', Ben joins Ana's v1 file, v3's is another file | pass |
| proof.v2s-word-file-comes-back-after-v3-came | the session's words land in the newest when a newer version came in between | no: v3 still at R3, v2 holds 'three years' | pass |
| proof.a-delete-erases-every-versions-doc | only the newest's live doc erased; docs erased after the row | no: H1, H2, H3 each read back as nothing, every erase step before the row's | pass |
| proof.a-thread-on-v1-stays-when-v1-is-edited | the edit re-anchors the thread on the newest, or rewrites its quote | no: C1 stays on v1 quoting 'one year', v2 does not list it | pass |
| proof.v1s-word-file-carries-v1s-threads | a Word comment lands on the newest; a Clavia thread is pushed into every version's file | no: the thread is on v1, v3's file holds neither comment | pass |
| proof.a-signed-nda-locks-every-version | the lock checked on the newest only; apply and undo calls written server side | no: v1, v2, v3 each refuse 'x' with the signing line, both calls refused, docs at R1 to R3 | pass |
| proof.a-comparison-takes-v1-as-it-stands | the older side read as stored | no: 'one year' must show nowhere, Term not marked | pass |
| proof.a-new-version-while-v2-is-on-show-is-v4 | the new version numbered after the version on show; or the upload overwrites v2's doc | no: v4 is required, v2 keeps 'thirty months' | pass |
| proof.v3-keeps-its-own-doc-when-v4-comes | an upload replaces the newest's text in its doc | no: v3 holds 'three years (mutual)', four distinct handles | pass |
| proof.a-word-session-on-v1-refuses-sending-v3 | the send checks only the session of the version being sent | no: the send of v3 must be refused while v1's session is open | pass |
| proof.the-last-stored-version-keeps-its-live-doc | v3 takes the live doc D and v2 goes read only; v2 gets a snapshot doc; v1 made editable | no: v2 must be D with 'thirty months (mutual)', v3 its own handle, v1 read only with its file F1 | pass |
| proof.an-edited-v1-leaves-as-it-stands | download and email read v1's stored file; the envelope's document made from v2's stored file | no: the file and the attachment must read 'eighteen months', the envelope 'thirty months' with no 'two years'; the call names only the document and v2 | pass |
| proof.a-cleared-approval-writes-one-line-and-tells-nobody | the clear sends the usual approval notice to the approvers or to the request's other people; a line on every save | no: five people's N0 and M0, exactly 2 lines after two saves | pass |
| proof.a-word-edit-clears-v2s-approval | the Word edit clears the newest's approval; it restarts v1's waiting approval | no: untouched v3 keeps Priya's approval, v1 equals W1, no restart dialog | pass |
| proof.ana-edits-v1-and-v3-in-one-burst | the burst kept per person per document; the last editor set only on the newest | no: Ana's v3 line, Ben's v1 line, no fourth line, Ben then Ana as last editor | pass |
| proof.a-kept-comparison-is-made-again-when-opened | made again in place; made again eagerly on v1's save | no: Ben's note stays on the redline's v1, 1 version before the open, 2 after, no third | pass |
| proof.a-delete-removes-each-versions-word-file | only the newest's Word file deleted; a later clean-up run; Ben's open tab saves the file back | no: W1 and W3 gone in the delete's run, WM kept, folder read after Ben's 'x' | pass |
| proof.a-word-comment-on-v1-is-a-v1-thread-at-the-next-sync | the native comment lands on the newest version; synced only once the file goes idle; a reply makes a second thread | no: the thread must show within 2 minutes while Ben types, on v1, with the Word comment's id, and stay 1 after the reply | pass |
| proof.a-chat-proposes-into-v2-while-v1-is-on-show | the chat proposes into the version on show; the answer names no version; a requester's ask writes | no: both changes on v2, v1 at R1, each answer names v2, Priya's ask writes nothing | pass |
| proof.ana-accepts-one-and-rejects-one-of-clavias-changes-on-v2 | Accept settles every open change; the list shows people's changes; a requester gets Accept | no: Reject must still drop ' and its affiliates', Ben's change stays open and never listed, Priya sees no buttons; v2 keeps H2 | pass (see ev4.02) |
| proof.a-file-becomes-the-northwind-nda-and-then-its-v2 | the second file makes a second document; the title keeps '.docx'; no Version line | no: exactly 1 document titled 'Northwind NDA' with 2 versions and 2 Version lines | pass |
| proof.deleting-the-nda-takes-its-threads-and-keeps-the-email | only the newest version's threads deleted; the email row or its line touched | no: C1 (on v1) and C3 both gone, CM kept, E and D unchanged, step order read from the run | pass |
| proof.each-download-of-v1-is-a-fresh-copy-for-its-presser | the copy made from v1's stored file; a kept link reused | no: 'eighteen months' in the file, L2 differs from L1, Ben gets nothing from L1 | pass |
| proof.ana-edits-v3-twice-in-one-burst-and-once-after | one line per document per 10 minutes, any person; a line per save | no: Ben's minute 5 line, none at minute 4, Ana's at minute 11 | pass |
| proof.leaving-v2-after-edits-and-restarting-asks-priya-again | Restart asks on the newest; restart with no withdrawal; a stale typed flag asks on a later visit | no: the run withdraws W2 then asks on v2, W3 unchanged, no dialog after the visit with no typing | pass |
| proof.priya-reads-the-marks-and-cannot-type | the reader view hides people's marks on the newest only; an older version is typeable for a requester | no: v1 and v3 both checked for plain text, Clavia's drawn, no 'x' | pass |
| proof.the-first-open-in-word-makes-rq-1750s-folder-once | a folder per document; a file per person | no: one folder more than F0, exactly 2 files, Ben in Ana's file | pass |
| proof.an-old-v1-opens-as-its-own-word-copy | an old v1 opens the shared editor file S | no: E0 and L0 unchanged after the v1 press, v1's copy reads 'one year' | pass |
| proof.an-untouched-word-session-on-v1-closes-with-no-version | an untouched session never closes; a close adds a version; v3's words land in v1 | no: both sessions carry a reclaimed time, still 3 versions, v1 at R1 | pass |
| proof.reconnecting-v1s-word-file-catches-up-in-order | the catch-up writes file changes into the newest version; it carries the queue out of order | no: v3 at R3, no thread on v3, the run's order read | pass |
| proof.switching-to-v1-shows-v1s-own-run | one run per document shown on every version; a run that ends while another version is on show replaces that list; the apply goes into the newest | no: v1 shows the empty tab first, v2's Term card keeps Undo after v1's run, v1 at R1 after apply and undo | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| ev4.01 | proof.accept-all-on-v1-leaves-v3s-marks | wrong-build-passes | the rule (chg.md section 3, legal-document.accept-reject-change.r.settles-only-the-version-on-show) names Accept and Reject as well as Show changes and ⋯, but no row of the feature presses a single Accept or Reject on an older version: here v1 holds no change of Clavia's, so Show changes on v1 lists nothing; proof.ana-accepts-one-and-rejects-one-of-clavias-changes-on-v2 settles on v2 while v2 is the newest. A build whose ⋯ items are per version but whose Show changes Accept and Reject still settle the change in the newest version's live doc passes every row | in the setup, have Clavia's chat proposal ' and its affiliates' go into v2 while v2 is the newest, then upload v3 (as now, with Ana's v3 Term change); in the action, pick v2, press Show changes and Accept on Clavia's change; then: v2's Confidentiality ends ' and its affiliates' with no mark and v2's list says 'No changes to review.'; v3 still at R3 with its own marks open; fail if: the Accept writes into v3 or v3 changes | yes |
| ev4.02 | proof.ana-accepts-one-and-rejects-one-of-clavias-changes-on-v2 | weak-expected | 'on v1 Show changes says No changes to review.' is read after v2's Clavia changes are already settled, so a list that pulls Clavia's open changes from the newest version would also be empty there; the check does not show the version split it seems to | optional: press Show changes on v1 before Ana settles v2's changes, and expect 'No changes to review.' then | no |
| ev4.03 | proof.a-word-comment-on-v1-is-a-v1-thread-at-the-next-sync | weak-expected | the rule's "at the next sync, within a minute or two" is checked as 'within 2 minutes', but the test reads every 15 seconds from Ana's page and does not say the page is not reloaded; a thread that shows only on reload still passes the screen part if the tester reloads | optional: say 'with no reload' for Ana's reads | no |
