---
id: dec.2026-11-19.the-mentions-list-gets-no-personal-mark
kind: decision
title: The list of people a note names gets no personal data mark on the object
status: agreed
---

# The list of people a note names gets no personal data mark on the object

## 1. Question
The PM asked for mentions to be added to the object's piiFields. No builder tool can write piiFields, and nothing we can read says what the mark does to a read. If it masks the field on reads, the gated read could no longer see who a line names. How is the mark set, and what does it do to reads?

## 2. Choice

```decision
id: dec.2026-11-19.the-mentions-list-gets-no-personal-mark
question: The PM asked for mentions to be added to the object's piiFields. No builder tool can write piiFields, and nothing we can read says what the mark does to a read. If it masks the field on reads, the gated read could no longer see who a line names. How is the mark set, and what does it do to reads?
options: [ask the platform team what the mark does to reads and how it is set, and set it only if the gated read still sees mentions.userId (recommended); set it now through the Object UI or an admin, and fix the read if it breaks; leave it unset and keep the personal mark in this book only]
chosen: leave it unset and keep the personal mark in this book only
reason: pm:answers.md "the personal data mark is not set at all, and the mark stays in this book only"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-19
answers: [q.legal-activity-mentions-pii-marker]
changes: [legal-activity.f.mentions]
may_change_if: the platform team says the mark can be set without breaking the read of mentions
```

## 3. Why
Apoorva Ankit answered this on Atlas LB-657 on 2026-11-19. Her answer is in prd-work/pm/answers.md, word for word. Atlas showed a shorter list of options than the book, so her answer was matched by what the option says, not by its letter. 
