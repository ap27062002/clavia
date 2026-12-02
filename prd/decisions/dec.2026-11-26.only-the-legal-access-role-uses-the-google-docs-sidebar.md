---
id: dec.2026-11-26.only-the-legal-access-role-uses-the-google-docs-sidebar
kind: decision
title: Only the Legal access role may use the Clavia sidebar in Google Docs, checked on the server for every call
status: agreed
---

# Only the Legal access role may use the Clavia sidebar in Google Docs, checked on the server for every call

## 1. Question
Who may use the Clavia sidebar in Google Docs to run a playbook, apply, undo, settle the other side's suggestions and use Edit with AI? (q.google-docs-add-on-who-may, asked on Atlas LB-1077.)

## 2. Choice

```decision
id: dec.2026-11-26.only-the-legal-access-role-uses-the-google-docs-sidebar
question: Who may use the Clavia sidebar in Google Docs to run a playbook, apply, undo, settle the other side's suggestions and use Edit with AI?
options: [only people with the Legal access role, checked on the server for every call, as on a request's document; anyone who can sign in to Clavia; anyone who can sign in, with results read only for people without the Legal access role]
chosen: only people with the Legal access role, checked on the server for every call, as on a request's document
reason: the PM's answer on a card, pm:answers.md "only people with the Legal access role, checked on the server for every call, as on a request's document"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-26
answers: [q.google-docs-add-on-who-may]
changes: [google-docs-add-on.r.who-may-use-the-sidebar]
may_change_if: the PM wants people without the Legal access role to read results in the sidebar
```

## 3. Why
Vinay Khatri answered this on a card on 2026-11-26, picking the recommended option. It is the rule a request's document already has (dec.2026-11-10.only-legal-runs-and-applies-playbooks). The server checks the Legal access role on every call, so a call made straight to the server by someone without it is refused, whatever the sidebar shows. This is a permissions door.
