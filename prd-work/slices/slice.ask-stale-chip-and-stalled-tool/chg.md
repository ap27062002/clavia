---
id: chg.2026-11-16.ask-stale-chip-and-stalled-tool
kind: change
title: A stale clause chip selects nothing; a stalled document tool is answered after a remount
slice: slice.ask-stale-chip-and-stalled-tool
status: open
skill_version: git:c887d863 files:882d9a07
---

# A stale clause chip selects nothing; a stalled document tool is answered after a remount

## 1. Why
Sujal Aggarwal's own QA pass in real Word on the web (16 Nov 2026, Tyson contract; no Atlas
ticket, source `request`) found two things the Ask Clavia tab did not do: a clause chip whose
clause had been deleted selected an unrelated paragraph instead of saying the clause was gone,
and a document tool call left waiting across a chat unmount was never answered once the chat
mounted again. Both rules the code broke are already decided and unchanged by this slice
(legal-document.ask-in-pane.r.a-named-clause-is-a-chip, legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls):
this is **code**, not **book**. No book row's text changes; the two touched rows below keep their
text exactly as the book already has it, so decide-cases and the plan-tasks that follow this
slice can point at the fixed code against the same unchanged rules.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.ask-in-pane.r.a-named-clause-is-a-chip | changed | part-4-requests/legal-document/ask-in-pane.md | target text kept; the code must follow it: a chip whose clause is gone selects nothing, on every document host, not only the one the chip's own click used today; why: d.01 |
| legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls | changed | part-4-requests/legal-document/ask-in-pane.md | target text kept; the code must follow it: a tool call is still answered, as a failure at worst, once the chat that asked it has unmounted and a copilot has mounted again under a new id; why: d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.ask-stale-chip-and-stalled-tool
why: a stale clause chip selected the wrong paragraph, and a stalled tool call was never answered once its chat remounted; the book was already right, the code was wrong
decisions: []
added: []
changed: [legal-document.ask-in-pane.r.a-named-clause-is-a-chip, legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls]
removed: []
```

### part-4-requests/legal-document/ask-in-pane.md, 2. Rules

#### legal-document.ask-in-pane.r.a-named-clause-is-a-chip · A clause Clavia names in its answer is a chip that selects it in the document
**When** Clavia's answer in the Ask Clavia tab names a clause of the open document that it redrafted, analysed or flagged in that turn, **the system shall** draw the clause's heading as a small blue chip with an arrow ("Indemnification ↗"), and a click on the chip **shall** select that clause in the document; a chip whose clause is no longer in the document **shall** say so when clicked and select nothing.

#### legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls · A document tool that fails or never answers is asked once more, then answered as a failure, so the turn never hangs
**If** a document tool Clavia calls in the Ask Clavia tab fails or does not answer within a fixed wait, **then the system shall** ask it once more; if it still fails or does not answer, **the system shall** answer the person's question from whatever Clavia already read, or say plainly that the tool failed, and **shall not** leave the turn waiting with no answer.
