---
slice: slice.chat-thread-use-the-prompt-library
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-use-the-prompt-library
made_at: 2026-11-30T13:23:34Z
status: draft
slice_kind: feature
book_change: chg.2026-11-29.split-compose-an-ask
---

# Today: the prompt library: use, keep, share and delete a prompt, Save as prompt, and the save offer

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:chat-thread.use-the-prompt-library | missing-action | chat-thread.use-the-prompt-library | When the row was found, no prompt library existed. LB-1434 (#1042) built it on the LB Prompt automations, and LB-1562 (this branch) redraws Save as prompt, the prompt window and the Prompts list as the prototype draws them. |
| missing-action:chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy | missing-action | chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy | Built in LB Prompt Save: a house prompt edit saves the person's own copy in its place (t.04). The row's naming half (a blank name after its first sentence) is no longer the book's: r.a-prompt-is-saved-only-with-a-name replaced it (t.13, t.14). |

Tickets LB-1438 and LB-1439 (built in #1042, whose PR said this slice's records were owed) and LB-1562 (this branch). The rows are in the book, decided (chg.2026-11-29.split-compose-an-ask moved them out of chat-thread.compose-an-ask; chg.2026-11-30.lb-1562-chat-input added r.save-as-prompt-shows-once-the-box-holds-enough-words, r.a-prompt-is-saved-only-with-a-name, r.the-prompt-window-turns-over-for-sharing and r.each-prompt-change-says-so-in-a-toast). This record is written after the build, so "what the code does now" is the code on branch lb-1562-behave-rebased.

Seeds given to find_touched.py: chat-thread.use-the-prompt-library (the gap rows' book_id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread | part-1-chat/chat-thread/00-about.md | reads | thing of the seed action | t.01 |
| chat-thread.c.runs-a-flow | part-1-chat/chat-thread/00-about.md | not touched | row of chat-thread | n/a: which flow a conversation runs does not change the prompt library |
| chat-thread.c.there-is-something-to-send | part-1-chat/chat-thread/00-about.md | not touched | row of chat-thread | n/a: using a prompt only fills the box; sending is chat-thread.ask |
| chat-thread.history.none | part-1-chat/chat-thread/00-about.md | reads | history rule of chat-thread; the library writes no chat history row | t.20 |
| chat-thread.keep.until-the-page-reloads | part-1-chat/chat-thread/00-about.md | not touched | keep rule of chat-thread | n/a: a prompt is its own record, not part of the unsent box |
| chat-thread.l.draft | part-1-chat/chat-thread/00-about.md | not touched | row of chat-thread | n/a: the intake draft store is not read or written by the library |
| chat-thread.l.playbook | part-1-chat/chat-thread/00-about.md | not touched | row of chat-thread | n/a: the playbook a conversation is about is not read by the library |
| chat-thread.reach.running-turn | part-1-chat/chat-thread/00-about.md | not touched | row of chat-thread | n/a: covered by the seed action part-way row (t.09); nothing here reaches a turn |
| chat-thread.remove | part-1-chat/chat-thread/remove.md | not touched | changes a link to chat-thread | n/a: a link, ripple or action on another thing that points at a conversation; the prompt library neither reads nor changes it |
| chat-thread.remove~chat-turn.l.artifact-thread | part-1-chat/chat-thread/remove.md | not touched | ripple on a link to chat-thread | n/a: a link, ripple or action on another thing that points at a conversation; the prompt library neither reads nor changes it |
| chat-thread.remove~legal-review-chat.l.chat-thread | part-1-chat/chat-thread/remove.md | not touched | ripple on a link to chat-thread | n/a: a link, ripple or action on another thing that points at a conversation; the prompt library neither reads nor changes it |
| chat-thread.remove~legal-template.l.conversation | part-1-chat/chat-thread/remove.md | not touched | ripple on a link to chat-thread | n/a: a link, ripple or action on another thing that points at a conversation; the prompt library neither reads nor changes it |
| chat-thread.template-thread | part-1-chat/chat-thread/template-thread.md | not touched | changes a link to chat-thread | n/a: a link, ripple or action on another thing that points at a conversation; the prompt library neither reads nor changes it |
| chat-thread.template-thread~legal-template.l.conversation | part-1-chat/chat-thread/template-thread.md | not touched | ripple on a link to chat-thread | n/a: a link, ripple or action on another thing that points at a conversation; the prompt library neither reads nor changes it |
| chat-thread.use-the-prompt-library | part-1-chat/chat-thread/use-the-prompt-library.md | changes | the seed action; nothing of it was built when the gap row was found, and LB-1434/LB-1562 built it | t.01 |
| chat-thread.use-the-prompt-library.k.changed-while-open | part-1-chat/chat-thread/use-the-prompt-library.md | reads | case row; the n/a reason says nothing is stored, but Save now refuses a stale edit | t.18 |
| chat-thread.use-the-prompt-library.k.confirm-first | part-1-chat/chat-thread/use-the-prompt-library.md | reads | case row; its rule is the delete card | t.07 |
| chat-thread.use-the-prompt-library.k.copy | part-1-chat/chat-thread/use-the-prompt-library.md | reads | case row; its rule is the house copy | t.04 |
| chat-thread.use-the-prompt-library.k.deleted-link | part-1-chat/chat-thread/use-the-prompt-library.md | reads | case row; its rule is what a reader could not reach | t.11 |
| chat-thread.use-the-prompt-library.k.empty-input | part-1-chat/chat-thread/use-the-prompt-library.md | reads | case row; its rule is the name gate | t.13 |
| chat-thread.use-the-prompt-library.k.outside | part-1-chat/chat-thread/use-the-prompt-library.md | not touched | case row | n/a: nothing leaves the workspace; no prompt link exists for anybody outside the firm |
| chat-thread.use-the-prompt-library.k.outside-must-not-hold | part-1-chat/chat-thread/use-the-prompt-library.md | not touched | case row | n/a: no prompt is sent out of the workspace |
| chat-thread.use-the-prompt-library.k.part-done | part-1-chat/chat-thread/use-the-prompt-library.md | reads | case row; one Save is one write | t.19 |
| chat-thread.use-the-prompt-library.k.same-time | part-1-chat/chat-thread/use-the-prompt-library.md | reads | case row; the n/a reason says nothing is stored, but a prompt record now exists | t.18 |
| chat-thread.use-the-prompt-library.k.server-check | part-1-chat/chat-thread/use-the-prompt-library.md | reads | case row; the n/a reason says no server checks a scope, but every LB Prompt automation does now | t.17 |
| chat-thread.use-the-prompt-library.k.time | part-1-chat/chat-thread/use-the-prompt-library.md | reads | case row; its rule is the save offer | t.09 |
| chat-thread.use-the-prompt-library.k.who-may | part-1-chat/chat-thread/use-the-prompt-library.md | reads | case row of the seed action; who may use the library | t.17 |
| chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name | part-1-chat/chat-thread/use-the-prompt-library.md | changes | rule of the seed action, new on 2026-11-30 (LB-1562) | t.13, t.14 |
| chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers | part-1-chat/chat-thread/use-the-prompt-library.md | changes | rule of the seed action | t.10 |
| chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit | part-1-chat/chat-thread/use-the-prompt-library.md | changes | rule of the seed action | t.05, t.06 |
| chat-thread.use-the-prompt-library.r.a-shared-prompt-says-what-the-reader-could-not-reach | part-1-chat/chat-thread/use-the-prompt-library.md | changes | rule of the seed action | t.11 |
| chat-thread.use-the-prompt-library.r.each-prompt-change-says-so-in-a-toast | part-1-chat/chat-thread/use-the-prompt-library.md | changes | rule of the seed action | t.16 |
| chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy | part-1-chat/chat-thread/use-the-prompt-library.md | changes | rule of the seed action; a gap row of this slice | t.04 |
| chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete | part-1-chat/chat-thread/use-the-prompt-library.md | changes | rule of the seed action | t.07 |
| chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words | part-1-chat/chat-thread/use-the-prompt-library.md | changes | rule of the seed action, new on 2026-11-30 (LB-1562) | t.12 |
| chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing | part-1-chat/chat-thread/use-the-prompt-library.md | changes | rule of the seed action | t.15 |
| chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once | part-1-chat/chat-thread/use-the-prompt-library.md | changes | rule of the seed action | t.08, t.09 |
| chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | part-1-chat/chat-thread/use-the-prompt-library.md | changes | rule of the seed action | t.02, t.03 |
| chat-thread.use-the-prompt-library.t.delete-toast | part-1-chat/chat-thread/use-the-prompt-library.md | reads | screen text of the delete card | t.07 |
| chat-thread.use-the-prompt-library.t.house-delete | part-1-chat/chat-thread/use-the-prompt-library.md | reads | screen text of the delete card | t.07 |
| chat-thread.use-the-prompt-library.t.nobody-yet | part-1-chat/chat-thread/use-the-prompt-library.md | reads | screen text of the people screen | t.15 |
| chat-thread.use-the-prompt-library.t.own-delete | part-1-chat/chat-thread/use-the-prompt-library.md | reads | screen text of the delete card | t.07 |
| chat-thread.use-the-prompt-library.t.toasts | part-1-chat/chat-thread/use-the-prompt-library.md | reads | screen text of the toasts | t.16 |
| chat-thread.use-the-prompt-library.t.who-can-use | part-1-chat/chat-thread/use-the-prompt-library.md | reads | screen text of the share screen | t.15 |
| chat-thread.use-the-prompt-library.t.who-has-access | part-1-chat/chat-thread/use-the-prompt-library.md | reads | screen text of the people screen | t.15 |
| chat-thread.use-the-prompt-library~chat-turn.s.running | part-1-chat/chat-thread/use-the-prompt-library.md | reads | the part-way row of the seed action: a running reply is kept | t.09 |
| chat-turn.l.artifact-thread | part-1-chat/chat-turn/00-about.md | not touched | points at chat-thread | n/a: a link, ripple or action on another thing that points at a conversation; the prompt library neither reads nor changes it |
| chat-turn.s.running | part-1-chat/chat-turn/00-about.md | reads | the part-way state the seed action keeps | t.09 |
| legal-review-chat.l.chat-thread | part-10-review-tables/legal-review-chat/00-about.md | not touched | points at chat-thread | n/a: a link, ripple or action on another thing that points at a conversation; the prompt library neither reads nor changes it |
| legal-template.clone | part-3-templates/legal-template/clone.md | not touched | changes a link to chat-thread | n/a: a link, ripple or action on another thing that points at a conversation; the prompt library neither reads nor changes it |
| legal-template.clone~legal-template.l.conversation | part-3-templates/legal-template/clone.md | not touched | ripple on a link to chat-thread | n/a: a link, ripple or action on another thing that points at a conversation; the prompt library neither reads nor changes it |
| legal-template.delete | part-3-templates/legal-template/delete.md | not touched | changes a link to chat-thread | n/a: a link, ripple or action on another thing that points at a conversation; the prompt library neither reads nor changes it |
| legal-template.delete~legal-template.l.conversation | part-3-templates/legal-template/delete.md | not touched | ripple on a link to chat-thread | n/a: a link, ripple or action on another thing that points at a conversation; the prompt library neither reads nor changes it |
| legal-template.extract-build-and-reply | part-3-templates/legal-template/extract-build-and-reply.md | not touched | changes a link to chat-thread | n/a: a link, ripple or action on another thing that points at a conversation; the prompt library neither reads nor changes it |
| legal-template.extract-build-and-reply~legal-template.l.conversation | part-3-templates/legal-template/extract-build-and-reply.md | not touched | ripple on a link to chat-thread | n/a: a link, ripple or action on another thing that points at a conversation; the prompt library neither reads nor changes it |
| legal-template.l.conversation | part-3-templates/legal-template/00-about.md | not touched | points at chat-thread | n/a: a link, ripple or action on another thing that points at a conversation; the prompt library neither reads nor changes it |
| legal-template.start-describing | part-3-templates/legal-template/start-describing.md | not touched | changes a link to chat-thread | n/a: a link, ripple or action on another thing that points at a conversation; the prompt library neither reads nor changes it |
| legal-template.start-describing~legal-template.l.conversation | part-3-templates/legal-template/start-describing.md | not touched | ripple on a link to chat-thread | n/a: a link, ripple or action on another thing that points at a conversation; the prompt library neither reads nor changes it |
| legal-template.upload-build-and-reply | part-3-templates/legal-template/upload-build-and-reply.md | not touched | changes a link to chat-thread | n/a: a link, ripple or action on another thing that points at a conversation; the prompt library neither reads nor changes it |
| legal-template.upload-build-and-reply~legal-template.l.conversation | part-3-templates/legal-template/upload-build-and-reply.md | not touched | ripple on a link to chat-thread | n/a: a link, ripple or action on another thing that points at a conversation; the prompt library neither reads nor changes it |
| screen.composer.prompt-delete | screens/part-1-chat.md | reads | control of the delete card | t.07 |
| screen.composer.prompt-people | screens/part-1-chat.md | reads | control of the people screen | t.15 |
| screen.composer.prompt-row | screens/part-1-chat.md | reads | control of the library list | t.02, t.03 |
| screen.composer.prompt-save | screens/part-1-chat.md | reads | control of the prompt window | t.13, t.16 |
| screen.composer.prompt-share | screens/part-1-chat.md | reads | control of the prompt window | t.15 |
| screen.composer.prompts | screens/part-1-chat.md | reads | control that starts the seed action | t.02 |
| screen.composer.save-as-prompt | screens/part-1-chat.md | reads | control that opens New prompt from the box | t.12 |

## 3. Code read
The fe code was read on branch lb-1562-behave-rebased (8a8baecff, on origin/main 010d8f8d2). The be files are the automation exports in `backend/docs/features/chat-input/automations/`, as deployed on QA.

| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:docs/features/chat-input/automations/prompt-offer.ts | n/a | n/a | yes | added by reader: LB Prompt Offer: the offer once accepted is retired, a dismiss comes back after three weeks |
| be:docs/features/chat-input/automations/prompt-pin.ts | n/a | n/a | yes | added by reader: LB Prompt Pin: per-person pin state |
| be:docs/features/chat-input/automations/prompt-save.ts | n/a | n/a | yes | added by reader: LB Prompt Save: create, change own, copy a house prompt; refuses a non-owner and a stale edit; names a blank name |
| be:docs/features/chat-input/automations/prompt-list.ts | n/a | n/a | yes | added by reader: LB Prompt List: the legal-side gate, who sees what, a copy replaces its house prompt |
| fe:data/prompts.ts | n/a | n/a | yes | added by reader: the LB Prompt calls: list, save, pin, delete, offer; scopes; delete words; offer thresholds; events |
| fe:clavia/chat/prompts/usePromptFill.ts | n/a | n/a | yes | added by reader: fills the box and selects the first [placeholder] |
| fe:clavia/chat/prompts/sharing.ts | n/a | n/a | yes | added by reader: window titles, scope words, the nobody-yet line and the toasts |
| fe:clavia/chat/prompts/DeletePromptCard.tsx | n/a | n/a | yes | added by reader: the delete card: Cancel focused, no key confirms |
| fe:clavia/chat/prompts/SaveOffer.tsx | n/a | n/a | yes | added by reader: the offer under a sent message, once per session |
| fe:clavia/chat/prompts/savePromptRules.ts | n/a | n/a | yes | added by reader: when Save as prompt shows: 20 characters, not docked, not already a prompt |
| fe:clavia/chat/prompts/SaveAsPrompt.tsx | n/a | n/a | yes | added by reader: the Save as prompt button after Improve Prompt |
| fe:clavia/chat/prompts/PromptEditor.tsx | n/a | n/a | yes | added by reader: the one prompt window: New/Edit prompt, Name gate, Write/Edit with AI, the share and people screens, Escape steps back |
| fe:clavia/chat/prompts/PromptLibrary.tsx | n/a | n/a | yes | added by reader: the Prompts control and its list: pinned above a divider, use, pin, edit, delete, New prompt |
| fe:clavia/chat/Composer.tsx | n/a | n/a | yes | added by reader: mounts Save as prompt (first-turn box only) and the Prompts control, and takes a used prompt into the box |
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | no | skipped: names table legal_template; the prompt library reads and writes no template and calls none of these |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: names table legal_template; the prompt library reads and writes no template and calls none of these |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: names table legal_template; the prompt library reads and writes no template and calls none of these |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | 49 | 49 | no | skipped: names table legal_template; the prompt library reads and writes no template and calls none of these |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | no | skipped: names table legal_template; the prompt library reads and writes no template and calls none of these |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: names table legal_template; the prompt library reads and writes no template and calls none of these |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: names table legal_template; the prompt library reads and writes no template and calls none of these |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: names table legal_template; the prompt library reads and writes no template and calls none of these |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | no | skipped: names table legal_template; the prompt library reads and writes no template and calls none of these |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: names table legal_template; the prompt library reads and writes no template and calls none of these |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names table legal_template; the prompt library reads and writes no template and calls none of these |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names table legal_template; the prompt library reads and writes no template and calls none of these |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names table legal_template; the prompt library reads and writes no template and calls none of these |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The prompt library is built: the chat box mounts a Prompts control whose list comes from LB Prompt List, gated to the legal side. | chat-thread.use-the-prompt-library | fe:clavia/chat/Composer.tsx "<PromptLibrary docked={mini} onUse={takePrompt} />" · be:docs/features/chat-input/automations/prompt-list.ts "The chat prompt library for the caller" | yes |
| t.02 | Using a prompt fills the box with its words, closes the list, and selects the first [placeholder] (the caret goes to the end when there is none). | chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | fe:clavia/chat/prompts/usePromptFill.ts "b.setSelectionRange(at.from, at.to)" · fe:clavia/chat/prompts/PromptLibrary.tsx "if (onUse(p.body) === false) return" | yes |
| t.03 | Pinned prompts sit above a divider; a pin or unpin is stored per person on the server and confirmed with a toast. | chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | fe:clavia/chat/prompts/PromptLibrary.tsx "toast(next ? 'Pinned to the top.' : 'Unpinned.')" · be:docs/features/chat-input/automations/prompt-pin.ts "object_type: \"OBJ_lb_prompt_user_state\"," | yes |
| t.04 | Editing a house prompt saves the person's own copy in its place; a second edit changes that copy rather than making another. | chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy | be:docs/features/chat-input/automations/prompt-save.ts "editing a house prompt saves my own copy in its place" | yes |
| t.05 | Nobody a prompt is shared with may change it: Save refuses anyone but its owner. | chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit | be:docs/features/chat-input/automations/prompt-save.ts "Only its owner can change a shared prompt." | yes |
| t.06 | A prompt has one of three scopes, Only me by default, and the Restricted list is kept when the scope goes back to Only me. | chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit | fe:clavia/chat/prompts/sharing.ts "RESTRICTED: 'Only the people you choose'," · be:docs/features/chat-input/automations/prompt-save.ts "the Restricted list is kept when the scope goes back" | yes |
| t.07 | The delete card names the prompt, focuses Cancel, lets no key confirm, and words an own prompt and a house one differently, with the toast after. | chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete | fe:clavia/chat/prompts/DeletePromptCard.tsx "confirms nothing on this card" · fe:data/prompts.ts "It goes off your shelf. It stays with everyone else." | yes |
| t.08 | The save offer considers only a sent message of at least 22 characters and 4 words. | chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once | fe:data/prompts.ts "export const OFFER_MIN_CHARS = 22" · fe:data/prompts.ts "export const OFFER_MIN_WORDS = 4" | yes |
| t.09 | The offer is drawn once per session under the sent message, while a reply may still be running; a dismiss brings it back after three weeks. | chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once | fe:clavia/chat/prompts/SaveOffer.tsx "return sessionStorage.getItem(SESSION_KEY) === '1'" · be:docs/features/chat-input/automations/prompt-offer.ts "three weeks: the book's default, the PM's figure to set" | yes |
| t.10 | A copy of a house prompt that reaches a reader takes the house prompt's place; of several copies the reader's own wins, else the last one shared. | chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers | be:docs/features/chat-input/automations/prompt-list.ts "of several copies of one house prompt, mine wins" | yes |
| t.11 | A prompt carries only its words into the box, so a reply has nothing of the prompt to name as unreachable; no code names what a shared prompt could not reach. | chat-thread.use-the-prompt-library.r.a-shared-prompt-says-what-the-reader-could-not-reach | fe:clavia/chat/prompts/PromptLibrary.tsx "if (onUse(p.body) === false) return" | no |
| t.12 | Save as prompt shows on the first-turn bar only, once the box holds 20 characters, and hides while those words are already a prompt. | chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words | fe:clavia/chat/prompts/savePromptRules.ts "export const SAVE_AS_PROMPT_MIN_CHARS = 20" · fe:clavia/chat/prompts/savePromptRules.ts "return o.allowed && !o.docked && !o.known" | yes |
| t.13 | Create and Save stay greyed while the Name is blank, and Write with AI never fills the Name. | chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name | fe:clavia/chat/prompts/PromptEditor.tsx "(screen === 'main' && !name.trim())" · fe:clavia/chat/prompts/PromptEditor.tsx "Write with AI never fills it" | yes |
| t.14 | LB Prompt Save still names a blank-named prompt after its first sentence; the screen never sends a blank name, but the automation would make one up. | chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name | be:docs/features/chat-input/automations/prompt-save.ts "a blank name is the body's first sentence" | no |
| t.15 | One window creates and edits; the share control turns it to Who can use this prompt? and then the people screen, and Escape steps back one screen at a time. | chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing | fe:clavia/chat/prompts/PromptEditor.tsx "if (screen !== 'main') back()" · fe:clavia/chat/prompts/sharing.ts "Only you can use this prompt for now." | yes |
| t.16 | A create, a save, Write with AI and Edit with AI each end in their toast. | chat-thread.use-the-prompt-library.r.each-prompt-change-says-so-in-a-toast | fe:clavia/chat/prompts/sharing.ts "(creating ? 'Prompt created.' : 'Prompt saved.')" | yes |
| t.17 | Every LB Prompt automation checks the caller on the server: only a signed-in person on the legal side may use the library; the case row says nothing checks it. | chat-thread.use-the-prompt-library.k.server-check | be:docs/features/chat-input/automations/prompt-list.ts "Only the legal team can use the prompt library." | no |
| t.18 | A prompt is now a stored record, and Save refuses an edit of a prompt changed since the window opened; the case rows say nothing is stored. | chat-thread.use-the-prompt-library.k.changed-while-open | be:docs/features/chat-input/automations/prompt-save.ts "This prompt was changed since you opened it." | no |
| t.19 | One Save writes the words, the scope and the people together, so a save cannot stop half written; the case row says nothing writes. | chat-thread.use-the-prompt-library.k.part-done | fe:data/prompts.ts "so one Save is the whole write" | no |
| t.20 | The library writes no chat history row; it sends only count events (opened, used, saved, pinned, deleted, offer shown, accepted, dismissed). | chat-thread.history.none | fe:data/prompts.ts "export type PromptEvent = 'prompt_library_opened'" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json's `json_paths` is empty; read OBJ_lb_prompt's `people` (a list of user ids) and `replacesId` (a house prompt id) in prompt-save.ts and prompt-list.ts | 2 |
| used-by | grepped app/src for `PromptLibrary`, `SaveAsPrompt` and `usePromptWrites`: only Composer.tsx and the prompts folder use them | 0 |
| history | read data/prompts.ts `promptEvent`: count events only, no history row (t.20) | 0 |
| timer | read prompt-offer.ts: a dismissed offer comes back after three weeks (t.09); the Save as prompt tooltip timers decide nothing | 0 |
| shared-code | grepped app/src for `<Composer`: the Prompts control and Save as prompt sit in the one shared Composer.tsx | 1 |
| copy | grepped app/src for a second prompt store: none; the old Skills list is not a prompt | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | prompt | person | `OBJ_lb_prompt.people[]` | a person who leaves the app stays on a Restricted list as a dead id; the List shows the owner ids only, so the window draws what it can name | chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit | be:docs/features/chat-input/automations/prompt-save.ts "every person named must be a user of the app" |
| h.02 | json | prompt copy | house prompt | `OBJ_lb_prompt.replacesId` | a house prompt removed by the firm leaves copies pointing at an id that is gone; the List then drops nothing and shows the copy alone | chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers | be:docs/features/chat-input/automations/prompt-list.ts "of several copies of one house prompt, mine wins" |
| h.03 | shared-code | chat-thread.use-the-prompt-library | every box that mounts Composer | n/a: one shared component `app/src/clavia/chat/Composer.tsx` | the Prompts control shows in every copilot and docked box; Save as prompt only in the first-turn copilot box | screen.composer.prompts | fe:clavia/chat/Composer.tsx "<PromptLibrary docked={mini} onUse={takePrompt} />" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.11 | chat-thread.use-the-prompt-library.r.a-shared-prompt-says-what-the-reader-could-not-reach | a reply to a shared prompt names what the reader could not open, and why | a prompt carries words only; nothing names what it could not reach | wrong-fact |
| d.02 | t.14 | chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name | no name is made up | LB Prompt Save names a blank-named prompt after its first sentence (the screen never sends one) | wrong-fact |
| d.03 | t.17 | chat-thread.use-the-prompt-library.k.server-check | n/a: nothing checks a scope on a server | every LB Prompt automation checks the caller and who may see each prompt | unknown-settled |
| d.04 | t.18 | chat-thread.use-the-prompt-library.k.changed-while-open | n/a: nothing is stored | a stored record, and Save refuses a stale edit with CONFLICT | unknown-settled |
| d.05 | t.19 | chat-thread.use-the-prompt-library.k.part-done | n/a: nothing writes | one Save is one write of words, scope and people | unknown-settled |

## 7. Already true?
Answer: part
- Built and as the book says: use and placeholder (t.02), pins (t.03), the house copy (t.04), shared to use only (t.05, t.06), the delete card (t.07), the save offer (t.08, t.09), the shared copy in the house prompt's place (t.10), Save as prompt (t.12), the Name gate (t.13), the window turning over (t.15), the toasts (t.16).
- Not as the book says: what a reader could not reach (t.11), the server's made-up name (t.14), and three case rows whose n/a reasons predate the store (t.17, t.18, t.19).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.02 | How does a reply name what a shared prompt could not reach, when a prompt carries only words? This needs the prompt to carry its tagged items, or the reply to report every item it could not open. | no | t.11 |
| o.03 | The three case rows k.server-check, k.changed-while-open and k.part-done say n/a because nothing was stored; the store now exists, so each needs its rule (legal side only; CONFLICT on a stale edit; one write). | no | t.17, t.18, t.19 |
