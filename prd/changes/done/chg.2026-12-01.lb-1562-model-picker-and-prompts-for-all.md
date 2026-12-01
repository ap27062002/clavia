---
id: chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all
kind: change
title: A model button comes back under the New Chat box, Prompts is for every signed-in person, the empty New Chat box is two lines tall, and the Add context window has no title
status: done
---

# A model button comes back under the New Chat box, Prompts is for every signed-in person, the empty New Chat box is two lines tall, and the Add context window has no title

## 1. Why
Four things Harshal Kotti, acting for the PM team, decided in chat on 2026-12-01 for Atlas LB-1562. His words are rows of prd-work/pm/answers.md, each answering a question on feature-chat-composer.md.
- A model choice comes back as a new control under the box, offering Auto and the workspace's enabled models, and the choice goes with each message (q.chat-composer-model-picker-comes-back, one-way door, dec.2026-12-01.a-model-choice-comes-back-under-the-box). How the choice is kept is a two-way detail (dec.2026-12-01.the-model-choice-is-kept-in-the-browser-and-falls-back-to-auto).
- Prompts, Save as prompt and the save offer are for every signed-in person, and the prompt calls stop refusing people off the legal side (q.chat-composer-prompts-for-every-signed-in-person, one-way door, dec.2026-12-01.prompts-are-for-every-signed-in-person). The old legal-only who_may was a book error: no PM source.
- The empty New Chat box is 113 pixels tall with a two-line (52 pixel) text floor, as the prototype draws it (q.chat-composer-home-box-two-lines-tall, dec.2026-12-01.the-new-chat-box-opens-two-lines-tall, which replaces dec.2026-11-29.new-chat-box-holds-one-line).
- The Add context window shows no title: its top row is the search with the close at its right (q.chat-composer-add-context-window-has-no-title).
- Once a conversation starts, the box holds only the words and Send, and the line under it has no Add context; an @ typed still tags (q.chat-composer-docked-box-holds-only-the-words-and-send, dec.2026-12-01.the-docked-line-drops-add-context).
- A connected drive's row in the Add menu opens Recent in that drive and Browse (q.chat-composer-a-connected-drive-opens-recent-and-browse, dec.2026-12-01.a-connected-drive-offers-recent-files-and-browse).
- The Add menu ends with a Create section, Document, Presentation, Sheet and App, each adding its chip; what Clavia makes from the chip is asked of the PM (q.chat-composer-the-create-section-comes-in, dec.2026-12-01.the-create-section-comes-back).

Apoorva Ankit, who took the old model picker out on 2026-11-28, is asked to confirm in prd-work/findings/part-1-chat.md. The build is slice.chat-thread-model-picker-prompts-for-all.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.pick-a-model | added | part-1-chat/chat-thread/pick-a-model.md | the new action page, ours: no-code-yet |
| chat-thread.pick-a-model.r.the-model-button-sits-under-the-box-for-everyone | added | part-1-chat/chat-thread/pick-a-model.md | under the box at the right, New Chat and its docked box, every signed-in person |
| chat-thread.pick-a-model.r.the-menu-lists-auto-then-the-enabled-models | added | part-1-chat/chat-thread/pick-a-model.md | Auto first, then the enabled models, ticked |
| chat-thread.pick-a-model.r.auto-sends-no-model-and-a-pick-goes-with-every-message | added | part-1-chat/chat-thread/pick-a-model.md | Auto sends none; a pick goes with every message from the next one |
| chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser | added | part-1-chat/chat-thread/pick-a-model.md | kept per person in that browser; silent fall back to Auto |
| chat-thread.pick-a-model.r.no-models-hides-the-button | added | part-1-chat/chat-thread/pick-a-model.md | no models or a failed read: no button, Auto |
| chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | changed | part-1-chat/chat-thread/attach-context.md | Dictate stays off; Prompts left and the model button right under the box; no Add context on the docked line |
| chat-thread.attach-context.r.the-new-chat-box-opens-two-lines-tall | added | part-1-chat/chat-thread/attach-context.md | 113 pixels empty, two-line floor, same cap; docked box unchanged |
| chat-thread.use-the-prompt-library | changed | part-1-chat/chat-thread/use-the-prompt-library.md | who_may adds actor.requester |
| chat-thread.use-the-prompt-library.r.every-signed-in-person-has-the-library | added | part-1-chat/chat-thread/use-the-prompt-library.md | offered to everyone; no call refuses for side |
| chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers | changed | part-1-chat/chat-thread/use-the-prompt-library.md | any signed-in person, not any legal person |
| screen.composer.model-chooser, screen.composer.model-choice | added | screens/part-1-chat.md | the model button and its rows |
| screen.composer.box | changed | screens/part-1-chat.md | the greeting box starts 113 pixels with a two-line floor |
| screen.composer.source-window | changed | screens/part-1-chat.md | no visible title; the search and the close are the top row |
| screen.composer.save-as-prompt, .prompt-row, .prompt-save, .prompt-share, .prompt-people, .prompt-delete | changed | screens/part-1-chat.md | who sees it: every signed-in person |
| screen.composer.dictate | changed | screens/part-1-chat.md | only Dictate stays off |
| feat.chat-composer.scope.model-picker | added | part-1-chat/feature-chat-composer.md | in |
| feat.chat-composer.scope.one-bar | changed | part-1-chat/feature-chat-composer.md | box height and the model button |
| chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse | added | part-1-chat/chat-thread/attach-context.md | a connected drive opens Recent (3 newest) and Browse; not connected keeps Connect |
| chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section | added | part-1-chat/chat-thread/attach-context.md | Create: Document, Presentation, Sheet, App, each adds a New … chip |
| chat-thread.attach-context | changed | part-1-chat/chat-thread/attach-context.md | started_from adds the recent file and the four Create rows |
| screen.composer.drive-row, screen.composer.drive-recent-file, screen.composer.drive-browse | added | screens/part-1-chat.md | the drive row, its submenu and Browse |
| screen.composer.create-document, .create-presentation, .create-sheet, .create-app, .create-routine | changed | screens/part-1-chat.md | the prototype's Create rows; Routine only in the Projects box |
| feat.chat-composer.scope.cloud-pickers-in-detail | changed | part-1-chat/feature-chat-composer.md | the drive submenu is in; the pickers stay out |
| feat.chat-composer.scope.create-targets | changed | part-1-chat/feature-chat-composer.md | in |
| feat.chat-ask.scope.create-targets | changed | part-1-chat/feature-chat-ask.md | note: the New Chat box's Create section came in |
| proof.new-chat-composer-stays-one-row-at-two-widths | changed | proofs.md | the empty box draws as two text lines, not one |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all
why: Harshal Kotti, for the PM team, on 2026-12-01 (Atlas LB-1562): a model button comes back, Prompts is for every signed-in person, the empty New Chat box is two lines tall, and the Add context window has no title
decisions: [dec.2026-12-01.a-model-choice-comes-back-under-the-box, dec.2026-12-01.the-model-choice-is-kept-in-the-browser-and-falls-back-to-auto, dec.2026-12-01.prompts-are-for-every-signed-in-person, dec.2026-12-01.the-new-chat-box-opens-two-lines-tall, dec.2026-12-01.the-docked-line-drops-add-context, dec.2026-12-01.a-connected-drive-offers-recent-files-and-browse, dec.2026-12-01.the-create-section-comes-back, dec.2026-12-01.an-open-page-keeps-its-model-list-until-it-reloads]
added: [chat-thread.pick-a-model, chat-thread.pick-a-model.r.the-model-button-sits-under-the-box-for-everyone, chat-thread.pick-a-model.r.the-menu-lists-auto-then-the-enabled-models, chat-thread.pick-a-model.r.auto-sends-no-model-and-a-pick-goes-with-every-message, chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser, chat-thread.pick-a-model.r.no-models-hides-the-button, chat-thread.attach-context.r.the-new-chat-box-opens-two-lines-tall, chat-thread.use-the-prompt-library.r.every-signed-in-person-has-the-library, screen.composer.model-chooser, screen.composer.model-choice, feat.chat-composer.scope.model-picker, chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse, chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section, screen.composer.drive-row, screen.composer.drive-recent-file, screen.composer.drive-browse]
changed: [chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves, chat-thread.use-the-prompt-library, chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers, screen.composer.box, screen.composer.source-window, screen.composer.save-as-prompt, screen.composer.prompt-row, screen.composer.prompt-save, screen.composer.prompt-share, screen.composer.prompt-people, screen.composer.prompt-delete, screen.composer.dictate, feat.chat-composer.scope.one-bar, chat-thread.attach-context, screen.composer.create-document, screen.composer.create-presentation, screen.composer.create-sheet, screen.composer.create-app, screen.composer.create-routine, feat.chat-composer.scope.cloud-pickers-in-detail, feat.chat-composer.scope.create-targets, feat.chat-ask.scope.create-targets]
removed: []
```

The rows are on their pages. Proof rows for the added and changed rules are in proofs.md.
