---
id: dec.2026-11-24.a-step-with-no-answer-for-5-minutes-is-tried-once-more
kind: decision
title: A step with no answer for 5 minutes is tried once more, then the file is Not added
status: agreed
---

# A step with no answer for 5 minutes is tried once more, then the file is Not added

## 1. Question
A step of the checks, or the add that follows them, fails, is refused or never answers. What
happens to the file, and how long may it sit at one step with no answer, Atlas LB-1019?

## 2. Choice

```decision
id: dec.2026-11-24.a-step-with-no-answer-for-5-minutes-is-tried-once-more
question: How long may a file sit at one step with no answer before it counts as failed?
options: [30 minutes, then one more try, so Not added after about 1 hour; 10 minutes, then one more try, so Not added after about 20 minutes; 5 minutes, then one more try, so Not added after about 10 minutes]
chosen: 5 minutes, then one more try, so Not added after about 10 minutes
reason: Hitansh Chandra answered Option A on Atlas LB-1019 on 2026-11-24 (after a set time the file is Not added under Could not be read, and the upload ends with its finished card), then C for the time, "or maybe lesser", leaving a shorter time to the developers. 5 minutes is the most he allows.
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-24
answers: [q.legal-repository-import-a-step-fails, q.legal-repository-import-how-long-a-step-may-run]
changes: [legal-repository-import.check.r.a-step-that-fails]
may_change_if: the developers find a shorter time that no normal file reaches; Hitansh Chandra allowed less than 5 minutes
```

## 3. Why
On QA on 23 Nov one file sat at Reading files for 22 minutes, and the upload then ended as a
cancel nobody made, with the failed files gone. A PDF finishes every step in about 15 seconds,
so 5 minutes with no answer is a stuck step, not a slow one. The file is tried once more, then
Not added under Could not be read, and the batch ends with its finished card like any other.
