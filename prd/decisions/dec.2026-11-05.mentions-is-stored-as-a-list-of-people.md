---
id: dec.2026-11-05.mentions-is-stored-as-a-list-of-people
kind: decision
title: The store declares a mention as a person's id and name, and marks it personal
status: agreed
---

# The store declares a mention as a person's id and name, and marks it personal

## 1. Question
dec.2026-10-31.a-mention-is-an-id-and-a-name chose the shape of a mention: an id and a name together.
The store did not carry it. `legal_activity.mentions` still declared a list of plain strings, so a
mention object was saved as text, and `piiFields` was empty. Changing a field's type on an object that
holds rows changes stored data, so the PM was asked on LB-325 before anything moved.

## 2. Choice

```decision
id: dec.2026-11-05.mentions-is-stored-as-a-list-of-people
question: OK to change legal_activity.mentions to a list of {userId, name} and add it to piiFields?
options: [yes: mentions becomes a list of {userId, name} and is added to piiFields | no: leave the store as it is and keep reading both shapes]
chosen: yes: mentions becomes a list of {userId, name} and is added to piiFields
reason: Apoorva Ankit answered on LB-325 on 2026-11-05 — pm:answers.md "becomes a list of `{userId, name}` and is added to `piiFields`". The shape half is done: legal_activity v5 declares mentions as a list of objects with userId and name, each filterable. The personal half is not done: no builder tool can set piiFields, and nothing says what the marker does to reads.
door: one-way
decided_by: Apoorva Ankit, answering on LB-325 on 2026-11-05
date: 2026-11-05
answers: [q.legal-activity-mentions-move-the-store]
changes: [legal-activity.f.mentions, legal-activity.conflict.mentions-is-a-list-of-people]
may_change_if: the platform team says a piiFields marker masks the field on reads, so the read gate could no longer see who a line names
```

## 3. Why
The shape was already chosen on 2026-10-31. This answer lets the store follow it. A typed field keeps
the id as a value, so a read can match a person by id (`mentions.userId`) instead of looking for the id
inside a piece of text.

**What was done on orbit UAT, 2026-11-05.** The in-place type change was refused (`errorCode 5008`). So
the field was removed and added again, with a person's confirm (Vinay Khatri). The stored values
survived. `legal_activity` v5 now declares the field
(`be:entities/ENTITY_TYPE/legal_activity_16.json "mentions.userId"`). The old rows were converted under
[dec.2026-11-05.old-mention-rows-are-converted](dec.2026-11-05.old-mention-rows-are-converted.md).

**What is still open.** `piiFields` is still `[]`
(`be:entities/ENTITY_TYPE/legal_activity_16.json "piiFields"`). No builder tool can write it, and nothing
we can read says what it does to a read. If it masks the field, the gated read could not see who a line
names. This half is `q.legal-activity-mentions-pii-marker` and the finding
`f.2026-11-04-pii-fields-cannot-be-written`. It is not done.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
