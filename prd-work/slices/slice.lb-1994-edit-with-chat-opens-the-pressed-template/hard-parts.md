---
id: hard-parts.slice.lb-1994-edit-with-chat-opens-the-pressed-template
kind: hard-parts
slice: slice.lb-1994-edit-with-chat-opens-the-pressed-template
change: chg.2026-12-02.lb-1994-edit-with-chat-opens-the-pressed-template
status: done
skill_version: git:082da3a2b files:d57ff6c2
---
<!-- TEMPLATE for <book>-work/slices/slice.lb-1994-edit-with-chat-opens-the-pressed-template/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.lb-1994-edit-with-chat-opens-the-pressed-template

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 0 |
| code | the code of the touched actions, at the newest version | finders/code.md | 8 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.history-cards-replace-pressed-template | In `app/src/clavia/templates/chat/TemplateServerThread.tsx` the first read of an Edit with Chat chat sends the newest template card of the chat's history to onMade ("if (madeKey) onMade(madeKey)", the reach.json pattern row), and openBeside skips only the same key, so the pressed template is replaced by the last one the chat built | the route's key and the history's newest key differ, so the only guard never holds; the fix must keep history cards from reaching onMade in an edit chat, not add another same-key guard. Kept: this line must change | code.1 | fe:clavia/templates/chat/TemplateServerThread.tsx "if (madeKey) onMade(madeKey)" · fe:clavia/templates/chat/serverCards.ts "made: made[made.length - 1]" | proof: one chat made two templates, Edit with Chat on the first opens /chat/tpl-ses-edit-firstKey?case=chat and the first template stays beside the chat after every read of the conversation, with no reply sent | kept |
| hp.no-history-in-a-new-chat | A chat with no ?case (Edit with Chat on a template that keeps no chat) gets its id from the copilot status with no remount, so a baseline taken from whatever the first read returns would file the first reply's own template card as history | history exists only for a chat mounted with a chat id (mountedOn); a new chat's cards are all this visit's | code.2 | fe:clavia/templates/chat/TemplateServerThread.tsx "const chatId = real(status) ?? real(mountedOn)" | proof: Edit with Chat on a template with no chat, the first reply makes a template, and that template opens beside the chat | kept |
| hp.empty-first-read | The first read can answer no messages and the code keeps what it had and reads again, so a baseline set on the first read's answer can be empty and the second read then shows every history card as new | the baseline must be the first read that answers messages, or the bug comes back one read later | code.3 | fe:clavia/templates/chat/TemplateServerThread.tsx "if (page.length) setMessages(page)" | proof: an Edit with Chat chat whose first read answers no messages and whose second read answers the history keeps the pressed template beside it | kept |
| hp.first-of-each-reply | The first of a reply's templates needs a baseline per reply, by card id: made is the newest card of the whole conversation, reads repeat while a reply runs, a two-template reply can show its cards in two reads, and the read is a page of the newest 50 messages | newest-not-in-history opens the reply's last template, first-not-in-history never opens a second reply's template, and a count shifts when the 50-message page slides | code.4 | fe:clavia/templates/chat/serverCards.ts "made: made[made.length - 1]" · fe:data/copilotCase.ts "caseId, limit: PAGE, until" | proof: in an Edit with Chat chat a reply that makes two templates opens the first of them, and a later reply of the same visit that makes another template opens that one | kept |
| hp.running-reply-card | A reply already running when Edit with Chat opens the chat can post its template card before or after the first read, so its card is history or this visit's by timing alone | the decided part-way row says a template that running reply made opens beside the chat, but a card already on the first read would be filed as history | code.5 | fe:clavia/templates/chat/TemplateServerThread.tsx "if (!chatId" · chat-thread.template-thread~chat-turn.s.running | chat-thread.template-thread~chat-turn.s.running; proof: Edit with Chat on a chat whose reply still runs keeps the pressed template beside it while the history is read, and a template that reply makes after the chat opens opens beside it | kept |
| hp.flow-chat-keeps-newest | A flow chat reopened from History (LB-1679) is also mounted with ?case and must still open the newest template it made, while an edit chat reopened from History has the same edit route as Edit with Chat | the branch must be on the route's kind (editKey from tpl-ses-edit), not on ?case and not on where the press came from | code.6 | fe:clavia/templates/chat/TemplateServerThread.dom.test.ts "a flow chat reopened from History sends nothing" · fe:data/chatCase.ts "typeof context.templateKey === 'string'" | proof: a flow chat (tpl-ses-upload) reopened from History with two template cards opens the newest beside it, as the LB-1679 test says, and an edit chat reopened from History opens the template its route names | kept |
| hp.apply-opens-last | Apply on a blanks card with several groups calls onMade once per group, so the last applied template ends beside the chat, while the book opens the first of the templates made | Apply bypasses the read, so filtering the read's cards does not touch it. It is the first-opens-beside rule of every template chat, which slice.lb-2019-template-card-in-the-reply follows: there Apply must open the first template it made, not the last | code.7 | fe:clavia/templates/chat/TemplateServerThread.tsx "if (made?.key) onMade(made.key)" | out of slice: slice.lb-2019-template-card-in-the-reply | kept |
| hp.legal-template-siblings-agree | The 15 file siblings reach.json lists name the legal_template table only: `app/src/clavia/intake/requestFormTemplates.ts`, `app/src/data/automationTypes.ts`, `app/src/data/bindings.ts`, `app/src/data/intakeActions.ts`, `backend/entities/ENTITY_TYPE/legal_template_12.json`, `backend/entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json` (Create Request), `backend/entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json` (Update Draft), `backend/entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json` (Document Add), `backend/entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json` (List Templates), `backend/entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json` (Show Request), `backend/entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json` (Document Add test), `backend/entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json` (Slack Form Submit), `backend/entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json` (Slack Form Step), `backend/entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json` (Slack Form Views), and `app/src/clavia/templates/chat/serverCards.ts` (its read is the subject of hp.history-cards-replace-pressed-template and hp.first-of-each-reply) | the sibling question: the stored value the change rests on, the chat id a template keeps, is not changed, and the fix is only which key the browser opens beside the chat | code.8 | fe:data/automationTypes.ts "DO NOT SEND from the app" | dropped: each still agrees, as none reads or writes the chat id a template keeps and none opens anything beside a chat; the workflows' caseId is an intake request's chat, and the object's fields do not change | dropped |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: no field or table changes, the chat id each template keeps is read as today and only which key the browser opens changes (hp.legal-template-siblings-agree) |
| Scale and read limits | hp.first-of-each-reply |
| Abuse | does not apply: the change only stops the browser opening a template beside a chat; nothing a caller can send to the backend changes |
| Who may do it | does not apply: who may press Edit with Chat or read the chat is unchanged, the same ServerCards effect runs for an editor and a commenter |
| How it reaches people | does not apply: nothing is sent to anyone, the panel switch is local to the browser that opened the chat |
| Links to other things | hp.history-cards-replace-pressed-template, hp.flow-chat-keeps-newest, hp.legal-template-siblings-agree |
| History that must survive a delete | does not apply: nothing is deleted and no history row is written, the chat messages are only read back |
| People part way through | hp.running-reply-card |
| Different behaviour per kind | hp.flow-chat-keeps-newest, hp.apply-opens-last |
| Two things at the same time | hp.running-reply-card, hp.empty-first-read |
| A trigger or timer that runs twice | hp.first-of-each-reply, hp.empty-first-read |
| Old data and the move to the new rule | hp.history-cards-replace-pressed-template, hp.no-history-in-a-new-chat |
