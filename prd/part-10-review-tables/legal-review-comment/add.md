---
id: legal-review-comment.add
kind: action
thing: legal-review-comment
verb: create
title: Comment on an answer of a review table, and @mention people
feature: feat.review-table-comments.scope.comments
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.review-cell-card.send, screen.review-side-panel.send, screen.review-share-mention-dialog.share-and-send]
started_by: []
touches: [legal-review-comment.l.answer, legal-review-comment.l.author, legal-review-comment.l.mentions]
writes_fields: [legal-review-comment.f.answer, legal-review-comment.f.author, legal-review-comment.f.words, legal-review-comment.f.mentions, legal-review-comment.f.flag-reason, legal-review-comment.f.edited, legal-review-comment.f.deleted, legal-review-comment.f.made-on, legal-review-comment.f.state]
writes_history: [kind.legal-review-answer-event.commented]
edits_kinds: []
reads: [legal-review-answer, legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Comment on an answer of a review table, and @mention people

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-comment-add.md](../../answers/legal-review-comment-add.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Who may comment is the thread's own rule: everyone on the table, on any row, whatever their role
(legal-review-comment.r.everyone-on-the-table-comments-on-any-row).
A person writes in the comment box at the foot of the cell's card (Add a comment) or at the foot of the
Comments tab of the side panel, may @mention people, and sends. That starts an Open thread on that answer, with
them as its author. A mention of a Legal person who can't open the table yet first asks to share it with them,
with View. Each person mentioned is told in the app and by email (legal-review-comment.tell-the-mentioned). The
answer's History gains a commented line. Where threads are stored is q.legal-review-comment-store. Nothing of it
is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-comment.add.r.a-comment-starts-an-open-thread · Sending a comment starts an Open thread on the answer
**When** a person who may comment sends a comment on an answer, **the system shall** start an Open thread on that answer, with the words as written, its @mentions, the person as author and the time, show it at the top of the answer's threads, write commented in the answer's History, and say Comment added, or Comment added. <names> is notified. when it mentions people.

```rule
id: legal-review-comment.add.r.a-comment-starts-an-open-thread
ears: event
uses: [legal-review-table.c.may-comment, legal-review-comment.f.answer, legal-review-comment.f.words, legal-review-comment.f.author, legal-review-comment.f.mentions, legal-review-comment.f.made-on, legal-review-comment.f.state]
cases: []
states: [legal-review-comment.s.open]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.add.x.matt-comments-on-the-brightline-cap]
sources:
  - pm:request-2026-11-30-review-tables.md "A comment box at the foot: "
  - pm:request-2026-11-30-review-tables.md "Comment added. <names> is notified."
  - pm:request-2026-11-30-review-tables.md "Every thread on this answer, newest first; resolved threads are faded."
```

The message shows in the one message area (conv.messages.r.every-message-uses-the-one-message-area), with no Undo:
the request gives Undo to Thread resolved, Thread reopened and Comment deleted only. The thread shows live for
everyone with the table open. The History line names the comment and never copies its words
(legal-review-answer.history.events). A comment changes nothing of the answer: it is no edit and does not verify
(the request: Only an edit of the answer verifies).

#### legal-review-comment.add.r.everyone-on-the-table-comments · Only people on the table comment, and not while it is archived
**If** a person who may not comment sends a comment (a person not on the table, a Non-legal person, or anyone while the table is archived), **then the system shall** show them no comment box and refuse the call on the server, making no thread.

```rule
id: legal-review-comment.add.r.everyone-on-the-table-comments
ears: unwanted
uses: [legal-review-table.c.may-comment, legal-review-table.c.is-read-only, legal-review-comment.f.author, legal-review-comment.f.mentions]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.add.x.priya-cannot-comment, legal-review-comment.add.x.sam-comments-with-view]
sources:
  - pm:request-2026-11-30-review-tables.md "E6/Q2 Everyone on the table comments on any row's card (View and Review included) — the only action on a card they can't work on."
  - pm:request-2026-11-30-review-tables.md "Every control is shown only to the people who may use it, and the server checks every action."
```

An archived table is read only for its owner and Legal Admins too (legal-review-table.c.is-read-only), and its
comments stay readable (legal-review-table.archive.r.keeps-answers-comments-history-sharing).

#### legal-review-comment.add.r.enter-sends-shift-enter-a-new-line · Enter sends; Shift+Enter makes a new line
**When** a person presses Enter in a comment box, **the system shall** send the comment; and on Shift+Enter, start a new line in it instead.

```rule
id: legal-review-comment.add.r.enter-sends-shift-enter-a-new-line
ears: event
uses: [legal-review-comment.f.words]
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.add.x.matt-comments-on-the-brightline-cap]
sources:
  - pm:request-2026-11-30-review-tables.md "Enter sends; Shift+Enter makes a new line."
```

The card's box reads Add a comment with an @ for Mention someone and Send; the panel's box is the same at the
foot of the Comments tab.

#### legal-review-comment.add.r.at-lists-people-with-access-then-legal-people-without · @ lists people with access, then Legal people without
**When** a person types @ in a comment box, **the system shall** list People with access, each with their role on the table, then, only to a person who may share the table (the owner, Edit and Legal Admins), the Legal people without access, and on a pick of a person with access insert @Full Name into the comment; what a pick of a Legal person without access does is legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view.

```rule
id: legal-review-comment.add.r.at-lists-people-with-access-then-legal-people-without
ears: event
uses: [legal-review-table.f.people, legal-review-table.c.may-see, legal-review-table.c.may-share, legal-review-comment.f.mentions]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-30.only-those-who-may-share-share-by-mention
questions: []
examples: [legal-review-comment.add.x.matt-comments-on-the-brightline-cap, legal-review-comment.add.x.lena-mentions-nadia]
sources:
  - pm:request-2026-11-30-review-tables.md "Your recommendation, but legal people without access should not be shown in the list"
  - pm:request-2026-11-30-review-tables.md "**@mentions:** typing @ lists "
  - pm:request-2026-11-30-review-tables.md " (with their role), then Legal people without access. Picking one inserts "
```

People with access include the owner and every Legal Admin, who are on every table
(legal-review-table.r.a-legal-admin-is-on-every-table). A View or Review person's @ list holds only the people with
access: the PM's answer is that Legal people without access are not shown to them at all.

#### legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view · Mentioning a Legal person without access asks, then shares with View
**When** a person who may share the table (the owner, Edit or a Legal Admin) sends a comment that mentions a Legal person who can't open the table yet, **the system shall** first ask Share with <name>? — <First> can’t open this table yet. Mentioning <First> shares it with View, so they can read the comment and the answer it is on. — with Cancel and Share and send; on Share and send, share the table with that person as View (legal-review-table.share) and send the comment. A View or Review person is never offered such a mention, and the server refuses a comment of theirs that mentions a person who can't open the table.

```rule
id: legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view
ears: event
uses: [legal-review-comment.f.mentions, legal-review-table.f.people, legal-review-table.c.may-see, legal-review-table.c.may-share]
cases: [confirm-first, who-may, server-check]
states: [legal-review-comment.s.open]
status: decided
decision: dec.2026-11-30.only-those-who-may-share-share-by-mention
questions: []
examples: [legal-review-comment.add.x.matt-mentions-nadia, legal-review-comment.add.x.lena-mentions-nadia]
sources:
  - pm:request-2026-11-30-review-tables.md "Your recommendation, but legal people without access should not be shown in the list"
  - pm:request-2026-11-30-review-tables.md "Mentioning a Legal person without access asks: "
  - pm:request-2026-11-30-review-tables.md " can’t open this table yet. Mentioning "
  - pm:request-2026-11-30-review-tables.md " shares it with View, so they can read the comment and the answer it is on."
```

Everyone on the table may comment, but only the owner, Edit and Legal Admins may share
(legal-review-table.c.may-share, legal-review-table.share.r.who-shares). The request did not say whether a View or Review
person's mention shares the table; the PM's answer to q.legal-review-comment-who-may-share-by-mention is that
only those who may share get the ask, and Legal people without access are not listed for anyone else. Cancel on the ask sends
the comment with the mention as plain text (legal-review-comment.add.r.cancel-on-the-share-ask). The person shared is told as anyone newly shared is
(legal-review-table.tell-new-people), as well as of the mention.

#### legal-review-comment.add.r.cancel-on-the-share-ask · Cancel on the share ask sends the comment with the mention as plain text
**When** the person (the owner, Edit or a Legal Admin, the only ones who get the ask) presses Cancel on Share with <name>?, **the system shall** send the comment with that mention as plain text, start its thread and say Comment added., share the table with nobody, and tell the person named nothing of it.

```rule
id: legal-review-comment.add.r.cancel-on-the-share-ask
ears: event
uses: [legal-review-comment.f.words, legal-review-comment.f.mentions, legal-review-table.f.people, legal-review-table.c.may-share]
cases: [confirm-first]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.add.x.matt-mentions-nadia]
sources:
  - pm:request-2026-11-30-review-tables.md "**Cancel** · **Share and send**."
  - pm:request-2026-11-30-review-tables.md "Cancel there posts the comment with the mention as plain text"
  - pm:request-2026-11-30-review-tables.md "In case non viewer then yes, but in case of someone with editor and above roles, we should ask to share with that legal or not."
```

The PM's answer (with the coordinator's reading told to him): only those who may share get
the ask, and Cancel there still posts the comment, the mention as plain text; a View or Review person is never asked,
as legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view says.

#### legal-review-comment.add.r.a-non-legal-person-cant-be-mentioned · A Non-legal person can't be mentioned
**If** a person tries to mention someone who is not on the Legal side, **then the system shall** not list them under @, insert no mention, and say <Name> isn't on the Legal team, so they can't be added.

```rule
id: legal-review-comment.add.r.a-non-legal-person-cant-be-mentioned
ears: unwanted
uses: [legal-review-comment.f.mentions, legal-review-table.c.may-see]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.add.x.matt-types-a-non-legal-name, legal-review-comment.add.x.matt-comments-on-the-brightline-cap]
sources:
  - pm:request-2026-11-30-review-tables.md "A Non-legal person can't be mentioned (3.4)."
  - pm:request-2026-11-30-review-tables.md "isn't on the Legal team, so they can't be added."
```

A Non-legal person never sees a review table (legal-review-table.r.non-legal-people-never-see-a-table).

#### legal-review-comment.add.r.a-comment-sent-from-the-flag-box-is-tagged · A comment sent from the box Flag opened is tagged Flagged
**When** a person flags an answer and sends a comment from the box that Flag gave focus, Say why you flagged it (optional), **the system shall** keep that thread marked as the flag's reason, shown in the thread with the tag Flagged.

```rule
id: legal-review-comment.add.r.a-comment-sent-from-the-flag-box-is-tagged
ears: event
uses: [legal-review-comment.f.flag-reason, legal-review-answer.f.review-state]
cases: []
states: [legal-review-comment.s.open]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.add.x.lena-flags-and-says-why]
sources:
  - pm:request-2026-11-30-review-tables.md "After **Flag**, the box takes focus with "
  - pm:request-2026-11-30-review-tables.md " A comment sent then is shown in the thread with the tag "
```

Review mode shows that thread with the flagged answer (legal-review-answer.r.flagged-answer-shown-flag-comment). The
reason is optional: flagging needs no comment (legal-review-answer.flag).

#### legal-review-comment.add.r.an-empty-comment-is-not-sent · An empty comment is not sent
**If** the comment box holds nothing or only spaces, **then the system shall** keep Send off and make no thread; a comment that is sent loses the spaces around it and keeps its line breaks, with no length limit beyond what Intake's comments take, as template comments.

```rule
id: legal-review-comment.add.r.an-empty-comment-is-not-sent
ears: unwanted
uses: [legal-review-comment.f.words]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.add.x.matt-sends-only-spaces, legal-review-comment.add.x.matt-comments-on-the-brightline-cap]
sources:
  - pm:request-2026-11-30-review-tables.md "A comment box at the foot: "
  - pm:request-2026-11-30-review-tables.md "No limit (Rec.)"
```

#### legal-review-comment.add.r.a-lost-answer · A comment whose answer is lost is looked for once
**If** a review-table comment is sent and no answer comes back (a timeout, a 502 or 504), **then the system shall** check once more after a few seconds whether the thread was saved, and show it if so; if not, it keeps the words in the box and says the comment did not go, so pressing Send again makes no second thread.

```rule
id: legal-review-comment.add.r.a-lost-answer
ears: unwanted
uses: [legal-review-comment.f.words, legal-review-comment.f.answer]
cases: [lost-answer]
states: []
level: edge
status: unknown
decision: none
questions: [q.legal-review-comment-lost-answer]
examples: [legal-review-comment.add.x.the-answer-is-lost]
sources:
  - pm:request-2026-11-30-review-tables.md "Messages appear the same way as in Intake (same component, position and timing)."
```

## 3. Examples

```example
id: legal-review-comment.add.x.matt-comments-on-the-brightline-cap
rules: [legal-review-comment.add.r.a-comment-starts-an-open-thread, legal-review-comment.add.r.enter-sends-shift-enter-a-new-line, legal-review-comment.add.r.at-lists-people-with-access-then-legal-people-without, legal-review-comment.add.r.a-non-legal-person-cant-be-mentioned, legal-review-comment.add.r.an-empty-comment-is-not-sent]
case: happy path
states: [legal-review-comment.s.open]
given:
  - Matt has Edit on Supplier renewals; Grace is the owner, Lena has Review, Roger is a Legal Admin; Brightline's Liability cap has no thread
when: Matt opens the card, types Is the data breach cap in Schedule 3 the one that applies?, presses Shift+Enter, types @, picks Grace Lee from People with access (Owner), and presses Enter
then:
  - the @ list shows Grace Lee (Owner), Roger Hale (Legal Admin), Lena Ortiz (Review) and the other people with access first, then Legal people without access; no Non-legal person is listed
  - an Open thread by Matt is on Brightline's Liability cap, its two lines kept and @Grace Lee in it
  - Comment added. Grace Lee is notified. shows, with no Undo; the answer's History gains Matt commented
  - read back: Grace opens Brightline's Liability cap card; its Recent comment is Matt's, and the cell shows a comment mark
proof: none
```

```example
id: legal-review-comment.add.x.sam-comments-with-view
rules: [legal-review-comment.add.r.everyone-on-the-table-comments]
case: who-may
states: [legal-review-comment.s.open]
given:
  - Sam has View on Supplier renewals; his card of Pylon's Cap amount is read only
when: Sam types Why is this only in Schedule 2? in the comment box and sends it
then:
  - the thread is added; the comment box is the one thing he can act on
  - read back: Matt opens the panel's Comments tab for that answer and sees Sam's open thread
proof: none
```

```example
id: legal-review-comment.add.x.priya-cannot-comment
rules: [legal-review-comment.add.r.everyone-on-the-table-comments]
case: who-may
states: []
given:
  - Priya, Non-legal, is in a chat shared with her that holds Supplier renewals; Supplier renewals is archived and Roger, a Legal Admin, has it open
when: a comment call on a Brightline answer is sent to the server in Priya's name, and Roger looks for a comment box
then:
  - Priya's call is refused and no thread is made; she sees only A review table is here. Only the Legal team can open it.
  - Roger's card shows the threads with no comment box, as the table is read only
  - read back: Grace restores the table and opens the answer; it has no new thread
proof: none
```

```example
id: legal-review-comment.add.x.matt-mentions-nadia
rules: [legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view, legal-review-comment.add.r.cancel-on-the-share-ask]
case: confirm-first
states: [legal-review-comment.s.open]
given:
  - Nadia Patel, a Legal Junior, is not on Supplier renewals; Matt has Edit
when: Matt writes @Nadia Patel can you check this cap?, sends and presses Cancel on the ask; then he writes @Nadia Patel please look too, sends and presses Share and send
then:
  - the ask reads Share with Nadia Patel? — Nadia can’t open this table yet. Mentioning Nadia shares it with View, so they can read the comment and the answer it is on.
  - after Cancel the comment is added with Nadia Patel as plain text and Comment added. shows; nobody is shared and Nadia is told nothing
  - after Share and send Nadia has View, the second thread is added, and Comment added. Nadia Patel is notified. shows
  - read back: Nadia opens Review Tables; Supplier renewals is on her list, and she can read Matt's thread on the card
proof: none
```

```example
id: legal-review-comment.add.x.lena-mentions-nadia
rules: [legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view, legal-review-comment.add.r.at-lists-people-with-access-then-legal-people-without]
case: who-may
states: []
given:
  - Lena has Review on Supplier renewals and may not share; Nadia Patel is not on the table
when: Lena types @Nad in a comment box, then a comment call naming Nadia as a mention is sent to the server in her name
then:
  - Lena's @ list shows only people with access; Nadia and every other Legal person without access are not listed, and no ask is shown
  - the server refuses the call; no comment is added and nothing is shared
  - read back: Grace opens Share; Nadia is not on the table
proof: none
```

```example
id: legal-review-comment.add.x.matt-types-a-non-legal-name
rules: [legal-review-comment.add.r.a-non-legal-person-cant-be-mentioned]
case: who-may
states: []
given:
  - Priya Shah is Non-legal
when: Matt types @Priya Shah in full in a comment box
then:
  - no mention is inserted, and Priya Shah isn't on the Legal team, so they can't be added. shows
  - read back: Matt sends the comment; it mentions nobody and nobody is notified
proof: none
```

```example
id: legal-review-comment.add.x.lena-flags-and-says-why
rules: [legal-review-comment.add.r.a-comment-sent-from-the-flag-box-is-tagged]
case: happy path
states: [legal-review-comment.s.open]
given:
  - Lena has Review on the Pylon rows of Supplier renewals
when: Lena flags Pylon's Cap amount, and types The schedule cap looks like an old draft in the box that took focus, and sends it
then:
  - the thread shows with the tag Flagged
  - read back: Grace opens review mode; Pylon's flagged Cap amount shows with Lena's comment
proof: none
```

```example
id: legal-review-comment.add.x.matt-sends-only-spaces
rules: [legal-review-comment.add.r.an-empty-comment-is-not-sent]
case: empty-input
states: []
given:
  - Matt has a card open with an empty comment box
when: he types three spaces
then:
  - Send stays off and no thread is made
  - read back: the panel's All count for that answer is unchanged
proof: none
```

```example
id: legal-review-comment.add.x.the-answer-is-lost
rules: [legal-review-comment.add.r.a-lost-answer]
case: lost-answer
states: [legal-review-comment.s.open]
given:
  - Matt sends a comment; the server saves it, but its answer never reaches his browser
when: the call times out
then:
  - the card looks again once, finds the thread and shows it; no second thread is made
  - read back: Grace opens the panel and sees one thread from Matt
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-comment.add~legal-review-comment.l.answer | legal-review-comment.l.answer | keep | the answer's value and review state stay as they were; only its comment mark, its thread list and its History move | legal-review-comment.add.r.a-comment-starts-an-open-thread | decided | see legal-review-comment.add.r.a-comment-starts-an-open-thread |
| legal-review-comment.add~legal-review-comment.l.author | legal-review-comment.l.author | keep | the person's user is not touched; the thread keeps their id as its author | legal-review-comment.add.r.a-comment-starts-an-open-thread | decided | see legal-review-comment.add.r.a-comment-starts-an-open-thread |
| legal-review-comment.add~legal-review-comment.l.mentions | legal-review-comment.l.mentions | keep | each person mentioned is told; a Legal person without access is shared View through legal-review-table.share, only when the owner, an Edit person or a Legal Admin mentions them; a View or Review person is not offered them | legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view | decided | see legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view |

## 5. People part way through
None: a thread has no part-way state, and no reach row names one (legal-review-comment, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-comment.add.k.same-time | same-time | legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email |
| legal-review-comment.add.k.copy | copy | n/a: a thread is never copied; a duplicated table carries no comments (legal-review-comment.l.answer) |
| legal-review-comment.add.k.outside | outside | legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email |
| legal-review-comment.add.k.who-receives | who-receives | legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email |
| legal-review-comment.add.k.who-may | who-may | legal-review-comment.add.r.everyone-on-the-table-comments |
| legal-review-comment.add.k.server-check | server-check | legal-review-comment.add.r.everyone-on-the-table-comments |
| legal-review-comment.add.k.time | time | n/a: the thread is made when it is sent; no timer or date changes it |
| legal-review-comment.add.k.part-done | part-done | legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view |
| legal-review-comment.add.k.call-fails | call-fails | legal-review-comment.add.r.a-lost-answer |
| legal-review-comment.add.k.empty-input | empty-input | legal-review-comment.add.r.an-empty-comment-is-not-sent |
| legal-review-comment.add.k.deleted-link | deleted-link | n/a: an answer goes only with its row or column; a comment sent on an answer removed a moment before is refused with the row or column it belonged to (legal-review-answer.keep.with-its-row-and-column) |
| legal-review-comment.add.k.read-cap | read-cap | n/a: it reads the one answer and its table's people; the @ list is the table's people and the Legal side, filtered as typed |
| legal-review-comment.add.k.outside-value | outside-value | legal-review-comment.tell-the-mentioned.r.what-the-notice-says |
| legal-review-comment.add.k.outside-must-not-hold | outside-must-not-hold | legal-review-comment.tell-the-mentioned.r.what-the-notice-says |
| legal-review-comment.add.k.lands-where | lands-where | n/a: a thread is filed on the answer whose card or panel it was written in; nobody picks another |
| legal-review-comment.add.k.lost-answer | lost-answer | legal-review-comment.add.r.a-lost-answer |
| legal-review-comment.add.k.input-while-busy | input-while-busy | n/a: Send turns off while the call runs; the words stay in the box until it answers |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-comment.add.t.comment-added | screen.review-cell-card.send | Comment added / Comment added. <names> is notified. | an Open thread is on the answer for everyone on the table; each person named gets a notice in the app and an email | legal-review-comment.add.r.a-comment-starts-an-open-thread | n/a: no code yet |
| legal-review-comment.add.t.non-legal-mention | screen.review-cell-card.mention | <Name> isn't on the Legal team, so they can't be added. | no mention is made; that person is told nothing and is not shared the table | legal-review-comment.add.r.a-non-legal-person-cant-be-mentioned | n/a: no code yet |
| legal-review-comment.add.t.share-with | screen.review-share-mention-dialog.share-and-send | Share with <name>? — <First> can’t open this table yet. Mentioning <First> shares it with View, so they can read the comment and the answer it is on. | shown only to the owner, an Edit person or a Legal Admin; Share and send gives that person View on the whole table, every answer included, not only this one, and sends the comment | legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view | n/a: no code yet |
| legal-review-comment.add.t.flag-reason-box | screen.review-cell-card.comment-box | Say why you flagged it (optional) | a comment sent from this box is tagged Flagged and shown with the flagged answer in review mode | legal-review-comment.add.r.a-comment-sent-from-the-flag-box-is-tagged | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-comment-who-may-share-by-mention
blocks: [legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view, legal-review-comment.add~legal-review-comment.l.mentions]
ask: Everyone on a table may comment, but only the owner, Edit and Legal Admins may share (legal-review-table.share.r.who-shares). A View or Review person @mentions a Legal person who can't open the table. Does their mention share the table with View?
options: [no: only those who may share get Share with <name>?; for View and Review, Legal people without access are listed but cannot be picked (recommended) | yes: any mention by anyone on the table shares it with View, after the ask]
recommended: no: only those who may share get Share with <name>?; for View and Review, Legal people without access are listed but cannot be picked
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Your recommendation, but legal people without access should not be shown in the list": Hitansh Chandra, 2026-11-30, the recommended option with a change; only those who may share (owner, Edit, Legal Admins) get Share with <name>?; for View and Review people, Legal people without access are not listed in the @ list at all, which goes beyond the recommended option (it listed them, not to be picked). Carried by dec.2026-11-30.only-those-who-may-share-share-by-mention
```

One-way: it decides who can open a table, a permission. Recommended because the role table keeps sharing to the
owner, Edit and Legal Admins (legal-review-table.c.may-share), and a mention is no way around it.
```question
id: q.legal-review-comment-cancel-the-share-ask
blocks: [legal-review-comment.add.r.cancel-on-the-share-ask]
ask: A person presses Cancel on Share with <name>? after mentioning a Legal person without access. What happens to the comment?
options: [nothing is sent or shared; the words stay in the box with the mention, to change or send (recommended) | the comment is sent without the mention, and nobody is shared]
recommended: nothing is sent or shared; the words stay in the box with the mention, to change or send
default_if_no_answer: nothing is sent or shared; the words stay in the box with the mention, to change or send
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Cancel there posts the comment with the mention as plain text": Hitansh Chandra, 2026-11-30, answering this question in chat; with his words pm:request-2026-11-30-review-tables.md "In case non viewer then yes, but in case of someone with editor and above roles, we should ask to share with that legal or not." and the coordinator's reading told to him: only the owner, Edit and Legal Admins get the Share with <name>? ask; Cancel there sends the comment with the mention as plain text, shares nobody and tells nobody of the mention; View and Review never get the ask (near the second option), carried into legal-review-comment.add.r.cancel-on-the-share-ask
```
```question
id: q.legal-review-comment-empty-and-long
blocks: [legal-review-comment.add.r.an-empty-comment-is-not-sent, legal-review-comment.edit.r.an-empty-edit-is-not-saved]
ask: What may a comment, a reply or an edit hold? An empty one, one of only spaces, and a very long one.
options: [Send and Save stay off while it is empty or only spaces; spaces at either end are dropped and line breaks kept; no length limit beyond what Intake's comments take, as template comments (recommended) | the same, with a limit of 2,000 characters and a count shown near it]
recommended: Send and Save stay off while it is empty or only spaces; spaces at either end are dropped and line breaks kept; no length limit beyond what Intake's comments take, as template comments
default_if_no_answer: Send and Save stay off while it is empty or only spaces; spaces at either end are dropped and line breaks kept; no length limit beyond what Intake's comments take, as template comments
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "No limit (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; Send and Save stay off while a comment, reply or edit is empty or only spaces, spaces at either end are dropped and line breaks kept, and there is no length limit beyond what Intake's comments take, carried into legal-review-comment.add.r.an-empty-comment-is-not-sent and legal-review-comment.edit.r.an-empty-edit-is-not-saved
```

Template comments settled the same ask (legal-template-comment.add.r.an-empty-comment-is-not-sent).
```question
id: q.legal-review-comment-lost-answer
blocks: [legal-review-comment.add.r.a-lost-answer]
ask: A comment or a reply is sent, and its answer is lost (a timeout, a 502 or 504), though the save may still land. What does the card or the panel do?
options: [look again once after a few seconds; show the thread if it was saved, else keep the words in the box and say it was not sent, as template comments (recommended) | say it was not sent at once and keep the words, so a second press may make a copy]
recommended: look again once after a few seconds; show the thread if it was saved, else keep the words in the box and say it was not sent, as template comments
default_if_no_answer: look again once after a few seconds; show the thread if it was saved, else keep the words in the box and say it was not sent, as template comments
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```
