---
id: dec.2026-11-13.custom-fields-are-a-list-in-the-document
kind: decision
title: A document's custom fields are a list inside the document's own row
status: agreed
---

# A document's custom fields are a list inside the document's own row

## 1. Question
The AI finds a different set of custom fields in each signed document, and a Legal user may correct a value. Is each custom field a row of its own, pointing at its document, or a list kept inside the document's row?

## 2. Choice

```decision
id: dec.2026-11-13.custom-fields-are-a-list-in-the-document
question: Custom fields: one row each, or a list inside the document?
options: [a list inside the document's row, as the design prototype keeps them: each item holds its key, kind, value, the value as read and the sentence it was read from; one row each, pointing at its document]
chosen: a list inside the document's row, as the design prototype keeps them: each item holds its key, kind, value, the value as read and the sentence it was read from
reason: Hitansh Chandra answered pm:request-2026-11-12-repository.md "As per the design prototype" on the question line pm:request-2026-11-12-repository.md "Custom fields: one row each, or a list inside the document?", and said the prototype is the one to read, pm:request-2026-11-12-repository.md "Its pushed, checked once". The prototype keeps each item as proto:src/repository-data.js "return { key, kind, value, read: value, quote:" and the list on the document as proto:src/repository-data.js "created: at, updated: at, fields: kept, uploader: null };".
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-13
answers: [q.legal-repository-field-is-its-own-row]
changes: [legal-repository-document.f.custom-fields, legal-repository-field.r.custom-fields-are-a-list-in-the-document]
may_change_if: the per-type field settings screen (feat.repository-details.scope.field-settings-screen) needs to read one field across documents by itself
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-13, pointing at his design prototype (prototype/src/repository-data.js). One-way: stored data shape. The prototype only shows the shape; the PM's answer is what makes it the rule. A custom field keeps its own book page, legal-repository-field, because a person edits one value and clicks one to highlight its passage, but it is stored as an item of legal-repository-document.f.custom-fields. Nothing points at a document from a custom field any more, so a delete or an erase takes the list with the document row itself.
