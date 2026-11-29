---
id: dec.2026-11-29.a-template-version-is-its-own-row
kind: decision
title: A template version is a row of its own, written once, naming its template
status: agreed
---

# A template version is a row of its own, written once, naming its template

## 1. Question
How are a template's published versions kept: one row per version, or a list inside the template's row?

## 2. Choice

```decision
id: dec.2026-11-29.a-template-version-is-its-own-row
question: How are a template's published versions kept: one row per version, or a list inside the template's row?
options: [one row per version, written once, naming its template, as a playbook's versions are (obj-lb-playbook-version) | a list inside the template row, appended at each Publish]
chosen: one row per version, written once, naming its template, as a playbook's versions are
reason: Vinay Khatri on a card, 2026-11-29, pm:answers.md "one row per version, written once, naming its template, as a playbook's versions are"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-29
answers: [q.legal-template-version-is-its-own-row]
changes: [legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.published-by, legal-template-version.f.published-on, legal-template-version.l.template, legal-template-version.l.published-by, legal-template.f.versions]
may_change_if: versions need to be read with their template in one read, which a row of their own makes a second read
```

## 3. Why
Vinay Khatri answered q.legal-template-version-is-its-own-row on a card on 2026-11-29, taking the recommended option. It is one-way: it sets the stored shape. Each version, saved by Clavia or made by Publish, is one row naming its template, as obj-lb-playbook-version is for a playbook; its wording, fields and details are written when it is saved and never changed. The book reads "written once" field by field: published by and published on stay empty on a version Clavia saved until the Publish that puts it in use writes them, once (legal-template-version.f.published-by). What happens when the version write and the status write of one publish do not both land is not settled by this answer: it is q.legal-template-version-a-half-done-publish.
