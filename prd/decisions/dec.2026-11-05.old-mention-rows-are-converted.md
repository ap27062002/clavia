---
id: dec.2026-11-05.old-mention-rows-are-converted
kind: decision
title: Old activity rows that hold a mention as text are converted to a person's id and name
status: agreed
---

# Old activity rows that hold a mention as text are converted to a person's id and name

## 1. Question
Before the store declared a mention as an object, each mention was saved as JSON text, for example
`{"userId":"116065","name":"Zoe Park"}`. Once the field is typed, such a row no longer fits, and with
schema validation on, any later update to it would be refused. The PM was asked on LB-325 what to do
with those rows.

## 2. Choice

```decision
id: dec.2026-11-05.old-mention-rows-are-converted
question: Old rows hold the tag as text. What happens to them when mentions becomes a list of {userId, name}?
options: [convert them: each text value becomes the {userId, name} it already spells out | leave them as text, and add a new field beside the old one]
chosen: convert them: each text value becomes the {userId, name} it already spells out
reason: Apoorva Ankit answered on LB-325 on 2026-11-05 — pm:answers.md "Old rows hold the tag as text. Convert them (recommended)". Each old value already holds the id and the name, so the conversion is exact and needs no name lookup.
door: one-way
decided_by: Apoorva Ankit, answering on LB-325 on 2026-11-05
date: 2026-11-05
answers: [q.legal-activity-mentions-old-rows]
changes: [legal-activity.f.mentions, legal-activity.conflict.mentions-is-a-list-of-people]
may_change_if: a converted row is found whose name or id does not match the text it held
```

## 3. Why
A row left as text would break the first time anything updates it, and the read gate would have to keep
reading two shapes for ever.

**What was done on orbit UAT, 2026-11-05.** All 34 rows that held JSON text were converted. A backup of
the 43 mention values read before the change is kept on the builder's machine only (`backend/.work/lb-325-mentions-backup.json`, not committed, because it holds people's names).
After the change, 0 values are text. The finding `f.2026-11-04-mentions-type-change-breaks-old-rows`
is closed by this, not yet verified on the deployed app.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
