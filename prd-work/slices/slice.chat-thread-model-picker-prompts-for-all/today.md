---
slice: slice.chat-thread-model-picker-prompts-for-all
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1562-book
made_at: 2026-12-01T12:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: the model button under the New Chat box, Prompts for every signed-in person, a two-line New Chat box, and no title on the Add context window

Read in the worktree of branch lb-1562-model-picker-prompts-all (from origin/main f6c6b62c6) on 2026-12-01, while the LB-1562 build was
under way in the same folder: the app and backend files below already hold that build's uncommitted changes. On origin/main the library
was the legal side's only (`isLegalUser(me)` in usePromptAccess.ts, and each LB \| Prompt automation refused a caller off the legal side),
there was no model button, the empty New Chat box was one line (91 pixels) and the Add context window drew a visible title.

## 1. The ask
> I also want a model selector which was present earlier to be in the design

> I have support for prompts and model selector at the bottom why are they missing I want them please implement quickly

> currently the size of the input box, height of the input box seems to be different from the cloud artifact. Match the height exactly to the cloud artifact and if needed update the PRD I think it is 113 pixel in prototype while it is just 91 in our case so please make it same as the prototype

> Why do we have an add context header here that is not even present in prototype? Also, fix this

(Harshal Kotti, in chat, 1 Dec 2026, Atlas LB-1562.) Asked how to build the model selector he chose "Build it working: picker under the
box like the prototype (Auto + tenant's enabled models), and the choice is sent with each message"; asked whether Prompts stays
legal-only he chose "Everyone". Every answer is a row of prd-work/pm/answers.md, and the book change is
chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all.

| gap id | kind | book id | code does |
|---|---|---|---|
| n/a: from a request | n/a | n/a | n/a |

Seeds given to find_touched.py: chat-thread.pick-a-model, chat-thread.use-the-prompt-library.r.every-signed-in-person-has-the-library, chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers, chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves, chat-thread.attach-context.r.the-new-chat-box-opens-two-lines-tall.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread | part-1-chat/chat-thread/00-about.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-thread.attach-context | part-1-chat/chat-thread/attach-context.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | part-1-chat/chat-thread/attach-context.md | changes | the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.03, t.08, t.11 |
| chat-thread.attach-context.r.the-new-chat-box-opens-two-lines-tall | part-1-chat/chat-thread/attach-context.md | changes | the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.06 |
| chat-thread.attach-context.x.the-bar-docks-once-a-conversation-starts | part-1-chat/chat-thread/attach-context.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-thread.c.runs-a-flow | part-1-chat/chat-thread/00-about.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| chat-thread.c.there-is-something-to-send | part-1-chat/chat-thread/00-about.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| chat-thread.history.none | part-1-chat/chat-thread/00-about.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-thread.keep.until-the-page-reloads | part-1-chat/chat-thread/00-about.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-thread.l.draft | part-1-chat/chat-thread/00-about.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| chat-thread.l.playbook | part-1-chat/chat-thread/00-about.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| chat-thread.pick-a-model | part-1-chat/chat-thread/pick-a-model.md | changes | the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.03 |
| chat-thread.pick-a-model.k.copy | part-1-chat/chat-thread/pick-a-model.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-thread.pick-a-model.k.deleted-link | part-1-chat/chat-thread/pick-a-model.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-thread.pick-a-model.k.empty-input | part-1-chat/chat-thread/pick-a-model.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-thread.pick-a-model.k.outside | part-1-chat/chat-thread/pick-a-model.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-thread.pick-a-model.k.same-time | part-1-chat/chat-thread/pick-a-model.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-thread.pick-a-model.k.server-check | part-1-chat/chat-thread/pick-a-model.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-thread.pick-a-model.k.time | part-1-chat/chat-thread/pick-a-model.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-thread.pick-a-model.k.who-may | part-1-chat/chat-thread/pick-a-model.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-thread.pick-a-model.r.auto-sends-no-model-and-a-pick-goes-with-every-message | part-1-chat/chat-thread/pick-a-model.md | changes | the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.03 |
| chat-thread.pick-a-model.r.no-models-hides-the-button | part-1-chat/chat-thread/pick-a-model.md | changes | the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.04 |
| chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser | part-1-chat/chat-thread/pick-a-model.md | changes | the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.05, t.12 |
| chat-thread.pick-a-model.r.the-menu-lists-auto-then-the-enabled-models | part-1-chat/chat-thread/pick-a-model.md | changes | the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.04 |
| chat-thread.pick-a-model.r.the-model-button-sits-under-the-box-for-everyone | part-1-chat/chat-thread/pick-a-model.md | changes | the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.08 |
| chat-thread.pick-a-model.t.auto | part-1-chat/chat-thread/pick-a-model.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-thread.pick-a-model.t.model-name | part-1-chat/chat-thread/pick-a-model.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-thread.pick-a-model~chat-turn.s.running | part-1-chat/chat-thread/pick-a-model.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-thread.reach.running-turn | part-1-chat/chat-thread/00-about.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-thread.remove | part-1-chat/chat-thread/remove.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| chat-thread.remove~chat-turn.l.artifact-thread | part-1-chat/chat-thread/remove.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| chat-thread.remove~legal-review-chat.l.chat-thread | part-1-chat/chat-thread/remove.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| chat-thread.remove~legal-template.l.conversation | part-1-chat/chat-thread/remove.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| chat-thread.template-thread | part-1-chat/chat-thread/template-thread.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| chat-thread.template-thread~legal-template.l.conversation | part-1-chat/chat-thread/template-thread.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| chat-thread.use-the-prompt-library | part-1-chat/chat-thread/use-the-prompt-library.md | changes | the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.01 |
| chat-thread.use-the-prompt-library.k.server-check | part-1-chat/chat-thread/use-the-prompt-library.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-thread.use-the-prompt-library.k.who-may | part-1-chat/chat-thread/use-the-prompt-library.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers | part-1-chat/chat-thread/use-the-prompt-library.md | changes | the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.02 |
| chat-thread.use-the-prompt-library.r.every-signed-in-person-has-the-library | part-1-chat/chat-thread/use-the-prompt-library.md | changes | the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.01, t.02 |
| chat-thread.use-the-prompt-library.x.a-juniors-copy-becomes-the-firms-prompt | part-1-chat/chat-thread/use-the-prompt-library.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-thread.use-the-prompt-library.x.a-requester-saves-and-uses-a-prompt | part-1-chat/chat-thread/use-the-prompt-library.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| chat-turn.l.artifact-thread | part-1-chat/chat-turn/00-about.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| chat-turn.s.running | part-1-chat/chat-turn/00-about.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| dec.2026-12-01.a-model-choice-comes-back-under-the-box | decisions/dec.2026-12-01.a-model-choice-comes-back-under-the-box.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| dec.2026-12-01.prompts-are-for-every-signed-in-person | decisions/dec.2026-12-01.prompts-are-for-every-signed-in-person.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| dec.2026-12-01.the-new-chat-box-opens-two-lines-tall | decisions/dec.2026-12-01.the-new-chat-box-opens-two-lines-tall.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| legal-review-chat.l.chat-thread | part-10-review-tables/legal-review-chat/00-about.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| legal-template.clone | part-3-templates/legal-template/clone.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| legal-template.clone~legal-template.l.conversation | part-3-templates/legal-template/clone.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| legal-template.delete | part-3-templates/legal-template/delete.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| legal-template.delete~legal-template.l.conversation | part-3-templates/legal-template/delete.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| legal-template.extract-build-and-reply | part-3-templates/legal-template/extract-build-and-reply.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| legal-template.extract-build-and-reply~legal-template.l.conversation | part-3-templates/legal-template/extract-build-and-reply.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| legal-template.l.conversation | part-3-templates/legal-template/00-about.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| legal-template.start-describing | part-3-templates/legal-template/start-describing.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| legal-template.start-describing~legal-template.l.conversation | part-3-templates/legal-template/start-describing.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| legal-template.upload-build-and-reply | part-3-templates/legal-template/upload-build-and-reply.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| legal-template.upload-build-and-reply~legal-template.l.conversation | part-3-templates/legal-template/upload-build-and-reply.md | not touched | reached through the chat-thread thing seed; this slice changes no link, condition or conversation write | n/a: no code of it changes |
| q.chat-composer-a-shared-name-clashes-with-the-house-prompt | part-1-chat/feature-chat-composer.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| q.chat-composer-bar-labels | part-1-chat/feature-chat-composer.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| q.chat-composer-dictate-and-model-picker | part-1-chat/feature-chat-composer.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| q.chat-composer-home-box-two-lines-tall | part-1-chat/feature-chat-composer.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| q.chat-composer-model-picker-comes-back | part-1-chat/feature-chat-composer.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| q.chat-composer-prompts-for-every-signed-in-person | part-1-chat/feature-chat-composer.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| q.chat-composer-replaces-the-model-picker-and-apps | part-1-chat/feature-chat-composer.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| q.chat-composer-save-as-prompt-button | part-1-chat/feature-chat-composer.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| q.chat-composer-who-may-replace-a-house-prompt-for-everyone | part-1-chat/feature-chat-composer.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| screen.composer.box | screens/part-1-chat.md | changes | the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.06 |
| chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse | part-1-chat/chat-thread/attach-context.md | changes | added by reader: the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.09 |
| chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section | part-1-chat/chat-thread/attach-context.md | changes | added by reader: the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.10 |
| chat-thread.attach-context | part-1-chat/chat-thread/attach-context.md | changes | the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.09, t.10 |
| screen.composer.drive-row | screens/part-1-chat.md | changes | added by reader: the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.09 |
| screen.composer.drive-recent-file | screens/part-1-chat.md | changes | added by reader: the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.09 |
| screen.composer.drive-browse | screens/part-1-chat.md | changes | added by reader: the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.09 |
| screen.composer.create-document | screens/part-1-chat.md | changes | added by reader: the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.10 |
| screen.composer.create-presentation | screens/part-1-chat.md | changes | added by reader: the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.10 |
| screen.composer.create-sheet | screens/part-1-chat.md | changes | added by reader: the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.10 |
| screen.composer.create-app | screens/part-1-chat.md | changes | added by reader: the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.10 |
| screen.composer.create-routine | screens/part-1-chat.md | changes | added by reader: the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.10 |
| chat-thread.tag-in-an-ask.r.add-context-opens-the-add-context-window | part-1-chat/chat-thread/tag-in-an-ask.md | changes | added by reader: its sentence is kept, but its proof row reads the Add context window, whose title goes (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all) | t.07 |
| screen.composer.model-choice | screens/part-1-chat.md | changes | the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.04 |
| screen.composer.model-chooser | screens/part-1-chat.md | changes | the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.08 |
| screen.composer.prompts | screens/part-1-chat.md | reads | the change depends on it: it names or frames a changed row | n/a: read only |
| screen.composer.save-as-prompt | screens/part-1-chat.md | changes | the book row says the new thing (chg.2026-12-01.lb-1562-model-picker-and-prompts-for-all); the code must follow it | t.01 |
| screen.composer.source-window | screens/part-1-chat.md | changes | added by reader: the window's top row is the search and the close, with no visible title | t.07 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | yes | reached by find_touched through the chat-thread thing (template conversation and intake links); nothing in it reads the model, the prompt library or the box height |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | yes | reached by find_touched through the chat-thread thing (template conversation and intake links); nothing in it reads the model, the prompt library or the box height |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | yes | reached by find_touched through the chat-thread thing (template conversation and intake links); nothing in it reads the model, the prompt library or the box height |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json | 55 | 55 | yes | reached by find_touched through the chat-thread thing (template conversation and intake links); nothing in it reads the model, the prompt library or the box height |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | yes | reached by find_touched through the chat-thread thing (template conversation and intake links); nothing in it reads the model, the prompt library or the box height |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | yes | reached by find_touched through the chat-thread thing (template conversation and intake links); nothing in it reads the model, the prompt library or the box height |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | yes | reached by find_touched through the chat-thread thing (template conversation and intake links); nothing in it reads the model, the prompt library or the box height |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | yes | reached by find_touched through the chat-thread thing (template conversation and intake links); nothing in it reads the model, the prompt library or the box height |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | yes | reached by find_touched through the chat-thread thing (template conversation and intake links); nothing in it reads the model, the prompt library or the box height |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | yes | reached by find_touched through the chat-thread thing (template conversation and intake links); nothing in it reads the model, the prompt library or the box height |
| fe:clavia/intake/requestFormTemplates.ts | n/a | n/a | yes | reached by find_touched through the chat-thread thing (template conversation and intake links); nothing in it reads the model, the prompt library or the box height |
| fe:data/automationTypes.ts | n/a | n/a | yes | reached by find_touched through the chat-thread thing (template conversation and intake links); nothing in it reads the model, the prompt library or the box height |
| fe:data/bindings.ts | n/a | n/a | yes | reached by find_touched through the chat-thread thing (template conversation and intake links); nothing in it reads the model, the prompt library or the box height |
| fe:data/intakeActions.ts | n/a | n/a | yes | reached by find_touched through the chat-thread thing (template conversation and intake links); nothing in it reads the model, the prompt library or the box height |
| fe:clavia/chat/prompts/usePromptAccess.ts | n/a | n/a | yes | added by reader: who sees Prompts, Save as prompt and the save offer |
| be:docs/features/chat-input/automations/prompt-list.ts | n/a | n/a | yes | added by reader: the LB \| Prompt List gate, the source of the deployed automation |
| be:docs/features/chat-input/automations/prompt-save.ts | n/a | n/a | yes | added by reader: the LB \| Prompt Save gate |
| fe:clavia/chat/Composer.tsx | n/a | n/a | yes | added by reader: the box, its bar, the model pick and the send |
| fe:clavia/chat/CopilotDock.tsx | n/a | n/a | yes | added by reader: New Chat's box turns the model picker on |
| fe:data/chatModels.ts | n/a | n/a | yes | added by reader: reads the enabled model ids and their rows |
| fe:data/modelPick.ts | n/a | n/a | yes | added by reader: the browser key, the fallback to Auto, what a send carries |
| fe:clavia/chat/chat-input.css | n/a | n/a | yes | added by reader: the New Chat box's two-line floor |
| fe:clavia/chat/SourcePicker.tsx | n/a | n/a | yes | added by reader: the Add context window's top row and its screen-reader name |
| fe:clavia/chat/DriveSubmenu.tsx | n/a | n/a | yes | added by reader: a connected drive's submenu, its recent files and Browse |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Prompts, Save as prompt and the save offer show for any signed-in person; only a NOT_ALLOWED from the server list still hides them. | chat-thread.use-the-prompt-library.r.every-signed-in-person-has-the-library | fe:clavia/chat/prompts/usePromptAccess.ts "allowed: !me.loading && !!me.userId && !refused" | yes |
| t.02 | The prompt automations refuse only a caller who is not signed in; side and role no longer gate. | chat-thread.use-the-prompt-library.r.every-signed-in-person-has-the-library | be:docs/features/chat-input/automations/prompt-list.ts "if (!signedIn) return fail('NOT_ALLOWED', gateError)" | yes |
| t.03 | A send carries the picked model's id, and nothing (null) for Auto, only where the picker is shown. | chat-thread.pick-a-model.r.auto-sends-no-model-and-a-pick-goes-with-every-message | fe:clavia/chat/Composer.tsx "modelId: modelIdForSend(models.pick) ?? null" | yes |
| t.04 | The menu's models are the global config's enabled model ids, read as rows of ai_agent_llm_model; a failed read offers none. | chat-thread.pick-a-model.r.the-menu-lists-auto-then-the-enabled-models | fe:data/chatModels.ts "const ids = config.data?.[0]?.copilot?.shared?.modelSelector?.enabledModelIds" | yes |
| t.05 | The pick is kept in the browser under one key per signed-in user, and a kept model no longer enabled resolves to Auto. | chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser | fe:data/modelPick.ts "return `lb.chat.model.${userId}`" | yes |
| t.12 | A kept pick is cleared only once a list that was read does not hold it; a list still loading or a failed read clears nothing. | chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser | fe:data/modelPick.ts "return !!stored && stored !== AUTO && !o.loading && !o.failed && !enabledIds.includes(stored)" | yes |
| t.06 | New Chat's box gives its text area a 52 pixel floor, two 22 pixel lines and 4 pixels under. | chat-thread.attach-context.r.the-new-chat-box-opens-two-lines-tall | fe:clavia/chat/chat-input.css "min-height: 52px;" | yes |
| t.07 | The Add context window keeps its name for screen readers only and shows no title. | screen.composer.source-window | fe:clavia/chat/SourcePicker.tsx "const SOURCE_WINDOW_TITLE = 'Add context'" | yes |
| t.08 | New Chat's box, the greeting one and the docked one, turns the model picker on; other boxes do not. | chat-thread.pick-a-model.r.the-model-button-sits-under-the-box-for-everyone | fe:clavia/chat/CopilotDock.tsx "the home's and the docked one's, carries the model picker" | yes |
| t.09 | In New Chat a connected drive's row opens a submenu of its newest files, a line, and Browse, which opens the drive's picker. | chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse | fe:clavia/chat/DriveSubmenu.tsx "import { DRIVE_SUB_TEXT, closesSub, recentHasHead, recentView }" | yes |
| t.10 | In New Chat the Add menu ends with Create rows, each adding its New chip to the box. | chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section | fe:clavia/chat/Composer.tsx "the prototype's Create rows, New Chat only" | yes |
| t.11 | On New Chat's docked box, Add and Improve Prompt stand on the row under the box, and Tag is reached by typing @. | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | fe:clavia/chat/Composer.tsx "const dockRow = cp && mini && modelPicker" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths for chat-thread (none); grep of the model pick and the prompt rows for ids kept inside JSON | 0 |
| used-by | grep for usePromptAccess, useChatModels and modelIdForSend across app/src | 0 |
| history | the slice writes no history row; grep for activity or audit writes in the prompt automations | 0 |
| timer | grep for a timer or a schedule reading prompts or the model pick | 0 |
| shared-code | the shared caller gate of every LB \| Prompt automation (one helper block, copied into each) | 0 |
| copy | a copy of a house prompt is the only copy, and it is the existing rule; nothing copies the model pick | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: no hidden link is found.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

None in this worktree: every claim agrees with the book as changed on 2026-12-01. On origin/main the code still gates the library to the
legal side, has no model button, a one-line New Chat box and a visible Add context title; this slice ships the build that closes that.

## 7. Already true?
Answer: part
- In this worktree the LB-1562 build already does t.01 to t.08, but it is not merged, the prompt automations' copies on QA
are not yet redeployed with the new gate (t.02 reads the source in backend/docs), and the rows have no agreed proof yet. The slice
goes on to build, deploy and prove them.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Redeploy the five LB \| Prompt automations (List, Save, Pin, Delete, Offer) on QA from backend/docs, so the server stops refusing people off the legal side; until then the screen shows Prompts and the first List hides it again. | no | t.02 |
