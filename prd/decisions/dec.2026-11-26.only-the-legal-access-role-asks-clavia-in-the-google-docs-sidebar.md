---
id: dec.2026-11-26.only-the-legal-access-role-asks-clavia-in-the-google-docs-sidebar
kind: decision
title: Only the Legal access role may ask Clavia in the Google Docs sidebar, checked on the server for every call
status: agreed
---

# Only the Legal access role may ask Clavia in the Google Docs sidebar, checked on the server for every call

## 1. Question
Who may ask Clavia in the sidebar's Ask Clavia tab? On a request's document only the Legal side asks (dec.2026-11-10.only-legal-asks-clavia-in-the-pane), and the sidebar's Playbook pane is the Legal access role only (dec.2026-11-26.only-the-legal-access-role-uses-the-google-docs-sidebar). (q.google-docs-add-on-ask-clavia-who-may, asked on Atlas LB-1077.)

## 2. Choice

```decision
id: dec.2026-11-26.only-the-legal-access-role-asks-clavia-in-the-google-docs-sidebar
question: Who may ask Clavia in the sidebar's Ask Clavia tab? On a request's document only the Legal side asks (dec.2026-11-10.only-legal-asks-clavia-in-the-pane), and the sidebar's Playbook pane is the Legal access role only (dec.2026-11-26.only-the-legal-access-role-uses-the-google-docs-sidebar).
options: [only people with the Legal access role, checked on the server for every call, as the Playbook pane; anyone who can sign in to Clavia]
chosen: only people with the Legal access role, checked on the server for every call, as the Playbook pane
reason: the PM's answer on a card, pm:answers.md "only people with the Legal access role, checked on the server for every call, as the Playbook pane"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-26
answers: [q.google-docs-add-on-ask-clavia-who-may]
changes: [google-docs-add-on.ask-clavia.r.who-may-ask]
may_change_if: the PM wants people outside the Legal side to ask Clavia about a Google Doc
```

## 3. Why
Vinay Khatri picked the recommended option on 2026-11-26, from his words that night to take the decisions from the Word add-in (pm:request-2026-11-26-google-docs-add-in.md "take decisions based on previous messages and microsoft word add in reference"). This is a permissions door. It matches the Playbook pane (dec.2026-11-26.only-the-legal-access-role-uses-the-google-docs-sidebar) and a request's document (dec.2026-11-10.only-legal-asks-clavia-in-the-pane).
