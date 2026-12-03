---
slice: slice.lb-1994-edit-with-chat-opens-the-pressed-template
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1994
made_at: 2026-12-02T18:30:00Z
status: draft
slice_kind: bug
skill_version: git:082da3a2b files:d57ff6c2
---

# Today: Edit with Chat on one of a chat's templates shows another template beside the chat

The code was read on origin/main a81ef8405.

## 1. The ask
> A chat that built two templates (Upload with two files) is kept by both. Open the first template, press Edit with Chat: the route is /chat/tpl-ses-edit-<firstKey>, but the panel shows the OTHER template. (Atlas LB-1994)

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside, canvas.open-template.r.a-template-opens-beside-the-conversation.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas | part-1-chat/canvas/00-about.md | not touched | named by a seed rule; nothing about it changes when replayed cards stop switching the panel | n/a: not touched |
| canvas.f.id | part-1-chat/canvas/00-about.md | reads | the canvas holds the template's key; unchanged | t.05 |
| canvas.f.kind | part-1-chat/canvas/00-about.md | reads | the canvas holds kind Template; unchanged | t.05 |
| canvas.f.route | part-1-chat/canvas/00-about.md | reads | the canvas records the conversation's page; unchanged | t.05 |
| canvas.open-template | part-1-chat/canvas/open-template.md | reads | the action every opening goes through; unchanged | t.05 |
| canvas.open-template.r.a-template-opens-beside-the-conversation | part-1-chat/canvas/open-template.md | reads | seed; what opening a template beside the chat does (kind Template, its key, the conversation's page) is right today and does not change | t.03, t.05 |
| canvas.open-template.t.card | part-1-chat/canvas/open-template.md | not touched | named by a seed rule; nothing about it changes when replayed cards stop switching the panel | n/a: not touched |
| canvas.open-template.x.a-card-opens-the-template-beside | part-1-chat/canvas/open-template.md | not touched | named by a seed rule; nothing about it changes when replayed cards stop switching the panel | n/a: not touched |
| canvas.open-template.x.a-second-card-replaces-the-first | part-1-chat/canvas/open-template.md | not touched | named by a seed rule; nothing about it changes when replayed cards stop switching the panel | n/a: not touched |
| canvas.open-template~canvas.l.template | part-1-chat/canvas/open-template.md | not touched | named by a seed rule; nothing about it changes when replayed cards stop switching the panel | n/a: not touched |
| canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card | part-1-chat/canvas/00-about.md | not touched | named by a seed rule; nothing about it changes when replayed cards stop switching the panel | n/a: not touched |
| canvas.s.beside | part-1-chat/canvas/00-about.md | not touched | named by a seed rule; nothing about it changes when replayed cards stop switching the panel | n/a: not touched |
| chat-thread | part-1-chat/chat-thread/00-about.md | not touched | named by a seed rule; nothing about it changes when replayed cards stop switching the panel | n/a: not touched |
| chat-thread.f.id | part-1-chat/chat-thread/00-about.md | reads | the chat id the route carries in ?case; unchanged | t.04 |
| chat-thread.template-thread | part-1-chat/chat-thread/template-thread.md | reads | the action Edit with Chat runs; its rule is the one this slice fixes | t.04 |
| chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside | part-1-chat/chat-thread/template-thread.md | changes | seed; the rule is decided and kept word for word; the code must follow it: the pressed template stays beside the chat; why: d.01 | t.01, t.02 |
| chat-thread.template-thread.t.edit-with-chat | part-1-chat/chat-thread/template-thread.md | reads | the button's words; unchanged | t.04 |
| chat-thread.template-thread.x.a-reply-still-running-goes-on | part-1-chat/chat-thread/template-thread.md | not touched | named by a seed rule; nothing about it changes when replayed cards stop switching the panel | n/a: not touched |
| chat-thread.template-thread.x.one-chat-three-templates | part-1-chat/chat-thread/template-thread.md | reads | the example the fix must meet: Edit with Chat on DPA (EU) opens DPA (EU), not another template the chat made | t.02 |
| chat-thread.template-thread.x.the-kept-chat-opens-for-an-editor-too | part-1-chat/chat-thread/template-thread.md | not touched | named by a seed rule; nothing about it changes when replayed cards stop switching the panel | n/a: not touched |
| chat-thread.template-thread~chat-turn.s.running | part-1-chat/chat-thread/template-thread.md | not touched | named by a seed rule; nothing about it changes when replayed cards stop switching the panel | n/a: not touched |
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | not touched | named by a seed rule; nothing about it changes when replayed cards stop switching the panel | n/a: not touched |
| legal-template.f.conversation | part-3-templates/legal-template/00-about.md | reads | the chat id each template keeps; several templates can keep one chat, which is how the bug arises | t.04 |
| legal-template.f.key | part-3-templates/legal-template/00-about.md | reads | the key the canvas opens a template by; unchanged | t.05 |
| legal-template.l.conversation | part-3-templates/legal-template/00-about.md | reads | the link from a template to its chat; unchanged | t.04 |
| legal-template.r.list-share-and-chat-share-are-one-list | part-3-templates/legal-template/00-about.md | not touched | named by a seed rule; nothing about it changes when replayed cards stop switching the panel | n/a: not touched |
| chat-thread.template-thread.r.one-chat-for-templates-shared-with-different-people | part-1-chat/chat-thread/template-thread.md | reads | added by reader: the rule that one chat is the conversation of several templates (Upload or Extract made them together); the bug needs that shared chat; its sharing words do not change | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | no | skipped: it names the legal_template table, but reads or writes no chat id and opens nothing beside a chat; the panel switch is in the browser only |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: it names the legal_template table, but reads or writes no chat id and opens nothing beside a chat; the panel switch is in the browser only |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: it names the legal_template table, but reads or writes no chat id and opens nothing beside a chat; the panel switch is in the browser only |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json | 55 | 55 | no | skipped: it names the legal_template table, but reads or writes no chat id and opens nothing beside a chat; the panel switch is in the browser only |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | no | skipped: it names the legal_template table, but reads or writes no chat id and opens nothing beside a chat; the panel switch is in the browser only |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: it names the legal_template table, but reads or writes no chat id and opens nothing beside a chat; the panel switch is in the browser only |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: it names the legal_template table, but reads or writes no chat id and opens nothing beside a chat; the panel switch is in the browser only |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: it names the legal_template table, but reads or writes no chat id and opens nothing beside a chat; the panel switch is in the browser only |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | no | skipped: it names the legal_template table, but reads or writes no chat id and opens nothing beside a chat; the panel switch is in the browser only |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: it names the legal_template table, but reads or writes no chat id and opens nothing beside a chat; the panel switch is in the browser only |
| fe:clavia/intake/requestFormTemplates.ts | n/a | n/a | no | skipped: it names the legal_template table, but reads or writes no chat id and opens nothing beside a chat; the panel switch is in the browser only |
| fe:clavia/templates/chat/serverCards.ts | n/a | n/a | yes | waitingOf names the newest template card of the conversation as `made` |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: it names the legal_template table, but reads or writes no chat id and opens nothing beside a chat; the panel switch is in the browser only |
| fe:data/bindings.ts | n/a | n/a | no | skipped: it names the legal_template table, but reads or writes no chat id and opens nothing beside a chat; the panel switch is in the browser only |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: it names the legal_template table, but reads or writes no chat id and opens nothing beside a chat; the panel switch is in the browser only |
| fe:clavia/templates/chat/TemplateServerThread.tsx | n/a | n/a | yes | added by reader: opens the route's template beside the chat, then each read's newest template card |
| fe:clavia/templates/chat/EditWithChatButton.tsx | n/a | n/a | yes | added by reader: Edit with Chat goes to /chat/tpl-ses-edit-<key>?case=<the kept chat> |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A chat opened by Edit with Chat puts the route's template beside it first. | chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside | fe:clavia/templates/chat/TemplateServerThread.tsx "if (editKey) openBeside(editKey)" | yes |
| t.02 | Then each read of the conversation (on open, and each time a reply ends) takes the newest template card of the chat's history as the template made and opens it beside the chat, in an Edit with Chat chat too. A chat kept by several templates so swaps the pressed template for the last one it built. Joined from the three quotes. | chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside | fe:clavia/templates/chat/serverCards.ts "made: made[made.length - 1]" · fe:clavia/templates/chat/TemplateServerThread.tsx "if (madeKey) onMade(madeKey)" · fe:clavia/templates/chat/TemplateServerThread.tsx "firstKey={navKey} onChat={onChat} onMade={openBeside}" | no |
| t.03 | Opening beside the chat skips only the key that is already there, so another key always replaces it. | canvas.open-template.r.a-template-opens-beside-the-conversation | fe:clavia/templates/chat/TemplateServerThread.tsx "if (!key \|\| besideKey.current === key) return" | yes |
| t.04 | Edit with Chat on a server template goes to the template's edit route with the chat it keeps in `?case`, so two templates that keep one chat open the same conversation. | chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside | fe:clavia/templates/chat/EditWithChatButton.tsx "? navigate(`/chat/${editServerChatId(t.serverKey)}" | yes |
| t.05 | A template opens in the canvas as kind Template by its key, recorded against the conversation's page. | canvas.open-template.r.a-template-opens-beside-the-conversation | fe:clavia/templates/chat/TemplateServerThread.tsx "openArtifact(templateArtifact(key), { route: pathname })" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the template cards name their template by `pageInputs.templateKey` inside each chat message; touched.json lists no json path; the bug is the browser reading those keys back | 0 |
| used-by | grep app/src for onMade and openBeside: only TemplateServerThread | 0 |
| history | the chat's own messages are the history the screen reads back; no history row is written | 0 |
| timer | no timer opens a template beside a chat; the reads repeat only while a reply runs (readAgainIn) | 0 |
| shared-code | the artifact store (openArtifact) is shared by every canvas; only this screen calls it for server templates | 0 |
| copy | none: the panel's template is not kept anywhere but the artifact store in the browser | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside | when the chat is the conversation of several templates, it is the pressed one that opens beside it | the newest template the chat's history names replaces the pressed one | wrong-fact |

## 7. Already true?
Answer: part
- t.01: the pressed template opens first. t.02: the history's newest template then replaces it.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | A flow chat (Upload, Extract, Describe) reopened from History opens the newest template its cards made (LB-1679). Only Edit with Chat is in this bug; that behaviour is kept. | no | t.02 |
