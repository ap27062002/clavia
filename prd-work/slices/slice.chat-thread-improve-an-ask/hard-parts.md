---
id: hard-parts.slice.chat-thread-improve-an-ask
kind: hard-parts
slice: slice.chat-thread-improve-an-ask
change: chg.2026-11-29.improve-an-ask
status: done
skill_version: git:37cdd11a5 files:882d9a07
---
<!-- TEMPLATE for <book>-work/slices/slice.chat-thread-improve-an-ask/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.chat-thread-improve-an-ask

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 7 |
| code | the code of the touched actions, at the newest version | finders/code.md | 8 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 4 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 3 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.who-may-the-bar | A requester writing in Submit with AI's box gets a control the action's who_may leaves out | who_may names a lawyer and a legal admin, while the case row and the screen row say anybody who may write in the box | book.1 | chat-thread.improve-an-ask.k.who-may | chat-thread.improve-an-ask.k.who-may-the-bar; q.chat-composer-who-may-use-the-bar-controls | kept |
| hp.already-improved | An edited or kept rewrite is wrapped in five parts a second time, 515 characters becoming 849 | already improved is an exact match with this box's last rewrite, and the book never defines it | code.1, book.2 | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why | chat-thread.improve-an-ask.k.already-improved; q.chat-thread-improve-an-ask-already-improved | kept |
| hp.silent-branch | The shake that says nothing is reached only by text with no two letters in a row | even "hi" gets a five-part rewrite, and no example shows the silent case | code.2, findings.1 | findings:part-1-chat.md "shakes and says nothing when a rewrite" | proof: a box holding only a question mark shakes Improve Prompt with no words and keeps the question mark as it was | kept |
| hp.while-the-box-is-busy | While dictation listens, Improve Prompt and Cmd+J are dead with no word said | the never-dead rule says the control always says why it does nothing, and full depth asks for the busy cases | code.3, findings.2 | chat-thread.improve-an-ask.k.input-while-busy | chat-thread.improve-an-ask.k.while-the-box-is-busy; q.chat-thread-improve-an-ask-while-the-box-is-busy | kept |
| hp.which-boxes | Improve Prompt shows in every box the composer draws, and wraps a playbook description in a chat ask's parts | the control has no gate, and screen.composer.improve names only the chat box; the undocked box has no screen id | code.4, book.5, findings.4 | screen.composer.improve | chat-thread.improve-an-ask.k.which-boxes; q.chat-thread-improve-an-ask-which-boxes | kept |
| hp.shortcut-keys | Cmd+J is the browser's Downloads key and the book names no Windows key or focus | the handler sits on the box only and takes Ctrl+J too | code.5, book.4 | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why | chat-thread.improve-an-ask.k.shortcut-keys | kept |
| hp.undo-window | Cmd+Z after a rewrite has one restore point, and "straight afterwards" has no end | setting the text from script empties the browser's own undo | code.6, book.3 | chat-thread.improve-an-ask.x.an-empty-box-is-told-to-write-first | chat-thread.improve-an-ask.k.undo-window | kept |
| hp.what-the-rewrite-keeps | The rewrite contradicts a ticked Web source, folds a numbered list, and past 240 characters drops its kind's instructions | the five-part rule says nothing of what the person's own ask keeps | code.7, code.8, scale.1 | chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose | chat-thread.improve-an-ask.k.what-the-rewrite-keeps; q.chat-thread-improve-an-ask-what-the-rewrite-keeps | kept |
| hp.result-out-of-sight | A rewrite about ten times the rough line passes the box's 168 pixel cap and lands mostly out of view | the docked box starts one row high, so a person may send the result unread | findings.3, scale.3 | chat-thread.improve-an-ask.x.a-rough-line-becomes-five-parts | proof: after a rewrite lands in a docked one-row box the cursor is at the start and the first line of the result is in view | kept |
| hp.a-model-call-later | The case rows are n/a only because the rewrite is rule-based and the length is uncapped | a model call would send the box's text out, could fail, and would cost money on text of any length; q.chat-composer-cost-in-numbers is open | book.6, scale.2 | chat-thread.improve-an-ask.k.call-fails | out of slice: slice.chat-thread-improve-an-ask-model-rewrite | kept |
| hp.write-with-ai | The five-part rule also governs Write with AI, an action of the prompt library | its proof row sits on this rule while the action is another slice's | book.7 | chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose | out of slice: slice.chat-thread-use-the-prompt-library | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: Improve Prompt changes only the box's own unsent words and stores nothing (chat-thread.history.none) |
| Scale and read limits | hp.what-the-rewrite-keeps; hp.result-out-of-sight; hp.a-model-call-later |
| Abuse | does not apply: the rewrite runs in the person's own browser on their own words and calls nothing |
| Who may do it | hp.who-may-the-bar |
| How it reaches people | hp.which-boxes; hp.shortcut-keys; hp.result-out-of-sight |
| Links to other things | hp.write-with-ai |
| History that must survive a delete | does not apply: a rewrite writes no history row |
| People part way through | does not apply: a running reply is untouched, answered in cases.md row chat-thread.improve-an-ask~chat-turn.s.running |
| Different behaviour per kind | hp.already-improved; hp.silent-branch; hp.what-the-rewrite-keeps |
| Two things at the same time | hp.while-the-box-is-busy |
| A trigger or timer that runs twice | hp.undo-window |
| Old data and the move to the new rule | does not apply: nothing stored before the change exists for a rewrite |
