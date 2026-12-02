---
id: dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template
kind: decision
title: A template's Activity lines keep ids and the event, and go with the template
status: agreed
---

# A template's Activity lines keep ids and the event, and go with the template

## 1. Question
Where are a template's Activity lines kept, what may each copy, and how long do they stay?

## 2. Choice

```decision
id: dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template
question: Where are a template's Activity lines kept, what may each copy, and how long do they stay?
options: [ids and the event only, plus the detail value and the field and style names; kept as long as the template and erased with it | ids and the event only, with every name and value read live, so a line of a deleted field reads deleted; kept as long as the template | the same as the first, but kept for a set time after the template is deleted]
chosen: ids and the event only, plus the detail value and the field and style names; kept as long as the template and erased with it
reason: Vinay Khatri on a card, 2026-11-29, pm:answers.md "ids and the event only, plus the detail value and the field and style names; kept as long as the template and erased with it"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-29
answers: [q.legal-template-activity-store-and-keep]
changes: [legal-template.history.created, legal-template.history.published, legal-template.history.clavia-saved-a-version, legal-template.history.archived, legal-template.history.restored, legal-template.history.version-restored, legal-template.history.detail-changed, legal-template.history.field-added, legal-template.history.field-renamed, legal-template.history.field-deleted, legal-template.history.placeholder-style-changed, legal-template.history.change-suggested, legal-template.history.change-accepted, legal-template.history.change-rejected, legal-template.history.opened-in-word, legal-template.history.cloned, legal-template.history.commented, legal-template.history.comment-deleted, legal-template.history.comment-replied, legal-template.history.comment-resolved, legal-template.history.comment-reopened, kind.legal-template-activity]
may_change_if: a law or a customer asks for Activity to be kept after a template is deleted
```

## 3. Why
Vinay Khatri answered q.legal-template-activity-store-and-keep on a card on 2026-11-29, taking the recommended option. It is one-way: it sets what a history row may copy and how long it is kept (history, privacy). Each row keeps the person's platform user id, the template, the kind and the moment, plus only what its history row on legal-template names: a detail's new value, a field's name, the placeholder style, a version number or a thread's id. Names of people are read live. The rows stay as long as the template, Archive keeps them, and a delete of the template erases them with it (legal-template.delete.r.what-a-delete-takes).
