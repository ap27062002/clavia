---
id: legal-review-comment.delete
kind: action
thing: legal-review-comment
verb: delete
title: Delete a comment on a review-table answer
feature: feat.review-table-comments.scope.thread-actions
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.review-delete-comment-dialog.delete]
started_by: []
touches: [legal-review-comment.l.answer, legal-review-comment.l.author, legal-review-comment.l.mentions]
writes_fields: [legal-review-comment.f.words, legal-review-comment.f.deleted]
writes_history: [kind.legal-review-answer-event.deleted-a-comment]
edits_kinds: []
reads: [legal-review-answer, legal-review-table]
ours: no-code-yet
status: draft
old_ids: [legal-review-comment.delete.r.asks-first-and-replies-stay -> legal-review-comment.delete.r.asks-first-and-the-thread-goes-with-it]
---

# Delete a comment on a review-table answer

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-comment-delete.md](../../answers/legal-review-comment-delete.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In the Comments tab, a comment's ⋯ holds Delete for its author, and for the table's owner and Legal Admins on any
comment, the first or a reply. Delete asks first, Delete this comment?. Deleting the first comment deletes the
whole thread with all its replies, for everyone, as in Word and Google Docs; deleting a reply removes that reply
only (dec.2026-11-30.deleting-a-first-comment-deletes-its-replies, which replaces the request's "replies stay").
Comment deleted shows with Undo, and the answer's History gains deleted a comment. Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-review-comment.delete.r.asks-first-and-the-thread-goes-with-it · Delete asks first; a first comment goes with its whole thread, a reply alone
**When** a person who may delete a comment picks ⋯ Delete, **the system shall** ask Delete this comment? with Cancel and Delete (legal-review-comment.delete.t.ask); and on Delete of the first comment, remove the whole thread with all its replies for everyone, or on Delete of a reply, remove that reply only; write deleted a comment in the answer's History, and say Comment deleted with Undo.

```rule
id: legal-review-comment.delete.r.asks-first-and-the-thread-goes-with-it
ears: event
uses: [legal-review-comment.f.words, legal-review-comment.f.deleted, legal-review-comment.f.replies, legal-review-comment.f.author, legal-review-comment.f.mentions]
cases: [confirm-first]
states: [legal-review-comment.s.open, legal-review-comment.s.resolved]
status: decided
decision: dec.2026-11-30.deleting-a-first-comment-deletes-its-replies
questions: []
examples: [legal-review-comment.delete.x.roger-deletes-matts-comment, legal-review-comment.delete.x.lee-deletes-his-reply]
sources:
  - pm:request-2026-11-30-review-tables.md "Delete this comment?"
  - pm:request-2026-11-30-review-tables.md "Comment deleted"
  - pm:request-2026-11-30-review-tables.md "On deleting a comment, everything under that comment like all the replies shiould go right (hoe does it happen in word or google docs)"
  - pm:request-2026-11-30-review-tables.md "comment delete = deleting the first comment deletes the thread and all replies, as in Word and Google Docs; a reply can be edited or deleted on its own by its author"
```

The people the comment or its replies mentioned are not told of the delete. The History line names the comment and
never its words. Cancel closes the ask and changes nothing
(legal-review-comment.delete.r.cancel-leaves-it).

#### legal-review-comment.delete.r.who-deletes · The author deletes their own; the owner and Legal Admins delete any
**If** a person tries to delete a comment they did not write and they are neither the table's owner nor a Legal Admin (an Edit, Review or View person), or anyone tries while the table is archived, **then the system shall** show them no Delete and refuse the call on the server.

```rule
id: legal-review-comment.delete.r.who-deletes
ears: unwanted
uses: [legal-review-comment.f.author, legal-review-table.c.is-owner, legal-review-table.c.is-legal-admin, legal-review-table.c.is-read-only]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.delete.x.matt-cannot-delete-sams-comment, legal-review-comment.delete.x.roger-deletes-matts-comment]
sources:
  - pm:request-2026-11-30-review-tables.md "**⋯ Delete** — your own; the owner and Legal Admins can delete any. "
  - pm:request-2026-11-30-review-tables.md "Every control is shown only to the people who may use it, and the server checks every action."
```

#### legal-review-comment.delete.r.cancel-leaves-it · Cancel leaves the comment
**When** the person presses Cancel on Delete this comment?, **the system shall** close the ask and leave the comment, its thread and its replies as they were.

```rule
id: legal-review-comment.delete.r.cancel-leaves-it
ears: event
uses: [legal-review-comment.f.words]
cases: [confirm-first]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.delete.x.sam-cancels]
sources:
  - pm:request-2026-11-30-review-tables.md "Delete this comment?"
```

#### legal-review-comment.delete.r.undo-brings-it-back · Undo brings the comment back; after it, the words are gone
**When** the person presses Undo on Comment deleted, within its 10 seconds, **the system shall** put back what the delete removed, the comment and, for a first comment, its thread with all its replies, as they were; once the 10 seconds pass, they are erased for good.

```rule
id: legal-review-comment.delete.r.undo-brings-it-back
ears: event
uses: [legal-review-comment.f.words, legal-review-comment.f.deleted]
cases: [time]
states: [legal-review-comment.s.open, legal-review-comment.s.resolved]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.delete.x.roger-deletes-matts-comment]
sources:
  - pm:request-2026-11-30-review-tables.md "Messages appear the same way as in Intake (same component, position and timing). Messages with Undo stay 10 seconds; a confirmation of three words or fewer has no full stop."
  - pm:request-2026-11-30-review-tables.md "Comment deleted"
```

How the erase is kept is the thread's keep row (legal-review-comment.keep.with-its-answer). What History shows
after the Undo follows legal-review-answer.r.what-an-undo-writes-in-history.

#### legal-review-comment.delete.r.a-first-comment-with-no-replies · Deleting a first comment that has no replies
**When** the first comment of a thread with no replies is deleted, **the system shall** remove the whole thread from the answer, as for a thread with replies, so No comments yet shows when it was the only one.

```rule
id: legal-review-comment.delete.r.a-first-comment-with-no-replies
ears: event
uses: [legal-review-comment.f.replies, legal-review-comment.f.deleted]
cases: [deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-11-30.deleting-a-first-comment-deletes-its-replies
questions: []
examples: [legal-review-comment.delete.x.sams-lone-comment]
sources:
  - pm:request-2026-11-30-review-tables.md "comment delete = deleting the first comment deletes the thread and all replies, as in Word and Google Docs; a reply can be edited or deleted on its own by its author"
```

A thread with no replies goes the same way as one with replies: deleting its first comment deletes the thread.

## 3. Examples

```example
id: legal-review-comment.delete.x.roger-deletes-matts-comment
rules: [legal-review-comment.delete.r.asks-first-and-the-thread-goes-with-it, legal-review-comment.delete.r.who-deletes, legal-review-comment.delete.r.undo-brings-it-back]
case: confirm-first
states: [legal-review-comment.s.open]
given:
  - Matt's open thread on Brightline's Liability cap has 2 replies, Lena's and Sam's; Roger is a Legal Admin
when: Roger picks ⋯ Delete on Matt's comment, presses Delete, presses Undo, then deletes it again and leaves it
then:
  - the ask reads Delete this comment? with It and its replies are removed for everyone.
  - Comment deleted shows with Undo; Undo brings the thread back with both replies; the second delete removes it again
  - the thread is gone for everyone, Lena's and Sam's replies with it
  - the answer's History gains Roger deleted a comment, with none of the words
  - read back: Grace opens the panel after the 10 seconds; the thread is not there, and Undo is gone
proof: none
```

```example
id: legal-review-comment.delete.x.lee-deletes-his-reply
rules: [legal-review-comment.delete.r.asks-first-and-the-thread-goes-with-it]
case: happy path
states: [legal-review-comment.s.open]
given:
  - Matt's open thread on Brightline's Liability cap has 2 replies, Lee's and Sam's; Lee has Review
when: Lee picks ⋯ Delete on his own reply and presses Delete
then:
  - the ask reads Delete this comment? with It is removed for everyone.
  - Lee's reply is gone for everyone; Matt's comment and Sam's reply stay, and the thread stays Open
  - read back: Grace opens the panel after the 10 seconds; the thread shows Matt's comment and Sam's reply only
proof: none
```

```example
id: legal-review-comment.delete.x.matt-cannot-delete-sams-comment
rules: [legal-review-comment.delete.r.who-deletes]
case: who-may
states: [legal-review-comment.s.open]
given:
  - Sam wrote a comment on Pylon's Cap amount; Matt has Edit
when: Matt opens the comment's ⋯, and a delete call is sent to the server in his name
then:
  - his ⋯ has no Delete; the call is refused and Sam's comment stays
  - read back: Sam reopens the panel; his comment is there as he wrote it
proof: none
```

```example
id: legal-review-comment.delete.x.sam-cancels
rules: [legal-review-comment.delete.r.cancel-leaves-it]
case: confirm-first
states: [legal-review-comment.s.open]
given:
  - Sam wrote a comment on Pylon's Cap amount
when: Sam picks ⋯ Delete and presses Cancel on the ask
then:
  - the ask closes; the comment stays
  - read back: Grace opens the panel; Sam's comment is there
proof: none
```

```example
id: legal-review-comment.delete.x.sams-lone-comment
rules: [legal-review-comment.delete.r.a-first-comment-with-no-replies]
case: deleted-link
states: []
given:
  - Sam's comment is the only thread on Kestrel's Fees, with no replies
when: Sam deletes it and lets the Undo pass
then:
  - the thread is gone from the answer; the panel says No comments yet, and the cell has no comment mark
  - read back: Grace reopens Kestrel's Fees card; it has no Recent comment
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-comment.delete~legal-review-comment.l.answer | legal-review-comment.l.answer | keep | the answer's value and review state stay as they were; only its thread list and its History change | legal-review-comment.delete.r.asks-first-and-the-thread-goes-with-it | decided | see legal-review-comment.delete.r.asks-first-and-the-thread-goes-with-it |
| legal-review-comment.delete~legal-review-comment.l.author | legal-review-comment.l.author | keep | the author's user is not touched; what the delete removed goes with their id | legal-review-comment.delete.r.asks-first-and-the-thread-goes-with-it | decided | see legal-review-comment.delete.r.asks-first-and-the-thread-goes-with-it |
| legal-review-comment.delete~legal-review-comment.l.mentions | legal-review-comment.l.mentions | keep | the people mentioned are not told and lose nothing; a person shared View by the mention keeps View | legal-review-comment.delete.r.asks-first-and-the-thread-goes-with-it | decided | see legal-review-comment.delete.r.asks-first-and-the-thread-goes-with-it |

## 5. People part way through
None: a thread has no part-way state, and no reach row names one (legal-review-comment, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-comment.delete.k.same-time | same-time | n/a: two deletes of one comment at once remove it once; the second finds it gone and changes nothing |
| legal-review-comment.delete.k.copy | copy | n/a: a thread is never copied |
| legal-review-comment.delete.k.outside | outside | n/a: a delete tells nobody and sends nothing out; an email already sent for the mention stays in the inbox it reached |
| legal-review-comment.delete.k.who-may | who-may | legal-review-comment.delete.r.who-deletes |
| legal-review-comment.delete.k.server-check | server-check | legal-review-comment.delete.r.who-deletes |
| legal-review-comment.delete.k.time | time | legal-review-comment.delete.r.undo-brings-it-back |
| legal-review-comment.delete.k.changed-while-open | changed-while-open | n/a: threads show live without a reload (the request's section 29); a comment deleted by someone else loses its words in the open panel, and a reply being typed stays in its box |
| legal-review-comment.delete.k.empty-input | empty-input | n/a: Delete takes no input; it acts on the comment whose ⋯ was opened |
| legal-review-comment.delete.k.deleted-link | deleted-link | legal-review-comment.delete.r.a-first-comment-with-no-replies |
| legal-review-comment.delete.k.read-cap | read-cap | n/a: it reads the one comment and its thread; no list of rows is read |
| legal-review-comment.delete.k.confirm-first | confirm-first | legal-review-comment.delete.r.asks-first-and-the-thread-goes-with-it |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-comment.delete.t.ask | screen.review-delete-comment-dialog.delete | Delete this comment? — It and its replies are removed for everyone. (a first comment with replies) · It is removed for everyone. (a reply, or a first comment with none); the second line's words are ours | the comment goes for everyone once the Undo's 10 seconds pass; a first comment takes its whole thread and all its replies with it, a reply goes alone | legal-review-comment.delete.r.asks-first-and-the-thread-goes-with-it | n/a: no code yet |
| legal-review-comment.delete.t.comment-deleted | screen.review-delete-comment-dialog.delete | Comment deleted | the words are gone for everyone; Undo for 10 seconds puts them back, and after that they are erased | legal-review-comment.delete.r.undo-brings-it-back | n/a: no code yet |

## 8. Open questions
None: q.legal-review-comment-a-reply-on-its-own, on the thread's page, is answered (dec.2026-11-30.deleting-a-first-comment-deletes-its-replies).
