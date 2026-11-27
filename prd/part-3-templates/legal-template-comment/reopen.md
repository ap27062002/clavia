---
id: legal-template-comment.reopen
kind: action
thing: legal-template-comment
verb: update
title: Reopen a resolved comment thread on a template
feature: feat.template-review.scope.comments
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.template-comments.thread-reopen]
started_by: []
touches: []
writes_fields: [legal-template-comment.f.state]
writes_history: [kind.legal-template-activity.comment-reopened]
edits_kinds: []
reads: [legal-template]
ours: no-code-yet
status: draft
old_ids: []
---

# Reopen a resolved comment thread on a template

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-comment-reopen.md](../../answers/legal-template-comment-reopen.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
From a resolved thread's ⋯ in the Comments pane, a person picks **Reopen thread**. The thread is Open
again: it moves back among the open threads, in the order of its words, and the Comments button
counts it again. "Thread reopened" shows with Undo for 10 seconds.

Who may reopen is the same open question as resolve
(legal-template-comment.resolve.r.who-may-resolve-and-reopen). Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-template-comment.reopen.r.reopen-opens-the-thread-again · Reopen thread makes the thread open again
**When** a person who may reopen picks Reopen thread on a resolved thread, **the system shall** set it to Open, list it among the open threads in the order of its words, count it again on the Comments button, keep its author, comments and replies, and say "Thread reopened" with Undo for 10 seconds.

```rule
id: legal-template-comment.reopen.r.reopen-opens-the-thread-again
ears: event
uses: [legal-template-comment.f.state, legal-template-comment.f.author]
cases: [time]
states: [legal-template-comment.s.resolved, legal-template-comment.s.open]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.reopen.x.matt-reopens-his-thread]
sources:
  - pm:request-2026-11-26-templates.md "Its ⋯: **Resolve thread** / **Reopen thread**"
  - pm:request-2026-11-26-templates.md "Thread reopened"
  - pm:request-2026-11-26-templates.md "Messages appear the same way as in Intake (same component, position and timing). Messages with Undo stay 10 seconds."
```

The message is legal-template.r.undo-messages-stay-ten-seconds; Undo puts the thread back Resolved
(legal-template.r.what-undo-takes-back). Reopening writes its own Activity line, "reopened a comment"
(legal-template-comment.add.r.each-comment-action-writes-its-own-line). A thread whose words
were changed away is reopened with nothing lit (legal-template-comment.r.a-thread-outlives-its-words).

## 3. Examples

```example
id: legal-template-comment.reopen.x.matt-reopens-his-thread
rules: [legal-template-comment.reopen.r.reopen-opens-the-thread-again, legal-template-comment.resolve.r.who-may-resolve-and-reopen]
case: happy path
states: [legal-template-comment.s.open]
given:
  - on "Mutual NDA (UK)", Lena's thread on the whole template is Open and Matt's thread on clause 7 is Resolved; the Comments button shows 1
when: Matt, an Editor, picks Reopen thread in the ⋯ of his thread
then:
  - "Thread reopened" shows with Undo for 10 seconds
  - the tabs read All 2, Open 2, Resolved 0, and the Comments button shows 2
  - Activity has a new line: Matt Rivera reopened a comment
  - read back: Roger reopens the pane and finds Matt's thread under Open
proof: none
```


## 4. Ripple
None: reopening changes only the thread's own state and no link (legal-template-comment, section 6).

## 5. People part way through
None: a thread has no part-way state, and no reach row names one (legal-template-comment, sections 4
and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template-comment.reopen.k.same-time | same-time | legal-template-comment.reply.r.two-people-on-one-thread |
| legal-template-comment.reopen.k.copy | copy | n/a: a thread is never copied; a clone carries no comments |
| legal-template-comment.reopen.k.outside | outside | n/a: nothing is sent out of the app; no one is told a thread was reopened |
| legal-template-comment.reopen.k.who-may | who-may | legal-template-comment.resolve.r.who-may-resolve-and-reopen |
| legal-template-comment.reopen.k.server-check | server-check | legal-template-comment.resolve.r.who-may-resolve-and-reopen |
| legal-template-comment.reopen.k.time | time | legal-template-comment.reopen.r.reopen-opens-the-thread-again |
| legal-template-comment.reopen.k.changed-while-open | changed-while-open | legal-template-comment.reply.r.what-the-open-pane-shows-of-others |
| legal-template-comment.reopen.k.empty-input | empty-input | n/a: Reopen thread takes no input; it acts on the thread whose ⋯ was opened |
| legal-template-comment.reopen.k.deleted-link | deleted-link | legal-template-comment.reply.r.two-people-on-one-thread |
| legal-template-comment.reopen.k.read-only | read-only | legal-template-comment.r.an-archived-templates-threads-are-read-only |
| legal-template-comment.reopen.k.read-cap | read-cap | n/a: it writes one thread of the one template open; no list of rows is read |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template-comment.reopen.t.thread-reopened | screen.template-comments.thread-reopen | Thread reopened | the thread is Open again, listed among the open threads and counted on the Comments button; Undo for 10 seconds puts it back Resolved | legal-template-comment.reopen.r.reopen-opens-the-thread-again | n/a: no code yet |

## 8. Open questions
None: who may reopen is q.legal-template-comment-who-resolves, on the resolve page.
