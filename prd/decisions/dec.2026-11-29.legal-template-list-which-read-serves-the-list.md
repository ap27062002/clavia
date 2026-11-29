---
id: dec.2026-11-29.legal-template-list-which-read-serves-the-list
kind: decision
title: The Templates list gets a new gated read; Legal Intake / List Templates, the Slack form and the agent's list_templates stay as they are
status: agreed
---

# The Templates list gets a new gated read; Legal Intake / List Templates, the Slack form and the agent's list_templates stay as they are

## 1. Question
Is the list's server read a new gated automation, or a new version of Legal Intake / List Templates? (q.legal-template-list-which-read-serves-the-list, held by slice.legal-template-list.)

## 2. Choice

```decision
id: dec.2026-11-29.legal-template-list-which-read-serves-the-list
question: Is the list's server read a new gated automation, or a new version of Legal Intake / List Templates?
options: [a new gated read for the list, as Intake's List Requests (gated) is; Legal Intake / List Templates, the Slack form and the agent's list_templates stay exactly as they are | a new version of Legal Intake / List Templates that serves the list, the Slack form and the agent, which changes the row shape all three read]
chosen: a new gated read for the list, as Intake's List Requests (gated) is; Legal Intake / List Templates, the Slack form and the agent's list_templates stay exactly as they are
reason: the person's answer on a card, pm:answers.md "a new gated read for the list, as Intake's List Requests (gated) is; Legal Intake / List Templates, the Slack form and the agent's list_templates stay exactly as they are"
door: one-way
decided_by: person: Vinay Khatri, 2026-11-29
date: 2026-11-29
answers: [q.legal-template-list-which-read-serves-the-list]
changes: [legal-template-version.publish.k.agent-list-templates-shape]
row_answer: keep
may_change_if: the readers of List Templates move to the status and the version rows in slice.intake-template-readers-read-status, and one read could serve them all
```

## 3. Why
Vinay Khatri answered on 2026-11-29, picking the recommended option. The list gets a new gated read, as Intake's List Requests (gated) is. It tests the signed-in person at the server and filters, searches, sorts, pages and counts. Legal Intake / List Templates, the Slack form and the agent's list_templates stay exactly as they are. Their row shape does not change, and they offer what live (kept in step with Published) offers.
