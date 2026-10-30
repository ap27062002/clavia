---
id: dec.2026-10-30.intake-documents-back-in
kind: decision
title: A request's documents come back into scope, and the decision that put them out is replaced
status: agreed
---

# A request's documents come back into scope, and the decision that put them out is replaced

> **This decision replaces [dec.2026-10-28.intake-documents-out](dec.2026-10-28.intake-documents-out.md).**
> That page put a request's documents out of the book until file storage landed. Storage has landed, and
> the reason the page gave has almost entirely stopped being true. The older page is kept, because the
> reasoning is the record of how the book got here, and it now points forward to this one.

## 1. Question
A request's documents were put out of the book on 2026-10-28, on the ground that every control the feature offered was a message with nothing behind it. A re-reading on 2026-10-30 found that only one clause of that ground survives. Upload puts the file into platform storage for real. Compare is a deployed automation, dialog and redline both. Seven automations write the document record, with refusals that refuse rather than placeholder text. And the one condition the older decision had written into its own `may_change_if` — that file storage lands — has happened. Are documents in scope now?

## 2. Choice

```decision
id: dec.2026-10-30.intake-documents-back-in
question: Are a request's documents and their versions in scope for this book now that file storage has landed and the original ground for keeping them out has gone?
options: [back in, and the documents feature is written: the seven legal-document actions become pages and the one-way doors on the document record are answered now; still out, because the one door into the store refuses on a 404 and a feature written today would be a page about a broken call; back in at small depth only, covering the draft a request arrives with and nothing that a person has to start]
chosen: back in, and the documents feature is written: the seven legal-document actions become pages and the one-way doors on the document record are answered now
reason: the PM answered on 2026-10-30, pm:answers.md:82 "documents come back into scope, reversing dec.2026-10-28.intake-documents-out". The ground the original stood on is named and so is what is left of it: pm:answers.md:82 "That decision was taken on the ground that every document control was" a message with nothing behind it, and of that ground one clause survives — Email with Outlook is still a message that sends nothing. Everything else has been built: pm:answers.md:82 "Upload stores for real, Compare is a deployed automation, and seven automations write the object with real refusals". The older page's own `may_change_if` named file storage landing and it has landed, so the trigger it wrote for itself fired. What follows is pm:answers.md:82 "the seven legal-document actions stop being not-written rows and become pages", and pm:answers.md:82 "the five one-way doors on the document record are live and to be answered now".
door: two-way
decided_by: Apoorva Ankit
date: 2026-10-30
answers: [q.intake-documents-back-in]
changes: [feat.intake-documents]
may_change_if: the one door into the store goes on refusing long enough that a written feature would stay a page of refusals, in which case the depth is reconsidered rather than the scope
```

## 3. Why

### What this changes in dec.2026-10-28.intake-documents-out, and in what respect
That page chose "out, until file storage lands, and then as its own change note", and it was rewritten on 2026-10-30 to say that the choice held while its stated reason no longer did. **The choice does not hold any more, and this decision replaces it.** Three things separate the two pages, and all three were in front of the PM:

- **The ground is gone, bar one clause.** The original reason was that every document control was a message with nothing behind it. Upload stores for real; Compare is deployed; seven automations write the record and refuse for real reasons. Of the original ground only Email with Outlook survives as a message that sends nothing.
- **Its own trigger fired.** The older page's `may_change_if` read "file storage lands". The upload control puts a file into platform storage today, so the condition the decision set for its own reversal has been met. The older page had called that half-fired and said the reversal was the PM's call and nobody else's; this is that call.
- **The one thing still broken is narrower than a scope question.** `Legal Document | Add` is answered 404 by its own call to the Doc API (LB-70), and every route into the store runs through it. That makes a written feature a feature with a broken happy path, which is a depth and a ticket, not a reason to leave the record undescribed.

### What is written now, and what is owed
This pass carried the PM's answers of 2026-10-30 onto the document record itself: four rules in section 9 of [legal-document/00-about.md](../part-4-requests/legal-document/00-about.md), the conflict rows beside them, and the delete cascade on a comment thread.

**The seven action pages are owed and are deliberately not written here.** Each of the seven rows in the "Not written" table on [features.md](../part-0-front/features.md) now says the page is owed under this decision instead of saying documents are out of scope. Writing them is a pass of its own: it needs the screens the controls sit on, the refusals each automation really makes, and the ripple rows into a request. Nothing in this page should be read as those pages existing.

**The feature's in-or-out moves here; its scope rows are owed.** `feat.intake-documents` on [features.md](../part-0-front/features.md) now reads `in`, which is the one row this decision changes. Its depth stays `small`, because nothing in this answer settles depth. The six scope rows inside [feature-intake-documents.md](../part-4-requests/feature-intake-documents.md) still read as they were written under the decision this page replaces — five of them `out` "by the decision above" — and they are the documents pass's first job. They are left as they are rather than half-moved, so that nobody reads a row that was reworded without the pages behind it.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md), which makes the PM team's answer rows what confirms what this book cannot read out of code.
