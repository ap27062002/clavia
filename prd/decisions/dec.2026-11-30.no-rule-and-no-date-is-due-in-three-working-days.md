---
id: dec.2026-11-30.no-rule-and-no-date-is-due-in-three-working-days
kind: decision
title: A request no routing rule fits, with no date asked, is due at five in the afternoon on the third working day
status: agreed
---

# A request no routing rule fits, with no date asked, is due at five in the afternoon on the third working day

## 1. Question
With the routing rules off, a new request is meant to arrive with nobody on it and three working days
to run (dec.2026-10-30.part-1-ships-with-the-rules-switched-off). On QA such a request came out of
routing with an empty due date (Atlas LB-1229). Does it get a due date, and which?

## 2. Choice

```decision
id: dec.2026-11-30.no-rule-and-no-date-is-due-in-three-working-days
slice: slice.lb-1157-gated-submit-and-route-fixes
question: When no routing rule fits a request and the person asked for no date, what due date does it get?
options: [17:00 in the team's time zone on the third working day after it arrived, counted as rule days are, with the due source default; no due date, and legal sets one later; the Settings default number of days]
chosen: 17:00 in the team's time zone on the third working day after it arrived, counted as rule days are, with the due source default
reason: engineering, Harshal Kotti, 2026-11-30, on Atlas LB-1229, option A, which is what the book already decided (pm:answers.md "a new request arrives unassigned with three working days to run"). The due source reads default, a word of its own, as the PM allowed (pm:answers.md "leave it a plain string and let each writer choose its own word"). Built and deployed on QA on 2026-11-30 (Route Request v31): test run 6b0c92e991f33f70ab7e29a1 (RQ-2750) stored due 1796297400000, Thursday 3 December 17:00 IST; a date the person asked for is still kept, with the source requester.
door: two-way
decided_by: engineering (Harshal Kotti)
date: 2026-11-30
answers: []
changes: [legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days]
may_change_if: the Settings default number of days is wanted instead of three
```

## 3. Why
Two-way: a date the run works out, which a person can change by hand. The app already reads the
source default as "the workspace default".
