---
id: book.journeys
kind: journeys
title: Journeys
status: draft
---

# Journeys

Long user stories that a tester runs from start to end.
The journey writer writes them by hand, from what each action does.
A script lists the readers and checks this page; a script never picks the steps.

The first story follows the main flow across every part: a template, an ask, the request's work,
its document in Word, an email through Outlook, and a contract review graded against a playbook.
Then come the Playbooks stories (part-2-playbooks, stepping into part 1 and part 7), and one story
for each person's own work: a request raised through Clavia, a document in Word, the chat and its
canvas, the template library, emails through Outlook, and a second pass over a contract review.

The people in these stories are made up:
- Ana, a Senior lawyer (actor.lawyer). She owns most playbooks here.
- Ben, a Junior lawyer (actor.lawyer). He may open the chat behind Ana's "Vendor MSA", so he is an editor of it.
- Raj, a Senior lawyer (actor.lawyer). He is erased from the platform part way through one story.
- Lena, an Admin on the Legal team (actor.legal-admin).
- Nora, a Non-Legal person (actor.requester).
- C1 and C2 are contracts whose reviews are under way. No action of this book starts a review, so each
  story says which version the review pinned.
- Sam, a Non-Legal salesperson on the Acme deal (actor.stakeholder). He is on RQ-1001's deal team only.
- Kim, the other side's lawyer at Acme. She is outside the company and has no Clavia account.
- RQ-1001 to RQ-1004 are requests these stories make, and E1 to E4 are emails.
- C3 is a contract opened from RQ-1001, on Kim's markup. Its review pinned NDA Standard v1, a playbook
  Ana built and published the way she built Vendor MSA.

## journey.nora-asks-and-legal-delivers · Nora asks for an NDA on the form, and legal drafts, sends and reviews it

actor: actor.requester
goal: get a mutual NDA with Acme from legal, from the request form to a reviewed contract, without learning legal's tools

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-template.create | actor.legal-admin (Lena) | lead-in: the template the request is made from | Lena presses New Template and names it "Mutual NDA". The row is written not live, with a key made from the title, and no paragraphs and no blanks yet (legal-template.create.r.a-new-template-starts-not-live) | none |
| 2 | legal-template.update | actor.legal-admin (Lena) | build | Lena types the wording, with the blanks {{counterparty}} and {{term}}, and saves. Live is still off (legal-template.update.r.editing-does-not-touch-live) | none |
| 3 | legal-template.update | actor.legal-admin (Lena) | build: approve | Lena presses Publish. Live is on, and no other field of Mutual NDA changed (legal-template.update.r.approve-sets-live-and-nothing-else) | none |
| 4 | chat-thread.seed | actor.lawyer (Ana) | the template reaches the chat (part 1) | Ana presses Create Draft on Mutual NDA's page. A conversation opens with its opening exchange already written, and no reply runs (chat-thread.seed.r.takes-what-it-is-given) | none |
| 5 | chat-thread.seed | actor.lawyer (Ana) | twice | Ana goes back and presses Create Draft again. There are now two conversations for Mutual NDA, not one, and the second handle ends in five other characters (chat-thread.seed.r.a-template-draft-is-a-new-conversation-every-time) | none |
| 6 | legal-template.update | actor.legal-admin (Lena) | change in part 3 before part 9 reads it | Lena changes the wording of the Term paragraph and saves. Mutual NDA stays live while its words change (legal-template.update.r.editing-does-not-touch-live) | none |
| 7 | legal-intake-settings.legal-intake-create-request | actor.requester (Nora) | lead-in: the ask (part 9); build | Nora opens New Request, ticks Mutual NDA, types "Mutual NDA with Acme" and presses Submit Request. RQ-1001 is on the Intake list, New, with nobody on it and due three working days later at five in the afternoon. Its thread opens with two lines: Nora's submitted line, then Clavia's line saying it went to nobody (legal-intake-settings.legal-intake-create-request.r.writes-two-lines, legal-intake-settings.legal-intake-create-request.r.routing-sets-an-owner-and-not-the-status) | none |
| 8 | legal-document.add | actor.requester (Nora's submit starts it) | build for legal-comment.sync-comment | the submit makes one document, Mutual NDA, from the template, at version 1, and one Version line is on RQ-1001's thread | none |
| 9 | legal-activity.legal-intake-update-field | actor.lawyer (Ana) | refusal: a lawyer assigns | Ana tries to give RQ-1001 to herself. It is refused, because only a legal admin assigns. The Assignee column is still empty (legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins) | none |
| 10 | legal-activity.legal-intake-update-field | actor.legal-admin (Lena) | build | Lena gives RQ-1001 to Ana. The Assignee column says Ana | none |
| 11 | legal-activity.legal-intake-change-deal-team | actor.lawyer (Ana) | build | Ana picks Add a stakeholder and picks Sam. Sam is on the Deal Team tab with no title and the side business, and one line is on the thread (legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once) | none |
| 12 | legal-activity.legal-intake-update-field | actor.lawyer (Ana) | build: a wait on the person who asked | Ana moves RQ-1001 to Waiting, waiting on the person who asked. The status says Waiting | none |
| 13 | legal-activity.legal-intake-add-note | actor.lawyer (Ana) | build | Ana sends a reply: "Which Acme company signs?" One reply line is on the thread, and RQ-1001's last active moment is the same instant (legal-activity.legal-intake-add-note.r.writes-one-line-and-marks-the-request-active) | none |
| 14 | legal-activity.legal-intake-add-note | actor.requester (Nora) | the loop comes back: the person who asked answers | Nora opens her own view of RQ-1001, sees Ana's reply, and sends "Acme Ltd, UK" with Send Answer. One line from Nora is on the thread | none |
| 15 | legal-activity.legal-intake-update-field | actor.lawyer (Ana) | leaving Waiting | Ana moves RQ-1001 to Drafting. Two lines are on the thread: the move to Drafting, and that the person who asked is no longer waited on (legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries) | none |
| 16 | legal-document.open-in-editor | actor.lawyer (Ana) | build for legal-comment.sync-comment | Ana picks Open in Word on Mutual NDA v1. RQ-1001's folder is made, the document's file is made inside it, and Word opens in a new tab. In Word, Ana changes Term to three years and adds a Word comment on it: "Sam to confirm" | none |
| 17 | legal-document.open-in-editor | actor.lawyer (Ben) | twice | Ben picks Open in Word on Mutual NDA too. He joins the same file: no second folder and no second file (legal-document.open-in-editor.r.a-documents-file-is-made-once) | none |
| 18 | legal-document.reclaim-as-version | timer.editor-idle | change for legal-comment.sync-comment | 30 seconds after the last change in Word, the session is closed; no version is made, and Mutual NDA's newest version holds the Word text (legal-document.reclaim-as-version.r.a-session-close-makes-no-version). The request page shows it without a reload | 30 seconds after Ana's last change in Word; look again every minute, up to 15 minutes |
| 19 | legal-comment.sync-comment | timer.editor-idle | reader | Ana's Word comment "Sam to confirm" is a thread in Clavia's panel, on the same words, tagged In Word (legal-comment.sync-comment.r.a-native-comment-becomes-a-thread) | 10 minutes after Ana's last change in Word; look again every minute, up to 15 minutes |
| 20 | legal-document.download | actor.stakeholder (Sam) | seen: what a deal-team member downloads | Sam presses Download on v2. A Word copy is saved, and it holds no comment thread, because Ana's thread does not name Sam and is not his (legal-document.download.r.the-copy-holds-only-threads-the-person-may-read) | none |
| 21 | legal-email.create | actor.lawyer (Ana) | build for legal-email.log-reply | Ana opens Email with Outlook, ticks Mutual NDA v2, goes to Review, types kim@acme.example in To and presses Open in Outlook. The draft opens in a new tab, E1 is a draft, and one "Draft created" line names Mutual NDA v2. No "Emailed" line is written (legal-email.create.r.writes-the-draft-created-line) | none |
| 22 | legal-email.mark-sent | actor.outlook-connector | change for legal-email.log-reply | Ana presses Send in Outlook. E1 is sent, and one line says Ana emailed v2 of Mutual NDA to kim@acme.example (legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed) | 1 minute after Send; look again every 30 seconds, up to 5 minutes |
| 23 | legal-email.log-reply | actor.outlook-connector | reader | Kim answers with `acme-markup.docx`. One line on RQ-1001 says Kim replied, with the Outlook badge and Kim's text, and "Add as new version" is offered, naming Mutual NDA (legal-email.log-reply.r.a-docx-reply-offers-a-new-version) | 1 minute after Kim's reply; look again every 30 seconds, up to 5 minutes |
| 24 | legal-document.add | actor.lawyer (Ana) | next: Kim's markup comes in | Ana picks Upload a New Version on Mutual NDA and adds `acme-markup.docx`. The dialog names it as their paper; it is v3, and one Version line is on the thread | none |
| 25 | obj-lb-playbook-clause.edit | actor.lawyer (Ana) | lead-in: C3 is a contract opened from RQ-1001 on v3, and its review pinned NDA Standard v1 | on her published playbook NDA Standard, Ana changes Term's Starting Position to "Three years" | none |
| 26 | obj-lb-playbook-version.lb-playbook-publish | actor.lawyer (Ana) | change in part 2 before part 7 reads it | Ana presses Publish Changes. NDA Standard is live at Version 2. C3's review still grades Term against v1 (obj-lb-playbook-version.lb-playbook-publish.r.reviews-already-started-keep-their-version) | none |
| 27 | obj-lb-contract-review-clause.reject-suggestion | actor.lawyer (Ana) | reader (part 7) | on C3's Review screen, Ana rejects Kim's change on Term. The inserted words go, the card closes, and one history row names Term and the change | none |
| 28 | obj-lb-contract-review-clause.accept-all | actor.lawyer (Ana) | build | Ana presses Accept all. Every other open change is in the text, and one history row is written for each change | none |
| 29 | obj-lb-document-version.finish-review | actor.lawyer (Ana) | reader | with no change left open, Ana presses Finish review. The reviewed text is a new version of C3's document, one above the newest, and no earlier version changed (obj-lb-document-version.finish-review.r.finish-saves-a-new-version) | none |
| 30 | legal-request.delete | actor.legal-admin (Lena) | refusal: a contract opened from the request | Lena picks Delete Request on RQ-1001. It is refused and names C3. RQ-1001, its thread, Mutual NDA with its versions, and E1 are all still there (legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract) | none |

also check: legal-activity.legal-intake-update-field~legal-request.s.waiting-on-requester (step 9), legal-document.open-in-editor~kind.legal-document-editor.sharepoint (step 16), legal-comment.sync-comment~kind.legal-comment-origin.in-word (step 19), chat-thread.seed~chat-turn.s.running (step 4)

## journey.ana-cuts-a-clause-a-review-cites · Ana builds and publishes a playbook, then cuts a clause a review is using

actor: actor.lawyer
goal: build "Vendor MSA" by hand, publish it, and keep changing it while a contract review is graded against it

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | obj-lb-playbook.create | actor.lawyer (Ana) | lead-in; build for obj-lb-playbook-clause.remove | Ana picks New Playbook, then Build manually. A draft opens at version 1, with a key `playbook-` and six letters, no name, no description, and one empty clause under General. The cursor is in the title | none |
| 2 | obj-lb-playbook.create | actor.lawyer (Ana) | twice | Ana presses Build manually a second time while the first create still runs. The Drafts tab of the Playbooks list holds one new draft, not two (obj-lb-playbook.create.r.a-second-press-does-nothing) | none |
| 3 | obj-lb-playbook.rename | actor.lawyer (Ana) | build for obj-lb-playbook-clause.remove | Ana types "Vendor MSA" in the sheet's title. Reopened from the list, the row says Vendor MSA, and nothing else on the row changed | none |
| 4 | obj-lb-playbook.edit-description | actor.lawyer (Ana) | build for obj-lb-playbook-clause.remove | Ana types "Use for vendor master agreements" in the description and stops typing. Reopened, the description is there | none |
| 5 | obj-lb-playbook-clause.rename-section | actor.lawyer (Ana) | build | Ana types "Risk" over the section name General. The section reads Risk, and its one clause keeps its place | none |
| 6 | obj-lb-playbook.lb-playbook-on-clause-change | actor.lawyer (Ana's rename starts it) | stamp after a section rename | the list row's Last updated moves to now; no other field of Vendor MSA changes | a few seconds after the save; look again every 2 seconds, up to 10 |
| 7 | obj-lb-playbook-clause.edit | actor.lawyer (Ana) | build | Ana names the clause "Liability", types the Starting Position "Cap at 12 months' fees", Not acceptable "Unlimited liability", and one fallback "Cap at 24 months' fees". Reopened, all four read as typed | none |
| 8 | obj-lb-playbook.lb-playbook-on-clause-change | actor.lawyer (Ana's edit starts it) | stamp after an edit | Last updated on the row moves to now | a few seconds after the save; look again every 2 seconds, up to 10 |
| 9 | obj-lb-playbook-clause.add | actor.lawyer (Ana) | build | Ana presses Add Clause under Liability. A blank clause lands at 1.2 in Risk. She names it "Indemnity" and leaves its Starting Position empty. The sheet's bar says 2 clauses | none |
| 10 | obj-lb-playbook.lb-playbook-on-clause-change | actor.lawyer (Ana's add starts it) | stamp after an add | Last updated on the row moves to now; the list's Clauses column says 2 | a few seconds after the save; look again every 2 seconds, up to 10 |
| 11 | obj-lb-playbook-clause.reorder | actor.lawyer (Ana) | build | Ana carries Indemnity and puts it down on Liability. Indemnity is 1.1 and Liability is 1.2. Reopened, the order holds | none |
| 12 | obj-lb-playbook.lb-playbook-on-clause-change | actor.lawyer (Ana's move starts it) | stamp after a move | Last updated on the row moves to now | a few seconds after the save; look again every 2 seconds, up to 10 |
| 13 | obj-lb-playbook-version.lb-playbook-publish | actor.lawyer (Ana) | refusal: a clause with no Starting Position | Ana opens Publish and presses Publish. It is refused and lists Indemnity. Vendor MSA is still a draft, Versions is empty, and the link name field is still open (obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link) | none |
| 14 | obj-lb-playbook-clause.edit | actor.lawyer (Ana) | build | Ana types the Starting Position "Mutual, capped at fees paid" on Indemnity | none |
| 15 | obj-lb-playbook.set-link-name | actor.lawyer (Ana) | build for obj-lb-playbook-clause.remove | in the Publish dialog Ana types "Vendor MSA!" as the link name. The field shows "vendor-msa" | none |
| 16 | obj-lb-playbook.set-audience | actor.lawyer (Ana) | build for obj-lb-playbook-clause.remove | Visible to starts on the default this app is set to (today Everyone at the workspace). Ana changes it to Restricted and adds Nora. The Visible to row shows Nora | none |
| 17 | obj-lb-playbook-version.lb-playbook-publish | actor.lawyer (Ana) | build for obj-lb-playbook-clause.remove | the button says Publishing… and takes no second press. Then the Published banner shows with Done. Vendor MSA is Published at Version 1, v1 is in Versions, and the link name field is locked | none |
| 18 | obj-lb-playbook-version.lb-playbook-publish | actor.lawyer (Ana) | twice | Ana opens the dialog again with nothing changed. Publish Changes is held back and says "Nothing new to publish. Change the artifact or who can view it first." No v2 appears | none |
| 19 | obj-lb-contract-review-clause.accept-suggestion | actor.lawyer (Ana) | lead-in: the review of C1 is under way and pinned Vendor MSA v1 | on the web Review screen of C1, Ana accepts the suggestion on Liability. The card closes and the change is in the clause's text | none |
| 20 | obj-lb-playbook-clause.edit | actor.lawyer (Ana) | build | back on Vendor MSA, Ana changes Liability's Starting Position to "Cap at 6 months' fees" | none |
| 21 | obj-lb-playbook-version.lb-playbook-publish | actor.lawyer (Ana) | build for obj-lb-playbook-clause.remove | Ana presses Publish Changes. Vendor MSA is live at Version 2. C1's review still grades Liability against v1's "Cap at 12 months' fees" (obj-lb-playbook-version.lb-playbook-publish.r.reviews-already-started-keep-their-version) | none |
| 22 | obj-lb-playbook.lb-playbook-restore-version | actor.lawyer (Ana) | change for obj-lb-playbook-clause.remove | Ana opens v1 from Versions and picks Restore version. The draft's Liability reads "Cap at 12 months' fees" again. Versions still shows v1 and v2 only, the list still says Version 2, and nothing is published | none |
| 23 | obj-lb-playbook.lb-playbook-on-clause-change | actor.lawyer (Ana's restore starts it) | stamp after a restore | Last updated moves to now, so Publish Changes is offered again | a few seconds after the restore; look again every 2 seconds, up to 10 |
| 24 | obj-lb-playbook-clause.remove | actor.lawyer (Ana) | reader | Ana presses Delete Clause on Liability. A question names Liability, and Liability is still on the sheet. Cancel leaves it. She presses Delete Clause again, then Delete. Liability is gone, and the message says Deleted “Liability” with Undo. v1 and v2 in Versions still show Liability with its wording | none |
| 25 | obj-lb-playbook.lb-playbook-on-clause-change | actor.lawyer (Ana's delete starts it) | next step of obj-lb-playbook-clause.remove | Last updated moves to now; the list's Clauses column says 1 | a few seconds after the save; look again every 2 seconds, up to 10 |
| 26 | obj-lb-playbook-clause.add | actor.lawyer (Ana) | undo of the delete | Ana presses Undo on the message. Liability is back at 1.2 under its old clause key, with the 12-months wording | none |
| 27 | obj-lb-playbook.lb-playbook-on-clause-change | actor.lawyer (the Undo starts it) | stamp after the Undo | Last updated moves to now; the Clauses column says 2 | a few seconds after the save; look again every 2 seconds, up to 10 |
| 28 | obj-lb-playbook-clause.remove | actor.lawyer (Ana) | reader, run again after its undo | Ana deletes Liability again and confirms. It is gone, and v1 and v2 still hold it | none |
| 29 | obj-lb-contract-review-clause.edit-clause | actor.lawyer (Ana) | seen: the review after its cited clause is gone | on C1's Review screen Ana edits Liability's wording and saves. The review still works and still grades Liability against v1's wording. Where the screen names the playbook clause, it shows a plain deleted state, never a blank, a raw id or an error (conv.deleted-link.r.a-deleted-link-reads-as-deleted) | none |

## journey.ana-archives-restores-and-deletes · Ana archives a playbook, brings it back, and deletes a copy

actor: actor.lawyer
goal: take "Supplier NDA" out of use and back, and get rid of a copy she no longer needs

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | obj-lb-playbook.create | actor.lawyer (Ana) | lead-in | Ana picks Build manually. A blank draft opens with one empty clause under General | none |
| 2 | obj-lb-playbook.rename | actor.lawyer (Ana) | build | Ana picks Rename in the title menu and types "Supplier NDA". The dialog closes and says Renamed to “Supplier NDA” with Undo | none |
| 3 | obj-lb-playbook-clause.edit | actor.lawyer (Ana) | build | Ana names the clause "Confidentiality" with the Starting Position "Two years after the end" | none |
| 4 | obj-lb-playbook-clause.add | actor.lawyer (Ana) | build | Ana adds "Term" under Confidentiality, with the Starting Position "One year" | none |
| 5 | obj-lb-playbook-version.lb-playbook-publish | actor.lawyer (Ana) | build | Ana publishes with the link name "supplier-nda" and Restricted. Supplier NDA is live at Version 1. The review of C2 starts after this and pins v1 | none |
| 6 | obj-lb-playbook.rename | actor.lawyer (Ana) | refusal: two published playbooks with one name | Ana renames Supplier NDA to " vendor msa " while Vendor MSA is published. It is refused, and the header and the list still say Supplier NDA (obj-lb-playbook.rename.r.how-a-live-name-is-compared) | none |
| 7 | obj-lb-playbook.set-audience | actor.lawyer (Ana) | build for obj-lb-playbook-clause.remove | Ana opens Publish Changes, changes only Visible to, to Everyone at the workspace, and presses Publish Changes. Who can view changes; Versions still shows v1 only | none |
| 8 | obj-lb-playbook.lb-playbook-archive-archive | actor.lawyer (Ana) | change for obj-lb-playbook-clause.remove | Ana picks Archive in the title menu. Supplier NDA shows as Archived. Its clauses, v1, its link name and who can view it are as they were. A new review no longer offers it, and C2's review goes on against v1 | none |
| 9 | obj-lb-playbook-clause.edit | actor.lawyer (Ana) | refusal: a clause edit on an archived playbook | the sheet shows the clauses read only, with no control that writes. A direct edit call on Confidentiality is refused, writes nothing, and says to restore it to a draft first (obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only) | none |
| 10 | obj-lb-playbook-version.lb-playbook-publish | actor.lawyer (Ana) | refusal: publish an archived playbook | Ana presses Publish, which today is still drawn on an archived playbook. It is refused, nothing is written, and it says to restore it to a draft first. The list still says Archived at Version 1 | none |
| 11 | obj-lb-playbook.lb-playbook-archive-archive | actor.lawyer (Ana) | twice | a second archive call on Supplier NDA is refused and says it is already archived. Nothing changes | none |
| 12 | obj-lb-playbook.lb-playbook-archive-unarchive | actor.lawyer (Ana) | undo of the archive | Ana picks Restore to drafts. The screen says "Back in drafts." Supplier NDA is a Draft, though it was published. Its link name and who can view it are kept. A new review still does not offer it | none |
| 13 | obj-lb-playbook-clause.remove | actor.lawyer (Ana) | reader | Ana deletes Term and confirms. Term is gone from the draft, and v1 still holds it | none |
| 14 | obj-lb-playbook.lb-playbook-on-clause-change | actor.lawyer (Ana's delete starts it) | next step of obj-lb-playbook-clause.remove | Last updated moves to now; the Clauses column says 1 | a few seconds after the save; look again every 2 seconds, up to 10 |
| 15 | obj-lb-playbook.lb-playbook-archive-unarchive | actor.lawyer (Ana) | refusal: restore a playbook that is not archived | a restore call on the draft Supplier NDA is refused and writes nothing. It stays a Draft | none |
| 16 | obj-lb-playbook-version.lb-playbook-publish | actor.lawyer (Ana) | build | Ana presses Publish Changes. Supplier NDA is live at Version 2 without Term. C2's review still grades against v1 | none |
| 17 | obj-lb-playbook.lb-playbook-archive-delete | actor.lawyer (Ana) | change: a delete of a published playbook a contract names | Ana picks Delete and presses Delete in the "Delete Playbook" question. It leaves the list, with Deleted “Supplier NDA” and Undo. After 6 seconds it comes back as Archived, and the screen says "“Supplier NDA” was archived, not deleted —" with 1 open contract (C2). Its clauses and versions are still there | 6 seconds after Delete; look again at 10 seconds |
| 18 | obj-lb-playbook.lb-playbook-archive-unarchive | actor.lawyer (Ana) | undo of the archive | Ana picks Restore to drafts. "Back in drafts." Supplier NDA is a Draft again | none |
| 19 | obj-lb-playbook.lb-playbook-archive-archive | actor.lawyer (Ana) | the archive run again after its undo | Ana picks Archive again. Supplier NDA is Archived | none |
| 20 | obj-lb-playbook.lb-playbook-duplicate | actor.lawyer (Ana) | lead-in for a real delete | Ana picks Clone in the title menu. The copy "Supplier NDA copy" opens and says "You're now viewing your copy." It is a Draft owned by Ana, with one version, "Copied from Supplier NDA", and no link name and no people | none |
| 21 | obj-lb-playbook.lb-playbook-on-clause-change | actor.lawyer (Ana's copy starts it) | stamp after a copy | the copy's Last updated is now; its Clauses column says 1 | a few seconds after the copy; look again every 2 seconds, up to 10 |
| 22 | obj-lb-playbook.lb-playbook-archive-delete | actor.lawyer (Ana) | the 6 second Undo | Ana deletes the copy and confirms. It leaves the list with Deleted “Supplier NDA copy” and Undo. She presses Undo after 3 seconds. The copy is back, as it was, and nothing was sent | none |
| 23 | obj-lb-playbook.lb-playbook-archive-delete | actor.lawyer (Ana) | change: a real delete | Ana deletes the copy again and confirms, then rests the pointer on the Deleted “Supplier NDA copy” message, so it stays open past 6 seconds. At 6 seconds the delete is sent all the same. She then presses Undo on the open message. It says "Too late to undo — the delete has already been sent." The copy does not come back: its clause and its version row are gone too (obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo, obj-lb-playbook.lb-playbook-archive-delete.r.undo-after-the-send-is-too-late) | keep the pointer on the message; press Undo at 8 seconds; look again at 10 seconds |
| 24 | obj-lb-playbook.lb-playbook-on-clause-change | actor.lawyer (the delete starts it) | stamp after a delete; tests the decided target, not proved today | the stamp for the removed clause finds no playbook, writes nothing and ends with no error. No row for the copy is left in the list, and no playbook row comes back (obj-lb-playbook.lb-playbook-on-clause-change.r.a-gone-playbook-is-not-stamped) | a few seconds after the delete; look again every 2 seconds, up to 10 |
| 25 | obj-lb-playbook.lb-playbook-archive-delete | actor.lawyer (Ana) | twice: a delete of a gone playbook | a second delete call with the copy's key writes nothing and answers "No playbook found with key <key>" | none |
| 26 | canvas.open-playbook | actor.lawyer (Ana) | seen: the deleted playbook's address | Ana opens `/playbooks/<the copy's key>`. The page says "This playbook no longer exists." | none |

## journey.ben-edits-through-the-chat · Ben edits Ana's playbook through its chat

actor: actor.lawyer
goal: change "Vendor MSA" by asking Clavia in the playbook's chat, as an editor who does not own it

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | chat-thread.playbook-thread | actor.lawyer (Ana) | lead-in | Ana picks Edit with Chat on Vendor MSA. Its conversation opens with a first exchange that counts its clauses and sections | none |
| 2 | obj-lb-playbook.save-chat-id | actor.lawyer (Ana) | build | Ana sends her first message. The chat's id is stored on Vendor MSA | none |
| 3 | chat-thread.ask | actor.lawyer (Ben) | second person: an editor through the chat | Vendor MSA is published Restricted to Nora only, and Ben still sees it, because an editor sees a playbook in every state; the audience only adds viewers (obj-lb-playbook.c.may-see, pm:answers.md:233). Ben, reading v1 in the canvas, picks Edit with chat on his own laptop. The same conversation as Ana's opens. He asks "Add a clause on data protection". His message is at the end and a reply runs | none |
| 4 | canvas.set-version | actor.lawyer (Ben's turn starts it) | the turn puts the canvas back | the canvas leaves v1 and reads the latest again. The changed clause is marked | until the reply ends; look again every 5 seconds, up to 2 minutes |
| 5 | obj-lb-playbook.lb-playbook-import-from-eb | actor.lawyer (Ben) | build: an editor's import | the reply ends and the import runs for Ben, who may edit Vendor MSA. Data protection is now on the sheet. Status, Version, published version and who can view it are as they were, and Versions has no new row (obj-lb-playbook.lb-playbook-import-from-eb.r.any-editor-imports-into-the-playbook) | until the reply ends; look again every 5 seconds, up to 2 minutes |
| 6 | obj-lb-playbook.lb-playbook-on-clause-change | actor.lawyer (Ben's import starts it) | stamp after an import | Last updated moves to now, once for each row the import wrote | a few seconds after the import; look again every 2 seconds, up to 10 |
| 7 | canvas.open-playbook | actor.lawyer (Ana) | seen: the reply card of a playbook that already exists | Ana presses the reply's playbook card. It only opens Vendor MSA in the canvas, and nothing is brought in a second time. The canvas shows Data protection | none |
| 8 | obj-lb-playbook-clause.edit | actor.lawyer (Ben) | second person writes on the sheet | Ben types a Starting Position on Data protection. Ana's open sheet shows it once nothing she typed is waiting to be saved | none |
| 9 | obj-lb-playbook-version.lb-playbook-publish | actor.lawyer (Ben) | refusal: an editor who is not the owner publishes | Ben sees no Publish button: editors change the draft, and only the owner publishes. A direct publish call says "Only the owner of this playbook can publish it. Nothing was written." Versions is unchanged (obj-lb-playbook-version.lb-playbook-publish.r.only-the-owner-publishes) | none |
| 10 | obj-lb-playbook.lb-playbook-restore-version | actor.lawyer (Ben) | an editor restores | Ben opens v1 and picks Restore version. The draft's clauses are v1's again, and Data protection is gone from the draft. Nothing is published | none |
| 11 | obj-lb-playbook.lb-playbook-on-clause-change | actor.lawyer (Ben's restore starts it) | stamp after a restore | Last updated moves to now | a few seconds after the restore; look again every 2 seconds, up to 10 |
| 12 | obj-lb-playbook.lb-playbook-archive-archive | actor.lawyer (Ben) | refusal: an editor who is not the owner archives | Ben's archive call is refused with nothing written. Vendor MSA is still Published | none |
| 13 | obj-lb-playbook.lb-playbook-archive-archive | actor.lawyer (Ana) | change: the owner archives | Ana picks Archive. Vendor MSA shows as Archived. Ben, an editor, still sees it in his list, as Archived (obj-lb-playbook.c.may-see, pm:answers.md:230, pm:answers.md:233) | none |
| 14 | chat-thread.ask | actor.lawyer (Ben) | second person writes to an archived playbook | Ben asks in the same chat "Add a clause on audit rights". A reply runs | none |
| 15 | obj-lb-playbook.lb-playbook-import-from-eb | actor.lawyer (Ben) | refusal: an import into an archived playbook | the reply ends. Nothing is brought in: "Clavia's playbook could not be brought in", and the reason says to restore it to a draft first. The sheet has no Audit rights clause (obj-lb-playbook.lb-playbook-import-from-eb.r.an-archived-playbook-takes-no-import, obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only) | until the reply ends; look again every 5 seconds, up to 2 minutes |
| 16 | obj-lb-playbook.lb-playbook-restore-version | actor.lawyer (Ben) | refusal: Restore version on an archived playbook | a restore call for v1 is refused and writes nothing. Vendor MSA is still Archived, with its clauses as they were (obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored, obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only) | none |
| 17 | obj-lb-playbook-clause.edit | actor.lawyer (Ben) | seen and refusal: an editor on an archived playbook | Ben opens the archived Vendor MSA and sees it, because an editor sees an archived playbook. The sheet is read only, with no control that writes. A direct edit call is refused and says to restore it to a draft first (obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only) | none |
| 18 | obj-lb-playbook.rename | actor.lawyer (Ben) | refusal: a rename on an archived playbook | the archived Vendor MSA offers Ben no rename control. A direct rename call to "Vendor MSA 2026" is turned down, the name stays Vendor MSA, and the words point to Restore to drafts (obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed) | none |
| 19 | obj-lb-playbook.edit-description | actor.lawyer (Ben) | refusal: a description edit on an archived playbook | the description shows as text, with no box to type in. A direct description call is refused and writes nothing (obj-lb-playbook.edit-description.r.an-archived-description-is-read-only) | none |
| 20 | obj-lb-playbook.lb-playbook-archive-unarchive | actor.lawyer (Ana) | undo of the archive | Ana picks Restore to drafts. The screen says "Back in drafts." Ben still sees Vendor MSA, now as a Draft, and its sheet lets him type again (obj-lb-playbook.c.may-see, pm:answers.md:230, pm:answers.md:233) | none |

## journey.nora-asks-clavia-and-the-request-is-deleted · Nora asks through Clavia, and the request is deleted while its email waits in Outlook

actor: actor.requester
goal: raise a request by talking to Clavia, and see what is left when legal deletes it while an email for it is still a draft

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-request.legal-intake-update-draft | actor.clavia (Nora's chat) | lead-in | Nora picks Submit with AI and writes "I need an NDA with Globex". A draft request with no number is made and tied to her chat. Its title is made up by the run, the chat is renamed after it, the request's card shows beside the chat, and no line is written on any thread (legal-request.legal-intake-update-draft.r.one-draft-per-chat, legal-request.legal-intake-update-draft.r.a-draft-leaves-no-trail) | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 2 | legal-request.legal-intake-update-draft | actor.clavia (Nora's chat) | build | Nora writes "mutual, on our paper, needed by next Friday, and the type is banana". The mutual and paper answers and the date are stored, each with "the person" as where it came from. "banana" is handed back as rejected and not stored. The card shows the draft read again | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 3 | legal-request.legal-intake-update-draft | actor.clavia (Nora's chat) | build | Nora writes "it is an NDA". The type is stored, the draft is measured against the NDA checklist, and the card says it is ready when nothing blocking is missing (legal-request.legal-intake-update-draft.r.the-checklist-is-measured-on-every-accepted-call) | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 4 | legal-intake-settings.legal-intake-create-request | actor.clavia (Nora's chat) | build | Nora writes "send it to legal". The chat shows RQ-1002, the number the run stored. RQ-1002 is on the Intake list, New, with nobody on it, due on the later of next Friday and three working days. Its thread opens with its two lines (legal-intake-settings.legal-intake-create-request.r.the-conversation-submits-through-this-run, legal-intake-settings.legal-intake-create-request.r.the-date-the-person-asked-for-is-resolved-kept-and-floored) | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 5 | legal-request.legal-intake-update-draft | actor.clavia (Nora's chat) | refusal: a draft that has gone to legal | Nora writes "add a non-solicit clause". Nothing is written, and the answer names RQ-1002 and says legal has it now (legal-request.legal-intake-update-draft.r.a-request-that-has-gone-to-legal-is-refused) | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 6 | legal-intake-settings.legal-intake-create-request | actor.clavia (Nora's chat) | twice | Nora writes "send it again". The submit is refused by naming RQ-1002. The Intake list holds one RQ-1002 and no second request (legal-intake-settings.legal-intake-create-request.r.a-draft-must-be-ready) | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 7 | legal-activity.legal-intake-update-field | actor.legal-admin (Lena) | build | Lena gives RQ-1002 to Ana. The Assignee column says Ana | none |
| 8 | legal-document.add | actor.lawyer (Ana) | refusal: not a .docx | Ana picks Upload a document and picks `globex-nda.pdf`. It is refused before anything is uploaded: "Only Word .docx files can be added. `globex-nda.pdf` was not added." The Documents tab is still empty (legal-document.add.r.refuses-a-file-that-is-not-a-docx) | none |
| 9 | legal-document.add | actor.lawyer (Ana) | build | Ana uploads `globex-nda.docx`. One document, globex-nda, is on RQ-1002 at version 1, and one Version line is on the thread | none |
| 10 | legal-email.create | actor.lawyer (Ana) | build | Ana drafts E2 to legal@globex.example with globex-nda v1 attached and presses Open in Outlook. E2 is a draft, the draft opens in Outlook, and one "Draft created" line is on the thread | none |
| 11 | legal-activity.legal-intake-add-note | actor.lawyer (Ana) | build for legal-email.mark-sent | Ana writes an internal note: "Draft is in my Outlook, I send it after lunch". One note line is on the thread, held inside legal, and Nora's view does not show it | none |
| 12 | legal-request.delete | actor.legal-admin (Lena) | change for legal-email.mark-sent | Lena picks Delete Request on RQ-1002. The dialog names Nora and says it cannot be undone. Lena confirms. RQ-1002 leaves the Intake list, with its thread and globex-nda and its versions. E2's row is kept, untouched (legal-request.delete.r.takes-the-thread, legal-email.r.an-email-survives-its-request) | none |
| 13 | legal-email.mark-sent | actor.outlook-connector | reader | Ana presses Send on the draft still in Outlook. E2 moves to sent and can still be read. RQ-1002 does not come back. What becomes of the "emailed" line with no thread to hold it is not in the book (see notes) | 1 minute after Send; look again every 30 seconds, up to 5 minutes |
| 14 | legal-intake-settings.legal-intake-create-request | actor.requester (Nora) | seen: a deleted number is never given again | Nora submits a new request on the form. It is RQ-1003, never RQ-1002 (legal-request.delete.r.a-number-is-never-used-again, legal-intake-settings.legal-intake-create-request.r.the-number-comes-from-a-stored-counter) | none |

## journey.ben-works-a-document-in-word · Ben works a document in Word while the connection drops and the document is deleted

actor: actor.lawyer
goal: rename, edit and comment on the other side's draft in Word, and keep every comment when the link to Word breaks or the document is taken away

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-intake-settings.legal-intake-create-request | actor.requester (Nora) | lead-in | Nora submits "Services agreement with Initech" on the form, with `initech-msa.docx` under Their paper. RQ-1004 is on the Intake list, and its paper is theirs (legal-intake-settings.legal-intake-create-request.r.reads-the-type-and-the-path) | none |
| 2 | legal-document.add | actor.requester (Nora's submit starts it) | build | one document, initech-msa, holds the file as version 1 (legal-document.add.r.a-file-becomes-a-document-or-the-next-version) | none |
| 3 | legal-activity.legal-intake-update-field | actor.legal-admin (Lena) | lead-in | Lena gives RQ-1004 to Ben. The Assignee column says Ben | none |
| 4 | legal-document.update | actor.lawyer (Ben) | build | Ben renames the document to "Initech MSA". Only the title changes, and one line names the old title and the new one (legal-document.update.r.a-title-rename-writes-one-field) | none |
| 5 | legal-document.update | actor.lawyer (Ben) | refusal: an empty name | Ben clears version 1's name and saves. It is refused with "the new name is empty", and v1 keeps its name (legal-document.update.r.an-empty-name-is-refused) | none |
| 6 | legal-document.update | actor.lawyer (Ben) | build | Ben names version 1 "Their first draft". Only that version's name changes, and one line names v1, the old name and the new one (legal-document.update.r.a-version-rename-rewrites-the-whole-list) | none |
| 7 | legal-document.open-in-editor | actor.lawyer (Ben) | build for legal-comment.sync-comment | Ben picks Open in Word on Initech MSA. RQ-1004's folder and the document's file are made, and Word opens in a new tab. In Word, Ben adds a comment "Too long" on the Term clause and changes no words | none |
| 8 | legal-comment.sync-comment | actor.editor-connector | the link to Word breaks | the SharePoint token runs out. Syncing stops, and the document row says "Not syncing, reconnect". Ben's comment is not in Clavia yet (legal-comment.sync-comment.r.token-expiry-pauses-sync-and-queues-changes) | none |
| 9 | legal-document.reconnect-editor | actor.lawyer (Ben) | the link comes back | Ben presses Reconnect. The connection is set up again, what was waiting is carried over in the order it happened, and the "Not syncing" band goes (legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued, legal-document.reconnect-editor.r.the-band-clears-once-caught-up) | until the catch-up ends; look again every 10 seconds, up to 2 minutes |
| 10 | legal-document.delete | actor.lawyer (Ana) | change for legal-comment.sync-comment | Ana presses Delete on Initech MSA. It leaves the Documents tab for good with its comment threads, and one line says "deleted Initech MSA" (legal-document.delete.r.a-delete-takes-the-threads-and-the-row) | none |
| 11 | legal-document.delete | actor.lawyer (Ana) | no way back | Ana looks for a way to bring Initech MSA back. Nothing does: a restore is refused, and the document, its versions and its threads read back as not found (legal-document.delete.r.nothing-brings-a-deleted-document-back) | none |
| 12 | legal-comment.sync-comment | timer.editor-idle | reader | Ben's comment "Too long" is a thread on Initech MSA, on the Term words, tagged In Word | 10 minutes after Ben's last change in Word; look again every minute, up to 15 minutes |
| 13 | legal-document.reclaim-as-version | timer.editor-idle | the session closes with no new words | the session is closed, and no version is made — a close never makes one. Initech MSA still has v1 only (legal-document.reclaim-as-version.r.a-session-close-makes-no-version) | 30 seconds after Ben's last change in Word; look again every minute, up to 15 minutes |
| 14 | legal-document.download | actor.lawyer (Ben) | seen: legal downloads | Ben presses Download on v1. A Word copy is saved, named for the document and the version, and it holds the "Too long" thread (legal-document.download.r.the-copy-holds-only-threads-the-person-may-read) | none |
| 15 | legal-document.delete | actor.lawyer (Ana) | change: the delete is kept | Ana deletes Initech MSA again and lets the 10 seconds pass. It stays gone, and nothing on the screen brings it back | 10 seconds after Delete; look again at 15 seconds |
| 16 | legal-document.delete | actor.lawyer (Ana) | twice | a second delete call on Initech MSA is refused with "already deleted" (legal-document.delete.r.an-already-deleted-document-refuses-a-second-delete) | none |
| 17 | legal-document.download | actor.lawyer (Ben) | seen: a download of a deleted document | Ben's page still shows the old pane, and he presses Download. Nothing is saved, the server's reason is shown, and Download can be pressed again (legal-document.download.r.a-refusal-is-shown-as-it-comes) | none |
| 18 | legal-document.add | actor.lawyer (Ben) | refusal: a version on a deleted document | a call to put `initech-v2.docx` on Initech MSA as its next version is refused and writes nothing (legal-document.add.r.refuses-a-deleted-document) | none |

also check: legal-document.open-in-editor~kind.legal-document-editor.sharepoint (step 7), legal-comment.sync-comment~kind.legal-comment-origin.in-word (step 8)

## journey.ben-asks-a-vault-and-tidies-his-chats · Ben asks Clavia about a vault, renames and deletes chats, and sizes the canvas

actor: actor.lawyer
goal: ask Clavia about a vault, keep his conversations tidy, and read a playbook beside the chat at a width he likes

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | chat-thread.start | actor.lawyer (Ben) | lead-in | Ben presses Ask Clavia on the Acme vault. A conversation opens with a question the app wrote from the vault's name as its only turn, and Clavia's reply starts at once. Its name is the question, cut at 38 characters on a word with an ellipsis (chat-thread.start.r.a-vault-ask-sends-a-sentence-nobody-typed, chat-thread.start.r.title-is-cut-at-38) | none |
| 2 | chat-thread.start | actor.lawyer (Ben) | twice | while the reply still runs, Ben goes back and presses Ask Clavia on the Acme vault again. The same conversation opens, and no second one is made. The first reply goes on (chat-thread.start.r.the-same-vault-question-reopens-its-conversation) | none |
| 3 | chat-thread.rename | actor.lawyer (Ben) | build | Ben picks Rename in the title menu. The Rename Chat dialog opens with the name in the field and the caret after it, and nothing is saved yet (chat-thread.rename.r.the-menu-item-only-opens-the-box) | none |
| 4 | chat-thread.rename | actor.lawyer (Ben) | refusal: a blank name | Ben clears the field. Update is off, and Enter does nothing. The dialog stays open (chat-thread.rename.r.a-blank-name-is-not-saved) | none |
| 5 | chat-thread.rename | actor.lawyer (Ben) | undo of the typing | Ben types "Acme" and presses Escape. The dialog closes, and the name is as it was (chat-thread.rename.r.escape-leaves-the-name-alone) | none |
| 6 | chat-thread.rename | actor.lawyer (Ben) | build | Ben opens Rename again, types "  Acme vault questions about the 2025 supply deal  " and presses Update. The header shows the whole name, with the spaces at each end dropped and nothing cut (chat-thread.rename.r.sets-the-name, chat-thread.rename.r.a-typed-name-is-not-cut) | none |
| 7 | chat-thread.start | actor.lawyer (Ben) | build | Ben presses Ask Clavia on one file in the Acme vault. A new conversation opens and its reply starts | none |
| 8 | chat-thread.remove | actor.lawyer (Ben) | change: delete while a reply runs | while that reply still runs, Ben picks Delete in the title menu. Nothing asks first. The conversation is gone, the home screen shows, and a message says it was deleted, with no Undo. The reply never shows anywhere (chat-thread.remove.r.nothing-asks-first, chat-thread.remove.r.takes-its-turns) | none |
| 9 | chat-thread.playbook-thread | actor.lawyer (Ben) | lead-in for the canvas | Ben picks Edit with chat on Vendor MSA. Its conversation opens, with Vendor MSA in the canvas beside it | none |
| 10 | canvas.set-width | actor.lawyer (Ben) | build | Ben drags the line between the chat and the canvas to the left, past the limit. The line stops with the conversation at 360 pixels, and the width is kept when he lets go (canvas.set-width.r.neither-side-may-be-squeezed-away, canvas.set-width.r.the-width-is-kept-when-the-drag-ends) | none |
| 11 | canvas.set-expanded | actor.lawyer (Ben) | build | Ben presses Full screen. The canvas has the whole view, the conversation is not on the screen, and the control now says Exit full screen (canvas.set-expanded.r.full-screen-takes-the-conversation-off-the-screen) | none |
| 12 | canvas.set-width | actor.lawyer (Ben) | refusal: no drag while full screen | the line takes no pointer, and no width is written (canvas.set-width.r.the-line-takes-no-pointer-with-nothing-open-or-while-full-screen) | none |
| 13 | canvas.set-expanded | actor.lawyer (Ben) | undo of full screen | Ben presses Escape outside any text box. The canvas is back beside the conversation, at the width from step 10, and stays open (canvas.set-expanded.r.escape-leaves-full-screen-on-a-playbook) | none |
| 14 | canvas.set-expanded | actor.lawyer (Ben) | twice | Ben presses Full screen twice quickly. The layout ends where it started: beside the conversation (canvas.set-expanded.r.each-press-flips-what-is-on-screen) | none |
| 15 | canvas.close | actor.lawyer (Ben) | leave the canvas | Ben presses Close. The canvas closes, and the conversation has the whole view | none |
| 16 | canvas.open-request | actor.lawyer (Ben) | tests the decided target; nothing reaches it today | a conversation whose id begins with `rq-ses-` opens its draft request beside itself, never over it, before the first turn. While the draft has no request type, the canvas says the request takes shape there (canvas.open-request.r.a-request-conversation-opens-its-own-draft, canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here) | none |

also check: chat-thread.start~chat-turn.s.running (step 1), chat-thread.rename~chat-turn.s.running (step 3), chat-thread.remove~chat-turn.s.running (step 8)

## journey.lena-reads-drafts-and-hands-over · Lena reads every playbook and hands one to a new owner

actor: actor.legal-admin
goal: see every playbook, drafts too, and move a playbook to a new owner when its owner changes

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | obj-lb-playbook.create | actor.lawyer (Ana) | lead-in | Ana builds a blank draft | none |
| 2 | obj-lb-playbook.rename | actor.lawyer (Ana) | lead-in | Ana names it "Supplier DPA". It is shared with nobody | none |
| 3 | canvas.open-playbook | actor.legal-admin (Lena) | seen: an Admin reads a draft | Lena sees Supplier DPA in her Playbooks list and opens it. It is read only: no field to type in, and no Publish, Archive or Delete. Change owner is in the title menu | none |
| 4 | obj-lb-playbook-clause.edit | actor.legal-admin (Lena) | refusal: a write that goes round the screens | a direct clause edit call from Lena on Supplier DPA is refused with nothing written, because she may not edit it. Ana's sheet shows the clause as it was | none |
| 5 | obj-lb-playbook.change-owner | actor.legal-admin (Lena) | refusal: a new owner with no Legal role | Lena picks Change owner on Vendor MSA and picks Nora. It is refused and nothing is written. The Owner column still says Ana | none |
| 6 | obj-lb-playbook.change-owner | actor.legal-admin (Lena) | build | Lena hands Vendor MSA to Raj. The Owner column says Raj. One history row holds Lena, Ana and Raj as ids. Vendor MSA keeps no chat id | none |
| 7 | chat-thread.playbook-thread | actor.lawyer (Raj) | the chat after a hand-over | Raj picks Edit with chat on Vendor MSA. A new chat starts; Ana's old chat does not open | none |
| 8 | canvas.open-playbook | actor.lawyer (Ana) | seen: the old owner | Vendor MSA is Restricted to Nora, so Ana no longer sees it in her list, and its address shows the no-access page | none |
| 9 | canvas.open-playbook | actor.legal-admin (Lena) | seen: a gone owner | Raj has been erased from the platform. Lena opens the list: Vendor MSA's Owner column says "Unknown user" and the rest of the row draws as usual. Vendor MSA opens | none |
| 10 | obj-lb-playbook.change-owner | actor.legal-admin (Lena) | change owner when the owner is gone | Lena hands Vendor MSA to Ana. The Owner column says Ana, and Ana sees it in her list again | none |

## journey.nora-views-and-is-turned-away · Nora reads a playbook shared with her

actor: actor.requester
goal: read the playbook legal shared with her, and find she cannot change or copy it

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | canvas.open-playbook | actor.requester (Nora) | seen: a Non-Legal viewer | Nora opens `/playbooks/vendor-msa/details`. She sees the published version, read only. The name menu shows no Clone | none |
| 2 | obj-lb-playbook.lb-playbook-duplicate | actor.requester (Nora) | refusal: a Non-Legal copy | a direct copy call from Nora on Vendor MSA is refused and writes nothing, because a copy is a new playbook (obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy). Her list holds only Vendor MSA | none |
| 3 | obj-lb-playbook.create | actor.requester (Nora) | refusal: a Non-Legal create | the Playbooks list shows Nora no New Playbook, and no Build with AI or Build manually (obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook). A direct create call from her is refused and writes nothing (obj-lb-playbook.create.r.only-the-legal-team-creates). Her list still holds only Vendor MSA | none |
| 4 | obj-lb-playbook-clause.edit | actor.requester (Nora) | refusal: a write that goes round the screens | a direct clause edit call from Nora on Vendor MSA is refused with nothing written. Ana's sheet and the link page show the clause as it was | none |
| 5 | obj-lb-playbook.rename | actor.requester (Nora) | refusal: a write that goes round the screens | a direct rename call from Nora on Vendor MSA is refused with nothing written. The list still says Vendor MSA | none |
| 6 | canvas.open-playbook | actor.requester (Nora) | seen: a draft not shared with her | Nora opens the address of Supplier DPA. She gets the no-access page | none |
| 7 | canvas.open-playbook | actor.requester (Nora) | seen: the link page again | Nora opens `/playbooks/vendor-msa/details` again. It still shows the published version, unchanged by her refused calls | none |
| 8 | canvas.close | actor.requester (Nora) | leave the link page | Nora presses Back at the top left. The playbook closes and the Playbooks list shows | none |

## journey.lena-keeps-the-template-library · Lena keeps the template library and edits a template in Word

actor: actor.legal-admin
goal: add a template, correct it in Word, and decide when it is offered

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-template.create | actor.lawyer (Ana) | refusal: not a legal admin | the Templates list shows Ana no New Template. A direct create call from her is refused and writes nothing (legal-template.create.r.who-may) | none |
| 2 | legal-template.create | actor.legal-admin (Lena) | lead-in | Lena presses New Template and names it "Supplier DPA". It is written not live, with a key made from the title (legal-template.create.r.a-new-template-starts-not-live) | none |
| 3 | legal-template.create | actor.legal-admin (Lena) | twice: a key already in use | Lena presses New Template again and types "Supplier DPA" again. It is refused, and she is asked for a different title. The list holds one Supplier DPA (legal-template.create.r.a-key-already-in-use-is-refused) | none |
| 4 | legal-template.update | actor.legal-admin (Lena) | build | Lena types the wording, with the blanks {{counterparty}} and {{data_kinds}}, and saves. Live is still off | none |
| 5 | legal-template.update | actor.legal-admin (Lena) | build: approve | Lena presses Publish. Live is on, and nothing else on the row changed (legal-template.update.r.approve-sets-live-and-nothing-else) | none |
| 6 | legal-template.open-in-editor | actor.lawyer (Ana) | refusal: not a legal admin | Ana sees no Open in Word on Supplier DPA. A direct call from her is refused (legal-template.open-in-editor.r.who-may) | none |
| 7 | legal-template.open-in-editor | actor.legal-admin (Lena) | build | Lena picks Open in Word on Supplier DPA. The workspace's one Templates folder is made, the template's file is made inside it, and Word opens in a new tab. In Word, Lena deletes the {{data_kinds}} blank and adds {{governing_law}} (legal-template.open-in-editor.r.the-library-folder-is-made-once) | none |
| 8 | legal-template.open-in-editor | actor.legal-admin (Lena) | twice | Lena picks Open in Word again from another tab. The same file opens: no second folder and no second file (legal-template.open-in-editor.r.a-templates-file-is-made-once) | none |
| 9 | legal-template.reclaim-as-version | timer.editor-idle | the edit comes back | 10 minutes after Lena's last change, the session is closed and a new version of Supplier DPA is saved, naming Word and Lena. The field list keeps counterparty with its label, drops data_kinds, and adds governing_law shown as [governing_law] (legal-template.reclaim-as-version.r.field-list-is-re-derived-from-the-edited-paragraphs) | 10 minutes after Lena's last change in Word; look again every minute, up to 15 minutes |
| 10 | legal-template.update | actor.legal-admin (Lena) | build: an edit on a live template | Lena changes the description of Supplier DPA on its own screen and saves. Only the description is written, and Supplier DPA stays live (legal-template.update.r.editing-does-not-touch-live) | none |
| 11 | legal-template.update | actor.legal-admin (Lena) | change: unpublish | Lena presses Unpublish. Live is off, and nothing else on the row changed | none |
| 12 | legal-template.update | actor.legal-admin (Lena) | undo of the unpublish | Lena presses Publish again. Live is on | none |

also check: legal-template.open-in-editor~kind.legal-template-editor.sharepoint (step 6)

## journey.ana-emails-the-other-side · Ana emails two documents to the other side and hears back

actor: actor.lawyer
goal: send the other side the right versions through Outlook, and see every send and reply on the request once and only once

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-document.add | actor.lawyer (Ana) | lead-in | on RQ-1001, Ana uploads `acme-schedule.docx`. A second document, acme-schedule, is on RQ-1001 at version 1 | none |
| 2 | legal-email.create | actor.lawyer (Ben) | refusal: not the assignee | Ben, a lawyer RQ-1001 is not assigned to, opens Mutual NDA in the viewer. He sees no Outlook icon, and a direct call is refused (legal-email.create.r.who-may) | none |
| 3 | legal-email.create | actor.lawyer (Ana) | build: an unapproved attach | acme-schedule has no approval yet. Ana ticks it in the attach list. It ticks, with a version on its pill and no word about approval (legal-email.create.r.any-version-may-be-attached) | none |
| 4 | legal-email.create | actor.lawyer (Ana) | refusal: bad input | Ana ticks Mutual NDA v3 and acme-schedule v1 and goes to Review. From shows, and To is empty. She types "kim at acme" in To. Open in Outlook does not run (legal-email.create.r.to-is-typed-on-review) | none |
| 5 | legal-email.create | actor.lawyer (Ana) | build for legal-email.log-reply | Ana fixes To to kim@acme.example and presses Open in Outlook. E3 is a draft, and one "Draft created" line names Mutual NDA v3 and acme-schedule v1 | none |
| 6 | legal-email.create | actor.lawyer (Ana) | twice | for a second email, E4 with Mutual NDA v3 only, Ana presses Open in Outlook twice quickly. The second press is refused. There is one E4 draft in Outlook and one E4 row (legal-email.create.r.a-second-handoff-at-once-is-refused) | none |
| 7 | legal-email.mark-sent | actor.outlook-connector | seen: a draft deleted in Outlook | Ana deletes the E4 draft in Outlook instead of sending it. E4 stays a draft, and no "emailed" line is written for it (legal-email.mark-sent.r.a-deleted-draft-writes-nothing) | 10 minutes after the delete in Outlook; look again every 2 minutes |
| 8 | legal-email.mark-sent | actor.outlook-connector | change for legal-email.log-reply | Ana sends E3 from Outlook. E3 is sent, and two lines are written: one for Mutual NDA v3 and one for acme-schedule v1, each naming kim@acme.example | 1 minute after Send; look again every 30 seconds, up to 5 minutes |
| 9 | legal-email.mark-sent | actor.outlook-connector | twice: the same notice comes again | Outlook sends the same Sent Items notice for E3 a second time. No new line is written (legal-email.mark-sent.r.a-redelivered-webhook-is-a-no-op) | 1 minute after the second notice; look again every 30 seconds, up to 5 minutes |
| 10 | legal-email.log-reply | actor.outlook-connector | reader | Kim answers E3 with `acme-v4.docx`. One line says Kim replied, with Kim's text. Because E3 attached two documents, Ana is asked which one the file is a new version of (legal-email.log-reply.r.a-docx-reply-offers-a-new-version) | 1 minute after Kim's reply; look again every 30 seconds, up to 5 minutes |
| 11 | legal-email.log-reply | actor.outlook-connector | twice: the same reply notice comes again | Outlook sends the notice for Kim's reply a second time. No second reply line is written (legal-email.log-reply.r.a-redelivered-webhook-is-a-no-op) | 1 minute after the second notice; look again every 30 seconds, up to 5 minutes |
| 12 | legal-email.log-reply | actor.outlook-connector | seen: mail that matches no email | Kim writes Ana a new email that is not an answer to E3 or E4. Nothing is logged on RQ-1001 (legal-email.log-reply.r.matches-by-conversation-id) | 1 minute after Kim's email; look again every 30 seconds, up to 5 minutes |

## journey.ana-starts-c3s-review-again · Ana puts C3's text back and decides its changes again

actor: actor.lawyer
goal: start the redline of C3 again from the other side's text, and save it a second time

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | obj-lb-contract-review-clause.restore-original | actor.lawyer (Ana) | lead-in: C3's review was finished once, in the first story | on C3's Review screen, Ana presses Restore original. The text is what Kim's version said when the review began, its changes are open again, and one history row says it was restored. No earlier history row is gone | none |
| 2 | obj-lb-contract-review-clause.accept-suggestion | actor.lawyer (Ana) | build | Ana accepts Kim's change on Confidentiality. The change is in the text, the card closes, and one history row is written | none |
| 3 | obj-lb-contract-review-clause.edit-clause | actor.lawyer (Ana) | refusal: a clause with open changes | Kim's change on Term is open again, so Edit on Term is off (obj-lb-contract-review-clause.edit-clause.r.edit-waits-for-open-changes) | none |
| 4 | obj-lb-contract-review-clause.reject-all | actor.lawyer (Ana) | change | Ana presses Reject all. Every change still open is dropped, the accepted Confidentiality change stays, and one history row is written for each change dropped | none |
| 5 | obj-lb-document-version.finish-review | actor.lawyer (Ana) | reader | with no change open, Ana presses Finish review. A new version of C3's document is saved, one above the version saved in the first review, and no earlier version changed | none |

## journey.ana-types-into-the-nda · Ana changes the NDA's words on the request page, then uploads the next version

actor: actor.lawyer
goal: change a few words of the newest version without leaving the request page, then add the next version

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-document.add | actor.lawyer (Ana) | lead-in | on RQ-1001, Ana uploads `acme-nda.docx`. A document, acme-nda, is on RQ-1001 at version 1, with a live doc behind it | none |
| 2 | legal-document.edit-in-place | actor.lawyer (Ana) | build | Ana clicks into the Term paragraph of v1 and changes "two years" to "three years". Saving… then Saved shows above the page, and no new version and no thread line appear (legal-document.edit-in-place.r.typing-makes-no-version) | none |
| 3 | legal-document.edit-in-place | actor.lawyer (Ben) | twice: two people, one paragraph | Ben, who read Term before Ana's save, changes it to "eighteen months". His save is refused, his words stay marked, and he is offered Use theirs or Keep mine. He picks Use theirs and sees "three years" (legal-document.edit-in-place.r.a-clash-asks-whose-words-stay) | none |
| 4 | legal-document.edit-in-place | actor.stakeholder (Sam) | refusal: not legal | Sam opens acme-nda. Nothing is editable, and one line reads "Only the legal team edits this document." (legal-document.edit-in-place.r.who-may) | none |
| 5 | legal-document.track-changes | actor.lawyer (Ana) | change: tracked | Track changes shows as pressed. Ana changes "Delaware" to "New York" in the Governing law paragraph. "Delaware" stays struck through in blue and "New York" is marked as hers (legal-document.track-changes.r.every-edit-is-marked). She turns Track changes off and the blue marks disappear; on again, they are back | none |
| 6 | legal-document.propose-edits-by-chat | actor.lawyer (Ana) | change: from the chat | in Ask about RQ-1001, Ana asks Clavia to cap liability at the fees paid. The Liability paragraph shows Clavia's marked change, and Clavia says what it proposed | none |
| 7 | legal-document.accept-reject-change | actor.lawyer (Ana) | settle | Ana presses Show changes. It lists only Clavia's Liability change; she accepts it. Then she picks Accept all tracked edits in the ⋯ menu, and "New York" stays as plain text with no mark | none |
| 8 | legal-document.add | actor.lawyer (Ana) | reader | Ana uploads her revised acme-nda.docx as a new version. The version menu shows v2 · Latest, and one Version line is on RQ-1001's thread; v1 shows "Edited in place by Ana" and still holds "three years" (legal-document.edit-in-place.r.typed-text-stays-on-its-version) | none |
| 9 | legal-document.edit-in-place | actor.lawyer (Ana) | reader: an older version | Ana picks v1 in the version menu. It is not editable, and the line above it says she is looking at v1 | none |

## journey.ana-runs-the-nda-playbook · Ana checks the NDA against the playbook from its side pane, and asks Clavia about it

actor: actor.lawyer
goal: bring a request's NDA to our playbook's positions from the side pane beside it, without leaving the request or opening Word

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-document.add | actor.lawyer (Ana) | lead-in | on RQ-1750, Ana uploads `northwind-nda.docx`. The Northwind NDA is on RQ-1750 at version 1, with a live doc behind it | none |
| 2 | legal-document.run-playbook | actor.lawyer (Ana) | build | in the NDA's side pane Ana opens Playbook, picks the NDA playbook and presses Run. A note at the foot counts the clauses done; then the clauses are listed worst first and the risk bar counts each position (legal-document.run-playbook.r.a-run-checks-the-document-as-word-does) | until the run ends; look again every 10 seconds, up to 3 minutes |
| 3 | legal-document.refine-suggestion | actor.lawyer (Ana) | change: the card only | on the red Liability card Ana presses Edit with AI and asks for twelve months of fees. The card shows Clavia's new wording; the document is unchanged (legal-document.refine-suggestion.r.edit-with-ai-rewrites-the-card) | none |
| 4 | legal-document.apply-suggestion | actor.lawyer (Ana) | change | Ana picks Fallback 1 on the Term card and presses Apply as tracked change. The Term clause shows the old words struck through and the new ones marked as hers; the card shows Undo (legal-document.apply-suggestion.r.apply-writes-into-the-live-document) | none |
| 5 | legal-document.apply-suggestion | actor.stakeholder (Sam) | refusal: not legal | Sam opens the Northwind NDA. He sees no playbook results and no Apply, and a call to apply made as Sam is refused (legal-document.apply-suggestion.r.only-legal-applies) | none |
| 6 | legal-document.undo-suggestion | actor.lawyer (Ana) | undo | Ana presses Undo on the Term card. The Term clause reads as before and the card is open again (legal-document.undo-suggestion.r.undo-takes-the-apply-back) | none |
| 7 | legal-document.ask-in-pane | actor.lawyer (Ana) | build: from the chat | in the Ask Clavia tab Ana asks "make the term three years". Clavia answers with a clause card for the Term clause; the NDA is unchanged (legal-document.ask-in-pane.r.edits-come-as-clause-cards) | until Clavia answers; look again every 5 seconds, up to 1 minute |
| 8 | legal-document.apply-suggestion | actor.lawyer (Ana) | change: a clause card | Ana presses Apply on Clavia's card. The Term clause shows her tracked change (legal-document.apply-suggestion.r.an-ask-card-applies-the-same-way) | none |
| 9 | legal-document.add | actor.lawyer (Ben) | change during a run | Ben uploads v2 of the Northwind NDA while Ana's Playbook tab shows her run. What the tab shows is legal-document.run-playbook.r.a-new-version-after-a-run | none |
| 10 | legal-document.run-playbook | actor.lawyer (Ana) | reader: again on the new version | Ana presses Re-run. The list is of v2's clauses | until the run ends; look again every 10 seconds, up to 3 minutes |

