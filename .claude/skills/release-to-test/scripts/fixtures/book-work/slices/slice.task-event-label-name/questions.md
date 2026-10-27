---
slice: slice.task-event-label-name
kind: questions
made_by: make-decisions
date: 2026-01-20
---

# Questions for the person: slice.task-event-label-name

## q.task-event-copy-old-names

```question
id: q.task-event-copy-old-names
slice: slice.task-event-label-name
cases: [task-event.f.label-name]
ask: Copy today's label name onto 1,180 old removal events on the shared test tenant? 20 more name a label that is gone and stay empty.
options: [run the move; do not move]
recommended: run the move
default_if_no_answer: do not move
door: one-way
asked_by: release-to-test
blocks: [task:copy-name-to-old-events]
who: product owner
status: answered
answer: run the move - Mia (product owner), 2026-01-20
```
