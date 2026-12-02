---
id: dec.2026-12-01.view-all-requests-opens-the-intake-list
kind: decision
title: View All Requests ↗ opens the Intake list, showing the requests the person raised
status: agreed
---

# View All Requests ↗ opens the Intake list, showing the requests the person raised

## 1. Question
Which page does View All Requests ↗, at the end of a person's list of their requests, open?

## 2. Choice

```decision
id: dec.2026-12-01.view-all-requests-opens-the-intake-list
question: Which page does View All Requests ↗, at the end of a person's list of their requests, open?
options: [the Intake list, showing the requests the person raised, Submitted by them | a new list of a requester's own requests | the Intake list unfiltered]
chosen: the Intake list, showing the requests the person raised, Submitted by them
reason: pm:request-2026-12-01-plain-email-format.md "they can view intake list. According to permissions in intake I think they should be able to view the intake they raise"
door: one-way
decided_by: Nishtha Sharma
date: 2026-12-01
answers: [q.legal-request-channel-which-page-view-all-requests-opens]
changes: [legal-request.answer-update-ask.r.the-list-is-sorted-and-capped]
may_change_if: a list of a requester's own requests is built elsewhere
```

## 3. Why
Nishtha Sharma wrote it in chat on 2026-12-01. The book lets a person read the requests they raised
(legal-request.r.who-may-read-a-request), but the Intake list is a feature for legal today
(feat.intake-list names a lawyer and a legal admin as its people), and no rule says a person who is
not on the legal team may open it. That is asked of her as q.feat-intake-list-a-requester-sees-their-own;
this decision stands for the link either way.
