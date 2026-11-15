---
id: cases.chat-thread-ask-skill-library
kind: cases
slice: slice.chat-thread-ask-skill-library
change: chg.2026-11-15.new-chat-skill-library
status: draft
skill_version: git:629e0ae1 files:a44bee62
---

# Cases: slice.chat-thread-ask-skill-library

## 1. What changes
the PM asked for the skill library already built for the Word add-in's Ask Clavia tab to be put in New Chat too, the same skills, the same picked-skill behaviour, opened by "/" only; the book already carries every row below, decided; this slice's job is to build the code to match

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| chat-thread.ask | chat-thread | domain | chg names chat-thread.ask.r.slash-opens-the-skill-library | yes |

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| chat-thread.ask~chat-turn.s.running | part-way | chat-turn.s.running | block | block | a skill picked while a reply is still running waits in the box like any words: the box sends nothing until the reply ends, as today; the pick only rides with the next message sent | none | two-way | fe:clavia/chat/CopilotDock.tsx "if (isGenerating) return false" |

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
None: no other rows yet. The hard-part judge adds them.

## 8. Questions
None: no questions yet.
