---
id: dec.2026-11-30.legal-template-list-what-the-old-readers-offer-while-the-list-is-empty
kind: decision
title: The six stored templates stay stored with live as it is today, outside the library, and the old readers keep offering the live ones until each reader moves
status: agreed
---

# The six stored templates stay stored with live as it is today, outside the library, and the old readers keep offering the live ones until each reader moves

## 1. Question
No template goes live and the Templates list starts empty, so none of the six templates stored today is moved into the new library. What becomes of the six stored rows, and what do Legal Intake / List Templates, the New Request picker, the Slack form, Clavia's list_templates, and Create Request and Update Draft's standard first draft offer until Legal publishes a template? (q.legal-template-list-what-the-old-readers-offer-while-the-list-is-empty, held by slice.legal-template-list, LB-1578.)

## 2. Choice

```decision
id: dec.2026-11-30.legal-template-list-what-the-old-readers-offer-while-the-list-is-empty
question: What becomes of the six stored rows, and what do the old readers offer until Legal publishes a template?
options: [the six stored rows stay stored as they are, outside the library: the Templates list and its gated read never show them, their live switch is turned off once, and nothing else on them changes; so, until Legal publishes a template, Legal Intake / List Templates, the New Request picker, the Slack form and Clavia's list_templates offer no template, and Create Request and Update Draft find no standard template by its fixed key and make no first draft from one | the six stored rows stay stored as they are, outside the library, with live left as it is today: the list never shows them, but the old readers keep offering the ones whose live is on, and Create Request and Update Draft keep drafting from them by their fixed keys, until each reader moves to the status in slice.intake-template-readers-read-status | the six stored rows are deleted; requests already drafted from them keep their documents and the template key they name; until Legal publishes a template, every old reader offers no template and no first draft is made from one]
chosen: the six stored rows stay stored as they are, outside the library, with live left as it is today: the list never shows them, but the old readers keep offering the ones whose live is on, and Create Request and Update Draft keep drafting from them by their fixed keys, until each reader moves to the status in slice.intake-template-readers-read-status; later the six are removed as well (not now)
reason: Hitansh Chandra, the PM, on LB-1578, 2026-11-30, pm:answers.md "the six stored rows stay stored as they are, outside the library, with live left as it is today: the list never shows them, but the old readers keep offering the ones whose live is on, and Create Request and Update Draft keep drafting from them by their fixed keys, until each reader moves to the status in slice.intake-template-readers-read-status; later the six are removed as well (not now)"
door: one-way
decided_by: person: Hitansh Chandra, 2026-11-30
date: 2026-11-30
answers: [q.legal-template-list-what-the-old-readers-offer-while-the-list-is-empty]
changes: [legal-template-version.publish.k.old-stored-rows, legal-template-version.publish.k.offered-readers-follow-status, legal-template-version.publish.k.standard-pick-keys, legal-template.f.live, legal-template.r.every-published-template-is-offered-in-intake, legal-request.r.the-request-form-counts-the-templates-it-holds]
row_answer: keep
rule_text:
- legal-template.r.every-published-template-is-offered-in-intake: **The system shall** offer every Published template in Intake, in the New Request form's "Our templates", the Slack and Teams forms and Submit with AI, always from its last published version, and shall no longer offer an Archived or deleted one; until each of these readers moves to the status in slice.intake-template-readers-read-status, it also offers, as stored, each of the six templates stored before the library whose live switch is on, which the Templates list never shows.
- legal-request.r.the-request-form-counts-the-templates-it-holds: **The system shall** say on the new request form how many templates it can offer, until one is chosen, and then how many are chosen, counting every Published template of the one stored library (legal-template.c.is-offered), each offered from its last published version, and never a Draft, an Archived or a deleted one, and, until the form's picker moves to the status in slice.intake-template-readers-read-status, also each of the six templates stored before the library whose live switch is on, offered as stored.
may_change_if: the PM team removes the six stored templates, which Hitansh Chandra said comes later ("later we would remove those 6 as well"), or the last old reader moves to the status in slice.intake-template-readers-read-status
```

## 3. Why
Hitansh Chandra answered on LB-1578 on 2026-11-30: "B for now, later we would remove those 6 as well." Option B is the choice now. The six templates stored today stay stored as they are, outside the library: the Templates list and its gated read never show them, and their live switch is left as it is today, not turned off. So the old readers (Legal Intake / List Templates, the New Request picker, the Slack form, Clavia's list_templates) keep offering the ones whose live is on, and Create Request and Update Draft keep drafting from them by their fixed keys, each until that reader moves to the status in slice.intake-template-readers-read-status.

**The later removal is recorded, not decided.** "Later we would remove those 6 as well" says the six go some day; it names no time, no trigger and what a removal keeps, so nothing is removed now and no row acts on it. It is this page's may_change_if: when the PM team asks for the removal, that is a new one-way decision (it deletes stored data), asked then.

What it changes:
- **legal-template-version.publish.k.old-stored-rows** was unknown and is now keep: the six rows stay stored as they are, live included, and are never moved into the library or shown on the list (dec.2026-11-29.legal-template-list-owner-of-old-rows, unchanged).
- **legal-template-version.publish.k.offered-readers-follow-status** and **legal-template-version.publish.k.standard-pick-keys** keep their answer, keep, and no longer wait: what the readers offer while the list is empty is the six whose live is on.
- **legal-template.f.live**: dec.2026-11-29.legal-template-list-old-columns-and-their-readers keeps live on exactly when the status is Published, for a template in the library. The six are outside the library and have no status, so that rule does not reach them: their live stays as it is today, and no writer of the status touches it.
- **legal-template.r.every-published-template-is-offered-in-intake** and **legal-request.r.the-request-form-counts-the-templates-it-holds** say what Intake and the New Request picker offer meanwhile: the library's Published templates and, until the reader moves, the six whose live is on.

**The New Request picker is ahead of the book.** LB-1580 (#1091, merged 2026-11-30) moved the picker to Legal Template | Read, op list, view published, the read that serves the Templates list, outside slice.intake-template-readers-read-status. That read never shows the six, so the picker no longer offers them, against this answer. Finding F-2026-11-30-766675 (prd-work/findings/part-3-templates.md) asks the code to read the live templates as well, for example through Legal Intake | List Templates (6add09274c0e205463f33859).
