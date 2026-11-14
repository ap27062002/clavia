---
id: bugs.lb-820-824-ask-chat
slice: slice.lb-820-824-ask-chat
skill_version: git:3c1df3f5 files:a85c1012
---

# Bugs found during slice.lb-820-824-ask-chat

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.ask-narration-in-answer | S1 | Ask Clavia's answers in the Word pane opened with the model's own routing and tool-selection narration ("closest fit playbook is... but let me check..."), and the thoughts fold's detail carried the same reasoning instead of a plain step list | fe:ask/copilotSettings.ts "enableThoughtDetails: true"; fe:ask/wordSystemPrompt.txt "narrate steps in a few words" | code | book is right: legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in; missed by write-proofs [no proof row exists for "the steps stay folded" never leaking into the visible answer text itself, only for the fold's own look] | n/a | todo.250977 |
| bug.ask-tool-hang | S1 | a document tool ("Get doc overview") that word.js never answered left the Ask Clavia turn spinning for 5+ minutes, with no retry and no time limit anywhere in this app's clientTools bridge | fe:documentHost/web/clientTools.ts "page → copilot  clientTools:result" | book | write-prd: the book never asked what a document tool's failure or silence does to the turn, because legal-document.ask-in-pane.r.clavia-answers-from-the-document only says Clavia answers quoting the document, not what happens when the read fails | chg.2026-11-15.lb-820-824-ask-chat | todo.109900 |
