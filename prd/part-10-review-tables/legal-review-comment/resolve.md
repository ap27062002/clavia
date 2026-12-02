---
id: legal-review-comment.resolve
kind: action
thing: legal-review-comment
verb: update
title: Resolve a comment thread on a review-table answer
feature: feat.review-table-comments.scope.thread-actions
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.review-side-panel.resolve]
started_by: []
touches: [legal-review-comment.l.answer]
writes_fields: [legal-review-comment.f.state]
writes_history: [kind.legal-review-answer-event.resolved-a-comment]
edits_kinds: []
reads: [legal-review-answer, legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Resolve a comment thread on a review-table answer

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-comment-resolve.md](../../answers/legal-review-comment-resolve.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
When the point of a thread is settled, its author, the owner, an Edit person or a Legal Admin presses the
resolve tick on the thread in the Comments tab. The thread becomes Resolved: it is listed faded, under Resolved,
and no longer counts on the cell's comment mark or under Open. Thread resolved shows with Undo, and the answer's
History gains resolved a comment. Reopen takes it back (legal-review-comment.reopen). Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-review-comment.resolve.r.resolving-settles-the-thread · Resolving a thread makes it Resolved, faded
**When** a person who may resolve it presses the resolve tick on an Open thread, **the system shall** set the thread Resolved, list it faded under Resolved, take it off the open count of the cell's comment mark, write resolved a comment in the answer's History, and say Thread resolved with Undo; its author, words and mentions stay as they were.

```rule
id: legal-review-comment.resolve.r.resolving-settles-the-thread
ears: event
uses: [legal-review-comment.f.state, legal-review-comment.f.author, legal-review-comment.f.mentions]
cases: []
states: [legal-review-comment.s.open, legal-review-comment.s.resolved]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.resolve.x.matt-resolves-the-cap-thread]
sources:
  - pm:request-2026-11-30-review-tables.md "**Resolve** / **Reopen** — the thread's author, the owner, Edit and Legal Admins: "
  - pm:request-2026-11-30-review-tables.md "Every thread on this answer, newest first; resolved threads are faded."
```

Resolving tells nobody: the request's notices are for mentions only (legal-review-comment.tell-the-mentioned).

#### legal-review-comment.resolve.r.who-resolves · Only the author, the owner, Edit people and Legal Admins resolve
**If** anyone else (a View or Review person who did not write the thread, or anyone while the table is archived) tries to resolve a thread, **then the system shall** show them no resolve tick and refuse the call on the server.

```rule
id: legal-review-comment.resolve.r.who-resolves
ears: unwanted
uses: [legal-review-comment.f.author, legal-review-table.c.is-owner, legal-review-table.c.is-legal-admin, legal-review-table.f.people, legal-review-table.c.is-read-only]
cases: [who-may, server-check]
states: [legal-review-comment.s.open]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.resolve.x.lena-cannot-resolve-matts-thread, legal-review-comment.resolve.x.sam-resolves-his-own]
sources:
  - pm:request-2026-11-30-review-tables.md "**Resolve** / **Reopen** — the thread's author, the owner, Edit and Legal Admins: "
  - pm:request-2026-11-30-review-tables.md "Every control is shown only to the people who may use it, and the server checks every action."
```

The author may resolve their own thread whatever their role (legal-review-comment.r.what-the-author-may-do).

#### legal-review-comment.resolve.r.undo-puts-it-back-to-open · Undo puts the thread back to Open
**When** the person presses Undo on Thread resolved, within its 10 seconds, **the system shall** put the thread back to Open, where it was.

```rule
id: legal-review-comment.resolve.r.undo-puts-it-back-to-open
ears: event
uses: [legal-review-comment.f.state]
cases: [time]
states: [legal-review-comment.s.resolved, legal-review-comment.s.open]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.resolve.x.matt-resolves-the-cap-thread]
sources:
  - pm:request-2026-11-30-review-tables.md "Thread resolved"
  - pm:request-2026-11-30-review-tables.md "Messages appear the same way as in Intake (same component, position and timing). Messages with Undo stay 10 seconds; a confirmation of three words or fewer has no full stop."
```

How long Undo stays is legal-review-table.r.undo-stays-10-seconds. What the History shows after an Undo follows
legal-review-answer.r.what-an-undo-writes-in-history.

## 3. Examples

```example
id: legal-review-comment.resolve.x.matt-resolves-the-cap-thread
rules: [legal-review-comment.resolve.r.resolving-settles-the-thread, legal-review-comment.resolve.r.undo-puts-it-back-to-open]
case: happy path
states: [legal-review-comment.s.open, legal-review-comment.s.resolved]
given:
  - Brightline's Liability cap has 2 open threads, Matt's and Sam's; the cell's comment mark says 2 comments; Matt has Edit
when: Matt presses the resolve tick on Sam's thread, then presses Undo, then resolves it again and leaves it
then:
  - Thread resolved shows with Undo; Undo puts Sam's thread back to Open, and the second resolve sets it Resolved again
  - Sam's thread is faded and listed under Resolved; Open counts 1, and the comment mark says 1 comment
  - read back: Grace reopens the panel; Resolved 1 shows Sam's thread faded, and the answer's History has Matt resolved a comment
proof: none
```

```example
id: legal-review-comment.resolve.x.lena-cannot-resolve-matts-thread
rules: [legal-review-comment.resolve.r.who-resolves]
case: who-may
states: [legal-review-comment.s.open]
given:
  - Matt's thread on Brightline's Liability cap is open; Lena has Review
when: Lena opens the thread, and a resolve call is sent to the server in her name
then:
  - no resolve tick shows to her; the call is refused and the thread stays Open
  - read back: Matt reopens the panel; his thread is still under Open
proof: none
```

```example
id: legal-review-comment.resolve.x.sam-resolves-his-own
rules: [legal-review-comment.resolve.r.who-resolves]
case: who-may
states: [legal-review-comment.s.resolved]
given:
  - Sam, who has View, wrote a thread on Pylon's Cap amount
when: Sam presses the resolve tick on his own thread
then:
  - the thread is Resolved, as its author may
  - read back: Lena opens the panel; Sam's thread is faded under Resolved
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-comment.resolve~legal-review-comment.l.answer | legal-review-comment.l.answer | keep | the answer's value and review state stay as they were; its comment mark counts one fewer open thread | legal-review-comment.resolve.r.resolving-settles-the-thread | decided | see legal-review-comment.resolve.r.resolving-settles-the-thread |

## 5. People part way through
None: a thread has no part-way state, and no reach row names one (legal-review-comment, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-comment.resolve.k.same-time | same-time | n/a: two people who resolve one thread at once leave it Resolved; the second finds nothing to change and writes no second line |
| legal-review-comment.resolve.k.copy | copy | n/a: a thread is never copied |
| legal-review-comment.resolve.k.outside | outside | n/a: resolving tells nobody and sends nothing out of the app |
| legal-review-comment.resolve.k.who-may | who-may | legal-review-comment.resolve.r.who-resolves |
| legal-review-comment.resolve.k.server-check | server-check | legal-review-comment.resolve.r.who-resolves |
| legal-review-comment.resolve.k.time | time | legal-review-comment.resolve.r.undo-puts-it-back-to-open |
| legal-review-comment.resolve.k.changed-while-open | changed-while-open | n/a: threads show live without a reload (the request's section 29); a thread resolved by someone else turns faded in the open panel, and nothing typed is lost |
| legal-review-comment.resolve.k.empty-input | empty-input | n/a: the tick takes no input; it acts on the thread it is on |
| legal-review-comment.resolve.k.deleted-link | deleted-link | n/a: a thread whose first comment is deleted keeps its replies and can still be resolved; one with nothing left is gone from the panel, so no tick is left to press |
| legal-review-comment.resolve.k.read-cap | read-cap | n/a: it reads the one thread and its answer; no list of rows is read |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-comment.resolve.t.thread-resolved | screen.review-side-panel.resolve | Thread resolved | the thread is Resolved for everyone, listed faded under Resolved and off the cell's open count; Undo for 10 seconds puts it back to Open | legal-review-comment.resolve.r.resolving-settles-the-thread | n/a: no code yet |

## 8. Open questions
None: the request settles every rule on this page.
