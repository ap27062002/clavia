---
id: dec.2026-12-04.a-redline-tag-really-reaches-the-intake-request
kind: decision
title: A redline tagged to a request is written to that request in Intake in v1
status: agreed
---

# A redline tagged to a request is written to that request in Intake in v1

## 1. Question
Tagging a redline to a request could be a real write into Intake or a note that lives only on the chat page. The PRD argues both ways with itself, which is why the rule has been a conflict. Which holds for v1?

## 2. Choice

```decision
id: dec.2026-12-04.a-redline-tag-really-reaches-the-intake-request
question: canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request says a document can be tagged to an Intake request. The Chat PRD's non-goals for v1 leave out writing to Intake directly and say its prototype keeps tags on the page only, while its ninth prototype issue says v1 needs a real tag or a clear label. Which holds for v1?
options: [the tag is written to the Intake request, so the request shows the redline, and the tag pane says so | the tag stays on the page only, and the tag pane says plainly that it is not sent to Intake, as the shared Chat prototype does]
chosen: the tag is written to the Intake request, so the request shows the redline, and the tag pane says so
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-04: pm:answers.md "the tag is written to the Intake request, so the request shows the redline, and the tag pane says so" (answering q.canvas-a-redline-tag-writes-to-intake), on the ground of her own pm:request-2026-11-18-chat-prd.md "v1 needs real send, post and tag, or clear labels".
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-04
answers: [q.canvas-a-redline-tag-writes-to-intake]
changes: [canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request, canvas.conflict.a-tag-stays-on-the-page-or-reaches-intake, canvas.tag-a-document-to-a-request.k.input-while-busy, canvas.tag-a-document-to-a-request.k.outside, canvas.tag-a-document-to-a-request.k.outside-must-not-hold, canvas.tag-a-document-to-a-request.k.outside-value]
may_change_if: the cross-part write is found to need more of Intake than the phase can carry, in which case the clear label is the fallback her ninth issue already allows
```

## 3. Why
**Chosen against the book's recommendation, and against a non-goal she wrote herself.** One line of her PRD
keeps direct Intake writes out of this phase; another says the phase needs either a working tag or an honest
label on a tag that does nothing. Only one of the two survives, and she kept the working tag — the same call
she made on 2026-12-03 for the job email and for the Slack reply. Three times now she has preferred the built
thing to the labelled gap.

**It resolves a conflict rather than narrowing one.** canvas.conflict.a-tag-stays-on-the-page-or-reaches-intake
held the PRD's R-1.8 against the PRD's own non-goals, and
canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request has been status conflict
since. That rule is now decided and says the tag reaches the request.

**What it costs the devs, plainly, because this is the most expensive of the three reversals.** A tag now writes
into another part's records. The chat has not written to Intake before, so this is a new path, not a new field:
the request page has to show a redline it did not make, the write has to be refused on the server when the
person may not write to that request — which is exactly what
dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server now requires of every call — and a tag has
to be undoable, since canvas.r.nothing-changes-without-a-press-and-every-change-can-be-undone says every change
can be undone and this change is now visible to other people.

**What it does not settle.** Which request a tag row belongs to when two are open is
q.canvas-a-tag-row-tells-two-requests-apart, and what a tagged redline shows on the request is
q.canvas-a-tagged-redline-shows-its-request. Both are still open on that rule, and both got harder rather than
easier, because the tag now has a reader outside the chat.
