---
id: dec.2026-12-02.settings-is-a-full-page-menu
kind: decision
title: Settings becomes a full page with its own menu, and General, Connectors and Skills come in unchanged
status: agreed
---

# Settings becomes a full page with its own menu, and General, Connectors and Skills come in unchanged

## 1. Question
How do the doc's full-page Settings menu and its keep what is already built both hold?

## 2. Choice

```decision
id: dec.2026-12-02.settings-is-a-full-page-menu
question: How do the doc's full-page Settings menu and its keep what is already built both hold?
options: [New shell, old tabs inside | keep the modal and add the pages as tabs]
chosen: New shell, old tabs inside
reason: pm:request-2026-12-02-settings-plugins.md "New shell, old tabs inside (Recommended)"
door: two-way
decided_by: Nishtha Sharma
date: 2026-12-02
answers: []
changes: [ai-agent-user-setting.open-settings.r.settings-takes-the-rails-place, ai-agent-user-setting.open-settings.r.the-menu, ai-agent-user-setting.open-settings.r.routes-and-ways-in, feat.settings-app.scope.one-page-of-tabs]
may_change_if: the modal comes back
```

## 3. Why
Nishtha Sharma picked the recommended option on a card on 2026-12-02. Settings was a modal of four
tabs (Atlas LB-780, LB-629); it becomes a full page in place of the app rail. General, Connectors and
Skills become menu items, unchanged inside, beside Notifications, Plugins and Get App & Extension.
The account menu's Settings opens Plugins for a legal admin and Notifications for everyone else.
