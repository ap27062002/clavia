---
id: proof-review.feat.intake-work.round-1
kind: proof-review
slice: feat.intake-work
reviewed_by: proof-reviewer-s1
round: 1
status: done
---

# Proof review: feat.intake-work, round 1

Real-slice pass for slice.legal-request-side-and-level-access, `feature_proofs.py check --slice` at 0 on every P check
at the start. Read against PM answer 2026-11-20 (a Non-Legal Admin sees every request in the requester view and gets
no Legal-side power). 4 draft rows reviewed in full; 24 agreed rows (hash still matching, reviewed by
proof-reviewer-r3-1 in prd-work/proofs/agreed/feat.intake-work-review.2026-11-20/) re-read against their rules; their
lines below condense that review where it still holds.

Known book gaps, not blocking: the note-mentions contradiction (legal-activity.legal-intake-add-note.x.a-mention-a-document-and-a-file-reach-no-screen
says the people field stays empty, while section 1 says LB-96 sends the people a note names); the undefined "settings
fields" in legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line; no server call named
for an editable-doc write.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 28 |
| proofs with a wrong build tried | 28 |
| rules and journey steps checked against their row | 27 |
| findings, blocking | 1 |
| findings, not blocking | 2 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.a-line-is-recorded-as-the-signed-in-person-or-as-clavia-for-them | the run takes `who` from the caller when one is sent; the chat path records the lawyer and drops Clavia, or records Clavia and drops the lawyer underneath | one box send, one hand call naming B (a real other user) and one Clavia chat post on one fresh request, A0 counted first; the test user is a Legal Senior, not an admin, as the example's Ana is; only the create and raise actions write a `clavia` line, so 3 new lines is right | no: B's id, name or email on any line fails, and the Clavia line is checked for both names | pass |
| proof.a-new-versions-comment-lands-on-the-thread | the comment typed in the Upload v2 dialog is dropped, or the last-active moment is taken from the browser | one fresh request with v1, A0 counted after it; Upload a New Version with a Comment; but legal-document.add~legal-activity.l.request says the add itself writes one Version line, so the upload writes 2 lines, not 1 | a right build fails: "exactly 1 new line over A0" counts the Version line too, and the last-active moment may be the Version line's | fix |
| proof.a-note-from-the-box-carries-no-document-and-no-file | the box sends the open document and version as the line's ref, or attaches the open file | the note is sent from the Activity box while lbw1-ref.docx is open at v1, so a box that fills ref from what is on show would fill it; A0 counted after the upload | no: ref and attachments must be empty, and the reopened tab shows nothing beside the note | pass |
| proof.a-saved-assignee-the-picker-does-not-offer-shows-by-name | look up the name by user id and show Unknown, or the due save rewrites the assignee | old-data assigneeName with an empty id, then a due save, as round 3 found | no | pass |
| proof.the-main-document-and-the-obligations-change-with-no-line | the run writes a field line for mainDocumentId or obligations; or writes no line for anything | a due change on screen (must write 1 line) then two hand Update Field calls as a Legal Admin, A0 counted first; the tab is read with no reload | no for both builds; but a build that writes the main-document line only when the value really changes passes if R0 already names DB (see pr1.02) | pass |
| proof.a-delete-erases-every-versions-doc | erase only the newest version's doc, or remove the row before the erase | three versions each with its own editable doc, two typed into; the row waits for o.06 and reads step order and each handle | no | pass |
| proof.a-delete-is-refused-while-a-copy-cannot-be-erased | refuse the delete when a doc erase answers 405, or leave a thread or W1 | runs while DELETE /api/doc answers 405; old-data MSA with no editable doc; a straight Change op delete after the page delete | no | pass |
| proof.a-delete-removes-each-versions-word-file | delete only the newest version's Word file, or every file in the folder | W1 and W3 of the NDA plus WM of the MSA in one folder; Ben keeps W3 open and types after | no | pass |
| proof.a-deleted-document-stays-gone-and-a-missing-one-is-refused | restore brings a just-deleted row back, or restore of a live doc succeeds | DG deleted on screen by a Legal Senior, then four hand calls | no | pass |
| proof.a-deleted-requests-number-is-never-handed-out-again | number = highest existing key + 1, reusing the deleted top number | Last is filed, is the highest key, and is deleted before Next is filed | no | pass |
| proof.a-document-hidden-by-the-old-flag-refuses-a-second-delete | a delete that ignores removed and hard-deletes | DF's removed set true in the store as old data, then a hand delete | no | pass |
| proof.a-document-out-for-signature-or-signed-warns-before-it-is-deleted | the server refuses DO, or one generic warning for both | DO out to a dummy signer, DSG signed as old data, DP plain; Cancel tried first | no | pass |
| proof.a-lawyer-who-is-not-the-assignee-is-refused | controls hidden on screen while the server still writes; status refused on value, not on who | a Legal Senior not the assignee of Not Mine, assignee of Mine; five hand calls incl. assignee on Mine | no | pass |
| proof.a-legal-admin-assigns-and-sets-the-due-date-from-the-list | the list writes the assignee but the page reads a stale copy | one New unassigned request; the page opened with no reload after the list edits | no | pass |
| proof.a-non-legal-readers-messages-are-what-they-are-tagged-in | the read hands out the internal note while the screen hides it; a Senior sees only lines on requests they filed | Nick (Junior) filed Tags and is tagged once; Omar (Senior, deal team) tagged once plus a doc comment, and tagged on Other filed by Nadia; hand reads | no | pass |
| proof.a-request-delete-is-refused-while-a-copy-cannot-be-erased | refuse the request delete on a 405 doc erase, or delete the email draft | runs while the platform cannot delete a doc; no contract on RQ-1750; a draft email E on the NDA | no | pass |
| proof.a-request-without-copies-goes-with-its-thread-and-keeps-its-email | delete by request id without the contract check, or cascade the email | RQ-1761 has contract K, RQ-1760 has none and a draft email | no | pass |
| proof.deleting-a-request-takes-its-signed-copy-from-the-repository | find the Repository copy by request id, missing a pre-2026-11-19 copy | the copy holds envelope ids and no request; a second copy with another envelope must stay | no | pass |
| proof.deleting-the-nda-takes-its-threads-and-keeps-the-email | delete the row and leave threads, or leave mainDocumentId | the NDA is the main document, two NDA threads, one MSA thread, a draft email on NDA v1 | no | pass |
| proof.each-level-widens-who-reads-a-request | the read returns the row while the page hides it; a share Admin widens; an old marker lets Dev read; a Non-Legal Admin gets the legal view | four requests by four levels; Nadia (Non-Legal Admin) holds the old Legal role and team and must get the requester view of every request, per the PM answer of 2026-11-20; Nick, Shay, Dev read Omar's by hand | no | pass |
| proof.eight-cases-at-a-documents-delete | a fallback to coded ids; old Legal role, old team or workspace Admin read as legal; side read off a share Admin | Lena, Sara, Jay delete on screen; Nadia with old markers on the Non-Legal side; Dev only old markers; Shay share Admin; legalAccess emptied and absent | no | pass |
| proof.eight-cases-at-a-requests-delete | legal admin read as (Legal access or old team/role) and Admin, or Legal access and (Admin or old Admin roles); share Admin | Nadia holds Admin level plus old Legal markers; Sara Legal access plus old Admin roles; Jay share Admin; Dev old markers only; empty and absent legalAccess | no | pass |
| proof.eight-cases-at-the-four-gates-that-read-the-legal-side | keep the two workspace Admin ids or the old role or team as a second way in; a Review server that reads the Admin level | Jay (Legal Junior, no Admin) runs the review, New Playbook, Open in Word and Delete; Dev and Nadia hold old markers; empty and absent legalAccess | no | pass |
| proof.eight-cases-at-the-request-view-and-the-assignee | mixed assign builds; the view gate falls back to a coded id; a Non-Legal Admin gets the legal view by her old role | same seeds as the request delete row; Sara assignee of Mine; empty then absent with a hand read of the note as Lena and Dev | no | pass |
| proof.legal-posts-notes-that-reach-only-the-people-they-name | deliver a note to the requester only; hide the note on screen while the read hands it out; read Nadia's old role as legal | Jay's notes name Nick (requester) and Omar (deal-team Senior); Nadia on nothing but reads every request with the old Legal role; Shay on the deal team; Dev | no | pass |
| proof.the-assignee-picker-with-no-match-says-so | the empty state shows while the user read is still out | a made-up search, then three letters of the user's own name, then cleared | no | pass |
| proof.the-request-page-assigns-and-removes-the-assignee | Remove clears the screen but leaves the stored assignee, or removes the requester | the requester is a second test user; the admin assigns themself then removes | no | pass |
| proof.the-request-page-menu-has-no-mark-as-completed | the stage call moves the request off Signed | moved to Signed on screen, then three hand calls including stage | no | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.a-new-versions-comment-lands-on-the-thread | wrong-answer | the upload from screen.request-page.version-upload-dialog also runs legal-document.add, which writes one Version line (legal-document.add~legal-activity.l.request "gains one Version line"), so a right build adds 2 lines over A0, and "exactly 1 new line over A0" fails it; the request's last-active moment may then be the later of the two lines. The rule's own sentence names the composer and the requester's view, not the dialog | either send the comment from the Activity box instead, or expect exactly 2 new lines over A0, one Version line for v2 and one line holding the words as typed, and compare the last-active moment with the comment line only if the book says the comment is written last (else with the newest of the two) | yes |
| pr1.02 | proof.the-main-document-and-the-obligations-change-with-no-line | wrong-build-passes | the setup reads R0 but does not make mainDocumentId change: if an upload already set it to DB, a build that writes a line for the main document only when its value really changes passes | set mainDocumentId to whichever of DA and DB R0 does not name, and say so | no |
| pr1.03 | proof.a-line-is-recorded-as-the-signed-in-person-or-as-clavia-for-them | weak-expected | the Clavia path is never sent a wrong caller value, so "no value a caller sends can change either answer" is shown only on the plain path | optional: ask Clavia to post "as B" and expect the line still Clavia over U | no |
