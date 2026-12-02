---
id: feat.chat-unlock-a-locked-file
kind: feature
title: A locked file is asked for its password, once
part: part-1-chat
depth: full
status: draft
actors: [actor.lawyer, actor.clavia]
load: q.chat-unlock-a-locked-file-load-in-numbers
cost: q.chat-unlock-a-locked-file-cost-in-numbers
---

# A locked file is asked for its password, once

## 1. Job
When the agreement I need marked up is a file I can open and Clavia cannot, I want to be asked for its password in a field that is not part of the conversation, used once and kept nowhere — so a run does not stop at the one document it was about, and the password never ends up in a transcript somebody else can read.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.chat-unlock-a-locked-file.scope.unlock-card | in | the masked card outside the conversation that asks a locked file for its password: one card per file in the order they were attached, a pager when more than one is locked, the three answers, the wrong-password retry and three tries in all, the file handed back afterwards, a locked file inside an archive asked the same way once the archive has been counted, and a receipt that says unlocked and never the value. The home of chat-thread.unlock-a-locked-file. It carries kind.chat-flow.flow-59-a-locked-file-its-password-is-asked-for | a password typed into a conversation is the thing most likely to leak into a transcript, so the field sits outside the message list and nothing holds the value afterwards | pm:request-2026-12-02-chat-flows.md "It never enters the conversation. The field is masked and sits outside the message list." |
| feat.chat-unlock-a-locked-file.scope.said-once-with-everything-else-blocked | in | that the card comes after the one message saying what cannot be read, so a locked file is named together with the scans, the archive and anything we cannot tell the kind of, rather than on its own. It has no action of its own here: the one message is chat-turn.say-what-it-cannot-do's, homed on feat.chat-how-it-asks.scope.what-it-cannot-do | a run with three unreadable files would otherwise interrogate the person three times before it does any work | pm:request-2026-12-02-chat-flows.md "Locked, scanned, an archive, cannot tell what this is: one message, never one question per file." |
| feat.chat-unlock-a-locked-file.scope.the-templates-upload | in | that this one card is the way every surface asks, the Templates upload included, so no surface of the product drops a locked file with a message of its own instead. It adds no action: the card is chat-thread.unlock-a-locked-file, and chat-thread.unlock-a-locked-file.r.which-surfaces-the-card-serves is the rule | Apoorva Ankit settled it on 2026-12-02 under dec.2026-12-02.a-locked-file-is-asked-for-its-password, which cost part-3 its ruling of 26 November (legal-template.upload-sort-out-other-files.r.file-password-protected, now removed); the collision that was recorded as F-2026-12-02-854786 is closed by that answer | pm:answers.md "every surface that takes a file, the templates upload included, so a locked file is never simply dropped" |
| feat.chat-unlock-a-locked-file.scope.remembering-a-password | out | holding the password for a second file, a second run or a second conversation, and any remember-this offer beside the field | out: it is used once, held in memory only and cleared as soon as the file opens, and each file has its own password, which is why the card is one per file rather than a list | pm:request-2026-12-02-chat-flows.md "It is used once and held in memory only." |
| feat.chat-unlock-a-locked-file.scope.a-lock-that-only-stops-editing | out | undoing a lock that stops a file being changed rather than being read | out: Apoorva Ankit settled on 2026-12-02 that the card takes a password to open only, so a file that reads and refuses to be changed gets no card at all; what the run says about such a file instead is q.chat-thread-unlock-a-locked-file-a-lock-that-only-stops-editing, an edge door on the action page | pm:answers.md "a password to open only, and a record of who unlocked which file and when, holding no password and erased with the conversation it belongs to" |
| feat.chat-unlock-a-locked-file.scope.writing-the-unlocked-copy-back | out | saving the unlocked copy anywhere: the Repository, SharePoint, the request | out: nothing is written without a person pressing something, and that holds for the copy this card produces exactly as it holds for the redline made from it | pm:request-2026-12-02-chat-flows.md "The unlocked copy is not written back anywhere without a person pressing something (D4)." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.chat-unlock-a-locked-file.step.attach-a-locked-file | attach the locked agreement with the playbook and send, as any other redline (kind.chat-flow.flow-59-a-locked-file-its-password-is-asked-for) | screen.composer.send | chat-thread.unlock-a-locked-file |
| feat.chat-unlock-a-locked-file.step.type-the-password | type the file's password into the masked field, which is not a message of the conversation | screen.unlock-card.password | chat-thread.unlock-a-locked-file |
| feat.chat-unlock-a-locked-file.step.unlock-it | press Unlock it, which opens the file and lets the run go on | screen.unlock-card.unlock-it | chat-thread.unlock-a-locked-file |
| feat.chat-unlock-a-locked-file.step.leave-it-out | press Leave it out, which names the file, hands it back and runs the rest | screen.unlock-card.leave-it-out | chat-thread.unlock-a-locked-file |
| feat.chat-unlock-a-locked-file.step.add-it-again-myself | press I will unlock it and add it again | screen.unlock-card.add-it-again | chat-thread.unlock-a-locked-file |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.chat-unlock-a-locked-file.work.none | n/a: nothing here runs unattended, and that is the point of the feature rather than an omission. The password only exists while a person is at the card typing it, so no timer, program or agent can reach a locked file on its own; a run that is left unanswered hands the file back | n/a: no actor | n/a: no action |

## 5. Targets
None: no row of [goals-duties-cost.md](../part-0-front/goals-duties-cost.md) measures opening a locked file, and this feature opens no target of its own, because nothing of it is built: her PRD specifies it and the prototype has never run it, so there is no measurement anywhere to carry and no figure of hers to quote. The one number she does write is a rule rather than a target, the three tries, and it lives on the action page. What a single unlock costs and how often the firm meets a locked file are the two questions in section 7.

## 6. Slices
None: the slices come from scan-gaps, one per action, and this feature has one action page, chat-thread.unlock-a-locked-file, which is never run on its own: the card appears inside a redline or a batch, so its slice starts from a locked file attached to one of those and ends with the agreement marked up and the receipt saying unlocked.

## 7. Questions about scope
On a password surface full depth is the right depth whatever the size of the feature: this is the one page of the seven where every case is answered before anybody writes a line of it. Two of its eleven main rules are one-way doors and each folds into a decided rule the moment she answers.

```question
id: q.chat-unlock-card-by-keyboard
blocks: [screen.unlock-card.k.keyboard]
ask: How is the unlock card used from the keyboard alone? Her section 9.1 gives the question card its keys — 1 to 9 answer, the arrows move, focus lands on the first option and returns to the composer — and this card is that card with a masked field in place of the option rows, which none of those keys fits: a number key cannot answer a field, and the three answer rows come after it. A masked field that cannot be reached from the keyboard is a password nobody can type, so this is not a nicety on this surface.
options: [focus lands in the masked field when the card opens, Tab moves to the three answer rows in their order, Enter on the field is Unlock it, and focus returns to the composer once the file is open or handed back; focus lands on the first answer row as it does on the question card, and the field is reached by Tab; the card is pointer-only until it is designed]
recommended: focus lands in the masked field when the card opens, Tab moves to the three answer rows in their order, Enter on the field is Unlock it, and focus returns to the composer once the file is open or handed back
default_if_no_answer: focus lands in the masked field when the card opens, Tab moves to the three answer rows in their order, Enter on the field is Unlock it, and focus returns to the composer once the file is open or handed back
door: two-way
level: main
who: [product]
status: open
```

```question
id: q.chat-unlock-a-locked-file-load-in-numbers
blocks: [feat.chat-unlock-a-locked-file]
ask: How often does a run meet a locked file, and how many locked files may one batch or one archive hold? The pager on the card exists only because the number is known in advance, so whether it is ever more than one or two decides whether the pager is worth building at all. Nothing of this is built and nothing of it has been run, so there is no figure to read anywhere.
options: [engineering gives the numbers; the PM names a ceiling first and engineering builds to it]
recommended: engineering gives the numbers
default_if_no_answer: wait
door: one-way
level: main
who: engineering
status: open
```

```question
id: q.chat-unlock-a-locked-file-cost-in-numbers
blocks: [feat.chat-unlock-a-locked-file]
ask: What does one unlock cost, counting the three tries and the unlocked copy that is then read by the redline? The unlock itself is a file operation rather than a model call, so the figure that matters is how long the card may hold a run waiting and what the unlocked copy costs to hold in memory while the rest of the batch runs.
options: [engineering gives the numbers; the PM names a ceiling first and engineering builds to it]
recommended: engineering gives the numbers
default_if_no_answer: wait
door: one-way
level: main
who: engineering
status: open
```
