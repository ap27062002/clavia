---
id: legal-template-comment.resolve
kind: action
thing: legal-template-comment
verb: update
title: Resolve a template's comment thread
feature: feat.template-review.scope.comments
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.template-comments.thread-resolve]
started_by: []
touches: []
writes_fields: [legal-template-comment.f.state]
writes_history: [kind.legal-template-activity.comment-resolved]
edits_kinds: []
reads: [legal-template]
ours: no-code-yet
status: draft
old_ids: []
---

# Resolve a template's comment thread

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-comment-resolve.md](../../answers/legal-template-comment-resolve.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
From an open thread's ⋯ in the Comments pane, a person picks **Resolve thread**. The thread becomes
Resolved: it moves out of Open into Resolved, after the open threads under All, and the Comments
button counts one open thread fewer. Its comments and replies stay. "Thread resolved" shows with
Undo for 10 seconds. Reopen thread brings it back (legal-template-comment.reopen).

The template's owner, Legal Admins and the thread's author resolve and reopen a thread, as Hitansh
Chandra answered on 2026-11-27 (legal-template-comment.resolve.r.who-may-resolve-and-reopen). Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-template-comment.resolve.r.resolve-settles-the-thread · Resolve thread settles the thread
**When** a person who may resolve picks Resolve thread on an open thread, **the system shall** set it to Resolved, list it under Resolved and after the open threads under All, count one open thread fewer on the Comments button, keep its author, comments and replies, and say "Thread resolved" with Undo for 10 seconds.

```rule
id: legal-template-comment.resolve.r.resolve-settles-the-thread
ears: event
uses: [legal-template-comment.f.state, legal-template-comment.f.author]
cases: [time]
states: [legal-template-comment.s.open, legal-template-comment.s.resolved]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.resolve.x.roger-resolves-matts-thread]
sources:
  - pm:request-2026-11-26-templates.md "Its ⋯: **Resolve thread** / **Reopen thread**"
  - pm:request-2026-11-26-templates.md "Thread resolved"
  - pm:request-2026-11-26-templates.md "Messages appear the same way as in Intake (same component, position and timing). Messages with Undo stay 10 seconds."
```

The list order and counts are legal-template-comment.r.threads-open-first-then-in-wording-order. The
message is legal-template.r.undo-messages-stay-ten-seconds; the resolve is made at once, and Undo's second
call puts the thread back Open (legal-template.r.what-undo-takes-back). Resolving a
thread writes its own Activity line, "resolved a comment" (legal-template-comment.add.r.each-comment-action-writes-its-own-line).

#### legal-template-comment.resolve.r.who-may-resolve-and-reopen · Who may resolve and reopen a thread
**If** someone who is not the template's owner, a Legal Admin or the thread's author picks Resolve thread or Reopen thread, **then the system shall** offer them neither and refuse the call on the server; the owner, Legal Admins and the person who started the thread resolve and reopen it.

```rule
id: legal-template-comment.resolve.r.who-may-resolve-and-reopen
ears: unwanted
uses: [legal-template.c.may-comment, legal-template.c.may-manage, legal-template.f.owner, legal-template-comment.f.author]
cases: [who-may, server-check]
states: [legal-template-comment.s.open, legal-template-comment.s.resolved]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-comment.resolve.x.priya-has-no-thread-menu, legal-template-comment.resolve.x.roger-resolves-matts-thread, legal-template-comment.reopen.x.matt-reopens-his-thread]
sources:
  - pm:request-2026-11-26-templates.md "The owner, Legal Admins, Editors and Commenters (in Clavia only)"
  - pm:request-2026-11-26-templates.md "**Delete thread** (author, owner, Legal Admin)."
  - pm:answers.md "the template's owner, Legal Admins and the thread's author resolve or reopen it"
  - pm:answers.md "Owners, legal admins and the one who commented"
```

The request said who may delete a thread (legal-template-comment.delete.r.who-may) and who may
comment, not who may resolve or reopen one; the answer gives the same people as delete.

## 3. Examples

```example
id: legal-template-comment.resolve.x.roger-resolves-matts-thread
rules: [legal-template-comment.resolve.r.resolve-settles-the-thread, legal-template-comment.resolve.r.who-may-resolve-and-reopen]
case: happy path
states: [legal-template-comment.s.resolved]
given:
  - "Mutual NDA (UK)" has two open threads, Matt's on clause 7 and Lena's on the whole template; the Comments button shows 2
when: Roger picks Resolve thread in the ⋯ of Matt's thread
then:
  - "Thread resolved" shows with Undo for 10 seconds
  - the tabs read All 2, Open 1, Resolved 1; the Comments button shows 1; Matt's thread is listed after Lena's under All
  - Matt's comment and Roger's reply are still in the thread
  - Activity has a new line: Roger Bennett resolved a comment; it holds none of the thread's words
  - read back: Matt reopens the pane and finds his thread under Resolved
proof: none
```

```example
id: legal-template-comment.resolve.x.priya-has-no-thread-menu
rules: [legal-template-comment.resolve.r.who-may-resolve-and-reopen]
case: who-may
states: [legal-template-comment.s.open]
given:
  - Priya, Non-legal and not on the share list, opens the Published "Mutual NDA (UK)"
when: she looks at Matt's open thread, and a resolve call for it is sent to the server in her name
then:
  - the thread shows no ⋯ to her, and the call is refused; the thread stays Open
  - Lena, a Commenter who did not start Matt's thread, finds no Resolve thread in its ⋯ either
  - read back: Roger reopens the pane and Matt's thread is still under Open
proof: none
```

## 4. Ripple
None: resolving changes only the thread's own state and no link (legal-template-comment, section 6).

## 5. People part way through
None: a thread has no part-way state, and no reach row names one (legal-template-comment, sections 4
and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template-comment.resolve.k.same-time | same-time | legal-template-comment.reply.r.two-people-on-one-thread |
| legal-template-comment.resolve.k.copy | copy | n/a: a thread is never copied; a clone carries no comments |
| legal-template-comment.resolve.k.outside | outside | n/a: nothing is sent out of the app; no one is told a thread was resolved |
| legal-template-comment.resolve.k.who-may | who-may | legal-template-comment.resolve.r.who-may-resolve-and-reopen |
| legal-template-comment.resolve.k.server-check | server-check | legal-template-comment.resolve.r.who-may-resolve-and-reopen |
| legal-template-comment.resolve.k.time | time | legal-template-comment.resolve.r.resolve-settles-the-thread |
| legal-template-comment.resolve.k.changed-while-open | changed-while-open | legal-template-comment.reply.r.what-the-open-pane-shows-of-others |
| legal-template-comment.resolve.k.empty-input | empty-input | n/a: Resolve thread takes no input; it acts on the thread whose ⋯ was opened |
| legal-template-comment.resolve.k.deleted-link | deleted-link | legal-template-comment.reply.r.two-people-on-one-thread |
| legal-template-comment.resolve.k.read-only | read-only | legal-template-comment.r.an-archived-templates-threads-are-read-only |
| legal-template-comment.resolve.k.read-cap | read-cap | n/a: it writes one thread of the one template open; no list of rows is read |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template-comment.resolve.t.thread-resolved | screen.template-comments.thread-resolve | Thread resolved | the thread is Resolved, moved under Resolved and no longer counted on the Comments button; its comments stay; Undo for 10 seconds brings it back Open | legal-template-comment.resolve.r.resolve-settles-the-thread | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-template-comment-who-resolves
blocks: [legal-template-comment.resolve.r.who-may-resolve-and-reopen]
ask: The request says who may delete a comment thread (its author, the owner or a Legal Admin) but not who may resolve or reopen one. Who may?
options: [everyone who may comment: the owner, Legal Admins, Editors and Commenters, on any thread | the same as delete: the thread's author, the owner or a Legal Admin | the owner and Legal Admins only]
recommended: everyone who may comment: the owner, Legal Admins, Editors and Commenters, on any thread
default_if_no_answer: everyone who may comment: the owner, Legal Admins, Editors and Commenters, on any thread
door: two-way
level: edge
who: [product]
status: answered
answer: not the recommended option: the same people as delete, Hitansh Chandra on 2026-11-27 - pm:answers.md "the template's owner, Legal Admins and the thread's author resolve or reopen it"
```
