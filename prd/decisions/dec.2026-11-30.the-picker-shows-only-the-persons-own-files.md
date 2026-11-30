---
id: dec.2026-11-30.the-picker-shows-only-the-persons-own-files
kind: decision
title: The SharePoint and Google Drive pickers show only what the person may read themselves
status: agreed
---

# The SharePoint and Google Drive pickers show only what the person may read themselves

## 1. Question
The pickers work through the company's one connection. Does a person see every file the company connection may read, or only the files they may read themselves in SharePoint or Google Drive?

## 2. Choice

```decision
id: dec.2026-11-30.the-picker-shows-only-the-persons-own-files
question: The pickers work through the company's one connection. Does a person see every file the company connection may read, or only the files they may read themselves in SharePoint or Google Drive?
options: [only what the person may read themselves, signed in to the provider's picker | everything the company connection may read]
chosen: only what the person may read themselves, signed in to the provider's picker
reason: Hitansh Chandra, for the PM team, in chat, 2026-11-30: pm:request-2026-11-30-review-tables.md "Only their own (Rec.)" (answering q.legal-review-row-folder-service-whose-access).
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-30
answers: []
changes: [legal-review-row.add-from-a-folder-service.r.only-what-the-person-may-read]
may_change_if: the provider's picker cannot sign the person in
```

## 3. Why
The recommended option, a permission door. The rule is renamed from legal-review-row.add-from-a-folder-service.r.only-what-the-connection-may-read, which named the option not chosen (old id in the page's old_ids). The answer is saved word for word in prd-work/pm/request-2026-11-30-review-tables.md, under One-way answers in chat, 2026-11-30.
