---
id: legal-template-comment.delete
kind: action
thing: legal-template-comment
verb: delete
title: Delete a comment thread on a template
feature: feat.template-review.scope.comments
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.template-thread-delete-dialog.delete]
started_by: []
touches: [legal-template-comment.l.template]
writes_fields: [legal-template-comment.f.words, legal-template-comment.f.replies, legal-template-comment.f.anchor, legal-template-comment.f.author, legal-template-comment.f.state]
writes_history: [kind.legal-template-activity.comment-deleted]
edits_kinds: []
reads: [legal-template]
ours: no-code-yet
status: draft
old_ids: [legal-template-comment.delete.r.no-dialog-before-a-thread-is-deleted -> legal-template-comment.delete.r.delete-thread-asks-first]
---

# Delete a comment thread on a template

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-comment-delete.md](../../answers/legal-template-comment-delete.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
From a thread's ⋯ in the Comments pane, its author, the template's owner or a Legal Admin picks
**Delete thread**, and a small dialog asks "Delete this thread?"; on Delete the thread goes, with its first comment and every reply, for everyone who can see
the template; its words are no longer lit, and the counts and the Comments button drop if it was open.
"Thread deleted" shows with Undo for 10 seconds. A single reply cannot be deleted on its own.

What the delete erases, and when, is the thread's keep rule (legal-template-comment.keep.with-its-template):
the delete is made at once, Undo's second call puts the thread back (legal-template.r.what-undo-takes-back),
and the thread is erased once the message goes. Once the Undo is gone, the template's "commented" line for the
thread stays with a deleted mark, and the delete writes its own Activity line, "deleted a comment"
(legal-template-comment.delete.r.the-commented-line-stays). Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-template-comment.delete.r.who-may · A thread is deleted by its author, the owner or a Legal Admin
**If** someone who is not the thread's author, the template's owner or a Legal Admin tries to delete a thread, **then the system shall** offer them no Delete thread and refuse the call on the server, leaving the thread as it was.

```rule
id: legal-template-comment.delete.r.who-may
ears: unwanted
uses: [legal-template-comment.f.author, legal-template.c.may-manage, legal-template.f.owner]
cases: [who-may, server-check]
states: [legal-template-comment.s.open, legal-template-comment.s.resolved]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.delete.x.lena-cannot-delete-matts, legal-template-comment.delete.x.matt-deletes-his-thread, legal-template-comment.delete.x.asha-deletes-lenas]
sources:
  - pm:request-2026-11-26-templates.md "Its author, the owner or a Legal Admin"
  - pm:request-2026-11-26-templates.md "**Delete thread** (author, owner, Legal Admin)."
  - pm:request-2026-11-26-templates.md "Every control is shown only to the people who may use it; the server checks every action."
```

The author is the person who started the thread; writing a reply in it never makes someone its
author (legal-template-comment.reply.r.a-reply-joins-the-thread).

#### legal-template-comment.delete.r.delete-takes-the-whole-thread · Delete thread takes the thread and all its replies
**When** a person who may delete a thread picks Delete thread, **the system shall** take the thread, with its first comment and every reply, out of the Comments pane for everyone, light its words no more, take it out of the counts, and say "Thread deleted" with Undo for 10 seconds.

```rule
id: legal-template-comment.delete.r.delete-takes-the-whole-thread
ears: event
uses: [legal-template-comment.f.replies, legal-template-comment.f.state, legal-template-comment.f.anchor]
cases: [time]
states: [legal-template-comment.s.open, legal-template-comment.s.resolved]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.delete.x.matt-deletes-his-thread, legal-template-comment.delete.x.asha-deletes-lenas]
sources:
  - pm:request-2026-11-26-templates.md "**Delete thread** (author, owner, Legal Admin)."
  - pm:request-2026-11-26-templates.md "Thread deleted"
  - pm:request-2026-11-26-templates.md "Messages appear the same way as in Intake (same component, position and timing). Messages with Undo stay 10 seconds."
```

The message is legal-template.r.undo-messages-stay-ten-seconds; Undo puts the thread back as it was,
in its place (legal-template.r.what-undo-takes-back). Once the message goes, the thread's words, author
and replies are erased (legal-template-comment.keep.with-its-template). Deleting a thread writes its own
Activity line, "deleted a comment" (legal-template-comment.add.r.each-comment-action-writes-its-own-line).

#### legal-template-comment.delete.r.delete-thread-asks-first · Delete thread asks first, then offers Undo
**When** a person who may delete a thread picks Delete thread, **the system shall** first open a small dialog, "Delete this thread?" with Cancel and Delete; Cancel closes it and changes nothing, and Delete deletes the thread and shows "Thread deleted" with Undo for 10 seconds.

```rule
id: legal-template-comment.delete.r.delete-thread-asks-first
ears: event
uses: [legal-template-comment.f.state]
cases: [confirm-first]
states: [legal-template-comment.s.open, legal-template-comment.s.resolved]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.delete.x.matt-deletes-his-thread]
sources:
  - pm:request-2026-11-26-templates.md "Messages with Undo:"
  - pm:answers.md "Yes, a small Delete this thread? dialog, then Undo"
```

The request gave a dialog to the template's own Delete and none to Delete thread; Hitansh Chandra
answered on 2026-11-27 that Delete thread asks first too, in a small dialog, and still offers Undo.

#### legal-template-comment.delete.r.the-commented-line-stays · The template's commented line stays, marked deleted, and the delete writes its own line
**When** a thread is deleted and its Undo is gone, **the system shall** keep the template's Activity line that the thread was started ("commented", who and when, ids only, never its words), shown with a deleted mark and no link to the gone thread, and write a new Activity line that a comment was deleted (who deleted it and when, ids only, never its words).

```rule
id: legal-template-comment.delete.r.the-commented-line-stays
ears: event
uses: [legal-template-comment.f.author, kind.legal-template-activity.commented, kind.legal-template-activity.comment-deleted]
cases: [deleted-link]
states: []
level: main
status: decided
decision: dec.2026-11-27.a-deleted-threads-line-stays-marked-and-the-delete-is-logged
questions: []
examples: [legal-template-comment.delete.x.matt-deletes-his-thread]
sources:
  - pm:request-2026-11-26-templates.md "made a draft for <counterparty>; cloned this from <name>; commented."
  - pm:answers.md "It stays, also delete comment activity should be logged. Basically in the original comment there can be a delete marker / tag /etc"
```

## 3. Examples

```example
id: legal-template-comment.delete.x.matt-deletes-his-thread
rules: [legal-template-comment.delete.r.delete-takes-the-whole-thread, legal-template-comment.delete.r.who-may, legal-template-comment.delete.r.delete-thread-asks-first, legal-template-comment.delete.r.the-commented-line-stays]
case: happy path
states: [legal-template-comment.s.open]
given:
  - Matt Rivera started an open thread on "fourteen days" in clause 7 of "Mutual NDA (UK)", and Roger replied in it; it is the only thread
when: Matt picks Delete thread in its ⋯ and lets the message go
then:
  - a small dialog asks "Delete this thread?"; Matt presses Delete, and "Thread deleted" shows with Undo for 10 seconds
  - the pane reads "No comments yet"; "fourteen days" is no longer lit; the Comments button shows no count
  - once the Undo is gone, Activity still reads Matt Rivera commented, now with a deleted mark, and a newer line says Matt Rivera deleted a comment
  - read back: Roger reopens the template's Comments pane and it reads "No comments yet"
proof: none
```

```example
id: legal-template-comment.delete.x.lena-cannot-delete-matts
rules: [legal-template-comment.delete.r.who-may]
case: who-may
states: [legal-template-comment.s.open]
given:
  - Lena, a Commenter, and Matt, an Editor, are on "Mutual NDA (UK)"; Matt started the thread on clause 7
when: Lena opens that thread's ⋯, and a delete call for it reaches the server in her name
then:
  - her menu has no Delete thread; the call is refused and the thread stays
  - read back: Roger reopens the pane and Matt's thread is still listed
proof: none
```

```example
id: legal-template-comment.delete.x.asha-deletes-lenas
rules: [legal-template-comment.delete.r.who-may, legal-template-comment.delete.r.delete-takes-the-whole-thread]
case: who-may
states: [legal-template-comment.s.resolved]
given:
  - Lena started a thread on "DPA (EU)", now Resolved; Asha is a Legal Admin and not its owner
when: Asha picks Delete thread in its ⋯, then presses Undo 3 seconds later
then:
  - the thread goes from the pane, then comes back under Resolved, with its replies, when Undo is pressed
  - read back: Lena reopens the pane and her thread is under Resolved
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template-comment.delete~legal-template-comment.l.template | legal-template-comment.l.template | keep | the template's wording, fields, details and Last updated stay as they were; it has one thread fewer, its commented line stays with a deleted mark, and a line that a comment was deleted is added to its Activity | legal-template-comment.delete.r.the-commented-line-stays | decided | pm:answers.md "It stays, also delete comment activity should be logged. Basically in the original comment there can be a delete marker / tag /etc" |

## 5. People part way through
None: a thread has no part-way state, and no reach row names one (legal-template-comment, sections 4
and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template-comment.delete.k.same-time | same-time | legal-template-comment.reply.r.two-people-on-one-thread |
| legal-template-comment.delete.k.copy | copy | n/a: a thread is never copied; a clone carries no comments |
| legal-template-comment.delete.k.outside | outside | n/a: nothing is sent out of the app; no one is told a thread was deleted |
| legal-template-comment.delete.k.who-may | who-may | legal-template-comment.delete.r.who-may |
| legal-template-comment.delete.k.server-check | server-check | legal-template-comment.delete.r.who-may |
| legal-template-comment.delete.k.time | time | legal-template-comment.delete.r.delete-takes-the-whole-thread |
| legal-template-comment.delete.k.changed-while-open | changed-while-open | legal-template-comment.reply.r.what-the-open-pane-shows-of-others |
| legal-template-comment.delete.k.empty-input | empty-input | n/a: Delete thread takes no input; it acts on the thread whose ⋯ was opened |
| legal-template-comment.delete.k.deleted-link | deleted-link | legal-template-comment.reply.r.two-people-on-one-thread |
| legal-template-comment.delete.k.read-only | read-only | legal-template-comment.r.an-archived-templates-threads-are-read-only |
| legal-template-comment.delete.k.read-cap | read-cap | n/a: it deletes one thread of the one template open; no list of rows is read |
| legal-template-comment.delete.k.confirm-first | confirm-first | legal-template-comment.delete.r.delete-thread-asks-first |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template-comment.delete.t.thread-deleted | screen.template-comments.thread-delete | Thread deleted | the thread and every reply in it are gone for everyone; Undo for 10 seconds puts it back, and after that it is erased | legal-template-comment.delete.r.delete-takes-the-whole-thread | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-template-comment-delete-asks-first
blocks: [legal-template-comment.delete.r.delete-thread-asks-first]
ask: Does Delete thread ask before it deletes a thread and its replies?
options: [no: it deletes at once, and Undo shows for 10 seconds | yes: a small dialog, Delete this thread? with Cancel and Delete, then the message with Undo]
recommended: no: it deletes at once, and Undo shows for 10 seconds
default_if_no_answer: no: it deletes at once, and Undo shows for 10 seconds
door: two-way
level: edge
who: [product]
status: answered
answer: not the recommended option: a small Delete this thread? dialog, then Undo, Hitansh Chandra on 2026-11-27 - pm:answers.md "Yes, a small Delete this thread? dialog, then Undo"
```

```question
id: q.legal-template-comment-delete-and-its-activity-line
blocks: [legal-template-comment.delete.r.the-commented-line-stays, legal-template-comment.delete~legal-template-comment.l.template]
ask: A thread is deleted, and its Undo is gone. The template's Activity has a line saying who commented and when (ids only, never the words). Does that line stay?
options: [it stays, showing who commented and when, with no link to the gone thread | it is erased with the thread]
recommended: it stays, showing who commented and when, with no link to the gone thread
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the first option and more, in his own words, Hitansh Chandra on 2026-11-27 - pm:answers.md "It stays, also delete comment activity should be logged. Basically in the original comment there can be a delete marker / tag /etc". The commented line stays with a deleted mark, and the delete writes its own Activity line. Carried by dec.2026-11-27.a-deleted-threads-line-stays-marked-and-the-delete-is-logged
```
