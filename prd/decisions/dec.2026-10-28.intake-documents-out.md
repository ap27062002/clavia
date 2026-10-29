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
reason: every control on the feature except reading the attached draft is a message with nothing behind it, so there is no happy path to write and a small depth would be a page of refusals. A change note after file storage lands can add the feature in one piece, with the upload, the sending and the compare written together.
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
