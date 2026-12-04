---
id: canvas.copy-or-show-a-clean-copy
kind: action
thing: canvas
verb: domain
title: Copy the clean draft or the issues summary, or show the clean copy, from the editor's More menu
feature: feat.chat-canvas.scope.copy-or-show-a-clean-copy
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.document-editor.more-copy-clean-draft, screen.document-editor.more-copy-issues-summary, screen.document-editor.more-show-clean-copy]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Copy the clean draft or the issues summary, or show the clean copy, from the editor's More menu

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/canvas-copy-or-show-a-clean-copy.md](../../answers/canvas-copy-or-show-a-clean-copy.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`).

Three items of the editor's More menu only copy or show the review: Copy clean draft, Copy issues summary and Show clean copy. They change nothing. The other three items settle the review, and are canvas.settle-every-change. What each copy holds is q.canvas-what-the-copy-items-hold.

## 2. Rules

#### canvas.copy-or-show-a-clean-copy.r.the-review-can-be-copied-clean-or-as-an-issues-summary · The More menu copies the clean draft, or the issues as a summary
**When** a person presses Copy clean draft or Copy issues summary on the editor's More menu, **the system shall** put on their clipboard the clean draft, or a summary of the issues, and **shall** change nothing in the document.

```rule
id: canvas.copy-or-show-a-clean-copy.r.the-review-can-be-copied-clean-or-as-an-issues-summary
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.canvas-what-the-copy-items-hold]
examples: [canvas.copy-or-show-a-clean-copy.x.the-clean-draft-is-copied]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-1.7 More menu: Accept all, Reject all, Copy clean draft, Copy issues summary, Show clean copy, Reset review."
```

#### canvas.copy-or-show-a-clean-copy.r.the-clean-copy-can-be-shown · Show clean copy shows the document without its marks, and changes nothing
**When** a person presses Show clean copy on the editor's More menu, **the system shall** show the document without its tracked-change marks, and **shall** leave every change as it was, so reading the clean copy decides nothing.

```rule
id: canvas.copy-or-show-a-clean-copy.r.the-clean-copy-can-be-shown
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.canvas-what-the-copy-items-hold]
examples: [canvas.copy-or-show-a-clean-copy.x.the-clean-copy-is-shown]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-1.7 More menu: Accept all, Reject all, Copy clean draft, Copy issues summary, Show clean copy, Reset review."
```

## 3. Examples

```example
id: canvas.copy-or-show-a-clean-copy.x.the-clean-draft-is-copied
rules: [canvas.copy-or-show-a-clean-copy.r.the-review-can-be-copied-clean-or-as-an-issues-summary]
case: outside
states: []
given:
  - a redline of the Northwind NDA with nine changes, three accepted and six open
when: the lawyer presses Copy clean draft, then Copy issues summary
then:
  - the clipboard first holds the document with no marks, then a summary of the issues
  - the nine changes are as they were: three accepted and six open
  - read back: pasting into an email shows the text she copied, and the change column still shows six open cards
proof: none
```

```example
id: canvas.copy-or-show-a-clean-copy.x.the-clean-copy-is-shown
rules: [canvas.copy-or-show-a-clean-copy.r.the-clean-copy-can-be-shown]
case: outside
states: []
given:
  - the same redline
when: the lawyer presses Show clean copy
then:
  - the page shows the document with no struck or underlined words
  - read back: turning the marks back on shows the same three accepted and six open changes
proof: none
```

## 4. Ripple
None: it sets no link row of this book.

## 5. People part way through
None: it acts in one person's own panel, and nobody else is part way through it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| canvas.copy-or-show-a-clean-copy.k.same-time | same-time | q.chat-thread-who-may-run-a-job |
| canvas.copy-or-show-a-clean-copy.k.copy | copy | n/a: it makes no record that could be copied |
| canvas.copy-or-show-a-clean-copy.k.outside | outside | n/a: the copy goes to the person's own clipboard; nothing is sent |
| canvas.copy-or-show-a-clean-copy.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| canvas.copy-or-show-a-clean-copy.k.time | time | n/a: nothing turns on a date or a timer |
| canvas.copy-or-show-a-clean-copy.k.empty-input | empty-input | q.canvas-what-the-copy-items-hold |
| canvas.copy-or-show-a-clean-copy.k.deleted-link | deleted-link | n/a: it reads no other stored thing; it copies the document in the panel |
| canvas.copy-or-show-a-clean-copy.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |

## 7. Screen text that must match
None: the words on its controls are the PRD's, and the rules above say what each does.

## 8. Open questions
None of its own. Its questions are on the canvas page.
