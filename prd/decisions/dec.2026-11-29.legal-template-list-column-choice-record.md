---
id: dec.2026-11-29.legal-template-list-column-choice-record
kind: decision
title: A person's column choice is one row per person per list in a new per-person list settings object
status: agreed
---

# A person's column choice is one row per person per list in a new per-person list settings object

## 1. Question
Where, and in what shape, is a person's column choice for the Templates list stored? (q.legal-template-list-column-choice-record, held by slice.legal-template-list.)

## 2. Choice

```decision
id: dec.2026-11-29.legal-template-list-column-choice-record
question: Where, and in what shape, is a person's column choice for the Templates list stored?
options: [one row per person per list in a new per-person list settings object, holding the person's platform user id, the list's name and its shown columns in order; a column the list no longer has is dropped when read, no row means the default columns, Reset to default removes the row, and the row is erased with the person | a new field on the person's profile row ai_agent_user_setting, keyed by list name, which is the enterprise chat app's own record | a field holding every person's choice, keyed by person, on the company's one Intake settings row]
chosen: one row per person per list in a new per-person list settings object, holding the person's platform user id, the list's name and its shown columns in order; a column the list no longer has is dropped when read, no row means the default columns, Reset to default removes the row, and the row is erased with the person
reason: the person's answer on a card, pm:answers.md "one row per person per list in a new per-person list settings object, holding the person's platform user id, the list's name and its shown columns in order; a column the list no longer has is dropped when read, no row means the default columns, Reset to default removes the row, and the row is erased with the person"
door: one-way
decided_by: person: Vinay Khatri, 2026-11-29
date: 2026-11-29
answers: [q.legal-template-list-column-choice-record]
changes: [legal-template.update.k.the-column-choice-record, legal-template.r.the-column-choice-is-kept-for-the-person]
row_answer: keep
rule_text:
- legal-template.r.the-column-choice-is-kept-for-the-person: **When** a person changes the shown columns or their order, **the system shall** keep that choice on the server for that person, so their next visit to Templates shows it on any device, until they change it or press Reset to default: one row per person per list in a new per-person list settings object, holding the person's platform user id, the list's name and its shown columns in order; a column the list no longer has is dropped when read, no row means the default columns, Reset to default removes the row, and the row is erased with the person.
may_change_if: the PM team wants other lists' choices kept another way, or the per-person settings move to a store another app owns
```

## 3. Why
Vinay Khatri answered on 2026-11-29, picking the recommended option: a new per-person list settings object that Legal Brain owns, with one row for each person and list. The chosen words above give its fields and how a read, Reset to default and an erase treat it. legal-template.r.the-column-choice-is-kept-for-the-person now names that store in its sentence. The object and its fields are new stored data, and they are written into the book when this slice is written back.
