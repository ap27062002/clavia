---
id: dec.2026-11-27.word-mode-needs-sharepoint
kind: decision
title: Word mode needs the SharePoint connection; without it templates are edited in Clavia
status: agreed
---

# Word mode needs the SharePoint connection; without it templates are edited in Clavia

**Superseded on 2026-12-03** by dec.2026-12-03.templates-have-no-open-in-word: Templates have no Open in Word, no Word mode and no Word file in SharePoint, so what this decided no longer applies. This decision is left standing so that a reader knows what the book said before.

## 1. Question
Word mode makes the wording read only in Clavia and opens it in Word through the company's SharePoint connection. What happens when there is no connection?

## 2. Choice

```decision
id: dec.2026-11-27.word-mode-needs-sharepoint
question: Word mode makes the wording read only in Clavia and opens it in Word through the company's SharePoint connection. What happens when there is no connection?
options: [Word mode cannot be picked until SharePoint is connected (the setting says Connect SharePoint first); if the connection drops later, editing falls back to Clavia until it is back | Word mode can be picked, and Open in Word downloads until a connection is set]
chosen: Word mode cannot be picked until SharePoint is connected (the setting says Connect SharePoint first); if the connection drops later, editing falls back to Clavia until it is back
reason: Hitansh Chandra in chat on 2026-11-27, picking the recommended answer, pm:request-2026-11-26-templates.md "Word mode cannot be picked until SharePoint is connected (the setting says"
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-27
answers: []
changes: [legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint, legal-template.c.wording-is-edited-in-word, kind.template-edit-mode.word, legal-intake-settings.set-template-edit-mode.t.connect-sharepoint-first]
may_change_if: a company wants Word mode with another Word host than SharePoint
```

## 3. Why
One-way: it decides where every template's wording may be typed when the connection is missing, a permission. With no connection nobody could change the wording by hand in Word mode (review round 4, r4.08); this keeps one place open.
