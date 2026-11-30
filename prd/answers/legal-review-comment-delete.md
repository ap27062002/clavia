---
id: book.answer-legal-review-comment-delete
kind: generated
title: What happens when someone does this: Delete a comment on a review-table answer
status: generated
---

# What happens when: Delete a comment on a review-table answer

Action `legal-review-comment.delete`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-comment/delete.md](../part-10-review-tables/legal-review-comment/delete.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Delete, under It is removed for everyone. Replies stay in the thread." on Delete this comment? ask (ours: the ask's footer, last); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the deleted a comment (never the comment's words) kind on Answer history events.
- **Where the code starts it:** `screen.review-delete-comment-dialog.delete`.
- **Its own rules:** 5 (4 decided, 1 unknown).
- **Linked things it reaches:** 3 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-comment.l.answer → keep; legal-review-comment.l.author → keep; legal-review-comment.l.mentions → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

In the Comments tab, a comment's ⋯ holds Delete for its author, and for the table's owner and Legal Admins on any
comment. Delete asks first, Delete this comment?, saying it is removed for everyone and that replies stay in the
thread. On Delete the comment's words are gone for everyone; the thread and its replies stay. Comment deleted
shows with Undo, and the answer's History gains deleted a comment. What a delete of a first comment with no
replies leaves is q.legal-review-comment-a-reply-on-its-own. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-comment/delete.md](../part-10-review-tables/legal-review-comment/delete.md))

## 2. Rules it follows

#### legal-review-comment.delete.r.asks-first-and-replies-stay · Delete asks first; the comment goes for everyone and the replies stay
**When** a person who may delete a comment picks ⋯ Delete, **the system shall** ask Delete this comment? — It is removed for everyone. Replies stay in the thread. — with Cancel and Delete; and on Delete, remove the comment's words for everyone, keep the thread and its replies, write deleted a comment in the answer's History, and say Comment deleted with Undo.
- Status: decided.
- Example legal-review-comment.delete.x.roger-deletes-matts-comment: Given Matt's open thread on Brightline's Liability cap has 2 replies, Lena's and Sam's; Roger is a Legal Admin. When Roger picks ⋯ Delete on Matt's comment, presses Delete, presses Undo, then deletes it again and leaves it. Then the ask reads Delete this comment? with It is removed for everyone. Replies stay in the thread.; Comment deleted shows with Undo; Undo brings Matt's words back; the second delete removes them again; the thread stays Open with Lena's and Sam's replies; Matt's words are gone for everyone; the answer's History gains Roger deleted a comment, with none of Matt's words; read back: Grace opens the panel after the 10 seconds; the thread shows its 2 replies and none of Matt's words, and Undo is gone.

#### legal-review-comment.delete.r.who-deletes · The author deletes their own; the owner and Legal Admins delete any
**If** a person tries to delete a comment they did not write and they are neither the table's owner nor a Legal Admin (an Edit, Review or View person), or anyone tries while the table is archived, **then the system shall** show them no Delete and refuse the call on the server.
- Status: decided.
- Uses the test [legal-review-table.c.is-owner](../part-10-review-tables/legal-review-table/00-about.md) (is the owner): the person is the table's owner (legal-review-table.f.owner)
- Uses the test [legal-review-table.c.is-legal-admin](../part-10-review-tables/legal-review-table/00-about.md) (is a Legal Admin): the person is a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Legal Admin is on every table without being shared, with everything the owner can
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-comment.delete.x.matt-cannot-delete-sams-comment: Given Sam wrote a comment on Pylon's Cap amount; Matt has Edit. When Matt opens the comment's ⋯, and a delete call is sent to the server in his name. Then his ⋯ has no Delete; the call is refused and Sam's comment stays; read back: Sam reopens the panel; his comment is there as he wrote it.
- Example legal-review-comment.delete.x.roger-deletes-matts-comment: Given Matt's open thread on Brightline's Liability cap has 2 replies, Lena's and Sam's; Roger is a Legal Admin. When Roger picks ⋯ Delete on Matt's comment, presses Delete, presses Undo, then deletes it again and leaves it. Then the ask reads Delete this comment? with It is removed for everyone. Replies stay in the thread.; Comment deleted shows with Undo; Undo brings Matt's words back; the second delete removes them again; the thread stays Open with Lena's and Sam's replies; Matt's words are gone for everyone; the answer's History gains Roger deleted a comment, with none of Matt's words; read back: Grace opens the panel after the 10 seconds; the thread shows its 2 replies and none of Matt's words, and Undo is gone.

#### legal-review-comment.delete.r.cancel-leaves-it · Cancel leaves the comment
**When** the person presses Cancel on Delete this comment?, **the system shall** close the ask and leave the comment, its thread and its replies as they were.
- Status: decided.
- Example legal-review-comment.delete.x.sam-cancels: Given Sam wrote a comment on Pylon's Cap amount. When Sam picks ⋯ Delete and presses Cancel on the ask. Then the ask closes; the comment stays; read back: Grace opens the panel; Sam's comment is there.

#### legal-review-comment.delete.r.undo-brings-it-back · Undo brings the comment back; after it, the words are gone
**When** the person presses Undo on Comment deleted, within its 10 seconds, **the system shall** put the comment's words back where they were; once the 10 seconds pass, the words are erased for good.
- Status: decided.
- Example legal-review-comment.delete.x.roger-deletes-matts-comment: Given Matt's open thread on Brightline's Liability cap has 2 replies, Lena's and Sam's; Roger is a Legal Admin. When Roger picks ⋯ Delete on Matt's comment, presses Delete, presses Undo, then deletes it again and leaves it. Then the ask reads Delete this comment? with It is removed for everyone. Replies stay in the thread.; Comment deleted shows with Undo; Undo brings Matt's words back; the second delete removes them again; the thread stays Open with Lena's and Sam's replies; Matt's words are gone for everyone; the answer's History gains Roger deleted a comment, with none of Matt's words; read back: Grace opens the panel after the 10 seconds; the thread shows its 2 replies and none of Matt's words, and Undo is gone.

#### legal-review-comment.delete.r.a-first-comment-with-no-replies · Deleting a first comment that has no replies
**When** the first comment of a thread with no replies is deleted, **the system shall** remove the whole thread from the answer, so No comments yet shows when it was the only one.
- Status: unknown; open: q.legal-review-comment-a-reply-on-its-own.
- Example legal-review-comment.delete.x.sams-lone-comment: Given Sam's comment is the only thread on Kestrel's Fees, with no replies. When Sam deletes it and lets the Undo pass. Then the thread is gone from the answer; the panel says No comments yet, and the cell has no comment mark; read back: Grace reopens Kestrel's Fees card; it has no Recent comment.

## 3. What happens to linked things

### Links this action changes

- **legal-review-comment.l.answer** (legal-review-comment → legal-review-answer): **keep**. The answer's value and review state stay as they were; only its thread list and its History change.
  - Rule [legal-review-comment.delete.r.asks-first-and-replies-stay](../part-10-review-tables/legal-review-comment/delete.md) · Delete asks first; the comment goes for everyone and the replies stay (its words are above).
- **legal-review-comment.l.author** (legal-review-comment → n/a: a platform user of the tenant, which is not a record of this app and has no page (dec.2026-11-02.no-member-records)): **keep**. The author's user is not touched; the thread keeps their id with no words.
  - Rule [legal-review-comment.delete.r.asks-first-and-replies-stay](../part-10-review-tables/legal-review-comment/delete.md) · Delete asks first; the comment goes for everyone and the replies stay (its words are above).
- **legal-review-comment.l.mentions** (legal-review-comment → n/a: platform users of the tenant, which are not records of this app (dec.2026-11-02.no-member-records)): **keep**. The people mentioned are not told and lose nothing; a person shared View by the mention keeps View.
  - Rule [legal-review-comment.delete.r.asks-first-and-replies-stay](../part-10-review-tables/legal-review-comment/delete.md) · Delete asks first; the comment goes for everyone and the replies stay (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- deleted a comment (never the comment's words) (kind.legal-review-answer-event.deleted-a-comment): the deleted a comment (never the comment's words) kind on Answer history events. Home: [kind.legal-review-answer-event.deleted-a-comment](../part-10-review-tables/kinds-legal-review-answer-event.md).

History types it writes, and the triggers that listen to them:

- deleted a comment (never the comment's words) (kind.legal-review-answer-event.deleted-a-comment). Triggers that listen: none.

## 6. History rows it writes

- [legal-review-answer.history.events](../part-10-review-tables/legal-review-answer/00-about.md): one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. Where it is stored is q.legal-review-answer-history-store-and-keep. Copies: legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by. Name readable after the target is deleted: yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read. Kept for: as long as the answer (q.legal-review-answer-history-store-and-keep).
- A person's history row of type deleted a comment (never the comment's words) (kind.legal-review-answer-event.deleted-a-comment); see [kind.legal-review-answer-event.deleted-a-comment](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **changed-while-open**: n/a, threads show live without a reload (the request's section 29); a comment deleted by someone else loses its words in the open panel, and a reply being typed stays in its box.
- **confirm-first**: [legal-review-comment.delete.r.asks-first-and-replies-stay](../part-10-review-tables/legal-review-comment/delete.md) · Delete asks first; the comment goes for everyone and the replies stay (decided).
- **copy**: n/a, a thread is never copied.
- **deleted-link**: [legal-review-comment.delete.r.a-first-comment-with-no-replies](../part-10-review-tables/legal-review-comment/delete.md) · Deleting a first comment that has no replies (unknown; open: q.legal-review-comment-a-reply-on-its-own).
- **empty-input**: n/a, Delete takes no input; it acts on the comment whose ⋯ was opened.
- **outside**: n/a, a delete tells nobody and sends nothing out; an email already sent for the mention stays in the inbox it reached.
- **read-cap**: n/a, it reads the one comment and its thread; no list of rows is read.
- **same-time**: n/a, two deletes of one comment at once remove it once; the second finds it gone and changes nothing.
- **server-check**: [legal-review-comment.delete.r.who-deletes](../part-10-review-tables/legal-review-comment/delete.md) · The author deletes their own; the owner and Legal Admins delete any (decided).
- **time**: [legal-review-comment.delete.r.undo-brings-it-back](../part-10-review-tables/legal-review-comment/delete.md) · Undo brings the comment back; after it, the words are gone (decided).
- **who-may**: [legal-review-comment.delete.r.who-deletes](../part-10-review-tables/legal-review-comment/delete.md) · The author deletes their own; the owner and Legal Admins delete any (decided).

## 8. Where the screen says something else

- screen.review-delete-comment-dialog.delete shows: Delete this comment? — It is removed for everyone. Replies stay in the thread.. What really happens: the comment's words go for everyone once the Undo's 10 seconds pass; the thread, its state and its replies stay (rule [legal-review-comment.delete.r.asks-first-and-replies-stay](../part-10-review-tables/legal-review-comment/delete.md)).
- screen.review-delete-comment-dialog.delete shows: Comment deleted. What really happens: the words are gone for everyone; Undo for 10 seconds puts them back, and after that they are erased (rule [legal-review-comment.delete.r.undo-brings-it-back](../part-10-review-tables/legal-review-comment/delete.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-review-answer-history-store-and-keep](../part-10-review-tables/legal-review-answer/00-about.md) (one-way door, open): Where are an answer's History lines kept, what do they copy, and how long do they stay? Each line names who acted (a person's id) and the values in bold (contract terms read from the document). If no answer: wait.
- [q.legal-review-comment-a-reply-on-its-own](../part-10-review-tables/legal-review-comment/00-about.md) (two-way door, open): Edit and Delete are on your own comment. May a reply be edited or deleted on its own, and what does deleting a first comment that has no replies leave? If no answer: yes: ⋯ Edit and ⋯ Delete are on every comment, the first or a reply, by the same rules; deleting a first comment with replies keeps the thread and its replies, and with none removes the thread.

See also: [the legal-review-comment page](../part-10-review-tables/legal-review-comment/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
