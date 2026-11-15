---
id: chg.2026-11-15.word-ask-skill-library
kind: change
title: A "/" in the Ask Clavia message box opens the skill library, and a picked skill is the one Clavia works with
status: open
---

# A "/" in the Ask Clavia message box opens the skill library, and a picked skill is the one Clavia works with

## 1. Why
Apoorva Ankit asked on 2026-11-14, in a Slack message with a screenshot of the Word add-in's Ask Clavia tab, to enable
the skill library there ([request](../../../prd-work/pm/request-2026-11-15-word-ask-skill-library.md)). Typing "/" in
the message box shows nothing today. The same day Pranshu Lakhotia attached 14 legal skills to Clavia's agent on QA.
The book had no rule for skills in the Ask Clavia tab, so two rules are added, each `unknown` until the PM answers its
questions. They sit on legal-document.ask-in-pane, which the Word add-in's Ask tab already uses for its rules
(chg.2026-11-12.ask-thoughts-summary).

What the build is expected to touch, for the record and not as a rule: the platform copilot from
@unifyapps/app-builder-sdk 0.10.3 has a standard `skillLibrary` composer action. With it on, "/" opens a menu of the
agent's skills that are not marked hidden, and a picked skill rides with the message as its id. Today the Word pane
turns every composer action off (`actions: []` in app/src/ask/copilotSettings.ts). Hiding Clavia's own 5 skills is a
setting on each skill on the agent. QA first.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.ask-in-pane.r.slash-opens-the-skill-library | added | part-4-requests/legal-document/ask-in-pane.md | "/" opens the skill library under the box; a pick becomes one chip; empty and unreadable lists say so; why: request |
| legal-document.ask-in-pane.r.a-picked-skill-is-loaded | added | part-4-requests/legal-document/ask-in-pane.md | the picked skill's id rides with the question and Clavia loads it for that answer; why: request |
| legal-document.ask-in-pane.x.ana-opens-the-skill-library | added | part-4-requests/legal-document/ask-in-pane.md | example; why: request |
| legal-document.ask-in-pane.x.the-skill-library-cannot-be-read | added | part-4-requests/legal-document/ask-in-pane.md | example, call-fails; why: request |
| legal-document.ask-in-pane.x.ana-asks-with-the-nda-skill | added | part-4-requests/legal-document/ask-in-pane.md | example; why: request |
| q.legal-document-ask-in-pane-skill-library-which-skills | added | part-4-requests/legal-document/ask-in-pane.md | which skills are offered; why: request |
| q.legal-document-ask-in-pane-skill-library-opens | added | part-4-requests/legal-document/ask-in-pane.md | "/" only, or a Skills button too; why: request |
| q.legal-document-ask-in-pane-picked-skill | added | part-4-requests/legal-document/ask-in-pane.md | whether a pick loads the skill; why: request |
| screen.request-doc-ask.skill-library | added | screens/part-4-requests.md | the "/" trigger and the menu under the box; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.word-ask-skill-library
why: the PM asked for the skill library in the Word add-in's Ask Clavia tab
decisions: []
added: [legal-document.ask-in-pane.r.slash-opens-the-skill-library, legal-document.ask-in-pane.r.a-picked-skill-is-loaded, legal-document.ask-in-pane.x.ana-opens-the-skill-library, legal-document.ask-in-pane.x.the-skill-library-cannot-be-read, legal-document.ask-in-pane.x.ana-asks-with-the-nda-skill, q.legal-document-ask-in-pane-skill-library-which-skills, q.legal-document-ask-in-pane-skill-library-opens, q.legal-document-ask-in-pane-picked-skill, screen.request-doc-ask.skill-library]
changed: []
removed: []
```

The rows are written in full on their pages; this note names them.
