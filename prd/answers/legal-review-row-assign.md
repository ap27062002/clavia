---
id: book.answer-legal-review-row-assign
kind: generated
title: What happens when someone does this: Assign review table rows to a person to review
status: generated
---

# What happens when: Assign review table rows to a person to review

Action `legal-review-row.assign`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-row/assign.md](../part-10-review-tables/legal-review-row/assign.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Give Review and assign" on Assign menu (ours: the Give Review ask, second); "a person, with (you); for one row the current assignee ticked" on Assign menu (ours: the assign menu: who can review every row or is on the table as Review, then under Will get Review every other Legal person; a person without Review opens the Give Review ask first); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the assigned the row to <name> (on every answer in the row) kind on Answer history events; the Review — Can review the rows assigned to them: verify, unverify, flag, edit an answer, restore an earlier value, re-run one answer, comment, review mode, Verify all, a bulk edit by chat after the confirm card, and export, on their own rows only; with no rows assigned, the grid and No rows are assigned to you yet kind on Roles a review table is shared with.
- **Where the code starts it:** `screen.review-assign-menu.person`, `screen.review-assign-menu.give-review-confirm`.
- **Its own rules:** 13 (10 decided, 3 unknown).
- **Linked things it reaches:** 2 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-reading.l.rows → keep; legal-review-row.l.assignee → keep; people in legal-review-row.s.assigned → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner, an Edit person or a Legal Admin opens **Assign** from the toolbar, a row's ⋯, the
selection bar or the head of the document view's answers panel, and picks a person in the assign
menu. The rows become that person's to review: one assignee per row. Picking a Legal person who has
no access, or only View, first asks to give them Review (legal-review-table.share). The rows'
answers each record the assignment in their History, and the person is told
(legal-review-row.tell-the-assignee). A message with Undo follows. Nothing of it is built
(`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-row/assign.md](../part-10-review-tables/legal-review-row/assign.md))

## 2. Rules it follows

#### legal-review-row.assign.r.owner-edit-legal-admins-assign-review · Only the owner, Edit and Legal Admins assign
**If** a Review or View person tries to assign rows, or pass their rows on, or the table is archived, **then the system shall** show them no Assign anywhere and refuse the call on the server.
- Status: decided.
- Uses the test [legal-review-table.c.may-assign](../part-10-review-tables/legal-review-table/00-about.md) (may assign rows): the table is not read only, and the person is the owner, a Legal Admin or Edit. Review and View can't assign or pass rows on
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-row.assign.x.nina-cannot-pass-rows-on: Given rows 2 and 5 are Nina's; she has Review; Tom has View. When Nina opens row 2's ⋯, and an assign of row 2 to Tom is sent in her name. Then neither Nina nor Tom sees Assign on the toolbar, a row's ⋯ or the selection bar; the server refuses the call; row 2 is still Nina's; read back: Grace reopens the table and row 2's face is Nina's.
- Example legal-review-row.assign.x.grace-assigns-the-brightline-rows: Given Grace owns "Supplier renewals"; her filter shows the 5 Brightline Hosting rows; one of them is assigned to Matt; Nina has Review. When with nothing ticked, Grace presses the toolbar's Assign, reads "Assign 5 rows to", and picks Nina. Then 4 rows become Nina's; Matt's row stays his; "4 rows assigned to Nina Shah." shows with "One row already assigned to someone else was left as it was." and Undo; every answer of the 4 rows has a History line "assigned the row to Nina Shah"; read back: Nina opens the table and her progress line reads 4 assigned to you.

#### legal-review-row.assign.r.row-assignee-time-can-anyone-table · A row has one assignee, anyone on the table but View
**When** a person who may assign picks someone in the assign menu, **the system shall** make that one person the assignee of each row assigned, whoever had it before, where the assignee may be the owner, an Edit person, a Legal Admin or a Review person on the table, never a View person, and an Unreadable row may be assigned like any other, its name and file left as they are.
- Status: decided.
- Uses the test [legal-review-row.c.is-assigned-to-them](../part-10-review-tables/legal-review-row/00-about.md) (is one of the person's own rows): the row's assignee (legal-review-row.f.assignee) is the person. "Own rows" in the role table means these rows (legal-review-table.c.may-review-the-row)
- Example legal-review-row.assign.x.grace-assigns-the-brightline-rows: Given Grace owns "Supplier renewals"; her filter shows the 5 Brightline Hosting rows; one of them is assigned to Matt; Nina has Review. When with nothing ticked, Grace presses the toolbar's Assign, reads "Assign 5 rows to", and picks Nina. Then 4 rows become Nina's; Matt's row stays his; "4 rows assigned to Nina Shah." shows with "One row already assigned to someone else was left as it was." and Undo; every answer of the 4 rows has a History line "assigned the row to Nina Shah"; read back: Nina opens the table and her progress line reads 4 assigned to you.
- Example legal-review-row.assign.x.while-a-reading-runs: Given a re-run of Notice period is reading rows 1 to 54 and a column preview waits behind it. When Grace assigns rows 10 to 20 to Nina. Then the rows are Nina's at once; the re-run goes on and the preview still waits; read back: when the re-run ends, Nina reopens the table and rows 10 to 20 are hers with their new answers.

#### legal-review-row.assign.r.one-assignee-per-row · Assigning a row to someone else takes it from its earlier assignee
**When** a row that has an assignee is assigned to another person from its ⋯, the selection bar or the answers panel, **the system shall** take it from the earlier assignee, keeping their edits, verifications and comments on its answers.
- Status: decided.
- Example legal-review-row.assign.x.row-2-goes-to-priya: Given row 2 is Nina's and she verified 3 of its answers; Priya Rao is a Legal Junior with View on the table. When Matt opens row 2's ⋯ › Assign, picks Priya under Will get Review, reads "Give Priya Rao Review?" and picks Give Review and assign. Then Priya now has Review and row 2 is hers; "1 rows assigned to Priya Rao, who now has Review." shows with Undo; Nina no longer has row 2; her 3 verifications stay on its answers; read back: Priya reopens the table and may verify row 2's answers; Nina's progress line no longer counts it.

#### legal-review-row.assign.r.toolbar-assign-ticked-rows-none-ticked · The toolbar's Assign takes the ticked rows, or every row in view
**When** the toolbar's Assign is used, **the system shall** assign the ticked rows, or, with none ticked, every row in the person's view after their filters (legal-review-view.f.filters).
- Status: decided.
- Example legal-review-row.assign.x.grace-assigns-the-brightline-rows: Given Grace owns "Supplier renewals"; her filter shows the 5 Brightline Hosting rows; one of them is assigned to Matt; Nina has Review. When with nothing ticked, Grace presses the toolbar's Assign, reads "Assign 5 rows to", and picks Nina. Then 4 rows become Nina's; Matt's row stays his; "4 rows assigned to Nina Shah." shows with "One row already assigned to someone else was left as it was." and Undo; every answer of the 4 rows has a History line "assigned the row to Nina Shah"; read back: Nina opens the table and her progress line reads 4 assigned to you.

#### legal-review-row.assign.r.toolbar-nothing-ticked-rows-already-assigned · With nothing ticked, rows already assigned to others are left as they are
**While** the toolbar's Assign acts with nothing ticked, **the system shall** leave every row in view that is already assigned to someone other than the person picked as it is, and say how many with legal-review-row.assign.t.left-as-they-were.
- Status: decided.
- Example legal-review-row.assign.x.grace-assigns-the-brightline-rows: Given Grace owns "Supplier renewals"; her filter shows the 5 Brightline Hosting rows; one of them is assigned to Matt; Nina has Review. When with nothing ticked, Grace presses the toolbar's Assign, reads "Assign 5 rows to", and picks Nina. Then 4 rows become Nina's; Matt's row stays his; "4 rows assigned to Nina Shah." shows with "One row already assigned to someone else was left as it was." and Undo; every answer of the 4 rows has a History line "assigned the row to Nina Shah"; read back: Nina opens the table and her progress line reads 4 assigned to you.

#### legal-review-row.assign.r.the-menu-heading · The assign menu searches people, and names how many rows
**The system shall** head the assign menu with a Search people box, and with "Assign N rows to" when more than one row is assigned.
- Status: decided.
- Example legal-review-row.assign.x.grace-assigns-the-brightline-rows: Given Grace owns "Supplier renewals"; her filter shows the 5 Brightline Hosting rows; one of them is assigned to Matt; Nina has Review. When with nothing ticked, Grace presses the toolbar's Assign, reads "Assign 5 rows to", and picks Nina. Then 4 rows become Nina's; Matt's row stays his; "4 rows assigned to Nina Shah." shows with "One row already assigned to someone else was left as it was." and Undo; every answer of the 4 rows has a History line "assigned the row to Nina Shah"; read back: Nina opens the table and her progress line reads 4 assigned to you.

#### legal-review-row.assign.r.who-the-menu-lists · The menu lists who can review, then who will get Review
**The system shall** list in the assign menu first the people who can review every row or are on the table as Review (the owner, Edit people, Legal Admins and Review people), the person themselves with "(you)" and, for one row, its current assignee ticked; then, under Will get Review, every other Legal person, View people included; and never a Non-legal person.
- Status: decided.
- Example legal-review-row.assign.x.the-menu-for-row-2: Given "Supplier renewals" has owner Grace, Matt with Edit, Nina with Review (row 2 is hers), Tom with View; Priya Rao is a Legal Junior not on it; Sam is Non-legal. When Matt opens row 2's ⋯ › Assign. Then the first list shows Grace, Matt (you), the Legal Admins and Nina, ticked; under Will get Review are Tom, Priya and every other Legal person; Sam is in neither list.

#### legal-review-row.assign.r.no-one-matches · The menu says when no one matches the search
**While** no person matches the Search people words, **the system shall** show "No one matches." in the menu and assign nothing.
- Status: decided.
- Example legal-review-row.assign.x.no-one-called-zed: Given no Legal person's name holds "Zed". When Grace types Zed in Search people. Then the menu says "No one matches." and nothing is assigned; read back: the rows keep their assignees when Grace reopens the table.

#### legal-review-row.assign.r.a-person-without-review-is-asked-about-and-given-it · A Legal person without Review is given it, after asking
**When** a person who may assign picks a Legal person who has no access to the table, or only View, **the system shall** ask legal-review-row.assign.t.give-review with Cancel and Give Review and assign, and on Give Review and assign give them Review through legal-review-table.share, assign the rows, and say legal-review-row.assign.t.who-now-has-review.
- Status: decided.
- Example legal-review-row.assign.x.row-2-goes-to-priya: Given row 2 is Nina's and she verified 3 of its answers; Priya Rao is a Legal Junior with View on the table. When Matt opens row 2's ⋯ › Assign, picks Priya under Will get Review, reads "Give Priya Rao Review?" and picks Give Review and assign. Then Priya now has Review and row 2 is hers; "1 rows assigned to Priya Rao, who now has Review." shows with Undo; Nina no longer has row 2; her 3 verifications stay on its answers; read back: Priya reopens the table and may verify row 2's answers; Nina's progress line no longer counts it.

#### legal-review-row.assign.r.ticks-cleared-answer-row-records-history · The ticks clear, every answer records it, and the person is told
**When** rows are assigned, **the system shall** clear the ticks, write in the History of each answer of each row "assigned the row to <name>" with who and when, start legal-review-row.tell-the-assignee, and say legal-review-row.assign.t.n-rows-assigned with Undo.
- Status: decided.
- Example legal-review-row.assign.x.grace-assigns-the-brightline-rows: Given Grace owns "Supplier renewals"; her filter shows the 5 Brightline Hosting rows; one of them is assigned to Matt; Nina has Review. When with nothing ticked, Grace presses the toolbar's Assign, reads "Assign 5 rows to", and picks Nina. Then 4 rows become Nina's; Matt's row stays his; "4 rows assigned to Nina Shah." shows with "One row already assigned to someone else was left as it was." and Undo; every answer of the 4 rows has a History line "assigned the row to Nina Shah"; read back: Nina opens the table and her progress line reads 4 assigned to you.

#### legal-review-row.assign.r.undo-gives-the-rows-back · Undo gives the rows back to who had them
**When** the person presses Undo on an assign's message within its 10 seconds, **the system shall** give each row back to the assignee it had before, or none, take back the Review the assign gave, and write that in each answer's History.
- Status: unknown; open: q.legal-review-row-assign-undo.
- Example legal-review-row.assign.x.grace-undoes: Given Grace assigned rows 3 and 4, which were Matt's, to Priya, which gave Priya Review. When she presses Undo within 10 seconds. Then rows 3 and 4 are Matt's again and Priya no longer has Review; read back: Priya reopens the table and has no rows to review.

#### legal-review-row.assign.r.two-assigns-at-once · Two assigns of one row at once: the later wins
**When** two people assign the same row at once, **the system shall** keep the later assignment, show it to both live, and tell only the person who has the row at the end.
- Status: unknown; open: q.legal-review-row-two-assigns-at-once.
- Example legal-review-row.assign.x.grace-and-matt-assign-row-7: Given Grace and Matt both have row 7's assign menu open. When Grace picks Nina and, a moment later, Matt picks Priya. Then row 7 is Priya's; both see her face on it live; only Priya is told; read back: Nina reopens the table and row 7 is not hers.

#### legal-review-row.assign.r.an-assignee-who-loses-the-table · An assignee who can no longer open the table loses their rows
**If** an assignee can no longer open the table other than as a removed Review person (an Edit person or a Legal Admin taken off the share list, a Legal Admin who is no longer one and is not shared, or a person whose side changes to Non-legal), **then the system shall** unassign their rows (legal-review-row.unassign), as legal-review-table.share.r.removing-a-review-person-unassigns-their-rows does for a Review person, leaving their edits, verifications and comments, and take them off the table.
- Status: unknown; open: q.legal-review-row-assignee-loses-access.
- Uses the test [legal-review-table.c.may-see](../part-10-review-tables/legal-review-table/00-about.md) (may see the table and open it): the person is on the Legal side and one of these holds: legal-review-table.c.is-owner; legal-review-table.c.is-legal-admin; they, or a Legal team they are in, are an item of legal-review-table.f.people with any role; or legal-review-table.f.general-access is everyone-in-legal (as View). While the table is Archived, only the owner and Legal Admins may see it (legal-review-table.r.archived-tables-only-for-owner-and-legal-admins)
- Example legal-review-row.assign.x.lena-moves-to-finance: Given Lena has Review with rows 8 and 9; her side changes from Legal to Finance. When Grace next opens the table. Then Lena's list has no Review Tables item (legal-review-table.r.non-legal-people-never-see-a-table); what rows 8 and 9 show waits on q.legal-review-row-assignee-loses-access; with the recommended answer, they have no assignee and Lena is no longer on the table.
- Example legal-review-row.assign.x.omar-loses-edit: Given Omar has Edit on "Supplier renewals" and 6 rows assigned to him. When Grace removes his access in Share and presses Done. Then the table leaves Omar's list at once (legal-review-table.share.r.removing-person-takes-table-off-list); what his 6 rows show waits on q.legal-review-row-assignee-loses-access; with the recommended answer, they have no assignee, Assign's menu ticks nobody for them, and his edits and comments stay.

## 3. What happens to linked things

### Links this action changes

- **legal-review-reading.l.rows** (legal-review-reading → legal-review-row): **keep**. A reading running or waiting over the rows goes on; its answers land on rows that now have their new assignee.
  - Rule [legal-review-row.assign.r.row-assignee-time-can-anyone-table](../part-10-review-tables/legal-review-row/assign.md) · A row has one assignee, anyone on the table but View (its words are above).
- **legal-review-row.l.assignee** (legal-review-row → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The person's user record is not touched; the row stores their id as its assignee, and they may be given Review on the table.
  - Rule [legal-review-row.assign.r.row-assignee-time-can-anyone-table](../part-10-review-tables/legal-review-row/assign.md) · A row has one assignee, anyone on the table but View (its words are above).

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **clear**. The earlier assignee of a row assigned from its ⋯, the selection bar or the answers panel loses it, keeping their work on it; from the toolbar with nothing ticked their rows stay theirs.
  - Rule [legal-review-row.assign.r.one-assignee-per-row](../part-10-review-tables/legal-review-row/assign.md) · Assigning a row to someone else takes it from its earlier assignee (its words are above).

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- assigned the row to <name> (on every answer in the row) (kind.legal-review-answer-event.assigned): the assigned the row to <name> (on every answer in the row) kind on Answer history events. Home: [kind.legal-review-answer-event.assigned](../part-10-review-tables/kinds-legal-review-answer-event.md).
- Review — Can review the rows assigned to them: verify, unverify, flag, edit an answer, restore an earlier value, re-run one answer, comment, review mode, Verify all, a bulk edit by chat after the confirm card, and export, on their own rows only; with no rows assigned, the grid and No rows are assigned to you yet (kind.legal-review-share-role.review): the Review — Can review the rows assigned to them: verify, unverify, flag, edit an answer, restore an earlier value, re-run one answer, comment, review mode, Verify all, a bulk edit by chat after the confirm card, and export, on their own rows only; with no rows assigned, the grid and No rows are assigned to you yet kind on Roles a review table is shared with. Home: [kind.legal-review-share-role.review](../part-10-review-tables/kinds-legal-review-share-role.md).

History types it writes, and the triggers that listen to them:

- assigned the row to <name> (on every answer in the row) (kind.legal-review-answer-event.assigned). Triggers that listen: none.

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.rows: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint or Google Drive, Add and read them on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Re-run column, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Update on changed files: the changed files of a watched folder are read again for every column, as a re-run; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).

## 6. History rows it writes

- [legal-review-answer.history.events](../part-10-review-tables/legal-review-answer/00-about.md): one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. The values in bold are contract terms read from the document, not personal data. What a line copies and how long it stays is dec.2026-11-30.answer-history-lives-as-long-as-the-answer; where it is stored is the developers'. Copies: legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by. Name readable after the target is deleted: yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read. Kept for: as long as the answer, erased with the row, the column or the table (dec.2026-11-30.answer-history-lives-as-long-as-the-answer).
- A person's history row of type assigned the row to <name> (on every answer in the row) (kind.legal-review-answer-event.assigned); see [kind.legal-review-answer-event.assigned](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **call-fails**: n/a, the assign writes only its rows' assignee, in one save; a Review that legal-review-table.share fails to give stops it before any row changes.
- **changed-while-open**: [legal-review-row.assign.r.two-assigns-at-once](../part-10-review-tables/legal-review-row/assign.md) · Two assigns of one row at once: the later wins (unknown; open: q.legal-review-row-two-assigns-at-once).
- **confirm-first**: [legal-review-row.assign.r.a-person-without-review-is-asked-about-and-given-it](../part-10-review-tables/legal-review-row/assign.md) · A Legal person without Review is given it, after asking (decided).
- **copy**: n/a, a duplicate copies no assignment (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments).
- **deleted-link**: [legal-review-row.assign.r.an-assignee-who-loses-the-table](../part-10-review-tables/legal-review-row/assign.md) · An assignee who can no longer open the table loses their rows (unknown; open: q.legal-review-row-assignee-loses-access).
- **empty-input**: [legal-review-row.assign.r.no-one-matches](../part-10-review-tables/legal-review-row/assign.md) · The menu says when no one matches the search (decided).
- **input-while-busy**: n/a, the assign sends nothing out (its outside case is n/a); the menu closes on a pick.
- **outside**: n/a, the assign sends nothing itself; the in-app notice, the digest and the email are legal-review-row.tell-the-assignee.
- **part-done**: n/a, the assign writes only its rows' assignee; the Review it gives is given first by legal-review-table.share, which, if refused, stops the assign.
- **read-cap**: n/a, with nothing ticked the toolbar's Assign takes every row in the person's view, at most 10,000 (legal-review-table.r.at-most-10000-documents), not only the rows drawn on screen.
- **same-time**: [legal-review-row.assign.r.two-assigns-at-once](../part-10-review-tables/legal-review-row/assign.md) · Two assigns of one row at once: the later wins (unknown; open: q.legal-review-row-two-assigns-at-once).
- **server-check**: [legal-review-row.assign.r.owner-edit-legal-admins-assign-review](../part-10-review-tables/legal-review-row/assign.md) · Only the owner, Edit and Legal Admins assign (decided).
- **time**: [legal-review-row.assign.r.undo-gives-the-rows-back](../part-10-review-tables/legal-review-row/assign.md) · Undo gives the rows back to who had them (unknown; open: q.legal-review-row-assign-undo).
- **who-may**: [legal-review-row.assign.r.owner-edit-legal-admins-assign-review](../part-10-review-tables/legal-review-row/assign.md) · Only the owner, Edit and Legal Admins assign (decided).

## 8. Where the screen says something else

- screen.review-assign-menu.person shows: N rows assigned to <name>. Undo. What really happens: the rows are that person's to review; each of their answers records it in History; the person is told in the app, in their digest and by email; Undo (screen.review-toast.undo) within 10 seconds gives the rows back (rule [legal-review-row.assign.r.ticks-cleared-answer-row-records-history](../part-10-review-tables/legal-review-row/assign.md)).
- screen.review-assign-menu.give-review-confirm shows: N rows assigned to <name>, who now has Review. Undo. What really happens: the person was given Review on the table, may verify and edit their own rows, and sees the rest of the table read only (rule [legal-review-row.assign.r.a-person-without-review-is-asked-about-and-given-it](../part-10-review-tables/legal-review-row/assign.md)).
- screen.review-assign-menu.person shows: One row already assigned to someone else was left as it was. / N rows already assigned to others were left as they were.. What really happens: the toolbar's Assign with nothing ticked did not take those rows from their assignees (rule [legal-review-row.assign.r.toolbar-nothing-ticked-rows-already-assigned](../part-10-review-tables/legal-review-row/assign.md)).
- screen.review-assign-menu.give-review-confirm shows: Give <name> Review? <name> can’t review answers in this table yet. Assigning this row (these rows) gives <First> Review, so they can verify and edit the rows assigned to them. Cancel · Give Review and assign. What really happens: Give Review and assign adds the person to the table with Review through Share, then assigns the rows; Cancel changes nothing (rule [legal-review-row.assign.r.a-person-without-review-is-asked-about-and-given-it](../part-10-review-tables/legal-review-row/assign.md)).
- screen.review-assign-menu.search shows: No one matches.. What really happens: no Legal person's name matches the search; nothing is assigned (rule [legal-review-row.assign.r.no-one-matches](../part-10-review-tables/legal-review-row/assign.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments](../part-10-review-tables/legal-review-table/duplicate.md) · Nothing of the review is copied (decided).
- [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).

## 10. Open questions on the way

- [q.legal-review-row-assign-undo](../part-10-review-tables/legal-review-row/assign.md) (two-way door, open): An assign is undone within its 10 seconds. Does Undo also take back the Review the assign gave, and the notice already sent? If no answer: the rows go back to who had them, the Review given is taken back, and the History says so; the email already sent stays sent.
- [q.legal-review-row-assignee-loses-access](../part-10-review-tables/legal-review-row/assign.md) (two-way door, open): The request unassigns rows only when a Review person is removed, but the owner, an Edit person or a Legal Admin may hold rows too. A person with assigned rows can no longer open the table some other way (an Edit person or Legal Admin taken off the share list, a Legal Admin who is no longer one and is not shared, or a person whose side changes to Non-legal). What happens to their rows? If no answer: their rows are unassigned and they leave the table.
- [q.legal-review-row-two-assigns-at-once](../part-10-review-tables/legal-review-row/assign.md) (two-way door, open): Two people assign the same row to different people at the same moment. Who has it? If no answer: the later save wins, both see it live, and only the final assignee is told.

See also: [the legal-review-row page](../part-10-review-tables/legal-review-row/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
