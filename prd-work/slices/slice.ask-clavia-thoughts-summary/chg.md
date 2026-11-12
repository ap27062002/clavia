---
id: chg.2026-11-12.ask-clavia-thoughts-summary
kind: change
title: The Ask Clavia tab draws its steps header as the rule says
slice: slice.ask-clavia-thoughts-summary
status: open
skill_version: git:none files:e3b0c442
---

# The Ask Clavia tab draws its steps header as the rule says

## 1. Why
Sujal Aggarwal asked on 2026-11-12 that the Ask Clavia tab head Clavia's steps the way the UnifyApps Word add-in does. The rule is in the book (chg.2026-11-12.ask-thoughts-summary); the code follows it once the SDK is 0.10.3.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in | changed | part-4-requests/legal-document/ask-in-pane.md | target text kept; the code must follow it; why: rule-differs:legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in.header-says-thoughts, t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.ask-clavia-thoughts-summary
why: the Ask Clavia tab's steps header follows legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in
decisions: []
added: []
changed: [legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in]
removed: []
```

### part-4-requests/legal-document/ask-in-pane.md, 2. Rules

#### legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in · Clavia's steps fold under one line that says how long it thought and what it did
**When** Clavia answers in the Ask Clavia tab, **the system shall** head the reply's steps with one line that says how long it thought and what it did, the way the UnifyApps Word add-in shows it, for example "Thought for 59s, ran a tool" or "Thought for 45s, read a skill, ran 3 tools"; while Clavia is still working the line **shall** count the seconds ("Thinking… 5s"), and the steps **shall** stay folded under that one line until the person opens it.
