---
id: hard-parts.slice.chat-thread-model-picker-prompts-for-all
kind: hard-parts
slice: slice.chat-thread-model-picker-prompts-for-all
change: chg.2026-12-01.chat-thread-model-picker-prompts-for-all
status: done
skill_version: git:37cdd11a5 files:882d9a07
---
<!-- TEMPLATE for <book>-work/slices/slice.chat-thread-model-picker-prompts-for-all/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.chat-thread-model-picker-prompts-for-all

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 4 |
| code | the code of the touched actions, at the newest version | finders/code.md | 4 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 1 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 1 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.requester-copy-replaces-house-prompt | a requester's shared copy of a house prompt replaces it for the legal side too | nothing gates who replaces a house prompt, and the library is now everyone's | book.1 | chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers | proof: a requester's copy of a house prompt, shared to Everyone, shows in a lawyer's library in the house prompt's place | kept |
| hp.docked-box-keeps-one-line | the docked conversation box must keep its one-line start while the greeting box takes two | one stylesheet serves both boxes | book.2 | chat-thread.attach-context.r.the-new-chat-box-opens-two-lines-tall | proof: the empty greeting box is 113 pixels and the docked box after a send starts one line tall, at 1280 px and 390 px | kept |
| hp.half-open-bar | the composer's sibling actions still say legal-only while Prompts opens to everyone | a requester sees Prompts on a bar whose other controls the book gives to the legal side | book.3, findings.1 | findings:part-1-chat.md "Brothers (who_may with no PM source on who; not changed here)" | out of slice: slice.chat-thread-composer-audience | kept |
| hp.qa-automations-still-refuse | the prompt automations deployed on QA may still refuse a caller off the legal side | the screen hides Prompts again after the first List answers NOT_ALLOWED | code.1 | fe:clavia/chat/prompts/usePromptAccess.ts "allowed: !me.loading && !!me.userId && !refused" | proof: a Non-Legal Junior lists, saves, pins and deletes her own prompt on QA and no call answers NOT_ALLOWED | kept |
| hp.model-id-must-reach-the-agent | the model id rides on the send, but the agent must answer with it | the old picker was inert because nothing read the choice | code.2 | fe:clavia/chat/Composer.tsx "modelId: modelIdForSend(models.pick) ?? null" | proof: a message sent after picking a model carries that model's id in the send call, and one sent with Auto carries none | kept |
| hp.stale-kept-model | a kept model the workspace turned off must resolve to Auto before any send | a stale id could fail the message or reach a model the workspace took away | code.3 | fe:data/modelPick.ts "return stored && stored !== AUTO && enabledIds.includes(stored) ? stored : AUTO" | chat-thread.pick-a-model.k.where-the-choice-is-kept; q.chat-thread-pick-a-model-where-the-choice-is-kept; chat-thread.pick-a-model.k.open-page-and-a-turned-off-model; q.chat-thread-pick-a-model-open-page-and-a-turned-off-model; proof: a kept model no longer turned on shows Auto, with no message, and the next send carries no model | kept |
| hp.model-list-cap | the model list reads at most 50 enabled models | more than 50 would drop from the menu with no sign | scale.1 | fe:data/chatModels.ts "limit: 50," | dropped: the enabled list is a short admin pick from the tenant's models; 50 is far past any list the global config holds | dropped |
| hp.sharepoint-has-no-recent-list | SharePoint's submenu has no recent files, unlike the other three drives | Clavia reads a SharePoint file only once the person picks it in Microsoft's picker, so listing recent files would be a new read of their SharePoint, a privacy door | code.4 | fe:clavia/chat/Composer.tsx "reads files only through Microsoft's picker, so it has no recent list to show" | proof: a connected SharePoint's submenu shows Browse only, and the other drives show their recent files | kept |
| hp.create-chip-makes-nothing-yet | a Create chip is sent, but what Clavia makes from it is not decided | the build must not make, store or reserve a file before the PM answers | book.4 | chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section | proof: choosing Document adds a New document chip and makes nothing | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: nothing new is stored on the server; the model pick is a browser key (hp.stale-kept-model covers the value) |
| Scale and read limits | hp.model-list-cap |
| Abuse | hp.qa-automations-still-refuse: a caller who skips the screen meets the server gate, which must now take every signed-in person and still refuse an edit of a prompt they do not own |
| Who may do it | hp.qa-automations-still-refuse; hp.half-open-bar; hp.requester-copy-replaces-house-prompt |
| How it reaches people | does not apply: nothing is sent to anyone; a shared prompt reaches only the people its owner picks, as before |
| Links to other things | does not apply: no link is added or changed; the model id names a platform model, read fresh each load |
| History that must survive a delete | does not apply: no history row is written by the pick or by the audience change |
| People part way through | hp.stale-kept-model |
| Different behaviour per kind | hp.requester-copy-replaces-house-prompt |
| Two things at the same time | does not apply: no check and write are split; each tab reads the kept pick when it loads (chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser) |
| A trigger or timer that runs twice | does not apply: no trigger or timer is touched |
| Old data and the move to the new rule | hp.stale-kept-model; hp.docked-box-keeps-one-line |
