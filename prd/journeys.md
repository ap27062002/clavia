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

This run wrote the Playbooks stories only (part-2-playbooks). They step into part 1 (the canvas and
the chat) and part 7 (a contract review) where a playbook is read there.
The main-flow stories across every part, and the stories of parts 4 and others, are still owed.

The people in these stories are made up:
- Ana, a Senior lawyer (actor.lawyer). She owns most playbooks here.
- Ben, a Junior lawyer (actor.lawyer). He may open the chat behind Ana's "Vendor MSA", so he is an editor of it.
- Raj, a Senior lawyer (actor.lawyer). He is erased from the platform part way through one story.
- Lena, an Admin on the Legal team (actor.legal-admin).
- Nora, a Non-Legal person (actor.requester).
- C1 and C2 are contracts whose reviews are under way. No action of this book starts a review, so each
  story says which version the review pinned.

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
| 9 | canvas.open-playbook | actor.legal-admin (Lena) | seen: a gone owner | Raj has been erased from the platform. Lena opens the list: Vendor MSA's Owner column says "Deleted user" and the rest of the row draws as usual. Vendor MSA opens | none |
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
