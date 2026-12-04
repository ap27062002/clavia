---
id: dec.2026-12-02.reconnect-saves-and-re-checks
kind: decision
title: Reconnect after an edit saves the name and description and re-checks the connection
status: agreed
---

# Reconnect after an edit saves the name and description and re-checks the connection

## 1. Question
What does Reconnect do after a live plugin's Display name or Description is edited?

## 2. Choice

```decision
id: dec.2026-12-02.reconnect-saves-and-re-checks
question: What does Reconnect do after a live plugin's Display name or Description is edited?
options: [Save and re-check | save only]
chosen: Save and re-check
reason: pm:request-2026-12-02-settings-plugins.md "Save and re-check (Recommended)"
door: two-way
decided_by: Nishtha Sharma
date: 2026-12-02
answers: []
changes: [legal-plugin.edit-details.r.name-and-description-inline, legal-plugin.edit-details.r.reconnect-after-an-edit]
may_change_if: the re-check proves needless
```

## 3. Why
Nishtha Sharma picked the recommended option on a card on 2026-12-02. For Gmail and Outlook it asks
the admin to sign in to the mailbox again; nothing else changes.
