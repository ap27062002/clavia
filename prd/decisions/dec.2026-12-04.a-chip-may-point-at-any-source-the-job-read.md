---
id: dec.2026-12-04.a-chip-may-point-at-any-source-the-job-read
kind: decision
title: A chip may cite any source the job read, and says which kind of source it is
status: agreed
---

# A chip may cite any source the job read, and says which kind of source it is

## 1. Question
Is a contract clause the only thing a citation may name, or may a job cite anything it read — a playbook provision, a message, a web result — and if so how does a reader tell those apart?

## 2. Choice

```decision
id: dec.2026-12-04.a-chip-may-point-at-any-source-the-job-read
question: Is a contract clause the only thing a citation may name, or may a job cite anything it read, and if so how does a reader tell those apart?
options: [a chip may point at a clause, a tracked change, a section, a calendar event or an inbox item, as the shared Chat prototype does | a clause of a document and a playbook position, and nothing else for v1 | anything the job read, web results included, each chip saying what kind of source it is]
chosen: anything the job read, web results included, each chip saying what kind of source it is
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-04: pm:answers.md "all the sources should be cited, and each chip says which kind it is: document text as text, a playbook provision as a provision, and an email, Slack or Outlook message as that message" (answering q.canvas-citation-what-a-chip-points-to).
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-04
answers: [q.canvas-citation-what-a-chip-points-to]
changes: [canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on, canvas.conflict.a-claim-can-lose-its-chip]
may_change_if: a chip on a web result is found to be read with the same weight as a chip on a clause, so the kinds need telling apart more strongly than by a label
```

## 3. Why
**It is the widest of the three readings, and it follows from the popover.** Her own words named document
text, a playbook provision, and an email, Slack or Outlook message. Once a press quotes rather than
navigates (dec.2026-12-04.a-chip-quotes-its-source-in-a-popover-and-opens-nothing), the cost of a new kind
of source drops: a kind needs quotable text, not a place to navigate to and mark. So the narrow readings
were buying less than they used to.

**Each chip saying its kind is the load-bearing half.** A citation is a claim about where something came
from, and a reader who cannot tell a contract clause from a message or a web page cannot weigh it. The label
is not decoration: it is what keeps the chip honest.

**The cost sits on the web result, and it should be said plainly.** A clause lives in a document we hold, so
its quote can be checked against something stable. A web result does not: the page can change or vanish, and
nothing we store proves what it said. A chip on a web result therefore reads with the same authority as a
chip on a clause while resting on much less. The kind label is the only thing distinguishing them, so it has
to be on the face of the chip rather than inside the popover, and F-2026-12-04-620109 holds this for review.

**Two kinds the prototype had are not in this phase.** The prototype pointed chips at a calendar event and
an inbox item. Both panels left the phase the same day
(dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase), so those two kinds come
back with them rather than being built now.
