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

The people in these stories are made up. Each is on one side (Legal or Non-Legal) at one level (Admin,
Senior or Junior), given by the one of six teams they are in (dec.2026-11-19.side-and-level-roles-given-by-six-teams):
- Ana, on the Legal side at Senior level (team Legal Seniors), a lawyer (actor.lawyer). She owns most playbooks here.
- Ben, on the Legal side at Junior level (team Legal Juniors), a lawyer (actor.lawyer). He may open the chat behind Ana's "Vendor MSA", so he is an editor of it.
- Raj, on the Legal side at Senior level (team Legal Seniors), a lawyer (actor.lawyer). He is erased from the platform part way through one story.
- Lena, on the Legal side at Admin level (team Legal Admins), the legal admin (actor.legal-admin).
- Nora, on the Non-Legal side (team Non-Legal Admins, Non-Legal Seniors or Non-Legal Juniors), a requester
  (actor.requester). No story here turns on her level.
- C1 and C2 are contracts whose reviews are under way. No action of this book starts a review, so each
  story says which version the review pinned.
- Sam, a salesperson on the Non-Legal side, on the Acme deal (actor.stakeholder). He is on RQ-1001's deal team only.
- Kim, the other side's lawyer at Acme. She is outside the company and has no Clavia account.
- RQ-1001 to RQ-1004 are requests these stories make, and E1 to E4 are emails.
- C3 is a contract opened from RQ-1001, on Kim's markup. Its review pinned NDA Standard v1, a playbook
  Ana built and published the way she built Vendor MSA.

## journey.nora-asks-and-legal-delivers · Nora asks for an NDA on the form, and legal drafts, sends and reviews it

actor: actor.requester
goal: get a mutual NDA with Acme from legal, from the request form to a reviewed contract, without learning legal's tools

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-template.describe | actor.legal-admin (Lena) | lead-in (part 3): the template the request is made from | Lena opens New Template → Describe a template and sends "A mutual NDA for early partnership talks". Clavia asks its questions with cards, Lena answers them, and the reply starts "Drafted Mutual NDA:". Mutual NDA is a Draft at v1 owned by Lena, shared with no one (legal-template.describe.r.makes-one-draft-template, legal-template.r.a-template-clavia-makes-starts-as-a-draft-v1) | until Clavia's reply ends; look again every 10 seconds, up to 5 minutes |
| 2 | canvas.open-template | actor.legal-admin (Lena's Describe starts it) | next (part 1) | Mutual NDA opens beside the chat, on its draft (conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside) | none |
| 3 | legal-template-version.publish | actor.legal-admin (Lena) | build: publish | Lena presses Publish, then Publish v1. Mutual NDA is Published at v1, "v1 is published." shows, and Intake now offers it (legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use, legal-template.r.every-published-template-is-offered-in-intake) | none |
| 4 | chat-thread.seed | actor.lawyer (Ana) | the template reaches the chat (part 1), as the code does it today | Ana presses Create Draft on Mutual NDA's page, the button the code has today (Use Template itself is the Intake part's). A conversation opens with its opening exchange already written, and no reply runs (chat-thread.seed.r.takes-what-it-is-given) | none |
| 5 | chat-thread.seed | actor.lawyer (Ana) | twice | Ana goes back and presses Create Draft again. There are now two conversations for Mutual NDA, not one, and the second handle ends in five other characters (chat-thread.seed.r.a-template-draft-is-a-new-conversation-every-time) | none |
| 6 | legal-template.update | actor.legal-admin (Lena) | change in part 3 before part 9 reads it | Lena changes the wording of the Term paragraph on Mutual NDA's page. It goes into the draft; Mutual NDA stays Published at v1, and v1 is still the version in use (legal-template.update.r.the-owner-and-legal-admins-type-straight-in, legal-template.r.every-change-goes-into-the-draft) | none |
| 7 | legal-intake-settings.legal-intake-create-request | actor.requester (Nora) | lead-in: the ask (part 9); build | Nora opens New Request, ticks Mutual NDA, types "Mutual NDA with Acme" and presses Submit Request. RQ-1001 is on the Intake list, New, with nobody on it and due three working days later at five in the afternoon. Its thread opens with two lines: Nora's submitted line, then Clavia's line saying it went to nobody (legal-intake-settings.legal-intake-create-request.r.writes-two-lines, legal-intake-settings.legal-intake-create-request.r.routing-sets-an-owner-and-not-the-status) | none |
| 8 | legal-document.add | actor.requester (Nora's submit starts it) | build for legal-comment.sync-comment | the submit makes one document, Mutual NDA, from the template's published v1, without Lena's unpublished Term change, at version 1, and one Version line is on RQ-1001's thread (legal-template.r.drafts-come-from-the-published-version) | none |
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
| 20 | legal-document.download | actor.stakeholder (Sam) | seen: what a deal-team member downloads | Sam presses Download on v1, the version that now holds Ana's Word text. A Word copy is saved, and it holds no comment thread, because Ana's thread does not name Sam and is not his (legal-document.download.r.the-copy-holds-only-threads-the-person-may-read) | none |
| 21 | legal-email.create | actor.lawyer (Ana) | build for legal-email.log-reply | Ana opens Email with Outlook, ticks Mutual NDA v1 and presses Open in Outlook. The draft opens in a new tab with only v1 attached, and there she types kim@acme.example in To and a subject. E1 is a draft, and one "Draft created" line names Mutual NDA v1. No "Emailed" line is written (legal-email.create.r.writes-the-draft-created-line) | none |
| 22 | legal-email.mark-sent | actor.outlook-connector | change for legal-email.log-reply | Ana presses Send in Outlook. E1 is sent, and one line says Ana emailed v1 of Mutual NDA to kim@acme.example (legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed) | 1 minute after Send; look again every 30 seconds, up to 5 minutes |
| 23 | legal-email.log-reply | actor.outlook-connector | reader | Kim answers with `acme-markup.docx`. One line on RQ-1001 says Kim replied, with the Outlook badge and Kim's text, and "Add as new version" is offered, naming Mutual NDA (legal-email.log-reply.r.a-docx-reply-offers-a-new-version) | 1 minute after Kim's reply; look again every 30 seconds, up to 5 minutes |
| 24 | legal-document.add | actor.lawyer (Ana) | next: Kim's markup comes in | Ana picks Upload a New Version on Mutual NDA and adds `acme-markup.docx`. The dialog names it as their paper; it is v2, and one Version line is on the thread | none |
| 25 | obj-lb-playbook-clause.edit | actor.lawyer (Ana) | lead-in: C3 is a contract opened from RQ-1001 on v2, and its review pinned NDA Standard v1 | on her published playbook NDA Standard, Ana changes Term's Starting Position to "Three years" | none |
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
| 18 | obj-lb-playbook-version.lb-playbook-publish | actor.lawyer (Ana) | twice | Ana opens the dialog again with nothing changed. Publish Changes is held back and says "Nothing new to publish. Change the playbook or who can view it first." No v2 appears | none |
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

## journey.ana-archives-restores-and-deletes · Lena archives Ana's playbook, Ana brings it back, and Lena deletes a copy

actor: actor.lawyer
goal: take "Supplier NDA" out of use and back, and get rid of a copy Ana no longer needs; Archive and Delete are a Legal Admin's alone (obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives, obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes), so Lena does them and Ana, the owner, restores

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | obj-lb-playbook.create | actor.lawyer (Ana) | lead-in | Ana picks Build manually. A blank draft opens with one empty clause under General | none |
| 2 | obj-lb-playbook.rename | actor.lawyer (Ana) | build | Ana picks Rename in the title menu and types "Supplier NDA". The dialog closes and says Renamed to “Supplier NDA” with Undo | none |
| 3 | obj-lb-playbook-clause.edit | actor.lawyer (Ana) | build | Ana names the clause "Confidentiality" with the Starting Position "Two years after the end" | none |
| 4 | obj-lb-playbook-clause.add | actor.lawyer (Ana) | build | Ana adds "Term" under Confidentiality, with the Starting Position "One year" | none |
| 5 | obj-lb-playbook-version.lb-playbook-publish | actor.lawyer (Ana) | build | Ana publishes with the link name "supplier-nda" and Restricted. Supplier NDA is live at Version 1. The review of C2 starts after this and pins v1 | none |
| 6 | obj-lb-playbook.rename | actor.lawyer (Ana) | refusal: two published playbooks with one name | Ana renames Supplier NDA to " vendor msa " while Vendor MSA is published. It is refused, and the header and the list still say Supplier NDA (obj-lb-playbook.rename.r.how-a-live-name-is-compared) | none |
| 7 | obj-lb-playbook.set-audience | actor.lawyer (Ana) | build for obj-lb-playbook-clause.remove | Ana opens Publish Changes, changes only Visible to, to Everyone at the workspace, and presses Publish Changes. Who can view changes; Versions still shows v1 only | none |
| 8 | obj-lb-playbook.lb-playbook-archive-archive | actor.legal-admin (Lena) | change for obj-lb-playbook-clause.remove | Ana's title menu offers no Archive. Lena opens Supplier NDA and picks Archive in the title menu. Supplier NDA shows as Archived. Its clauses, v1, its link name and who can view it are as they were. A new review no longer offers it, and C2's review goes on against v1 | none |
| 9 | obj-lb-playbook-clause.edit | actor.lawyer (Ana) | refusal: a clause edit on an archived playbook | the sheet shows the clauses read only, with no control that writes. A direct edit call on Confidentiality is refused, writes nothing, and says to restore it to a draft first (obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only) | none |
| 10 | obj-lb-playbook-version.lb-playbook-publish | actor.lawyer (Ana) | refusal: publish an archived playbook | Ana presses Publish, which today is still drawn on an archived playbook. It is refused, nothing is written, and it says to restore it to a draft first. The list still says Archived at Version 1 | none |
| 11 | obj-lb-playbook.lb-playbook-archive-archive | actor.legal-admin (Lena) | twice | a second archive call on Supplier NDA is refused and says it is already archived. Nothing changes | none |
| 12 | obj-lb-playbook.lb-playbook-archive-unarchive | actor.lawyer (Ana) | undo of the archive | Ana picks Restore to drafts. The screen says "Back in drafts." Supplier NDA is a Draft, though it was published. Its link name and who can view it are kept. A new review still does not offer it | none |
| 13 | obj-lb-playbook-clause.remove | actor.lawyer (Ana) | reader | Ana deletes Term and confirms. Term is gone from the draft, and v1 still holds it | none |
| 14 | obj-lb-playbook.lb-playbook-on-clause-change | actor.lawyer (Ana's delete starts it) | next step of obj-lb-playbook-clause.remove | Last updated moves to now; the Clauses column says 1 | a few seconds after the save; look again every 2 seconds, up to 10 |
| 15 | obj-lb-playbook.lb-playbook-archive-unarchive | actor.lawyer (Ana) | refusal: restore a playbook that is not archived | a restore call on the draft Supplier NDA is refused and writes nothing. It stays a Draft | none |
| 16 | obj-lb-playbook-version.lb-playbook-publish | actor.lawyer (Ana) | build | Ana presses Publish Changes. Supplier NDA is live at Version 2 without Term. C2's review still grades against v1 | none |
| 17 | obj-lb-playbook.lb-playbook-archive-delete | actor.legal-admin (Lena) | change: a delete of a published playbook a contract names | Lena picks Delete and presses Delete in the "Delete Playbook" question. It leaves the list, with Deleted “Supplier NDA” and Undo. After 6 seconds it comes back as Archived, and the screen says "“Supplier NDA” was archived, not deleted —" with 1 open contract (C2). Its clauses and versions are still there | 6 seconds after Delete; look again at 10 seconds |
| 18 | obj-lb-playbook.lb-playbook-archive-unarchive | actor.lawyer (Ana) | undo of the archive | Ana picks Restore to drafts. "Back in drafts." Supplier NDA is a Draft again | none |
| 19 | obj-lb-playbook.lb-playbook-archive-archive | actor.legal-admin (Lena) | the archive run again after its undo | Lena picks Archive again. Supplier NDA is Archived | none |
| 20 | obj-lb-playbook.lb-playbook-duplicate | actor.lawyer (Ana) | lead-in for a real delete | Ana picks Duplicate on its row in the Playbooks list. The copy "Supplier NDA copy" glows in the list. It is a Draft owned by Ana, with one version, "Copied from Supplier NDA", and no link name and no people | none |
| 21 | obj-lb-playbook.lb-playbook-on-clause-change | actor.lawyer (Ana's copy starts it) | stamp after a copy | the copy's Last updated is now; its Clauses column says 1 | a few seconds after the copy; look again every 2 seconds, up to 10 |
| 22 | obj-lb-playbook.lb-playbook-archive-delete | actor.legal-admin (Lena) | delete asks first | Lena picks Delete on Ana's copy. A "Delete Playbook" dialog asks first; she presses Cancel. The copy is still in the list, as it was, and nothing was sent (obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first) | none |
| 23 | obj-lb-playbook.lb-playbook-archive-delete | actor.legal-admin (Lena) | change: a real delete | Lena deletes the copy again and confirms. The delete goes out at once, with no Undo, and Deleted “Supplier NDA copy” shows once the answer says it was deleted. The copy does not come back: its clause and its version row are gone too (obj-lb-playbook.lb-playbook-archive-delete.r.a-confirmed-delete-goes-out-at-once, obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions) | none |
| 24 | obj-lb-playbook.lb-playbook-on-clause-change | actor.lawyer (the delete starts it) | stamp after a delete; tests the decided target, not proved today | the stamp for the removed clause finds no playbook, writes nothing and ends with no error. No row for the copy is left in the list, and no playbook row comes back (obj-lb-playbook.lb-playbook-on-clause-change.r.a-gone-playbook-is-not-stamped) | a few seconds after the delete; look again every 2 seconds, up to 10 |
| 25 | obj-lb-playbook.lb-playbook-archive-delete | actor.legal-admin (Lena) | twice: a delete of a gone playbook | a second delete call with the copy's key writes nothing and answers "No playbook found with key <key>" | none |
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
| 9 | obj-lb-playbook-version.lb-playbook-publish | actor.lawyer (Ben) | refusal: an editor who is neither the owner nor a Legal Admin publishes | Ben sees no Publish button: editors change the draft, and only the owner or a Legal Admin publishes. A direct publish call is refused with nothing written. Versions is unchanged (obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes) | none |
| 10 | obj-lb-playbook.lb-playbook-restore-version | actor.lawyer (Ben) | an editor restores | Ben opens v1 and picks Restore version. The draft's clauses are v1's again, and Data protection is gone from the draft. Nothing is published | none |
| 11 | obj-lb-playbook.lb-playbook-on-clause-change | actor.lawyer (Ben's restore starts it) | stamp after a restore | Last updated moves to now | a few seconds after the restore; look again every 2 seconds, up to 10 |
| 12 | obj-lb-playbook.lb-playbook-archive-archive | actor.lawyer (Ben) | refusal: an editor who is not a Legal Admin archives | Ben's archive call is refused with nothing written. Vendor MSA is still Published (obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives) | none |
| 13 | obj-lb-playbook.lb-playbook-archive-archive | actor.legal-admin (Lena) | change: a Legal Admin archives | Ana, the owner, may not archive her own playbook, so she asks Lena. Lena picks Archive. Vendor MSA shows as Archived (obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives). Ben, an editor, still sees it in his list, as Archived (obj-lb-playbook.c.may-see, pm:answers.md:230, pm:answers.md:233) | none |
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
| 10 | legal-email.create | actor.lawyer (Ana) | build | Ana opens Email with Outlook, ticks globex-nda v1 and presses Open in Outlook. The E2 draft opens in Outlook with only that file, and there she types legal@globex.example in To. E2 is a draft, and one "Draft created" line is on the thread | none |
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
| 8 | legal-comment.sync-comment | actor.editor-connector | the link to Word breaks | the workspace's SharePoint sign-in runs out. Syncing stops for every document, the document row says "Word sync paused", and a popup tells Ben to ask a legal admin to renew the connection in the platform, then press Check again. Ben's comment is not in Clavia yet (legal-comment.sync-comment.r.token-expiry-pauses-sync-and-queues-changes) | none |
| 9 | legal-document.reconnect-editor | actor.lawyer (Ben) | the link comes back | A legal admin renews the workspace's SharePoint connection in the platform, and Ben presses Check again in the popup. What was waiting is carried over in the order it happened, and the "Word sync paused" band goes (legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued, legal-document.reconnect-editor.r.the-band-clears-once-caught-up) | until the catch-up ends; look again every 10 seconds, up to 2 minutes |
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

## journey.ben-asks-a-vault-and-tidies-his-chats · Ben renames and deletes chats, and sizes the canvas

actor: actor.lawyer
goal: keep his conversations tidy, and read a playbook beside the chat at a width he likes

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | chat-thread.rename | actor.lawyer (Ben) | lead-in | in a conversation of the chat store, Ben picks Rename in the title menu. The Rename Chat dialog opens with the name in the field and the caret after it, and nothing is saved yet (chat-thread.rename.r.the-menu-item-only-opens-the-box) | none |
| 2 | chat-thread.rename | actor.lawyer (Ben) | refusal: a blank name | Ben clears the field. Update is off, and Enter does nothing. The dialog stays open (chat-thread.rename.r.a-blank-name-is-not-saved) | none |
| 3 | chat-thread.rename | actor.lawyer (Ben) | undo of the typing | Ben types "Acme" and presses Escape. The dialog closes, and the name is as it was (chat-thread.rename.r.escape-leaves-the-name-alone) | none |
| 4 | chat-thread.rename | actor.lawyer (Ben) | build | Ben opens Rename again, types "  Acme vault questions about the 2025 supply deal  " and presses Update. The header shows the whole name, with the spaces at each end dropped and nothing cut (chat-thread.rename.r.sets-the-name, chat-thread.rename.r.a-typed-name-is-not-cut) | none |
| 5 | chat-thread.remove | actor.lawyer (Ben) | change: delete while a reply runs | while a reply in that conversation still runs, Ben picks Delete in the title menu. Nothing asks first. The conversation is gone, the home screen shows, and a message says it was deleted, with no Undo. The reply never shows anywhere (chat-thread.remove.r.nothing-asks-first, chat-thread.remove.r.takes-its-turns) | none |
| 6 | chat-thread.playbook-thread | actor.lawyer (Ben) | lead-in for the canvas | Ben picks Edit with chat on Vendor MSA. Its conversation opens, with Vendor MSA in the canvas beside it | none |
| 7 | canvas.set-width | actor.lawyer (Ben) | build | Ben drags the line between the chat and the canvas to the left, past the limit. The line stops with the conversation at 360 pixels, and the width is kept when he lets go (canvas.set-width.r.neither-side-may-be-squeezed-away, canvas.set-width.r.the-width-is-kept-when-the-drag-ends) | none |
| 8 | canvas.set-expanded | actor.lawyer (Ben) | build | Ben presses Full screen. The canvas has the whole view, the conversation is not on the screen, and the control now says Exit full screen (canvas.set-expanded.r.full-screen-takes-the-conversation-off-the-screen) | none |
| 9 | canvas.set-width | actor.lawyer (Ben) | refusal: no drag while full screen | the line takes no pointer, and no width is written (canvas.set-width.r.the-line-takes-no-pointer-with-nothing-open-or-while-full-screen) | none |
| 10 | canvas.set-expanded | actor.lawyer (Ben) | undo of full screen | Ben presses Escape outside any text box. Nothing changes: the canvas stays full screen and open (canvas.r.escape-answers-nothing). Then he presses Exit full screen. The canvas is back beside the conversation, at the width from step 7, and stays open (canvas.set-expanded.r.the-same-control-puts-it-back) | none |
| 11 | canvas.set-expanded | actor.lawyer (Ben) | twice | Ben presses Full screen twice quickly. The layout ends where it started: beside the conversation (canvas.set-expanded.r.each-press-flips-what-is-on-screen) | none |
| 12 | canvas.close | actor.lawyer (Ben) | leave the canvas | Ben presses Close. The canvas closes, and the conversation has the whole view | none |
| 13 | canvas.open-request | actor.lawyer (Ben) | nothing reaches it today | a conversation whose id begins with `rq-ses-` opens its draft request beside itself, never over it, before the first turn. While the draft has no request type, the canvas says the request takes shape there (canvas.open-request.r.a-request-conversation-opens-its-own-draft, canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here). Nothing reaches this step today, and both rules wait on q.canvas-open-request-no-screen-reaches-it | none |

also check: chat-thread.rename~chat-turn.s.running (step 1), chat-thread.remove~chat-turn.s.running (step 5)

## journey.lena-reads-drafts-and-hands-over · Lena reads every playbook and hands one to a new owner

actor: actor.legal-admin
goal: see and work on every playbook, drafts too, and move a playbook to a new owner when its owner changes

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | obj-lb-playbook.create | actor.lawyer (Ana) | lead-in | Ana builds a blank draft | none |
| 2 | obj-lb-playbook.rename | actor.lawyer (Ana) | lead-in | Ana names it "Supplier DPA". It is shared with nobody | none |
| 3 | canvas.open-playbook | actor.legal-admin (Lena) | seen: a Legal Admin opens someone else's draft | Lena sees Supplier DPA in her Playbooks list and opens it, though it is shared with nobody. Its sheet lets her type, and its title menu holds Rename, Archive, Delete and Change owner, as for any playbook (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook) | none |
| 4 | obj-lb-playbook-clause.edit | actor.lawyer (Raj) | refusal: a write that goes round the screens | a direct clause edit call from Raj on Supplier DPA, which is shared with nobody, is refused with nothing written, because he may not edit it. Lena may, as a Legal Admin; Raj is a Legal Junior or Senior, not an Admin. Ana's sheet shows the clause as it was | none |
| 5 | obj-lb-playbook.change-owner | actor.legal-admin (Lena) | refusal: a new owner on the Non-Legal side | Lena picks Change owner on Vendor MSA and picks Nora. It is refused and nothing is written. The Owner column still says Ana | none |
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

## journey.ana-emails-the-other-side · Ana emails two documents to the other side and hears back

actor: actor.lawyer
goal: send the other side the right versions through Outlook, and see every send and reply on the request once and only once

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-document.add | actor.lawyer (Ana) | lead-in | on RQ-1001, Ana uploads `acme-schedule.docx`. A second document, acme-schedule, is on RQ-1001 at version 1 | none |
| 2 | legal-email.create | actor.lawyer (Ben) | refusal: not the assignee | Ben, a lawyer RQ-1001 is not assigned to, opens Mutual NDA in the viewer. He sees no Outlook icon, and a direct call is refused (legal-email.create.r.who-may) | none |
| 3 | legal-email.create | actor.lawyer (Ana) | build: an unapproved attach | acme-schedule has no approval yet. Ana ticks it in the attach list. It ticks, with a version on its pill and no word about approval (legal-email.create.r.any-version-may-be-attached) | none |
| 4 | legal-email.create | actor.lawyer (Ana) | refusal: empty input | Ana unticks Mutual NDA v3, so nothing is ticked. Attach reads 0 of 2 and Open in Outlook is off. She ticks Mutual NDA v3 and acme-schedule v1 again and presses Open in Outlook; the draft opens with both files, no recipient, an empty subject and an empty body (legal-email.create.r.the-modal-picks-documents) | none |
| 5 | legal-email.create | actor.lawyer (Ana) | build for legal-email.log-reply | in the E3 draft that step 4 opened, Ana types kim@acme.example in To and a subject in Outlook; the modal asked her for neither. E3 is a draft, and one "Draft created" line names Mutual NDA v3 and acme-schedule v1 and no recipient (legal-email.create.r.writes-the-draft-created-line) | none |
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

## journey.ana-reads-the-nda-and-edits-in-word · Ana reads the NDA on the request page, edits it in Word, then uploads the next version

actor: actor.lawyer
goal: read the newest version as Word draws it on the request page, make her changes in Word, then add the next version

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-document.add | actor.lawyer (Ana) | lead-in | on RQ-1001, Ana uploads `acme-nda.docx`. A document, acme-nda, is on RQ-1001 at version 1 | none |
| 2 | legal-document.edit-in-place | actor.lawyer (Ana) | reader | Ana opens v1. The pane shows the Word file as Word draws it, read only; clicking into the Term paragraph types nothing (legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file) | none |
| 3 | legal-document.edit-in-place | actor.stakeholder (Sam) | reader: not legal | Sam opens acme-nda and sees the same Word file, read only, with no Open in Word | none |
| 4 | legal-document.propose-edits-by-chat | actor.lawyer (Ana) | change: from the chat | in Ask about RQ-1001, Ana asks Clavia to cap liability at the fees paid. The panel beside the chat shows the NDA's Word file with Clavia's change marked by Clavia (legal-document.propose-edits-by-chat.r.the-panel-beside-the-chat-shows-the-word-file) | none |
| 5 | legal-document.accept-reject-change | actor.lawyer (Ana) | settle in Word | the request page shows no Accept or Reject. Ana picks Open in Word, accepts Clavia's change there and changes "two years" to "three years" (legal-document.accept-reject-change.r.changes-are-settled-in-word) | until Word's sync lands; look again every minute, up to 10 minutes |
| 6 | legal-document.track-changes | actor.lawyer (Ana) | reader: marks | after Word's sync, the newest version's view shows Ana's Term change marked as hers, with her name and the date on hover, and nothing hides the marks | none |
| 7 | legal-document.add | actor.lawyer (Ana) | reader | Ana uploads her revised acme-nda.docx as a new version. The version menu shows v2 · Latest, and one Version line is on RQ-1001's thread | none |
| 8 | legal-document.edit-in-place | actor.lawyer (Ana) | reader: an older version | Ana picks v1 in the version menu. It shows v1's own Word file, read only, and the line above it says she is looking at v1 | none |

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

## journey.ana-reviews-the-nda-in-google-docs · Ana checks a contract in Google Docs against the playbook from the Clavia sidebar

actor: actor.lawyer
goal: bring a contract open in Google Docs to our playbook's positions from a Clavia sidebar beside it, as she can in Word

Every step is a target with no code yet (feat.contract-review-in-editor). What each step shows is the Word pane's way, as Vinay Khatri answered on 2026-11-26.

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | google-docs-add-on.sign-in | actor.lawyer (Ana) | lead-in | Ana opens the Northwind NDA in Google Docs, picks Clavia in the add-on menu and signs in. The sidebar shows the Playbook pane (google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles) | none |
| 2 | google-docs-add-on.run-playbook | actor.lawyer (Ana) | build | Ana picks the Mutual NDA playbook and presses Run. The sidebar lists the NDA's clauses with their cards; Go to clause on the Liability card selects that clause in the document (google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does) | until the run ends; look again every 30 seconds, up to 15 minutes (a run takes about 10 minutes, heard clause by clause; google-docs-add-on.run-playbook.r.a-long-run-is-heard-clause-by-clause) |
| 3 | google-docs-add-on.refine-suggestion | actor.lawyer (Ana) | change: the card only | on the Liability card Ana presses Edit with AI and asks for twelve months of fees. The card shows Clavia's new wording; the Google Doc is unchanged (google-docs-add-on.refine-suggestion.r.edit-with-ai-rewrites-the-card) | none |
| 4 | google-docs-add-on.apply-suggestion | actor.lawyer (Ana) | change | Ana presses Apply as tracked change on the Term card. The Term clause shows a Google suggestion under Ana's name; the card shows Undo (google-docs-add-on.apply-suggestion.r.three-ways-to-apply) | none |
| 5 | google-docs-add-on.undo-suggestion | actor.lawyer (Ana) | undo | Ana presses Undo on the Term card. The suggestion is gone and the Term clause reads as before (google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back) | none |
| 6 | google-docs-add-on.settle-their-suggestion | actor.lawyer (Ana) | change: the other side's words | Northwind suggested a 12-month cap in the Liability clause, and the analysis says to accept it. Ana presses Accept changes on the Liability card; the cap is part of the clause, with no suggestion left (google-docs-add-on.settle-their-suggestion.r.accept-changes-in-the-doc) | none |
| 7 | google-docs-add-on.run-playbook | actor.lawyer (Ana) | reader: again on the changed document | Ana presses Re-run playbook. The Liability card reads the clause with the accepted cap | until the run ends; look again every 30 seconds, up to 15 minutes (a run takes about 10 minutes, heard clause by clause; google-docs-add-on.run-playbook.r.a-long-run-is-heard-clause-by-clause) |
| 8 | google-docs-add-on.ask-clavia | actor.lawyer (Ana) | reader: asks about the changed document | Ana presses Ask Clavia in the tab bar at the foot of the sidebar and asks how long confidentiality lasts. Clavia answers quoting the Term clause; the Google Doc is unchanged (google-docs-add-on.ask-clavia.r.clavia-answers-from-the-google-doc) | until Clavia answers |
| 9 | google-docs-add-on.erase-a-run | actor.google-docs-run-erase-timer | erase: the run's keep ends | 91 days pass with no new run by Ana of the Mutual NDA playbook on the Northwind NDA, and the erase timer runs. Ana's run and its review clause rows are gone; the NDA in Google Docs is unchanged (google-docs-add-on.erase-a-run.r.after-90-days-with-no-run) | until the timer's next run after day 90 |

## The Templates stories (part-3-templates)

Six stories for the Templates feature of 26 Nov 2026, and one short walk. None of it is built
(`ours: no-code-yet`), so each step is what the book says, not what the code does. A step that rests on a
rule still waiting on an open question says "recommended" and names the rule: a proof written from it
tests the recommended answer, not a decided one. The first story holds an archive and two deletes, so it
comes first. Then come a Legal Senior's template from a description to its second Publish with a
Non-legal Editor's suggestions, the same template changed through its chat, the legal admin's uploads,
an Extract from four signed contracts, and the download that stands in for Word.

Every change to a template goes into its draft, and only Publish makes a version; there is no Unpublish
(legal-template.r.every-change-goes-into-the-draft, legal-template.r.there-is-no-unpublish). So each story
says which version is in use when it drafts, and none of them unpublishes.

The people and records in them are made up:
- Ana (Legal Senior) owns Mutual NDA. Ben (Legal Junior) and Raj (Legal Senior) are lawyers; Lena is the
  Legal Admin, so she may change and publish every template.
- Nora and Priya are on the Non-Legal side (actor.requester). Nora is shared on Mutual NDA as Editor in
  the second and third stories; Priya is shared on nothing, so she sees only Published templates
  (legal-template.r.a-non-legal-person-sees-published-and-shared-drafts).
- Services MSA is Ana's template, made last month in a chat and Published; its type is MSA. Supplier NDA,
  Halcyon DPA and Master Services Agreement are made in these stories.
- The Repository holds "Northwind MSA – signed", "Orion MSA – signed" and "Alpen Bank AG MSA 2020", all
  of type MSA, signed and on our paper, and "Birch Labs NDA" (Mutual NDA). Halcyon Ltd is the other side
  in the NDA stories.

## journey.ana-archives-the-nda-while-it-is-in-use · Ana archives Mutual NDA while Nora's Submit with AI chat has picked it, brings it back, and Ben's copy is deleted with Undo, then for good

actor: actor.lawyer
goal: take a template out of use and bring it back without losing its work, while the people using it are told it is no longer available

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-template-version.publish | actor.lawyer (Ana) | lead-in; build for legal-request.legal-intake-update-draft | Mutual NDA is Ana's Draft at v1, never published. She presses Publish; the box says "Publish v1" with Cancel and Publish v1, and she presses Publish v1. Mutual NDA is Published, "v1 is published." shows, its Activity reads "published v1", and from now on Intake drafts from v1 (legal-template-version.publish.r.the-box-says-what-publishing-does, legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use) | none |
| 2 | legal-template.share | actor.lawyer (Ana) | build for legal-template-comment.delete | Ana opens Share in the page header and adds Ben as Commenter. The dialog lists Ana first, then Ben, Commenter; Ben is sent no message (legal-template.share.r.anyone-in-the-company-with-a-role, legal-template.share.r.the-owner-is-first-and-stays) | none |
| 3 | legal-template-comment.add | actor.lawyer (Ben) | build for legal-template-comment.delete | Ben selects "three years" in Confidentiality, presses Comment, writes "Is three years enough for trade secrets?" and sends it. "Comment added" shows, the thread is Open in the Comments pane with the words lit, and the Activity reads "Ben commented", without the comment's words (legal-template-comment.add.r.a-comment-on-selected-words, legal-template-comment.add.r.writes-a-commented-line) | none |
| 4 | chat-thread.ask | actor.requester (Nora) | lead-in (part 1): Nora's ask | Nora picks Submit with AI on the Intake list and writes "I need a mutual NDA with Halcyon Ltd, on our paper, English law". Her message goes on the end and a reply starts under it | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 5 | legal-request.legal-intake-update-draft | actor.clavia (Nora's chat) | build (part 4) | the draft's card beside the chat names Mutual NDA as Clavia's pick, from v1, the one Published template that fits Mutual NDA, our side, England and Wales and English (legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits) | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 6 | legal-template.open-in-editor | actor.legal-admin (Lena) | build for legal-template.archive | Lena presses Open in Word on Mutual NDA. It opens in Editing in a new tab; in Word she adds "by email" to the Notices clause and leaves the tab open (legal-template.open-in-editor.r.who-may-and-in-which-mode) | none |
| 7 | legal-template.archive | actor.lawyer (Ana) | change for legal-request.legal-intake-update-draft | Ana picks Archive in Mutual NDA's row ⋯. No dialog opens; Mutual NDA reads Archived and "Mutual NDA is archived." shows with Undo. She presses Undo within 10 seconds: Mutual NDA is Published again, at v1 (legal-template.archive.r.archive-with-no-dialog-and-undo, legal-template.r.what-undo-takes-back, recommended) | none |
| 8 | legal-template.archive | actor.lawyer (Ana) | twice: archived for real | Ana archives Mutual NDA again and lets the message go. It is Archived and read only; its Activity reads "archived"; v1, Ben's thread and its fields are kept (legal-template.archive.r.archive-keeps-versions-comments-and-activity). Lena's Word change "by email" is in the draft before it became read only (recommended, legal-template.archive.r.an-open-word-session-goes-into-the-draft-first). Its page offers no Edit with Chat (chat-thread.template-thread.r.an-archived-template-offers-no-edit-with-chat) | none |
| 9 | legal-request.legal-intake-update-draft | actor.clavia (Nora's chat) | reader: the picked template is archived | Nora writes "the confidentiality is two years". The card takes the term, and marks Mutual NDA as no longer available (legal-request.r.a-picked-template-that-is-gone) | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 10 | legal-intake-settings.legal-intake-create-request | actor.clavia (Nora's chat) | next: the submit with a gone template | Nora writes "send it to legal". Nothing is raised: the card stays open with what was filled in, Mutual NDA marked no longer available, and the Intake list shows no new request (legal-request.r.a-picked-template-that-is-gone) | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 11 | legal-template-comment.delete | actor.lawyer (Ben) | reader: a thread on an archived template | Ben opens the ⋯ on his thread. There is no Delete thread, and the thread is still there with its words lit (legal-template-comment.r.an-archived-templates-threads-are-read-only) | none |
| 12 | legal-template.restore | actor.lawyer (Ana) | undo of the archive | Ana picks Restore in Mutual NDA's row ⋯. "Mutual NDA is restored as a draft." shows, with no Undo. Mutual NDA is a Draft, not Published, even though it was Published before the archive; v1, Ben's thread and Lena's "by email" in the draft are back (legal-template.restore.r.restore-always-comes-back-as-a-draft) | none |
| 13 | legal-request.legal-intake-update-draft | actor.clavia (Nora's chat) | seen: a restored template is offered nowhere | Nora takes Mutual NDA off the card and writes "pick a template for me". Clavia says no Published template fits, and the card has no template, since Mutual NDA is a Draft (legal-request.legal-intake-update-draft.r.no-template-fits-says-so, legal-template.r.every-published-template-is-offered-in-intake) | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 14 | legal-template-version.publish | actor.lawyer (Ana) | build | Ana presses Publish. The box says "Publish v2" and names v1, which it replaces; she presses Publish v2. Mutual NDA is Published at v2, with Lena's "by email" in it, and "v2 is published." shows | none |
| 15 | legal-template-comment.delete | actor.lawyer (Ben) | reader: the thread after the restore | Ben picks Delete thread on his thread. A small dialog asks "Delete this thread?" and he presses Delete; the thread and its replies leave the pane for everyone, its words are no longer lit, the Comments count drops by one, and "Thread deleted" shows with Undo for 10 seconds (legal-template-comment.delete.r.delete-thread-asks-first, legal-template-comment.delete.r.delete-takes-the-whole-thread). The Activity line "Ben commented" stays (recommended, legal-template-comment.delete.r.the-commented-line-stays) | none |
| 16 | legal-request.legal-intake-update-draft | actor.clavia (Nora's chat) | twice: Clavia picks again | Nora writes "try again". The card names Mutual NDA as Clavia's pick, from v2 | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 17 | legal-intake-settings.legal-intake-create-request | actor.clavia (Nora's chat) | build (part 9) | Nora writes "send it to legal". The chat shows RQ-1180, the number the run stored, and RQ-1180 is on the Intake list, New (legal-intake-settings.legal-intake-create-request.r.the-conversation-submits-through-this-run) | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 18 | legal-template.update | actor.lawyer (Ana) | build for legal-template.clone | Ana types "or by courier" after "by email" in Notices. It saves a moment after she stops, into the draft; v2 stays the published version (legal-template.update.r.the-owner-and-legal-admins-type-straight-in) | none |
| 19 | legal-template.clone | actor.lawyer (Ben) | build: a clone by someone who is not the owner | Ben picks Clone in Mutual NDA's row ⋯. The dialog "Clone template" offers "Mutual NDA (copy)"; he presses Clone. "Mutual NDA (copy)" is under Mutual NDA in the list, highlighted, and Ben stays on the list; "Cloned as “Mutual NDA (copy)”" shows. The copy is a Draft at v1 owned by Ben, with v2's wording, without Ana's "or by courier", and with no thread, version, share list or conversation; its Activity has one line, "cloned this from Mutual NDA" (legal-template.clone.r.someone-else-copies-the-published-version, legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing, legal-template.clone.r.the-copy-sits-under-the-original-highlighted) | none |
| 20 | chat-thread.template-thread | actor.lawyer (Ben) | build for canvas.open-template | Ben presses Edit with Chat on the copy. A new chat named after it opens on two turns: "Let's work on the Mutual NDA (copy) template." and Clavia's reply, which ends "It is not published yet" and "Tell me what to change; …" (chat-thread.template-thread.r.a-template-with-no-conversation-gets-one, chat-thread.template-thread.r.the-opening-reply-says-where-the-draft-stands) | until Clavia's reply ends; look again every 5 seconds, up to 1 minute |
| 21 | canvas.open-template | actor.lawyer (Ben's Edit with Chat starts it) | next (part 1) | the copy is beside the chat, on its draft (canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version) | none |
| 22 | legal-template.delete | actor.lawyer (Ben) | change for canvas.open-template | Ben picks Delete in the copy's row ⋯. The dialog reads "Delete “Mutual NDA (copy)”?" and "It is removed from Templates for everyone. Documents already drafted from it are not changed."; he presses Delete. The copy leaves the list and "Mutual NDA (copy) deleted." shows with Undo; he presses Undo, and the copy is back under Mutual NDA, highlighted, as it was (legal-template.delete.r.asks-first, legal-template.delete.r.the-template-goes-and-undo-shows) | none |
| 23 | legal-template.delete | actor.lawyer (Ben) | the delete again, for good | Ben deletes the copy again and lets the message go. It is gone for good with its fields and Activity, and its chat stays in History (legal-template.delete.r.what-a-delete-takes). Mutual NDA, its v2 and RQ-1180's document are unchanged (legal-template.delete.r.drafted-documents-are-not-changed) | none |
| 24 | canvas.open-template | actor.lawyer (Ben) | reader: a card for a deleted template | Ben opens the copy's chat from History and presses its card. The canvas opens beside the chat and says "This template has been deleted."; the chat stays as it was (canvas.open-template.r.a-gone-template-keeps-the-frame-open) | none |

also check: legal-template.open-in-editor~legal-template.l.editor-session-users (step 6), legal-template.archive~legal-template.s.open-in-word (step 7), legal-template.archive~legal-request.l.templates (step 7), legal-template.restore~legal-template-comment.l.template (step 12), legal-template.clone~legal-template.l.conversation (step 19), legal-template.delete~legal-template.s.open-in-word (step 22), legal-template.delete~legal-template.l.conversation (step 22)

## journey.ana-describes-the-nda-and-nora-suggests · Ana describes a mutual NDA and publishes it, Nora suggests in Clavia and in Word, and Ana publishes v2 with one suggestion waiting

actor: actor.lawyer
goal: make a template from a description, let a Non-legal colleague suggest changes, and publish only what was accepted

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-template.describe | actor.lawyer (Ana) | lead-in; build for canvas.open-template | the company keeps no NDA template. Ana opens New Template → Describe a template, types "A mutual NDA for early partnership talks" and presses Send. A new chat opens with her words as its first message, and the working steps show as they happen. The plan message comes, then "Three questions before I draft it." and the card: Stance ("How balanced should it be?"), Governing law and Confidentiality; Who shares is not asked, since "mutual" answers it (legal-template.describe.r.send-opens-a-new-chat, legal-template.describe.r.the-plan-comes-before-the-first-question, legal-template.describe.r.no-basis-means-market-standard-and-stance, conv.template-drafting.r.says-how-many-questions-first) | until the card shows; look again every 10 seconds, up to 5 minutes |
| 2 | legal-template.describe | actor.lawyer (Ana) | build: Go with your recommendations | Ana presses the suggestion "Go with your recommendations". Stance takes "Balanced, so the other side signs quickly" and Confidentiality "Three years from each disclosure"; Governing law has no recommended answer, so it is still asked, and Ana picks England and Wales (conv.template-drafting.r.go-with-your-recommendations). The reply starts "Drafted Mutual NDA:" with its sections and fields, then What I used, Decided, Left out, Please check, "Based on market standard.", one card "Mutual NDA · Template · Draft" and up to three suggestions. Mutual NDA is a Draft at v1 owned by Ana, shared with no one, and its Activity reads "Ana created the template (described)" (conv.template-drafting.r.the-reply-after-drafting, legal-template.describe.r.makes-one-draft-template, legal-template.describe.r.the-owner-is-the-person-and-clavia-shares-it-with-no-one) | until Clavia's reply ends; look again every 10 seconds, up to 5 minutes |
| 3 | canvas.open-template | actor.lawyer (Ana's Describe starts it) | next (part 1): beside the chat | Mutual NDA opens beside the chat, on its draft, and is highlighted at the top of the Templates list (conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside, canvas.open-template.r.a-template-opens-beside-the-conversation) | none |
| 4 | legal-template-version.publish | actor.lawyer (Ana) | build | in the template beside the chat, Ana presses Publish, then Publish v1. Mutual NDA is Published at v1 and "v1 is published." shows | none |
| 5 | legal-template.share | actor.lawyer (Ana) | build for legal-template-suggestion.create | Ana opens Share and adds Nora, Non-legal, as Editor and Ben as Commenter, and presses Copy link: "Link copied." Nora and Ben are told nothing; Nora now sees Mutual NDA's draft (legal-template.share.r.anyone-in-the-company-with-a-role, legal-template.share.r.the-dialog-and-copy-link) | none |
| 6 | legal-template.update | actor.requester (Nora) | build: an Editor types | Nora opens Mutual NDA from the link and changes "three years" in Confidentiality to "two years" | none |
| 7 | legal-template-suggestion.create | actor.requester (Nora's typing starts it) | next | the change shows as a suggestion marked with Nora's name, as a tracked change, and the draft is as it was; the Activity reads "Nora suggested a change", and nobody is sent anything. The Publish button still reads Published (legal-template.update.r.an-editors-typing-is-a-suggestion, legal-template-suggestion.create.r.writes-a-suggested-a-change-line, legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was) | none |
| 8 | legal-template.update | actor.requester (Nora) | build: a name in brackets | in Notices, Nora types "[Notice address]" | none |
| 9 | legal-template-field.add | actor.requester (Nora's closing bracket starts it) | next | as the closing bracket is typed, [Notice address] shows as a placeholder, marked as Nora's suggestion; the Fields list is as it was (legal-template-field.add.r.an-editors-field-is-a-suggestion) | none |
| 10 | legal-template-suggestion.create | actor.requester (Nora's new field starts it) | next | one more waiting suggestion, of the field kind, and one more "Nora suggested a change" line | none |
| 11 | legal-template-field.rename | actor.requester (Nora) | build: an Editor renames a field | in the Fields tab Nora renames Counterparty to Other party and presses Enter | none |
| 12 | legal-template-suggestion.create | actor.requester (Nora's rename starts it) | next | the mark reads "Nora suggests: rename [Counterparty] to [Other party]", and the field is still Counterparty everywhere (legal-template-field.rename.r.an-editors-rename-is-a-suggestion) | none |
| 13 | legal-template-field.delete-placeholder | actor.requester (Nora) | build | Nora clicks [Effective date] in the signature block and presses Delete Placeholder | none |
| 14 | legal-template-suggestion.create | actor.requester (Nora's Delete Placeholder starts it) | next | the removal waits as Nora's suggestion; [Effective date] and its field are still there (legal-template-field.delete-placeholder.r.an-editors-is-a-suggestion) | none |
| 15 | legal-template.set-detail | actor.requester (Nora) | build | in Details, Nora picks Ireland for Jurisdiction | none |
| 16 | legal-template-suggestion.create | actor.requester (Nora's pick starts it) | next | Jurisdiction still reads England and Wales, the pick waits as Nora's suggestion, and no "changed Jurisdiction" line is written (legal-template.set-detail.r.an-editors-change-is-a-suggestion) | none |
| 17 | legal-template-field.delete | actor.requester (Nora) | build | in the Fields tab Nora picks ⋯ → Delete on Purpose | none |
| 18 | legal-template-suggestion.create | actor.requester (Nora's delete starts it) | next | Purpose and its placeholders stay, the delete waits as Nora's suggestion, and no "Field deleted" message shows (legal-template-field.delete.r.an-editors-delete-is-a-suggestion) | none |
| 19 | legal-template-comment.add | actor.lawyer (Ben) | build: a Commenter comments | Ben selects "England and Wales", presses Comment and sends "Should this follow the other side's law?". "Comment added" shows and the thread is Open; the Activity reads "Ben commented" | none |
| 20 | legal-template-comment.reply | actor.requester (Nora) | build | Nora types "Halcyon asked for Irish law" in the thread's Reply box and presses Enter. The reply is at the end of the thread with her name; the thread is still Open and still Ben's, and no message shows (legal-template-comment.reply.r.a-reply-joins-the-thread) | none |
| 21 | legal-template-comment.resolve | actor.lawyer (Ana) | build | Ana picks Resolve thread. The thread moves under Resolved, the Comments button counts one open thread fewer, and "Thread resolved" shows with Undo; the Activity reads "Ana resolved a comment" (legal-template-comment.resolve.r.resolve-settles-the-thread, legal-template-comment.add.r.each-comment-action-writes-its-own-line) | none |
| 22 | legal-template-comment.reopen | actor.lawyer (Ben) | build | Ben, a Commenter, picks Reopen thread; he started the thread, so he may; the thread is Open again among the open threads in the order of its words, counted again, and "Thread reopened" shows with Undo (legal-template-comment.reopen.r.reopen-opens-the-thread-again, legal-template-comment.resolve.r.who-may-resolve-and-reopen) | none |
| 23 | legal-template.open-in-editor | actor.requester (Nora) | build for legal-template-suggestion.create: an Editor in Word | Ben sees no Open in Word. Nora presses it: the company's one Templates folder on SharePoint is made, Mutual NDA's Word file is made in it from the draft, and Word opens in a new tab in Reviewing mode; the Activity reads "opened in Word". In Word, Nora changes the liability wording, and the change is tracked (legal-template.open-in-editor.r.who-may-and-in-which-mode, legal-template.open-in-editor.r.the-library-folder-is-made-once, legal-template.open-in-editor.r.a-templates-file-is-made-once) | none |
| 24 | legal-template-suggestion.accept | actor.lawyer (Ana) | build | Ana accepts Nora's "two years" and her [Notice address] from their marks. Both are in the draft, their marks are gone for everyone, and the Activity reads "Ana accepted Nora's change to Confidentiality" and one line for Notices; nothing is published and the Publish button reads Publish (legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft, legal-template-suggestion.accept.r.the-editor-sees-it-in-activity) | none |
| 25 | legal-template-suggestion.accept | actor.lawyer (Ana) | twice | Ana accepts the rename. Every [Counterparty] reads [Other party], and an accepted line and "renamed a field" are written (recommended, legal-template-suggestion.accept.r.which-activity-lines-an-accept-writes) | none |
| 26 | legal-template-suggestion.reject | actor.lawyer (Ana) | build | Ana rejects Ireland, then the removal of [Effective date]. Each is Rejected and its mark is gone; Jurisdiction still reads England and Wales, [Effective date] is still in the signature block, and the Activity reads "Ana rejected Nora's change to Jurisdiction" (legal-template-suggestion.reject.r.a-rejected-change-leaves-the-draft-as-it-was) | none |
| 27 | legal-template-version.publish | actor.lawyer (Ana) | reader: Publish while Word is open | Nora is still in Word. Ana presses Publish; the box says "Publish v2", names v1, and adds "1 suggested changes are still waiting. They won't be in the published version." (the box's own words with N as 1). She presses Publish v2: "v2 is published." v2 holds two years, [Notice address] and [Other party], and still holds Purpose, whose delete waits; Nora's Word change is not in it (legal-template-version.publish.r.publish-with-suggestions-waiting-warns, legal-template-version.publish.r.only-accepted-wording-is-published, recommended, legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft) | none |
| 28 | legal-template.reclaim-into-the-draft | timer.editor-idle | change for legal-template-suggestion.create | Nora's Word session closes. The draft is as it was, and the session is no longer open on the template (legal-template.reclaim-into-the-draft.r.an-editors-session-comes-back-as-suggestions) | the idle length Intake uses after Nora's last change in Word; look again every minute, up to 15 minutes |
| 29 | legal-template-suggestion.create | timer.editor-idle (the session close starts it) | reader | Nora's liability change waits as her suggestion, beside the Purpose delete: two are waiting. v2 is still the published version and the Publish button still reads Published (legal-template-suggestion.create.r.every-editor-change-is-a-suggestion, legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was) | none |
| 30 | canvas.open-template | actor.lawyer (Ana) | reader: the card after the Word change | Ana goes back to her Describe chat and presses Mutual NDA's card. It opens beside the chat on the draft, showing Nora's two waiting suggestions | none |

also check: legal-template.share~legal-template.l.shared-with (step 5), legal-template.share~legal-template.s.open-in-word (step 5), legal-template.update~legal-template.s.open-in-word (step 6), legal-template-suggestion.create~legal-template-suggestion.l.author (step 7), legal-template-field.rename~legal-template-suggestion.l.field (step 11), legal-template-field.delete-placeholder~legal-template-suggestion.l.field (step 13), legal-template-field.delete~legal-template-suggestion.l.field (step 17), legal-template-comment.add~legal-template-comment.l.template (step 19), legal-template-comment.reply~legal-template-comment.l.reply-author (step 20), legal-template.open-in-editor~kind.legal-template-editor.sharepoint (step 23), legal-template-suggestion.accept~legal-template-suggestion.l.field (step 24), legal-template-suggestion.reject~legal-template-suggestion.l.template (step 26), legal-template-version.publish~legal-template.s.open-in-word (step 27), legal-template-version.publish~legal-template-suggestion.l.template (step 27), legal-template.reclaim-into-the-draft~legal-template.s.open-in-word (step 28)

## journey.ana-changes-the-nda-through-its-chat · Ana and Nora change Mutual NDA through its chat while Lena types in the same paragraph, and its chat is deleted and made again

actor: actor.lawyer
goal: change a published template's draft by asking, see who each change belongs to, and keep the version in use until the next Publish

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | chat-thread.template-thread | actor.lawyer (Ana) | lead-in: Mutual NDA is Published at v2, Nora is its Editor and Ben its Commenter | Ana presses Edit with Chat on Mutual NDA's page. The chat Mutual NDA was described in opens (chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside) | none |
| 2 | canvas.open-template | actor.lawyer (Ana's Edit with Chat starts it) | next | Mutual NDA is beside the chat, on its draft | none |
| 3 | legal-template.edit-with-chat | actor.lawyer (Ana) | build | Ana sends "add a field for the pilot end date" | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 4 | legal-template-field.add | actor.lawyer (Ana's ask starts it) | next | the reply reads "Added **[Pilot end date]** in **Term**." and ends "Saved in the draft, not yet published."; the field is in the Fields list, and the Activity reads "added a field" (legal-template.edit-with-chat.r.ask-add-a-field, legal-template.edit-with-chat.r.each-change-is-saved-in-the-draft) | none |
| 5 | legal-template.edit-with-chat | actor.lawyer (Ana) | build | Ana sends "rename Other party to Counterparty" | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 6 | legal-template-field.rename | actor.lawyer (Ana's ask starts it) | next | the reply reads "Renamed [Other party] to [Counterparty] in" the number of places, and every place reads [Counterparty] (legal-template.edit-with-chat.r.ask-rename-a-field) | none |
| 7 | legal-template.edit-with-chat | actor.lawyer (Ana) | build | Ana sends "remove the Purpose field". A needed card asks "What should stand where [Purpose] was?"; she picks Its name as plain text (legal-template.edit-with-chat.r.ask-remove-a-field) | until the card shows; look again every 5 seconds, up to 2 minutes |
| 8 | legal-template-field.delete | actor.lawyer (Ana's answer starts it) | next | Purpose is gone from the Fields list, each of its places reads "Purpose" as plain words, and the Activity reads "deleted a field" (legal-template-field.delete.r.placeholders-turn-back-into-words) | none |
| 9 | legal-template.edit-with-chat | actor.lawyer (Ana) | build | Ana sends "set the jurisdiction to Ireland" | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 10 | legal-template.set-detail | actor.lawyer (Ana's ask starts it) | next | the reply says Jurisdiction is set to Ireland, Details reads Ireland, and the Activity reads "changed Jurisdiction to Ireland" (legal-template.edit-with-chat.r.ask-change-a-detail, legal-template.set-detail.r.a-detail-saves-at-once-and-writes-activity) | none |
| 11 | legal-template.edit-with-chat | actor.lawyer (Ana) | build | Ana sends "use double braces for the placeholders" | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 12 | legal-template.set-placeholder-style | actor.lawyer (Ana's ask starts it) | next | every placeholder reads like {{Counterparty}}, and the Activity reads "changed placeholders to Double braces"; no field changed (legal-template.set-placeholder-style.r.the-style-restyles-every-placeholder) | none |
| 13 | legal-template.edit-with-chat | actor.lawyer (Ana) | build: Clavia is changing Confidentiality | Ana sends "make confidentiality last five years, and make the survival clause match". The working steps start | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 14 | legal-template.update | actor.legal-admin (Lena) | change: a person types in the paragraph Clavia is changing | while the steps still run, Lena, on Mutual NDA's page, types "seven years" into Confidentiality. When the reply comes, Confidentiality reads as Lena wrote it, Survival is changed to match five years, and the reply says "Confidentiality was left as Lena wrote it." (conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph, legal-template.update.r.two-people-in-one-paragraph) | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 15 | legal-template.edit-with-chat | actor.requester (Nora) | build: an Editor asks | Nora, in the same chat, sends "make the notice period 30 days" | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 16 | legal-template-suggestion.create | actor.requester (Nora's ask starts it) | next | the change waits as a suggestion marked "Nora via Clavia", the draft is as it was, and the reply ends "Suggested for Ana to review." (legal-template.edit-with-chat.r.an-editors-ask-lands-as-suggestions, legal-template.edit-with-chat.r.the-ending-of-an-editors-reply) | none |
| 17 | legal-template.edit-with-chat | actor.lawyer (Ben) | refusal: a Commenter | Ben opens the chat. He reads every turn, and the box is closed to typing with "You can comment on this template but not change it."; nothing of his reaches Clavia (legal-template.edit-with-chat.r.a-commenter-reads-and-cannot-send) | none |
| 18 | legal-repository-document.delete | actor.legal-admin (Lena) | change for legal-template.rework-with-chat (from part-6) | Lena deletes "Birch Labs NDA" in the Repository and lets the message go; it is gone for good | none |
| 19 | legal-template.edit-with-chat | actor.lawyer (Ana) | build: a change of scope | Ana sends "add a non-solicitation clause" | none |
| 20 | legal-template.rework-with-chat | actor.lawyer (Ana's ask starts it) | reader | all six steps run on the new clause. The steps list what was read; Birch Labs NDA is not among the signed NDAs read or cited (conv.template-drafting.r.never-reads-what-the-person-cannot-open). A card asks "How long?", twelve months Recommended; Ana takes it. The reply reads "Added **Non-solicitation**," with its new fields and sources, and "Read it before it's published."; the clause sits before governing law; v2 is still the published version (legal-template.rework-with-chat.r.a-change-of-scope-runs-all-six, legal-template.rework-with-chat.r.ask-add-a-clause) | until Clavia's reply ends; look again every 10 seconds, up to 5 minutes |
| 21 | legal-template.edit-with-chat | actor.requester (Nora) | build: an Editor asks for a change of scope | Nora sends "add a clause on returning documents at the end" | none |
| 22 | legal-template.rework-with-chat | actor.requester (Nora's ask starts it) | change for canvas.open-template | all six steps run with Nora's rights: no Repository contract is read, since Nora may not open the Repository (conv.template-drafting.r.clavia-acts-with-the-askers-rights, legal-repository-document.r.only-legal-roles-use-the-repository) | until Clavia's reply ends; look again every 10 seconds, up to 5 minutes |
| 23 | legal-template-suggestion.create | actor.requester (Nora's rework starts it) | next | the new clause waits as Nora's suggestion, marked "Nora via Clavia", counted as hers; the draft is as it was (legal-template-suggestion.create.r.a-change-asked-of-clavia-is-the-editors) | none |
| 24 | chat-thread.remove | actor.lawyer (Ana) | change: the template's chat is deleted (part 1) | Ana picks Delete in the chat's title menu. Nothing asks first; the chat leaves the list and the home screen says it was deleted. Mutual NDA keeps no conversation and its share list is kept (legal-template.r.a-deleted-conversation-clears-the-link) (chat-thread.remove.r.drops-it-and-leaves, chat-thread.template-thread.r.a-template-with-no-conversation-gets-one) | none |
| 25 | chat-thread.template-thread | actor.lawyer (Ana) | build: a new chat for a template that has lost its own | Ana presses Edit with Chat on Mutual NDA again. A new chat named Mutual NDA opens on two turns, "Let's work on the Mutual NDA template." and Clavia's reply "The template is open beside this chat:" with its sections and fields, then "The draft has changes not yet published"; it is shared with Nora and Ben (chat-thread.template-thread.r.a-template-with-no-conversation-gets-one, chat-thread.template-thread.r.the-opening-reply-says-where-the-draft-stands) | until Clavia's reply ends; look again every 5 seconds, up to 1 minute |
| 26 | canvas.open-template | actor.lawyer (Ana's Edit with Chat starts it) | reader | Mutual NDA is beside the new chat, on its draft, with Nora's two suggestions waiting | none |
| 27 | legal-template.restore-a-version | actor.lawyer (Ana) | build | Ana opens v1 from Versions ▸, read only, and presses Restore this version. "v1 is restored into the draft." shows; the draft holds v1's wording and fields, v2 is still the published version, and the Activity reads "restored v1 into the draft" (legal-template.restore-a-version.r.writes-the-version-into-the-draft) | none |
| 28 | legal-template.download | actor.lawyer (Ana) | seen: who gets which version | Ana picks Download in Mutual NDA's row ⋯: "Downloading Mutual NDA.docx", and the file is the draft, with placeholders in double braces. Priya does the same and gets v2. Neither writes an Activity line (legal-template.download.r.who-gets-which-version, legal-template.download.r.a-docx-with-placeholders-in-the-style) | none |

also check: legal-template.edit-with-chat~legal-template.s.open-in-word (step 3), legal-template.set-placeholder-style~legal-template.s.open-in-word (step 12), legal-template.update~legal-template-suggestion.l.template (step 14), legal-template.rework-with-chat~legal-template.s.open-in-word (step 20), legal-template-suggestion.create~legal-template-suggestion.l.template (step 23), legal-template.restore-a-version~legal-template.s.open-in-word (step 27), legal-template.restore-a-version~legal-template-suggestion.l.template (step 27)

## journey.lena-keeps-the-template-library · Lena uploads a scan, a signed copy and a new version of Services MSA, corrects the draft in Word, and publishes it

actor: actor.legal-admin
goal: bring the company's own paper in as templates, correct one in Word, and decide when it is offered

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-template-version.publish | actor.lawyer (Ana) | lead-in; build for legal-template.take-a-new-version-from-a-file | Ana publishes Services MSA's draft. It is Published at v1, and Intake drafts from v1 | none |
| 2 | chat-thread.remove | actor.lawyer (Ana) | change for legal-template.upload (part 1) | Ana deletes, from History, the chat Services MSA was made in. Services MSA keeps no conversation (legal-template.r.a-deleted-conversation-clears-the-link) | none |
| 3 | legal-template.upload | actor.legal-admin (Lena) | reader | Lena opens New Template → Upload templates and adds "Supplier NDA scan.pdf", a PDF of page images; "Halcyon DPA – signed.pdf", a signed copy; and "Services MSA 2026.docx", our blank MSA with its blanks marked. She presses Upload 3 Files: the dialog closes and a new chat opens with "Turn these 3 documents into templates." and the three files as chips. The grouping card shows three templates, one per file, under the names they will be made with; Lena presses Build these. Nothing is asked about the content (legal-template.upload.r.upload-opens-a-chat, legal-template.upload.r.each-file-is-its-own-template-unless-copies, legal-template.upload.r.runs-four-steps-and-asks-nothing-about-content) | until the grouping card shows; look again every 10 seconds, up to 5 minutes |
| 4 | legal-template.take-a-new-version-from-a-file | actor.legal-admin (Lena's Upload starts it) | next: the match | for Services MSA 2026 a needed card asks "You already keep Services MSA. Make a new template, or a new version of Services MSA?", with "A new version of Services MSA" Recommended, since the file is blank. Lena picks it. After the blanks card, the file's wording and fields are in Services MSA's draft; no version is written, Services MSA is still Published at v1 and Intake still drafts from v1; its owner is still Ana and its share list is as it was (legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists, legal-template.take-a-new-version-from-a-file.r.which-option-is-recommended, legal-template.take-a-new-version-from-a-file.r.a-new-version-goes-into-the-draft, legal-template.take-a-new-version-from-a-file.r.the-owner-and-share-list-stay) | until Clavia's reply ends; look again every 10 seconds, up to 5 minutes |
| 5 | legal-template.upload | actor.legal-admin (Lena) | build: the blanks card and the two new templates | the blanks card has one group per template. Halcyon DPA's group offers each deal value as a ticked row; Lena presses Apply, and the card folds to "Applied" with the counts. The reply reads "Made 2 templates; Services MSA is a new version in its draft.", then "Supplier NDA: a scan, read with text recognition. Check the wording." and "Halcyon DPA: filled in. Its names, dates and amounts are suggested as fields.", then Things to look at, with nothing changed; Halcyon DPA's signatures and certificate page are gone. Supplier NDA and Halcyon DPA are Drafts at v1 owned by Lena, shared with no one, and their Activity reads "created the template (uploaded …)" (legal-template.upload.r.file-scan, legal-template.upload.r.file-filled-in-or-signed, legal-template.upload.r.makes-one-draft-per-template, legal-template.upload.r.things-to-look-at, legal-template.upload.r.the-reply-of-upload) | until Clavia's reply ends; look again every 10 seconds, up to 5 minutes |
| 6 | canvas.open-template | actor.legal-admin (Lena's Upload starts it) | next (part 1) | Supplier NDA, the first card, opens beside the chat; Halcyon DPA is a click away on its card; both are highlighted in the Templates list | none |
| 7 | chat-thread.template-thread | actor.legal-admin (Lena) | build: the kept template's chat was deleted | on Services MSA's page Lena presses Edit with Chat. A new chat named Services MSA opens on two turns, with "The draft has changes not yet published"; it is not the deleted chat and not Lena's Upload chat (chat-thread.template-thread.r.a-template-with-no-conversation-gets-one) | until Clavia's reply ends; look again every 5 seconds, up to 1 minute |
| 8 | canvas.open-template | actor.legal-admin (Lena's Edit with Chat starts it) | next | Services MSA is beside the new chat, on its draft | none |
| 9 | legal-template.open-in-editor | actor.legal-admin (Lena) | build | Lena presses Open in Word on Services MSA. The Templates folder is already there, and Services MSA's Word file is made in it from the draft; Word opens in Editing in a new tab. In Word Lena deletes the one [Service credits] blank and types [Governing law] | none |
| 10 | legal-template.open-in-editor | actor.legal-admin (Lena) | twice | Lena presses Open in Word again from another tab. The same file opens: no second folder and no second file (legal-template.open-in-editor.r.a-templates-file-is-made-once) | none |
| 11 | legal-template.reclaim-into-the-draft | timer.editor-idle | the edit comes back | Lena's Word session closes. Her changes are in the draft and no version is made; Last updated moves and no Activity line of its own is written. Under the recommended answer [Governing law] is a placeholder with a new field, and Service credits stays in the Fields list as not in the document yet (legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft, legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word) | the idle length Intake uses after Lena's last change in Word; look again every minute, up to 15 minutes |
| 12 | legal-template.set-placeholder-style | actor.legal-admin (Lena) | build | under the Fields list Lena picks Merge fields. Every placeholder reads like «Governing law», and the Activity reads "changed placeholders to Merge fields" | none |
| 13 | legal-template-version.publish | actor.legal-admin (Lena) | reader | Lena presses Publish. The box says "Publish v2" and names v1; she presses Publish v2. Services MSA is Published at v2, with the uploaded wording and her Word changes; Intake now drafts from v2 (legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use, legal-template.r.drafts-come-from-the-published-version) | none |
| 14 | legal-template-version.publish | actor.legal-admin (Lena) | twice: nothing changed since | Lena presses Publish again. The box says "v2 is published" with no button, and no v3 is made (legal-template-version.publish.r.the-box-says-what-publishing-does) | none |
| 15 | legal-template.update | actor.lawyer (Ben) | refusal: neither the owner nor shared | Ben, a Legal Junior not on Services MSA's share list, opens it: he sees v2 and may use it, and its wording takes no typing from him. Services MSA's draft is unchanged (legal-template.update.r.who-may, legal-template.r.a-published-template-is-seen-by-everyone) | none |

also check: legal-template.upload~legal-template.l.owner (step 3), legal-template.upload~legal-template.l.conversation (step 3), legal-template.take-a-new-version-from-a-file~legal-template.s.open-in-word (step 4), legal-template.open-in-editor~kind.legal-template-editor.sharepoint (step 9), legal-template.reclaim-into-the-draft~legal-template.l.editor-session-users (step 11)

## journey.ben-extracts-an-msa-from-four-signed-contracts · Ben builds an MSA template from four signed contracts while Lena deletes one from the Repository, then sends a signed MSA into Services MSA as its Editor

actor: actor.lawyer
goal: turn the company's signed MSAs into a template, keeping the wording most of them agreed, and offer a later contract to the template's owner without changing it

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-template.share | actor.lawyer (Ana) | lead-in | Ana shares Services MSA, Published at v1, with Ben as Editor | none |
| 2 | legal-repository-document.set-type | actor.lawyer (Ana) | build for legal-template.extract (from part-6) | in the Repository, Ana sets the type of "Orion MSA – signed" to MSA; it was Other | none |
| 3 | legal-repository-document.delete | actor.legal-admin (Lena) | change for legal-template.extract (from part-6) | Ben has the Extract dialog open with five contracts: "Northwind MSA – signed", "Orion MSA – signed" and "Alpen Bank AG MSA 2020" from the Repository, "Orion Amendment No. 1" from DocuSign, and "Kestrel MSA.pdf" from his computer. Lena deletes "Alpen Bank AG MSA 2020" in the Repository and lets the message go | none |
| 4 | legal-template.extract | actor.lawyer (Ben) | reader | Ben presses Continue in Chat: the dialog closes and a chat opens with the contracts as chips. No rule says what Extract does with a Repository contract deleted after it was picked (see the journey writer's notes); the tester records it, and Alpen Bank AG MSA 2020's wording must not be read or quoted. Northwind and Orion are not checked again; Kestrel MSA's signatures are checked and every party signed. The grouping card always shows: "Orion MSA (with Amendment No. 1)" and Northwind make one template, and Kestrel MSA is under Left out, "on the other side's paper", with Use it (legal-template.extract.r.the-grouping-card-is-always-shown, legal-template.extract.r.file-from-the-repository, legal-template.extract.r.file-signed-by-every-party, legal-template.extract.r.file-an-amendment, legal-template.extract.r.file-on-the-other-sides-paper) | until the grouping card shows; look again every 10 seconds, up to 5 minutes |
| 5 | legal-template.extract | actor.lawyer (Ben) | build: Use it, then the questions | Ben presses Use it on Kestrel MSA, which joins the group, as it shares type, language, jurisdiction and side; he presses Build these. The plan message counts the contracts that have each item ("In all 3 contracts", "In 2 of 3"). The card asks "Where the signed versions differ, which wording should Master Services Agreement keep?" with What most of them agreed (Recommended), The most recently signed and Market standard, each with its wording and basis; and the new-or-version question for Services MSA with "A new template, alongside it" Recommended, as always in Extract. Ben takes What most of them agreed and A new template (legal-template.extract.r.same-four-make-one-template, legal-template.extract.r.the-plan-counts-contracts-per-section, legal-template.extract.r.the-wording-options-show-wording-and-basis, legal-template.take-a-new-version-from-a-file.r.which-option-is-recommended) | until the card shows; look again every 10 seconds, up to 5 minutes |
| 6 | legal-template.extract | actor.lawyer (Ben) | build: the blanks card | each row shows the first contract's value and +N where the others differ; Ben presses Apply. The reply reads "Built Master Services Agreement as a draft." and, under "Where the signed versions differed, I kept what most of them agreed:", a liability cap of 12 months of fees from 2 of 3 contracts, with Kestrel MSA's 24 months named: Orion's 12 months is the amendment's, read with its contract. Signatures, certificate pages and envelope ids are gone. Master Services Agreement is a Draft at v1 owned by Ben, shared with no one, with square brackets; its Activity reads "created the template (built from 3 signed contracts)" (legal-template.extract.r.a-blanks-row-shows-the-first-contracts-value, legal-template.extract.r.wording-per-clause-and-what-is-removed, legal-template.extract.r.makes-one-draft-per-group, legal-template.extract.r.the-reply-of-extract) | until Clavia's reply ends; look again every 10 seconds, up to 5 minutes |
| 7 | canvas.open-template | actor.lawyer (Ben's Extract starts it) | next (part 1) | Master Services Agreement opens beside the chat, on its draft | none |
| 8 | legal-template-version.publish | actor.lawyer (Ana) | build for legal-template.take-a-new-version-from-a-file | Ana publishes Services MSA's draft as v2 | none |
| 9 | legal-template.extract | actor.lawyer (Ben) | change for legal-template.take-a-new-version-from-a-file | Ben extracts again, from one file, "Northwind MSA 2026 – signed.pdf" from his computer. Every party signed it; the grouping card shows one template with nothing left out, and no wording question is asked. The new-or-version question for Services MSA comes, "A new template, alongside it" Recommended; Ben picks "A new version of Services MSA" (legal-template.extract.r.case-one-signed-contract) | until the card shows; look again every 10 seconds, up to 5 minutes |
| 10 | legal-template.take-a-new-version-from-a-file | actor.lawyer (Ben's Extract starts it) | reader: an Editor's new version | Ben is an Editor of Services MSA, so the check passes; after the blanks card Services MSA's draft is as it was, and v2 is still the one Intake uses (legal-template.take-a-new-version-from-a-file.r.the-permission-check, legal-template.take-a-new-version-from-a-file.r.an-editors-new-version-lands-as-suggestions) | until Clavia's reply ends; look again every 10 seconds, up to 5 minutes |
| 11 | legal-template-suggestion.create | actor.lawyer (Ben's new version starts it) | next | each change the file makes waits on Services MSA as Ben's suggestion, with "Ben suggested a change" lines in its Activity | none |
| 12 | legal-template.extract | actor.lawyer (Raj) | build: someone who may not edit it | Raj, not on Services MSA's share list, extracts from the same file and picks "A new version of Services MSA" | until the card shows; look again every 10 seconds, up to 5 minutes |
| 13 | legal-template.take-a-new-version-from-a-file | actor.lawyer (Raj's Extract starts it) | refusal: not the owner, a Legal Admin or an Editor | nothing of Services MSA changes. A needed card says "You can't edit Services MSA. Ask Ana to add you as an Editor, or make this a new template instead." with Make a new template and Stop here; Raj picks Stop here and the chat says "Nothing was made for Services MSA." Services MSA's draft, its waiting suggestions and the Templates list are as they were (legal-template.take-a-new-version-from-a-file.r.the-permission-check, legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template) | until Clavia's reply ends; look again every 10 seconds, up to 2 minutes |
| 14 | legal-template-suggestion.accept | actor.lawyer (Ana) | seen: the owner takes the Editor's version | Ana accepts Ben's suggestions on Services MSA. They are in the draft, the Activity names Ana and Ben for each, and v2 is still the published version until she publishes | none |

also check: legal-template.extract~legal-template.l.owner (step 6), legal-template.extract~legal-template.l.conversation (step 6), legal-template-suggestion.create~legal-template-suggestion.l.field (step 11), legal-template-suggestion.accept~legal-template-suggestion.l.template (step 14)

## journey.a-template-downloads-when-no-word-is-connected · Lena's Open in Word downloads the template when the company has no SharePoint connection

actor: actor.legal-admin
goal: get a template's Word file in a company that has not connected SharePoint

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-template.open-in-editor | actor.legal-admin (Lena) | lead-in: a workspace with no SharePoint connection | Lena presses Open in Word on Supplier NDA. No Templates folder and no Word file are made, and no Word tab opens (legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download) | none |
| 2 | legal-template.download | actor.legal-admin (Lena's Open in Word starts it) | next | "Downloading Supplier NDA.docx" shows, and the file is Supplier NDA's draft, since Lena is a Legal Admin, with its placeholders in its style; nothing is stored (legal-template.download.r.who-gets-which-version, legal-template.download.r.a-docx-with-placeholders-in-the-style) | none |

## The Repository stories (part-6-vault)

Three stories for the Repository, which replaces the Vault. The first follows the main flow across
every part, from an ask in the chat to a signed DocuSign envelope that lands in the Repository once.
The second is a lawyer's own work in the Repository; the third is the admin's, beside the retention
erase. Today in these stories is Friday 13 Nov 2026.

A step that rests on a rule still waiting on an open question says so, and names the question: a
proof written from it tests the recommended answer, not a decided one.

The people and records in them are made up:
- Ana (Legal Senior) owns the documents she uploads, and, as RQ-1101's assignee, the documents
  signed from it; she is their Editor (legal-repository-document.r.viewer-and-editor). In these three
  stories Ben and Lena are Legal Admins, so they see and may edit every document. Nora is Non-Legal: she does not see the Repository at all, so she starts no Repository
  step (legal-repository-document.r.only-legal-roles-use-the-repository).
- RQ-1101 is Nora's request for an MSA with Kestrel Freight. Its MSA goes out in DocuSign envelope
  E-201 and its DPA in envelope E-202. No action page of this book sends an envelope, so the story
  says when they went. DocuSign tells the app an envelope is complete by a Connect event, and the
  status fetch every 20 minutes catches one that was missed (legal-repository-import.r.signed-documents-are-fetched-like-intake).
  C4 is a contract opened from RQ-1101 on Kestrel's markup; its review pinned the version of Vendor
  MSA live that morning.
- Envelope E-305 is sent from another request for "Northwind NDA".
- Before the second story the Repository already holds "Birch Labs NDA" (Birch Labs, Mutual NDA) and
  "Alpen Bank AG MSA 2020" (Alpen Bank AG), added last week.

## journey.kestrel-msa-from-ask-to-repository · Nora asks for an MSA through Clavia, and the signed MSA lands in the Repository once

actor: actor.lawyer
goal: take Nora's ask for a Kestrel Freight MSA through drafting, review and DocuSign, and keep the signed documents in the Repository, once each and under the right names

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-template.update | actor.legal-admin (Lena) | lead-in (part 3): the template the MSA is drafted from | Lena changes the Liability paragraph of the Services MSA template. The change goes into its draft, and Services MSA stays Published at the version in use (legal-template.update.r.the-owner-and-legal-admins-type-straight-in, legal-template.r.every-change-goes-into-the-draft) | none |
| 2 | chat-thread.ask | actor.requester (Nora) | lead-in (part 1): the ask | Nora picks Submit with AI on the Intake list and writes "I need an MSA with Kestrel Freight Limited, on our paper, for a freight services deal". Her message goes on the end and a reply starts under it (chat-thread.ask.r.appends-and-runs) | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 3 | legal-request.legal-intake-update-draft | actor.clavia (Nora's chat) | build (part 4) | the draft's card beside the chat shows the counterparty Kestrel Freight Limited and whose paper (ours), and a title made from what the turn learned. RQ-1101 has no number yet | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 4 | legal-intake-settings.legal-intake-create-request | actor.clavia (Nora's chat) | build (part 9) | Nora writes "send it to legal". The chat shows RQ-1101, the number the run stored. RQ-1101 is on the Intake list, New, with its two opening lines on its thread (legal-intake-settings.legal-intake-create-request.r.the-conversation-submits-through-this-run, legal-intake-settings.legal-intake-create-request.r.writes-two-lines) | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 5 | legal-document.add | actor.lawyer (Ana) | build (part 4) | Ana uploads `kestrel_msa.docx`, drafted from Services MSA's published version, then `Kestrel DPA.docx`. Two documents, kestrel_msa and Kestrel DPA, are on RQ-1101 at version 1, and two Version lines are on its thread | none |
| 6 | obj-lb-playbook-clause.edit | actor.lawyer (Ana) | lead-in (part 2): C4's review pinned Vendor MSA | on her published playbook Vendor MSA, Ana changes Liability's Starting Position to "Cap at 18 months' fees" | none |
| 7 | obj-lb-playbook-version.lb-playbook-publish | actor.lawyer (Ana) | change in part 2 before part 7 reads it | Ana presses Publish Changes. Vendor MSA is live at its next version, and C4's review still grades Liability against the version it pinned (obj-lb-playbook-version.lb-playbook-publish.r.reviews-already-started-keep-their-version) | none |
| 8 | obj-lb-contract-review-clause.accept-all | actor.lawyer (Ana) | build (part 7) | on C4's Review screen Ana presses Accept all. Every open change is in the text, and one history row is written for each change | none |
| 9 | obj-lb-document-version.finish-review | actor.lawyer (Ana) | reader (part 7) | Ana presses Finish review. The reviewed text is a new version of C4's document, one above the newest, and no earlier version changed (obj-lb-document-version.finish-review.r.finish-saves-a-new-version; waits on q.obj-lb-contract-review-clause-where-redline-work-is-saved). Ana then sends kestrel_msa out in envelope E-201 and Kestrel DPA in envelope E-202 | none |
| 10 | legal-document.update | actor.lawyer (Ana) | build for legal-repository-import.add-signed-in-clavia: a rename while the envelope is out | Ana renames kestrel_msa to Kestrel Freight MSA. Only its title changes; its versions and the envelope do not (legal-document.update.r.a-title-rename-writes-one-field) | none |
| 11 | legal-document.delete | actor.legal-admin (Ben) | change for legal-repository-import.add-signed-in-clavia: a request document goes before its envelope completes | Ben picks Delete on Kestrel DPA. The question says first that it is out for signature, and he confirms. Kestrel DPA and every version of it leave RQ-1101; the rest of RQ-1101 stays (legal-document.delete.r.a-document-out-for-signature-or-signed-warns-first) | none |
| 12 | legal-repository-import.add-signed-in-clavia | actor.docusign-connect | reader (part 6) | the Kestrel signers sign both envelopes. DocuSign's Connect event for E-201 brings in one import, source Clavia, named "Kestrel Freight MSA", the request document's name now; it does not name RQ-1101, and no Legal user's list shows an In process row for it (legal-repository-import.add-signed-in-clavia.r.a-signed-fetch-starts-the-checks, legal-repository-import.r.a-clavia-import-shows-no-in-process-row). Waits on q.legal-repository-import-clavia-request-gone: E-202, whose request document Ben deleted, is not fetched, and nothing of it lands (legal-repository-import.add-signed-in-clavia.r.the-request-document-is-gone) | 1 minute after the last signature; look again every 30 seconds, up to 5 minutes |
| 13 | legal-repository-import.check | actor.docusign-connect (the event starts it) | next step | the import runs Reading files, Recognising text in scans, Checking for duplicates, Matching type and counterparty and Extracting fields; Checking signatures is skipped, since DocuSign's completion is the proof (legal-repository-import.check.r.a-clavia-file-skips-the-signature-check). It passes | until the import is Added; look again every 30 seconds, up to 10 minutes |
| 14 | legal-repository-document.add | actor.docusign-connect (the check starts it) | build for legal-repository-document.delete | "Kestrel Freight MSA" is made: Source Clavia, Type MSA, and the counterparty read as "Kestrel Freight Ltd." is kept as read, not matched to the "Kestrel Freight Limited" on RQ-1101 (legal-repository-document.r.read-counterparty-names-are-kept-as-read, legal-repository-document.add.r.read-names-are-stored-on-the-document). Ana's and Ben's lists both show it | none |
| 15 | legal-repository-import.add-signed-in-clavia | actor.docusign-connect | twice: an event and a fetch for one envelope | DocuSign sends E-201's Connect event a second time within a second, and the next status fetch, which runs every 20 minutes, also reports E-201 signed. No import and no document is made: the list shows "Kestrel Freight MSA" once, with no "(1)" (legal-repository-import.add-signed-in-clavia.r.each-envelope-lands-once) | 1 minute after the second event, then until the next 20-minute fetch has run; look again every 5 minutes, up to 25 minutes |
| 16 | legal-repository-document.delete | actor.lawyer (Ana) | reader: a delete, undone | the company keeps a signed MSA with DocuSign's certificate, so Ana means to replace the Clavia copy with the combined PDF. She picks Delete in Kestrel Freight MSA's row menu. The dialog reads "Delete “Kestrel Freight MSA”?" and "It is removed from the repository for everyone." She presses Delete; the row leaves her list and "Kestrel Freight MSA deleted." shows with Undo. She presses Undo: the row is back in its place with its custom fields, file and Last updated as before (legal-repository-document.delete.r.the-row-goes-and-undo-shows). Whether Ben, whose list was open, ever saw it go was settled by q.legal-repository-document-delete-when-the-browser-is-cut-off (dec.2026-11-15.a-cut-off-browser-still-deletes-on-the-servers-own-timer) (legal-repository-document.delete.r.when-the-delete-is-made) | none |
| 17 | legal-repository-document.delete | actor.lawyer (Ana) | the delete again, for good | Ana deletes Kestrel Freight MSA again and lets the message go. The document, its custom fields, its import and its file are gone for good. Ben reloads: the row is not there, and Kestrel Freight Ltd. has left the Counterparty chip, since no other document holds it. Ben's saved link to Kestrel Freight MSA opens it as deleted (legal-repository-document.delete.r.gone-for-good-once-the-message-goes, legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file) | none |
| 18 | legal-repository-import.add-signed-in-clavia | actor.docusign-connect | reader: a fetch after the delete | waits on q.legal-repository-import-clavia-after-delete. The next fetch, 20 minutes on at most, does not fetch E-201's document again, and nothing comes back: the list has no Kestrel Freight MSA from Clavia (legal-repository-import.add-signed-in-clavia.r.a-retry-after-a-delete) | until the next 20-minute fetch has run; look again every 5 minutes, up to 25 minutes |
| 19 | legal-repository-import.add-from-device | actor.lawyer (Ana) | build: the signed copies, by hand | Ana picks Upload, then Upload Files, and chooses `Kestrel Freight MSA signed.pdf`, DocuSign's copy with its certificate, and `Kestrel DPA.pdf`, the DPA Kestrel signed. the corner card reads "Uploading 2 files", and neither Ana's list nor anyone else's shows a row for them until each is added (legal-repository-import.r.a-file-in-process-shows-in-no-row) | none |
| 20 | legal-repository-import.check | actor.lawyer (Ana's upload starts it) | next step | each line moves through the six steps; Checking signatures finds every party's signature, and both pass | until both lines read Added; look again every 10 seconds, up to 5 minutes |
| 21 | legal-repository-document.add | actor.lawyer (the check starts it) | seen: the documents under their own names | "Kestrel Freight MSA signed" (Kestrel Freight Limited, MSA) and "Kestrel DPA" (counterparty read as "Kestrel Logistics B.V.", DPA) are made, Source Device upload, with no number, as nothing with the same name, counterparty and type is there. Read back: the list shows both, and no "Kestrel Freight MSA" from Clavia; the Counterparty chip offers Kestrel Freight Limited and Kestrel Logistics B.V., each counting 1, as read | none |

## journey.ana-fills-and-corrects-the-repository · Ana brings signed files in, corrects what the AI read, and loses one to Ben's delete while it is open

actor: actor.lawyer
goal: get the company's signed documents into the Repository, correct their fields, find and download them, and see a colleague's delete land on her open page

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-repository-import.add-from-device | actor.lawyer (Ana) | lead-in; build for legal-repository-import.check | Ana's list is sorted by End date. She picks Upload, then Upload Files, and chooses `Orbit SOW.pdf` (signed by both sides), `Orbit SOW draft.docx` (no signatures), `Birch Labs NDA.pdf` (signed) and `Acme MSA scan.pdf` (a 40-page signed scan). No message shows. The card appears at once in the bottom-right corner of the list, "Uploading 4 files", with Cancel, the round × in its corner, "Less than a minute left", a bar and "Reading files" with Show progress; the list goes back to newest first, with no row for the four files yet. Upload is now off for her. Ben, with the list open, sees none of them either (legal-repository-import.r.choosing-files-shows-the-card-at-once, legal-repository-import.r.progress-is-one-card-per-batch, legal-repository-import.r.a-file-in-process-shows-in-no-row, legal-repository-import.add-from-device.r.a-second-upload-while-one-runs) | none |
| 2 | legal-repository-import.check | actor.lawyer (Ana's upload starts it) | next step | the card shows one step at a time, up to "Extracting fields"; Ana presses Show progress once, and Upload details lists the four files still being checked, each with a spinner, then she closes it. `Orbit SOW draft.docx` is refused at Checking signatures, as not signed by all parties, and nothing offers to add it anyway (legal-repository-import.check.r.not-signed-by-all-is-not-added, legal-repository-import.check.r.no-one-overrides-a-refusal). Waits on q.legal-repository-import-a-step-fails: text recognition does not answer for `Acme MSA scan.pdf`, twice, so it could not be read, and nothing of it is kept on the server (legal-repository-import.check.r.a-step-that-fails). Each file that passes is added as it passes, while the rest are still checked (legal-repository-import.r.passed-files-are-added-together-at-the-end) | until the card reads Processing completed; look again every 10 seconds, up to 5 minutes |
| 3 | legal-repository-document.add | actor.lawyer (the check starts it) | build; seen: the finished card and Upload details | "Orbit SOW" (Orbit Ltd, SoW, Device upload) and "Birch Labs NDA (1)", the second Birch Labs file numbered as a duplicate, are added as each passes, behind the scenes, and show in the list together when the upload ends (legal-repository-document.add.r.a-duplicate-is-added-with-a-number, legal-repository-import.r.passed-files-are-added-together-at-the-end). The card reads "Processing completed" and "2 of 4 files added · 2 failed", with a warning mark, View details and Close (legal-repository-import.r.the-finished-card). Ana presses View details: a centred window over a dimmed page reads "Upload details" and "2 of 4 files could not be added.", with "Not signed by all parties · 1 document failed" and "Could not be read · 1 document failed", both folded; neither heading has Retry; Retry in the footer is on, and pointing at it says "Documents with signing errors cannot be retried. Re-upload with all signs." (legal-repository-import.r.the-failed-files-summary-words, legal-repository-import.retry.r.no-retry-for-a-file-not-signed). She presses Escape: nothing happens (legal-repository-import.r.upload-details-closes-only-by-close-or-retry-all) | none |
| 4 | legal-repository-import.retry | actor.lawyer (Ana) | the unreadable file, tried again in the window | Ana opens Could not be read and clicks the muted retry icon at the end of `Acme MSA scan.pdf`'s row. A short spinner shows on the row; the window stays open. The browser sends the copy of `Acme MSA scan.pdf` it still holds, as a batch of its own, from the first step (legal-repository-import.retry.r.one-file-in-the-window, legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start, legal-repository-import.r.where-a-not-added-line-is-held). Waits on q.legal-repository-import-where-a-not-added-line-is-held for where the browser holds the file | none |
| 5 | legal-repository-import.check | actor.lawyer (Ana's retry starts it) | next step: every check again | the retried scan runs all six steps from the first, Checking signatures included, and passes this time; no row shows for it in the list until it is added, since its result shows on its row (legal-repository-import.check.r.a-retry-is-checked-in-full, legal-repository-import.r.a-retried-file-shows-no-in-process-row) | until the scan's row shows its result; look again every 10 seconds, up to 5 minutes |
| 6 | legal-repository-document.add | actor.lawyer (the check starts it) | seen: the result in the window and on the card | "Acme MSA scan" is added (Acme Corp, MSA, Device upload) and shows in Ana's list. Its row in Upload details shows a tick, "Added", with no retry icon; the footer's Retry is off now. The subtitle reads "1 of 4 files could not be added." and the card behind reads "3 of 4 files added · 1 failed"; no message shows (legal-repository-import.retry.r.the-summary-follows-the-retries, legal-repository-import.retry.r.a-second-press-starts-nothing). Ana presses Close: the window closes and the card stays. She presses Close on the card: it goes, and `Orbit SOW draft.docx` is dropped, nothing of it kept (legal-repository-import.r.a-file-not-added-keeps-nothing) | none |
| 7 | legal-repository-import.add-from-connection | actor.lawyer (Ana) | build while the list is filtered | Ana's list is filtered to Status Expired, and Upload is on again. She picks Upload, then SharePoint; Microsoft's picker opens already signed in as the company account, with no sign-in step. She picks the folder Signed 2026, holding `Alpen Bank AG MSA.pdf`, `Alpen Bank AG DPA.docx` and `budget.xlsx`, and confirms. The card reads "Importing 2 files from SharePoint" and warns that the remaining files were skipped because they were not PDF, DOC or DOCX, and her filtered list shows no row for the two files (legal-repository-import.add-from-connection.r.what-a-folders-other-files-show, legal-repository-import.r.a-file-in-process-shows-in-no-row) | none |
| 8 | legal-repository-import.check | actor.lawyer (Ana's pick starts it) | next step | both files move through the six steps and pass. While they are checked the Status chip's counts do not change (legal-repository-import.r.a-file-in-process-shows-in-no-row) | until the card reads Processing completed; look again every 10 seconds, up to 5 minutes |
| 9 | legal-repository-document.add | actor.lawyer (the check starts it) | seen: an upload finishes under a filter | "Alpen Bank AG MSA" (End date 31 Dec 2027) and "Alpen Bank AG DPA" (no End date; the type matcher was under 50% sure, so Type Other) are added, Source SharePoint. Neither is Expired, so neither shows in Ana's filtered list; the Status chip now counts 2 more Active, and the card reads "All 2 files added" with a tick and no View details (legal-repository-import.r.passed-files-are-added-together-at-the-end, legal-repository-import.r.the-finished-card) | none |
| 10 | legal-repository-document.set-type | actor.lawyer (Ana) | build: fix a type | Ana presses All to clear the filters and opens Alpen Bank AG DPA. Type reads Other, never blank. Its dropdown offers the seven types and Other; she picks DPA. It saves at once, "Type set to DPA by Ana" shows, and Last updated moves (legal-repository-document.set-type.r.a-picked-type-is-saved, legal-repository-document.r.a-field-dropdown-saves-at-once) | none |
| 11 | legal-repository-field.edit | actor.lawyer (Ana) | build: fix a custom field | on Orbit SOW, Ana clicks Notice period's value, 30 days, types 60 days and presses Save. "Notice period updated." shows and Last updated moves. Waits on q.legal-repository-field-how-close-an-edit-is: clicking Notice period still highlights the passage it was read from only if 60 days counts as close to 30 days (legal-repository-field.r.an-edited-value-highlights-only-while-close) | none |
| 12 | legal-repository-field.edit | actor.lawyer (Ana) | build: Renewal is only a custom field | Orbit SOW has End date 30 Jun 2026, so it reads Expired; its custom fields hold Renewal, "renews for 12 months unless notice is given", as read. Ana clicks its value, types "renews for 24 months unless notice is given" and presses Save. "Renewal updated." shows and Last updated moves. It still reads Expired, End date still 30 Jun 2026, and no Last renewal line shows (dec.2026-11-18.renewal-is-only-a-custom-field, legal-repository-document.r.status-is-worked-out-when-read) | none |
| 13 | legal-repository-document.set-end-date | actor.lawyer (Ana) | build: Today saves today | Birch Labs NDA (1) was read as ending 31 Dec 2027; Kestrel's notice ends it today, so Ana opens the End date calendar and clicks Today. The calendar closes and 13 Nov 2026 is saved as the End date, as Intake's date picker does. It still reads Active today and will read Expired from tomorrow (legal-repository-document.set-end-date.r.today-saves-today-as-intake-does, legal-repository-document.r.expired-from-the-day-after-the-end-date) | none |
| 14 | legal-repository-document.set-counterparty | actor.lawyer (Ana) | build: correct one counterparty name | on Alpen Bank AG DPA, Ana clicks its counterparty name, Alpen Bank AG, changes it to "Alpen Bank" in the box that opens and presses Enter. No list of names is offered while she types. The box closes, "Counterparty set to Alpen Bank by Ana Silva." shows, the page reads "Alpen Bank · Active" and Last updated moves (legal-repository-document.set-counterparty.r.a-saved-name-replaces-that-name) | none |
| 15 | legal-repository-document.set-counterparty | actor.lawyer (Ana) | build: the one counterparty, taken off then set again | on Orbit SOW, which holds Orbit Ltd, Counterparty shows Orbit Ltd with its × and no "Add counterparty" (legal-repository-document.set-counterparty.r.no-second-name-is-added-by-hand). Ana presses the × beside Orbit Ltd; Orbit SOW holds no name, "Counterparty cleared." shows, and Counterparty reads the greyed "Set", the full word, at the width of an empty End date (legal-repository-document.set-counterparty.r.the-cross-removes-that-name). She clicks "Set", types "  Orbit Ltd " and presses Save; "Counterparty set to Orbit Ltd." shows and Orbit SOW holds Orbit Ltd again, with still no "Add counterparty" (legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set) | none |
| 16 | legal-repository-document.set-terminated | actor.lawyer (Ana) | build | Ana picks Terminated in Birch Labs NDA (1)'s Status. Its page reads "Terminated", and the list shows it Terminated (legal-repository-document.set-terminated.r.terminated-ends-it-that-day) | none |
| 17 | legal-repository-document.set-terminated | actor.lawyer (Ana) | undo | Ana picks the other choice in Status. The termination date is cleared, it reads Active again (its End date is today), and Last updated moves (legal-repository-document.set-terminated.r.undo-clears-the-date) | none |
| 18 | legal-repository-document.download | actor.lawyer (Ana) | seen: one file out | Ana picks Download in Orbit SOW's row menu. "Downloading `Orbit SOW.pdf`" shows, the saved file is the PDF exactly as it came in, and Last updated does not move (legal-repository-document.download.r.the-stored-file-under-the-documents-name) | none |
| 19 | legal-repository-document.download-group | actor.lawyer (Ana) | seen: a group out | Ana groups the list by Counterparty and picks Download ZIP in the Alpen Bank AG group's menu. "Downloading 2 documents from Alpen Bank AG as one .zip file" shows, and `Alpen Bank AG.zip` holds `Alpen Bank AG MSA.pdf` and `Alpen Bank AG MSA 2020.pdf`; Alpen Bank AG DPA, whose counterparty is now Alpen Bank, is in a group of its own and not in the .zip (legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered, legal-repository-document.download-group.r.files-in-the-zip-are-named-apart) | none |
| 20 | legal-repository-document.share | actor.lawyer (Ana) | build: the owner shares a document | Ana uploaded Orbit SOW, so she owns it. She picks Share in its row menu. "Share “Orbit SOW”" opens, as Playbook Share does, with "People with access (1)": Ana Silva, you, Owner. She picks Meera in Invite people; the invite step shows Meera's chip and "Viewer", and she presses Invite. The list reads "People with access (2)" with Meera Shah, Viewer. Read back: Meera opens the Repository and sees Orbit SOW, with no Share and no Delete in its row menu, and its Document Fields do not open for her (legal-repository-document.share.r.invite-adds-viewers, legal-repository-document.r.viewer-and-editor) | none |
| 21 | legal-repository-document.share | actor.lawyer (Ana) | change: a Viewer removed | Ana opens Share on Orbit SOW again, opens Meera's "Viewer" button and picks Remove access; her own Owner row has none. Read back: Meera reloads and no longer sees Orbit SOW (legal-repository-document.share.r.remove-access-takes-a-viewer-off) | none |
| 22 | legal-repository-document.delete | actor.legal-admin (Ben) | change for legal-repository-import.check, while Ana has the page open | Ana has Orbit SOW open on its details page. Ben picks Delete in its row menu on his list, presses Delete in the dialog and lets "Orbit SOW deleted." go. Orbit SOW, its custom fields, its import and its file are gone for good (legal-repository-document.delete.r.gone-for-good-once-the-message-goes) | none |
| 23 | legal-repository-document.set-end-date | actor.lawyer (Ana) | seen: a save on a page that is out of date | on her still-open page Ana picks 30 Jun 2027 in the End date calendar. It is refused with "This document was deleted.", nothing is stored, and her page shows Orbit SOW as deleted with "← Repository" (legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends) | none |
| 24 | legal-repository-import.add-from-device | actor.lawyer (Ana) | build: the same file again | Ana uploads `Orbit SOW.pdf` again. The corner card reads "Uploading 1 file", and no row shows for it until it passes | none |
| 25 | legal-repository-import.check | actor.lawyer (Ana's upload starts it) | reader: after the delete | the file passes the six steps. Checking for duplicates does not count the deleted Orbit SOW (legal-repository-import.check.k.deleted-link) | until the line reads Added; look again every 10 seconds, up to 5 minutes |
| 26 | legal-repository-document.add | actor.lawyer (the check starts it) | next step | the document is "Orbit SOW" with no number, counterparty Orbit Ltd, as read, Notice period and Renewal back to what the file says (legal-repository-document.add.x.the-first-copy-is-gone). Read back: Ben reloads his list and sees one Orbit SOW | none |

## journey.lena-and-the-retention-erase · Lena brings old agreements in while the retention erase runs at night

actor: actor.legal-admin
goal: load the company's old signed agreements, keep what is still in force, and see the erase take only what is 7 years past its end, never sooner than 24 hours after it became due

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-repository-import.add-from-device | actor.legal-admin (Lena) | lead-in; build for legal-repository-document.erase-after-retention | at 10:00 on 13 Nov Lena uploads five old signed files: `Birch Labs NDA 2016.pdf` (End date 30 Jun 2017), `Orbit MSA 2015.pdf` (31 Mar 2018), `Alpen Bank AG NDA 2014.pdf` (31 Dec 2016; it says it renews by itself each year), `Acme MSA 2012.pdf` (31 Dec 2013) and `Orion SOW 2016.pdf` (30 Sep 2017). the corner card reads "Uploading 5 files", and her list shows no row for them until each is added | none |
| 2 | legal-repository-import.check | actor.legal-admin (Lena's upload starts it) | next step: old files are added with no warning | all five pass the six steps, and the card reads "All 5 files added". All five are already 7 years past their end, yet nothing on the card says so: the upload's 7-year warning was dropped (dec.2026-11-15.upload-in-the-corner-with-upload-details), and they wait 24 hours for the erase (legal-repository-document.r.a-newly-due-document-waits-a-day) | until the card reads Processing completed; look again every 10 seconds, up to 5 minutes |
| 3 | legal-repository-document.add | actor.legal-admin (the check starts it) | build | five documents are added, Created on 13 Nov 2026 10:00. All five read Expired, Alpen Bank AG NDA 2014 too though it renews by itself: its Renewal is only a custom field, and its 7 years count from 1 Jan 2017 like the others (dec.2026-11-18.seven-years-from-the-end-date-for-every-document). None of them may be erased before 14 Nov 10:00 (legal-repository-document.r.a-newly-due-document-waits-a-day) | none |
| 4 | legal-repository-document.set-end-date | actor.legal-admin (Lena) | out of retention: the End date is cleared | Orbit MSA 2015 has no end of its own (it runs until terminated); its End date was read from a notice period. Lena opens its End date calendar and clicks Clear. The End date is blank, it reads Active, it shows under No end date of its own, and no warning shows (legal-repository-document.set-end-date.r.clear-empties-the-end-date) | none |
| 5 | legal-repository-document.set-terminated | actor.legal-admin (Lena) | a document that renews by itself is kept by hand | Alpen Bank AG NDA 2014 still renews each year, but it reads Expired and is past its 7 years. Lena picks Active in its Status. It reads Active, set by hand, and the erase keeps it while it stays so (legal-repository-document.r.a-hand-set-active-and-the-seven-years) | none |
| 6 | legal-repository-document.set-terminated | actor.legal-admin (Ben) | a termination after the End date keeps the clock | Ben picks Terminated on Orion SOW 2016, whose End date was 30 Sep 2017. It reads "Terminated", but its 7 years still count from 1 Oct 2017, the day it expired, so it stays due and may still be erased from 14 Nov 10:00 (legal-repository-document.r.the-seven-years-start-at-the-documents-end) | none |
| 7 | legal-repository-document.delete | actor.legal-admin (Lena) | a document waiting for the erase is deleted first | Lena deletes Acme MSA 2012 and lets the message go. It is gone at once with its custom fields, its import and its file (legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file) | none |
| 8 | legal-repository-field.edit | actor.legal-admin (Ben) | build for legal-repository-document.erase-after-retention | Ben opens Birch Labs NDA 2016 and corrects Governing law from England to England and Wales. "Governing law updated." shows and Last updated moves to today. He leaves the page open | none |
| 9 | legal-repository-import.add-signed-in-clavia | actor.docusign-connect | change for legal-repository-document.erase-after-retention | envelope E-305 completes and its Connect event arrives. One import, "Northwind NDA", source Clavia, is made; no list shows an In process row for it | 1 minute after the last signature; look again every 30 seconds, up to 5 minutes |
| 10 | legal-repository-import.check | actor.docusign-connect (the event starts it) | next step | the import passes, with Checking signatures skipped (legal-repository-import.check.r.a-clavia-file-skips-the-signature-check) | until it is Added; look again every 30 seconds, up to 10 minutes |
| 11 | legal-repository-document.add | actor.docusign-connect (the check starts it) | build | "Northwind NDA" is on every Legal user's list: Source Clavia, Active, End date 30 Nov 2028 | none |
| 12 | legal-repository-document.erase-after-retention | actor.repository-retention-timer | reader: the first night, inside the 24 hours | waits on q.legal-repository-document-erase-how-often (once a day, at night). The run on the night of 13 Nov erases nothing and writes nothing: Birch Labs NDA 2016 and Orion SOW 2016 are past their 7 years, but their erase-not-before time, 14 Nov 10:00, has not come; the other three are not past their 7 years. Read back on the morning of 14 Nov: all five still on the list, Ben's Governing law edit with them (legal-repository-document.erase-after-retention.r.a-newly-due-document-waits-a-day) | the night of 13 Nov 2026; look again on the morning of 14 Nov |
| 13 | legal-repository-document.set-end-date | actor.legal-admin (Ben) | a hand edit into retention, cancelled | at 09:00 on 14 Nov Ben means to pick 31 Dec 2028 for Northwind NDA and picks 31 Dec 2017 by mistake. Before anything is saved the erase warning dialog says the document will be erased in 24 hours; he presses Cancel, and the End date stays 30 Nov 2028 (legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first) | none |
| 14 | legal-repository-document.set-end-date | actor.legal-admin (Lena) | a hand edit into retention, confirmed | at 11:00 on 14 Nov Lena learns Orbit MSA 2015 did end on 31 Mar 2018 and picks that day in its End date calendar. Its 7 years now count from the new expiry, 1 Apr 2018, so they have passed: the erase warning dialog says it will be erased in 24 hours; she confirms. It reads Expired, and it may not be erased before 15 Nov 11:00 (legal-repository-document.r.an-end-date-change-reworks-the-clock, legal-repository-document.r.a-newly-due-document-waits-a-day) | none |
| 15 | legal-repository-document.erase-after-retention | actor.repository-retention-timer | twice: once the upload's 24 hours are over | the run on the night of 14 Nov erases Birch Labs NDA 2016 (Ben's edit does not save it) and Orion SOW 2016 (terminated, clock kept), each with its custom fields, its import and its file, and writes no history, audit, log or activity row. It keeps Orbit MSA 2015 (not before 15 Nov 11:00), Alpen Bank AG NDA 2014 (Active by hand) and Northwind NDA, and finds nothing of Acme MSA 2012. Read back on 15 Nov: a search for either erased name finds nothing, and their counterparty names went with them, kept nowhere else (legal-repository-document.erase-after-retention.r.erases-what-is-past-retention, legal-repository-document.erase-after-retention.r.what-trace-an-erase-leaves). The erase of each stored file waits on q.legal-repository-document-where-files-are-stored | the night of 14 Nov 2026; look again on the morning of 15 Nov |
| 16 | legal-repository-field.edit | actor.legal-admin (Ben) | seen: an erased document on a page left open | on 15 Nov Ben, on the Birch Labs NDA 2016 page he left open, changes Notice period and presses Save. The save is refused, nothing is kept, and his page shows the document as deleted (legal-repository-field.edit.r.a-save-on-a-document-that-is-gone, legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends) | none |
| 17 | legal-repository-document.erase-after-retention | actor.repository-retention-timer | a third night: after an edit's 24 hours | the run on the night of 15 Nov erases Orbit MSA 2015, Lena's edit being more than 24 hours old, with its custom fields, import and file. Alpen Bank AG NDA 2014 and Northwind NDA stay (legal-repository-document.erase-after-retention.r.a-newly-due-document-waits-a-day) | the night of 15 Nov 2026; look again on the morning of 16 Nov |

also check: legal-repository-document.set-end-date~legal-repository-document.s.past-retention (step 4), legal-repository-document.set-terminated~legal-repository-document.s.past-retention (step 6), legal-repository-document.delete~legal-repository-document.s.past-retention (step 7), legal-repository-document.erase-after-retention~legal-repository-document.s.past-retention (step 15)

## journey.lena-sets-up-settings-general · Lena names the company and Ana sets her own profile on Settings › General

actor: actor.legal-admin
goal: set the company name the requester view shows, and let each person set their own name and instructions, with nobody else able to change the company name

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-intake-settings.save-company | actor.legal-admin (Lena) | lead-in; build | Lena opens Settings › General, types "Acme Corp" in Company name and leaves the box. The intake settings row holds "Acme Corp", and the requester view of RQ-1001 shows it beside the quill (legal-intake-settings.save-company.r.a-legal-admin-saves-the-company) | none |
| 2 | legal-intake-settings.save-company | actor.lawyer (Ana) | refusal: not a legal admin | Ana opens Settings › General. Company name shows "Acme Corp", greyed, and she cannot type in it; nothing is saved (legal-intake-settings.save-company.r.only-a-legal-admin) | none |
| 3 | ai-agent-user-setting.save-profile-field | actor.lawyer (Ana) | build | Ana has no profile row yet, so Full Name shows her platform username. She types "Ana Ruiz" and leaves the box. One row is made, its id her platform user id, and the rail now reads Ana Ruiz (ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving, ai-agent-user-setting.r.one-row-per-person) | none |
| 4 | ai-agent-user-setting.save-profile-field | actor.lawyer (Ana) | twice: nothing changed | Ana clicks into Full Name and leaves it without a change. Nothing is saved (ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving) | none |
| 5 | ai-agent-user-setting.save-profile-field | actor.lawyer (Ben) | seen: each person's own row | Ben opens Settings › General. His boxes show his own platform username, not Ana's name, and Ana's row is unchanged when he saves "Ben" as what Clavia calls him (ai-agent-user-setting.save-profile-field.r.only-your-own-row) | none |

## journey.ana-keeps-her-own-skills · Ana adds, changes and deletes her own skills, and Ben cannot touch them

actor: actor.lawyer
goal: add a skill Clavia loads, change it, and delete it, with nobody else able to change or delete it and Clavia's own skills never shown

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | skill.create-skill | actor.lawyer (Ana) | lead-in; build | Ana opens Settings › Skills, which shows No skills yet and a count of 0, though Clavia has five built-in skills (skill.r.built-in-skills-are-never-listed). She clicks Add Skill, then Create Skill Manually, types "nda-term-check" and "Use when asked how long an NDA lasts", and clicks Create skill. The editor opens on nda-term-check; the list shows it, just now, You (skill.create-skill.r.created-opens-the-editor) | none |
| 2 | skill.edit-skill | actor.lawyer (Ana) | build | In the code view Ana writes "Answer: two years unless the NDA says otherwise." as the body and clicks Save. In a new chat, Clavia asked how long an NDA lasts loads nda-term-check and answers two years (skill.edit-skill.r.save-rewrites-the-skill, skill.r.kept-on-the-enterprise-chat-object-scoped-to-clavia) | none |
| 3 | skill.create-skill | actor.lawyer (Ana) | refusal: the name is taken | Ana uploads a .md file whose front matter names "NDA-Term-Check". The tab says A skill named "NDA-Term-Check" already exists. Pick another name. Nothing was saved. (skill.r.no-two-clavia-skills-share-a-name) | none |
| 4 | skill.edit-skill | actor.lawyer (Ben) | refusal: not the author | Ben opens Settings › Skills. nda-term-check shows Author Admin and no ⋮ menu; it opens read-only with no Save (skill.edit-skill.r.only-the-author-changes-it) | none |
| 5 | skill.delete-skill | actor.lawyer (Ana) | build; end | Ana opens the ⋮ menu of nda-term-check, clicks Delete, then Delete in Delete Skill. The list shows No skills yet, and a new chat no longer offers the skill (skill.delete-skill.r.only-the-author-deletes-it, skill.delete-skill.r.asks-first) | none |

## journey.nora-downloads-the-word-add-in · Nora downloads the Word add-in file from Settings, and a developer's laptop cannot make one

actor: actor.requester
goal: get the file that installs Clavia's Word add-in, made for the app she is in, with no file made where Word could not load it

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | office-add-in.download-file | actor.requester (Nora) | lead-in; build | Nora opens Settings › Get App & Extension on https://qa.unifyapps.com/c/app-7d0745e1e831 and presses Download on the Add-In card. Her browser saves one clavia-word-add-in.xml whose pane address is https://qa.unifyapps.com/c/app-7d0745e1e831/word (office-add-in.download-file.r.anyone-signed-in-downloads, office-add-in.download-file.r.the-file-points-at-this-app) | none |
| 2 | office-add-in.download-file | actor.lawyer (Ana) | refusal: not https; end | Ana opens the same tab on a developer's laptop at http://localhost:5173. Download is turned off, and under it reads The add-in file can only be made from the deployed app.; nothing is saved (office-add-in.download-file.r.not-https-makes-no-file) | none |

## journey.ana-runs-the-chat-jobs-on-one-nda · Ana runs the Chat PRD's jobs on one NDA, from the redline to her own inbox

actor: actor.lawyer
goal: review, pack, edit, summarise, compare and track one NDA from the composer, and then clear what is waiting for her, without leaving the chat

This story tests the target of the Chat PRD. None of these jobs runs today, so every step is what
must be seen once each is built.

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | chat-thread.ask | actor.lawyer (Ana) | lead-in: no playbook | Ana drags northwind-nda.docx into the composer and presses Send with no playbook chip. Her message is at the end of the conversation and a reply starts | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 2 | chat-thread.redline-against-a-playbook | actor.lawyer (Ana) | refusal: empty input | nothing is reviewed yet. The reply asks which playbook to use and offers the likely one as one press (chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about) | none |
| 3 | chat-thread.ask | actor.lawyer (Ana) | build | Ana presses the offered playbook. A reply starts | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 4 | chat-thread.redline-against-a-playbook | actor.lawyer (Ana) | build: the redline | the reply leads with how many positions needed changes and groups the fixes by risk, each with a clause chip. The editor opens "northwind-nda (Clavia redline).docx", and the follow-ups offer the deal review pack (chat-thread.redline-against-a-playbook.r.a-redline-reply-leads-with-the-count-and-groups-by-risk, chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source, chat-thread.redline-against-a-playbook.r.the-reply-offers-the-next-jobs) | none |
| 5 | chat-thread.ask | actor.lawyer (Ana) | build | Ana accepts six changes and rejects one, then presses the follow-up that builds the deal review pack. It is sent as her own message | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 6 | chat-thread.build-a-deal-review-pack | actor.lawyer (Ana) | build: the pack | four things are built: the memo opens in the editor, and the table, the deck and the email wait on their cards. The deck and the table both say six accepted and one rejected (chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline, chat-thread.build-a-deal-review-pack.r.a-packs-four-things-are-built-from-one-review-state) | none |
| 7 | chat-turn.hand-the-review-state-to-the-agent | actor.clavia | build: the review state | the agent is handed all the changes with their state as the panel holds them: six accepted, one rejected, the rest still open (chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state) | none |
| 8 | chat-thread.ask | actor.lawyer (Ana) | change: the redline moves after the pack | Ana accepts two more changes in the redline, then asks in the same chat "Open this NDA so I can edit it." with the NDA attached again | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 9 | chat-thread.edit-a-document | actor.lawyer (Ana) | build: a second document in the thread | the NDA opens exactly as uploaded, with nothing proposed. The deck's card still opens a deck that says six accepted, with no warning (chat-turn.show-proposals-on-a-document.r.a-document-opened-to-edit-is-untouched, chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves) | none |
| 10 | chat-thread.ask | actor.lawyer (Ana) | build | Ana asks in one message to tighten the confidentiality clause, add a clause on returning materials, and note her doubt on governing law | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 11 | chat-thread.edit-a-document | actor.lawyer (Ana) | build: three proposals | three proposals wait, one of each kind, and the change column opens by itself. The document is still untouched (chat-thread.edit-a-document.r.an-instruction-becomes-proposals-of-three-kinds, chat-turn.show-proposals-on-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting) | none |
| 12 | chat-thread.ask | actor.lawyer (Ana) | build | Ana asks "Summarise this contract in a Word document." | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 13 | chat-thread.summarise-a-contract | actor.lawyer (Ana) | build: a summary | the summary has its header, overview, key terms, dates, obligations and the points that differ from the playbook. The reply carries two cards, the summary and its source (chat-turn.write-a-document.r.a-contract-summary-has-one-shape, chat-thread.summarise-a-contract.r.a-summary-reply-carries-the-summary-and-its-source) | none |
| 14 | chat-turn.hand-the-playbook-to-the-agent | actor.clavia | build: the playbook | the agent is handed the playbook the NDA is set against, and the summary's last part names where the NDA differs from its positions (chat-turn.hand-the-playbook-to-the-agent.r.a-summary-memo-or-list-is-handed-its-playbook) | none |
| 15 | chat-thread.ask | actor.lawyer (Ana) | build | Ana attaches the firm's memo format and asks "Write a memo on this NDA using our memo format." | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 16 | chat-thread.write-a-memo-on-a-document | actor.lawyer (Ana) | build: a memo | the memo carries the format's banner and headings, and a redline card sits beside it (chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given, canvas.open-an-output-from-its-card.r.a-memo-or-an-issues-list-carries-its-redline) | none |
| 17 | chat-thread.ask | actor.lawyer (Ana) | build | Ana asks "Pull the issues from this NDA into an issues list." | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 18 | chat-thread.pull-an-issues-list | actor.lawyer (Ana) | build: a table | the issues open as a table with the clause, the issue, its risk, the playbook position, the wording proposed and where it stands (chat-turn.build-a-table.r.an-issues-table-has-its-columns) | none |
| 19 | chat-turn.hand-the-review-state-to-the-agent | actor.clavia | build: the review state | the agent is handed the tracked changes of the review the issues list made, each with its state, and every row of the table traces to one of them (chat-turn.hand-the-review-state-to-the-agent.r.an-issues-list-or-a-memo-is-handed-its-review) | none |
| 20 | chat-thread.ask | actor.lawyer (Ana) | build | Northwind returns the NDA marked up. Ana sends the version we sent and theirs, and asks "Compare these two versions and redline what changed." | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 21 | chat-thread.compare-two-versions | actor.lawyer (Ana) | build: a comparison | their edits are tracked changes on our version, in their name. The reply names the clauses they touched as chips, and says Accept takes their wording and Reject keeps ours (chat-turn.show-tracked-changes-on-a-document.r.a-comparison-puts-their-edits-on-our-version, chat-thread.compare-two-versions.r.accepting-a-comparison-change-takes-their-wording, chat-thread.compare-two-versions.r.a-comparison-reply-names-the-clauses-that-changed) | none |
| 22 | chat-thread.ask | actor.lawyer (Ana) | build | Ana asks for a renewal calendar for all the contracts in the Repository | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 23 | chat-thread.build-a-renewal-calendar | actor.lawyer (Ana) | seen: only what she may open | the calendar covers only the contracts Ana may open. The reply says how many renew themselves, what is due in thirty days, and which notice windows were missed (chat-thread.build-a-renewal-calendar.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see, chat-thread.build-a-renewal-calendar.r.a-calendar-reply-leads-with-what-is-about-to-bite) | none |
| 24 | chat-thread.ask | actor.lawyer (Ana) | build | Ana asks "What are my actionables?" | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 25 | chat-thread.gather-my-actionables | actor.lawyer (Ana) | seen: only what was hers | the inbox holds only asks Ana could already read, grouped by when they are due. The reply counts them and merges one ask that came twice (chat-thread.gather-my-actionables.r.the-asks-gathered-are-only-the-ones-the-person-could-already-read, chat-thread.gather-my-actionables.r.an-inbox-reply-counts-merges-and-names-where-to-start) | none |

also check: chat-thread.redline-against-a-playbook~chat-turn.s.running (step 3), chat-thread.gather-my-actionables~chat-turn.s.running (step 21)

## journey.the-pack-builds-its-table · Ana's pack builds its issues table, and a follow-up makes a new version

actor: actor.lawyer
goal: get the pack's issues table from the review as it stands, then narrow it to the high risks from the chat

This story tests the target of the Chat PRD. The table is the platform's own artifact, so nothing here
runs today.

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | chat-thread.ask | actor.lawyer (Ana) | lead-in | on a redline with nine changes, six accepted and one rejected, Ana presses the follow-up that builds the deal review pack | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 2 | chat-thread.build-a-deal-review-pack | actor.lawyer (Ana) | build: the pack | the agent is handed the review state as the panel holds it, and the reply carries four cards (chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state) | none |
| 3 | chat-turn.build-a-table | actor.clavia | build: the table | the table's card opens the platform's table beside the chat, with nine rows and no made-up row: six accepted, one rejected, two still open (chat-turn.build-a-table.r.a-table-holds-one-row-per-issue, chat-turn.switch-on-the-table-tool.r.a-table-never-makes-up-a-row) | none |
| 4 | chat-turn.show-an-output-beside-the-chat | actor.clavia | seen: beside the chat | the table opens on the right of Ana's conversation in the platform's viewer, and the conversation stays on the left (chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat) | none |
| 5 | chat-thread.ask | actor.lawyer (Ana) | change | Ana writes "add an owner column and show only high risk" | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 6 | chat-turn.build-a-table | actor.clavia | seen: a new version | a new version of the table has an owner column and only the high-risk rows; the earlier one is still in its version list (chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer) | none |
| 7 | chat-turn.switch-on-the-table-tool | actor.clavia | seen: the table tool | the run's trace shows the new version made by the agent's table tool, and still no made-up row (chat-turn.switch-on-the-table-tool.r.the-agent-may-build-a-table, chat-turn.switch-on-the-table-tool.r.a-table-never-makes-up-a-row) | none |

## journey.the-pack-builds-its-deck · Ana's pack builds its five-slide deck, and a follow-up makes a new version

actor: actor.lawyer
goal: get the pack's deck on the firm's template, then change it from the chat

This story tests the target of the Chat PRD. The deck is the platform's own artifact, so nothing here
runs today.

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | chat-turn.upload-the-deck-template | actor.legal-admin (Lena) | build: the template | Lena uploads the firm's PowerPoint file in Settings, and Settings names it as the deck template (chat-turn.upload-the-deck-template.r.a-legal-admin-uploads-the-template) | none |
| 2 | chat-thread.ask | actor.lawyer (Ana) | lead-in | on a redline with nine changes, six accepted and one rejected, Ana asks for the deal review pack | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 3 | chat-thread.build-a-deal-review-pack | actor.lawyer (Ana) | build: the pack | the reply carries four cards, and the deck's card says it is a deck | none |
| 4 | chat-turn.build-a-deck | actor.clavia | build: the deck | the deck opens beside the chat with five slides on the template: title, where we stand, high risk, medium and low, next steps (chat-turn.build-a-deck.r.the-packs-deck-is-five-slides-in-a-fixed-order, chat-turn.upload-the-deck-template.r.a-deck-is-built-on-a-powerpoint-template) | none |
| 5 | chat-turn.show-an-output-beside-the-chat | actor.clavia | seen: beside the chat | the deck opens on the right of Ana's conversation, and its card opens it again after she closes it (chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat) | none |
| 6 | chat-thread.ask | actor.lawyer (Ana) | change | Ana writes "put the next steps first" | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 7 | chat-turn.build-a-deck | actor.clavia | seen: a new version | a new version of the deck starts with the next steps; Download gives it as a PowerPoint file (chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer) | none |
| 8 | chat-turn.switch-on-the-deck-tool | actor.clavia | seen: the deck tool | the run's trace shows the new version made by the agent's deck tool, on the firm's template (chat-turn.switch-on-the-deck-tool.r.the-agent-may-build-a-deck) | none |

## journey.the-pack-writes-its-memo · Ana's pack writes its memo, and she edits it in the editor

actor: actor.lawyer
goal: get the pack's summary memo, change it, and ask for a shorter one

This story tests the target of the Chat PRD. The memo is the platform's own artifact, so nothing here
runs today.

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | chat-thread.ask | actor.lawyer (Ana) | lead-in | on a redline with nine changes, six accepted and one rejected, Ana asks for the deal review pack | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 2 | chat-thread.build-a-deal-review-pack | actor.lawyer (Ana) | build: the pack | the reply carries four cards, and the memo opens first | none |
| 3 | chat-turn.write-a-document | actor.clavia | build: the memo | the memo opens in the platform's editor and says nine issues, six accepted, one rejected and two still open, each point naming its clause (chat-turn.write-a-document.r.the-packs-memo-sums-up-where-the-review-stands, chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor) | none |
| 4 | chat-turn.show-an-output-beside-the-chat | actor.clavia | seen: beside the chat | the memo is on the right of Ana's conversation, and pressing its card opens it there again (chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat) | none |
| 5 | chat-thread.ask | actor.lawyer (Ana) | change | Ana writes "make the memo shorter" | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 6 | chat-turn.write-a-document | actor.clavia | seen: a new version | a shorter memo is the next version, and the earlier one is still in its version list (q.chat-turn-a-changed-deck-or-document-is-a-new-file) | none |
| 7 | chat-turn.instruct-the-document-tool | actor.clavia | seen: the document tool | the run's trace shows the shorter memo made by the agent's document tool, still with every point naming its clause (chat-turn.instruct-the-document-tool.r.the-agent-may-write-a-document) | none |

## journey.the-pack-drafts-its-email · Ana's pack drafts its email, and nothing leaves until she sends it

actor: actor.lawyer
goal: get the pack's email to the other side, change it, and send it herself

This story tests the target of the Chat PRD. The email is the platform's own draft, so nothing here
runs today.

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | chat-thread.ask | actor.lawyer (Ana) | lead-in | on a redline with nine changes, two of them high risk, Ana asks for the deal review pack | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 2 | chat-thread.build-a-deal-review-pack | actor.lawyer (Ana) | build: the pack | the reply carries four cards, and the email's card names the other side's contact | none |
| 3 | chat-turn.draft-an-email | actor.clavia | build: the email | the draft gives the two high-risk points in plain words, says the rest are in the margin, and reminds Ana to attach the redline from Export. Nothing has been sent (chat-turn.draft-an-email.r.the-packs-email-says-the-high-risk-points-plainly, chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends) | none |
| 4 | chat-turn.show-an-output-beside-the-chat | actor.clavia | seen: beside the chat | the draft is on the right of Ana's conversation, and nothing has been sent (chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat) | none |

## journey.a-summary-is-written-added-to-and-emailed · Ana's contract summary is written, gains an answer, and is drafted to a colleague

actor: actor.lawyer
goal: get a summary of an executed NDA, put one answer into it, and get it to a colleague by email

This story tests the target of the Chat PRD. The summary is the platform's own document and the email its
own draft, so nothing here runs today.

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | chat-thread.ask | actor.lawyer (Ana) | lead-in | Ana picks an executed NDA from the Repository and asks "Summarise this contract in a Word document." | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 2 | chat-thread.summarise-a-contract | actor.lawyer (Ana) | build: the summary | the reply carries two cards, the summary and its source, and the summary's term is the one the NDA's clause gives (chat-thread.summarise-a-contract.r.the-agent-is-handed-the-contract, chat-thread.summarise-a-contract.r.a-summary-reply-carries-the-summary-and-its-source) | none |
| 3 | chat-turn.write-a-document | actor.clavia | build: the document | the summary has its header, overview, key terms, dates, obligations, and last the points that differ from the playbook (chat-turn.write-a-document.r.a-contract-summary-has-one-shape) | none |
| 4 | chat-thread.ask | actor.lawyer (Ana) | change | Ana asks "What notice must they give?", then presses Add to summary on the answer | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 5 | chat-turn.write-a-document | actor.clavia | change: the answer goes in | the summary gains the answer on notice (chat-turn.write-a-document.r.an-answer-added-to-a-summary-goes-into-it) | none |
| 6 | chat-thread.ask | actor.lawyer (Ana) | build | Ana asks for the summary to be emailed to Priya Shah in Sales | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 7 | chat-thread.summarise-a-contract | actor.lawyer (Ana) | build: the follow-up | the summary's reply had offered to email it to a named person, and Ana's ask takes that offer (chat-thread.summarise-a-contract.r.a-summary-reply-carries-the-summary-and-its-source) | none |
| 8 | chat-turn.draft-an-email | actor.clavia | build: the email | a draft is addressed to Priya Shah and carries the summary, and nothing is sent by the agent (chat-turn.draft-an-email.r.a-summary-is-emailed-to-the-person-named) | none |
| 9 | chat-turn.switch-on-the-email-tool | actor.clavia | seen: the email tool | the run's trace shows one call of the agent's email tool and no send (chat-turn.switch-on-the-email-tool.r.the-agent-may-draft-an-email) | none |

## journey.a-memo-takes-the-house-format · Ana's memo on an NDA is laid out from the firm's format file

actor: actor.lawyer
goal: get a memo on an NDA that looks like the firm's own memos

This story tests the target of the Chat PRD. The memo is the platform's own document, so nothing here
runs today.

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | chat-thread.ask | actor.lawyer (Ana) | lead-in | on a redline of an NDA with nine tracked changes, Ana attaches the firm's memo format file and asks "Write a memo on this NDA using our memo format." | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 2 | chat-thread.write-a-memo-on-a-document | actor.lawyer (Ana) | build: the memo | each issue in the memo names the tracked change it comes from (chat-thread.write-a-memo-on-a-document.r.the-agent-is-handed-the-document-and-its-format-file) | none |
| 3 | chat-turn.write-a-document | actor.clavia | build: the document | the memo carries the format file's banner and its headings, in its order (chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given) | none |

## journey.the-issues-list-builds-its-table · Ana pulls an NDA's issues into a table, widens and narrows it from the chat, and has it drafted as an email

actor: actor.lawyer
goal: get an NDA's issues as a table, add an owner and a due date, see only the high risks, and have the list drafted as an email

This story tests the target of the Chat PRD. The table and the email are the platform's own artifacts,
so nothing here runs today.

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | chat-thread.ask | actor.lawyer (Ana) | lead-in | Ana sends an NDA with no review yet, and asks "Pull the issues from this NDA into an issues list." | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 2 | chat-thread.pull-an-issues-list | actor.lawyer (Ana) | build: the list | a redline card sits beside the table, and the review it opens holds a tracked change for every issue in the table (chat-thread.pull-an-issues-list.r.a-documents-issues-open-as-a-table-with-its-redline, chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review) | none |
| 3 | chat-turn.build-a-table | actor.clavia | build: the table | the table has one row for each issue, with the clause, the issue, its severity, the playbook position, the proposed wording and its status (chat-turn.build-a-table.r.an-issues-table-has-its-columns, chat-turn.build-a-table.r.a-table-holds-one-row-per-issue) | none |
| 4 | chat-thread.ask | actor.lawyer (Ana) | change | Ana writes "add owner and due date columns, and show only high risk" | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 5 | chat-turn.build-a-table | actor.clavia | seen: wider and narrower | the table has an owner and a due date column beside the others, and shows only the high-risk rows (chat-turn.build-a-table.r.a-follow-up-adds-columns, chat-turn.build-a-table.r.a-follow-up-shows-only-the-high-risks) | none |
| 6 | chat-thread.ask | actor.lawyer (Ana) | change | Ana writes "email this issues list" | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 7 | chat-turn.draft-an-email | actor.clavia | build: the email | an email of the issues list is drafted, and its card opens it (chat-turn.draft-an-email.r.an-issues-list-can-be-emailed) | none |

## journey.the-redline-marks-up-the-contract · Ana's redline marks up the contract, and a chat edit adds a change to it

actor: actor.lawyer
goal: get the contract back with the playbook's fixes as tracked changes, settle two of them, and add one more from the chat

This story tests the target of the Chat PRD. The marked-up document is its own action, and nothing here
runs today.

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | chat-thread.ask | actor.lawyer (Ana) | lead-in | Ana sends northwind-nda.docx with the NDA playbook chip, and a reply starts | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 2 | chat-thread.redline-against-a-playbook | actor.lawyer (Ana) | build: the redline | the reply says how many positions needed changes, and the agent is handed the stored playbook (chat-thread.redline-against-a-playbook.r.a-redline-reply-leads-with-the-count-and-groups-by-risk, chat-turn.hand-the-playbook-to-the-agent.r.the-agent-is-handed-the-playbook) | none |
| 3 | chat-turn.show-tracked-changes-on-a-document | actor.clavia | build: the marked-up contract | "northwind-nda (Clavia redline).docx" opens beside the chat with the changes on the contract as she sent it. Ana accepts change 2 and rejects change 5, and only those two are settled (chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-is-made-on-the-document-that-was-sent, chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-opens-in-the-document-editor) | none |
| 4 | chat-thread.ask | actor.lawyer (Ana) | change: a chat edit | Ana writes "add a clause covering AI" | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 5 | chat-turn.show-tracked-changes-on-a-document | actor.clavia | seen: the same document | the clause is the next numbered change at the end of the list, and change 2 is still accepted and change 5 still rejected (chat-thread.redline-against-a-playbook.r.a-chat-edit-lands-as-the-next-numbered-change, chat-turn.show-tracked-changes-on-a-document.r.the-review-state-is-kept) | none |

## journey.ana-works-the-redline-in-the-panel · Ana reads a redline reply, works the redline in the panel beside the chat, and sends it on

actor: actor.lawyer
goal: read the reply, follow a claim to its clause, settle the changes, and take the redline out of the app

This story tests the target of the Chat PRD: the reply in the chat and the panel beside it. Nothing here runs today.

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | chat-thread.ask | actor.lawyer (Ana) | lead-in | Ana sends northwind-nda.docx with the NDA playbook chip, and a reply starts | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 2 | chat-turn.draw-a-reply | actor.clavia | build: the reply | while it runs, its steps show as they run; when it ends, it has its five parts in order (chat-turn.draw-a-reply.r.every-reply-has-the-same-five-parts, chat-turn.draw-a-reply.r.a-running-reply-shows-its-steps-as-they-run) | none |
| 3 | canvas.open-an-output-from-its-card | actor.lawyer (Ana) | seen: the redline card | Ana presses the redline card, and the redline opens in the panel (canvas.open-an-output-from-its-card.r.each-card-reopens-its-own-output) | none |
| 4 | canvas.lay-out-the-chat-and-the-panel | actor.lawyer (Ana) | change: the layout | the chat narrows to about 38% of the width; Ana presses Expand, the chat is hidden, and Close gives the chat its width back (canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest) | none |
| 5 | canvas.open-the-clause-a-chip-cites | actor.lawyer (Ana) | seen: a clause chip | Ana presses the §3 chip in the reply, and the redline shows §3; on its card, View playbook clause shows the position and its fallback (canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on, canvas.open-the-clause-a-chip-cites.r.view-playbook-clause-shows-the-position-and-its-fallback) | none |
| 6 | canvas.switch-show-or-track-changes | actor.lawyer (Ana) | change: the toggles | Show changes on shows the change cards; with Track changes on, Ana types a sentence and it is marked in a second colour (canvas.switch-show-or-track-changes.r.show-changes-shows-the-change-cards, canvas.switch-show-or-track-changes.r.the-persons-own-edits-are-a-second-author) | none |
| 7 | canvas.settle-a-change | actor.lawyer (Ana) | change: one change | Ana accepts the §2 change, and its card folds to a line with Undo (canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card) | none |
| 8 | canvas.copy-or-show-a-clean-copy | actor.lawyer (Ana) | seen: the clean copy | Show clean copy shows the page with no marks, and no change is settled by it (canvas.copy-or-show-a-clean-copy.r.the-clean-copy-can-be-shown) | none |
| 9 | canvas.export-a-document | actor.lawyer (Ana) | seen: the Word file | Ana exports Word with the marks, and the file holds Clavia's changes, the one she accepted and the ones still open, and her own sentence, as two authors (canvas.export-a-document.r.a-document-leaves-as-word-or-pdf) | none |
| 10 | canvas.settle-every-change | actor.lawyer (Ana) | change: every change | Accept all accepts the open changes in one press; whether it also takes her own sentence waits on q.canvas-accept-all-also-takes-the-persons-own-edits (canvas.settle-every-change.r.the-review-can-be-taken-whole-or-undone-whole) | none |
| 11 | canvas.tag-a-document-to-a-request | actor.lawyer (Ana) | change: the tag | Ana tags the redline to the Northwind request from the list, likely matches first; whether Intake then holds it waits on q.canvas-a-redline-tag-writes-to-intake (canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request) | none |
| 12 | chat-turn.press-a-suggestion | actor.lawyer (Ana) | change: a follow-up | Ana presses the follow-up Build the deal review pack, and it is sent as her own message (chat-turn.press-a-suggestion.r.a-follow-up-is-sent-as-the-persons-own-message) | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |

## journey.the-edit-marks-up-her-draft · Ana's own draft opens as she sent it, and her proposals wait until she applies them

actor: actor.lawyer
goal: open her own draft untouched, ask for two changes, and take one of them

This story tests the target of the Chat PRD. Nothing here runs today.

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | chat-thread.ask | actor.lawyer (Ana) | lead-in | Ana sends her draft services agreement and asks to edit it | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 2 | chat-thread.edit-a-document | actor.lawyer (Ana) | build: the edit job | the reply says the draft is open and offers follow-ups | none |
| 3 | chat-turn.show-proposals-on-a-document | actor.clavia | build: the draft | the draft opens beside the chat exactly as she sent it, with nothing proposed (chat-turn.show-proposals-on-a-document.r.a-document-opened-to-edit-is-untouched) | none |
| 4 | chat-thread.ask | actor.lawyer (Ana) | build | Ana asks in one message to shorten the payment terms and to note a doubt on the cap | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 5 | chat-thread.edit-a-document | actor.lawyer (Ana) | build: two proposals | the instruction becomes a revision and a comment (chat-thread.edit-a-document.r.an-instruction-becomes-proposals-of-three-kinds) | none |
| 6 | chat-turn.show-tracked-changes-on-a-document | actor.clavia | build: the editor | the two proposals wait in the document editor beside the chat, each with Apply and Skip (chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-opens-in-the-document-editor) | none |
| 7 | chat-turn.show-proposals-on-a-document | actor.clavia | change: one applied | the change column opens by itself and both wait. Ana applies the revision and skips the comment: the revision is a tracked change she can still reject, and the comment is gone (chat-turn.show-proposals-on-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting, chat-turn.show-proposals-on-a-document.r.a-proposal-changes-nothing-until-it-is-applied, chat-turn.show-proposals-on-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note) | none |

## journey.the-comparison-marks-up-our-version · Northwind's edits show on the version we sent

actor: actor.lawyer
goal: see what the other side changed, on our own version, and settle their edits

This story tests the target of the Chat PRD. Nothing here runs today.

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | chat-thread.ask | actor.lawyer (Ana) | lead-in | Ana sends version 1, which we sent, and version 2, which Northwind sent back, and asks what changed | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 2 | chat-thread.compare-two-versions | actor.lawyer (Ana) | build: the comparison | the reply names the clauses they touched as chips, and says Accept takes their wording and Reject keeps ours (chat-thread.compare-two-versions.r.a-comparison-reply-names-the-clauses-that-changed, chat-thread.compare-two-versions.r.accepting-a-comparison-change-takes-their-wording) | none |
| 3 | chat-turn.show-tracked-changes-on-a-document | actor.clavia | build: our version, marked | version 1 opens beside the chat with their edits on it as tracked changes, each authored by Northwind, and every word they left reads as version 1 (chat-turn.show-tracked-changes-on-a-document.r.a-comparison-puts-their-edits-on-our-version) | none |

## journey.the-playbook-is-archived-under-a-redline · Ana archives the playbook a redline was built from, then adds a change to the redline

actor: actor.lawyer
goal: keep working on a redline after the playbook behind it is archived

This story tests the target of the Chat PRD. Nothing in the chat part of it runs today.

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | chat-thread.ask | actor.lawyer (Ana) | lead-in | Ana sends northwind-nda.docx with the chip of her NDA playbook, and a reply starts | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 2 | chat-thread.redline-against-a-playbook | actor.lawyer (Ana) | build | the agent is handed the NDA playbook as it is stored (chat-turn.hand-the-playbook-to-the-agent.r.the-agent-is-handed-the-playbook) | none |
| 3 | chat-turn.show-tracked-changes-on-a-document | actor.clavia | build: the redline | the redline opens beside the chat, and each change card shows its playbook position and fallback | none |
| 4 | obj-lb-playbook.lb-playbook-archive-archive | actor.lawyer (Ana) | change for chat-turn.show-tracked-changes-on-a-document | on Playbooks, Ana archives the NDA playbook. It shows as Archived, and its clauses are as they were | none |
| 5 | chat-thread.ask | actor.lawyer (Ana) | change | back in the chat, Ana writes "add a clause covering AI" | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 6 | chat-turn.show-tracked-changes-on-a-document | actor.clavia | seen: after the archive | the redline still holds its changes. What their cards show after the archive waits on q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words. The AI clause is the next numbered change | none |

## journey.the-calendar-opens-and-is-narrowed · Ana's renewal calendar opens beside the chat, is narrowed from the chat, and drafts the deadlines

actor: actor.lawyer
goal: see the renewal dates of the contracts she may open, narrow them to the ones that renew themselves, and get the deadlines to the owners

This story tests the target of the Chat PRD. What the calendar is built as waits on
q.chat-turn-calendar-and-inbox-are-built-as, so nothing here runs today.

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | chat-thread.ask | actor.lawyer (Ana) | lead-in | Ana, who may open four of the Repository's twelve contracts, asks for a renewal calendar over the Repository | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 2 | chat-thread.build-a-renewal-calendar | actor.lawyer (Ana) | build: the job | the dates are read out of the clauses of her four contracts and no others, and the reply leads with what falls due inside thirty days (chat-thread.build-a-renewal-calendar.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see) | none |
| 3 | chat-turn.build-a-calendar | actor.clavia | build: the calendar | the calendar's card opens the calendar beside the chat; it shows the four tiles, the month grid and the upcoming list, and a picked date shows its clause (chat-turn.build-a-calendar.r.the-calendar-is-given-each-date-with-its-clause, chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date) | none |
| 4 | chat-thread.ask | actor.lawyer (Ana) | change | Ana asks "which contracts auto-renew?" | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 5 | chat-turn.build-a-calendar | actor.clavia | seen: the grid narrows | the grid itself shows only the contracts that renew themselves, and the panel offers the way back to all of them (chat-turn.build-a-calendar.r.a-filter-asked-for-in-the-chat-drives-the-calendar) | none |
| 6 | chat-turn.draft-an-email | actor.clavia | build: the deadline emails | Ana asks to email the deadlines to the owners; they are drafted with the email action, and nothing is sent before she presses Send (chat-turn.build-a-calendar.r.the-deadline-emails-are-drafted-by-the-email-action) | none |

## journey.the-inbox-opens-and-an-ask-is-answered · Ana's actionables inbox opens beside the chat, and she answers one ask from it

actor: actor.lawyer
goal: see what is waiting for her from every place she is reachable, and answer one ask without leaving the chat

This story tests the target of the Chat PRD. What the inbox is built as waits on
q.chat-turn-calendar-and-inbox-are-built-as, so nothing here runs today.

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | chat-thread.ask | actor.lawyer (Ana) | lead-in | Ana asks "what are my actionables?" | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 2 | chat-thread.gather-my-actionables | actor.lawyer (Ana) | build: the job | only asks she could already read are gathered, each place is read through its connection, and the reply counts what is to do, for information, overdue and due today (chat-thread.gather-my-actionables.r.the-asks-gathered-are-only-the-ones-the-person-could-already-read, chat-thread.gather-my-actionables.r.an-inbox-reply-counts-merges-and-names-where-to-start) | none |
| 3 | chat-turn.build-an-actionables-inbox | actor.clavia | build: the inbox | the inbox's card opens the inbox beside the chat, with its tiles, a chip per source and the asks grouped by when they are due, each saying where it came from (chat-turn.build-an-actionables-inbox.r.the-inbox-is-given-each-ask-with-where-it-came-from, chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from) | none |
| 4 | chat-thread.ask | actor.lawyer (Ana) | change | Ana writes "reply to Grace about Acme" | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 5 | chat-turn.build-an-actionables-inbox | actor.clavia | seen: a grounded reply | the drafted reply names the contract's dates and the clause it rests on, with Copy and Post reply (chat-turn.build-an-actionables-inbox.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask) | none |

## journey.the-playbook-changes-between-two-jobs · Ana's playbook loses a clause between her summary and her redline

actor: actor.lawyer
goal: summarise an NDA, change the playbook, then redline the NDA, and see which playbook the agent is handed each time

This story tests the target of the Chat PRD. The hand-over of the playbook has no code yet, so nothing here
runs today.

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | chat-thread.ask | actor.lawyer (Ana) | lead-in | Ana sends northwind-nda.docx with her NDA playbook chip and asks "Summarise this contract" | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 2 | chat-thread.summarise-a-contract | actor.lawyer (Ana) | build: the summary | the reply carries the summary and its source | none |
| 3 | chat-turn.hand-the-playbook-to-the-agent | actor.clavia | build: the playbook | the agent is handed the NDA playbook's positions, with the non-solicit position among them (chat-turn.hand-the-playbook-to-the-agent.r.a-summary-memo-or-list-is-handed-its-playbook) | none |
| 4 | obj-lb-playbook-clause.remove | actor.lawyer (Ana) | change for chat-turn.hand-the-playbook-to-the-agent | on Playbooks, Ana removes the non-solicit clause from her NDA playbook | none |
| 5 | chat-thread.ask | actor.lawyer (Ana) | lead-in | back in the chat, Ana asks for a redline of the same NDA against the same playbook | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 6 | chat-thread.redline-against-a-playbook | actor.lawyer (Ana) | build: the redline | the reply says how many positions needed changes | none |
| 7 | chat-turn.show-tracked-changes-on-a-document | actor.clavia | build: the marked-up contract | the redline opens beside the chat, each change with its card | none |
| 8 | chat-turn.hand-the-playbook-to-the-agent | actor.clavia | seen: after the change | which version the agent is handed now, with or without the non-solicit position, waits on q.chat-turn-mark-up-a-document-which-playbook-version (chat-turn.hand-the-playbook-to-the-agent.r.the-agent-is-handed-the-playbook) | none |
| 9 | chat-thread.ask | actor.lawyer (Ana) | lead-in | Ana asks "Pull the issues from this NDA into an issues list." | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 10 | chat-thread.pull-an-issues-list | actor.lawyer (Ana) | build: the list | the issues open as a table with a redline card beside it | none |
| 11 | chat-turn.hand-the-playbook-to-the-agent | actor.clavia | build: the playbook | the agent is handed a playbook for the list in the same way as for the redline; which one, as Ana named none this time, and which version after the clause went, waits on q.chat-thread-which-playbook-a-summary-memo-or-list-uses (chat-turn.hand-the-playbook-to-the-agent.r.a-summary-memo-or-list-is-handed-its-playbook) | none |
| 12 | chat-thread.ask | actor.lawyer (Ana) | lead-in | Ana asks "Write a memo on this NDA." | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 13 | chat-thread.write-a-memo-on-a-document | actor.lawyer (Ana) | build: the memo | the memo is written in the house layout, with a redline card beside it | none |
| 14 | chat-turn.hand-the-playbook-to-the-agent | actor.clavia | build: the playbook | the agent is handed the playbook for the memo too; which one, when Ana names none, waits on q.chat-thread-which-playbook-a-summary-memo-or-list-uses | none |
| 15 | chat-thread.ask | actor.lawyer (Ana) | lead-in | Ana asks "Write the memo again, on the redline we have" | until Clavia's reply ends; look again every 5 seconds, up to 2 minutes |
| 16 | chat-thread.write-a-memo-on-a-document | actor.lawyer (Ana) | build: the memo on the redline | the memo has a redline card beside it | none |
| 17 | chat-turn.hand-the-review-state-to-the-agent | actor.clavia | build: the review state | the agent is handed the redline's changes with their state, and each issue in the memo names its tracked change (chat-turn.hand-the-review-state-to-the-agent.r.an-issues-list-or-a-memo-is-handed-its-review) | none |

## The channel intake stories (part-4-requests, Intake part 2)

Four stories for feat.intake-channels: a Slack mention that becomes a request and stays joined, a
mail that is answered and then raised and then joined by a second ask, a wrong join that is undone,
and Teams and Gmail being connected and heard. None of it is built yet, so each step is what the book
says, not what the code does. Where a step rests on an open question, it follows that question's
recommended option and names it.

## journey.priya-tags-clavia-in-a-deal-channel · Priya tags Clavia in a deal channel, the ask becomes a request, and legal and Priya talk through the thread

actor: actor.requester
goal: hand an NDA to legal from the deal channel without opening the app, and answer legal's question from the same thread

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-intake-settings.connect-slack | actor.legal-admin (Lena) | lead-in | Settings › Connectors shows Slack as Connected, and #ask-legal is legal's own channel (q.legal-request-channel-where-each-channel-is-connected, recommended) | none |
| 2 | legal-request.listen-to-slack | actor.channel (Slack) | lead-in | Priya writes "@Clavia we need an NDA with Acme, their paper, no due date" in #deal-acme, where Ken, a consultant, also sits; no request exists yet | up to 1 minute; look again every 10 seconds |
| 3 | legal-request.notice-channel-ask | actor.channel | build for legal-request.start-channel-agent | the message is taken as a mention | up to 1 minute; look again every 10 seconds |
| 4 | legal-request.start-channel-agent | actor.channel | reader | one run of the channel agent starts, with only the papers, the thread and the raising as tools | up to 1 minute; look again every 10 seconds |
| 5 | legal-request.read-channel-ask | actor.channel (Clavia) | build for legal-request.match-channel-sender | the thread shows "I read this as an agreement: an NDA with Acme. Raise it as a request?" and the Intake list shows nothing new | up to 1 minute; look again every 10 seconds |
| 6 | legal-request.match-channel-sender | actor.channel | reader | Priya's Slack handle is matched to her user by priya@acme.example | up to 1 minute; look again every 10 seconds |
| 7 | legal-request.raise-from-channel | actor.requester (Priya) | build for legal-request.save-channel-thread | Priya replies "yes" with no tag; the thread shows "Raised as RQ-2140" with a link | up to 1 minute; look again every 10 seconds |
| 8 | legal-request.save-channel-thread | actor.channel | reader | RQ-2140's thread map names Priya's Slack thread | up to 1 minute; look again every 10 seconds |
| 9 | legal-intake-settings.legal-intake-create-request | actor.channel | reader | RQ-2140 is on the Intake list with Source Slack, Submitted by Priya, routed to Sam | none |
| 10 | legal-activity.legal-intake-add-note | actor.lawyer (Sam) | build for legal-activity.send-reply-to-channel; seen | Sam opens Message Priya on RQ-2140; the composer shows the others in #deal-acme with their names, and Post asks for a confirm because Ken is not on the deal team | none |
| 11 | legal-activity.send-reply-to-channel | actor.lawyer (Sam) | reader | Priya's thread in #deal-acme shows Sam's words, as Clavia, with Sam's name in the text (legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under); a note Sam wrote earlier is not there | up to 1 minute; look again every 10 seconds |
| 12 | legal-activity.take-channel-reply | actor.requester (Priya) | reader | Priya posts "here it is" with acme-nda.docx in the thread; RQ-2140's Activity shows her line, via Slack, with the file | up to 1 minute; look again every 10 seconds |
| 13 | legal-request.listen-to-slack | actor.channel (Slack) | lead-in | Omar writes "thanks all" in #ask-legal, legal's own channel, with no tag | up to 1 minute; look again every 10 seconds |
| 14 | legal-request.notice-channel-ask | actor.channel | build for legal-request.read-channel-ask | the line is taken because it is in legal's own channel | up to 1 minute; look again every 10 seconds |
| 15 | legal-request.read-channel-ask | actor.channel (Clavia) | seen | Clavia replies "Was this for legal?" under Omar's line; nobody answers, and the Intake list shows nothing new | 10 minutes; look again every minute |

## journey.omar-mails-legal-and-asks-again-in-slack · Omar mails legal, the answer does not do, and his Slack ask an hour later joins the same request

actor: actor.requester
goal: get a question answered by mail, raise it when the answer is not enough, and not make a second request by asking again

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-intake-settings.connect-outlook-mailbox | actor.legal-admin (Lena) | lead-in | legal@acme.example shows as Connected on Settings › Connectors (q.legal-request-channel-which-mailbox-listens, recommended) | none |
| 2 | legal-request.listen-to-outlook | actor.channel (mailbox) | lead-in | Omar mails legal@acme.example "can we accept Globex's 60-day payment term?" | up to 5 minutes; look again every 30 seconds |
| 3 | legal-request.notice-channel-ask | actor.channel | build for legal-request.reply-to-mail-ask | the mail is taken as a mail ask | up to 5 minutes; look again every 30 seconds |
| 4 | legal-request.reply-to-mail-ask | actor.channel (Clavia) | build for legal-request.raise-from-channel | Omar gets a reply in the same mail thread with the answer and "Did this do? Reply no to raise it as a request."; the Intake list shows nothing new | up to 5 minutes; look again every 30 seconds |
| 5 | legal-request.raise-from-channel | actor.requester (Omar) | change for legal-intake-settings.legal-intake-create-request | Omar replies "no, they insist on 60"; he gets a reply with the new request's number and link | up to 5 minutes; look again every 30 seconds |
| 6 | legal-intake-settings.let-a-channel-caller-create | actor.channel (the Outlook raising) | build for legal-intake-settings.legal-intake-create-request | the create run takes the call from the raising as the channel, though Omar is not signed in to the app, and keeps Omar's user key as the submitter (q.legal-request-channel-how-the-run-knows-the-channel-called, recommended) | none |
| 7 | legal-intake-settings.legal-intake-create-request | actor.channel | reader | RQ-2150 is on the Intake list with Source Outlook, Submitted by Omar | none |
| 8 | legal-request.listen-to-slack | actor.channel (Slack) | lead-in | an hour later Omar tags the app in #deal-globex: "Globex wants 60-day payment terms in their MSA, legal please look, no due date" | up to 1 minute; look again every 10 seconds |
| 9 | legal-request.notice-channel-ask | actor.channel | build for legal-request.read-channel-ask | the message is taken as a mention | up to 1 minute; look again every 10 seconds |
| 10 | legal-request.read-channel-ask | actor.channel (Clavia) | reader | the thread shows the reading of a negotiation and "Raise it as a request?" | up to 1 minute; look again every 10 seconds |
| 11 | legal-request.raise-from-channel | actor.requester (Omar) | twice | Omar replies "yes"; no second request is made | up to 1 minute; look again every 10 seconds |
| 12 | legal-request.join-channel-ask | actor.channel | build for legal-request.save-channel-thread | RQ-2150's Activity shows Omar's Slack words as his line and "Joined from Slack"; the thread shows "Added to RQ-2150" with its link (dec.2026-11-21.the-asker-is-told-of-a-join); the Intake list still shows one Globex request | none |
| 13 | legal-request.save-channel-thread | actor.channel | reader | RQ-2150 keeps both the mail thread and the Slack thread (dec.2026-11-21.the-thread-map-holds-a-list-of-threads) | none |

## journey.omar-has-a-wrong-join-undone · Omar's DM question becomes a request, a different ask is wrongly joined to it, and Sam lifts it out

actor: actor.lawyer
goal: undo a join Clavia got wrong, so each piece of work is its own request, and see that a deleted request takes no more lines

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-request.listen-to-slack | actor.channel (Slack) | lead-in | Omar sends the app a direct message: "what is our liability cap with Globex?" | up to 1 minute; look again every 10 seconds |
| 2 | legal-request.notice-channel-ask | actor.channel | build for legal-request.read-channel-ask | the message is taken as a direct message | up to 1 minute; look again every 10 seconds |
| 3 | legal-request.read-channel-ask | actor.channel (Clavia) | build for legal-request.answer-channel-ask | Clavia says it read a general ask | up to 1 minute; look again every 10 seconds |
| 4 | legal-request.answer-channel-ask | actor.channel (Clavia) | reader | Clavia answers from the signed Globex MSA and asks "Did this do what you needed?"; no record of the app holds the answer | up to 1 minute; look again every 10 seconds |
| 5 | legal-request.raise-from-channel | actor.requester (Omar) | change for legal-intake-settings.legal-intake-create-request | Omar replies "no, raise it for the Globex renewal"; the DM shows "Raised as RQ-2160" | up to 1 minute; look again every 10 seconds |
| 6 | legal-intake-settings.let-a-channel-caller-create | actor.channel (the Slack raising) | build for legal-intake-settings.legal-intake-create-request | the create run takes the call from the raising as the channel, though Omar is not signed in to the app (q.legal-request-channel-how-the-run-knows-the-channel-called, recommended) | none |
| 7 | legal-intake-settings.legal-intake-create-request | actor.channel | reader | RQ-2160 is on the Intake list, assigned to Sam | none |
| 8 | legal-request.listen-to-slack | actor.channel (Slack) | lead-in | half an hour later Omar tags the app in #deal-globex: "Globex renewal, the SOW needs review too, their paper, by Friday" | up to 1 minute; look again every 10 seconds |
| 9 | legal-request.notice-channel-ask | actor.channel | build for legal-request.read-channel-ask | the message is taken as a mention | up to 1 minute; look again every 10 seconds |
| 10 | legal-request.read-channel-ask | actor.channel (Clavia) | build for legal-request.raise-from-channel | the thread shows the reading of an agreement and "Raise it as a request?" | up to 1 minute; look again every 10 seconds |
| 11 | legal-request.raise-from-channel | actor.requester (Omar) | change for legal-request.join-channel-ask | Omar replies "yes" | up to 1 minute; look again every 10 seconds |
| 12 | legal-request.join-channel-ask | actor.channel | reader | Clavia reads the same counterparty and the renewal as the same work, and joins it: RQ-2160's Activity shows the SOW line and "Joined from Slack"; no new request | none |
| 13 | legal-request.lift-out-joined-ask | actor.lawyer (Sam) | undo | Sam, who holds RQ-2160, presses Lift out into its own request on the SOW line | none |
| 14 | legal-intake-settings.let-a-channel-caller-create | actor.channel (the lift-out) | build for legal-intake-settings.legal-intake-create-request | the create run takes the lift-out's call with Omar named as the submitter, not Sam (q.legal-request-channel-how-the-run-knows-the-channel-called, recommended) | none |
| 15 | legal-intake-settings.legal-intake-create-request | actor.channel | reader | RQ-2161 is on the Intake list with Omar as the submitter (legal-request.lift-out-joined-ask.r.what-the-new-request-gets); RQ-2160 and RQ-2161 each show "Joined, then split"; the #deal-globex thread shows "Moved to RQ-2161" | none |
| 16 | legal-activity.legal-intake-add-note | actor.lawyer (Sam) | build for legal-activity.send-reply-to-channel | Sam writes Omar on RQ-2161 "please send the SOW draft"; the composer shows who is in #deal-globex | none |
| 17 | legal-activity.send-reply-to-channel | actor.lawyer (Sam) | reader | the #deal-globex thread shows Sam's words | up to 1 minute; look again every 10 seconds |
| 18 | legal-request.delete | actor.legal-admin (Lena) | change for legal-activity.take-channel-reply | Lena deletes RQ-2160 after the renewal is handled on another request | none |
| 19 | legal-activity.take-channel-reply | actor.requester (Omar) | reader | Omar writes "any news?" in the old DM thread; nothing is written anywhere, and Clavia does not reply (dec.2026-11-21.a-gone-request-thread-gets-nothing) | up to 1 minute; look again every 10 seconds |

## journey.lena-connects-teams-and-gmail · Lena connects Teams and the Gmail mailbox, and an ask through each is heard

actor: actor.legal-admin
goal: have asks heard in Teams and in the Gmail mailbox, and nothing heard before they are connected

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-request.listen-to-teams | actor.channel (Teams) | seen | before Teams is connected, Priya's tag of the app in a Teams channel gets no reply, and Settings › Connectors shows Teams as Not connected | up to 1 minute; look again every 10 seconds |
| 2 | legal-intake-settings.connect-teams | actor.legal-admin (Lena) | lead-in | Settings › Connectors shows Teams as Connected | none |
| 3 | legal-request.listen-to-teams | actor.channel (Teams) | lead-in | Priya tags the app in a Teams channel: "can legal check the Initech NDA? It is their paper, no due date" | up to 1 minute; look again every 10 seconds |
| 4 | legal-request.notice-channel-ask | actor.channel | build for legal-request.read-channel-ask | the message is taken as a mention | up to 1 minute; look again every 10 seconds |
| 5 | legal-request.read-channel-ask | actor.channel (Clavia) | reader | the Teams thread shows the reading and "Raise it as a request?" | up to 1 minute; look again every 10 seconds |
| 6 | legal-intake-settings.connect-gmail-mailbox | actor.legal-admin (Lena) | lead-in | legal@acme-gmail.example shows as Connected on Settings › Connectors | none |
| 7 | legal-request.listen-to-gmail | actor.channel (Gmail) | lead-in | Omar mails legal@acme-gmail.example "please review the Initech MSA"; his out-of-office reply to Clavia later is passed by | up to 5 minutes; look again every 30 seconds |
| 8 | legal-request.notice-channel-ask | actor.channel | build for legal-request.reply-to-mail-ask | the mail is taken as a mail ask | up to 5 minutes; look again every 30 seconds |
| 9 | legal-request.reply-to-mail-ask | actor.channel (Clavia) | reader | Omar gets one reply in the same mail thread with the reading and "Reply yes to raise it as a request." | up to 5 minutes; look again every 30 seconds |
| 10 | legal-intake-settings.disconnect-channel | actor.legal-admin (Lena) | lead-in | Gmail shows as not connected, with Connect | none |
| 11 | legal-request.listen-to-gmail | actor.channel (Gmail) | seen | Omar mails legal@acme-gmail.example again; nothing is heard and no reply comes | up to 5 minutes; look again every 30 seconds |

## journey.priya-asks-for-a-request-and-uses-the-slack-form · Priya asks Clavia for a request with no subject, picks the form, and Omar's typed ask is confirmed before it is raised

actor: actor.requester
goal: raise a contract request from Slack through the form, and see a typed ask confirmed with what it will raise before anything is made

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-intake-settings.connect-slack | actor.legal-admin (Lena) | lead-in | Slack shows Connected, and the grant lists the create shortcut and the file rights (dec.2026-11-21.connecting-slack-asks-for-the-form-and-files-grant) | none |
| 2 | legal-request.listen-to-slack | actor.channel (Slack) | lead-in | Priya writes "@Clavia create a request" in #deal-acme | up to 1 minute; look again every 10 seconds |
| 3 | legal-request.notice-channel-ask | actor.channel | build for legal-request.read-channel-ask | the message is taken as a tag of Clavia | up to 1 minute; look again every 10 seconds |
| 4 | legal-request.read-channel-ask | actor.channel (Clavia) | build for legal-request.offer-two-ways-to-ask | the ask says nothing about what it is for, so no reading is said | up to 1 minute; look again every 10 seconds |
| 5 | legal-request.offer-two-ways-to-ask | actor.channel (Clavia) | build for legal-request.open-slack-form | the thread shows two options, Type the details here and Fill in the request form; the Intake list shows nothing new | up to 1 minute; look again every 10 seconds |
| 6 | legal-request.open-slack-form | actor.requester (Priya) | reader | Priya presses Fill in the request form; the form asks what she needs, Ask legal a question or Get a contract drafted or reviewed; she closes it | none |
| 7 | legal-template.update | actor.legal-admin (Lena) | build for legal-request.submit-slack-form | Lena changes the wording of Mutual NDA on its page. It goes into the draft, and Mutual NDA stays Published at its version in use (legal-template.r.every-change-goes-into-the-draft) | none |
| 8 | legal-template.reclaim-into-the-draft | actor.editor-connector | change for legal-request.open-slack-form | Mutual NDA's open Word session closes. Its changes come into the draft and no version is made, so Mutual NDA is still Published at the same version (legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft) | up to 5 minutes; look again every 30 seconds |
| 9 | legal-request.open-slack-form | actor.requester (Priya) | reader | Priya opens the form from Slack's create shortcut, picks Get a contract drafted or reviewed, and Mutual NDA is offered | none |
| 10 | legal-request.submit-slack-form | actor.requester (Priya) | reader | Priya submits NDA with Acme, Mutual NDA, Acme Ltd, no due date; the form closes and no reading is shown (dec.2026-11-21.the-slack-form-raises-at-once) | up to 1 minute; look again every 10 seconds |
| 11 | legal-intake-settings.let-a-channel-caller-create | actor.channel | reader | the create run takes the form's call as the channel, keeping Priya as the submitter | up to 1 minute; look again every 10 seconds |
| 12 | legal-intake-settings.legal-intake-create-request | actor.channel | reader | RQ-2161 is on the Intake list with Source Slack, a first draft from Mutual NDA's last published version, without Lena's draft changes (legal-template.r.drafts-come-from-the-published-version), and no due date (dec.2026-11-21.a-form-with-no-due-date-has-none) | none |
| 13 | legal-request.listen-to-slack | actor.channel (Slack) | lead-in | Omar writes "@Clavia create a request to review the Globex MSA, their paper, no due date" in #ask-legal | up to 1 minute; look again every 10 seconds |
| 14 | legal-request.notice-channel-ask | actor.channel | build for legal-request.read-channel-ask | the message is taken as a tag of Clavia | up to 1 minute; look again every 10 seconds |
| 15 | legal-request.read-channel-ask | actor.channel (Clavia) | build for legal-request.raise-from-channel | no options are offered; the thread shows "I will raise: Globex MSA review. Type: Contract review. Details: review the Globex MSA. Raise it?" | up to 1 minute; look again every 10 seconds |
| 16 | legal-request.raise-from-channel | actor.requester (Omar) | build for legal-request.post-request-created-message | Ken says yes and nothing is raised; Omar says yes and RQ-2162 is made with that title, type and details | up to 1 minute; look again every 10 seconds |
| 17 | legal-request.post-request-created-message | actor.channel (Clavia) | seen | Omar's thread shows the one standard request-created message for RQ-2162, with its key details and a View request link to its requester view | up to 1 minute; look again every 10 seconds |
| 18 | legal-request.listen-to-slack | actor.channel (Slack) | lead-in | Omar edits his first message to "review the Globex MSA and the SOW" | up to 1 minute; look again every 10 seconds |
| 19 | legal-request.answer-an-edited-post | actor.channel (Clavia) | seen | RQ-2162 still has the details Omar first wrote, no second request is raised, and only Omar sees Clavia's note "RQ-2162 is already with legal, so editing this message doesn't change it. If something has changed, reply here and I'll add it." in the thread of his message | up to 1 minute; look again every 10 seconds |

## journey.priya-and-sam-talk-through-the-dm · Priya's form question becomes a request in her direct message, Sam asks her something, her answer and file come back, and she asks for news

actor: actor.requester
goal: follow a request raised from the Slack form without opening the app, and answer legal from the same direct message

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-request.open-slack-form | actor.requester (Priya) | lead-in | Priya opens the form from Slack's create shortcut and picks Ask legal a question | none |
| 2 | legal-request.submit-slack-form | actor.requester (Priya) | build for legal-request.post-request-created-message | Priya submits "Can we share the Acme pricing sheet with their auditor under our current NDA?" with the Acme NDA Word file attached; RQ-2160 is made, titled from her words, with that file as its document | up to 1 minute; look again every 10 seconds |
| 3 | legal-request.post-request-created-message | actor.channel (Clavia) | seen | Priya's direct message with Clavia shows the request-created message for RQ-2160, with Not assigned yet and no due date line | up to 1 minute; look again every 10 seconds |
| 4 | legal-request.submit-slack-form | actor.channel (Slack) | change for legal-request.save-channel-thread | Slack delivers the same submission again; no second request is made (q.legal-request-channel-a-form-submitted-twice, recommended) | up to 1 minute; look again every 10 seconds |
| 5 | legal-request.save-channel-thread | actor.channel | reader | RQ-2160's thread map names Priya's direct message with Clavia | up to 1 minute; look again every 10 seconds |
| 6 | legal-activity.legal-intake-update-field | actor.lawyer (Sam) | build for legal-activity.post-update-to-channel | Sam assigns RQ-2160 to himself | none |
| 7 | legal-activity.legal-intake-add-note | actor.lawyer (Sam) | build for legal-activity.send-reply-to-channel | Sam opens Message Priya and writes "Which auditor, and is there a signed NDA with them?"; a direct message has nobody else in the room, so no confirm is asked | none |
| 8 | legal-activity.send-reply-to-channel | actor.lawyer (Sam) | reader | Priya's direct message shows, as Clavia, "Sam (legal): Which auditor, and is there a signed NDA with them?"; her requester view shows it under Messages | up to 1 minute; look again every 10 seconds |
| 9 | legal-activity.take-channel-reply | actor.requester (Priya) | change for legal-activity.post-update-to-channel | Priya replies "Deloitte, NDA attached" with a Word file; RQ-2160's Activity shows her line marked Slack, Clavia says it was passed on, and asks her whether to add the file to the request's documents (dec.2026-11-21.clavia-asks-before-adding-a-thread-file) | up to 1 minute; look again every 10 seconds |
| 10 | legal-activity.post-update-to-channel | actor.channel (Clavia) | reader | Priya's direct message shows "Sam picked up RQ-2160." as one line, with no confirm asked, and no internal note of Sam's (dec.2026-11-21.every-requester-view-update-goes-to-the-thread) | up to 1 minute; look again every 10 seconds |
| 11 | legal-request.notice-channel-ask | actor.channel | build for legal-request.answer-update-ask | Priya writes "any update?" in the direct message | up to 1 minute; look again every 10 seconds |
| 12 | legal-request.answer-update-ask | actor.channel (Clavia) | seen | Clavia replies "Sam has RQ-2160. It is New." and RQ-2160's Activity holds no new line | up to 1 minute; look again every 10 seconds |


## journey.sam-tags-omar-and-lee-across-sources · Sam tags a requester with no account and a colleague on a Teams request, a comment that tags only the colleague stays in, and Clavia keeps legal's notes out of the conversation

actor: actor.lawyer
goal: ask the requester something through the conversation they asked in, with a colleague in the same message, while nothing legal keeps inside leaves the app

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-activity.legal-intake-add-note | actor.lawyer (Sam) | lead-in | RQ-2171 came from Omar's message in the Teams channel Partnerships; Omar has no account; Sam types @ in the Activity box and @Requester is offered first | none |
| 2 | legal-activity.legal-intake-add-note | actor.lawyer (Sam) | build for legal-activity.send-reply-to-channel | Sam picks @Requester and Lee Wong and writes "is the start date still 1 March?"; the room shows six others in Partnerships, two outside the deal team, and Sam confirms | none |
| 3 | legal-activity.send-reply-to-channel | actor.lawyer (Sam) | reader | the request's Teams conversation shows one message from Clavia, "Sam (legal): @Omar Haddad @Lee Wong is the start date still 1 March?", with Lee tagged because Teams has a user with lee@ourco.com; Omar's requester view shows it under Messages | up to 1 minute; look again every 10 seconds |
| 4 | legal-activity.post-update-to-channel | actor.channel (Clavia) | reader | the same message is not posted a second time as an update (q.legal-activity-channel-an-update-posted-once, recommended) | up to 1 minute; look again every 10 seconds |
| 5 | legal-activity.legal-intake-add-note | actor.lawyer (Sam) | change for legal-activity.send-reply-to-channel | Sam posts "@Lee Wong can you check the cap?" on RQ-2171, tagging Lee and not the requester | none |
| 6 | legal-activity.send-reply-to-channel | actor.channel (Clavia) | reader | the Teams conversation holds nothing new, and Lee is not tagged in Teams; the comment shows on RQ-2171's Activity only | up to 1 minute; look again every 10 seconds |
| 7 | legal-request.notice-channel-ask | actor.requester (Omar) | build for legal-request.answer-update-ask | Omar writes in the request's conversation "what did legal think of the start date?" | up to 1 minute; look again every 10 seconds |
| 8 | legal-request.answer-update-ask | actor.channel (Clavia) | seen | Clavia replies "This includes information that not everyone has permission to see. Open it in Clavia." (legal-request.answer-update-ask.r.what-the-view-in-clavia-message-says) with a link to RQ-2171 in Clavia, which Omar, with no account, opens by signing in (dec.2026-11-23.the-view-in-clavia-message-links-every-asker), and no word of legal's notes; RQ-2171's Activity holds no new line | up to 1 minute; look again every 10 seconds |

## journey.omar-asks-legal-by-email · Omar asks legal by email, gives the details when asked, follows his request by mail, and a second mail raises two requests

actor: actor.requester
goal: hand legal a contract by email without opening the app, follow it and answer legal from the same mail thread, while a mail that is not a legal matter is turned away

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-intake-settings.connect-outlook-mailbox | actor.legal-admin (Lena) | lead-in | legal@acme.example shows as Connected on Settings › Connectors | none |
| 2 | legal-request.listen-to-outlook | actor.channel (mailbox) | lead-in | Ken, in the company, mails legal@acme.example "My laptop will not start, who can fix it?" | up to 5 minutes; look again every 30 seconds |
| 3 | legal-request.notice-channel-ask | actor.channel | build for legal-request.reply-to-mail-ask | the mail is taken as a mail ask | up to 5 minutes; look again every 30 seconds |
| 4 | legal-request.reply-to-mail-ask | actor.channel (Clavia) | build for legal-request.turn-away-mail | Clavia finds the mail is not a legal matter, so no reading is sent | up to 5 minutes; look again every 30 seconds |
| 5 | legal-request.turn-away-mail | actor.channel (Clavia) | reader | Ken gets one reply in the same thread, made from the not-legal template, saying this is one for IT, with no name or address; the Intake list shows nothing new (q.legal-request-mail-a-mail-that-is-not-for-legal, recommended) | up to 5 minutes; look again every 30 seconds |
| 6 | legal-request.listen-to-outlook | actor.channel (mailbox) | lead-in | Omar, in the company, mails legal@acme.example "Can legal help me with something?" with no file | up to 5 minutes; look again every 30 seconds |
| 7 | legal-request.notice-channel-ask | actor.channel | build for legal-request.reply-to-mail-ask | the mail is taken as a mail ask | up to 5 minutes; look again every 30 seconds |
| 8 | legal-request.reply-to-mail-ask | actor.channel (Clavia) | build for legal-request.ask-for-mail-details | the mail does not say what Omar needs (q.legal-request-mail-what-says-what-they-need, recommended) | up to 5 minutes; look again every 30 seconds |
| 9 | legal-request.ask-for-mail-details | actor.channel (Clavia) | reader | Omar gets one reply in the same thread, made from the ask-for-details template, asking what he needs; the Intake list shows nothing new | up to 5 minutes; look again every 30 seconds |
| 10 | legal-request.listen-to-outlook | actor.channel (mailbox) | lead-in | Omar replies in the same thread "Please review the attached MSA by 5 December." with MSA.docx attached and no counterparty named | up to 5 minutes; look again every 30 seconds |
| 11 | legal-request.notice-channel-ask | actor.channel | build for legal-request.reply-to-mail-ask | Omar's reply is taken as the ask (legal-request.ask-for-mail-details.r.the-reply-is-the-request) | up to 5 minutes; look again every 30 seconds |
| 12 | legal-request.reply-to-mail-ask | actor.channel (Clavia) | build for legal-request.ask-for-missing-details | the ask is read as a contract review that names no counterparty and does not say whose paper it is | up to 5 minutes; look again every 30 seconds |
| 13 | legal-request.ask-for-missing-details | actor.channel (Clavia) | reader | Omar gets one reply to everyone on the mail asking in one message who it is with and whether it is our paper or theirs, with no form button (dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm); the Intake list still shows nothing new | up to 5 minutes; look again every 30 seconds |
| 14 | legal-request.ask-for-missing-details | actor.requester (Omar) | build for legal-request.reply-to-mail-ask | Omar replies "Globex Ltd, their paper" | up to 5 minutes; look again every 30 seconds |
| 15 | legal-request.reply-to-mail-ask | actor.channel (Clavia) | build for legal-request.raise-from-mail | Omar gets one reply with the reading, a review of the Globex Ltd MSA on their paper, needed by 5 December, and "Reply yes to raise it as a request."; the Intake list still shows nothing new | up to 5 minutes; look again every 30 seconds |
| 16 | legal-request.raise-from-mail | actor.requester (Omar) | build for legal-request.save-channel-thread | Omar replies "yes"; RQ-2210 is raised as Get a contract drafted or reviewed, with Source Outlook, MSA.docx as its one document, Needed by 5 December and the counterparty Globex Ltd; no draft is made from a template | up to 5 minutes; look again every 30 seconds |
| 17 | legal-request.save-channel-thread | actor.channel | reader | RQ-2210's thread map holds Omar's mail thread (legal-request.save-channel-thread.r.a-mail-request-keeps-its-mail-thread) | none |
| 18 | legal-request.post-request-created-message | actor.channel (Clavia) | seen | Omar's thread gets one "request created" email, its subject holding RQ-2210, with the key details and a link to RQ-2210's requester view, and it asks for nothing | up to 5 minutes; look again every 30 seconds |
| 19 | legal-activity.legal-intake-update-field | actor.lawyer (Sam) | build for legal-activity.post-update-to-channel | Sam assigns RQ-2210 to himself | none |
| 20 | legal-activity.legal-intake-add-note | actor.lawyer (Sam) | change for legal-activity.post-update-to-channel | Sam writes a note on RQ-2210, "check the Globex cap against our 2024 MSA", with no @-mention | none |
| 21 | legal-activity.post-update-to-channel | actor.channel (Clavia) | reader | Omar's thread gets one email to everyone on the mail, "Sam picked up RQ-2210.", with RQ-2210 in the subject and no link; Sam's note is in no email; no second email comes for the same update | up to 5 minutes; look again every 30 seconds |
| 22 | legal-activity.legal-intake-add-note | actor.lawyer (Sam) | build for legal-activity.send-reply-to-channel | Sam posts an Activity comment on RQ-2210, "@Omar which Globex company signs, Globex Ltd or Globex UK?" | none |
| 23 | legal-activity.send-reply-to-channel | actor.lawyer (Sam) | reader | Omar's thread gets one email made from the message-from-legal template with Sam's question, and Omar's requester view shows it under Messages | up to 5 minutes; look again every 30 seconds |
| 24 | legal-activity.take-channel-reply | actor.requester (Omar) | reader | Omar replies "Globex Ltd."; RQ-2210's Activity shows his line marked Outlook, and Clavia emails in the thread that it was passed on | up to 5 minutes; look again every 30 seconds |
| 25 | legal-activity.take-channel-reply | actor.requester (Joe, copied on the mail) | twice | Joe, copied on Omar's mail, replies to all "I can send the signed 2023 version"; RQ-2210's Activity shows his line under Joe's own name, marked Outlook | up to 5 minutes; look again every 30 seconds |
| 26 | legal-request.notice-channel-ask | actor.channel | build for legal-request.answer-update-ask | Omar replies in the thread "any update?" | up to 5 minutes; look again every 30 seconds |
| 27 | legal-request.answer-update-ask | actor.channel (Clavia) | seen | Omar's thread gets one email made from the update-answer template saying Sam has RQ-2210 and its status; RQ-2210's Activity holds no new line | up to 5 minutes; look again every 30 seconds |
| 28 | legal-request.listen-to-outlook | actor.channel (mailbox) | lead-in | Omar mails legal@acme.example a new mail "Two things: review the attached Initech NDA, and review the Initech SOW they will send later. Both are their paper, no due date." with Initech-NDA.docx attached | up to 5 minutes; look again every 30 seconds |
| 29 | legal-request.notice-channel-ask | actor.channel | build for legal-request.reply-to-mail-ask | the mail is taken as a mail ask | up to 5 minutes; look again every 30 seconds |
| 30 | legal-request.reply-to-mail-ask | actor.channel (Clavia) | build for legal-request.raise-from-mail | Omar gets one reply with the reading of two asks, an NDA review and an SOW review, both with Initech on their paper and no due date, so nothing is asked first, and "Reply yes to raise them." | up to 5 minutes; look again every 30 seconds |
| 31 | legal-intake-settings.connect-outlook-mailbox | actor.legal-admin (Lena) | change for legal-request.raise-from-mail | before Omar answers, Lena connects legal@acme.example again on Settings › Connectors after its sign-in ran out; it shows Connected, and Omar's thread is still the same thread | none |
| 32 | legal-request.raise-from-mail | actor.requester (Omar) | reader | Omar replies "yes" after the reconnect; only one pair of requests is raised: RQ-2211, the NDA review, holds Initech-NDA.docx, and RQ-2212, the SOW review, holds no file (q.legal-request-mail-which-file-goes-with-which-ask, recommended) | up to 5 minutes; look again every 30 seconds |
| 33 | legal-request.post-request-created-message | actor.channel (Clavia) | seen | Omar's new thread gets one "request created" email listing RQ-2211 and RQ-2212, each with its key details and link, and asking for nothing | up to 5 minutes; look again every 30 seconds |

## journey.priya-asks-legal-in-teams · Priya asks legal in her Teams 1:1 chat, edits her first ask and answers legal with Reply, and Omar uses the form from Clavia's option and lets a channel ask go with Not now

actor: actor.requester
goal: hand legal a contract review from Teams without opening the app, follow it and answer legal from the same 1:1 chat, while the form raises at once and a channel ask nobody confirms raises nothing

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-intake-settings.connect-teams | actor.legal-admin (Lena) | lead-in | Teams shows as Connected on Settings › Connectors; Lena named Contracts desk as legal's own Teams channel when she connected it, the one such channel, as for Slack (legal-intake-settings.connect-teams.r.which-channel-is-legals-own); no channel has a Request legal tab or a post from Clavia (dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab) | none |
| 2 | legal-request.show-teams-prompt-starters | actor.requester (Priya) | seen | Priya opens a 1:1 chat with Clavia; it shows Ask a legal question, Get a contract reviewed and Check on my requests, and no welcome message; she picks Get a contract reviewed and changes the words to "Review the Northwind order form, it is their paper, need it by Friday", with Northwind-order-form.docx attached | none |
| 3 | legal-request.listen-to-teams | actor.channel (Teams) | lead-in | Priya sends it, and it is heard once | up to 1 minute; look again every 10 seconds |
| 4 | legal-request.notice-channel-ask | actor.channel | build for legal-request.read-channel-ask | the message is taken as a 1:1 chat ask (legal-request.notice-channel-ask.r.teams-has-its-ways-in) | up to 1 minute; look again every 10 seconds |
| 5 | legal-request.read-channel-ask | actor.channel (Clavia) | build for legal-request.raise-from-channel | the reading finds a contract review | up to 1 minute; look again every 10 seconds |
| 6 | legal-request.raise-from-channel | actor.requester (Priya) | build for legal-request.post-request-created-message | the chat shows the confirm card, "Here's what I'll raise with legal. Shall I send it?", with Request, Type and the details read, and Raise request and Not now; Priya presses Raise request, and RQ-2302 is raised with Source Teams | up to 1 minute; look again every 10 seconds |
| 7 | legal-request.save-channel-thread | actor.channel | reader | RQ-2302's thread map names Priya's 1:1 chat with Clavia (legal-request.save-channel-thread.r.a-teams-request-is-joined-to-its-post-or-chat) | none |
| 8 | legal-request.post-request-created-message | actor.channel (Clavia) | build for legal-activity.notify-teams-activity-feed | Priya's chat gets one card, RQ-2302 created, with Request, Type, Status New, Assigned to Not assigned yet, the View in Clavia button and the line to use Reply on this card; it is the only message with a button from here on | up to 1 minute; look again every 10 seconds |
| 9 | legal-activity.notify-teams-activity-feed | actor.channel (Clavia) | reader | Priya's Teams Activity shows a badge and one item from Clavia for the card, with its first line, RQ-2301 created | up to 1 minute; look again every 10 seconds |
| 10 | legal-activity.legal-intake-add-note | actor.lawyer (Sam) | change for legal-activity.post-update-to-channel | Sam writes a note on RQ-2302, "check the Northwind cap", with no tag of the requester | none |
| 11 | legal-activity.legal-intake-update-field | actor.lawyer (Sam) | build for legal-activity.post-update-to-channel | Sam assigns RQ-2302 to himself | none |
| 12 | legal-activity.post-update-to-channel | actor.channel (Clavia) | change for legal-activity.notify-teams-activity-feed | Priya's chat gets one line naming the request, "Sam has picked up RQ-2302"; Sam's note is in no message | up to 1 minute; look again every 10 seconds |
| 13 | legal-activity.notify-teams-activity-feed | actor.channel (Clavia) | reader | Priya's Activity shows one more item, for the update, and still one for the card | up to 1 minute; look again every 10 seconds |
| 14 | legal-activity.legal-intake-add-note | actor.lawyer (Sam) | build for legal-activity.send-reply-to-channel | Sam posts an Activity comment on RQ-2302, "@Requester which entity signs?" | none |
| 15 | legal-activity.send-reply-to-channel | actor.lawyer (Sam) | build for legal-activity.notify-teams-activity-feed | Priya's 1:1 chat gets one message from Clavia starting "Sam (legal):", then his words, with no file; her requester view shows it under Messages (legal-activity.send-reply-to-channel.r.where-a-tag-goes-in-teams) | up to 1 minute; look again every 10 seconds |
| 16 | legal-activity.notify-teams-activity-feed | actor.channel (Clavia) | reader | Priya's Activity shows an item for Sam's message | up to 1 minute; look again every 10 seconds |
| 17 | legal-request.listen-to-teams | actor.channel (Teams) | lead-in | Priya uses Teams' Reply on Sam's message and writes "Acme Ltd" | up to 1 minute; look again every 10 seconds |
| 18 | legal-request.route-teams-chat-reply | actor.channel (Clavia) | build for legal-activity.take-channel-reply | the Reply goes to RQ-2302, the request of the message it replies to | up to 1 minute; look again every 10 seconds |
| 19 | legal-activity.take-channel-reply | actor.requester (Priya) | reader | RQ-2302's Activity shows "Acme Ltd" from Priya marked as from Teams, and Clavia confirms in the chat that it was sent to Sam | up to 1 minute; look again every 10 seconds |
| 20 | legal-request.listen-to-teams | actor.channel (Teams) | lead-in | Priya edits her first message to "need it by Thursday" | up to 1 minute; look again every 10 seconds |
| 21 | legal-request.answer-an-edited-post | actor.channel (Clavia) | build for legal-activity.notify-teams-activity-feed | RQ-2302 is unchanged, and only Priya gets Clavia's note that RQ-2302 is already with legal and to reply with anything new (q.legal-request-teams-where-the-edit-note-goes, recommended) | up to 1 minute; look again every 10 seconds |
| 22 | legal-activity.notify-teams-activity-feed | actor.channel (Clavia) | reader | Priya's Activity shows an item for the note | up to 1 minute; look again every 10 seconds |
| 23 | legal-request.listen-to-teams | actor.channel (Teams) | lead-in | Priya uses Reply on RQ-2302's card and writes "any update?" | up to 1 minute; look again every 10 seconds |
| 24 | legal-request.route-teams-chat-reply | actor.channel (Clavia) | build for legal-request.answer-update-ask | the Reply goes to RQ-2302 | up to 1 minute; look again every 10 seconds |
| 25 | legal-request.answer-update-ask | actor.channel (Clavia) | seen | Clavia replies in the chat with RQ-2302, With Sam and its status; RQ-2302's Activity holds no new line | up to 1 minute; look again every 10 seconds |
| 26 | legal-request.offer-two-ways-to-ask | actor.requester (Omar) | build for legal-request.open-teams-form | Omar writes "@Clavia can you create a request for me?" in the Teams channel Partnerships; Clavia replies to his post with the two options and Open the request form | up to 1 minute; look again every 10 seconds |
| 27 | legal-request.open-teams-form | actor.requester (Omar) | seen | Omar presses Open the request form; the form opens inside Teams and asks what he needs, then lists the templates New Request lists | none |
| 28 | legal-template.reclaim-into-the-draft | actor.editor-connector | change for legal-request.open-teams-form | a Word session on the Mutual NDA template closes; its changes come into the draft and no version is made (legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft) | up to 1 minute; look again every 10 seconds |
| 29 | legal-request.open-teams-form | actor.requester (Omar) | reader | Omar closes the form and opens it again from Clavia's option under his post in Partnerships; Get a contract drafted or reviewed with Our template still offers Mutual NDA, once | none |
| 30 | legal-request.submit-slack-form | actor.requester (Omar) | build for legal-request.post-request-created-message | Omar submits the title "Halcyon NDA", Our template Mutual NDA, the counterparty Halcyon and no due date; RQ-2304 is raised at once with no confirm card, a first draft from Mutual NDA's last published version, not from the Word changes in its draft (legal-template.r.drafts-come-from-the-published-version), and no due date (legal-request.submit-slack-form.r.the-teams-form-submits-the-same-way) | up to 1 minute; look again every 10 seconds |
| 31 | legal-request.post-request-created-message | actor.channel (Clavia) | seen | RQ-2304's card is a reply to Omar's post in Partnerships, as he started there and then filled in the form from Clavia's two options, and not in his 1:1 chat with Clavia or in Contracts desk (dec.2026-11-25.a-form-started-in-a-channel-stays-in-that-thread) | up to 1 minute; look again every 10 seconds |
| 32 | legal-request.notice-channel-ask | actor.requester (Omar) | build for legal-request.raise-from-channel | Omar tags Clavia in Partnerships with "Review the Halcyon MSA, it is theirs, no due date" | up to 1 minute; look again every 10 seconds |
| 33 | legal-request.raise-from-channel | actor.requester (Omar) | reader | the confirm card shows; Omar presses Not now; the card says it was not raised, and the Intake list shows no Halcyon MSA request | up to 1 minute; look again every 10 seconds |

## journey.priya-wants-to-create-an-nda · Priya tells Clavia she wants an NDA, is asked for what is missing, and confirms what it was told

actor: actor.requester
goal: raise an NDA from Slack by saying only that she wants one, and answer Clavia's ask for what is missing before anything is raised

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-template.update | actor.legal-admin (Lena) | build for legal-request.ask-for-missing-details | Lena changes the wording of Mutual NDA on its page. It goes into the draft, and Mutual NDA stays Published at its version in use (legal-template.r.every-change-goes-into-the-draft) | none |
| 2 | legal-template.reclaim-into-the-draft | actor.editor-connector | change for legal-request.ask-for-missing-details | Mutual NDA's open Word session closes. Its changes come into the draft and no version is made, so Mutual NDA is still Published at the same version (legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft) | up to 5 minutes; look again every 30 seconds |
| 3 | legal-request.listen-to-slack | actor.channel (Slack) | lead-in | Priya writes "@Clavia I want to create an NDA" in #deal-acme | up to 1 minute; look again every 10 seconds |
| 4 | legal-request.notice-channel-ask | actor.channel | build for legal-request.read-channel-ask | the message is taken as a tag of Clavia | up to 1 minute; look again every 10 seconds |
| 5 | legal-request.read-channel-ask | actor.channel (Clavia) | build for legal-request.ask-for-missing-details | the ask names a kind of agreement, so it is read as an agreement and no two options are offered | up to 1 minute; look again every 10 seconds |
| 6 | legal-request.ask-for-missing-details | actor.channel (Clavia) | reader | the thread shows one message: before this goes to legal, who is it with, is it our paper or theirs, and is there a due date, with Fill in the form instead; no two options; the Intake list shows nothing new | up to 1 minute; look again every 10 seconds |
| 7 | legal-request.ask-for-missing-details | actor.requester (Ken) | twice | Ken replies "Acme"; the thread thanks him and asks only whose paper it is and whether there is a due date (legal-request.ask-for-missing-details.r.who-may-give-the-missing-details) | up to 1 minute; look again every 10 seconds |
| 8 | legal-request.ask-for-missing-details | actor.requester (Priya) | twice | Priya replies "ours, no due date"; Clavia asks no question for the template: it picks Mutual NDA, the one Published template that fits an NDA on our side, under English law, in English, to name on the confirm (legal-request.ask-for-missing-details.r.which-template) | up to 1 minute; look again every 10 seconds |
| 9 | legal-request.raise-from-channel | actor.requester (Priya) | reader | the confirm shows Request NDA with Acme, Type NDA, Counterparty Acme, Our template Mutual NDA and no due date, with Raise request and Not now; Ken's press raises nothing, Priya's press raises RQ-2170, with a first draft from Mutual NDA's last published version, without Lena's draft changes (legal-template.r.drafts-come-from-the-published-version), and no due date (dec.2026-11-27.a-channel-ask-with-no-due-date-has-none) | up to 1 minute; look again every 10 seconds |
| 10 | legal-request.post-request-created-message | actor.channel (Clavia) | seen | Priya's thread shows the request-created message for RQ-2170 | up to 1 minute; look again every 10 seconds |

## journey.grace-and-matt-are-told-of-their-work · Grace is told in Slack that a routed request is hers, picks her digest time and reads her digest; Roger moves the request to Matt, who is told in Teams, and the next digests follow it

actor: actor.lawyer
goal: know at once, where I already work, when a request becomes mine, and get one list of what is mine every working day, at the time I chose

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | legal-intake-settings.let-a-channel-caller-create | actor.channel (the Slack form) | build for legal-intake-settings.legal-intake-create-request | Slack and Teams are both connected; Grace is found only in Slack and Matt only in Teams. Priya submits Clavia's request form in Slack for an NDA for partnership talks with Northwind, due Friday, and the create run takes the call from the form as the channel, though Priya is not signed in to the app | none |
| 2 | legal-intake-settings.legal-intake-create-request | actor.requester (Priya) | change for legal-activity.tell-the-assignee | the request is stored as RQ-1048, and the switched-on routing rule NDAs to Grace makes Grace its assignee | none |
| 3 | legal-activity.tell-the-assignee | actor.channel (Clavia) | build for legal-request.send-daily-digest | Grace's direct message with Clavia in Slack gets one message headed New assignment: RQ-1048 · NDA for partnership talks, Assigned by Clavia with the rule's name, Type NDA, From Priya, Counterparty Northwind, Due Friday, and Open in Clavia; pressing it opens RQ-1048's request page | up to 1 minute; look again every 10 seconds |
| 4 | ai-agent-user-setting.set-digest-time | actor.lawyer (Grace) | change for legal-request.send-daily-digest | Grace opens Settings in Clavia and, in her notification settings (screen.settings.notifications-digest), sets the daily digest's time to 8:30; Settings shows the daily digest on at 8:30, and Slack offers no picker of its own | none |
| 5 | legal-request.send-daily-digest | actor.daily-digest-timer | reader | at 8:30 Grace's time on the next working day, her Slack direct message gets Good morning, Grace, Below is your daily digest of tasks for that day, and a table with Ref no, What, Status, Due and From / waiting on, whose first row is RQ-1048, From Priya, due Friday | up to 5 minutes after 8:30; look again every minute |
| 6 | legal-activity.legal-intake-update-field | actor.legal-admin (Roger) | build for legal-activity.tell-the-assignee | Roger, a legal admin, reassigns RQ-1048 from Grace to Matt from the assignee menu; RQ-1048's Activity says Roger assigned it to Matt | none |
| 7 | legal-activity.tell-the-assignee | actor.channel (Clavia) | build for legal-activity.notify-teams-activity-feed | Matt's 1:1 chat with Clavia in Teams gets the New assignment card for RQ-1048, Assigned by Roger; Grace is sent nothing | up to 1 minute; look again every 10 seconds |
| 8 | legal-activity.notify-teams-activity-feed | actor.channel (Clavia) | reader | Matt's Teams Activity shows a badge and one item from Clavia whose first line is New assignment | up to 1 minute; look again every 10 seconds |
| 9 | legal-request.send-daily-digest | actor.daily-digest-timer | build for legal-activity.notify-teams-activity-feed | on the following working day, Grace's 8:30 digest no longer lists RQ-1048; Matt, who never picked a time, gets his in Teams at 9:00 his time, and RQ-1048 is in it (q.ai-agent-user-setting-which-notifications-a-person-sets, recommended: the digest is on until he turns it off) | up to 5 minutes after each time; look again every minute |
| 10 | legal-activity.notify-teams-activity-feed | actor.channel (Clavia) | reader | Matt's Teams Activity shows one more item, for the digest, whose first line is Good morning, Matt | up to 1 minute; look again every 10 seconds |
