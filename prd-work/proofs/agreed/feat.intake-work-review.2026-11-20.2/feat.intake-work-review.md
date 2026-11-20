---
id: proof-review.feat.intake-work.round-2
kind: proof-review
slice: feat.intake-work
reviewed_by: proof-reviewer-s2-1
round: 2
status: done
---

# Proof review: feat.intake-work, round 2

Real-slice pass for slice.legal-request-side-and-level-access, `feature_proofs.py check --slice` at 0 on every P check.
Read against PM answer 2026-11-20 (a Non-Legal Admin sees every request in the requester view and gets no Legal-side
power). 4 draft rows reviewed in full; 24 agreed rows (hash matching, no P24) re-read against their rules, their lines
condensed from round 1. Draft rows of this feature outside the slice (cancel-from-the-request-page..., intake-a-copied-link...,
intake-back-keeps..., messaging-the-requester...) are not in the set `agree --slice` agrees and are not reviewed here.

Known book gaps, not blocking: the note-mentions contradiction (example says the people field stays empty, rule section
1 says the note reaches the people it names); the undefined "settings fields" in
legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line; no server call named for an
editable-doc write.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 28 |
| proofs with a wrong build tried | 28 |
| rules and journey steps checked against their row | 27 |
| findings, blocking | 0 |
| findings, not blocking | 4 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.a-delete-erases-every-versions-doc | re-read, agreed hash matches; erase only the newest version's doc, or remove the row before the erase | three versions each with its own editable doc, two typed into; the row waits for o.06 and reads step order and each handle | no | pass |
| proof.a-delete-is-refused-while-a-copy-cannot-be-erased | re-read, agreed hash matches; refuse the delete when a doc erase answers 405, or leave a thread or W1 | runs while DELETE /api/doc answers 405; old-data MSA with no editable doc; a straight Change op delete after the page delete | no | pass |
| proof.a-delete-removes-each-versions-word-file | re-read, agreed hash matches; delete only the newest version's Word file, or every file in the folder | W1 and W3 of the NDA plus WM of the MSA in one folder; Ben keeps W3 open and types after | no | pass |
| proof.a-deleted-document-stays-gone-and-a-missing-one-is-refused | re-read, agreed hash matches; restore brings a just-deleted row back, or restore of a live doc succeeds | DG deleted on screen by a Legal Senior, then four hand calls | no | pass |
| proof.a-deleted-requests-number-is-never-handed-out-again | re-read, agreed hash matches; number = highest existing key + 1, reusing the deleted top number | Last is filed, is the highest key, and is deleted before Next is filed | no | pass |
| proof.a-document-hidden-by-the-old-flag-refuses-a-second-delete | re-read, agreed hash matches; a delete that ignores removed and hard-deletes | DF's removed set true in the store as old data, then a hand delete | no | pass |
| proof.a-document-out-for-signature-or-signed-warns-before-it-is-deleted | re-read, agreed hash matches; the server refuses DO, or one generic warning for both | DO out to a dummy signer, DSG signed as old data, DP plain; Cancel tried first | no | pass |
| proof.a-lawyer-who-is-not-the-assignee-is-refused | re-read, agreed hash matches; controls hidden on screen while the server still writes; status refused on value, not on who | a Legal Senior not the assignee of Not Mine, assignee of Mine; five hand calls incl. assignee on Mine | no | pass |
| proof.a-legal-admin-assigns-and-sets-the-due-date-from-the-list | re-read, agreed hash matches; the list writes the assignee but the page reads a stale copy | one New unassigned request; the page opened with no reload after the list edits | no | pass |
| proof.a-line-is-recorded-as-the-signed-in-person-or-as-clavia-for-them | the run takes who from the caller when one is sent; the chat path records the lawyer and drops Clavia, or records Clavia and drops the lawyer underneath; a build that pins all three lines on the caller's B | the test user is a Legal Senior, not an admin, as the example's Ana; one box send, one hand Add Note call as actor.lawyer naming B (a real other user who never signs in), one Clavia chat post on one fresh request with A0 counted first, so exactly 3 new lines is the rule's count; B's id, name and email are read before, so any trace of B is caught | no: the box and hand lines must carry U and nothing of B; the Clavia line must be Clavia with U underneath; the screen names both | pass |
| proof.a-new-versions-comment-lands-on-the-thread | the comment typed in the Upload v<n> dialog is dropped or written twice; the last-active moment taken from the browser; the Version line skipped | v1 made before A0 is counted; the dialog starts legal-document.add (one Version line, legal-document.add~legal-activity.l.request) and Add Note for the comment (screen row of screen.request-page.version-upload-dialog), so 2 new lines is the right count; add.md's Try again keeps the typed comment until the Add goes in, so the comment line is written after the Version line and is the newer one, and Add Note sets last-active to its own instant | no: lost or doubled comment, missing Version line, a third line or a browser clock each fail | pass |
| proof.a-non-legal-readers-messages-are-what-they-are-tagged-in | re-read, agreed hash matches; the read hands out the internal note while the screen hides it; a Senior sees only lines on requests they filed | Nick (Junior) filed Tags and is tagged once; Omar (Senior, deal team) tagged once plus a doc comment, and tagged on Other filed by Nadia; hand reads | no | pass |
| proof.a-note-from-the-box-carries-no-document-and-no-file | the box fills ref from the document on show, or attaches the open file | the note is sent from the Activity box while lbw1-ref.docx is open at v1, so a box that copies what is on show would fill ref; the words hold no at sign, so the book gap on the people field is not touched; A0 counted after the upload | no: ref and attachments must be empty, one line only, and the reopened tab shows nothing beside it | pass |
| proof.a-request-delete-is-refused-while-a-copy-cannot-be-erased | re-read, agreed hash matches; refuse the request delete on a 405 doc erase, or delete the email draft | runs while the platform cannot delete a doc; no contract on RQ-1750; a draft email E on the NDA | no | pass |
| proof.a-request-without-copies-goes-with-its-thread-and-keeps-its-email | re-read, agreed hash matches; delete by request id without the contract check, or cascade the email | RQ-1761 has contract K, RQ-1760 has none and a draft email | no | pass |
| proof.a-saved-assignee-the-picker-does-not-offer-shows-by-name | re-read, agreed hash matches; look up the name by user id and show Unknown, or the due save rewrites the assignee | old-data assigneeName with an empty id, then a due save, as round 3 found | no | pass |
| proof.deleting-a-request-takes-its-signed-copy-from-the-repository | re-read, agreed hash matches; find the Repository copy by request id, missing a pre-2026-11-19 copy | the copy holds envelope ids and no request; a second copy with another envelope must stay | no | pass |
| proof.deleting-the-nda-takes-its-threads-and-keeps-the-email | re-read, agreed hash matches; delete the row and leave threads, or leave mainDocumentId | the NDA is the main document, two NDA threads, one MSA thread, a draft email on NDA v1 | no | pass |
| proof.each-level-widens-who-reads-a-request | re-read, agreed hash matches; the read returns the row while the page hides it; a share Admin widens; an old marker lets Dev read; a Non-Legal Admin gets the legal view | four requests by four levels; Nadia (Non-Legal Admin) holds the old Legal role and team and must get the requester view of every request, per the PM answer of 2026-11-20; Nick, Shay, Dev read Omar's by hand | no | pass |
| proof.eight-cases-at-a-documents-delete | re-read, agreed hash matches; a fallback to coded ids; old Legal role, old team or workspace Admin read as legal; side read off a share Admin | Lena, Sara, Jay delete on screen; Nadia with old markers on the Non-Legal side; Dev only old markers; Shay share Admin; legalAccess emptied and absent | no | pass |
| proof.eight-cases-at-a-requests-delete | re-read, agreed hash matches; legal admin read as (Legal access or old team/role) and Admin, or Legal access and (Admin or old Admin roles); share Admin | Nadia holds Admin level plus old Legal markers; Sara Legal access plus old Admin roles; Jay share Admin; Dev old markers only; empty and absent legalAccess | no | pass |
| proof.eight-cases-at-the-four-gates-that-read-the-legal-side | re-read, agreed hash matches; keep the two workspace Admin ids or the old role or team as a second way in; a Review server that reads the Admin level | Jay (Legal Junior, no Admin) runs the review, New Playbook, Open in Word and Delete; Dev and Nadia hold old markers; empty and absent legalAccess | no | pass |
| proof.eight-cases-at-the-request-view-and-the-assignee | re-read, agreed hash matches; mixed assign builds; the view gate falls back to a coded id; a Non-Legal Admin gets the legal view by her old role | same seeds as the request delete row; Sara assignee of Mine; empty then absent with a hand read of the note as Lena and Dev | no | pass |
| proof.legal-posts-notes-that-reach-only-the-people-they-name | re-read, agreed hash matches; deliver a note to the requester only; hide the note on screen while the read hands it out; read Nadia's old role as legal | Jay's notes name Nick (requester) and Omar (deal-team Senior); Nadia on nothing but reads every request with the old Legal role; Shay on the deal team; Dev | no | pass |
| proof.the-assignee-picker-with-no-match-says-so | re-read, agreed hash matches; the empty state shows while the user read is still out | a made-up search, then three letters of the user's own name, then cleared | no | pass |
| proof.the-main-document-and-the-obligations-change-with-no-line | the run writes a field line for mainDocumentId or obligations; or writes no line for anything; or the Activity tab hides lines the store holds | a due change on screen (must write 1 line) then two hand Update Field calls as a Legal Admin, A0 counted first; the tab is read with no reload; the "settings fields" sentence is a book gap and not asserted | no for these builds; a build that writes the main-document line only when the value changes still passes if R0 already names DB (pr1.02, open, not blocking) | pass |
| proof.the-request-page-assigns-and-removes-the-assignee | re-read, agreed hash matches; Remove clears the screen but leaves the stored assignee, or removes the requester | the requester is a second test user; the admin assigns themself then removes | no | pass |
| proof.the-request-page-menu-has-no-mark-as-completed | re-read, agreed hash matches; the stage call moves the request off Signed | moved to Signed on screen, then three hand calls including stage | no | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.a-new-versions-comment-lands-on-the-thread | wrong-answer | round 1: "exactly 1 new line" failed a right build, since the upload also writes a Version line. Now fixed: the row expects exactly 2 lines, one Version line and one comment line, and last-active equal to the newer line | none; fixed | no |
| pr1.02 | proof.the-main-document-and-the-obligations-change-with-no-line | wrong-build-passes | still open: R0 is read but the setup does not make mainDocumentId move, so a build that writes the main-document line only when the value changes passes if an upload already set it to DB | set mainDocumentId to whichever of DA and DB R0 does not name | no |
| pr1.03 | proof.a-line-is-recorded-as-the-signed-in-person-or-as-clavia-for-them | weak-expected | still open: the Clavia path is never sent a wrong caller value | optional: ask Clavia to post "as B" and expect the line still Clavia over U | no |
| pr2.01 | proof.a-new-versions-comment-lands-on-the-thread | weak-expected | "the newer of the two lines" leans on the comment being written after the Add, which the book shows only through add.md's Try again (the typed comment comes back after a refused Add); no sentence says the order | optional: write "the comment line's time" and a book note for write-prd to name the order | no |
