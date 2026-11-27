---
id: dec.2026-11-27.a-version-holds-the-details-too
kind: decision
title: A version holds the name, type, language, jurisdiction and placeholder style too
status: agreed
---

# A version holds the name, type, language, jurisdiction and placeholder style too

## 1. Question
Besides the wording and the fields, does a published version keep the name, type, language, jurisdiction and placeholder style it was published with?

## 2. Choice

```decision
id: dec.2026-11-27.a-version-holds-the-details-too
question: A version holds the wording and the fields (Restore this version writes those back). Does it also hold the name, type, language, jurisdiction and placeholder style as they were at Publish, so a change to them after Publish waits in the draft too?
options: [yes: a version holds the name, type, language, jurisdiction and placeholder style too; Intake and Use Template read them from the last version, and Restore this version still writes back only the wording and fields | no: those live only on the template and apply at once, to new drafts too, while the wording waits for Publish]
chosen: yes: a version holds the name, type, language, jurisdiction and placeholder style too; Intake and Use Template read them from the last version, and Restore this version still writes back only the wording and fields
reason: Hitansh Chandra on a card, 2026-11-27, pm:answers.md "yes: a version holds the name, type, language, jurisdiction and placeholder style too; Intake and Use Template read them from the last version, and Restore this version still writes back only the wording and fields"
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-27
answers: [q.legal-template-what-a-version-holds]
changes: [legal-template-version.f.details, legal-template.c.has-unpublished-changes]
may_change_if: the PM wants a detail change to reach new drafts at once
```

## 3. Why
Hitansh Chandra answered q.legal-template-what-a-version-holds on a card on 2026-11-27, for the PM team. So a change to a detail after Publish waits in the draft like the wording. It is one-way: stored data shape.
