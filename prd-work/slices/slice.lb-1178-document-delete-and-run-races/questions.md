---
slice: slice.lb-1178-document-delete-and-run-races
kind: questions
status: done
---

# Questions

No question blocks this slice: the four rules were already decided, and engineering decided how on 2026-11-30.
Two one-way points are left to a person, outside this slice, as findings:

| id | question | for whom | where |
|---|---|---|---|
| o.01 | When a version's doc record cannot be erased, should the delete still go ahead (the rule) or stop and say so (the code on QA)? | PM (Apoorva Ankit) | F-2026-11-30-927783 |
| o.02 | Erase the copies of documents deleted before 2026-11-30 (a one-off data delete)? | PM and engineering | F-2026-11-30-861134 |
