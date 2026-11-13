---
id: proof-review.every-version-editable.round-7
kind: proof-review
slice: feat.every-version-editable
reviewed_by: proof-reviewer-lb-561-round-7
round: 7
status: done
---

# Proof review: feat.every-version-editable, round 7 (LB-561)

A fresh reviewer: wrote no row, no book page and no earlier round. Read from the book only, never code. `feature_proofs.py list prd --feature feat.every-version-editable`: 0 rules need a row, 0 have none. This round reads one new draft row, proof.no-save-as-version-on-any-version, written from dec.2026-11-03.save-as-version-is-removed. It proves the removed rule legal-document.save-version.r.save-as-version-freezes-the-live-doc, its two ripple rows (legal-document.save-version~legal-document.l.request, legal-document.save-version~legal-activity.l.request) and feat.every-version-editable.scope.saving. It was judged against prd/part-4-requests/legal-document/save-version.md (the removed rule, its ripple, its screen text), dec.2026-11-03.save-as-version-is-removed, dec.2026-11-10.every-version-stays-editable-when-saved, legal-document.edit-in-place.r.typing-into-an-older-version-makes-no-version and the older-version edited line (prd/part-4-requests/legal-document/edit-in-place.md), and the screen rows in prd/screens/part-4-requests.md. In this book "Save version" in the PM's saving answer means a version added by upload, since Save as Version was removed on 2026-11-03; the next-after-the-newest half of scope.saving is also carried by proof.a-new-version-while-v2-is-on-show-is-v4, so this row is held to the "stays editable, typing makes no version, no Save as Version" half. The other 37 rows are agreed and were not re-read; round 6's two optional findings (ev6.01, ev6.02) are not re-checked here.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 1 |
| proofs with a wrong build tried | 1 |
| rules and journey steps checked against their row | 4 |
| findings, blocking | 2 |
| findings, not blocking | 2 |

(Section 2 has a line for all 38 rows: 1 read and tried this round, 37 agreed and not re-read. Checked against the row: legal-document.save-version.r.save-as-version-freezes-the-live-doc, legal-document.save-version~legal-document.l.request, legal-document.save-version~legal-activity.l.request, feat.every-version-editable.scope.saving. No journey step runs this feature's actions.)

## 2. Every proof
| proof | wrong build tried | does it still pass? | verdict |
|---|---|---|---|
| proof.a-chat-proposes-into-v2-while-v1-is-on-show | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.a-cleared-approval-writes-one-line-and-tells-nobody | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.a-comparison-takes-v1-as-it-stands | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.a-delete-erases-every-versions-doc | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.a-delete-removes-each-versions-word-file | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.a-file-becomes-the-northwind-nda-and-then-its-v2 | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.a-kept-comparison-is-made-again-when-opened | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.a-new-version-while-v2-is-on-show-is-v4 | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.a-signed-nda-locks-every-version | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.a-thread-on-v1-stays-when-v1-is-edited | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.a-word-comment-on-v1-is-a-v1-thread-at-the-next-sync | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.a-word-edit-clears-v2s-approval | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.a-word-session-on-v1-refuses-sending-v3 | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.accept-all-on-v1-leaves-v3s-marks | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.an-edit-clears-v2s-approval | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.an-edited-v1-leaves-as-it-stands | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.an-old-v1-opens-as-its-own-word-copy | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.an-untouched-word-session-on-v1-closes-with-no-version | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.ana-accepts-one-and-rejects-one-of-clavias-changes-on-v2 | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.ana-edits-v1-and-v3-in-one-burst | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.ana-edits-v3-twice-in-one-burst-and-once-after | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.ana-marks-v1-and-v3-each-their-own | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.ana-types-into-v1-in-place | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.deleting-the-nda-takes-its-threads-and-keeps-the-email | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.each-download-of-v1-is-a-fresh-copy-for-its-presser | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.editing-v1-waiting-for-approval-asks-to-restart | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.leaving-v2-after-edits-and-restarting-asks-priya-again | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.no-save-as-version-on-any-version | (a) Save as Version drawn on an older version only (v1), on a clean v1; (b) typing into v1 adds a v3 ('Our revision') or moves the current version; (c) Save as Version drawn on a version once words were typed into it, the removed rule's own trigger; (d) a version made on the next load of the request from an older version's typed words; (e) a version made when Ana switches away from the edited v1; (f) the control left in the document row's ⋯ menu or the live doc's ⋯ menu only; (g) the edit writes a Version line beside its edited line | (a) no: v1's three menus are read with v1 on show; (b) no: exactly 2 versions stored, v2 current, no v3 and no 'Our revision' in the list, A0 plus 1 Activity rows; (c) yes: v1's menus are read only before the edit and v2 is never typed into, so a control that shows on a typed-into version is never looked at (ev7.01); (d) yes: the row runs with no reload and reads the stored versions without one, so a freeze on the next load is never triggered (ev7.02); (e) no: the stored count is read after the switch; (f) no: all three menus and the page are read on both versions; (g) no: the Activity tab must show no Version line and exactly A0 plus 1 rows | fix |
| proof.priya-reads-the-marks-and-cannot-type | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.reconnecting-v1s-word-file-catches-up-in-order | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.switching-to-v1-shows-v1s-own-run | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.the-first-open-in-word-makes-rq-1750s-folder-once | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.the-last-stored-version-keeps-its-live-doc | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.two-versions-typed-at-once-meet-no-clash | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.v1-opens-as-its-own-word-file | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.v1s-word-file-carries-v1s-threads | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.v2s-word-file-comes-back-after-v3-came | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |
| proof.v3-keeps-its-own-doc-when-v4-comes | agreed, not re-read in round 7; round 6's line stands (see feat.every-version-editable-review-round-6.md) | agreed, not re-read | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| ev7.01 | proof.no-save-as-version-on-any-version | wrong-build-passes | v1's three menus are read only before Ana types, and v2 is never typed into. The removed control's whole job was to freeze what was typed (save-version.md section 7: "saves what was typed, then adds the next version"), so the likeliest leftover is a Save as Version drawn once a version has typed words. A build that draws Save as Version on v1 after 'eighteen months' is saved (on an older version only, or on any typed-into version) passes: nobody opens v1's menus after the edit, and v2's menus are read on an untouched v2 | after Saved on v1, with v1 still on show, read the version list, the document row's ⋯ menu and the live doc's ⋯ menu again; also type one word into v2, wait for Saved, and read v2's three menus; fail if: Save as Version shows on a version after it was typed into | yes |
| ev7.02 | proof.no-save-as-version-on-any-version | wrong-build-passes | the row says "with no reload" and reads the stored versions with no reload ever made. A build that freezes an older version's typed words as a new version on the next load of the request page (or the next open of the NDA) passes: the trigger never happens in the row, so the stored 2 versions, the list and the A0 plus 1 count all hold | keep the no-reload reads, then add: Ana reloads the request page, opens the Northwind NDA and its version list; screen: v2 · Latest then v1, no v3, no 'Our revision', v1 still reads 'eighteen months'; stored: still exactly 2 versions, v2 current, RQ-1750 at A0 plus 1 Activity rows, read after the reload; fail if: a version or a Version line appears after the reload | yes |
| ev7.03 | proof.no-save-as-version-on-any-version | missing-person | only Ana (actor.lawyer, Legal role) reads the menus; the removed action's who_may also named actor.legal-admin. A build that keeps Save as Version behind an Admin-only check passes. Not blocking: the old control had one role gate for both roles (legal-document.save-version.r.who-may), so a build that drops it for Legal and keeps it for Admin is unlikely | optional: Mia (actor.legal-admin) opens the NDA, picks v1 then v2 and reads the same three menus; fail if Save as Version shows for her | no |
| ev7.04 | proof.no-save-as-version-on-any-version | not-runnable | the row names "the document's ⋯ menu (screen.request-page.doc-menu-item)", but screen.request-page.doc-menu-item is the document list row (title and v<n> · <when>), not a ⋯ menu; the document row's ⋯ menu has no id of its own (it holds screen.request-page.doc-menu-upload-new, screen.request-page.rename-version and screen.request-page.delete-document). The words "the document's ⋯ menu" still lead a prover to it, so not blocking: wording only | name it as the document row's ⋯ menu, the one holding screen.request-page.doc-menu-upload-new, screen.request-page.rename-version and screen.request-page.delete-document; keep screen.request-page.doc-menu-item for the document list if it is read too | no |
