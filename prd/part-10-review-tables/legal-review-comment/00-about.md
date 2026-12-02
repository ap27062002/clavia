---
id: legal-review-comment
kind: thing
title: Review table comment thread
part: part-10-review-tables
features: [feat.review-table-comments]
stored_as: "planned: a `legal_comment` row with an answer id, one row per thread (q.legal-review-comment-store)"
parent: none
held_by: []
runs: no
status: draft
old_ids: [legal-review-comment.r.the-recent-comment-on-the-card -> legal-review-comment.r.every-thread-shows-in-the-card]
---

# Review table comment thread

## 1. What it is
One comment thread on one answer of a review table: a first comment and the replies under it. It is Open or
Resolved. Everyone on the table may comment, on any row, View and Review included: it is the only thing they
can do on a card they can't otherwise work on (legal-review-comment.r.everyone-on-the-table-comments-on-any-row).
A thread is added, replied to, resolved, reopened, edited and deleted by itself (legal-review-comment.add,
legal-review-comment.reply, legal-review-comment.resolve, legal-review-comment.reopen, legal-review-comment.edit,
legal-review-comment.delete), and a mention in it tells the person mentioned (legal-review-comment.tell-the-mentioned).

The recommended store is one of part-4's `legal_comment` rows with an answer id, one row per thread with its
replies inside, as template threads are (dec.2026-11-29.template-threads-are-legal-comment-rows); that is open
as q.legal-review-comment-store. Comments are shown on the cell card and in the Comments and History panel,
never in the document view. Nothing of it is built.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-comment.f.answer | answer | planned `comment_answer` on `legal_comment` | id | yes | no | legal-review-comment.l.answer | the answer (one cell) the thread is on. Written once by legal-review-comment.add; a thread never moves to another answer | pm:request-2026-11-30-review-tables.md "Every thread on this answer, newest first; resolved threads are faded." |
| legal-review-comment.f.author | author | planned `comment_author` on `legal_comment` | id | yes | yes | legal-review-comment.l.author | who wrote the first comment. The author may edit it and resolve, reopen or delete the thread (legal-review-comment.r.what-the-author-may-do). Written once by legal-review-comment.add. Marked personal: it names a person | pm:request-2026-11-30-review-tables.md "**⋯ Edit** — your own comment only; it then shows " |
| legal-review-comment.f.words | comment | planned `comment_words` on `legal_comment` | text | yes | yes | n/a: words, not an id | the first comment, as typed, with its @names. Written by legal-review-comment.add, changed by legal-review-comment.edit, removed by legal-review-comment.delete. Marked personal: free text a person wrote, which may name people | pm:request-2026-11-30-review-tables.md "A comment box at the foot: " |
| legal-review-comment.f.mentions | people mentioned | planned `comment_mentions` on `legal_comment` | json | no | yes | legal-review-comment.l.mentions | the people the first comment @mentions, by user id, each a Legal person; written by legal-review-comment.add and legal-review-comment.edit. Each is told (legal-review-comment.tell-the-mentioned) and may read the thread (legal-review-comment.r.a-mentioned-person-may-read-the-thread). Marked personal: it names people | pm:request-2026-11-30-review-tables.md "**Notices:** a mention notifies in the app and by email." |
| legal-review-comment.f.replies | replies | planned `comment_replies` on `legal_comment` | json | no | yes | legal-review-comment.l.reply-author, legal-review-comment.l.reply-mentions | the replies under the first comment, oldest first, each with its author's user id, its words with @names, the people it mentions, when it was sent and whether it was edited. Written by legal-review-comment.reply; a reply is edited (legal-review-comment.edit) or deleted (legal-review-comment.delete) on its own by its author, and goes with the thread when the first comment is deleted. Marked personal: each holds a person's id and free text they wrote | pm:request-2026-11-30-review-tables.md "Clicking a thread opens it: its replies and a reply box " |
| legal-review-comment.f.flag-reason | sent as the flag's reason | planned `comment_flag_reason` on `legal_comment` | bool | yes | no | n/a: true or false, not an id | true when the first comment was sent from the comment box that Flag opened, so the thread shows the tag Flagged and review mode shows it with the flagged answer (legal-review-answer.r.flagged-answer-shown-flag-comment). Written once by legal-review-comment.add | pm:request-2026-11-30-review-tables.md " A comment sent then is shown in the thread with the tag " |
| legal-review-comment.f.edited | edited | planned `comment_edited` on `legal_comment` | bool | yes | no | n/a: true or false, not an id | true once the author edited the first comment; the comment then shows (edited). Written by legal-review-comment.edit | pm:request-2026-11-30-review-tables.md "**⋯ Edit** — your own comment only; it then shows " |
| legal-review-comment.f.deleted | deleted, waiting out Undo | planned `comment_deleted` on `legal_comment` | bool | yes | no | n/a: true or false, not an id | true while a deleted thread waits out its 10-second Undo, hidden from everyone; once Undo passes, the thread and all its replies are erased (dec.2026-11-30.deleting-a-first-comment-deletes-its-replies). A deleted reply is held the same way in its own entry of the replies. Written by legal-review-comment.delete | pm:request-2026-11-30-review-tables.md "comment delete = deleting the first comment deletes the thread and all replies, as in Word and Google Docs; a reply can be edited or deleted on its own by its author" |
| legal-review-comment.f.made-on | made on | planned `comment_made_on` on `legal_comment` | date | yes | no | n/a: a timestamp, not an id | when the thread was started; shown as its time (Today, 14:17). Written once | pm:request-2026-11-30-review-tables.md "**Recent comment**: the newest thread with face, name (" |
| legal-review-comment.f.state | state | planned `comment_state` on `legal_comment` | choice: open, resolved | yes | no | n/a: a choice, not an id | Open or Resolved, the two states in section 3. Open when added; set by legal-review-comment.resolve and legal-review-comment.reopen | pm:request-2026-11-30-review-tables.md "**Resolve** / **Reopen** — the thread's author, the owner, Edit and Legal Admins: " |

## 3. States
| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-review-comment.s.open | Open | the point is not settled. Counted on the cell's comment mark and under Open | `state = open` | legal-review-comment.add; legal-review-comment.reopen, from Resolved; legal-review-comment.reply, from Resolved (legal-review-comment.reply.r.a-reply-on-a-resolved-thread) | legal-review-comment.resolve; legal-review-comment.delete | no | pm:request-2026-11-30-review-tables.md "A comment mark in its corner (hover: " |
| legal-review-comment.s.resolved | Resolved | the point is settled. Listed faded, and under Resolved | `state = resolved` | legal-review-comment.resolve, from Open | legal-review-comment.reopen; legal-review-comment.reply; legal-review-comment.delete | no | pm:request-2026-11-30-review-tables.md "Every thread on this answer, newest first; resolved threads are faded." |

## 4. Part-way states
None: a thread holds nobody part way through anything.

## 5. Part-way things that reach it
None: this thing has no part-way state.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-review-comment.l.answer | legal-review-answer | planned answer id on the thread | one | nothing | id only | n/a: an answer is never deleted on its own; it goes with its row or column, and its threads go with it (legal-review-answer.keep.with-its-row-and-column) | n/a: an answer has no archive; archiving the table keeps its comments (legal-review-table.archive.r.keeps-answers-comments-history-sharing) | n/a: answers are never merged | n/a: a thread is never copied; a duplicated table carries no comments (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments) | pm:request-2026-11-30-review-tables.md "Every thread on this answer, newest first; resolved threads are faded." |
| legal-review-comment.l.author | n/a: a platform user of the tenant, which is not a record of this app and has no page (dec.2026-11-02.no-member-records) | planned author's user id | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; the id stays and the thread shows the deleted state for the name | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a thread is never copied | pm:request-2026-11-30-review-tables.md "**⋯ Edit** — your own comment only; it then shows " |
| legal-review-comment.l.mentions | n/a: platform users of the tenant, which are not records of this app (dec.2026-11-02.no-member-records) | planned `mentions[]` user ids | many | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; the @name stays as written | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a thread is never copied | pm:request-2026-11-30-review-tables.md "**Notices:** a mention notifies in the app and by email." |
| legal-review-comment.l.reply-author | n/a: a platform user of the tenant, which is not a record of this app (dec.2026-11-02.no-member-records) | planned `replies[].author` user id | many | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; the reply stays and shows the deleted state for the name | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a thread is never copied | pm:request-2026-11-30-review-tables.md "Clicking a thread opens it: its replies and a reply box " |
| legal-review-comment.l.reply-mentions | n/a: platform users of the tenant, which are not records of this app (dec.2026-11-02.no-member-records) | planned `replies[].mentions[]` user ids | many | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; the @name stays as written | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a thread is never copied | pm:request-2026-11-30-review-tables.md "**Notices:** a mention notifies in the app and by email." |

Every JSON field was read for ids: legal-review-comment.f.mentions and legal-review-comment.f.replies hold user ids, each path with a link row above. Where the thread is stored is open as q.legal-review-comment-store.

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Comment on an answer of a review table, and @mention people](../../answers/legal-review-comment-add.md), [Delete a comment on a review-table answer](../../answers/legal-review-comment-delete.md), [Edit your own comment on a review-table answer](../../answers/legal-review-comment-edit.md), [Reopen a resolved comment thread on a review-table answer](../../answers/legal-review-comment-reopen.md), [Reply to a comment thread on a review-table answer](../../answers/legal-review-comment-reply.md), [Resolve a comment thread on a review-table answer](../../answers/legal-review-comment-resolve.md), [Tell each person a review-table comment mentions, in the app and by email](../../answers/legal-review-comment-tell-the-mentioned.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

Nothing on another thing reaches it.

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the commented (a link that opens the Comments tab at that comment; never the comment's words) kind on Answer history events (`kind.legal-review-answer-event.commented`) | legal-review-comment.add | [open](../../answers/legal-review-comment-add.md) |
| the View — Can look at the table: open it, sort, filter, search, hide columns and wrap text for themselves, open a card read only, and comment and reply; no chat, no citations, no document view and no export. The default role for new people kind on Roles a review table is shared with (`kind.legal-review-share-role.view`) | legal-review-comment.add | [open](../../answers/legal-review-comment-add.md) |
| the deleted a comment (never the comment's words) kind on Answer history events (`kind.legal-review-answer-event.deleted-a-comment`) | legal-review-comment.delete | [open](../../answers/legal-review-comment-delete.md) |
| the reopened a comment kind on Answer history events (`kind.legal-review-answer-event.reopened-a-comment`) | legal-review-comment.reopen | [open](../../answers/legal-review-comment-reopen.md) |
| the reopened a comment kind on Answer history events (`kind.legal-review-answer-event.reopened-a-comment`) | legal-review-comment.reply | [open](../../answers/legal-review-comment-reply.md) |
| the replied (a link that opens the Comments tab at that reply; never the reply's words) kind on Answer history events (`kind.legal-review-answer-event.replied`) | legal-review-comment.reply | [open](../../answers/legal-review-comment-reply.md) |
| the resolved a comment kind on Answer history events (`kind.legal-review-answer-event.resolved-a-comment`) | legal-review-comment.resolve | [open](../../answers/legal-review-comment-resolve.md) |
| the action Comment on an answer of a review table, and @mention people (`legal-review-comment.add`) | legal-review-comment.tell-the-mentioned | [open](../../answers/legal-review-comment-tell-the-mentioned.md) |
| the action Reply to a comment thread on a review-table answer (`legal-review-comment.reply`) | legal-review-comment.tell-the-mentioned | [open](../../answers/legal-review-comment-tell-the-mentioned.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: who may comment is legal-review-table.c.may-comment, on the table; who may act on a thread is
legal-review-comment.r.what-the-author-may-do.

## 9. Always-true rules

#### legal-review-comment.r.everyone-on-the-table-comments-on-any-row · Everyone on the table comments on any row
**The system shall** let everyone on the table comment on any answer and reply, on any row, View and Review included (legal-review-table.c.may-comment), and shall check this on the server for every comment; it is the only thing they can do on a card they can't otherwise work on.

```rule
id: legal-review-comment.r.everyone-on-the-table-comments-on-any-row
ears: ubiquitous
uses: [legal-review-table.c.may-comment]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.x.sam-comments]
sources:
  - pm:request-2026-11-30-review-tables.md "**Who comments:** everyone on the table, on any row, View and Review included. It is the only thing they can do on a card they can't otherwise work on."
```
#### legal-review-comment.r.what-the-author-may-do · What the author, the owner, Edit and Legal Admins may do to a thread
**The system shall** let the thread's author, the owner, Edit people and Legal Admins resolve and reopen it; let only the author edit their own comment; and let the author delete their own comment, and the owner and Legal Admins delete any; nobody else may do these, and the server checks each.

```rule
id: legal-review-comment.r.what-the-author-may-do
ears: ubiquitous
uses: [legal-review-comment.f.author, legal-review-table.c.is-owner, legal-review-table.c.is-legal-admin, legal-review-table.f.people]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.x.sam-comments]
sources:
  - pm:request-2026-11-30-review-tables.md "E6/Q2 Everyone on the table comments on any row's card (View and Review included) — the only action on a card they can't work on. Reply/resolve/reopen: author, owner, Edit, Legal Admins. Edit own; delete own (owner and Legal Admins any)."
  - pm:request-2026-11-30-review-tables.md "**Resolve** / **Reopen** — the thread's author, the owner, Edit and Legal Admins: "
```

This is the who-may rule of legal-review-comment.f.author. The decisions log's E6 also limits Reply to the author, the owner, Edit and Legal Admins; the description, the later word, lets anyone who may comment reply (legal-review-comment.reply.r.anyone-who-may-comment-replies).
#### legal-review-comment.r.a-mentioned-person-may-read-the-thread · A mentioned person may read the thread
**The system shall** let every person a comment mentions who may open the table (legal-review-table.c.may-see) read the thread and the answer it is on; whether, and by whom, a Legal person without access is shared View by a mention is legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view, and a Non-legal person can't be mentioned (legal-review-comment.add.r.a-non-legal-person-cant-be-mentioned).

```rule
id: legal-review-comment.r.a-mentioned-person-may-read-the-thread
ears: ubiquitous
uses: [legal-review-comment.f.mentions, legal-review-table.c.may-see]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.x.sam-comments]
sources:
  - pm:request-2026-11-30-review-tables.md "Mentioning a Legal person without access asks: "
```

This is the who-may rule of legal-review-comment.f.mentions and of the mentions inside legal-review-comment.f.replies.
```example
id: legal-review-comment.x.sam-comments
rules: [legal-review-comment.r.everyone-on-the-table-comments-on-any-row, legal-review-comment.r.what-the-author-may-do, legal-review-comment.r.a-mentioned-person-may-read-the-thread]
case: who-may
states: [legal-review-comment.s.open, legal-review-comment.s.resolved]
given:
  - Sam has View on Supplier renewals; Lena has Review on Pylon MSA only; Matt has Edit; Roger is a Legal Admin
when: Sam comments on Brightline's Liability cap and mentions @Matt Rivera; Lena replies; Matt resolves the thread; Lena tries to edit Sam's comment; Roger deletes it
then:
  - Sam's comment is added although Sam can do nothing else on the card; Matt, who is on the table, is mentioned and may read it
  - Sam's @ list holds only people with access: as View he is not shown a Legal person without access (legal-review-comment.add.x.lena-mentions-nadia)
  - Lena's reply is sent though Brightline is not her row
  - Matt resolves it
  - Lena has no Edit on Sam's comment, and a direct call from her is refused
  - Roger, a Legal Admin, may delete it
proof: none
```
#### legal-review-comment.r.every-thread-shows-in-the-card · Every thread shows in the card
**While** a cell's card is open, **the system shall** show, after the reasoning, every thread on the answer, newest first, each with face, name (You for the reader), time (Today, 14:17), · Resolved when resolved, its text with @names, and its replies folded as N replies (Hide replies once open); then the comment box Add a comment at the foot. The card has no View comments.

```rule
id: legal-review-comment.r.every-thread-shows-in-the-card
ears: state
uses: [legal-review-comment.f.made-on, legal-review-comment.f.state, legal-review-comment.f.replies]
cases: [where-items-show]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.x.three-threads]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "Cell card: the column name with its mark, then Verify, Flag, History, Re-run and Close as icons; Answer; Reasoning with citation numbers; the comments, and Add a comment."
  - pm:request-2026-11-30-review-tables.md "its text with @names, and "
  - pm:request-2026-12-02-review-tables-new-design.md "every thread in the card, newest first, with replies folded, then Add a comment; no View comments."
```
#### legal-review-comment.r.the-document-view-has-no-comments · Where comments are shown
**The system shall** show comments in two places only, the cell card (every thread and the comment box) and the side panel opened by History (Comments | History), and never in the document view.

```rule
id: legal-review-comment.r.the-document-view-has-no-comments
ears: ubiquitous
uses: []
cases: [where-items-show]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.x.three-threads]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "every thread in the card, newest first, with replies folded, then Add a comment; no View comments."
```
#### legal-review-comment.r.opens-right-table-place-card-view · The panel opens at the right, in place of the card
**When** a person presses History on a card, **the system shall** open the Comments and History panel at the right of the table, in place of the card.

```rule
id: legal-review-comment.r.opens-right-table-place-card-view
ears: event
uses: []
cases: [where-items-show]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.x.three-threads]
sources:
  - pm:request-2026-11-30-review-tables.md "Opens at the right of the table, in place of the card, from"
  - pm:request-2026-12-02-review-tables-new-design.md "every thread in the card, newest first, with replies folded, then Add a comment; no View comments."
```
#### legal-review-comment.r.top-document-name-close-column-type · The top of the panel
**While** the panel is open, **the system shall** show at its top the document's name and × Close; the column's type and name; Answer with its state (Verified, Flagged or Needs review) and the answer, a long one with Read more and Show less; then the tabs Comments, with the count, and History.

```rule
id: legal-review-comment.r.top-document-name-close-column-type
ears: state
uses: [legal-review-answer.f.review-state, legal-review-answer.f.needs-review]
cases: [where-items-show]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.x.three-threads]
sources:
  - pm:request-2026-11-30-review-tables.md "Top: the document's name and × Close; the column's type and name; "
  - pm:request-2026-11-30-review-tables.md " with its state (Verified, Flagged or Needs review) and the answer (long answers with "
  - pm:request-2026-11-30-review-tables.md "then the tabs **Comments** (with the count) | **History**."
```
#### legal-review-comment.r.the-comments-tab-counts-open-threads · What the Comments tab counts
**The system shall** show on the Comments tab the number of the answer's open threads, as the cell's comment mark counts them; resolved threads are not counted and are seen under the Resolved filter, as Google Docs does.

```rule
id: legal-review-comment.r.the-comments-tab-counts-open-threads
ears: ubiquitous
uses: [legal-review-comment.f.state]
cases: [figures]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.x.three-threads]
sources:
  - pm:request-2026-11-30-review-tables.md "then the tabs **Comments** (with the count) | **History**."
  - pm:request-2026-11-30-review-tables.md "the count is the open threads only"
```
#### legal-review-comment.r.can-resized-dragging-edge · The panel can be resized
**When** a person drags the panel's edge, or presses ← or → on it, **the system shall** resize the panel.

```rule
id: legal-review-comment.r.can-resized-dragging-edge
ears: event
uses: []
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.x.three-threads]
sources:
  - pm:request-2026-11-30-review-tables.md "It can be resized by dragging its edge, or with ← and →."
```
#### legal-review-comment.r.while-open-clicking-another-cell-shows · Another cell in the open panel; Escape closes it
**When** the panel is open and another cell is clicked, **the system shall** move the panel to that cell; and on Escape, **the system shall** close it.

```rule
id: legal-review-comment.r.while-open-clicking-another-cell-shows
ears: event
uses: []
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.x.three-threads]
sources:
  - pm:request-2026-11-30-review-tables.md "While it is open, clicking another cell shows that cell in it. Escape closes it."
```
#### legal-review-comment.r.document-view-no-comments · The document view has no comments
**While** the document view is open, **the system shall** show no comments and no comment box in it.

```rule
id: legal-review-comment.r.document-view-no-comments
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.x.three-threads]
sources:
  - pm:request-2026-11-30-review-tables.md "The document view has no comments."
```

This rule and legal-review-comment.r.the-document-view-has-no-comments come from two lines of the request (the description's 20.1 and the decisions log's E7); the plan gave each its own id.
#### legal-review-comment.r.the-all-open-resolved-filter · The All, Open, Resolved filter
**When** a person picks All N, Open N or Resolved N on the Comments tab, **the system shall** list the threads of that state, and say Nothing open. or Nothing resolved. when the filter is empty.

```rule
id: legal-review-comment.r.the-all-open-resolved-filter
ears: event
uses: [legal-review-comment.f.state]
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.x.three-threads]
sources:
  - pm:request-2026-11-30-review-tables.md "A filter: **All N** · **Open N** · **Resolved N**. "
  - pm:request-2026-11-30-review-tables.md "Nothing open."
  - pm:request-2026-11-30-review-tables.md "Nothing resolved."
```
#### legal-review-comment.r.every-thread-newest-first · Threads newest first; resolved ones faded
**The system shall** list every thread on the answer newest first, resolved threads faded, each with face, name, time, the text, the resolve tick (or Resolved, which reopens) and N replies; clicking a thread opens its replies and a reply box (@mention or reply).

```rule
id: legal-review-comment.r.every-thread-newest-first
ears: ubiquitous
uses: [legal-review-comment.f.made-on, legal-review-comment.f.state, legal-review-comment.f.replies]
cases: [where-items-show]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.x.three-threads]
sources:
  - pm:request-2026-11-30-review-tables.md "Every thread on this answer, newest first; resolved threads are faded. Each thread: face, name, time, the text, the resolve tick (or Resolved, which reopens), and "
  - pm:request-2026-11-30-review-tables.md "Clicking a thread opens it: its replies and a reply box "
  - pm:request-2026-11-30-review-tables.md "@mention or reply"
```
#### legal-review-comment.r.no-comments-yet · No comments yet
**While** an answer has no thread, **the system shall** show No comments yet and Ask a question or leave a note about this answer., with the comment box for a new thread at the foot.

```rule
id: legal-review-comment.r.no-comments-yet
ears: state
uses: []
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.x.three-threads]
sources:
  - pm:request-2026-11-30-review-tables.md "No comments yet"
  - pm:request-2026-11-30-review-tables.md "Ask a question or leave a note about this answer."
  - pm:request-2026-11-30-review-tables.md " The comment box for a new thread is at the foot."
```
```example
id: legal-review-comment.x.three-threads
rules: [legal-review-comment.r.every-thread-shows-in-the-card, legal-review-comment.r.the-document-view-has-no-comments, legal-review-comment.r.opens-right-table-place-card-view, legal-review-comment.r.top-document-name-close-column-type, legal-review-comment.r.the-comments-tab-counts-open-threads, legal-review-comment.r.can-resized-dragging-edge, legal-review-comment.r.while-open-clicking-another-cell-shows, legal-review-comment.r.document-view-no-comments, legal-review-comment.r.the-all-open-resolved-filter, legal-review-comment.r.every-thread-newest-first, legal-review-comment.r.no-comments-yet]
case: figures
states: [legal-review-comment.s.open, legal-review-comment.s.resolved]
given:
  - Brightline's Liability cap has 3 threads: Matt's (today, 14:17, open, 2 replies), Sam's (yesterday, open) and Grace's (last week, resolved)
  - Pylon's Liability cap has none
when: Grace opens Brightline's card, presses History, picks the Comments tab and Resolved, presses → twice, clicks Pylon's Liability cap, then opens the document view
then:
  - the card shows the 3 threads, newest first: Matt's with 2 replies folded, Sam's, then Grace's, and no View comments
  - the panel opens at the right in place of the card: Brightline, × Close, the Currency type and Liability cap, Answer with Flagged and the answer, then Comments 2 and History
  - All lists Matt's, Sam's, then Grace's faded; Resolved shows only Grace's, and Open would show 2
  - → makes the panel wider
  - Pylon's cell then shows in the panel: No comments yet, with the box at the foot
  - the document view shows no comments
proof: none
```
## 10. Actions
The six thread actions and the notice are rt-reading-writer's pages, written in wave 2; the request is their only
source, so each carries `ours: no-code-yet`.

| verb | action | source |
|---|---|---|
| create | legal-review-comment.add | pm:request-2026-11-30-review-tables.md "A comment box at the foot: " |
| update | legal-review-comment.reply | pm:request-2026-11-30-review-tables.md "**Reply** — anyone who may comment: " |
| update | legal-review-comment.resolve | pm:request-2026-11-30-review-tables.md "**Resolve** / **Reopen** — the thread's author, the owner, Edit and Legal Admins: " |
| update | legal-review-comment.reopen | pm:request-2026-11-30-review-tables.md "**Resolve** / **Reopen** — the thread's author, the owner, Edit and Legal Admins: " |
| update | legal-review-comment.edit | pm:request-2026-11-30-review-tables.md "**⋯ Edit** — your own comment only; it then shows " |
| delete | legal-review-comment.delete | pm:request-2026-11-30-review-tables.md "comment delete = deleting the first comment deletes the thread and all replies, as in Word and Google Docs; a reply can be edited or deleted on its own by its author" |
| archive | n/a: a thread has no archive; resolving it is its settled state, and an archived table keeps it read only | pm:request-2026-11-30-review-tables.md "keeps its answers, comments, history and sharing." |
| restore | n/a: nothing archives a thread, so nothing restores it; Reopen undoes a resolve | pm:request-2026-11-30-review-tables.md "keeps its answers, comments, history and sharing." |
| move | n/a: a thread belongs to the one answer it was made on | pm:request-2026-11-30-review-tables.md "Every thread on this answer, newest first; resolved threads are faded." |
| copy | n/a: a thread is never copied; a duplicated table carries no comments | pm:request-2026-11-30-review-tables.md "Not copied: verifications, edits, flags, comments, assignments, sharing, history." |
| merge | n/a: threads are never merged | pm:request-2026-11-30-review-tables.md "Every thread on this answer, newest first; resolved threads are faded." |
| tell the people mentioned | legal-review-comment.tell-the-mentioned | pm:request-2026-11-30-review-tables.md "**Notices:** a mention notifies in the app and by email." |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-review-comment.history.none | n/a: no history row is about a thread alone; each act writes the answer's History line (legal-review-answer.history.events: commented, replied, resolved a comment, reopened a comment, deleted a comment), by ids only and never the comment's words | n/a: that line is the answer's history row, on its page | n/a: no history row of this thing is written, so no field is copied into one | n/a: no history row exists | n/a: no history row exists | pm:request-2026-11-30-review-tables.md "deleted a comment" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-review-comment.keep.with-its-answer | A thread is kept as long as its answer, open or resolved; archiving the table keeps it. Its personal fields are its author, its words, the people it mentions and its replies. The first comment's words are erased when it is deleted (legal-review-comment.delete, once its Undo is gone); the whole thread is erased with its answer, when the row or the column is removed (legal-review-answer.keep.with-its-row-and-column) or the table is deleted (legal-review-table.delete) | n/a: no duty on the goals page names a review table | pm:request-2026-11-30-review-tables.md "This deletes the table, its answers, comments and history for everyone. It can’t be undone. The documents stay where they came from." |

## 13. Conflicts
None: the one difference between two sources (who may reply) is settled by the description, the later word; see legal-review-comment.r.what-the-author-may-do.

## 14. Open questions

```question
id: q.legal-review-comment-store
blocks: [legal-review-comment.f.answer, legal-review-comment.f.author, legal-review-comment.f.words, legal-review-comment.f.mentions, legal-review-comment.f.replies, legal-review-comment.f.flag-reason, legal-review-comment.f.edited, legal-review-comment.f.deleted, legal-review-comment.f.made-on, legal-review-comment.f.state, legal-review-comment.l.answer, legal-review-comment.l.author, legal-review-comment.l.mentions, legal-review-comment.l.reply-author, legal-review-comment.l.reply-mentions]
ask: How are a review table's comment threads stored: as part-4's `legal_comment` rows with an answer id, or as a table of their own?
options: [`legal_comment` rows with an answer id, one row per thread with its replies inside, as dec.2026-11-29.template-threads-are-legal-comment-rows (recommended) | a table of their own, one row per thread, with the same shape]
recommended: `legal_comment` rows with an answer id, one row per thread with its replies inside, as dec.2026-11-29.template-threads-are-legal-comment-rows
default_if_no_answer: wait
door: one-way
level: edge
who: [engineering]
status: open
answer: none
```

One-way: it decides stored data. Recommended because the book keeps playbook and template threads as `legal_comment` rows, so one comment store serves every part.
```question
id: q.legal-review-comment-a-reply-on-its-own
blocks: [legal-review-comment.f.replies, legal-review-comment.f.deleted, legal-review-comment.delete.r.a-first-comment-with-no-replies, legal-review-comment.reply.r.a-reply-to-a-thread-gone]
ask: Edit and Delete are on your own comment. May a reply be edited or deleted on its own, and what does deleting a first comment that has no replies leave?
options: [yes: ⋯ Edit and ⋯ Delete are on every comment, the first or a reply, by the same rules; deleting a first comment with replies keeps the thread and its replies, and with none removes the thread (recommended) | only the first comment can be edited or deleted; replies are kept as sent]
recommended: yes: ⋯ Edit and ⋯ Delete are on every comment, the first or a reply, by the same rules; deleting a first comment with replies keeps the thread and its replies, and with none removes the thread
default_if_no_answer: yes: ⋯ Edit and ⋯ Delete are on every comment, the first or a reply, by the same rules; deleting a first comment with replies keeps the thread and its replies, and with none removes the thread
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "On deleting a comment, everything under that comment like all the replies shiould go right (hoe does it happen in word or google docs)": Hitansh Chandra, 2026-11-30, not one of the options as written; read (and told to him in chat) as: deleting the first comment deletes the thread and all its replies, as in Word and Google Docs, and a reply can be edited or deleted on its own by its author. Carried by dec.2026-11-30.deleting-a-first-comment-deletes-its-replies
```
```question
id: q.legal-review-comment-which-count
blocks: [legal-review-comment.r.the-comments-tab-counts-open-threads]
ask: The panel's Comments tab shows a count. Does it count the answer's open threads, as the cell's comment mark does, or every thread, as All N does?
options: [open threads, as the cell's comment mark (recommended) | every thread, as All N]
recommended: open threads, as the cell's comment mark
default_if_no_answer: open threads, as the cell's comment mark
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "the count is the open threads only": Hitansh Chandra, 2026-11-30, answering this question in chat; with his words pm:request-2026-11-30-review-tables.md "How does google docs or words solve it, replicate that" and the coordinator's reading told to him: as Google Docs, the Comments tab counts open threads only, and resolved threads are seen under the Resolved filter (the recommended option), carried into legal-review-comment.r.the-comments-tab-counts-open-threads
```

```question
id: q.legal-review-comment-what-the-card-shows
blocks: [legal-review-comment.r.every-thread-shows-in-the-card]
ask: The request of 2 Dec lists the cell card as ending with the comments, and Add a comment, and names no View comments. The request of 30 Nov showed only the newest thread, then View comments (N), which opens the panel's Comments tab. Which does the card show now?
options: [every thread on the answer, newest first, with replies folded (N replies), then Add a comment; no View comments, and the panel's Comments tab is reached from History's panel (recommended) | the newest thread only, then View comments (N) and Add a comment, as on 30 Nov]
recommended: every thread on the answer, newest first, with replies folded (N replies), then Add a comment; no View comments, and the panel's Comments tab is reached from History's panel
default_if_no_answer: every thread on the answer, newest first, with replies folded (N replies), then Add a comment; no View comments, and the panel's Comments tab is reached from History's panel
door: two-way
level: main
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "every thread in the card, newest first, with replies folded, then Add a comment; no View comments.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option, carried into legal-review-comment.r.every-thread-shows-in-the-card
```
