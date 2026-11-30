---
id: legal-review-comment.reply
kind: action
thing: legal-review-comment
verb: update
title: Reply to a comment thread on a review-table answer
feature: feat.review-table-comments.scope.thread-actions
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.review-side-panel.reply-send]
started_by: []
touches: [legal-review-comment.l.answer, legal-review-comment.l.reply-author, legal-review-comment.l.reply-mentions]
writes_fields: [legal-review-comment.f.replies, legal-review-comment.f.state]
writes_history: [kind.legal-review-answer-event.replied, kind.legal-review-answer-event.reopened-a-comment]
edits_kinds: []
reads: [legal-review-answer, legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Reply to a comment thread on a review-table answer

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-comment-reply.md](../../answers/legal-review-comment-reply.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A thread opened in the Comments tab of the side panel shows its replies with a reply box under them
(legal-review-comment.r.every-thread-newest-first). Anyone who may comment on the table may reply, whatever their
role and whoever started the thread. The reply joins the thread under the replies before it; its @mentions follow
the same rules as a new comment's, and each person mentioned is told (legal-review-comment.tell-the-mentioned).
The answer's History gains a replied line, and Reply sent shows. A reply on a Resolved thread reopens it
(legal-review-comment.reply.r.a-reply-on-a-resolved-thread). Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-comment.reply.r.a-reply-joins-the-thread · A reply joins the thread
**When** a person who may comment sends a reply in a thread's reply box, **the system shall** add it to the thread's replies, after the ones before it, with its words, its @mentions, the person and the time, write replied in the answer's History, and say Reply sent; the thread's author and its first comment's mentions stay as they were.

```rule
id: legal-review-comment.reply.r.a-reply-joins-the-thread
ears: event
uses: [legal-review-table.c.may-comment, legal-review-comment.f.replies, legal-review-comment.f.author, legal-review-comment.f.mentions]
cases: []
states: [legal-review-comment.s.open, legal-review-comment.s.resolved]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.reply.x.lena-answers-matt]
sources:
  - pm:request-2026-11-30-review-tables.md "Clicking a thread opens it: its replies and a reply box "
  - pm:request-2026-11-30-review-tables.md "**Reply** — anyone who may comment: "
```

The @ list, the share ask for a Legal person without access and the refusal of a Non-legal name are those of a new
comment (legal-review-comment.add.r.at-lists-people-with-access-then-legal-people-without,
legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view,
legal-review-comment.add.r.a-non-legal-person-cant-be-mentioned), and so are Enter, an empty box and a lost answer
(legal-review-comment.add.r.enter-sends-shift-enter-a-new-line, legal-review-comment.add.r.an-empty-comment-is-not-sent,
legal-review-comment.add.r.a-lost-answer). Reply sent has no Undo.

#### legal-review-comment.reply.r.anyone-who-may-comment-replies · Anyone who may comment replies, on any row
**If** a person who may not comment (not on the table, Non-legal, or anyone while it is archived) sends a reply, **then the system shall** show them no reply box and refuse the call on the server; everyone else on the table may reply to any thread, View and Review included, whoever wrote it.

```rule
id: legal-review-comment.reply.r.anyone-who-may-comment-replies
ears: unwanted
uses: [legal-review-table.c.may-comment, legal-review-table.c.is-read-only, legal-review-comment.f.author]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.reply.x.lena-answers-matt, legal-review-comment.reply.x.a-reply-on-an-archived-table]
sources:
  - pm:request-2026-11-30-review-tables.md "**Reply** — anyone who may comment: "
```

The decisions log's E6 lets only the author, the owner, Edit and Legal Admins reply; the description, the later
word, lets anyone who may comment reply (legal-review-comment.r.what-the-author-may-do says so too).

#### legal-review-comment.reply.r.a-reply-on-a-resolved-thread · A reply on a resolved thread reopens it
**When** a person replies to a Resolved thread, **the system shall** add the reply and set the thread Open again, as Reopen does: shown unfaded under Open, counted again on the cell's comment mark, and reopened a comment written in the answer's History after replied; the message is Reply sent, with no Undo.

```rule
id: legal-review-comment.reply.r.a-reply-on-a-resolved-thread
ears: event
uses: [legal-review-comment.f.state, legal-review-comment.f.replies]
cases: []
states: [legal-review-comment.s.resolved, legal-review-comment.s.open]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.reply.x.sam-replies-to-a-resolved-thread]
sources:
  - pm:request-2026-11-30-review-tables.md "Every thread on this answer, newest first; resolved threads are faded."
  - pm:request-2026-11-30-review-tables.md "Yes, reopens (Rec.)"
```

The PM's answer (q.legal-review-comment-reply-to-a-resolved-thread) is that a reply
reopens the thread. So anyone who may comment reopens a thread by replying to it, while the Resolved mark itself
stays a button only for the author, the owner, Edit and Legal Admins (legal-review-comment.reopen.r.who-reopens).
The History line is Reopen's own (legal-review-comment.reopen.r.reopening-opens-the-thread-again).

#### legal-review-comment.reply.r.a-reply-to-a-thread-gone · A reply to a thread deleted meanwhile
**If** the thread a reply is sent to was removed while the box was open, **then the system shall** refuse the reply, keep its words in the box, and say the thread was deleted.

```rule
id: legal-review-comment.reply.r.a-reply-to-a-thread-gone
ears: unwanted
uses: [legal-review-comment.f.deleted, legal-review-comment.f.replies]
cases: [deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.reply.x.roger-deletes-while-lena-types]
sources:
  - pm:request-2026-11-30-review-tables.md "On deleting a comment, everything under that comment like all the replies shiould go right (hoe does it happen in word or google docs)"
  - pm:request-2026-11-30-review-tables.md "comment delete = deleting the first comment deletes the thread and all replies, as in Word and Google Docs; a reply can be edited or deleted on its own by its author"
```

A first comment deleted takes its whole thread with it, replies or none
(legal-review-comment.delete.r.asks-first-and-the-thread-goes-with-it), so a reply typed meanwhile has no thread to join.

## 3. Examples

```example
id: legal-review-comment.reply.x.lena-answers-matt
rules: [legal-review-comment.reply.r.a-reply-joins-the-thread, legal-review-comment.reply.r.anyone-who-may-comment-replies]
case: who-may
states: [legal-review-comment.s.open]
given:
  - Matt's open thread on Brightline's Liability cap has 1 reply; Lena has Review on the Pylon rows only, not on Brightline
when: Lena opens the thread in the panel, types Schedule 3 applies only to data breaches. @Matt Rivera, and presses Enter
then:
  - the reply is added under the first one, Reply sent shows with no Undo; Matt is told of the mention
  - Matt's thread keeps Matt as its author; the thread shows 2 replies
  - the answer's History gains Lena replied, without her words
  - read back: Grace reopens the card; Recent comment is Matt's thread with 2 replies, the newest Lena's
proof: none
```

```example
id: legal-review-comment.reply.x.a-reply-on-an-archived-table
rules: [legal-review-comment.reply.r.anyone-who-may-comment-replies]
case: who-may
states: [legal-review-comment.s.open]
given:
  - Supplier renewals is archived; Roger, a Legal Admin, opens it read only; Priya is Non-legal
when: Roger opens Matt's thread, and a reply call is sent in Priya's name
then:
  - Roger reads the replies and has no reply box; Priya's call is refused
  - read back: Grace restores the table; Matt's thread still has 2 replies
proof: none
```

```example
id: legal-review-comment.reply.x.sam-replies-to-a-resolved-thread
rules: [legal-review-comment.reply.r.a-reply-on-a-resolved-thread]
case: happy path
states: [legal-review-comment.s.resolved]
given:
  - Grace's thread on Kestrel's Notice period is Resolved; Sam has View
when: Sam replies I still see 60 days in clause 14.
then:
  - the reply is added and the thread is Open again, unfaded, under Open, and the cell's comment mark counts it
  - the answer's History gains Sam replied and Sam reopened a comment
  - read back: Grace opens the Open filter; the thread shows with Sam's reply
proof: none
```

```example
id: legal-review-comment.reply.x.roger-deletes-while-lena-types
rules: [legal-review-comment.reply.r.a-reply-to-a-thread-gone]
case: deleted-link
states: []
given:
  - Sam's thread on Pylon's Cap amount has no replies; Lena has its reply box open
when: Roger, a Legal Admin, deletes Sam's comment, and then Lena sends her reply
then:
  - the reply is refused, its words stay in Lena's box, and she is told the thread was deleted
  - read back: Lena reopens the panel for that answer; it shows No comments yet
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-comment.reply~legal-review-comment.l.answer | legal-review-comment.l.answer | keep | the answer's value and review state stay as they were; only its thread and History move | legal-review-comment.reply.r.a-reply-joins-the-thread | decided | see legal-review-comment.reply.r.a-reply-joins-the-thread |
| legal-review-comment.reply~legal-review-comment.l.reply-author | legal-review-comment.l.reply-author | keep | the person's user is not touched; the reply keeps their id | legal-review-comment.reply.r.a-reply-joins-the-thread | decided | see legal-review-comment.reply.r.a-reply-joins-the-thread |
| legal-review-comment.reply~legal-review-comment.l.reply-mentions | legal-review-comment.l.reply-mentions | keep | the people mentioned are not changed; each is told of the mention | legal-review-comment.reply.r.a-reply-joins-the-thread | decided | see legal-review-comment.reply.r.a-reply-joins-the-thread |

## 5. People part way through
None: a thread has no part-way state, and no reach row names one (legal-review-comment, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-comment.reply.k.same-time | same-time | legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email |
| legal-review-comment.reply.k.copy | copy | n/a: a thread is never copied |
| legal-review-comment.reply.k.outside | outside | legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email |
| legal-review-comment.reply.k.who-receives | who-receives | legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email |
| legal-review-comment.reply.k.who-may | who-may | legal-review-comment.reply.r.anyone-who-may-comment-replies |
| legal-review-comment.reply.k.server-check | server-check | legal-review-comment.reply.r.anyone-who-may-comment-replies |
| legal-review-comment.reply.k.time | time | n/a: the reply is added when it is sent; no timer or date changes it |
| legal-review-comment.reply.k.changed-while-open | changed-while-open | n/a: threads show live without a reload (the request's section 29), so a reply by someone else appears in the open thread and the words in the box are kept |
| legal-review-comment.reply.k.input-while-busy | input-while-busy | n/a: the reply box's send turns off while the call runs; the words stay until it answers |
| legal-review-comment.reply.k.empty-input | empty-input | legal-review-comment.add.r.an-empty-comment-is-not-sent |
| legal-review-comment.reply.k.deleted-link | deleted-link | legal-review-comment.reply.r.a-reply-to-a-thread-gone |
| legal-review-comment.reply.k.read-cap | read-cap | n/a: it reads the one thread and its answer; no list of rows is read |
| legal-review-comment.reply.k.outside-value | outside-value | legal-review-comment.tell-the-mentioned.r.what-the-notice-says |
| legal-review-comment.reply.k.outside-must-not-hold | outside-must-not-hold | legal-review-comment.tell-the-mentioned.r.what-the-notice-says |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-comment.reply.t.reply-sent | screen.review-side-panel.reply-send | Reply sent | the reply is in the thread for everyone on the table, and each person it mentions is told in the app and by email | legal-review-comment.reply.r.a-reply-joins-the-thread | n/a: no code yet |
| legal-review-comment.reply.t.reply-box | screen.review-side-panel.reply-box | @mention or reply | a reply to this thread; an @ lists people with access first; for the owner, Edit and Legal Admins it then lists Legal people without access, asked about before they are shared View | legal-review-comment.reply.r.a-reply-joins-the-thread | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-comment-reply-to-a-resolved-thread
blocks: [legal-review-comment.reply.r.a-reply-on-a-resolved-thread]
ask: Someone replies to a Resolved thread. Does the reply reopen it?
options: [no: the reply is added and the thread stays Resolved; Reopen stays with the author, the owner, Edit and Legal Admins (recommended) | yes: a reply reopens the thread]
recommended: no: the reply is added and the thread stays Resolved; Reopen stays with the author, the owner, Edit and Legal Admins
default_if_no_answer: no: the reply is added and the thread stays Resolved; Reopen stays with the author, the owner, Edit and Legal Admins
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, reopens (Rec.)": Hitansh Chandra, 2026-11-30, answering this question in chat; a reply on a Resolved thread reopens it (the second option), carried into legal-review-comment.reply.r.a-reply-on-a-resolved-thread
```
