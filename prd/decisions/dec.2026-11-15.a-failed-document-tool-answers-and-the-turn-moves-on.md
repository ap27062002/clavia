---
id: dec.2026-11-15.a-failed-document-tool-answers-and-the-turn-moves-on
kind: decision
title: A document tool Clavia calls that fails or never answers is asked once more, then answered as a failure, so the turn never hangs
status: agreed
---

# A document tool Clavia calls that fails or never answers is asked once more, then answered as a failure, so the turn never hangs

## 1. Question
Atlas LB-820 reported that in the Word pane's Ask Clavia tab, a document tool failing ("Failed to run Get doc overview") left the turn spinning for 5 or more minutes with no answer: the add-in that answers these tools (word.js, LB-820's "the Word tools are not wired here" bridge) can throw inside Office.js, or simply never send back a result, and nothing in this app ever gave up and answered the call itself. The book says nothing about what happens when a document tool fails or does not answer. Should a failed or stalled document tool be retried, and should the turn be allowed to hang indefinitely while it waits?

## 2. Choice

```decision
id: dec.2026-11-15.a-failed-document-tool-answers-and-the-turn-moves-on
question: What happens when a document tool Clavia calls in the Ask Clavia tab fails or never answers?
options: [the turn may wait as long as the tool takes, with no limit (today's code); a stalled or failed call is asked once more, then answered as a failure after a fixed wait, so the turn always finishes]
chosen: a stalled or failed call is asked once more, then answered as a failure after a fixed wait, so the turn always finishes
reason: LB-820 is a reported bug, not a design choice with two reasonable sides - a turn that can hang for 5+ minutes with the pane stuck mid-spinner is never the right behaviour, and no rule anywhere says a tool may go unanswered forever. A fixed wait with one retry is the smallest change that keeps the pane usable without changing what any tool itself does.
door: two-way
decided_by: build agent (dev-loop short path, LB-820); step: bug fix
date: 2026-11-15
answers: []
changes: [legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls]
may_change_if: the SDK copilot itself grows a built-in client-tool timeout, which would make this app's own watchdog redundant
```

## 3. Why
Reported directly on Atlas as LB-820, tested on Word for the web, "Tyson _ Cority Hosted Software Agreement.docx", 14 Nov 2026.
