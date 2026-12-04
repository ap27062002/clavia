---
id: dec.2026-12-02.a-mailbox-x-only-hides-it
kind: decision
title: The × on a mailbox hides it from the setup list only, and a mailbox in use has none
status: agreed
---

# The × on a mailbox hides it from the setup list only, and a mailbox in use has none

## 1. Question
What does the × on a mailbox in the Gmail or Outlook setup list do?

## 2. Choice

```decision
id: dec.2026-12-02.a-mailbox-x-only-hides-it
question: What does the × on a mailbox in the Gmail or Outlook setup list do?
options: [Hide it, not if in use | delete the connection]
chosen: Hide it, not if in use
reason: pm:request-2026-12-02-settings-plugins.md "Hide it, not if in use (Recommended)"
door: one-way
decided_by: Nishtha Sharma
date: 2026-12-02
answers: []
changes: [legal-intake-settings.connect-gmail-mailbox.r.hide-a-mailbox]
may_change_if: legal needs a mailbox connection deleted from Settings
```

## 3. Why
Nishtha Sharma picked the recommended option on a card on 2026-12-02. Deleting a connection would
delete data, so it is one-way; the × deletes nothing.
