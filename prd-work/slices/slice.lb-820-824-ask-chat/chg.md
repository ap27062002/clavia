---
id: chg.2026-11-15.lb-820-824-ask-chat
kind: change
title: A document tool that fails or never answers is asked once more, then answered as a failure, so the Ask Clavia turn never hangs
slice: slice.lb-820-824-ask-chat
status: open
skill_version: git:3c1df3f5 files:a85c1012
---

# A document tool that fails or never answers is asked once more, then answered as a failure, so the Ask Clavia turn never hangs

## 1. Why
Atlas LB-820: a document tool failing in the Word pane's Ask Clavia tab ("Failed to run Get doc overview") left the turn spinning for 5+ minutes with no answer. The book said nothing about what happens when a document tool fails or does not answer, so this adds that rule. LB-824 (the routing/reasoning narration bug in the same tab) needed no book change: the code simply did not meet the already-decided `legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in` (see `bugs.md`, class `code`).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls | added | part-4-requests/legal-document/ask-in-pane.md | the new rule; why: t.03, o.01 |
| legal-document.ask-in-pane.x.a-document-tool-never-answers | added | part-4-requests/legal-document/ask-in-pane.md | the rule's example; why: t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.lb-820-824-ask-chat
why: LB-820 - a document tool clavia calls can fail or never answer, and nothing said what the turn does then
decisions: [dec.2026-11-15.a-failed-document-tool-answers-and-the-turn-moves-on]
added: [legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls, legal-document.ask-in-pane.x.a-document-tool-never-answers]
changed: []
removed: []
```

### part-4-requests/legal-document/ask-in-pane.md, 2. Rules

#### legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls · A document tool that fails or never answers is asked once more, then answered as a failure, so the turn never hangs
**If** a document tool Clavia calls in the Ask Clavia tab fails or does not answer within a fixed wait, **then the system shall** ask it once more; if it still fails or does not answer, **the system shall** answer the person's question from whatever Clavia already read, or say plainly that the tool failed, and **shall not** leave the turn waiting with no answer.

### part-4-requests/legal-document/ask-in-pane.md, 3. Examples

```example
id: legal-document.ask-in-pane.x.a-document-tool-never-answers
rules: [legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls]
case: call-fails
given: Ana has the Tyson NDA open and asks "what does the termination clause say?"; the tool that reads the document ("Get doc overview") never answers
when: the fixed wait passes with no answer from the tool
then:
  - Clavia asks the tool once more
  - the second try also does not answer, within a second fixed wait
  - Clavia tells Ana plainly that it could not read the document, instead of leaving the reply spinning
  - read back: Ana can send another message straight away; nothing is still "thinking"
proof: none
```
