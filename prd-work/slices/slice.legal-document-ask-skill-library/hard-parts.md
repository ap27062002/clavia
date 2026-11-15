---
id: hard-parts.slice.legal-document-ask-skill-library
kind: hard-parts
slice: slice.legal-document-ask-skill-library
change: chg.2026-11-15.word-ask-skill-library
status: done
skill_version: git:3c1df3f5 files:a85c1012
---
<!-- TEMPLATE for <book>-work/slices/slice.legal-document-ask-skill-library/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.legal-document-ask-skill-library

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 3 |
| code | the code of the touched actions, at the newest version | finders/code.md | 2 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.two-mounts | The skill library reaches the Word pane and the request document side pane together | One shared screen and settings file; a proof of one place leaves the other unproven | book.1, code.2 | fe:word/WordPane.tsx "import('@/ask/AskScreen')" | proof: typing / in the Word pane's Ask Clavia and in the request document side pane's Ask Clavia both open the skill library | kept |
| hp.only-legal | The menu must not open for someone who may not ask | It rides on the composer, so it is closed only as far as the tab is | book.2 | legal-document.ask-in-pane.r.who-may-ask | proof: a person who is not legal finds the Ask Clavia tab turned off, so no skill library opens | kept |
| hp.list-on-the-agent | Which skills show is decided on the agent, not in the app | The PM question is open; a hard-coded list would break when the answer changes | book.3 | q.legal-document-ask-in-pane-skill-library-which-skills | q.legal-document-ask-in-pane-skill-library-which-skills; proof: on QA, / lists the 14 legal skills and none of Clavia's own 5 | kept |
| hp.one-row-box | Adding the action may bring back the two-row box | The team made the box one row on purpose | code.1 | fe:ask/copilotSettings.ts "no Skills, no" | proof: at 340 by 600 and 340 by 400 the empty box stays one row and the / menu fits | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: nothing is stored; the pick rides with one message as its skill id |
| Scale and read limits | does not apply: the skill list is read by the platform copilot, not app code (finders/scale.md) |
| Abuse | does not apply: a person can only pick skills the agent already offers them; nothing new is reachable |
| Who may do it | hp.only-legal |
| How it reaches people | hp.two-mounts; hp.one-row-box |
| Links to other things | hp.list-on-the-agent |
| History that must survive a delete | does not apply: asking writes no history row (legal-document.ask-in-pane) |
| People part way through | does not apply: a chat puts nobody into a wait |
| Different behaviour per kind | does not apply: every document kind gets the same composer |
| Two things at the same time | does not apply: each person's chat is their own |
| A trigger or timer that runs twice | does not apply: no trigger or timer is touched |
| Old data and the move to the new rule | does not apply: no stored data changes; old chats are unchanged |
