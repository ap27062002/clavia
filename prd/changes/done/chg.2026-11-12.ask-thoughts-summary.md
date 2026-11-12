---
id: chg.2026-11-12.ask-thoughts-summary
kind: change
title: Clavia's steps in the Ask Clavia tab fold under one line that says how long it thought and what it did
status: done
---

# Clavia's steps in the Ask Clavia tab fold under one line that says how long it thought and what it did

## 1. Why
Sujal Aggarwal asked on 2026-11-12 that the Ask Clavia tab show Clavia's steps the way the UnifyApps Word add-in does: one line, "Thought for 45s, read a skill, ran 3 tools", counting "Thinking… 5s" while it works. Today the tab heads them with a plain "Thoughts". The book had no rule for this header, so it is added from his answer, with an example. The line is drawn by the platform copilot from @unifyapps/app-builder-sdk 0.10.x; the build is PR #515 (slice.ask-clavia-thoughts-summary). No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in | added | part-4-requests/legal-document/ask-in-pane.md | one line over Clavia's steps says how long it thought and what it did, counting while it works, folded until opened; why: request |
| legal-document.ask-in-pane.x.ana-sees-how-long-clavia-thought | added | part-4-requests/legal-document/ask-in-pane.md | the rule's example; why: request |
| q.legal-document-ask-in-pane-thoughts-summary | added | part-4-requests/legal-document/ask-in-pane.md | the question, answered by Sujal Aggarwal on 2026-11-12; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.ask-thoughts-summary
why: the Ask Clavia tab's steps header should read as the UnifyApps Word add-in's
decisions: []
added: [legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in, legal-document.ask-in-pane.x.ana-sees-how-long-clavia-thought, q.legal-document-ask-in-pane-thoughts-summary]
changed: []
removed: []
```

### part-4-requests/legal-document/ask-in-pane.md, 2. Rules

#### legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in · Clavia's steps fold under one line that says how long it thought and what it did
**When** Clavia answers in the Ask Clavia tab, **the system shall** head the reply's steps with one line that says how long it thought and what it did, the way the UnifyApps Word add-in shows it, for example "Thought for 59s, ran a tool" or "Thought for 45s, read a skill, ran 3 tools"; while Clavia is still working the line **shall** count the seconds ("Thinking… 5s"), and the steps **shall** stay folded under that one line until the person opens it.
