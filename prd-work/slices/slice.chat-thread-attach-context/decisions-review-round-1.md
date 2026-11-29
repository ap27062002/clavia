---
slice: slice.chat-thread-attach-context
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent; wrote no decision and no question of this slice)
judged: e6299b7f7e2aff5fc31ca631a9f39b19419714b3847d19042a00587436f43973
---

# Decision review, round 1: slice.chat-thread-attach-context

| measure | count |
|---|---|
| outcomes checked | 11 |
| reference quotes opened | 25 |
| two-way doors re-tested | 4 |
| pre-mortems written | 11 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-29.a-docked-menu-sits-just-above-its-line | no, where a menu is drawn is browser layout; nothing is saved | no, a person with a conversation open only sees the next menu drawn a line higher; nothing written or sent changes | no, nothing is removed | no, opening a menu sends nothing out of the app | no, nothing is charged | no, the same rows are shown; no personal data is read or shown anew | no, the same people see the same menu |
| dec.2026-11-29.backspace-takes-off-the-chip-added-last | no, the arrival order lives only in the unsent box in the browser | no, an unsent box is not saved; a running reply is untouched | no, a chip leaves the person's own unsent message; the file it points to stays where it was (but see rv1.03 on q.chat-thread-attach-context-upload-on-pick) | no, nothing leaves the box until Send | no, nothing is charged | no, no personal data is read, kept or shown anew | no, the same people write and attach |
| dec.2026-11-29.tag-moves-to-the-docked-line-with-add | no, a control's place is layout | no, the next draw shows Tag on the line; nothing written or sent changes | no, nothing is removed; a hidden control comes back | no, Tag fills the person's own unsent box | no, nothing is charged | no, the @ menu shows what it shows undocked | no, who may use Tag is the open q.chat-composer-who-may-use-the-bar-controls, not changed here |
| dec.2026-11-29.the-decided-bar-reaches-every-box | no, which controls a box draws is layout | no, the next draw of a box shows the bar; nothing written or sent changes | no, nothing is removed | yes, the pick gives the Projects ask box Dictate (step 6 "the next draw of the Projects box gains Dictate"), and Dictate's audio goes to the browser maker's speech service, a call to an outside web address from a box that makes none today | no, nothing is charged | yes, step 8 itself says whether a legal app's confidential asks may be dictated through the browser maker's service "is a privacy call for the PM"; the pick widens that undecided send to a new box | no, the bar draws in boxes that already have their writers; who may use each control is the open q.chat-composer-who-may-use-the-bar-controls |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-29.the-decided-bar-reaches-every-box | wrong-door | sends and law or privacy are yes: step 6 "the next draw of the Projects box gains Dictate"; step 8 "Dictate uses the browser's own speech engine, which in common browsers sends the audio to the browser maker's service ... a privacy call for the PM"; prd-work/findings/part-1-chat.md F-2026-11-29-268427 (privacy, open); prd/part-1-chat/feature-chat-composer.md feat.chat-composer.scope.dictation is `out` with "where the audio goes" undecided. The maker's "no new kind of send or new outside address" names the words but the box is new to that send. Either the Projects box's Dictate is taken out of this pick and waits for the privacy question, or the pick becomes a question | yes | open |
| rv1.02 | dec.2026-11-29.the-decided-bar-reaches-every-box | pick-lands-nowhere | chosen "the Add menu's origins reach every box where Clavia answers, and the Projects box's Add is left for its own slice": the rule_text of chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves names the Projects ask box with no carve-out for its Add and says nothing of where the Add origins reach; no slice in prd-work/slices/ and no row in prd/part-8-projects/ holds the Projects box's Add (grep "composer" and "ask box" in part-8-projects finds nothing); the guard in step 9 ("that slice must say what its menu holds before a ticket ships it") has no home | yes | open |
| rv1.03 | dec.2026-11-29.backspace-takes-off-the-chip-added-last | unclear | questions.md q.chat-thread-attach-context-upload-on-pick option 3 "take a file off the workspace when it is removed from the box": if the PM picks it, Backspace on a file chip becomes a delete of a stored file and the deletes-data test turns yes; the decision's may_change_if does not name that question, and Backspace makes taking a file off far easier to do by mistake | no | open |
| rv1.04 | dec.2026-11-29.a-docked-menu-sits-just-above-its-line | unclear | step 2 counts "Tag's @ menu" in the case, but the new rule clause covers only a menu that "opens from the docked line"; the @ menu opened by typing @ inside a docked box (fe:clavia/chat/composer-plus.css ".ask.ask-mini .ask-tag { display: none; }" leaves typing as today's only way) opens from the caret, and no clause says where it goes | no | open |
| rv1.05 | q.chat-thread-attach-context-repository-row-for-non-legal | unclear | pm:answers.md "the Repository is offered to Legal roles only; a Non-legal person attaches from the computer" is the answer row of q.legal-template-use-template-repository-for-non-legal (Use template), not of the chat Add menu; the words are general and fit, but the question card should tell the PM the ruling was given for Use template so they confirm it reaches chat (the same quote backs q.chat-composer-who-may-use-the-bar-controls) | no | open |

## Pre-mortems
- It is 3 months later and dec.2026-11-29.a-docked-menu-sits-just-above-its-line failed. The likely reason: on a short window the room above the line holds two rows and the menu is a sliver; or the typed @ menu in a docked box still covers the line. Guard: scrolling inside itself and a 600 px proof cover the first; the second is rv1.04. Partly guarded.
- It is 3 months later and dec.2026-11-29.backspace-takes-off-the-chip-added-last failed. The likely reason: a person presses Backspace at the start of the box to fix a typo and loses a long file still going up, and, if the PM picks upload option 3, the stored copy is deleted with it. Guard: Backspace acts only at the very start with no selection; the upload interplay is rv1.03. Partly guarded.
- It is 3 months later and dec.2026-11-29.tag-moves-to-the-docked-line-with-add failed. The likely reason: the PM meant the docked line to hold only the three controls she named, and Tag on the line is taken out again. Guard: may_change_if names exactly that; the change is layout only. Guarded.
- It is 3 months later and dec.2026-11-29.the-decided-bar-reaches-every-box failed. The likely reason: confidential project asks were dictated through the browser maker's speech service with no PM ruling, or the Projects box shipped an Add menu nobody specified. Guard: neither; rv1.01 and rv1.02. Not guarded.
- It is 3 months later and q.chat-composer-who-may-use-the-bar-controls failed. The likely reason: widening who_may to requesters also gives them Improve Prompt and Tag lists that read Legal-only items. Guard: the Repository row has its own question; the Tag menu's contents are the tag slice's. Guarded by the wait default.
- It is 3 months later and q.chat-composer-load-in-numbers failed. The likely reason: engineering never answers and the size ceiling ships with no figure. Guard: default wait blocks the size rows. Guarded.
- It is 3 months later and q.chat-thread-attach-context-repository-row-for-non-legal failed. The likely reason: the PM answered for Use template and the chat Add menu was read as covered without asking. Guard: rv1.05. Partly guarded.
- It is 3 months later and q.chat-thread-attach-context-repository-copy-readers failed. The likely reason: the copy's scope was tightened but shared conversations kept an old link that opened it. Guard: option 1 says a shared conversation shows the chip without opening the file; the proof's refused fetch tests it. Guarded.
- It is 3 months later and q.chat-thread-attach-context-upload-on-pick failed. The likely reason: files picked by mistake were kept 15 days with personal data and a person asked for erasure. Guard: the law or privacy test is yes and the default is wait. Guarded.
- It is 3 months later and q.chat-thread-attach-context-attachment-readers failed. The likely reason: files already uploaded under the old wide scope stay readable after the new scope ships. Guard: the people part way test is not spelled out for files already up; the wait default holds the build. Partly guarded (for the person to weigh when answering).
- It is 3 months later and q.chat-thread-attach-context-cloud-pickers failed. The likely reason: the book keeps naming six origins while the menu shows two, and testers file bugs. Guard: the recommended option says the book will say so. Guarded.
