---
id: proof-review.every-version-editable.round-8
kind: proof-review
slice: feat.every-version-editable
reviewed_by: proof-reviewer-lb-561-round-8
round: 8
status: done
---

# Proof review: feat.every-version-editable, round 8 (LB-561, closing round)

A fresh reviewer: wrote no row, no book page and no earlier round. Read from the book only, never code. `feature_proofs.py list prd --feature feat.every-version-editable`: 0 rules need a row, 0 have none; 0 journey steps run this feature's actions. This round re-checks round 7's findings ev7.01 to ev7.04 on the one draft row proof.no-save-as-version-on-any-version (prd/proofs.md line 111). It proves the removed rule legal-document.save-version.r.save-as-version-freezes-the-live-doc, its ripple rows legal-document.save-version~legal-document.l.request and legal-document.save-version~legal-activity.l.request, and feat.every-version-editable.scope.saving, from dec.2026-11-03.save-as-version-is-removed. It was judged against prd/part-4-requests/legal-document/save-version.md (who_may: actor.lawyer, actor.legal-admin), prd/part-4-requests/legal-document/edit-in-place.md (r.each-save-records-its-editor, the older-version edited line, r.one-edit-line-per-version-or-per-document and its example x.ana-edits-v1-and-v3-in-one-burst), and prd/screens/part-4-requests.md (screen.request-page.version-save marked removed, screen.request-page.version-menu-item, screen.request-page.live-doc-more). Mia is actor.legal-admin in every other row of prd/proofs.md, so her use here is consistent. The states table names this row under screen.request-page normal. The other 37 rows are agreed and not re-read.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 1 |
| proofs with a wrong build tried | 1 |
| rules and journey steps checked against their row | 4 |
| findings, blocking | 0 |
| findings, not blocking | 2 |

(Section 2 has a line for all 38 rows: 1 read and tried this round, 37 agreed and not re-read. Round 7's findings: ev7.01 fixed, ev7.02 fixed, ev7.03 fixed, ev7.04 fixed.)

### Round 7 findings re-checked
| id | status | how it was checked |
|---|---|---|
| ev7.01 | fixed | the when now reads the three menus on v1 after 'eighteen months' is Saved, types ' (mutual)' into v2, waits for Saved and reads v2's three menus again; fail if: Save as Version shows on any version, before or after typing. A build that draws it on a typed-into version fails |
| ev7.02 | fixed | the when adds a reload, a reopen of the NDA, its version list and the Activity tab; the expected reads the list, Activity and the stored count after the reload, with fail if: a version or a Version line appears after the reload. A freeze-on-next-load build fails |
| ev7.03 | fixed | Mia (actor.legal-admin), in her own browser, reads the three menus on v1 and v2; fail if names Mia. An Admin-only leftover fails |
| ev7.04 | fixed | the row no longer names screen.request-page.doc-menu-item as a ⋯ menu; it reads "the ⋯ menu on the Northwind NDA's row in the Documents tab", which a prover can find |

## 2. Every proof
| proof | wrong build tried | does it still pass? | verdict |
|---|---|---|---|
| proof.a-chat-proposes-into-v2-while-v1-is-on-show | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.a-cleared-approval-writes-one-line-and-tells-nobody | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.a-comparison-takes-v1-as-it-stands | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.a-delete-erases-every-versions-doc | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.a-delete-removes-each-versions-word-file | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.a-file-becomes-the-northwind-nda-and-then-its-v2 | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.a-kept-comparison-is-made-again-when-opened | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.a-new-version-while-v2-is-on-show-is-v4 | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.a-signed-nda-locks-every-version | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.a-thread-on-v1-stays-when-v1-is-edited | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.a-word-comment-on-v1-is-a-v1-thread-at-the-next-sync | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.a-word-edit-clears-v2s-approval | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.a-word-session-on-v1-refuses-sending-v3 | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.accept-all-on-v1-leaves-v3s-marks | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.an-edit-clears-v2s-approval | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.an-edited-v1-leaves-as-it-stands | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.an-old-v1-opens-as-its-own-word-copy | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.an-untouched-word-session-on-v1-closes-with-no-version | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.ana-accepts-one-and-rejects-one-of-clavias-changes-on-v2 | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.ana-edits-v1-and-v3-in-one-burst | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.ana-edits-v3-twice-in-one-burst-and-once-after | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.ana-marks-v1-and-v3-each-their-own | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.ana-types-into-v1-in-place | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.deleting-the-nda-takes-its-threads-and-keeps-the-email | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.each-download-of-v1-is-a-fresh-copy-for-its-presser | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.editing-v1-waiting-for-approval-asks-to-restart | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.leaving-v2-after-edits-and-restarting-asks-priya-again | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.no-save-as-version-on-any-version | (a) Save as Version drawn on v1 or v2 only once that version has typed words (ev7.01's build); (b) a version frozen from v1's typed words on the next load of the request page or the next open of the NDA (ev7.02's build); (c) Save as Version kept behind an Admin-only check (ev7.03's build); (d) the control left only in the document row's ⋯ menu (ev7.04's place); (e) a version made from typed words when a second person opens the document; (f) the control drawn only while a version has unsaved typing and hidden once Saved; (g) one burst line for both versions, or a Version line beside the edited lines | (a) no: all three menus are read on v1 and on v2 after each was typed into and Saved; (b) no: Ana reloads, reopens the NDA and the list, and the stored count, list and Activity are read after the reload; (c) no: Mia (actor.legal-admin) reads the three menus on v1 and v2; (d) no: the row now names the ⋯ menu on the Northwind NDA's row in the Documents tab and reads it at every point; (e) mostly no: 'fail if: a version ... appears after the reload' covers Mia's open, but the stored read is placed 'after the reload', not after Mia's step (ev8.01, not blocking); (f) not a clear wrong build: the editor saves as you type and the window is too short to read reliably, and the old control froze saved words, not unsaved ones; (g) no: exactly 2 new lines, one naming v1 and one naming v2, matching legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document, and A0 plus 2 stored rows | pass |
| proof.priya-reads-the-marks-and-cannot-type | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.reconnecting-v1s-word-file-catches-up-in-order | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.switching-to-v1-shows-v1s-own-run | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.the-first-open-in-word-makes-rq-1750s-folder-once | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.the-last-stored-version-keeps-its-live-doc | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.two-versions-typed-at-once-meet-no-clash | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.v1-opens-as-its-own-word-file | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.v1s-word-file-carries-v1s-threads | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.v2s-word-file-comes-back-after-v3-came | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |
| proof.v3-keeps-its-own-doc-when-v4-comes | agreed, not re-read in round 8; the line in feat.every-version-editable-review-round-6.md stands | agreed, not re-read | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| ev8.01 | proof.no-save-as-version-on-any-version | weak-expected | the stored part is placed "after the reload", and Mia's open comes after the reload. A prover may take the stored count before Mia's step, so a build that freezes typed words when a second person opens the document is caught only by the general fail if words. Not blocking: such a build is unlikely, and "a version ... appears after the reload" already covers it | optional: say the stored reads (2 versions, v2 current, A0 plus 2 Activity rows) are taken last, after Mia's step | no |
| ev8.02 | proof.no-save-as-version-on-any-version | weak-expected | the when adds ' (mutual)' "at the end of v2's Term clause", while the stored check wants v2's Term to hold 'two years (mutual)'. If the clause ends with a full stop or more words after 'two years', a right build stores something like 'two years. (mutual)' and the check reads as failed. Wording only | optional: say "adds ' (mutual)' right after 'two years' in v2's Term clause" | no |
