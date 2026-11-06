---
id: dec.2026-11-06.submit-with-ai-greeting-goes-after-the-first-message
kind: decision
title: Submit with AI's greeting goes with the suggestions once the first message is sent
status: agreed
---

# Submit with AI's greeting goes with the suggestions once the first message is sent

## 1. Question
LB-485. A Submit with AI chat opens with Clavia's written greeting ("Tell me what you need from
legal, in your own words…") and three suggestions over the box. Since #389 the suggestions and their
box go the moment the first message or suggestion is sent, and never come back. Since LB-475
(#332, 2026-11-04) the greeting itself was kept as the thread's first message, as the prototype's
request chat keeps it. QA reported on LB-485 that the start text still did not go after the first
message. Should the greeting stay?

## 2. Choice

```decision
id: dec.2026-11-06.submit-with-ai-greeting-goes-after-the-first-message
slice: slice.legal-request-submit-with-ai-greeting
question: Does Clavia's written greeting stay as the first message of a Submit with AI chat after the person sends?
options: [keep the greeting at the top, and only the suggestions and their box go; remove the greeting after the first message too, which undoes LB-475]
chosen: remove the greeting after the first message too, which undoes LB-475
reason: the PM chose it on LB-485 (Atlas comment e_6aedce64fca19c09b499fd94, a reply to e_6aedcdfb2a78505607afca7d), pm:answers.md "Remove the greeting after the first message too. This undoes LB-475. It is a one-line change." It is not the recommended option, which was what LB-475 had built
door: two-way
decided_by: person: Apoorva Ankit, 2026-11-06; step: pm answer
date: 2026-11-06
answers: [q.legal-request-the-submit-with-ai-greeting-goes]
changes: [screen.intake-list.new-with-ai]
door_tests:
- stored data: no, the greeting was never stored; it is written in the app and drawn by it, so the agent's thread never held it
- people part way: no, a chat already started shows its own thread, and from now on without the greeting above it; nothing a person wrote changes
- deletes data: no, nothing stored is removed
- sends to real people: no
- money: no
- law or privacy: no, the greeting names nobody
- permissions: no, the same people open Submit with AI
may_change_if: the PM asks for the greeting to stay in the thread again, or the agent itself starts sending the greeting as its first message
```

## 3. Why
**This reverses LB-475's greeting.** LB-475 kept the greeting first in the thread with no book row
saying so (f.2026-11-06-the-kept-greeting-had-no-book-row). The PM's answer of 2026-11-06 is the
one that holds: the greeting is part of the opening, and goes with it.

**What stays as #389 built it.** A chat counts as started the moment the first message or
suggestion is sent, and a started chat never shows the opening again. This decision only adds the
greeting to what goes.

**A chat reopened from History** has no opening, so it shows its own thread from the first message,
with no greeting above it.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
