---
id: dec.2026-11-29.template-fields-stay-in-the-row
kind: decision
title: A template's fields stay a list in its row, and each version keeps its own copy
status: agreed
---

# A template's fields stay a list in its row, and each version keeps its own copy

## 1. Question
Do a template's fields stay a list inside the template's row (`fieldList`), as today, or become rows of their own?

## 2. Choice

```decision
id: dec.2026-11-29.template-fields-stay-in-the-row
question: Do a template's fields stay a list inside the template's row (`fieldList`), as today, or become rows of their own?
options: [they stay in the row: each item a name, an example and a key, and each version keeps its own copy | rows of their own, each naming its template, and a version names the field rows it used]
chosen: they stay in the row: each item a name, an example and a key, and each version keeps its own copy
reason: Vinay Khatri on a card, 2026-11-29, pm:answers.md "they stay in the row: each item a name, an example and a key, and each version keeps its own copy"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-29
answers: [q.legal-template-field-stays-in-the-row]
changes: [legal-template-field.f.key, legal-template-field.f.name, legal-template-field.f.example, legal-template-field.l.template, legal-template.f.field-list]
may_change_if: fields need to be found or counted across templates, which a list inside each row makes slow
```

## 3. Why
Vinay Khatri answered q.legal-template-field-stays-in-the-row on a card on 2026-11-29, taking the recommended option. It is one-way: it sets the stored shape. A field is an item of its template's `fieldList` (a name, an example when Clavia made it, and a key), not a row of its own, and each version holds its own copy of the list (legal-template-version.f.fields).
