---
id: legal-review-comment.reopen
kind: action
thing: legal-review-comment
verb: update
title: Reopen a resolved comment thread on a review-table answer
feature: feat.review-table-comments.scope.thread-actions
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.review-side-panel.reopen]
started_by: []
touches: [legal-review-comment.l.answer]
writes_fields: [legal-review-comment.f.state]
writes_history: [kind.legal-review-answer-event.reopened-a-comment]
edits_kinds: []
reads: [legal-review-answer, legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Reopen a resolved comment thread on a review-table answer

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-comment-reopen.md](../../answers/legal-review-comment-reopen.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A Resolved thread shows Resolved where an open one shows its tick; pressing it reopens the thread. The same
people who may resolve a thread may reopen it: its author, the owner, Edit people and Legal Admins. The thread is
Open again, no longer faded, counted on the cell's comment mark and under Open. Thread reopened shows with Undo,
and the answer's History gains reopened a comment. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-comment.reopen.r.reopening-opens-the-thread-again · Reopening makes the thread Open again
**When** a person who may reopen it presses Resolved on a Resolved thread, **the system shall** set the thread Open, show it unfaded under Open, count it again on the cell's comment mark, write reopened a comment in the answer's History, and say Thread reopened with Undo; its author, words, mentions and replies stay as they were.

```rule
id: legal-review-comment.reopen.r.reopening-opens-the-thread-again
ears: event
uses: [legal-review-comment.f.state, legal-review-comment.f.author, legal-review-comment.f.mentions]
cases: []
states: [legal-review-comment.s.resolved, legal-review-comment.s.open]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.reopen.x.grace-reopens-sams-thread]
sources:
  - pm:request-2026-11-30-review-tables.md "the resolve tick (or Resolved, which reopens)"
  - pm:request-2026-11-30-review-tables.md "Thread reopened"
```

#### legal-review-comment.reopen.r.who-reopens · Only the author, the owner, Edit people and Legal Admins reopen
**If** a person who neither wrote the thread nor is its table's owner, an Edit person or a Legal Admin tries to reopen it, or the table is archived, **then the system shall** show Resolved to them as a mark they cannot press, and refuse the call on the server.

```rule
id: legal-review-comment.reopen.r.who-reopens
ears: unwanted
uses: [legal-review-comment.f.author, legal-review-table.c.is-owner, legal-review-table.c.is-legal-admin, legal-review-table.f.people, legal-review-table.c.is-read-only]
cases: [who-may, server-check]
states: [legal-review-comment.s.resolved]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.reopen.x.sam-cannot-reopen-grace-s-thread, legal-review-comment.reopen.x.grace-reopens-sams-thread]
sources:
  - pm:request-2026-11-30-review-tables.md "**Resolve** / **Reopen** — the thread's author, the owner, Edit and Legal Admins: "
```

#### legal-review-comment.reopen.r.undo-resolves-it-again · Undo resolves the thread again
**When** the person presses Undo on Thread reopened, within its 10 seconds, **the system shall** set the thread Resolved again, as it was.

```rule
id: legal-review-comment.reopen.r.undo-resolves-it-again
ears: event
uses: [legal-review-comment.f.state]
cases: [time]
states: [legal-review-comment.s.open, legal-review-comment.s.resolved]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-comment.reopen.x.grace-reopens-sams-thread]
sources:
  - pm:request-2026-11-30-review-tables.md "Thread reopened"
  - pm:request-2026-11-30-review-tables.md "Messages appear the same way as in Intake (same component, position and timing). Messages with Undo stay 10 seconds; a confirmation of three words or fewer has no full stop."
```

What the History shows after an Undo follows legal-review-answer.r.what-an-undo-writes-in-history.

## 3. Examples

```example
id: legal-review-comment.reopen.x.grace-reopens-sams-thread
rules: [legal-review-comment.reopen.r.reopening-opens-the-thread-again, legal-review-comment.reopen.r.who-reopens, legal-review-comment.reopen.r.undo-resolves-it-again]
case: happy path
states: [legal-review-comment.s.resolved, legal-review-comment.s.open]
given:
  - Sam's thread on Brightline's Liability cap is Resolved; Grace is the owner
when: Grace presses Resolved on it, presses Undo, then presses Resolved again and leaves it
then:
  - Thread reopened shows with Undo; Undo sets it Resolved, and the second press opens it again
  - the thread is unfaded under Open, and the cell's comment mark counts it
  - read back: Matt reopens the panel; Sam's thread is under Open, and the answer's History has Grace reopened a comment
proof: none
```

```example
id: legal-review-comment.reopen.x.sam-cannot-reopen-grace-s-thread
rules: [legal-review-comment.reopen.r.who-reopens]
case: who-may
states: [legal-review-comment.s.resolved]
given:
  - Grace's thread on Kestrel's Notice period is Resolved; Sam has View
when: Sam looks at it, and a reopen call is sent to the server in his name
then:
  - Resolved shows as a mark he cannot press; the call is refused and the thread stays Resolved
  - read back: Grace reopens the panel; the thread is still under Resolved
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-comment.reopen~legal-review-comment.l.answer | legal-review-comment.l.answer | keep | the answer's value and review state stay as they were; its comment mark counts one more open thread | legal-review-comment.reopen.r.reopening-opens-the-thread-again | decided | see legal-review-comment.reopen.r.reopening-opens-the-thread-again |

## 5. People part way through
None: a thread has no part-way state, and no reach row names one (legal-review-comment, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-comment.reopen.k.same-time | same-time | n/a: two people who reopen one thread at once leave it Open; the second finds nothing to change and writes no second line |
| legal-review-comment.reopen.k.copy | copy | n/a: a thread is never copied |
| legal-review-comment.reopen.k.outside | outside | n/a: reopening tells nobody and sends nothing out of the app |
| legal-review-comment.reopen.k.who-may | who-may | legal-review-comment.reopen.r.who-reopens |
| legal-review-comment.reopen.k.server-check | server-check | legal-review-comment.reopen.r.who-reopens |
| legal-review-comment.reopen.k.time | time | legal-review-comment.reopen.r.undo-resolves-it-again |
| legal-review-comment.reopen.k.changed-while-open | changed-while-open | n/a: threads show live without a reload (the request's section 29); a thread reopened by someone else turns unfaded in the open panel, and nothing typed is lost |
| legal-review-comment.reopen.k.empty-input | empty-input | n/a: Resolved takes no input; it acts on the thread it is on |
| legal-review-comment.reopen.k.deleted-link | deleted-link | n/a: a thread with nothing left is gone from the panel, so there is nothing to reopen; one whose first comment is deleted keeps its replies and reopens as any other |
| legal-review-comment.reopen.k.read-cap | read-cap | n/a: it reads the one thread and its answer; no list of rows is read |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-comment.reopen.t.thread-reopened | screen.review-side-panel.reopen | Thread reopened | the thread is Open again for everyone and counted on the cell's comment mark; Undo for 10 seconds resolves it again | legal-review-comment.reopen.r.reopening-opens-the-thread-again | n/a: no code yet |
| legal-review-comment.reopen.t.resolved-mark | screen.review-side-panel.reopen | Resolved | for the author, the owner, Edit and Legal Admins it reopens the thread; for everyone else it only says the thread is settled | legal-review-comment.reopen.r.who-reopens | n/a: no code yet |

## 8. Open questions
None: the request settles every rule on this page.
