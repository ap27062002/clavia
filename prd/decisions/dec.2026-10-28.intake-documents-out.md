---
id: dec.2026-10-28.intake-documents-out
kind: decision
title: A request's documents stay out until file storage lands
status: agreed
---

# A request's documents stay out until file storage lands

## 1. Question
A request can carry documents and each document can carry versions. The request page draws the draft that the create-request automation attached, and offers upload, Email with Outlook, Open in Word and a version picker. Of those, upload says file storage comes in a later phase and stores nothing, Email with Outlook says the connector comes in a later phase and sends nothing, Open in Word writes the blocks into a plain text file, and the compare dialog and the redline behind it are both in the code with nothing importing either one. Is this a feature of the book now?

## 2. Choice

```decision
id: dec.2026-10-28.intake-documents-out
question: Are a request's documents and their versions in scope for this book now?
options: [out, until file storage lands, and then as its own change note; in, as a small feature covering only the draft create_request already attaches; in, as a full feature including upload, sending and compare as targets]
chosen: out, until file storage lands, and then as its own change note
reason: rewritten on 2026-10-30, because the reason it gave had stopped being true while the choice stayed right. A request still cannot carry a document end to end, and the place it stops is narrower than the original reason said: the one action that writes a document refuses before any write, because its own call to the Doc API is answered 404 (LB-70), so the first draft the form asks for, an upload and a new version all stop at that same call. Two of the things the book would have to say about a stored document are written by nothing either: nothing marks a document shared with the person who asked, and nothing fills its contract key. So there is still no happy path to write, and a small depth would still be a page of refusals, but the reason is one broken call and two unwritten columns rather than controls with nothing behind them. A change note can add the feature in one piece once the call answers.
door: two-way
decided_by: project owner (delegated in chat 2026-10-28); step: recommended
date: 2026-10-28
answers: [q.intake-documents-in-or-out]
changes: [feat.intake-documents]
may_change_if: file storage lands, or a customer needs the attached draft sent out before it does
```

## 3. Why
The option the question marked recommended was taken, which is step 1 of the order the project owner gave when handing the choice over.

The feature page stays in the book at small depth with its in-or-out set to out, so the reason is written down once and nothing on it is read as a promise. The two thing pages it would need, the request's documents and their versions, keep their rows in the "Not written" table on part-0-front/features.md.

Where the delegation itself is written down: `prd-work/notes/front-pages.md`, under "The delegated scope calls of 2026-10-28". It records the project owner's own words in chat on 2026-10-28 and the three choices taken under them. There is no PM answer row behind this decision and there is meant not to be: it settles scope, not behaviour, and no rule anywhere is `decided` on it.

**What was re-read on 2026-10-30, and what it changed.** The choice holds, its stated reason did not, and `may_change_if` has half fired. None of those three is the same as the others, which is why all three are written out.**

**What the original reason said.** That every control on the feature except reading the attached draft is a message with nothing behind it. Four of those claims are now false. Upload uploads the file to platform storage for real and then asks for the document to be added. Compare is deployed, dialog and redline both. Seven automations write the document object, with refusals that are real refusals rather than placeholder text. And the first draft is no longer attached inside Create Request at all: the form adds each chosen template afterwards, one call each, so a draft that fails is named with the automation's own reason rather than vanishing inside another run. Of the original reason only one clause survives: Email with Outlook is still a message that sends nothing.

**What actually keeps documents out, which is narrower and more useful.** Three things, and the first is one line of code answering wrongly:

* `Legal Document | Add` fails before any write, because its own call to the Doc API is answered 404 (LB-70). Every route into the store runs through it — the first draft, an upload, a new version — so all of them stop in the same place, and the screen shows the automation's refusal rather than a success it did not give.
* Nothing marks a document as shared with the person who asked, so the book could not say what a requester may see of one.
* Nothing fills a document's contract key, so the book could not say how a document joins the contract a request opened.

A feature written now would therefore be a page about a call that 404s, not a page about controls with nothing behind them. That is a sharper thing to hand a developer, and it is one ticket rather than a phase.

**`may_change_if` has half fired.** Its first condition was that file storage lands. It has: the upload control puts the file in platform storage today. Its second condition — a customer needing the attached draft sent out before storage arrives — has not. So the trigger as written is met in part, and this decision is not reversed by that. Reversing it is the PM's call and nobody else's; what this section does is make sure the call is made against what is true now rather than against a reason that was true on 2026-10-28. The question to put is whether a feature whose single blocker is a 404 is still out of scope, and the recommended answer is not ours to give.

**What did not change.** The chosen option, the depth, the in-or-out on the feature page, the not-written rows on `part-0-front/features.md` and the `changes` list are all as they were. No rule in the book was re-statused by this re-reading.
