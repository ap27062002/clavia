---
id: book.answer-legal-review-comment-reply
kind: generated
title: What happens when someone does this: Reply to a comment thread on a review-table answer
status: generated
---

# What happens when: Reply to a comment thread on a review-table answer

Action `legal-review-comment.reply`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-comment/reply.md](../part-10-review-tables/legal-review-comment/reply.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Send, or Enter, in the reply box" on Comments and History panel (ours: the reply box's corner); the replied (a link that opens the Comments tab at that reply; never the reply's words) kind on Answer history events.
- **Where the code starts it:** `screen.review-side-panel.reply-send`.
- **Its own rules:** 4 (2 decided, 2 unknown).
- **Linked things it reaches:** 3 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-comment.l.answer → keep; legal-review-comment.l.reply-author → keep; legal-review-comment.l.reply-mentions → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A thread opened in the Comments tab of the side panel shows its replies with a reply box under them
(legal-review-comment.r.every-thread-newest-first). Anyone who may comment on the table may reply, whatever their
role and whoever started the thread. The reply joins the thread under the replies before it; its @mentions follow
the same rules as a new comment's, and each person mentioned is told (legal-review-comment.tell-the-mentioned).
The answer's History gains a replied line, and Reply sent shows. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-comment/reply.md](../part-10-review-tables/legal-review-comment/reply.md))

## 2. Rules it follows

#### legal-review-comment.reply.r.a-reply-joins-the-thread · A reply joins the thread
**When** a person who may comment sends a reply in a thread's reply box, **the system shall** add it to the thread's replies, after the ones before it, with its words, its @mentions, the person and the time, write replied in the answer's History, and say Reply sent; the thread's author and its first comment's mentions stay as they were.
- Status: decided.
- Uses the test [legal-review-table.c.may-comment](../part-10-review-tables/legal-review-table/00-about.md) (may comment on any cell and reply): the person may see the table, whatever their role, on any row, and the table is not read only (legal-review-table.c.is-read-only). Commenting is the one act on a card that View and Review on other rows may do
- Example legal-review-comment.reply.x.lena-answers-matt: Given Matt's open thread on Brightline's Liability cap has 1 reply; Lena has Review on the Pylon rows only, not on Brightline. When Lena opens the thread in the panel, types Schedule 3 applies only to data breaches. @Matt Rivera, and presses Enter. Then the reply is added under the first one, Reply sent shows with no Undo; Matt is told of the mention; Matt's thread keeps Matt as its author; the thread shows 2 replies; the answer's History gains Lena replied, without her words; read back: Grace reopens the card; Recent comment is Matt's thread with 2 replies, the newest Lena's.

#### legal-review-comment.reply.r.anyone-who-may-comment-replies · Anyone who may comment replies, on any row
**If** a person who may not comment (not on the table, Non-legal, or anyone while it is archived) sends a reply, **then the system shall** show them no reply box and refuse the call on the server; everyone else on the table may reply to any thread, View and Review included, whoever wrote it.
- Status: decided.
- Uses the test [legal-review-table.c.may-comment](../part-10-review-tables/legal-review-table/00-about.md) (may comment on any cell and reply): the person may see the table, whatever their role, on any row, and the table is not read only (legal-review-table.c.is-read-only). Commenting is the one act on a card that View and Review on other rows may do
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-comment.reply.x.lena-answers-matt: Given Matt's open thread on Brightline's Liability cap has 1 reply; Lena has Review on the Pylon rows only, not on Brightline. When Lena opens the thread in the panel, types Schedule 3 applies only to data breaches. @Matt Rivera, and presses Enter. Then the reply is added under the first one, Reply sent shows with no Undo; Matt is told of the mention; Matt's thread keeps Matt as its author; the thread shows 2 replies; the answer's History gains Lena replied, without her words; read back: Grace reopens the card; Recent comment is Matt's thread with 2 replies, the newest Lena's.
- Example legal-review-comment.reply.x.a-reply-on-an-archived-table: Given Supplier renewals is archived; Roger, a Legal Admin, opens it read only; Priya is Non-legal. When Roger opens Matt's thread, and a reply call is sent in Priya's name. Then Roger reads the replies and has no reply box; Priya's call is refused; read back: Grace restores the table; Matt's thread still has 2 replies.

#### legal-review-comment.reply.r.a-reply-on-a-resolved-thread · A reply on a resolved thread
**When** a person replies to a Resolved thread, **the system shall** add the reply and leave the thread Resolved, faded, until someone with the right reopens it.
- Status: unknown; open: q.legal-review-comment-reply-to-a-resolved-thread.
- Example legal-review-comment.reply.x.sam-replies-to-a-resolved-thread: Given Grace's thread on Kestrel's Notice period is Resolved; Sam has View. When Sam replies I still see 60 days in clause 14.. Then the reply is added; the thread stays Resolved and faded, under Resolved; read back: Grace opens the Resolved filter; the thread shows with Sam's reply, and Open still counts it out.

#### legal-review-comment.reply.r.a-reply-to-a-thread-gone · A reply to a thread deleted meanwhile
**If** the thread a reply is sent to was removed while the box was open, **then the system shall** refuse the reply, keep its words in the box, and say the thread was deleted.
- Status: unknown; open: q.legal-review-comment-a-reply-on-its-own.
- Example legal-review-comment.reply.x.roger-deletes-while-lena-types: Given Sam's thread on Pylon's Cap amount has no replies; Lena has its reply box open. When Roger, a Legal Admin, deletes Sam's comment, and then Lena sends her reply. Then the reply is refused, its words stay in Lena's box, and she is told the thread was deleted; read back: Lena reopens the panel for that answer; it shows No comments yet.

## 3. What happens to linked things

### Links this action changes

- **legal-review-comment.l.answer** (legal-review-comment → legal-review-answer): **keep**. The answer's value and review state stay as they were; only its thread and History move.
  - Rule [legal-review-comment.reply.r.a-reply-joins-the-thread](../part-10-review-tables/legal-review-comment/reply.md) · A reply joins the thread (its words are above).
- **legal-review-comment.l.reply-author** (legal-review-comment → n/a: a platform user of the tenant, which is not a record of this app (dec.2026-11-02.no-member-records)): **keep**. The person's user is not touched; the reply keeps their id.
  - Rule [legal-review-comment.reply.r.a-reply-joins-the-thread](../part-10-review-tables/legal-review-comment/reply.md) · A reply joins the thread (its words are above).
- **legal-review-comment.l.reply-mentions** (legal-review-comment → n/a: platform users of the tenant, which are not records of this app (dec.2026-11-02.no-member-records)): **keep**. The people mentioned are not changed; each is told of the mention.
  - Rule [legal-review-comment.reply.r.a-reply-joins-the-thread](../part-10-review-tables/legal-review-comment/reply.md) · A reply joins the thread (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- replied (a link that opens the Comments tab at that reply; never the reply's words) (kind.legal-review-answer-event.replied): the replied (a link that opens the Comments tab at that reply; never the reply's words) kind on Answer history events. Home: [kind.legal-review-answer-event.replied](../part-10-review-tables/kinds-legal-review-answer-event.md).

History types it writes, and the triggers that listen to them:

- replied (a link that opens the Comments tab at that reply; never the reply's words) (kind.legal-review-answer-event.replied). Triggers that listen: none.

## 6. History rows it writes

- [legal-review-answer.history.events](../part-10-review-tables/legal-review-answer/00-about.md): one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. Where it is stored is q.legal-review-answer-history-store-and-keep. Copies: legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by. Name readable after the target is deleted: yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read. Kept for: as long as the answer (q.legal-review-answer-history-store-and-keep).
- A person's history row of type replied (a link that opens the Comments tab at that reply; never the reply's words) (kind.legal-review-answer-event.replied); see [kind.legal-review-answer-event.replied](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **changed-while-open**: n/a, threads show live without a reload (the request's section 29), so a reply by someone else appears in the open thread and the words in the box are kept.
- **copy**: n/a, a thread is never copied.
- **deleted-link**: [legal-review-comment.reply.r.a-reply-to-a-thread-gone](../part-10-review-tables/legal-review-comment/reply.md) · A reply to a thread deleted meanwhile (unknown; open: q.legal-review-comment-a-reply-on-its-own).
- **empty-input**: [legal-review-comment.add.r.an-empty-comment-is-not-sent](../part-10-review-tables/legal-review-comment/add.md) · An empty comment is not sent (unknown; open: q.legal-review-comment-empty-and-long).
- **input-while-busy**: n/a, the reply box's send turns off while the call runs; the words stay until it answers.
- **outside**: [legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · Each person mentioned gets a notice in the app and an email (decided).
- **outside-must-not-hold**: [legal-review-comment.tell-the-mentioned.r.what-the-notice-says](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · What the notice and the email hold, and never hold (unknown; open: q.legal-review-comment-mention-notice-words).
- **outside-value**: [legal-review-comment.tell-the-mentioned.r.what-the-notice-says](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · What the notice and the email hold, and never hold (unknown; open: q.legal-review-comment-mention-notice-words).
- **read-cap**: n/a, it reads the one thread and its answer; no list of rows is read.
- **same-time**: [legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · Each person mentioned gets a notice in the app and an email (decided).
- **server-check**: [legal-review-comment.reply.r.anyone-who-may-comment-replies](../part-10-review-tables/legal-review-comment/reply.md) · Anyone who may comment replies, on any row (decided).
- **time**: n/a, the reply is added when it is sent; no timer or date changes it.
- **who-may**: [legal-review-comment.reply.r.anyone-who-may-comment-replies](../part-10-review-tables/legal-review-comment/reply.md) · Anyone who may comment replies, on any row (decided).
- **who-receives**: [legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · Each person mentioned gets a notice in the app and an email (decided).

## 8. Where the screen says something else

- screen.review-side-panel.reply-send shows: Reply sent. What really happens: the reply is in the thread for everyone on the table, and each person it mentions is told in the app and by email (rule [legal-review-comment.reply.r.a-reply-joins-the-thread](../part-10-review-tables/legal-review-comment/reply.md)).
- screen.review-side-panel.reply-box shows: @mention or reply. What really happens: a reply to this thread; an @ lists people with access first, and a Legal person without access is asked about before they are shared View (rule [legal-review-comment.reply.r.a-reply-joins-the-thread](../part-10-review-tables/legal-review-comment/reply.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-comment.add.r.an-empty-comment-is-not-sent](../part-10-review-tables/legal-review-comment/add.md) · An empty comment is not sent (unknown; open: q.legal-review-comment-empty-and-long).
- [legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · Each person mentioned gets a notice in the app and an email (decided).
- [legal-review-comment.tell-the-mentioned.r.what-the-notice-says](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) · What the notice and the email hold, and never hold (unknown; open: q.legal-review-comment-mention-notice-words).

## 10. Open questions on the way

- [q.legal-review-answer-history-store-and-keep](../part-10-review-tables/legal-review-answer/00-about.md) (one-way door, open): Where are an answer's History lines kept, what do they copy, and how long do they stay? Each line names who acted (a person's id) and the values in bold (contract terms read from the document). If no answer: wait.
- [q.legal-review-comment-mention-notice-words](../part-10-review-tables/legal-review-comment/tell-the-mentioned.md) (one-way door, open): What does a mention notice say, in the bell and in the email, and may the email hold the comment's words? If no answer: wait.
- [q.legal-review-comment-a-reply-on-its-own](../part-10-review-tables/legal-review-comment/00-about.md) (two-way door, open): Edit and Delete are on your own comment. May a reply be edited or deleted on its own, and what does deleting a first comment that has no replies leave? If no answer: yes: ⋯ Edit and ⋯ Delete are on every comment, the first or a reply, by the same rules; deleting a first comment with replies keeps the thread and its replies, and with none removes the thread.
- [q.legal-review-comment-empty-and-long](../part-10-review-tables/legal-review-comment/add.md) (two-way door, open): What may a comment, a reply or an edit hold? An empty one, one of only spaces, and a very long one. If no answer: Send and Save stay off while it is empty or only spaces; spaces at either end are dropped and line breaks kept; no length limit beyond what Intake's comments take, as template comments.
- [q.legal-review-comment-reply-to-a-resolved-thread](../part-10-review-tables/legal-review-comment/reply.md) (two-way door, open): Someone replies to a Resolved thread. Does the reply reopen it? If no answer: no: the reply is added and the thread stays Resolved; Reopen stays with the author, the owner, Edit and Legal Admins.

See also: [the legal-review-comment page](../part-10-review-tables/legal-review-comment/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
