---
id: dec.2026-11-21.anybody-in-the-workspace-may-use-the-form
kind: decision
title: Anybody in the connected Slack workspace may open and submit the form, matched by address, kept as a name and an address when no user has it
status: agreed
---

# Anybody in the connected Slack workspace may open and submit the form, matched by address, kept as a name and an address when no user has it

## 1. Question
Who may open and submit the Slack request form?

## 2. Choice

```decision
id: dec.2026-11-21.anybody-in-the-workspace-may-use-the-form
question: Who may open and submit the Slack request form?
options: [anybody in the connected workspace, matched to a user by address as on every doorway, and kept as a name and an address when no user has it | only people the workspace has a user for | only people with the Non-Legal or Legal access role]
chosen: anybody in the connected workspace, matched to a user by address as on every doorway, and kept as a name and an address when no user has it
reason: pm:answers.md "anybody in the connected workspace, matched to a user by address as on every doorway, and kept as a name and an address when no user has it"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-21
answers: [q.legal-request-channel-who-may-use-the-form]
changes: [legal-request.open-slack-form.r.who-may-use-the-form, legal-request.submit-slack-form.r.the-submitter-is-who-submitted, legal-request.submit-slack-form~legal-request.l.submitter]
may_change_if: the PM wants the form kept to people with a user
```

## 3. Why
Nishtha Sharma answered this on a card on 2026-11-21. It matches Apoorva Ankit's ruling for every doorway (pm:answers.md "accept an ask from an address the workspace has no user for").
