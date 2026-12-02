---
slice: slice.chat-thread-tag-in-an-ask
round: 2
status: done
checked: [chat-thread.tag-in-an-ask.k.what-a-tag-becomes, chat-thread.tag-in-an-ask.k.who-may-the-bar, chat-thread.tag-in-an-ask.k.who-the-people-are, chat-thread.tag-in-an-ask.k.playbook-read-cap, chat-thread.tag-in-an-ask.k.while-the-box-is-busy]
skill_version: git:37cdd11a5 files:882d9a07
---

# Case review: slice.chat-thread-tag-in-an-ask, round 2

Counts: 5 rows checked (4 one-way; the round 1 sample row chat-thread.tag-in-an-ask.k.while-the-box-is-busy, which is also the one row the decider changed); 0 new findings; 0 blocking findings open.

Notes on the rows that hold: the changed row now answers unknown with the two-way question q.chat-thread-tag-in-an-ask-while-the-box-is-busy, and its reason and the question cover all three paths read in the code: startTag writes an @ with no check for improving or dictation, onChange still calls scan during dictation so a typed @ opens the menu, and tokChoose sets the text from script on a Tab or a click, past the dictation take that only onChange keeps. While Improve Prompt runs, the keys return early but a click on an open menu row still reaches tokChoose; the question's "nothing is picked until the rewrite has landed" covers it. The door is two-way: the row changes only the box's own unsent words, with no send, no stored data and no person part way through. The four one-way rows are unchanged and their quotes are still found (the label join on Send, owner plus by-name grants, PLAYBOOKS_LIMIT 200, who_may lawyer and legal admin against the case row's anybody who may write in the box). Outside this slice: the / skill menu shares scan and tokChoose, so a skill pick during dictation has the same stale-place fault; it is not a row of this slice.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | chat-thread.tag-in-an-ask.k.while-the-box-is-busy | wrong-answer | fe:clavia/chat/Composer.tsx "const rest = text.slice(0, tok.from) + text.slice(box.current.selectionStart)" sets the text from script on a pick, past the dictation take; now answered by slice:cases.md "a typed @ still opens the menu during dictation and a pick by Tab or a click sets the text from script" as unknown on q.chat-thread-tag-in-an-ask-while-the-box-is-busy | yes | fixed |
