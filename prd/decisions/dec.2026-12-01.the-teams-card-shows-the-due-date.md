---
id: dec.2026-12-01.the-teams-card-shows-the-due-date
kind: decision
title: The Teams request-created card shows Due date when the request has one
status: agreed
---

# The Teams request-created card shows Due date when the request has one

## 1. Question
Does the Teams request-created card show the due date, as the Slack message does?

## 2. Choice

```decision
id: dec.2026-12-01.the-teams-card-shows-the-due-date
question: Does the Teams request-created card show the due date, as the Slack message does?
options: [Yes, add Due date when there is one | keep the card's four fields]
chosen: Yes, add Due date when there is one
reason: pm:request-2026-12-01-digest-and-assignment-by-email.md "Yes, add Due date (Recommended)"
door: one-way
decided_by: Nishtha Sharma
date: 2026-12-01
answers: []
changes: [legal-request.post-request-created-message.r.the-teams-card, feat.intake-channels.scope.teams-request-created-card]
may_change_if: the PM wants the Teams card shorter again
```

## 3. Why
She picked the recommended option on a card on 2026-12-01. The shared key details already name the
due date, and the Slack message shows it; the Teams card now matches.
