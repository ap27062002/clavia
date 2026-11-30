---
id: book.answer-legal-review-table-share
kind: generated
title: What happens when someone does this: Share a review table and set who may do what
status: generated
---

# What happens when: Share a review table and set who may do what

Action `legal-review-table.share`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-table/share.md](../part-10-review-tables/legal-review-table/share.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Done" on Share and Export box (ours: the box's footer, last); the Edit — Can change the table and review every answer: everything the owner can, except Archive, Restore and Delete; can share with any role, but can't remove the owner kind on Roles a review table is shared with; the Review — Can review the rows assigned to them: verify, unverify, flag, edit an answer, restore an earlier value, re-run one answer, comment, review mode, Verify all, a bulk edit by chat after the confirm card, and export, on their own rows only; with no rows assigned, the grid and No rows are assigned to you yet kind on Roles a review table is shared with; the View — Can look at the table: open it, sort, filter, search, hide columns and wrap text for themselves, open a card read only, and comment and reply; no chat, no citations, no document view and no export. The default role for new people kind on Roles a review table is shared with; the action Comment on an answer of a review table, and @mention people; the action Assign review table rows to a person to review; the action Assign or unassign review table rows by asking Clavia in its chat.
- **Where the code starts it:** `screen.review-share-box.done`.
- **Its own rules:** 11 (11 decided).
- **Linked things it reaches:** 4 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-row.l.assignee → clear; legal-review-table.l.people → keep; legal-review-view.l.filter-people → clear; legal-review-view.l.person → cascade; people in legal-review-row.s.assigned → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner, an Edit person or a Legal Admin opens Share ▾ in the table's header, on its Share tab. They add
Legal people and Legal teams with a role (Edit, Review or View; View by default), change a person's role,
remove a person's access, and set General access: Restricted or Everyone in Legal (as View). Done saves it
all at once, says "Shared with N more people." or "Sharing updated.", and tells only the people newly
added (legal-review-table.tell-new-people). Removing a person takes the table off their list at once; a
Review person's rows are unassigned (legal-review-row.unassign). Nobody can change or remove the owner.
Copy link copies the table's address. Two other actions share as a step of their own: a comment's "Share
and send" gives View (legal-review-comment.add), and "Give Review and assign" gives Review
(legal-review-row.assign). Clavia never shares (conv.review-table-chat.r.share-change-roles-export-save-template).
Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-table/share.md](../part-10-review-tables/legal-review-table/share.md))

## 2. Rules it follows

#### legal-review-table.share.r.who-shares · Who shares, and what they may change
**The system shall** show Share ▾ with its Share tab, and accept a share, only from the table's owner, an Edit person or a Legal Admin while the table is Active, who may add Legal people and teams, change their roles and remove their access, but never change or remove the owner.
- Status: decided.
- Uses the test [legal-review-table.c.may-share](../part-10-review-tables/legal-review-table/00-about.md) (may share): the table is not read only, and the person is the owner, a Legal Admin or Edit. Edit people may give any role, Edit included; nobody may remove or change the owner
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-table.share.x.omar-has-no-share-tab: Given Omar has Review on "Supplier renewals". When Omar opens the table. Then no Share tab shows for him; a share call sent for Omar straight to the server is refused, and the people list does not change.
- Example legal-review-table.share.x.grace-shares-with-nina-and-omar: Given Grace has Edit on Matt's "Supplier renewals"; Nina and Omar are Legal Juniors with no role on it. When Grace opens Share ▾, picks Nina and Omar as chips with the role left at View, presses Share, then Done. Then People with access lists Matt (Owner), Grace (Edit), Nina (View) and Omar (View); "Shared with 2 more people." shows, and Nina and Omar are each told (legal-review-table.tell-new-people); read back: Nina reloads Review Tables; "Supplier renewals" is on her list, and opening it shows no chat and no Export.

#### legal-review-table.share.r.only-legal-people-legal-teams-can · A Non-legal person or team is never offered or saved
**If** a person or a team that is not on the Legal side reaches a share (typed in the box, or sent in a call), **then the system shall** never offer it and never save it (legal-review-table.r.only-legal-people-and-teams-can-be-added).
- Status: decided; open: q.legal-review-table-legal-teams.
- Example legal-review-table.share.x.priya-is-not-offered: Given Priya is a Non-legal Senior; the Procurement team is all Non-legal. When Grace types "Pri" and then "Procure" in the Add people box. Then neither Priya nor Procurement is listed; a call that adds Priya straight to the server is refused, and she gets no role.
- Example legal-review-table.share.x.grace-shares-with-nina-and-omar: Given Grace has Edit on Matt's "Supplier renewals"; Nina and Omar are Legal Juniors with no role on it. When Grace opens Share ▾, picks Nina and Omar as chips with the role left at View, presses Share, then Done. Then People with access lists Matt (Owner), Grace (Edit), Nina (View) and Omar (View); "Shared with 2 more people." shows, and Nina and Omar are each told (legal-review-table.tell-new-people); read back: Nina reloads Review Tables; "Supplier renewals" is on her list, and opening it shows no chat and no Export.

#### legal-review-table.share.r.add-people-teams-role-new-people · Add people and teams with one role, View by default
**When** a person adds people and teams on the Share tab, **the system shall** give the new people the one role picked for them (Edit, Review or View, kind.legal-review-share-role), View unless another is picked.
- Status: decided.
- Example legal-review-table.share.x.grace-shares-with-nina-and-omar: Given Grace has Edit on Matt's "Supplier renewals"; Nina and Omar are Legal Juniors with no role on it. When Grace opens Share ▾, picks Nina and Omar as chips with the role left at View, presses Share, then Done. Then People with access lists Matt (Owner), Grace (Edit), Nina (View) and Omar (View); "Shared with 2 more people." shows, and Nina and Omar are each told (legal-review-table.tell-new-people); read back: Nina reloads Review Tables; "Supplier renewals" is on her list, and opening it shows no chat and no Export.

#### legal-review-table.share.r.while-typing-legal-people-teams-whose · While typing, matching Legal people and teams not listed yet
**While** a person types in the Add people box, **the system shall** list the Legal people and Legal teams whose names match and who are not on the table yet, each with their email, and each team with how many people it has.
- Status: decided; open: q.legal-review-table-legal-teams.
- Example legal-review-table.share.x.typing-ni: Given Legal people Nina Park and Nikhil Rao, and the Legal team "Commercial Legal" of 6 people, exist; Nikhil already has View on the table. When Grace types "Ni" in the Add people box. Then Nina Park is listed with her email; Nikhil is not, as he is already listed; typing "Comm" lists "Commercial Legal" with "6 people"; read back: she picks Nina, presses Share and Done, and reopens Share ▾; Nina is listed under People with access and no longer offered while typing.

#### legal-review-table.share.r.picked-people-become-chips · Picked people become chips, and Share lists them
**When** a person picks a suggestion, **the system shall** show it as a chip in the box, offer Add more, remove the last chip on Backspace in the empty box, show a note of what the chosen role allows, and put the chips in People with access, with that role, when Share is pressed.
- Status: decided.
- Example legal-review-table.share.x.grace-shares-with-nina-and-omar: Given Grace has Edit on Matt's "Supplier renewals"; Nina and Omar are Legal Juniors with no role on it. When Grace opens Share ▾, picks Nina and Omar as chips with the role left at View, presses Share, then Done. Then People with access lists Matt (Owner), Grace (Edit), Nina (View) and Omar (View); "Shared with 2 more people." shows, and Nina and Omar are each told (legal-review-table.tell-new-people); read back: Nina reloads Review Tables; "Supplier renewals" is on her list, and opening it shows no chat and no Export.
- Example legal-review-table.share.x.backspace-takes-a-chip-off: Given Grace has picked Nina and Omar as chips, with Review chosen, and the note says what Review allows. When she presses Backspace in the empty box, then Share and Done. Then Omar's chip is gone; only Nina goes into People with access, with Review; read back: Grace reopens Share ▾; Nina has Review and Omar is not listed.

#### legal-review-table.share.r.people-with-access-and-their-roles · People with access: the owner first, then each person's role menu
**The system shall** list under People with access the owner first, marked "Owner" (and "(you)" when it is the viewer), with no menu, then each person and team with a role menu of Edit, Review, View and Remove access, and shall let an Edit person give any role, Edit included.
- Status: decided.
- Example legal-review-table.share.x.grace-gives-nina-edit: Given Grace has Edit; Nina has View. When Grace opens Nina's role menu, picks Edit and presses Done. Then "Sharing updated." shows; read back: Nina reloads the table; the pencil, Add files and Share ▾ now show for her.
- Example legal-review-table.share.x.nobody-changes-the-owner: Given Matt owns the table; Grace has Edit. When Grace looks at Matt's line under People with access, and a call to remove Matt is sent straight to the server. Then Matt's line reads "Owner" with no role menu and no Remove access; the call is refused, and Matt is still the owner.

#### legal-review-table.share.r.general-access · General access: Restricted or Everyone in Legal
**The system shall** offer General access as Restricted, "Only the people above can open it", which is the default, or Everyone in Legal, "Every Legal person can view it", which gives every Legal person not otherwise on the table View.
- Status: decided.
- Uses the test [legal-review-table.c.may-see](../part-10-review-tables/legal-review-table/00-about.md) (may see the table and open it): the person is on the Legal side and one of these holds: legal-review-table.c.is-owner; legal-review-table.c.is-legal-admin; they, or a Legal team they are in, are an item of legal-review-table.f.people with any role; or legal-review-table.f.general-access is everyone-in-legal (as View). While the table is Archived, only the owner and Legal Admins may see it (legal-review-table.r.archived-tables-only-for-owner-and-legal-admins)
- Example legal-review-table.share.x.everyone-in-legal: Given the table is Restricted; Lena is a Legal Junior with no role on it; Nina has Edit. When Grace picks Everyone in Legal under General access and presses Done. Then "Sharing updated." shows; read back: Lena reloads Review Tables; the table is on her list and opens as View, with no chat; Nina still has Edit.

#### legal-review-table.share.r.done-saves-people-roles-and-general-access · Done saves the people, roles and General access at once
**When** a person presses Done, **the system shall** save the people, their roles and General access as the box shows them, in one save, show legal-review-table.share.t.shared-with-n-more when people were added, or legal-review-table.share.t.sharing-updated when a role, a removal or General access changed (Done with nothing changed is q.legal-review-table-share-closed-without-done), and tell the people newly added (legal-review-table.tell-new-people); the owner stays as they were.
- Status: decided; open: q.legal-review-table-share-closed-without-done.
- Example legal-review-table.share.x.grace-shares-with-nina-and-omar: Given Grace has Edit on Matt's "Supplier renewals"; Nina and Omar are Legal Juniors with no role on it. When Grace opens Share ▾, picks Nina and Omar as chips with the role left at View, presses Share, then Done. Then People with access lists Matt (Owner), Grace (Edit), Nina (View) and Omar (View); "Shared with 2 more people." shows, and Nina and Omar are each told (legal-review-table.tell-new-people); read back: Nina reloads Review Tables; "Supplier renewals" is on her list, and opening it shows no chat and no Export.
- Example legal-review-table.share.x.everyone-in-legal: Given the table is Restricted; Lena is a Legal Junior with no role on it; Nina has Edit. When Grace picks Everyone in Legal under General access and presses Done. Then "Sharing updated." shows; read back: Lena reloads Review Tables; the table is on her list and opens as View, with no chat; Nina still has Edit.

#### legal-review-table.share.r.removing-person-takes-table-off-list · Removing a person takes the table off their list at once
**When** Done saves a person's Remove access, **the system shall** take the table off their list at once, close it if they have it open (legal-review-table.r.losing-access-closes-the-table-with-its-message), and keep their comments and review work in the table; whether they also leave the table's chat is legal-review-chat.r.leaving-the-table-leaves-the-chat, which waits on its question; what their assigned rows do is legal-review-table.share.r.removing-a-review-person-unassigns-their-rows for a Review person and legal-review-row.assign.r.an-assignee-who-loses-the-table for anyone else.
- Status: decided.
- Example legal-review-table.share.x.grace-removes-omar: Given Omar has Review and 10 assigned rows, 4 of them verified by him, and the table open. When Grace picks Remove access for Omar and presses Done. Then the table closes for Omar with "You don't have access to this review table. Ask its owner to share it."; his 10 rows are unassigned; his 4 verifications and his comments stay; read back: Omar reloads Review Tables; the table is not on his list, and Grace's Assigned to filter lists no rows for Omar.

#### legal-review-table.share.r.removing-a-review-person-unassigns-their-rows · Removing a Review person unassigns their rows
**When** Done saves the removal of a Review person, **the system shall** unassign every row assigned to them (legal-review-row.unassign), leaving their edits, verifications and comments.
- Status: decided; open: q.legal-review-table-review-role-changed.
- Example legal-review-table.share.x.grace-removes-omar: Given Omar has Review and 10 assigned rows, 4 of them verified by him, and the table open. When Grace picks Remove access for Omar and presses Done. Then the table closes for Omar with "You don't have access to this review table. Ask its owner to share it."; his 10 rows are unassigned; his 4 verifications and his comments stay; read back: Omar reloads Review Tables; the table is not on his list, and Grace's Assigned to filter lists no rows for Omar.

#### legal-review-table.share.r.copy-link-says-the-setting-chosen-in-the-box · Copy link says the General access chosen in the box now
**When** a person presses Copy link, **the system shall** copy the table's address and say legal-review-table.share.t.link-copied-every-legal-person when Everyone in Legal is chosen in the box at that moment, or legal-review-table.share.t.link-copied-only-people-with-access when Restricted is, whether or not Done has saved it.
- Status: decided.
- Example legal-review-table.share.x.copy-link-before-done: Given the table is saved as Restricted. When Grace picks Everyone in Legal in the box, presses Copy link before Done, then picks Restricted again and presses Copy link. Then the first says "Link copied. Every Legal person can open it."; the second says "Link copied. Only people with access can open it."; the table's address is on her clipboard both times; read back: Grace closes and reopens Share ▾; General access reads Restricted, as saved.

## 3. What happens to linked things

### Links this action changes

- **legal-review-row.l.assignee** (legal-review-row → n/a: a platform user of the tenant, which is not a record of this app and has no page): **clear**. A removed Review person's rows are unassigned; their work on the rows stays.
  - Rule [legal-review-table.share.r.removing-a-review-person-unassigns-their-rows](../part-10-review-tables/legal-review-table/share.md) · Removing a Review person unassigns their rows (its words are above).
- **legal-review-table.l.people** (legal-review-table → n/a: a platform user or a platform team of the tenant, neither a record of this app): **keep**. The people and teams saved by Done have the table on their lists with their roles; a person removed loses it at once.
  - Rule [legal-review-table.share.r.done-saves-people-roles-and-general-access](../part-10-review-tables/legal-review-table/share.md) · Done saves the people, roles and General access at once (its words are above).
- **legal-review-view.l.filter-people** (legal-review-view → n/a: a platform user of the tenant, which is not a record of this app and has no page): **clear**. Each Assigned to rule naming the removed person is taken out of every other person's view of the table; their other rules stay.
  - Rule [legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them](../part-10-review-tables/legal-review-view/00-about.md) (decided): **When** a person is removed from a table (legal-review-table.share) or leaves the company, **the system shall** erase their own view of that table at once, and take out of every other person's view of it each Assigned to filter rule that names them, leaving that person's other rules as they were.
- **legal-review-view.l.person** (legal-review-view → n/a: a platform user of the tenant, which is not a record of this app and has no page): **cascade**. A removed person's own view of the table (wrap, widths, hidden columns, sort, filters) is erased at once.
  - Rule [legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them](../part-10-review-tables/legal-review-view/00-about.md) · A person who leaves the table takes their view, and the filter rules naming them (its words are above).

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **clear**. A Review person who is removed has their rows unassigned and the table closes for them; a Review person who stays keeps their rows.
  - Rule [legal-review-table.share.r.removing-a-review-person-unassigns-their-rows](../part-10-review-tables/legal-review-table/share.md) · Removing a Review person unassigns their rows (its words are above).

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Edit — Can change the table and review every answer: everything the owner can, except Archive, Restore and Delete; can share with any role, but can't remove the owner (kind.legal-review-share-role.edit): the Edit — Can change the table and review every answer: everything the owner can, except Archive, Restore and Delete; can share with any role, but can't remove the owner kind on Roles a review table is shared with. Home: [kind.legal-review-share-role.edit](../part-10-review-tables/kinds-legal-review-share-role.md).
- Review — Can review the rows assigned to them: verify, unverify, flag, edit an answer, restore an earlier value, re-run one answer, comment, review mode, Verify all, a bulk edit by chat after the confirm card, and export, on their own rows only; with no rows assigned, the grid and No rows are assigned to you yet (kind.legal-review-share-role.review): the Review — Can review the rows assigned to them: verify, unverify, flag, edit an answer, restore an earlier value, re-run one answer, comment, review mode, Verify all, a bulk edit by chat after the confirm card, and export, on their own rows only; with no rows assigned, the grid and No rows are assigned to you yet kind on Roles a review table is shared with. Home: [kind.legal-review-share-role.review](../part-10-review-tables/kinds-legal-review-share-role.md).
- View — Can look at the table: open it, sort, filter, search, hide columns and wrap text for themselves, open a card read only, and comment and reply; no chat, no citations, no document view and no export. The default role for new people (kind.legal-review-share-role.view): the View — Can look at the table: open it, sort, filter, search, hide columns and wrap text for themselves, open a card read only, and comment and reply; no chat, no citations, no document view and no export. The default role for new people kind on Roles a review table is shared with. Home: [kind.legal-review-share-role.view](../part-10-review-tables/kinds-legal-review-share-role.md).

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-table.l.people: Edit — Can change the table and review every answer: everything the owner can, except Archive, Restore and Delete; can share with any role, but can't remove the owner (kind.legal-review-share-role.edit), Review — Can review the rows assigned to them: verify, unverify, flag, edit an answer, restore an earlier value, re-run one answer, comment, review mode, Verify all, a bulk edit by chat after the confirm card, and export, on their own rows only; with no rows assigned, the grid and No rows are assigned to you yet (kind.legal-review-share-role.review), View — Can look at the table: open it, sort, filter, search, hide columns and wrap text for themselves, open a card read only, and comment and reply; no chat, no citations, no document view and no export. The default role for new people (kind.legal-review-share-role.view).
- legal-review-view.l.filter-people: Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options, and for Pick list (many) Is matches when the answer includes the option. For Pick list columns, and for Assigned to (Me, No one, the people on the table) (kind.legal-review-filter-condition.pick-conditions).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **copy**: n/a, sharing is not copied; a duplicate is shared with nobody (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments).
- **deleted-link**: [legal-review-table.r.losing-access-closes-the-table-with-its-message](../part-10-review-tables/legal-review-table/00-about.md) · Losing access closes the table with its message (decided).
- **empty-input**: [q.legal-review-table-share-closed-without-done](../part-10-review-tables/legal-review-table/share.md). Open question: The Share box is closed without Done (or Done is pressed with nothing changed). What is saved?
- **input-while-busy**: [q.legal-review-table-share-box-while-saving](../part-10-review-tables/legal-review-table/share.md). Open question: What does the Share box do while Done's save is still running?
- **non-legal**: [legal-review-table.share.r.only-legal-people-legal-teams-can](../part-10-review-tables/legal-review-table/share.md) · A Non-legal person or team is never offered or saved (decided; open: q.legal-review-table-legal-teams).
- **outside**: [legal-review-table.tell-new-people.r.only-people-newly-added-are-told](../part-10-review-tables/legal-review-table/tell-new-people.md) · Only the people newly added are told, in the app and by email (decided).
- **outside-must-not-hold**: [legal-review-table.tell-new-people.r.what-the-notice-holds](../part-10-review-tables/legal-review-table/tell-new-people.md) · What the notice and the email hold (decided).
- **outside-value**: [legal-review-table.tell-new-people.r.what-the-notice-holds](../part-10-review-tables/legal-review-table/tell-new-people.md) · What the notice and the email hold (decided).
- **role-changed**: [q.legal-review-table-review-role-changed](../part-10-review-tables/legal-review-table/share.md). Open question: A Review person's role is changed to View or to Edit, not removed. What happens to the rows assigned to them?
- **same-time**: [q.legal-review-table-two-saves-at-once](../part-10-review-tables/legal-review-table/rename.md). Open question: Two people rename a table, or press Done in Share, at the same moment. Which change stands?
- **server-check**: [legal-review-table.share.r.who-shares](../part-10-review-tables/legal-review-table/share.md) · Who shares, and what they may change (decided).
- **time**: n/a, Done saves at once and its message has no Undo.
- **who-may**: [legal-review-table.share.r.who-shares](../part-10-review-tables/legal-review-table/share.md) · Who shares, and what they may change (decided).

## 8. Where the screen says something else

- screen.review-share-box.done shows: Shared with N more people.. What really happens: the people, roles and General access are saved; N counts the people newly added, a team counting as its people, and only they are told (rule [legal-review-table.share.r.done-saves-people-roles-and-general-access](../part-10-review-tables/legal-review-table/share.md)).
- screen.review-share-box.done shows: Sharing updated.. What really happens: Done saved a role change, a removal or General access, with nobody newly added, so nobody is told (rule [legal-review-table.share.r.done-saves-people-roles-and-general-access](../part-10-review-tables/legal-review-table/share.md)).
- screen.review-share-box.copy-link shows: Link copied. Every Legal person can open it.. What really happens: the table's address is copied; the words follow Everyone in Legal as chosen in the box now, saved or not, so it is true only once Done saves it (rule [legal-review-table.share.r.copy-link-says-the-setting-chosen-in-the-box](../part-10-review-tables/legal-review-table/share.md)).
- screen.review-share-box.copy-link shows: Link copied. Only people with access can open it.. What really happens: the table's address is copied; the words follow Restricted as chosen in the box now; a person not on the table who opens it is asked to get it shared (legal-review-chat.open-a-table.t.no-access) (rule [legal-review-table.share.r.copy-link-says-the-setting-chosen-in-the-box](../part-10-review-tables/legal-review-table/share.md)).
- screen.review-share-box.role shows: Can change the table and review every answer · Can review the rows assigned to them · Can look at the table. What really happens: the notes under Edit, Review and View: what each role on the table may do (kind.legal-review-share-role), the full list being legal-review-table.r.what-each-role-can-do (rule [legal-review-table.share.r.add-people-teams-role-new-people](../part-10-review-tables/legal-review-table/share.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them](../part-10-review-tables/legal-review-view/00-about.md) · A person who leaves the table takes their view, and the filter rules naming them (decided).
- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments](../part-10-review-tables/legal-review-table/duplicate.md) · Nothing of the review is copied (decided).
- [legal-review-table.r.losing-access-closes-the-table-with-its-message](../part-10-review-tables/legal-review-table/00-about.md) · Losing access closes the table with its message (decided).
- [legal-review-table.tell-new-people.r.only-people-newly-added-are-told](../part-10-review-tables/legal-review-table/tell-new-people.md) · Only the people newly added are told, in the app and by email (decided).
- [legal-review-table.tell-new-people.r.what-the-notice-holds](../part-10-review-tables/legal-review-table/tell-new-people.md) · What the notice and the email hold (decided).

## 10. Open questions on the way

- [q.legal-review-table-legal-teams](../part-10-review-tables/legal-review-table/share.md) (two-way door, open): The share list offers "Legal teams". Which teams are they? If no answer: the platform teams whose members are all on the Legal side.
- [q.legal-review-table-review-role-changed](../part-10-review-tables/legal-review-table/share.md) (two-way door, open): A Review person's role is changed to View or to Edit, not removed. What happens to the rows assigned to them? If no answer: to View: their rows are unassigned, as on a removal; to Edit: they keep their rows.
- [q.legal-review-table-share-box-while-saving](../part-10-review-tables/legal-review-table/share.md) (two-way door, open): What does the Share box do while Done's save is still running? If no answer: Done turns off and the box stays open until the save lands, then closes with the message; a refused save keeps the box open with the reason.
- [q.legal-review-table-share-closed-without-done](../part-10-review-tables/legal-review-table/share.md) (two-way door, open): The Share box is closed without Done (or Done is pressed with nothing changed). What is saved? If no answer: nothing: only Done saves, and Done with nothing changed saves nothing and shows no message.
- [q.legal-review-table-two-saves-at-once](../part-10-review-tables/legal-review-table/rename.md) (two-way door, open): Two people rename a table, or press Done in Share, at the same moment. Which change stands? If no answer: the later save wins, and the other person sees it live.

See also: [the legal-review-table page](../part-10-review-tables/legal-review-table/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
