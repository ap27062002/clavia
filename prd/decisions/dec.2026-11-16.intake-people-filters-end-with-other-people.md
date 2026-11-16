---
id: dec.2026-11-16.intake-people-filters-end-with-other-people
kind: decision
title: Assigned to and Submitted by end with Other people, for people who are not app users
status: agreed
---

# Assigned to and Submitted by end with Other people, for people who are not app users

## 1. Question
The open question `q.feat-intake-list-other-people` on slice `slice.lb-900-intake-other-people`.

## 2. Choice

```decision
id: dec.2026-11-16.intake-people-filters-end-with-other-people
question: Should the Assigned to and Submitted by filters end with an Other people choice for the requests held or submitted by someone who is not one of the app's users, so every request fits one choice and the counts add up to the view? (Atlas LB-900)
options: [yes: Other people, last, in Assigned to and in Submitted by | only in Submitted by | no: keep the app's users only]
chosen: yes: Other people, last, in Assigned to and in Submitted by
reason: pm:answers.md "the PM answered add Other people to Assigned to and submitted"
door: two-way
decided_by: person: the PM (not named in the relay), 2026-11-16 (relayed by Vinay Khatri in chat, answering Atlas LB-900 comment e_6afaed01f370ac581dff3d63); step: pm answer
date: 2026-11-16
answers: [q.feat-intake-list-other-people]
changes: [feat.intake-list.scope.filters, screen.intake-list.filter-assigned-to, screen.intake-list.filter-submitted-by]
```

## 3. Why
The question on LB-900 offered, as option 1, "Add Other people last, for people who are not app
users, so counts add up", and asked whether the requests held by people who are not app users
should go under Other people in Assigned to too. Vinay Khatri relayed the PM's answer in chat on
2026-11-16: "the PM answered add Other people to Assigned to and submitted". It was not written on
the ticket.

The menus offer only the app's users, so before this a request held or submitted by a builder
account, a sample person or a name with no user id fitted no choice, and the counts fell short of
the view. Other people is "none of the app's users": in Assigned to, someone holds it (the opposite
of Unassigned) and their id is not an app user's, a missing id included; in Submitted by, the
submitter's id is not an app user's, a missing one included. Like Unassigned it stands alone in its
filter, because the read only ANDs its filters. It is a filter choice over a read, so nothing
stored changes and it can be undone in one commit (two-way door).
