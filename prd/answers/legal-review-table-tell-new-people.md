---
id: book.answer-legal-review-table-tell-new-people
kind: generated
title: What happens when someone does this: Tell the people newly added to a review table
status: generated
---

# What happens when: Tell the people newly added to a review table

Action `legal-review-table.tell-new-people`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-table/tell-new-people.md](../part-10-review-tables/legal-review-table/tell-new-people.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** the action Share a review table and set who may do what.
- **Its own rules:** 3 (1 decided, 2 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

After Done in Share saves the table's people (legal-review-table.share), each person newly added is told
in the app and by email: "<name> shared <table> with you.", with a link that opens the table. People
already on the table are not told again, a role change tells nobody, and a person removed is not told.
The prototype told everyone again; that fault is not copied. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-table/tell-new-people.md](../part-10-review-tables/legal-review-table/tell-new-people.md))

## 2. Rules it follows

#### legal-review-table.tell-new-people.r.only-people-newly-added-are-told · Only the people newly added are told, in the app and by email
**When** Done saves people who were not on the table before, **the system shall** tell each of them once, in the app's notices and by email, with legal-review-table.tell-new-people.t.shared-with-you, and tell nobody who was already on the table, whose role changed, or who was removed.
- Status: decided.
- Example legal-review-table.tell-new-people.x.nina-and-omar-are-told: Given Grace (Edit) adds Nina and Omar to "Supplier renewals" and presses Done. When the share is saved. Then Nina and Omar each get one notice in the app and one email: "Grace Lee shared Supplier renewals with you."; the email holds that line and a link, and no answer or document name; read back: Nina opens the link from her email; "Supplier renewals" opens for her with View.
- Example legal-review-table.tell-new-people.x.grace-is-not-told-again: Given Grace already has Edit; Matt changes Nina from View to Review and adds nobody. When Matt presses Done. Then nobody is told: no notice or email goes to Grace or to Nina; read back: Nina's notices list no new line for "Supplier renewals".

#### legal-review-table.tell-new-people.r.a-team-added-tells-each-member · A team added tells each of its people
**When** Done saves a Legal team that was not on the table, **the system shall** tell each person of the team who was not already on the table, once.
- Status: unknown; open: q.legal-review-table-team-members-told.
- Example legal-review-table.tell-new-people.x.commercial-legal-added: Given the Legal team Commercial Legal has 6 people; Nina, one of them, already has View on the table. When Grace adds Commercial Legal and presses Done. Then the 5 people not already on the table are each told once; Nina is not told again; read back: each of the 5 has one new notice for the table.

#### legal-review-table.tell-new-people.r.what-the-notice-holds · What the notice and the email hold
**When** a notice of a share is sent, **the system shall** put in it only the sharer's name, the table's name and a link to the table, which opens it for that person with their role, and never an answer, a document's name or contents, a comment or the table's other people.
- Status: unknown; open: q.legal-review-table-share-notice-holds.
- Uses the test [legal-review-table.c.may-see](../part-10-review-tables/legal-review-table/00-about.md) (may see the table and open it): the person is on the Legal side and one of these holds: legal-review-table.c.is-owner; legal-review-table.c.is-legal-admin; they, or a Legal team they are in, are an item of legal-review-table.f.people with any role; or legal-review-table.f.general-access is everyone-in-legal (as View). While the table is Archived, only the owner and Legal Admins may see it (legal-review-table.r.archived-tables-only-for-owner-and-legal-admins)
- Example legal-review-table.tell-new-people.x.nina-and-omar-are-told: Given Grace (Edit) adds Nina and Omar to "Supplier renewals" and presses Done. When the share is saved. Then Nina and Omar each get one notice in the app and one email: "Grace Lee shared Supplier renewals with you."; the email holds that line and a link, and no answer or document name; read back: Nina opens the link from her email; "Supplier renewals" opens for her with View.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. A person given Review with rows to review is told by the assignment's own notice (legal-review-row.tell-the-assignee), not twice.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a notice is not copied; a duplicate tells nobody.
- **deleted-link**: [legal-review-table.delete.r.name-deleted-no-undo-table-leaves](../part-10-review-tables/legal-review-table/delete.md) · After a delete: the message, every list, its chats and its link (decided).
- **empty-input**: [legal-review-table.tell-new-people.x.grace-is-not-told-again](../part-10-review-tables/legal-review-table/tell-new-people.md). Given Grace already has Edit; Matt changes Nina from View to Review and adds nobody. When Matt presses Done. Then nobody is told: no notice or email goes to Grace or to Nina; read back: Nina's notices list no new line for "Supplier renewals".
- **outside**: [legal-review-table.tell-new-people.r.only-people-newly-added-are-told](../part-10-review-tables/legal-review-table/tell-new-people.md) · Only the people newly added are told, in the app and by email (decided).
- **outside-must-not-hold**: [legal-review-table.tell-new-people.r.what-the-notice-holds](../part-10-review-tables/legal-review-table/tell-new-people.md) · What the notice and the email hold (unknown; open: q.legal-review-table-share-notice-holds).
- **outside-value**: [legal-review-table.tell-new-people.r.what-the-notice-holds](../part-10-review-tables/legal-review-table/tell-new-people.md) · What the notice and the email hold (unknown; open: q.legal-review-table-share-notice-holds).
- **same-time**: [q.legal-review-table-two-saves-at-once](../part-10-review-tables/legal-review-table/rename.md). Open question: Two people rename a table, or press Done in Share, at the same moment. Which change stands?
- **server-check**: [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- **switches**: [q.legal-review-notices-and-the-switches](../part-10-review-tables/legal-review-row/tell-the-assignee.md). Open question: Do a person's notification switches cover review-table notices (assignment, mention, share)?
- **time**: n/a, the notice and the email go straight away when Done saves; no digest or timer holds them.
- **who-may**: [legal-review-table.share.r.who-shares](../part-10-review-tables/legal-review-table/share.md) · Who shares, and what they may change (decided).
- **who-receives**: [legal-review-table.tell-new-people.r.only-people-newly-added-are-told](../part-10-review-tables/legal-review-table/tell-new-people.md) · Only the people newly added are told, in the app and by email (decided).

## 8. Where the screen says something else

- screen.review-share-box.done shows: <name> shared <table> with you.. What really happens: sent once to each person newly added, in the app and by email; <name> is the person who pressed Done, <table> the table's name; its link opens the table with that person's role, or the deleted or no-access words when that is how it stands (rule [legal-review-table.tell-new-people.r.only-people-newly-added-are-told](../part-10-review-tables/legal-review-table/tell-new-people.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.delete.r.name-deleted-no-undo-table-leaves](../part-10-review-tables/legal-review-table/delete.md) · After a delete: the message, every list, its chats and its link (decided).
- [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- [legal-review-table.share.r.who-shares](../part-10-review-tables/legal-review-table/share.md) · Who shares, and what they may change (decided).

## 10. Open questions on the way

- [q.legal-review-notices-and-the-switches](../part-10-review-tables/legal-review-row/tell-the-assignee.md) (one-way door, open): Do a person's notification switches cover review-table notices (assignment, mention, share)? If no answer: wait.
- [q.legal-review-table-share-notice-holds](../part-10-review-tables/legal-review-table/tell-new-people.md) (one-way door, open): What may the share notice and its email hold beyond the words "<name> shared <table> with you."? If no answer: wait.
- [q.legal-review-table-team-members-told](../part-10-review-tables/legal-review-table/tell-new-people.md) (one-way door, open): A Legal team is added to a review table. Who is told? If no answer: wait.
- [q.legal-review-table-two-saves-at-once](../part-10-review-tables/legal-review-table/rename.md) (two-way door, open): Two people rename a table, or press Done in Share, at the same moment. Which change stands? If no answer: the later save wins, and the other person sees it live.

See also: [the legal-review-table page](../part-10-review-tables/legal-review-table/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
