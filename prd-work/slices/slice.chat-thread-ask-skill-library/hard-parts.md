---
id: hard-parts.slice.chat-thread-ask-skill-library
kind: hard-parts
slice: slice.chat-thread-ask-skill-library
change: chg.2026-11-15.new-chat-skill-library
status: done
skill_version: git:629e0ae1 files:a44bee62
---
<!-- TEMPLATE for <book>-work/slices/slice.chat-thread-ask-skill-library/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.chat-thread-ask-skill-library

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 2 |
| code | the code of the touched actions, at the newest version | finders/code.md | 3 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 1 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.only-new-chat | The change reaches only the box where Clavia's agent answers | The Projects ask box shares the composer file and has no agent | code.1 | fe:clavia/chat/Composer.tsx "const cp = !!copilot" | proof: in New Chat "/" lists the agent's skills, and the Projects ask box is unchanged | kept |
| hp.skill-id-rides | A picked skill reaches Clavia by its id | The public send names no skill field; a real call must show the skill is loaded | code.2, book.1 | fe:clavia/chat/CopilotDock.tsx "sendMessage({ message: text.trim()" | proof: a question sent with a skill chip shows a step line that says it read a skill, and the next question with no chip does not | kept |
| hp.list-can-fail | The skill list loads, can be empty, can fail | Today's fixed list never fails | book.2, code.3 | chat-thread.ask.r.slash-opens-the-skill-library | proof: with the skill-list read made to fail the menu says so and the box still sends, and with it empty the menu says no skills | kept |
| hp.list-not-capped | The skill list is read whole, not one page | A one-page read stops silently at its limit | scale.1 | fe:data/composerPlatform.ts "page: { limit: 50, offset: 0 }," | proof: every skill offered by the agent is listed (the 14 on QA) | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: nothing new is stored; the pick rides with one message as its skill id |
| Scale and read limits | hp.list-not-capped |
| Abuse | does not apply: a person can only pick a skill the agent already offers them |
| Who may do it | does not apply: who may use New Chat is unchanged; the list is the skills the person may read |
| How it reaches people | hp.only-new-chat; hp.list-can-fail |
| Links to other things | hp.skill-id-rides |
| History that must survive a delete | does not apply: a chat keeps the message as sent; no history row changes |
| People part way through | does not apply: a running reply blocks sending as today, answered in cases.md row chat-thread.ask~chat-turn.s.running |
| Different behaviour per kind | does not apply: every New Chat is the same box |
| Two things at the same time | does not apply: each person's box is their own |
| A trigger or timer that runs twice | does not apply: no trigger or timer is touched |
| Old data and the move to the new rule | does not apply: old chats keep the words they were sent with |
