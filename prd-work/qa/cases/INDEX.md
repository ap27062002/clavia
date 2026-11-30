# QA cases

Made by `qa_cases.py index` on 2026-11-30 17:01 UTC. Do not edit by hand.
2476 cases over 40 features.

## Ask Clavia (`feat.chat-ask`, part-1-chat)

62 cases: ui 23, flow 20, access 16, api 3.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.chat-ask.back-after-first-send | access | back | Browser Back from a conversation started on New Chat | actor.lawyer | bug | Normal | active |
| qa.access.chat-ask.deep-link-unknown-thread | access | deep-link | An address /chat/<a handle the app does not hold> says there is no conversation, at once | actor.lawyer | bug | Normal | active |
| qa.access.chat-ask.large-input-very-long-message | access | large-input | A 20,000-character paste: the box caps at 168 px, and the send either goes through whole or is refused with a reason | actor.lawyer | pm | Normal | active |
| qa.access.chat-ask.offline-send-puts-words-back | access | offline | Sending while offline: the words are not lost | actor.lawyer | pm | Normal | active |
| qa.access.chat-ask.part-way-new-chat-pressed-mid-reply | access | part-way | Pressing New Chat while a reply is still coming in keeps that reply, and New Chat opens empty | actor.lawyer | bug | Part-way | active |
| qa.access.chat-ask.part-way-template-chat-keeps-typed-words | access | part-way | In a template's chat, words typed while Clavia works stay in the box with send off, and send comes on with them when the reply ends | actor.lawyer | bug | Part-way | active |
| qa.access.chat-ask.reload-conversation-kept | access | reload | Reloading /chat/c/<id> after a reply brings the conversation back whole | actor.lawyer | bug | Normal | active |
| qa.access.chat-ask.reload-model-choice-forgotten | access | reload | A model picked in the box is forgotten on reload and on a new chat: the button reads Auto again | actor.lawyer | bug | Normal | retired |
| qa.access.chat-ask.second-tab-same-conversation | access | second-tab | The same conversation open in two tabs: a message sent in one shows in the other | actor.lawyer | pm | Normal | active |
| qa.access.chat-ask.slow-network-send-and-skill-read | access | slow-network | On slow 3g, New Chat still loads behind its one loader, the / menu says it is loading, and a sent message is not lost | actor.lawyer | pm | Normal | active |
| qa.access.chat-ask.who-may-commenter-press-sends-nothing | access | who-may | A person shared on a template as Commenter cannot send by pressing a suggestion, and the box says why | actor.requester | bug | One-way door | active |
| qa.access.chat-ask.who-may-legal-admin-presses-a-follow-up-r | access | who-may | A legal admin presses a suggestion in a template's conversation they do not own, and it is sent as their own message | actor.legal-admin | bug | Normal | active |
| qa.access.chat-ask.who-may-legal-admin-skill-library | access | who-may | A legal admin opens the / skill library in New Chat and sees the same skills a lawyer does | actor.legal-admin | bug | Normal | active |
| qa.access.chat-ask.who-may-non-legal-editor-presses-a-suggestion | access | who-may | A Non-legal person shared on a template as Editor presses a suggestion: it is sent as their message and changes the draft | actor.requester | bug | One-way door | active |
| qa.access.chat-ask.who-may-requester-cannot-open-lawyers-chat | access | who-may | A requester who pastes a lawyer's /chat/c/<id> address sees nothing of it and lands on a fresh New Chat | actor.requester | bug | Privacy | active |
| qa.access.chat-ask.who-may-requester-new-chat | access | who-may | A requester (non-legal) can ask in New Chat, and typing / there shows no error | actor.requester | bug | Normal | active |
| qa.api.chat-ask.a-colleagues-skill-is-offered-on-clavias-agent | api | happy | A skill a legal admin adds is stored on Clavia's agent, not hidden, and readable by a lawyer | actor.lawyer | pm | Normal | active |
| qa.api.chat-ask.legal-skills-are-offered-on-clavias-agent | api | happy | The legal skills the / library lists are attached to Clavia's agent and not hidden | actor.lawyer | bug | Normal | active |
| qa.api.chat-ask.working-skills-are-hidden-from-the-library | api | happy | Clavia's own 5 working skills are attached to its agent but stored as hidden, so the / library leaves them out | actor.lawyer | bug | Normal | active |
| qa.flow.chat-ask.after-a-tagged-pill-rides-in-the-sent-words | flow | after | A playbook tagged in New Chat's words is sent where it stood and shows in the sent message as one whole pill, also after reopening | actor.lawyer | bug | Normal | active |
| qa.flow.chat-ask.after-next-message-carries-no-skill | flow | after | After a skill turn, the box is empty of chips and the next message carries no skill | actor.lawyer | bug | Normal | active |
| qa.flow.chat-ask.bad-input-slash-inside-a-word | flow | bad-input | A / inside a word such as and/or does not open the skill library | actor.lawyer | bug | Normal | active |
| qa.flow.chat-ask.empty-input-send-off-on-spaces | flow | empty-input | With the box empty or holding only spaces, send stays off and Enter sends nothing | actor.lawyer | bug | Normal | active |
| qa.flow.chat-ask.empty-input-skill-chip-alone | flow | empty-input | A skill chip with no words: what is sent | actor.lawyer | pm | Normal | active |
| qa.flow.chat-ask.empty-input-target-reply-with-nothing-says-what-it-needs | flow | empty-input | Target: asked to summarise a contract and given none, the reply says what it needs and draws no card | actor.lawyer | pm | Normal | active |
| qa.flow.chat-ask.half-way-target-reply-fails-says-which-step | flow | half-way | Target: a reply that stops part way says it did not finish and which step stopped, and draws no card | actor.lawyer | pm | Normal | active |
| qa.flow.chat-ask.happy-a-colleagues-skill-shows-in-the-library | flow | happy | A skill another person added on Settings › Skills shows in New Chat's / menu | actor.lawyer | pm | Normal | retired |
| qa.flow.chat-ask.happy-a-template-reply-has-its-parts | flow | happy | A reply in a template flow draws the Reasoned over the results line that opens to its steps, a card for the template made, and up to three suggestions | actor.lawyer | bug | Normal | active |
| qa.flow.chat-ask.happy-ask-from-new-chat | flow | happy | A question typed in New Chat and sent with the button becomes the person's message, and a reply starts under it | actor.lawyer | bug | Normal | active |
| qa.flow.chat-ask.happy-pick-a-skill-by-click | flow | happy | Clicking a row of the / menu leaves one /name chip and takes back the / and what was typed | actor.lawyer | bug | Normal | retired |
| qa.flow.chat-ask.happy-press-a-suggestion-in-a-templates-conversation | flow | happy | The template's owner presses one of Clavia's suggestions: it is sent as their own message, and the draft changes and saves a version | actor.lawyer | bug | Normal | active |
| qa.flow.chat-ask.after-skill-chip-stays-on-turn-from-history | flow | history | A turn sent with a skill chip still shows the chip when the conversation is opened again from History | actor.lawyer | bug | Normal | active |
| qa.flow.chat-ask.linked-gone-skill-detached-before-send | flow | linked-gone | A skill chip whose skill was taken off Clavia's agent after it was picked | actor.lawyer | pm | Normal | active |
| qa.flow.chat-ask.not-found-slash-matches-no-skill | flow | not-found | Typing / and letters no skill holds: what the menu shows, and what Enter does | actor.lawyer | pm | Normal | active |
| qa.flow.chat-ask.same-time-send-before-the-panel-is-drawn | flow | same-time | Enter pressed in New Chat before the copilot's input panel is drawn keeps the words and sends nothing | actor.lawyer | bug | Normal | active |
| qa.flow.chat-ask.same-time-target-follow-up-while-a-reply-runs | flow | same-time | Target: only the newest reply shows follow-ups, and they go when the next message is sent | actor.lawyer | bug | Normal | active |
| qa.flow.chat-ask.same-time-typed-message-while-new-chat-answers | flow | same-time | Typing and sending while Clavia is still answering in New Chat: refused, words kept, and the line says why | actor.lawyer | bug | Normal | active |
| qa.flow.chat-ask.too-many-target-follow-up-count | flow | too-many | Target: every finished reply ends with between two and six follow-ups, and a press sends one as the person's own message | actor.lawyer | bug | Normal | active |
| qa.flow.chat-ask.too-many-two-skill-chips | flow | too-many | Two skill chips in one message: do both ride with it | actor.lawyer | pm | Normal | active |
| qa.ui.chat-ask.composer-empty-skill-library-escape | ui | empty | With no skill offered, the / menu says so plainly, and Escape shuts only the menu, keeps the words and leaves the focus in the box | actor.lawyer | bug | Normal | active |
| qa.ui.chat-ask.composer-error-skill-library-line | ui | error | When the skill list cannot be read, the / menu draws its own line, and Enter with the / deleted sends | actor.lawyer | bug | Normal | active |
| qa.ui.chat-ask.composer-keyboard-arrows-wrap-tab-escape | ui | keyboard | In the / menu the arrows move and wrap, Enter and Tab take the marked skill, and Escape shuts only the menu with the focus left in the box | actor.lawyer | bug | Normal | active |
| qa.ui.chat-ask.composer-keyboard-enter-and-shift-enter | ui | keyboard | Enter sends and Shift+Enter starts a new line | actor.lawyer | bug | Normal | active |
| qa.ui.chat-ask.question-card-keyboard-number-keys-and-enter | ui | keyboard | On the card, the shown numbers 1 to 4 pick their option and Enter moves on, but only while nobody is typing; Up and Down move between options | actor.lawyer | bug | Normal | active |
| qa.ui.chat-ask.composer-loading-skill-library | ui | loading | While the skill list is still being read, the / menu says it is loading and lists nothing, and a fast read does not flash it | actor.lawyer | pm | Normal | active |
| qa.ui.chat-ask.home-loading-one-loader-no-jump | ui | loading | While the copilot loads, New Chat shows one loader named Opening the chat…, never a second name, and no flash on a fast load | actor.lawyer | bug | Normal | active |
| qa.ui.chat-ask.composer-long-content-grows-to-168 | ui | long-content | The box grows with each line up to 168 px, then scrolls inside itself | actor.lawyer | bug | Normal | retired |
| qa.ui.chat-ask.composer-narrow-768-skill-menu | ui | narrow | At 768 px wide the / menu and its description card stay inside the viewport | actor.lawyer | pm | Normal | active |
| qa.ui.chat-ask.home-narrow-768 | ui | narrow | At 768 px wide New Chat's greeting and box fit with no sideways scroll, one row, and Send in view | actor.lawyer | pm | Normal | active |
| qa.ui.chat-ask.composer-normal-add-menu-in-new-chat | ui | normal | New Chat's Add menu holds the entries the book's add-menu rows name | actor.lawyer | pm | Normal | retired |
| qa.ui.chat-ask.composer-normal-skill-chip-remove | ui | normal | A picked skill chip can be taken off by its own Remove control or by Backspace at the start of the box | actor.lawyer | bug | Normal | retired |
| qa.ui.chat-ask.composer-normal-skill-pick-by-click | ui | normal | Clicking a row of the / menu leaves one /name chip and takes back the / and what was typed | actor.lawyer | bug | Normal | active |
| qa.ui.chat-ask.home-normal-empty-box-one-line-grows | ui | normal | New Chat's empty box is one text line with the buttons row under it, grows on the second line and comes back to one | actor.lawyer | bug | Normal | retired |
| qa.ui.chat-ask.home-normal-greeting-and-box | ui | normal | New Chat opens on the greeting and one empty box with send off and no earlier turn | actor.lawyer | bug | Normal | active |
| qa.ui.chat-ask.question-card-normal-last-answer-posts-one-message | ui | normal | On the card's last question the main button posts every answer as one message of the person's, and the card goes | actor.lawyer | bug | Normal | active |
| qa.ui.chat-ask.composer-transition-send-becomes-stop | ui | transition | While Clavia answers, the send button becomes Stop, and turns back into send when the reply lands | actor.lawyer | pm | Normal | active |
| qa.ui.chat-ask.home-transition-first-send-moves-address | ui | transition | After the first message, New Chat's greeting goes, the address becomes /chat/c/<id> and the box says Write a message… | actor.lawyer | bug | Normal | active |
| qa.ui.chat-ask.question-card-transition-box-back-after-post | ui | transition | When the card's answers post, the card goes in one step and the chat box is there again, with no second card drawn over it | actor.lawyer | bug | Normal | active |
| qa.ui.chat-ask.composer-words-model-menu | ui | words | The model menu lists the six models by the book's names, with Auto ticked to begin with | actor.lawyer | bug | Normal | retired |
| qa.ui.chat-ask.composer-words-still-answering-and-conversation-prompt | ui | words | A busy box's line reads exactly Clavia is still answering — send that once it lands., and a conversation's box asks Write a message… | actor.lawyer | bug | Normal | active |
| qa.ui.chat-ask.home-words-button-names | ui | words | New Chat's words match the book letter for letter: the greeting, the box's prompt, and Send as the send button's name | actor.lawyer | bug | Normal | active |
| qa.ui.chat-ask.question-card-words-buttons-and-rows | ui | words | The card's words: Something else, Recommended on one option only, Skip only where a question may be skipped, Next and then Draft It | actor.lawyer | bug | Normal | active |

## The canvas beside the conversation (`feat.chat-canvas`, part-1-chat)

45 cases: ui 13, flow 16, access 15, api 1.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.chat-canvas.browser-back-from-the-conversation-reopens-over-the-list | access | back | Browser Back from the playbook's conversation goes to /playbooks/<key> and opens the playbook full screen over the list again | actor.lawyer | bug | Normal | active |
| qa.access.chat-canvas.details-link-closes-to-the-list | access | deep-link | A playbook opened from its link /playbooks/<name>/details is a page of its own with Home, and Home goes to the Playbooks list | actor.lawyer | bug | Normal | active |
| qa.access.chat-canvas.wide-window-limits-hold | access | large-input | On a 2560-pixel window the drag still stops at 380 for the canvas and 360 for the conversation | actor.lawyer | bug | Normal | active |
| qa.access.chat-canvas.frame-moves-work-offline | access | offline | Offline, the line still drags, full screen still flips and Close still closes, because none of them call anything | actor.lawyer | bug | Normal | active |
| qa.access.chat-canvas.reload-drops-full-screen | access | reload | A reload of the playbook's conversation while full screen brings the playbook back beside the conversation, not full screen, at the default width | actor.lawyer | bug | Normal | active |
| qa.access.chat-canvas.close-keeps-the-draft-filling-r | access | ripple | Closing the canvas on a request draft hides it but the turns go on filling it | actor.lawyer | bug | Normal | active |
| qa.access.chat-canvas.close-leaves-the-playbook-untouched | access | ripple | Closing the docked canvas drops the handle and leaves the playbook's record and version list as they were | actor.lawyer | bug | Normal | active |
| qa.access.chat-canvas.open-playbook-touches-no-record | access | ripple | Opening the playbook in the canvas leaves its record untouched | actor.lawyer | bug | Normal | active |
| qa.access.chat-canvas.open-request-leaves-the-draft-untouched-r | access | ripple | Opening a request draft in the canvas changes none of its fields and makes no write call | actor.lawyer | bug | Normal | active |
| qa.access.chat-canvas.version-pick-leaves-the-playbook-untouched | access | ripple | Picking an older version reads it read-only and changes nothing in the playbook | actor.lawyer | bug | Normal | active |
| qa.access.chat-canvas.second-tab-keeps-its-own-version | access | second-tab | A version picked in one tab leaves the other tab's canvas on its own version | actor.lawyer | bug | Normal | active |
| qa.access.chat-canvas.close-works-during-a-slow-read | access | slow-network | On Slow 3G the canvas shows its opening frame, and Close works at once while the read is out | actor.lawyer | bug | Normal | active |
| qa.access.chat-canvas.legal-admin-moves-the-frame-on-own-playbook-r | access | who-may | A Legal Admin who owns a playbook docks it, drags the line, takes it full screen and back, and closes it, like a lawyer | actor.legal-admin | bug | One-way door | active |
| qa.access.chat-canvas.requester-on-a-playbook-address-sees-no-name | access | who-may | A requester typing a playbook's address gets the no-access page, and the playbook's name is not in the page or the tab title | actor.requester | bug | Privacy | active |
| qa.access.chat-canvas.shared-chat-chip-shows-no-access | access | who-may | A clause chip in a shared chat whose contract the reader may not open shows no access and opens nothing | actor.lawyer | pm | Privacy | active |
| qa.api.chat-canvas.panel-reads-touch-no-record | api | ripple | The reads a playbook canvas makes (the playbook, its clauses, its versions) leave the playbook's updated_at, version, status and version rows as they were | actor.lawyer | bug | Normal | active |
| qa.flow.chat-canvas.after-close-the-conversation-has-the-room | flow | after | After Close beside the conversation, the conversation takes the whole main area and the line takes no pointer | actor.lawyer | bug | Normal | active |
| qa.flow.chat-canvas.right-button-drag-moves-nothing | flow | bad-input | A drag on the line with the right or middle mouse button moves nothing and keeps no width | actor.lawyer | pm | Normal | active |
| qa.flow.chat-canvas.clean-export-with-open-changes | flow | empty-input | Word, clean with changes still open: what the file holds is decided by the PM | actor.lawyer | pm | Normal | active |
| qa.flow.chat-canvas.one-version-has-no-switcher | flow | empty-input | A playbook with one version shows no Switch version control beside the conversation | actor.lawyer | bug | Normal | active |
| qa.flow.chat-canvas.new-playbook-while-the-old-read-is-held | flow | half-way | Opening a second playbook while the first one's read is held shows only the second | actor.lawyer | bug | Normal | active |
| qa.flow.chat-canvas.accept-all-with-own-edits | flow | happy | Accept all after the lawyer's own tracked edit: which changes it takes is decided by the PM | actor.lawyer | pm | Normal | active |
| qa.flow.chat-canvas.journey-list-chat-resize-full-close | flow | happy | End to end: open from the list, Edit with chat, drag the line, full screen and back, Close | actor.lawyer | bug | Normal | active |
| qa.flow.chat-canvas.reopen-from-the-header-shortcut | flow | happy | After Close, the conversation header's Open <name> shortcut brings the playbook back beside the conversation | actor.lawyer | bug | Normal | active |
| qa.flow.chat-canvas.tag-to-a-request-picks-from-a-search | flow | happy | Tag opens a searchable list of Intake requests with the likely matches first, and the pick tags the document | actor.lawyer | pm | One-way door | active |
| qa.flow.chat-canvas.use-fallback-is-still-a-proposal | flow | happy | Use fallback puts the fallback wording in as a tracked change that still waits for Accept or Reject | actor.lawyer | pm | Normal | active |
| qa.flow.chat-canvas.frame-moves-write-nothing | flow | history | Opening, dragging, full screen, a version pick and Close make no write call and leave no browser storage | actor.lawyer | bug | Privacy | active |
| qa.flow.chat-canvas.back-to-playbooks-after-it-was-deleted | flow | linked-gone | Back to Playbooks on a playbook deleted in another tab closes cleanly and the list has no row for it | actor.lawyer | bug | Normal | active |
| qa.flow.chat-canvas.legal-admin-not-owner-gets-no-edit-with-chat | flow | not-allowed | A Legal Admin who does not own the playbook sees it over the list with no Edit with chat | actor.legal-admin | bug | One-way door | active |
| qa.flow.chat-canvas.never-made-key-says-gone | flow | not-found | A playbook address with a key that never existed opens the canvas and says This playbook no longer exists. | actor.lawyer | bug | Normal | active |
| qa.flow.chat-canvas.another-tab-edit-appears-when-nothing-is-unsaved | flow | same-time | A clause changed in another tab appears in the docked canvas once it reads again, and never over words still being typed | actor.lawyer | bug | Normal | active |
| qa.flow.chat-canvas.five-full-screen-presses-end-full-screen | flow | too-many | Five quick Full screen presses end full screen, each press flipping from what is on screen | actor.lawyer | bug | Normal | active |
| qa.ui.chat-canvas.canvas-deleted-playbook-beside-its-conversation | ui | deleted-item | A playbook deleted in another tab reads as gone in the docked canvas after its conversation reloads | actor.lawyer | bug | Normal | active |
| qa.ui.chat-canvas.canvas-error-failed-read-on-the-list-address | ui | error | A failed playbook read on the list address says This playbook could not be loaded. and keeps the canvas open | actor.lawyer | bug | Normal | active |
| qa.ui.chat-canvas.canvas-tab-reaches-the-line | ui | keyboard | Tab reaches the resize line, which is announced as a separator named Resize artifact panel and shows its focus | actor.lawyer | bug | Normal | active |
| qa.ui.chat-canvas.canvas-loading-from-the-list-address | ui | loading | A playbook opened from its list address under a held read shows the grey frame with Opening the playbook…, not a blank or a spinner | actor.lawyer | bug | Normal | active |
| qa.ui.chat-canvas.canvas-narrow-1024-and-768 | ui | narrow | At 1024 the docked canvas sits beside the conversation; at 768 it takes the whole main area, and its header controls stay whole at both | actor.lawyer | bug | Normal | active |
| qa.ui.chat-canvas.output-panel-narrow-at-the-960-line | ui | narrow | The output panel is a sheet at 959 pixels and a column beside the chat at 961 | actor.lawyer | bug | Normal | active |
| qa.ui.chat-canvas.bot-turn-active-card-closes-the-canvas | ui | normal | A reply's card whose thing is already open shows pressed, and a press on it closes the canvas | actor.lawyer | pm | Normal | active |
| qa.ui.chat-canvas.canvas-docked-default-width | ui | normal | A playbook docked beside its conversation opens at 70% of the main area, with Full screen and Close and no Back to Playbooks | actor.lawyer | bug | Normal | active |
| qa.ui.chat-canvas.canvas-older-version-shows-no-banner | ui | normal | Reading an older version of an owned playbook shows no banner and no Back to latest | actor.lawyer | bug | Normal | active |
| qa.ui.chat-canvas.canvas-open-and-close-move-once | ui | transition | Docking, full screen and Close each move the columns once, with no jump, and focus lands somewhere a keyboard user can go on from | actor.lawyer | pm | Normal | active |
| qa.ui.chat-canvas.canvas-header-words | ui | words | The canvas header's words match the book on both ways in: Back to Playbooks, Edit with chat and Close over the list; Full screen, Exit full screen and Close beside the conversation | actor.lawyer | bug | Normal | active |
| qa.ui.chat-canvas.document-editor-menu-words | ui | words | The document editor's header, More menu and Export menu read the book's words in the book's order | actor.lawyer | bug | Normal | active |
| qa.ui.chat-canvas.output-panel-header-words | ui | words | The output panel's header reads Expand and Close on every kind | actor.lawyer | bug | Normal | active |

## Bring context into an ask, improve it, and reuse it as a prompt (`feat.chat-composer`, part-1-chat)

66 cases: ui 28, flow 21, access 13, api 4.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.chat-composer.back-after-leaving-with-a-draft | access | back | Leaving a conversation with a draft and coming Back shows the docked bar and sends nothing | actor.lawyer | bug | Normal | active |
| qa.access.chat-composer.deep-link-opens-docked | access | deep-link | Opening a saved conversation by its address shows the bar docked: Add files, Add context, Improve Prompt and Prompts on the line under the box, no Save as prompt and no mic | actor.lawyer | bug | Normal | active |
| qa.access.chat-composer.large-file-upload | access | large-input | A 60 MB upload either lands as a chip or is refused with words naming the ceiling, never dropped in silence | actor.lawyer | pm | Normal | active |
| qa.access.chat-composer.offline-repository-add | access | offline | Offline, Add to chat from the Repository adds nothing, says why, and keeps the typed words | actor.lawyer | pm | Normal | active |
| qa.access.chat-composer.library-while-a-reply-runs | access | part-way | Opening Prompts and using one while Clavia is still answering leaves the reply drawing untouched | actor.lawyer | bug | Part-way | active |
| qa.access.chat-composer.reload-drops-the-unsent-ask | access | reload | A reload drops the unsent words and chips: nothing in the box is stored | actor.lawyer | bug | Normal | active |
| qa.access.chat-composer.second-tab-sees-a-new-prompt | access | second-tab | A prompt made in one tab is in the other tab's library once it is reopened | actor.lawyer | bug | Normal | active |
| qa.access.chat-composer.slow-3g-repository-picker | access | slow-network | On slow 3G the Repository picker shows it is loading, then its rows, with no double rows | actor.lawyer | pm | Normal | active |
| qa.access.chat-composer.add-context-lists-only-what-the-reader-may-open | access | who-may | The Add context window lists, on every tab and under a search, only what the signed-in lawyer may open | actor.lawyer | bug | Privacy | active |
| qa.access.chat-composer.at-menu-in-a-shared-new-chat-lists-no-people | access | who-may | A lawyer Grace shared her New Chat conversation with sees no people in its @ menu, and only the playbooks he may open | actor.lawyer | bug | Privacy | active |
| qa.access.chat-composer.legal-admin-uses-the-bar | access | who-may | A legal admin's New Chat bar draws Add files, Add context, Improve Prompt, Save as prompt and Prompts, and each works | actor.legal-admin | bug | Normal | active |
| qa.access.chat-composer.people-for-a-reader-who-cannot-share | access | who-may | A lawyer the chat is shared with, who may not share it, still sees the thread's people at the top of the @ menu | actor.lawyer | bug | Normal | retired |
| qa.access.chat-composer.restricted-prompt-hidden-from-others | access | who-may | A lawyer left off a Restricted prompt's list never sees it in the library | actor.lawyer | bug | Privacy | active |
| qa.api.chat-composer.at-menu-playbook-read-is-live-newest-first | api | happy | The @ menu's playbook read answers only live playbooks, the most lately changed first | actor.lawyer | pm | Normal | retired |
| qa.api.chat-composer.repository-search-matches-counterparty-and-type | api | happy | A Repository search by a counterparty's name finds its documents whose names do not hold that name | actor.lawyer | bug | Normal | retired |
| qa.api.chat-composer.repository-download-of-a-gone-document | api | linked-gone | Fetching a Repository document that has been deleted answers deleted, not a file | actor.lawyer | pm | Normal | retired |
| qa.api.chat-composer.repository-list-for-both-actors | api | who-may | The Repository picker's read answers for the lawyer and for the legal admin | actor.lawyer | bug | Normal | retired |
| qa.flow.chat-composer.add-context-pills-land-where-the-cursor-stood | flow | after | Add context confirms two picks as two pills where the cursor stood, in the middle of the words, and the window closes | actor.lawyer | bug | Normal | active |
| qa.flow.chat-composer.backspace-takes-a-pill-whole-in-the-docked-box | flow | after | In a docked conversation, Backspace just after a pill takes the whole pill in one press and leaves the attached file chip | actor.lawyer | bug | Normal | active |
| qa.flow.chat-composer.improve-keeps-the-persons-own-lines-and-list | flow | after | Improve Prompt keeps a typed numbered list and its line breaks as the legal task | actor.lawyer | bug | Normal | active |
| qa.flow.chat-composer.library-house-delete-is-for-one-person | flow | after | Deleting a house prompt takes it off that lawyer's shelf only; another lawyer still has it | actor.lawyer | bug | One-way door | active |
| qa.flow.chat-composer.library-owners-edit-reaches-the-reader | flow | after | An owner's later edit of a shared prompt is what the reader gets the next time they use it | actor.lawyer | bug | Normal | active |
| qa.flow.chat-composer.save-as-prompt-hides-once-saved-and-comes-back-on-a-change | flow | after | After Create from Save as prompt the button hides for the same words, and shows again once one letter is added | actor.lawyer | bug | Normal | active |
| qa.flow.chat-composer.attach-any-file-type | flow | bad-input | An upload of an unusual file type lands as a chip like any other; there is no type filter | actor.lawyer | bug | Normal | active |
| qa.flow.chat-composer.library-blank-name-takes-first-sentence | flow | empty-input | A new prompt saved with a blank name is named after its first sentence | actor.lawyer | bug | Normal | retired |
| qa.flow.chat-composer.save-as-prompt-blank-name-saves-nothing | flow | empty-input | From Save as prompt, a blank Name keeps Create greyed and Cmd+Return saves nothing; no name is made up | actor.lawyer | bug | Normal | active |
| qa.flow.chat-composer.tag-bare-at | flow | empty-input | A bare @ in New Chat lists no people, at most two items per resource kind, an empty search line and View all | actor.lawyer | bug | Normal | active |
| qa.flow.chat-composer.attach-one-of-two-fails | flow | half-way | When one of two Repository documents cannot be fetched, the other lands and the failed one is named | actor.lawyer | pm | Normal | active |
| qa.flow.chat-composer.attach-from-repository-happy | flow | happy | Add files > Add from Repository > tick two > Add 2 to chat lands two chips of one shape, says 2, and they go with the message | actor.lawyer | bug | Normal | active |
| qa.flow.chat-composer.improve-happy-on-the-docked-line | flow | happy | In a conversation, Improve Prompt on the docked line rewrites the ask with a working state, a read-only box and the caret back at the start | actor.lawyer | bug | Normal | active |
| qa.flow.chat-composer.library-new-prompt-happy | flow | happy | New prompt > name, body, Create saves a prompt that is still in the library after a reload, at Only me | actor.lawyer | bug | Normal | active |
| qa.flow.chat-composer.tag-happy | flow | happy | In a New Chat conversation, typing @, a few letters and Enter puts the playbook as a pill inside the words at the cursor, and nothing above the box | actor.lawyer | bug | Normal | active |
| qa.flow.chat-composer.attach-document-gone-before-confirm | flow | linked-gone | A Repository document deleted after the picker listed it is not attached, and the lawyer is told | actor.lawyer | pm | Normal | active |
| qa.flow.chat-composer.library-removed-reader-loses-access | flow | not-allowed | Taking Tom off a Restricted prompt takes it out of Tom's library | actor.lawyer | bug | Privacy | active |
| qa.flow.chat-composer.repository-search-finds-nothing | flow | not-found | A Repository search that matches nothing shows a flat empty list, a no-match line, and keeps the confirm dead | actor.lawyer | bug | Normal | active |
| qa.flow.chat-composer.web-is-no-kind-and-web-search-is-a-plus-tool | flow | not-found | Typing @web finds no Web kind and Add context has no Web tab; Web search from the + menu lands as a chip above the box | actor.lawyer | bug | Normal | active |
| qa.flow.chat-composer.tag-waits-while-improve-runs | flow | same-time | In Build with AI's box, Tag pressed while Improve Prompt runs shakes and puts no @ in the box | actor.lawyer | bug | Normal | active |
| qa.flow.chat-composer.attach-too-many-for-the-slots | flow | too-many | Ticking more Repository documents than the box can take is refused with words, not dropped silently | actor.lawyer | pm | Normal | active |
| qa.ui.chat-composer.empty-new-chat-box-is-one-line | ui | empty | New Chat's empty box is one text line with the bar under it, asks 'Ask anything, or hand over a piece of work…', and shows no Save as prompt | actor.lawyer | bug | Normal | active |
| qa.ui.chat-composer.empty-repository-says-so-apart-from-no-match | ui | empty | A Repository with no documents the lawyer may open says so in its own words, not the no-match words | actor.lawyer | bug | Normal | active |
| qa.ui.chat-composer.error-add-context-read-fails | ui | error | When the Add context window's read fails it says so with its reason, never 'Nothing matches' | actor.lawyer | pm | Normal | active |
| qa.ui.chat-composer.error-repository-read-fails | ui | error | When the Repository cannot be read the picker says so with a Try again that reads again | actor.lawyer | pm | Normal | active |
| qa.ui.chat-composer.keyboard-escape-keeps-the-words | ui | keyboard | In a docked conversation every list takes Down, Up and Enter, and Escape closes only the top thing, keeps the words and gives the focus back | actor.lawyer | bug | Normal | active |
| qa.ui.chat-composer.keyboard-lists-in-the-new-chat-box | ui | keyboard | In New Chat's undocked box the Add menu, the @ menu and the Prompts list take Down, Up, Enter and Escape, and Escape keeps the words | actor.lawyer | bug | Normal | retired |
| qa.ui.chat-composer.keyboard-save-as-prompt-window-keeps-tab-inside | ui | keyboard | Tab stays inside the prompt window opened by Save as prompt, Escape steps back then closes it, and the focus and the words come back to the box | actor.lawyer | bug | Normal | active |
| qa.ui.chat-composer.keyboard-tab-stays-in-delete-and-share | ui | keyboard | Tab stays inside the prompt delete card and the prompt's sharing window | actor.lawyer | bug | Normal | active |
| qa.ui.chat-composer.keyboard-tab-stays-in-repository-picker | ui | keyboard | Tab and Shift+Tab stay inside the Repository picker until it closes, and Escape gives the focus back | actor.lawyer | bug | Normal | active |
| qa.ui.chat-composer.keyboard-tab-stays-in-source-picker | ui | keyboard | Tab stays inside the Add context window; Escape clears the search, then closes, and gives the focus back with the words kept | actor.lawyer | bug | Normal | active |
| qa.ui.chat-composer.loading-at-menu | ui | loading | While the @ menu's sources are read it says Loading, and Enter during the load picks nothing | actor.lawyer | pm | Normal | active |
| qa.ui.chat-composer.loading-repository-picker | ui | loading | While the Repository read is held the picker shows its loading line, and a read under 300 ms never flashes it | actor.lawyer | pm | Normal | active |
| qa.ui.chat-composer.long-content-box-grows-line-by-line-to-168 | ui | long-content | The box grows one line at a time up to 168 pixels, then scrolls inside itself, in New Chat and in a docked conversation | actor.lawyer | bug | Normal | active |
| qa.ui.chat-composer.long-content-repository-picker | ui | long-content | A 200-character document name and a long Repository list stay inside the picker and scroll inside it | actor.lawyer | bug | Normal | active |
| qa.ui.chat-composer.narrow-1024-and-768 | ui | narrow | At 1024 and 768 wide the docked bar, the Add menu, the @ menu, the Repository picker and the Add context window sit wholly inside the window | actor.lawyer | bug | Normal | active |
| qa.ui.chat-composer.normal-build-with-ai-box-draws-the-bar | ui | normal | Build with AI's 'Describe the playbook' box draws the same bar, Improve Prompt and Cmd+J included | actor.lawyer | bug | Normal | active |
| qa.ui.chat-composer.normal-new-chat-bar-holds-only-the-decided-controls | ui | normal | New Chat's bar holds Add files, Add context, Improve Prompt, Save as prompt once the words reach 20, and Send; no Dictate, model picker or Apps | actor.lawyer | bug | Normal | active |
| qa.ui.chat-composer.transition-a-chip-landing-moves-no-control | ui | transition | When a chip lands or is taken off, Add, Tag, Improve Prompt and Send keep their place | actor.lawyer | bug | Normal | active |
| qa.ui.chat-composer.transition-view-all-hands-over-to-the-source-picker | ui | transition | View all closes the @ menu and opens the Add context window with its search focused, and Escape keeps the typed words | actor.lawyer | bug | Normal | active |
| qa.ui.chat-composer.words-add-menu-rows | ui | words | The Add menu reads Upload files, Upload folder, Add from Repository, then SharePoint, Google Drive, OneDrive and Dropbox, with Web search as a tool | actor.lawyer | bug | Normal | active |
| qa.ui.chat-composer.words-at-menu | ui | words | In a New Chat conversation the @ menu mirrors the typed text, heads only resource kinds (no People, no Web) and ends in View all | actor.lawyer | bug | Normal | active |
| qa.ui.chat-composer.words-bar-tooltips | ui | words | The bar's tooltips read Add files, Add context, Improve Prompt and Save as prompt, Send's aria-label reads Send, and Prompts sits under the box | actor.lawyer | bug | Normal | active |
| qa.ui.chat-composer.words-delete-card | ui | words | The delete card names the prompt and words an own prompt and a house prompt differently, letter for letter | actor.lawyer | bug | One-way door | active |
| qa.ui.chat-composer.words-prompt-library | ui | words | The prompt library reads Search prompts, New prompt in its footer, and its pin toasts as drawn | actor.lawyer | bug | Normal | active |
| qa.ui.chat-composer.words-repository-picker | ui | words | The Repository picker reads Add from Repository, its search and tabs as drawn, and a confirm that counts | actor.lawyer | bug | Normal | active |
| qa.ui.chat-composer.words-save-as-prompt-opens-new-prompt-with-edit-with-ai | ui | words | Save as prompt opens New prompt with the box's words, an empty Name, Edit with AI under the filled body, Only me, Cancel and a greyed Create | actor.lawyer | bug | Normal | active |
| qa.ui.chat-composer.words-share-window | ui | words | The prompt's sharing screens read Who can use this prompt?, the three scopes with their lines, and the Restricted screen's people words | actor.lawyer | bug | Privacy | active |
| qa.ui.chat-composer.words-source-picker | ui | words | Add context opens a window titled Add context, with its search, five tabs in order and no Web or Projects tab, and a foot that counts | actor.lawyer | bug | Normal | active |

## Every AI flow starts here (`feat.chat-flows`, part-1-chat)

65 cases: ui 18, flow 25, access 20, api 2.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.chat-flows.job-conversation-deep-link-by-another-person | access | deep-link | Another lawyer who opens the address of a conversation with a redline cannot read it | actor.lawyer | bug | Privacy | active |
| qa.access.chat-flows.project-chat-address-opens-new-chat | access | deep-link | A project page's address opens New Chat, so a project chat cannot be seeded this phase | actor.lawyer | bug | Normal | active |
| qa.access.chat-flows.template-draft-address-opens-new-chat | access | deep-link | A template page's address opens New Chat, so Create Draft cannot seed a conversation this phase | actor.lawyer | bug | Normal | active |
| qa.access.chat-flows.redline-very-large-contract | access | large-input | A 200-page contract is either reviewed whole or refused with the reason, never cut silently | actor.lawyer | pm | Normal | active |
| qa.access.chat-flows.job-send-offline | access | offline | Send while offline keeps the words and says the message was not sent | actor.lawyer | pm | Normal | active |
| qa.access.chat-flows.send-while-a-job-runs-is-refused | access | part-way | A typed Send while a redline reply is still running is refused and keeps the words; a reply in another conversation goes on | actor.lawyer | bug | Part-way | active |
| qa.access.chat-flows.edit-with-chat-reload-on-the-address | access | reload | Reloading /chat/pb-ses-<key> keeps the same chat and the docked playbook, and draws no second greeting | actor.lawyer | bug | Normal | active |
| qa.access.chat-flows.proposals-reload | access | reload | After a reload an applied proposal is still a tracked change and a skipped one is still gone | actor.lawyer | pm | Normal | active |
| qa.access.chat-flows.redline-reload-keeps-the-review | access | reload | After a reload the redline card reopens the review with the accepts and rejects as left | actor.lawyer | pm | Normal | active |
| qa.access.chat-flows.edit-with-chat-after-the-chat-is-deleted | access | ripple | After a playbook's chat is deleted, Edit with chat starts a new chat and greets | actor.lawyer | bug | Normal | active |
| qa.access.chat-flows.edit-with-chat-on-a-copy | access | ripple | A copy of a playbook starts with no chat: its first Edit with chat greets, and the original's chat is untouched | actor.lawyer | bug | Normal | active |
| qa.access.chat-flows.edit-with-chat-two-tabs-at-once | access | second-tab | Edit with chat pressed in two tabs at once on a new playbook ends with one kept chat | actor.lawyer | bug | Normal | active |
| qa.access.chat-flows.pack-on-a-slow-network | access | slow-network | On a slow network the pack still ends in four cards, built once | actor.lawyer | pm | Normal | active |
| qa.access.chat-flows.deck-template-lawyer-may-not | access | who-may | A lawyer who is not a legal admin cannot upload the deck template, on screen or by a call | actor.lawyer | pm | Privacy | active |
| qa.access.chat-flows.job-call-around-the-screen-is-refused | access | who-may | A job's read sent by hand for a playbook the person may not see is refused by the server | actor.lawyer | pm | Privacy | active |
| qa.access.chat-flows.legal-admin-applies-a-proposal-r | access | who-may | A legal admin may Apply and Skip proposals on her own document, as a lawyer may | actor.legal-admin | bug | Normal | active |
| qa.access.chat-flows.requester-hidden-template-address-r | access | who-may | A requester who opens a template page's address lands on New Chat, so a requester cannot seed a conversation either | actor.requester | bug | Normal | active |
| qa.access.chat-flows.requester-request-page-ask-r | access | who-may | A requester's Ask about box on their own request page leaves for that request's ask screen, as a lawyer's does | actor.requester | bug | Normal | active |
| qa.access.chat-flows.requester-runs-a-redline | access | who-may | A requester who asks for a redline either gets one built only from what they may open, or is told the job is for legal | actor.requester | pm | Privacy | active |
| qa.access.chat-flows.summary-of-a-contract-not-theirs | access | who-may | A summary asked for on a Repository contract the person may not open is refused, with no word of it in the reply | actor.lawyer | pm | Privacy | active |
| qa.api.chat-flows.unshared-junior-lawyer-may-not-read-a-chat | api | who-may | A junior lawyer who was never shared on a lawyer's chat cannot read it by its id | actor.lawyer-junior | bug | Privacy | active |
| qa.api.chat-flows.unshared-requester-may-not-read-a-chat | api | who-may | A requester who was never shared on a lawyer's chat cannot read it by its id | actor.requester-2 | bug | Privacy | active |
| qa.flow.chat-flows.calendar-filter-from-the-chat | flow | after | Asking the chat to narrow the calendar changes the grid and shows the way back to everything | actor.lawyer | pm | Normal | active |
| qa.flow.chat-flows.pack-each-card-opens-its-own | flow | after | Each of the pack's four cards opens its own output, in any order, as many times as pressed | actor.lawyer | bug | Normal | active |
| qa.flow.chat-flows.redline-untouched-words-stay | flow | after | Every word of the contract the changes do not touch is exactly as sent | actor.lawyer | bug | Normal | active |
| qa.flow.chat-flows.redline-asks-even-with-one-playbook | flow | bad-input | A contract sent with no playbook is asked about even when only one playbook can run | actor.lawyer | bug | Normal | active |
| qa.flow.chat-flows.actionables-nothing-waiting | flow | empty-input | When nothing names the person, the reply says nothing is waiting and the inbox tiles read 0 | actor.lawyer | pm | Normal | active |
| qa.flow.chat-flows.calendar-with-no-dates | flow | empty-input | A calendar over contracts with no dates says none were found and how many were read | actor.lawyer | pm | Normal | active |
| qa.flow.chat-flows.pack-with-no-redline | flow | empty-input | Asking for a pack in a conversation with no review builds nothing and names the job to run first | actor.lawyer | pm | Normal | active |
| qa.flow.chat-flows.redline-with-no-contract | flow | empty-input | Asking for a redline with no contract attached asks for the contract and opens nothing | actor.lawyer | pm | Normal | active |
| qa.flow.chat-flows.request-page-ask-empty-box | flow | empty-input | Enter in an empty Ask about box goes nowhere | actor.lawyer | pm | Normal | active |
| qa.flow.chat-flows.summary-with-no-contract | flow | empty-input | Asking for a summary with no contract named or attached draws no card and asks for the contract | actor.lawyer | bug | Normal | retired |
| qa.flow.chat-flows.actionables-unconnected-place-is-named | flow | half-way | A place with no connection is skipped and named, and the others are still gathered | actor.lawyer | pm | Normal | active |
| qa.flow.chat-flows.calendar-deadline-emails-wait-for-send | flow | happy | Emailing the deadlines to the contract owners drafts them and sends none until Send | actor.lawyer | pm | One-way door | active |
| qa.flow.chat-flows.deck-template-upload-sets-next-deck | flow | happy | A legal admin's new template is the one the next deck is built on, and an older deck keeps its own | actor.legal-admin | pm | Normal | active |
| qa.flow.chat-flows.edit-apply-one-skip-rest | flow | happy | Apply on one proposal and Skip all on the rest takes only the one | actor.lawyer | bug | Normal | active |
| qa.flow.chat-flows.issues-table-opens-by-itself | flow | happy | The issues list job opens its table beside the chat by itself, with no card press | actor.lawyer | pm | Normal | active |
| qa.flow.chat-flows.memo-carries-a-redline-card | flow | happy | A memo on a fresh document comes with a redline card beside it | actor.lawyer | bug | Normal | active |
| qa.flow.chat-flows.pack-email-draft-is-addressed-and-unsent | flow | happy | The pack's email opens as a draft addressed to the other side's contact, with To, Cc, subject and body to edit, and nothing sent | actor.lawyer | pm | One-way door | active |
| qa.flow.chat-flows.redline-chat-edits-number-on | flow | happy | Two chat edits in a row land as the next two numbered changes at the end of the list | actor.lawyer | bug | Normal | active |
| qa.flow.chat-flows.request-page-ask-leaves-for-the-ask-screen | flow | happy | Enter in a request page's Ask about box goes to /intake/<key>/ask with the words, and starts no conversation here | actor.lawyer | bug | Normal | active |
| qa.flow.chat-flows.summary-of-a-repository-contract | flow | happy | A summary of a contract named from the Repository carries that contract as its source card | actor.lawyer | bug | Normal | active |
| qa.flow.chat-flows.pack-outputs-say-when-built | flow | history | The pack's table, deck, memo and email each say when they were built | actor.lawyer | bug | Normal | active |
| qa.flow.chat-flows.redline-playbook-gone-before-send | flow | linked-gone | A playbook archived between picking it and pressing Send is named as gone, and no review runs | actor.lawyer | pm | Normal | active |
| qa.flow.chat-flows.edit-with-chat-on-an-unknown-key | flow | not-found | An address /chat/pb-ses-<key> for a playbook that never existed docks the canvas and says This playbook no longer exists. | actor.lawyer | bug | Normal | active |
| qa.flow.chat-flows.actionables-post-reply-once | flow | same-time | Pressing Post reply twice posts the reply once in the thread it came from | actor.lawyer | pm | One-way door | active |
| qa.flow.chat-flows.issues-list-of-a-clean-document | flow | too-many | An issues list of a document that meets every position makes no made-up row | actor.lawyer | bug | Normal | active |
| qa.ui.chat-flows.deck-template-none-set | ui | empty | With no template set the Deck template row says so and Upload .pptx is offered | actor.legal-admin | pm | Normal | active |
| qa.ui.chat-flows.proposals-bar-goes-when-none-waits | ui | empty | With no proposal left the bar and its Apply all and Skip all are gone, and the document reads as settled | actor.lawyer | pm | Normal | active |
| qa.ui.chat-flows.deck-template-wrong-file-refused | ui | error | A file that is not a .pptx is refused with the reason, and the set template stays | actor.legal-admin | pm | Normal | active |
| qa.ui.chat-flows.deck-template-keyboard | ui | keyboard | Upload .pptx is reached with Tab and opens the file chooser with Enter | actor.legal-admin | pm | Normal | active |
| qa.ui.chat-flows.proposals-keyboard-apply-and-skip | ui | keyboard | Apply, Skip, Apply all and Skip all are reached with Tab and pressed with Enter or Space | actor.lawyer | pm | Normal | active |
| qa.ui.chat-flows.deck-template-upload-in-flight | ui | loading | While a template uploads the button shows it is busy and a second press does nothing | actor.legal-admin | pm | Normal | active |
| qa.ui.chat-flows.proposals-while-the-reply-runs | ui | loading | While the edit reply is still running no half-made proposal is pressable | actor.lawyer | pm | Normal | active |
| qa.ui.chat-flows.deck-template-long-file-name | ui | long-content | A 120-character template file name stays inside its row at 1024 and 768 wide | actor.legal-admin | pm | Normal | active |
| qa.ui.chat-flows.many-proposals-stay-inside-the-panel | ui | long-content | Twelve proposals with long titles stay inside the column, with no overflow and the bar still on screen | actor.lawyer | pm | Normal | active |
| qa.ui.chat-flows.proposals-at-two-widths | ui | narrow | At 1024 and 768 wide the proposals bar and each card's Apply and Skip stay whole and pressable | actor.lawyer | pm | Normal | active |
| qa.ui.chat-flows.deck-template-set-shows-its-file | ui | normal | With a template set, the Deck template row shows that file's name and offers Upload .pptx to replace it | actor.legal-admin | pm | Normal | active |
| qa.ui.chat-flows.edit-document-opens-with-no-bar-and-no-marks | ui | normal | A document opened to edit draws no proposals bar, no tracked change and no margin note before the first instruction | actor.lawyer | bug | Normal | retired |
| qa.ui.chat-flows.proposals-bar-counts-down-as-each-is-taken | ui | normal | The proposals bar counts what is still waiting, and drops by one with each Apply or Skip | actor.lawyer | bug | Normal | active |
| qa.ui.chat-flows.change-column-opens-itself-for-proposals | ui | transition | When proposals arrive the change column opens by itself, without a jump of the document's text | actor.lawyer | bug | Normal | active |
| qa.ui.chat-flows.deck-template-after-upload | ui | transition | After an upload the row shows the new file's name in place, with no reload and no jump | actor.legal-admin | pm | Normal | active |
| qa.ui.chat-flows.deck-template-row-words | ui | words | Settings shows a Deck template row with the set file's name and Upload .pptx | actor.legal-admin | pm | Normal | active |
| qa.ui.chat-flows.edit-with-chat-button-words | ui | words | The canvas header's Edit with chat button carries the hint Open the conversation and change this | actor.lawyer | bug | Normal | active |
| qa.ui.chat-flows.proposal-kinds-are-told-apart | ui | words | Each proposal names its kind in words, revision, new section or comment, not only by colour | actor.lawyer | pm | Normal | active |

## Your conversations (`feat.chat-threads`, part-1-chat)

69 cases: ui 29, flow 17, access 15, api 8.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.chat-threads.back-after-delete | access | back | Pressing back after deleting a conversation does not bring it back on screen | actor.lawyer | bug | One-way door | active |
| qa.access.chat-threads.deep-link-marks-the-row | access | deep-link | Opening a conversation by its address marks its rail row as the open one | actor.lawyer | bug | Normal | active |
| qa.access.chat-threads.large-input-5000-character-paste | access | large-input | Pasting 5,000 characters into Chat name either keeps them all or refuses with a reason | actor.lawyer | pm | Normal | active |
| qa.access.chat-threads.offline-rename-says-it-failed | access | offline | Renaming while offline says the chat could not be renamed and keeps the old name | actor.lawyer | bug | Normal | active |
| qa.access.chat-threads.part-way-delete-while-agent-answers | access | part-way | Deleting an agent conversation from its rail row while the agent answers loses the reply and leaves no ghost | actor.lawyer | pm | Part-way | active |
| qa.access.chat-threads.part-way-rename-while-agent-answers | access | part-way | Renaming while the agent is still answering keeps the reply drawing and keeps the new name after the reply ends | actor.lawyer | pm | Part-way | active |
| qa.access.chat-threads.reload-with-dialog-open | access | reload | Reloading with typed text in the Rename Chat dialog saves nothing | actor.lawyer | bug | Normal | active |
| qa.access.chat-threads.ripple-intake-card-goes-with-turns | access | ripple | Deleting a chat-store conversation that holds an intake card leaves no card pointing at it | actor.lawyer | bug | Normal | active |
| qa.access.chat-threads.ripple-playbook-chat-id-cleared | access | ripple | Deleting a playbook's chat clears the chat it keeps, so the next Edit with chat starts a new one | actor.lawyer | bug | Normal | retired |
| qa.access.chat-threads.second-tab-rename-shows-on-focus | access | second-tab | A rename in one tab shows in the other tab's rail when it comes back into focus | actor.lawyer | bug | Normal | active |
| qa.access.chat-threads.slow-network-delete-once | access | slow-network | On a slow network a confirmed delete sends one call and says Chat deleted. once | actor.lawyer | bug | One-way door | active |
| qa.access.chat-threads.who-may-commenter-cannot-rename-or-delete | access | who-may | On a chat shared with her as Commenter, the lawyer's menus offer no Rename and no Delete | actor.lawyer | bug | One-way door | active |
| qa.access.chat-threads.who-may-lawyer-owner | access | who-may | The lawyer who started a conversation sees Rename and Delete in its name menu and in its rail row menu | actor.lawyer | bug | One-way door | active |
| qa.access.chat-threads.who-may-requester-owner-r | access | who-may | A requester who started a conversation sees Rename and Delete in its name menu and in its rail row menu | actor.requester | bug | One-way door | active |
| qa.access.chat-threads.who-may-unshared-link-opens-new-chat | access | who-may | Another person's unshared chat address opens New Chat with no title and no message of theirs | actor.lawyer | bug | Privacy | active |
| qa.api.chat-threads.requester-holds-no-delete-right-on-a-lawyers-chat | api | not-allowed | A requester holds no DELETE right on a lawyer's conversation, so the server would refuse their delete | actor.requester | bug | Privacy | active |
| qa.api.chat-threads.requester-holds-no-rename-right-on-a-lawyers-chat | api | not-allowed | A requester holds no EDIT right on a lawyer's conversation, so the server would refuse their rename | actor.requester | bug | Privacy | active |
| qa.api.chat-threads.delete-a-chat-that-is-gone-is-refused | api | not-found | Deleting a conversation that does not exist is refused, and nothing else goes | actor.lawyer | bug | Normal | active |
| qa.api.chat-threads.rename-a-chat-that-is-gone-writes-nothing | api | not-found | Renaming a conversation that does not exist is refused and creates nothing | actor.lawyer | bug | Normal | active |
| qa.api.chat-threads.legal-admin-may-not-read-a-lawyers-chat | api | who-may | A Legal Admin cannot read a lawyer's conversation they were never given | actor.legal-admin | bug | Privacy | active |
| qa.api.chat-threads.requester-may-not-read-a-lawyers-chat | api | who-may | A requester cannot read a lawyer's conversation they were never given | actor.requester | bug | Privacy | active |
| qa.api.chat-threads.second-lawyer-may-not-read-a-lawyers-chat | api | who-may | A second lawyer on the legal team cannot read a lawyer's conversation they were never given | actor.lawyer-2 | bug | Privacy | active |
| qa.api.chat-threads.starter-reads-and-may-rename-and-delete-own-chat | api | who-may | The lawyer who started a conversation reads it and holds the rights to rename and delete it | actor.lawyer | bug | Privacy | active |
| qa.flow.chat-threads.delete-after-history-page-stays | flow | after | Deleting from a History page row says Chat deleted., drops the row from the page and the rail, and stays on History | actor.lawyer | bug | One-way door | active |
| qa.flow.chat-threads.rename-after-age-and-place | flow | after | After a rename the History page row reads Just now but keeps its place in Most Recent | actor.lawyer | bug | Normal | active |
| qa.flow.chat-threads.rename-bad-input-same-name | flow | bad-input | Saving the name a conversation already has writes it again and says Chat renamed. | actor.lawyer | bug | Normal | active |
| qa.flow.chat-threads.rename-empty-input-history-page | flow | empty-input | On the History page an emptied name cannot be saved, and the row keeps its name | actor.lawyer | bug | Normal | active |
| qa.flow.chat-threads.delete-half-way-call-fails | flow | half-way | A delete whose call fails keeps the conversation and says it could not be deleted | actor.lawyer | pm | One-way door | active |
| qa.flow.chat-threads.rename-half-way-history-row-fails | flow | half-way | A rename from the History page that fails leaves the old name on the page, in the rail and after a reload | actor.lawyer | bug | Normal | active |
| qa.flow.chat-threads.delete-happy-chat-store-no-question | flow | happy | Delete in a chat-store conversation's name menu goes at once to New Chat with 'Conversation deleted.' | actor.lawyer | bug | One-way door | retired |
| qa.flow.chat-threads.delete-happy-header-agent-asks-first | flow | happy | Delete in an agent conversation's name menu asks once, then erases it and goes to New Chat | actor.lawyer | pm | One-way door | active |
| qa.flow.chat-threads.rename-happy-agent-header-everywhere | flow | happy | Renaming an agent conversation from its header says Chat renamed. and the new name shows in the header, the rail and the History page | actor.lawyer | bug | Normal | active |
| qa.flow.chat-threads.delete-history-one-call | flow | history | A confirmed delete sends one delete call and writes no history row | actor.lawyer | pm | One-way door | active |
| qa.flow.chat-threads.rename-history-writes-one-call | flow | history | A rename writes the name and nothing else: no history row, one call | actor.lawyer | pm | Normal | active |
| qa.flow.chat-threads.rename-linked-gone-deleted-in-other-tab | flow | linked-gone | Renaming a conversation that another tab deleted while the dialog was open fails with a message and brings nothing back | actor.lawyer | pm | One-way door | active |
| qa.flow.chat-threads.delete-not-allowed-cancel-keeps-it | flow | not-allowed | Cancel, Escape and a click outside the rail row's Delete chat question delete nothing | actor.lawyer | bug | One-way door | active |
| qa.flow.chat-threads.delete-not-found-stale-row | flow | not-found | Deleting from a rail row that another tab already deleted says what happened and leaves no ghost row | actor.lawyer | pm | One-way door | active |
| qa.flow.chat-threads.delete-same-time-second-write-waits | flow | same-time | While one row write runs, a second from the row menus does nothing and says nothing | actor.lawyer | bug | Normal | active |
| qa.flow.chat-threads.rename-same-time-double-press | flow | same-time | Two quick presses on Update send one rename | actor.lawyer | bug | Normal | retired |
| qa.flow.chat-threads.rename-too-many-300-characters | flow | too-many | A 300-character name on an agent conversation is kept whole by the platform | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.rail-deleted-item-open-chat-row-goes | ui | deleted-item | Deleting the open conversation from its rail row removes the row and leaves no row marked as open | actor.lawyer | bug | One-way door | active |
| qa.ui.chat-threads.title-deleted-item-unknown-handle | ui | deleted-item | A conversation address the store does not hold shows 'No conversation here. It may have been deleted.' and no title menu | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.rail-empty-line | ui | empty | A person with no conversation sees 'Your chats will appear here' and no View all row | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.rename-empty-update-off | ui | empty | With the field emptied, or only spaces, Update is drawn off and Enter does nothing | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.rail-error-recent-fails-pinned-stays | ui | error | When only the recent list fails, History shows nothing and the Pinned section still shows | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.rename-error-from-rail-row | ui | error | A rename from a rail row that fails closes the dialog, says 'This chat could not be renamed.' and keeps the old name | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.rail-keyboard-history-and-row-menu | ui | keyboard | The keyboard reaches History, See All and each row's ⋯, and never the chevron | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.rename-keyboard-enter-and-escape-agent | ui | keyboard | On an agent conversation Escape throws the typing away and Enter saves | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.title-keyboard-key-hints | ui | keyboard | With the name menu open, pressing R opens Rename and D starts Delete, as the key hints offer | actor.lawyer | pm | Normal | active |
| qa.ui.chat-threads.rail-loading-no-flash | ui | loading | While the conversation lists are read on a slow network the rail draws no row and no empty line | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.rename-loading-history-row-waits | ui | loading | Renaming from a History page row waits for the save: Update and Cancel off, Escape ignored | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.title-loading-no-flash-of-header | ui | loading | Opening a saved conversation on a slow network draws its header once, with its own name and no placeholder first | actor.lawyer | pm | Normal | active |
| qa.ui.chat-threads.rail-long-content-long-name | ui | long-content | A 120-character name stays on one line in its rail row, ends in an ellipsis and shows whole on hover | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.rail-long-content-twenty-and-view-all | ui | long-content | With more than twenty conversations the rail lists exactly twenty and a View all row that opens History | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.rename-long-content-agent-chat | ui | long-content | A 70-character name saved on an agent conversation comes back whole in the field after a reload | actor.lawyer | bug | Normal | retired |
| qa.ui.chat-threads.title-long-content-agent | ui | long-content | A 120-character name in an agent conversation's header stays on one line and leaves Share and Comment in place | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.rail-narrow-1024-768 | ui | narrow | At 1024 and 768 wide the rail's History header, See All and rows stay whole | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.rename-narrow-1024-768 | ui | narrow | At 1024 and 768 wide the Rename Chat dialog keeps its field, Cancel and Update whole | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.title-narrow-1024-768 | ui | narrow | At 1024 and 768 wide the header keeps the name, its caret and the header's controls inside it | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.rail-normal-no-chat-store-rows | ui | normal | A conversation of the chat store started this visit is not listed in the rail's History | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.rail-normal-pinned-above-history | ui | normal | The rail shows Pinned above History, each row only the conversation's name | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.rename-normal-from-agent-header | ui | normal | Rename in an agent conversation's title menu opens the one Rename Chat dialog, filled, focused, caret at the end | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.title-normal-agent-menu | ui | normal | An agent conversation's name menu offers Pin (P), Rename (R) and, under a rule, Delete (D) as a danger item | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.rail-transition-fold | ui | transition | Folding History by its header changes no address, and a folded list cannot be reached by Tab | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.rename-transition-one-dialog | ui | transition | Pressing Rename opens exactly one dialog, and every way out removes it | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.title-transition-menu-opens-and-closes | ui | transition | The name menu opens under the title, one at a time, and closes on Escape or an outside click | actor.lawyer | pm | Normal | active |
| qa.ui.chat-threads.rail-words | ui | words | The rail's History words match the book letter for letter | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.rename-words | ui | words | The Rename Chat dialog reads Rename Chat, Chat name, Cancel, Update and Close letter for letter | actor.lawyer | bug | Normal | active |
| qa.ui.chat-threads.title-words-chat-store-menu | ui | words | A chat-store conversation's name menu reads Pin (off, with its reason), Mark as unread, Rename and Delete | actor.lawyer | bug | Normal | active |

## Screens no feature names: part-1-chat (`feat.part-1-chat-screens`, part-1-chat)

47 cases: ui 37, flow 0, access 10, api 0.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.part-1-chat-screens.login-returnto-after-session-ended | access | deep-link | A person whose session ended who opens a page by its address lands on /login, and after signing in is on that page; a hidden section's address lands on New Chat | actor.lawyer | bug | Privacy | stale |
| qa.access.part-1-chat-screens.login-returnto-never-leaves-the-app | access | deep-link | A returnTo that names another site or a sign-in page lands on the app's first screen after sign-in | actor.lawyer | pm | Privacy | active |
| qa.access.part-1-chat-screens.login-session-drops-mid-page | access | part-way | When the session ends while a person is on History, the next read takes them to /login and signing in brings them back to /history | actor.lawyer | pm | Privacy | stale |
| qa.access.part-1-chat-screens.history-reload-starts-on-most-recent | access | reload | Reloading /history after picking Z to A opens on Most Recent again, with nothing typed in search | actor.lawyer | bug | Normal | active |
| qa.access.part-1-chat-screens.login-sign-out-lands-on-login | access | ripple | Log out from the rail asks Are you sure, and Log out lands on the app's own /login with no return address | actor.lawyer | bug | Privacy | active |
| qa.access.part-1-chat-screens.login-sign-out-second-tab | access | second-tab | After Log out in one tab, a second tab still on History lands on /login at its next read | actor.lawyer | pm | Privacy | active |
| qa.access.part-1-chat-screens.login-slow-network-signing-in-holds | access | slow-network | On a slow network, a sign-in that goes through keeps Signing in… until the next page opens and never flashes Continue | actor.lawyer | bug | Normal | active |
| qa.access.part-1-chat-screens.history-legal-admin-reaches-row-and-delete-r | access | who-may | A legal admin opens History, finds their own conversation, and its ⋮ reaches Rename, Delete and the Delete chat question | actor.legal-admin | bug | Normal | active |
| qa.access.part-1-chat-screens.history-requester-reaches-row-and-delete-r | access | who-may | A requester opens History, finds their own conversation, and its ⋮ reaches Rename, Delete and the Delete chat question | actor.requester | bug | Normal | active |
| qa.access.part-1-chat-screens.login-signed-in-person-opens-login | access | who-may | A person who is already signed in and opens /login is taken into the app rather than shown the sign-in card | actor.lawyer | pm | Privacy | active |
| qa.ui.part-1-chat-screens.forgot-empty-box-sends-nothing | ui | empty | Send Reset Link with an empty box sends nothing and the browser asks for the username | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.login-empty-boxes-named | ui | empty | Continue with empty boxes names the empty box under it, puts the cursor there and sends nothing | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.update-empty-names-unmet-rules | ui | empty | Submit with both boxes empty names the rules not met above the boxes and sends nothing | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.forgot-error-reason-and-clears | ui | error | A refused reset shows the platform's reason, or Couldn’t send reset link when it gives none, and typing clears it | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.login-error-no-providers | ui | error | When the providers read fails the card says Sorry, we could not fetch the login details.; when the app has none it says No sign-in methods are configured | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.login-error-refusal-words | ui | error | A refused sign-in shows Signing in… with the boxes off while it runs, then only the platform's reason, and typing clears it | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.update-error-boxes-differ | ui | error | With every rule met but the two boxes different, Submit says Passwords do not match above the boxes and sends nothing | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.delete-chat-keyboard-cancel-has-focus | ui | keyboard | Cancel has the focus when the question opens, so Enter is no and deletes nothing | actor.lawyer | bug | One-way door | active |
| qa.ui.part-1-chat-screens.history-keyboard-row-and-menu | ui | keyboard | Tab reaches each row, Enter on a focused row opens its conversation, and the row's ⋮ shows on focus | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.login-keyboard-tab-and-enter | ui | keyboard | Tab walks the sign-in card in order and Enter in a box presses Continue | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.user-turn-keyboard-reaches-copy-and-edit | ui | keyboard | Tab reaches Copy and Edit under your message, each with a visible focus ring | actor.lawyer | pm | Normal | active |
| qa.ui.part-1-chat-screens.delete-chat-loading-held-delete | ui | loading | While a confirmed delete runs, the question shows it is working and a second press sends nothing | actor.lawyer | pm | One-way door | active |
| qa.ui.part-1-chat-screens.forgot-loading-send-held | ui | loading | While the reset call runs, Send Reset Link is off and keeps its words | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.history-loading-held-reads | ui | loading | While both lists are read the History page says Loading your chats… in one line, with no table | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.login-loading-providers-held | ui | loading | While the app's sign-in providers are read, the right half is one spinner labelled Loading and the brand is already drawn | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.update-loading-policy-held | ui | loading | Until the app's password policy is read, Submit is off | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.history-long-content-long-name | ui | long-content | A conversation with a 200-letter name stays on one row and does not push Time & Date off | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.delete-chat-narrow-768 | ui | narrow | At 768 wide the Delete chat question fits inside the window with both buttons whole | actor.lawyer | pm | One-way door | active |
| qa.ui.part-1-chat-screens.forgot-narrow-768 | ui | narrow | At 768 wide the Forgot your password card sits under the brand, whole, with no sideways scroll | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.history-narrow-1024-and-768 | ui | narrow | At 1024 and 768 wide the History table keeps both columns whole with no sideways scroll | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.login-narrow-1024-and-768 | ui | narrow | At 1024 wide the two halves sit side by side; at 768 the brand sits above the card, with no sideways scroll | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.update-narrow-768 | ui | narrow | At 768 wide the Update password card sits under the brand, whole, with no sideways scroll | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.forgot-resend-email-has-no-row | ui | normal | The Check your email card's Resend email button: the book names no such control | actor.lawyer | pm | Normal | active |
| qa.ui.part-1-chat-screens.login-normal-two-halves | ui | normal | The sign-in page draws the brand on the left and the card on the right, with Forgot password? linking to /forgot-password | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.user-turn-copy-puts-words-on-clipboard | ui | normal | Copy under your own message puts exactly that message's words on the clipboard | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.delete-chat-transition-dimmed-and-centred | ui | transition | The question opens once in the middle of the screen over a dimmed page, and closes with no trace | actor.lawyer | bug | One-way door | active |
| qa.ui.part-1-chat-screens.forgot-transition-check-your-email | ui | transition | A reset that goes through turns the card to Check your email in place, with Back to Login as a dark button | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.history-transition-new-sort-fades-old-rows | ui | transition | A new sort keeps the rows on screen, faded, until the new order lands, with no blank between | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.login-transition-show-password | ui | transition | The eye at the end of the second box shows what was typed, turns to Hide password, and hides it again | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.update-transition-each-eye | ui | transition | Each box's eye shows and hides only its own box | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.user-turn-edit-in-an-agent-conversation | ui | transition | Edit under your message in a playbook's conversation opens an Update message box; the book says Edit is a stub | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.delete-chat-words | ui | words | The Delete chat question reads its title, its for-ever line, Cancel, and a danger Delete | actor.lawyer | bug | One-way door | active |
| qa.ui.part-1-chat-screens.forgot-normal-and-words | ui | words | The Forgot your password card shows the platform's words, a Username box, Send Reset Link and a Back to Login link to /login | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.history-words | ui | words | The History page's heading, line, search box, sort button and column heads match the book | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.login-words | ui | words | Every word on the sign-in card and brand half matches the book letter for letter | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.update-normal-and-words | ui | words | Update password shows the platform's words, two dotted boxes with an eye each, Submit, and nothing listed under the boxes | actor.lawyer | bug | Normal | active |
| qa.ui.part-1-chat-screens.user-turn-words | ui | words | Under your own message, the bubble sits on the right with Copy and Edit under it | actor.lawyer | bug | Normal | active |

## Screens no feature names: part-2-playbooks (`feat.part-2-playbooks-screens`, part-2-playbooks)

33 cases: ui 24, flow 0, access 9, api 0.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.part-2-playbooks-screens.routes-gone-back | access | back | Browser Back to a playbook just deleted goes to the list and opens nothing | actor.legal-admin | pm | Normal | active |
| qa.access.part-2-playbooks-screens.blocked-deep-link-link-page | access | deep-link | A requester left out of a Restricted playbook gets the no-access page on its link, and an Admin sees it | actor.requester | bug | Privacy | retired |
| qa.access.part-2-playbooks-screens.routes-new-deep-link | access | deep-link | /playbooks/new opened by its address is the Build with AI page, never read as a playbook key | actor.lawyer | bug | Normal | active |
| qa.access.part-2-playbooks-screens.comments-offline-write | access | offline | A comment sent while offline says it was not saved and the box keeps its words | actor.lawyer | bug | Normal | active |
| qa.access.part-2-playbooks-screens.details-reload | access | reload | A reload on the link page opens the same published version again, read only, with no flash of a blocked page | actor.requester | bug | Normal | active |
| qa.access.part-2-playbooks-screens.routes-reload-on-key | access | reload | A reload on /playbooks/<key> opens the same playbook again over the list | actor.lawyer | bug | Normal | active |
| qa.access.part-2-playbooks-screens.comments-requester-who-may | access | who-may | A requester in the audience may comment, and gets Edit and Delete on her own thread only | actor.requester | bug | Privacy | active |
| qa.access.part-2-playbooks-screens.create-non-legal-who-may | access | who-may | A Non-Legal person who opens /playbooks/new by its address is not let build a playbook | actor.requester | bug | One-way door | active |
| qa.access.part-2-playbooks-screens.details-clone-who-may | access | who-may | On the link page a Legal viewer's name menu holds Clone; a Non-Legal viewer's holds none | actor.requester | bug | One-way door | active |
| qa.ui.part-2-playbooks-screens.comments-spot-changed | ui | deleted-item | A thread whose clause was deleted stays in the panel and says The spot this was left on has changed | actor.lawyer | bug | Normal | active |
| qa.ui.part-2-playbooks-screens.comments-empty | ui | empty | A playbook with no thread opens the panel on No comments yet and the way to start one | actor.lawyer | bug | Normal | active |
| qa.ui.part-2-playbooks-screens.comments-read-failed | ui | error | A failed comments read says why and shows no old thread with live buttons | actor.lawyer | bug | Normal | active |
| qa.ui.part-2-playbooks-screens.create-sharepoint-unavailable | ui | error | With the organization's SharePoint giving no token, the + menu greys its row as SharePoint isn’t available | actor.lawyer | pm | Normal | active |
| qa.ui.part-2-playbooks-screens.blocked-keyboard | ui | keyboard | Tab reaches Back to artifacts and Enter on it opens the Playbooks list | actor.lawyer | bug | Normal | active |
| qa.ui.part-2-playbooks-screens.create-keyboard-back | ui | keyboard | Tab reaches the Playbooks button and Enter on it goes back to the list | actor.lawyer | bug | Normal | active |
| qa.ui.part-2-playbooks-screens.details-home-goes-where | ui | keyboard | Home on a link page opened by its address, pressed by keyboard, goes to the Playbooks list | actor.lawyer | bug | Normal | active |
| qa.ui.part-2-playbooks-screens.blocked-not-before-read | ui | loading | While the link page's read is held, the no-access page is not drawn yet and no playbook text shows | actor.requester | bug | Privacy | active |
| qa.ui.part-2-playbooks-screens.comments-loading | ui | loading | While the first comments read is held the panel says Loading the comments… | actor.lawyer | bug | Normal | active |
| qa.ui.part-2-playbooks-screens.blocked-narrow | ui | narrow | The blocked page fits at 1024 and 768 wide with its button whole | actor.lawyer | pm | Normal | active |
| qa.ui.part-2-playbooks-screens.comments-narrow-tips | ui | narrow | In a narrow panel the Open and Resolved tabs still say what they are on hover | actor.lawyer | bug | Normal | active |
| qa.ui.part-2-playbooks-screens.create-narrow | ui | narrow | The Build with AI page fits at 1024 and 768 wide | actor.lawyer | pm | Normal | active |
| qa.ui.part-2-playbooks-screens.details-narrow | ui | narrow | The link page fits at 1024 and 768 wide, its bar whole | actor.lawyer | pm | Normal | active |
| qa.ui.part-2-playbooks-screens.blocked-no-access-normal | ui | normal | The no-access page names no playbook and holds one alert, one title and one button | actor.requester | bug | Privacy | active |
| qa.ui.part-2-playbooks-screens.comments-version-on-view | ui | normal | On an older version the panel holds only that version's threads and the Comment count counts only them | actor.lawyer | bug | Normal | active |
| qa.ui.part-2-playbooks-screens.create-normal-r | ui | normal | The Build with AI page draws at once with its heading, an empty ask box, and a + menu whose SharePoint row comes after Upload folder | actor.lawyer | bug | Normal | active |
| qa.ui.part-2-playbooks-screens.details-lead-home-or-back | ui | normal | The link page opened by its address shows Home and no rail; opened from the list it shows Back | actor.lawyer | bug | Normal | active |
| qa.ui.part-2-playbooks-screens.routes-normal | ui | normal | /playbooks draws the list; /playbooks/<key> draws the playbook full screen over the list | actor.lawyer | bug | Normal | active |
| qa.ui.part-2-playbooks-screens.blocked-back-transition | ui | transition | Back to artifacts on the chat route's no-access page lands on the Playbooks list with nothing of the blocked page left | actor.requester | bug | Privacy | active |
| qa.ui.part-2-playbooks-screens.create-send-transition | ui | transition | Sending a brief opens the playbook chat with the brief as its first turn and writes no playbook yet | actor.lawyer | bug | Normal | active |
| qa.ui.part-2-playbooks-screens.details-back-to-list | ui | transition | Back on a link page opened from the list closes it and lands on the Playbooks list | actor.lawyer | bug | Normal | active |
| qa.ui.part-2-playbooks-screens.blocked-broken-words | ui | words | A link name nobody holds shows the broken-link title and its one line, letter for letter | actor.lawyer | bug | Normal | active |
| qa.ui.part-2-playbooks-screens.blocked-pm-words | ui | words | The blocked page's button and the no-access line use the PM's words, not the enterprise chat's | actor.requester | pm | Normal | active |
| qa.ui.part-2-playbooks-screens.create-words | ui | words | Build with AI opens on the quill, Create a new Playbook, and the ask box's words | actor.lawyer | bug | Normal | active |

## Copy, archive, delete and hand over a playbook (`feat.playbooks-archive-and-delete`, part-2-playbooks)

90 cases: ui 37, flow 14, access 18, api 21.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.playbooks-archive-and-delete.deep-link-archived-owner | access | deep-link | Opening an archived playbook's address directly shows the owner the band with Restore | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-archive-and-delete.old-owner-sees-published-as-audience-r | access | deep-link | After handing over a published playbook, its old owner opens its address and reads it like any viewer | actor.lawyer | bug | One-way door | active |
| qa.access.playbooks-archive-and-delete.offline-delete | access | offline | A delete sent offline puts the row back and says the playbook could not be deleted | actor.legal-admin | bug | One-way door | active |
| qa.access.playbooks-archive-and-delete.archive-ripple-audience-viewer | access | ripple | After an archive, does a workspace viewer who is not an editor still see the playbook? | actor.lawyer | pm | Normal | active |
| qa.access.playbooks-archive-and-delete.archive-ripple-request-r | access | ripple | Archiving a playbook leaves a request's playbook id as it was | actor.legal-admin | bug | Normal | active |
| qa.access.playbooks-archive-and-delete.delete-ripple-chat-address | access | ripple | A deleted playbook's chat address still opens, with no playbook beside it | actor.legal-admin | pm | One-way door | active |
| qa.access.playbooks-archive-and-delete.delete-ripple-open-canvas | access | ripple | A playbook open in a canvas that an Admin deletes in another tab reads This playbook no longer exists. on its next read | actor.legal-admin | bug | One-way door | retired |
| qa.access.playbooks-archive-and-delete.delete-ripple-request-r | access | ripple | Deleting a playbook leaves a request's playbook id in place, pointing at nothing | actor.legal-admin | bug | One-way door | active |
| qa.access.playbooks-archive-and-delete.duplicate-row-copy-clears-old-ids-r | access | ripple | A list Duplicate of another's imported playbook carries no old member key and no agent ids, and is stamped with the copier | actor.lawyer | bug | Normal | retired |
| qa.access.playbooks-archive-and-delete.second-tab-archive-again | access | second-tab | Archive pressed in a stale second tab is refused as already archived and writes nothing | actor.legal-admin | bug | Normal | active |
| qa.access.playbooks-archive-and-delete.slow-network-delete | access | slow-network | On a slow network the row leaves at once but Deleted “<name>” shows only after the answer | actor.legal-admin | bug | One-way door | active |
| qa.access.playbooks-archive-and-delete.admin-archives-from-row | access | who-may | A Legal Admin archives another's playbook from its list row, and the message names it | actor.legal-admin | bug | One-way door | active |
| qa.access.playbooks-archive-and-delete.admin-deletes-own-playbook-r | access | who-may | A Legal Admin who owns a playbook is offered Delete and deletes it, as an Admin | actor.legal-admin | bug | One-way door | active |
| qa.access.playbooks-archive-and-delete.admin-hands-over-archived-r | access | who-may | A Legal Admin hands another's archived playbook to a Legal Junior, and the old owner no longer sees it | actor.legal-admin | bug | One-way door | active |
| qa.access.playbooks-archive-and-delete.admin-no-duplicate-on-anothers-draft-r | access | who-may | A Legal Admin's row menu on another's never-published draft offers no Duplicate | actor.legal-admin | bug | Normal | active |
| qa.access.playbooks-archive-and-delete.admin-restores-from-title-menu-r | access | who-may | A Legal Admin restores another's archived playbook from its title menu, and it comes back as a draft | actor.legal-admin | bug | Normal | active |
| qa.access.playbooks-archive-and-delete.lawyer-owner-refused | access | who-may | The run's lawyer, owner of the playbook, is offered no Archive or Delete and a hand-sent delete or archive is refused | actor.lawyer | bug | One-way door | retired |
| qa.access.playbooks-archive-and-delete.owner-restores-from-row | access | who-may | The owner restores their archived playbook from its list row, and it comes back as a draft | actor.lawyer | pm | Normal | active |
| qa.api.playbooks-archive-and-delete.archived-left-out-of-live-read | api | after | After a Legal Admin archives a published playbook, the read of live playbooks that a new review picks from no longer holds it | actor.legal-admin | bug | Normal | active |
| qa.api.playbooks-archive-and-delete.copy-survives-source-delete | api | after | A copy made before its source is deleted keeps its row, its 2 clauses and its version row | actor.legal-admin | bug | One-way door | active |
| qa.api.playbooks-archive-and-delete.restore-live-playbook-refused | api | bad-input | A restore sent for a published playbook that is not archived is refused, and it stays published | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-archive-and-delete.delete-blank-key-refused | api | empty-input | A delete with a blank key is refused and deletes nothing | actor.legal-admin | bug | One-way door | active |
| qa.api.playbooks-archive-and-delete.admin-archives-anothers-published | api | happy | A Legal Admin archives another's published playbook: only the status changes, and its clauses, version, link name and audience stay | actor.legal-admin | bug | Normal | active |
| qa.api.playbooks-archive-and-delete.admin-deletes-own-published | api | happy | A Legal Admin deletes a published playbook they own: the playbook, its clauses and its version are all gone, and nothing is archived instead | actor.legal-admin | bug | One-way door | active |
| qa.api.playbooks-archive-and-delete.duplicate-own-draft-stored | api | happy | The owner's copy of their own 3-clause draft is a version 1 draft with 3 clauses under its own key, one version row 'Copied from <name>', and no chat, people or link name | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-archive-and-delete.owner-restores-keeps-link-and-version | api | happy | The owner restores their archived published playbook and it comes back a draft with its published version, link name and audience kept | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-archive-and-delete.save-after-delete-refused | api | linked-gone | A clause save from the owner after a Legal Admin deleted the playbook is refused and writes no orphan clause row | actor.lawyer | bug | One-way door | active |
| qa.api.playbooks-archive-and-delete.non-owner-may-not-copy-a-draft | api | not-allowed | A second lawyer's copy of another's never-published draft is refused and makes no copy | actor.lawyer-2 | bug | Privacy | active |
| qa.api.playbooks-archive-and-delete.non-owner-may-not-copy-the-live-clauses | api | not-allowed | A second lawyer's copy of a published playbook sent with no version (its draft clauses) is refused | actor.lawyer-2 | bug | Privacy | active |
| qa.api.playbooks-archive-and-delete.delete-unknown-key-refused | api | not-found | A delete of a key that names no playbook is refused with No playbook found with key | actor.legal-admin | bug | Normal | active |
| qa.api.playbooks-archive-and-delete.duplicate-source-gone | api | not-found | Duplicate of a playbook that was just deleted is refused and makes no copy | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-archive-and-delete.copy-clears-audience-and-people | api | ripple | A Legal Admin's copy of a playbook shared with named people carries its description but no audience and no people | actor.legal-admin | bug | Privacy | active |
| qa.api.playbooks-archive-and-delete.duplicate-copy-clears-old-ids | api | ripple | A lawyer's copy of another's published playbook that holds an agent id and a chat carries neither, and is stamped with the copier | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-archive-and-delete.archive-again-refused | api | same-time | Archive sent again on an archived playbook is refused as already archived and leaves updated_at as it was | actor.legal-admin | bug | Normal | active |
| qa.api.playbooks-archive-and-delete.delete-twice-same-time | api | same-time | Two deletes of one playbook sent at the same moment leave no playbook, clause or version row, and a later delete is refused with No playbook found with key | actor.legal-admin | bug | One-way door | active |
| qa.api.playbooks-archive-and-delete.duplicate-two-at-once | api | same-time | Two copies of one playbook with one name sent at the same moment both exist, under two keys, the second ending -2 | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-archive-and-delete.restore-twice-refused | api | same-time | A second restore of a playbook that is already back in drafts is refused with is not archived, and it stays a draft | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-archive-and-delete.admin-restores-anothers-published | api | who-may | A Legal Admin restores another's archived published playbook, and it comes back a draft with its published version and link name kept | actor.legal-admin | bug | Normal | active |
| qa.api.playbooks-archive-and-delete.junior-copies-published-version | api | who-may | A Legal Junior copies another's published version: a draft they own, version 1, with one version row 'Copied from <name> version 1' | actor.lawyer-junior | bug | Normal | active |
| qa.flow.playbooks-archive-and-delete.archived-not-picked-by-review | flow | after | After an archive, a new review cannot pick the archived playbook | actor.legal-admin | bug | Normal | active |
| qa.flow.playbooks-archive-and-delete.copy-survives-source-delete | flow | after | A copy made before the source is deleted keeps its clauses and its own key | actor.legal-admin | bug | One-way door | active |
| qa.flow.playbooks-archive-and-delete.restore-breaks-link-page | flow | after | After a restore to drafts, the playbook's link page no longer opens it for others | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-archive-and-delete.duplicate-blank-name | flow | empty-input | A playbook with no name is copied as Untitled playbook copy | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-archive-and-delete.delete-step-fails-half-way | flow | half-way | A delete whose version step fails leaves the clauses gone, puts the playbook back, and a second Delete finishes it | actor.legal-admin | bug | One-way door | active |
| qa.flow.playbooks-archive-and-delete.duplicate-own-draft | flow | happy | The owner duplicates their own draft from the list and gets a draft copy at version 1 with every clause | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-archive-and-delete.hand-over-draft | flow | happy | The owner hands a draft to another Legal user, who owns it, and the old owner no longer sees it | actor.lawyer | bug | One-way door | active |
| qa.flow.playbooks-archive-and-delete.delete-writes-history-of-ids | flow | history | A delete writes one history row of ids: who, which playbook key, and when, with no name | actor.legal-admin | bug | Privacy | active |
| qa.flow.playbooks-archive-and-delete.save-after-delete-refused | flow | linked-gone | Typing saved from a second tab after the playbook was deleted is refused, kept on screen, and writes no orphan clause | actor.legal-admin | bug | One-way door | active |
| qa.flow.playbooks-archive-and-delete.duplicate-source-gone | flow | not-found | Duplicate on a row whose playbook was deleted in another tab is refused with No playbook found with key | actor.legal-admin | bug | Normal | active |
| qa.flow.playbooks-archive-and-delete.delete-twice-two-tabs | flow | same-time | The second of two deletes is refused with No playbook found with key, and the row goes after a re-read | actor.legal-admin | bug | One-way door | active |
| qa.flow.playbooks-archive-and-delete.duplicate-two-at-once | flow | same-time | Two copies of one playbook made in the same second get two keys, the second ending -2 | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-archive-and-delete.hand-over-two-tabs | flow | same-time | The second of two hand-overs from two tabs is refused because the asker no longer owns the playbook | actor.lawyer | bug | One-way door | active |
| qa.flow.playbooks-archive-and-delete.restore-twice-two-tabs | flow | same-time | A second restore from a stale tab is refused and the playbook stays a draft | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-archive-and-delete.gone-address | ui | deleted-item | The address of a deleted playbook says This playbook no longer exists. | actor.lawyer | bug | Normal | retired |
| qa.ui.playbooks-archive-and-delete.list-deleted-row-and-counts | ui | deleted-item | A deleted playbook is gone from the table and from the tab counts | actor.legal-admin | bug | One-way door | active |
| qa.ui.playbooks-archive-and-delete.confirm-untitled-name | ui | empty | A playbook with no name is named Untitled playbook in the Delete Playbook question | actor.legal-admin | pm | Normal | active |
| qa.ui.playbooks-archive-and-delete.archive-save-fails-first | ui | error | When unsaved typing cannot be saved, Archive stops and says so, and the playbook stays as it was | actor.legal-admin | bug | Normal | active |
| qa.ui.playbooks-archive-and-delete.gate-clone-fails | ui | error | A Clone that fails says Couldn't clone this artifact. Try again. and stays on the gate | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-archive-and-delete.list-duplicate-fails | ui | error | A failed Duplicate says Couldn't duplicate this playbook. Try again. and adds no row | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-archive-and-delete.restore-fails | ui | error | A restore that fails says This playbook could not be changed. and the playbook stays archived | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-archive-and-delete.confirm-keyboard-focus | ui | keyboard | The Delete Playbook question opens with the focus on Cancel, and Enter there deletes nothing | actor.legal-admin | bug | One-way door | active |
| qa.ui.playbooks-archive-and-delete.gate-keyboard | ui | keyboard | Tab reaches Clone on the gate and Enter presses it once | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-archive-and-delete.list-row-menu-keyboard | ui | keyboard | A row menu opens and runs Duplicate from the keyboard | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-archive-and-delete.title-menu-keyboard | ui | keyboard | The title menu opens and runs Archive from the keyboard alone | actor.legal-admin | pm | Normal | active |
| qa.ui.playbooks-archive-and-delete.archiving-held | ui | loading | While the archive call is out the item reads Archiving… and is greyed, and a second press sends nothing | actor.legal-admin | bug | Normal | active |
| qa.ui.playbooks-archive-and-delete.gate-cloning-held | ui | loading | Clone reads Cloning… and is disabled while the copy is made | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-archive-and-delete.gate-loading | ui | loading | The chat address shows one loader labelled Opening this chat… until it knows who may enter | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-archive-and-delete.list-duplicating-held | ui | loading | A row's Duplicate reads Duplicating… while the copy is made, and a second pick makes no second copy | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-archive-and-delete.restoring-held | ui | loading | While the restore call is out Restore reads Restoring… and cannot be pressed again | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-archive-and-delete.archive-long-name-message | ui | long-content | The archive message names a 64-character playbook in full | actor.legal-admin | pm | Normal | active |
| qa.ui.playbooks-archive-and-delete.confirm-long-unbroken-name | ui | long-content | A 64-character name with no spaces wraps inside the Delete Playbook question | actor.legal-admin | bug | Normal | active |
| qa.ui.playbooks-archive-and-delete.list-long-copy-name | ui | long-content | The copy of a 64-character playbook shows its whole name plus copy in the Name cell or its tooltip | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-archive-and-delete.archived-band-narrow | ui | narrow | The Archived band and its Restore button fit at 1024 and 768 px wide | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-archive-and-delete.confirm-narrow | ui | narrow | The Delete Playbook question fits at 1024 and at 768 px wide | actor.legal-admin | bug | Normal | active |
| qa.ui.playbooks-archive-and-delete.gate-narrow | ui | narrow | The chat gate's words and Clone fit at 1024 and 768 px wide | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-archive-and-delete.list-row-menu-narrow | ui | narrow | A row menu near the right edge opens fully on screen at 1024 and 768 px wide | actor.legal-admin | pm | Normal | active |
| qa.ui.playbooks-archive-and-delete.archived-band-owner | ui | normal | The owner of an archived playbook sees the Archived band with Restore, and the title menu offers Restore and no Archive or Delete | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-archive-and-delete.confirm-normal-layout | ui | normal | The Delete Playbook question opens over the list with Cancel on the left and Delete on the right | actor.legal-admin | bug | One-way door | active |
| qa.ui.playbooks-archive-and-delete.gate-normal-clone | ui | normal | A Legal lawyer who opens another's published playbook chat sees the gate with Clone | actor.lawyer | bug | Normal | retired |
| qa.ui.playbooks-archive-and-delete.list-lawyer-own-row-menu | ui | normal | A Legal lawyer's own row offers Duplicate and neither Archive nor Delete | actor.lawyer | bug | One-way door | active |
| qa.ui.playbooks-archive-and-delete.title-menu-admin-normal | ui | normal | A Legal Admin's title menu on another's playbook holds Archive, then Delete below a rule, and no Clone | actor.legal-admin | bug | One-way door | active |
| qa.ui.playbooks-archive-and-delete.confirm-delete-transition | ui | transition | After Delete in the question the dialog closes and the row leaves the list at once, and does not flash back | actor.legal-admin | bug | One-way door | active |
| qa.ui.playbooks-archive-and-delete.gate-clone-lands | ui | transition | Clone moves to the copy's own address and says You're now viewing your copy. | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-archive-and-delete.list-duplicate-glow | ui | transition | Duplicate keeps the list on screen and the copy's row glows once when it lands | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-archive-and-delete.restore-transition | ui | transition | After Restore the band goes, the sheet opens for typing and the list shows Draft, with no reload | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-archive-and-delete.confirm-deleted-toast-words | ui | words | After a delete the message reads Deleted “<name>” with no Undo button | actor.legal-admin | bug | One-way door | active |
| qa.ui.playbooks-archive-and-delete.gate-words | ui | words | The gate's heading and sentence read as the screen index quotes them today | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-archive-and-delete.list-admin-row-menu-words | ui | words | A Legal Admin's row menu reads Duplicate, Archive, Copy Link, Download, then Delete below a rule; an archived row shows Restore in Archive's slot | actor.legal-admin | pm | Normal | active |
| qa.ui.playbooks-archive-and-delete.restore-words-never-published-r | ui | words | Restoring a never-published playbook says Restored to drafts., letter for letter | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-archive-and-delete.restore-words-published | ui | words | Restoring a once-published playbook says Restored to drafts., never that it is published again | actor.lawyer | bug | Normal | retired |

## Build and change a playbook (`feat.playbooks-build`, part-2-playbooks)

146 cases: ui 28, flow 20, access 15, api 83.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.playbooks-build.back-after-build | access | back | Browser back after Build manually returns to the list with the new draft in it, and makes no second draft | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-build.deep-link-new-draft | access | deep-link | A new draft's own address, opened in a fresh tab, opens it full screen and editable | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-build.large-paste-starting-position | access | large-input | A 20000-character paste into Starting Position is saved whole, nothing cut | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-build.reload-inside-700ms | access | reload | A reload within 700 ms of typing loses that typing; a reload after the save keeps it | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-build.add-keeps-playbook-row-r | access | ripple | Adding a clause writes a row naming the playbook and changes nothing on the playbook row but its last change | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-build.import-keeps-citing-review-r | access | ripple | When Clavia drops a clause a contract review cites, the review keeps grading it against the version it pinned | actor.lawyer | bug | One-way door | active |
| qa.access.playbooks-build.import-ripple-drops-clause | access | ripple | When Clavia drops a clause in the chat, the import deletes our clause row | actor.lawyer | bug | One-way door | active |
| qa.access.playbooks-build.second-tab-unsaved-typing-kept | access | second-tab | When another tab changes a clause while this tab has unsaved typing, both changes show and are saved | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-build.slow-network-fast-typing | access | slow-network | On slow 3g, a fast-typed Not acceptable line is saved whole, every character in order | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-build.archived-sheet-read-only | access | who-may | An archived playbook's sheet, title and description are read only and say it is archived | actor.lawyer | bug | Privacy | active |
| qa.access.playbooks-build.clavia-change-stamps-r | access | who-may | A clause change Clavia makes from the chat stamps a published playbook, so Publish offers Publish Changes | actor.clavia | bug | Normal | active |
| qa.access.playbooks-build.legal-admin-edits-anothers | access | who-may | A Legal Admin edits a clause on a lawyer's playbook without being shared on it | actor.legal-admin | bug | Privacy | active |
| qa.access.playbooks-build.non-legal-direct-create-refused | access | who-may | A Non-Legal person's direct call to the create automation is refused and writes nothing | actor.requester | bug | Privacy | retired |
| qa.access.playbooks-build.non-legal-sees-no-new-playbook | access | who-may | A Non-Legal person sees no New Playbook, in the header or the empty list | actor.requester | bug | Privacy | retired |
| qa.access.playbooks-build.viewer-sees-no-write-controls | access | who-may | A lawyer who may only view a published playbook sees no box, grip, bin or add control | actor.lawyer | bug | Privacy | active |
| qa.api.playbooks-build.add-new-section-at-end | api | after | add_clause under a new section name puts one blank clause in a second section at the end | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.delete-fallback-moves-up | api | after | The edit a fallback delete sends stores the later fallback one place up and the last place blank | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.description-saved | api | after | set_description stores the description and moves the playbook's last change | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.remove-whole-section | api | after | remove_clauses with every key of a section deletes the section's rows in one call | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.reorder-section-moves-whole | api | after | A reorder that puts a section first moves it with its clauses in their order | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.add-taken-key-refused | api | bad-input | add_clause with a clause key already on the playbook is refused | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.create-bad-key-refused | api | bad-input | A create with a key that is not playbook- and lower-case letters or digits is refused | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.create-taken-key-refused | api | bad-input | A second create with a key already in use is refused and the first playbook is untouched | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.live-name-taken-refused | api | bad-input | Renaming a published playbook to another published playbook's name, in other case, is refused | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.remove-other-playbooks-clause-ignored | api | bad-input | remove_clauses sent for one playbook never deletes a clause of another playbook | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.rename-same-name-writes-nothing | api | bad-input | A rename to the stored name writes nothing, so the last change does not move | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.reorder-missing-clause-refused | api | bad-input | A reorder that leaves a clause out of the list is refused and the order stays | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.section-rename-other-case-allowed | api | bad-input | rename_section to a name that differs from another section only in case is accepted | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.section-rename-taken-refused | api | bad-input | rename_section to another section's name is refused and both sections stay apart | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.unknown-field-refused | api | bad-input | edit_clause with a field the clause does not have is refused | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.words-kept-as-typed | api | bad-input | Clause words with outer spaces and a line break are stored exactly as sent | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.add-empty-fields-saves-blank-row | api | empty-input | add_clause with no words stores a blank clause row | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.blank-chat-id-refused | api | empty-input | A save-chat-id with a blank chat id is refused and stores nothing | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.create-no-key-server-makes-one | api | empty-input | A create with no key gets a server-made playbook- key | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.description-emptied-saved-empty | api | empty-input | Clearing the description stores it empty | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.rename-blank-name-refused | api | empty-input | A rename to an empty or all-spaces name is refused and the old name stays | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.section-rename-blank-refused | api | empty-input | rename_section to a blank name is refused | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.add-lands-after-a-clause | api | happy | add_clause after a clause puts the new clause right after it, and the ones below move down | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.build-blank-then-name-describe-write | api | happy | Build manually makes a version 1 draft with one blank General clause, and its name, description and clause words store as sent | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.edit-writes-only-sent-fields | api | happy | An edit that sends only the Starting Position keeps the Not acceptable another writer stored | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.owner-saves-chat-id | api | happy | The owner's save-chat-id stores the chat id on the playbook | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.remove-one-clause | api | happy | remove_clauses deletes the named clause row and leaves the others | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.rename-trims-ends | api | happy | A rename with spaces at the ends stores the name without them | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.reorder-carries-clause-to-other-section | api | happy | A reorder that moves a clause into another section stores its new section and the new order | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.section-rename-trims-and-renames-all | api | happy | rename_section writes the trimmed new name onto every clause of the section and leaves other sections alone | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.edit-stamps-published-playbook | api | history | A clause edit on a published playbook moves its last change and leaves status and versions alone | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.remove-stamps-playbook | api | history | A clause delete moves the playbook's last change | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.rename-and-back | api | history | A rename and the rename back (what Undo sends) leave the old name stored | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.edit-a-deleted-clause-refused | api | linked-gone | An edit to a clause another editor deleted is refused and does not write the clause again | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.import-gone-agent-playbook-skipped | api | linked-gone | An import of an agent playbook id that does not exist is skipped with a reason and writes nothing | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.archived-add-refused | api | not-allowed | add_clause on an archived playbook is refused | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.archived-description-refused | api | not-allowed | A description change on an archived playbook is refused | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.archived-edit-refused | api | not-allowed | edit_clause on an archived playbook is refused | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.archived-remove-refused | api | not-allowed | remove_clauses on an archived playbook is refused | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.archived-rename-refused | api | not-allowed | A rename that reaches an archived playbook is refused and the name stays | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.archived-reorder-refused | api | not-allowed | A reorder on an archived playbook is refused | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.archived-section-rename-refused | api | not-allowed | rename_section on an archived playbook is refused | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.lawyer-2-may-not-add-clause | api | not-allowed | An add_clause by a lawyer who does not own the playbook is refused and no row is made | actor.lawyer-2 | bug | Privacy | active |
| qa.api.playbooks-build.lawyer-2-may-not-describe | api | not-allowed | A description change by a lawyer who does not own the playbook is refused and nothing is stored | actor.lawyer-2 | bug | Privacy | active |
| qa.api.playbooks-build.lawyer-2-may-not-edit-clause | api | not-allowed | A clause edit by a lawyer who does not own the playbook is refused and the words stay | actor.lawyer-2 | bug | Privacy | active |
| qa.api.playbooks-build.lawyer-2-may-not-remove-clause | api | not-allowed | A clause delete by a lawyer who does not own the playbook is refused and the row stays | actor.lawyer-2 | bug | Privacy | active |
| qa.api.playbooks-build.lawyer-2-may-not-rename | api | not-allowed | A rename by a lawyer who does not own the playbook is refused and the name stays | actor.lawyer-2 | bug | Privacy | active |
| qa.api.playbooks-build.lawyer-2-may-not-rename-section | api | not-allowed | A section rename by a lawyer who does not own the playbook is refused and the name stays | actor.lawyer-2 | bug | Privacy | active |
| qa.api.playbooks-build.lawyer-2-may-not-reorder | api | not-allowed | A reorder by a lawyer who does not own the playbook is refused and nothing moves | actor.lawyer-2 | bug | Privacy | active |
| qa.api.playbooks-build.lawyer-2-may-not-save-chat-id | api | not-allowed | A chat id saved by a lawyer who does not own the playbook is refused and nothing is stored | actor.lawyer-2 | bug | Privacy | active |
| qa.api.playbooks-build.requester-may-not-add-clause | api | not-allowed | An add_clause by a Non-Legal person is refused and no row is made | actor.requester | bug | Privacy | active |
| qa.api.playbooks-build.requester-may-not-create | api | not-allowed | A Non-Legal person's direct call to create a playbook is refused and writes nothing | actor.requester | bug | Privacy | active |
| qa.api.playbooks-build.requester-may-not-describe | api | not-allowed | A description change by a Non-Legal person is refused and nothing is stored | actor.requester | bug | Privacy | active |
| qa.api.playbooks-build.requester-may-not-edit-clause | api | not-allowed | A clause edit by a Non-Legal person is refused and the words stay | actor.requester | bug | Privacy | active |
| qa.api.playbooks-build.requester-may-not-remove-clause | api | not-allowed | A clause delete by a Non-Legal person is refused and the row stays | actor.requester | bug | Privacy | active |
| qa.api.playbooks-build.requester-may-not-rename | api | not-allowed | A rename by a Non-Legal person is refused and the name stays | actor.requester | bug | Privacy | active |
| qa.api.playbooks-build.requester-may-not-rename-section | api | not-allowed | A section rename by a Non-Legal person is refused and the name stays | actor.requester | bug | Privacy | active |
| qa.api.playbooks-build.requester-may-not-reorder | api | not-allowed | A reorder by a Non-Legal person is refused and nothing moves | actor.requester | bug | Privacy | active |
| qa.api.playbooks-build.requester-may-not-save-chat-id | api | not-allowed | A chat id saved by a Non-Legal person is refused and nothing is stored | actor.requester | bug | Privacy | active |
| qa.api.playbooks-build.add-unknown-playbook-refused | api | not-found | add_clause on a playbook key that does not exist is refused and writes no row | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.chat-id-unknown-playbook-refused | api | not-found | A save-chat-id for a playbook that does not exist is refused and makes no row | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.rename-unknown-playbook-refused | api | not-found | A rename of a playbook key that does not exist is refused and makes no row | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.save-after-real-delete-refused | api | not-found | After a Legal Admin really deletes a draft, the owner's clause save is refused and writes no row | actor.lawyer | bug | One-way door | active |
| qa.api.playbooks-build.section-rename-unknown-refused | api | not-found | rename_section from a name no clause holds is refused | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.add-keeps-playbook-row | api | ripple | An added clause names its playbook by key and leaves the playbook's name, status and version as they were | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.remove-keeps-versions | api | ripple | Deleting a clause leaves the published version's snapshot holding it | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.first-chat-id-stays | api | same-time | Two chat ids saved at once leave one, and a later save keeps it | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.two-adds-at-once | api | same-time | Two add_clause calls at the same moment both land, each under its own key | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.two-creates-same-key-make-one | api | same-time | Two create calls with the same key at the same moment leave exactly one playbook | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.two-edits-different-fields-at-once | api | same-time | Two edits of different fields of one clause at the same moment both stand | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.two-renames-at-once | api | same-time | Two renames at the same moment leave one of the two names, whole | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.fifth-fallback-kept | api | too-many | A fifth fallback is stored as its own fallback | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.large-starting-position-kept | api | too-many | A 5000-character Starting Position is stored whole | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-build.legal-admin-adds | api | who-may | A Legal Admin's add_clause on a lawyer's playbook is stored | actor.legal-admin | bug | Privacy | active |
| qa.api.playbooks-build.legal-admin-creates | api | who-may | A Legal Admin's create makes a version 1 draft with one blank clause | actor.legal-admin | bug | Privacy | active |
| qa.api.playbooks-build.legal-admin-describes-anothers | api | who-may | A Legal Admin's description change on a lawyer's playbook is stored | actor.legal-admin | bug | Privacy | active |
| qa.api.playbooks-build.legal-admin-edits-anothers | api | who-may | A Legal Admin's clause edit on a lawyer's playbook is accepted and stored | actor.legal-admin | bug | Privacy | active |
| qa.api.playbooks-build.legal-admin-removes | api | who-may | A Legal Admin's remove_clauses on a lawyer's playbook is accepted | actor.legal-admin | bug | Privacy | active |
| qa.api.playbooks-build.legal-admin-renames-anothers | api | who-may | A Legal Admin's rename of a lawyer's playbook is accepted | actor.legal-admin | bug | Privacy | active |
| qa.api.playbooks-build.legal-admin-renames-section | api | who-may | A Legal Admin's rename_section on a lawyer's playbook is accepted | actor.legal-admin | bug | Privacy | active |
| qa.api.playbooks-build.legal-admin-reorders | api | who-may | A Legal Admin's reorder on a lawyer's playbook is accepted | actor.legal-admin | bug | Privacy | active |
| qa.api.playbooks-build.legal-admin-saves-chat-id | api | who-may | A Legal Admin's first chat on a lawyer's playbook is stored on it | actor.legal-admin | bug | Privacy | active |
| qa.api.playbooks-build.legal-junior-creates | api | who-may | A Legal Junior's create makes a draft | actor.lawyer-junior | bug | Privacy | active |
| qa.flow.playbooks-build.description-saves-and-is-found | flow | after | A description typed on the sheet is saved, and the list's search then finds the playbook by it | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-build.later-import-updates-silently | flow | after | A later change in the chat writes over the same playbook with no warning, and leaves status and version alone | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-build.section-rename-taken | flow | bad-input | A section renamed to another section's name says so and goes back to its old name | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-build.empty-fallback-not-saved | flow | empty-input | An Add Fallback card left empty is not saved and is gone on reopen | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-build.sheet-title-emptied | flow | empty-input | Emptying the sheet's title keeps the old name and writes nothing | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-build.create-stops-half-way | flow | half-way | A create whose clause write fails leaves a draft with no clause and says This playbook could not be created. | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-build.section-delete-fails-half-way | flow | half-way | A section delete whose save fails part way keeps the rows already deleted, shows the banner, and the next edit finishes it | actor.lawyer | bug | One-way door | active |
| qa.flow.playbooks-build.build-name-describe-write-reload | flow | happy | Build a playbook by hand end to end: name it, describe it, write a clause, add a fallback, and read it all back after a reload | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-build.build-with-ai-makes-draft | flow | happy | Build with AI makes a new draft from Clavia's playbook, owned by the person, and docks it beside the chat | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-build.carry-clause-to-other-section | flow | happy | A clause carried onto another section's clause lands just before it and takes that section's name | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-build.delete-fallback-moves-up | flow | happy | Deleting Fallback 2 moves Fallback 3 up, with no question and no Undo | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-build.section-rename-every-clause | flow | happy | Renaming a section trims the name and writes it onto every clause of it | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-build.clause-edit-stamps-published | flow | history | A clause edit on a published playbook stamps it, so the list shows it updated and Publish offers Publish Changes | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-build.rename-undo | flow | history | Undo on Renamed to “<name>” writes the old name back | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-build.edit-a-clause-deleted-elsewhere | flow | linked-gone | Typing into a clause another tab deleted makes the save fail with the banner, and nothing writes it back | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-build.archived-import-skipped | flow | not-allowed | A reply in an archived playbook's chat brings nothing in and says to restore it first | actor.lawyer | bug | Privacy | active |
| qa.flow.playbooks-build.save-after-real-delete-refused | flow | not-found | A save made after a Legal Admin really deleted the playbook is refused and the typing stays on screen | actor.lawyer | bug | One-way door | active |
| qa.flow.playbooks-build.double-build-manually | flow | same-time | Pressing Build manually twice in a second makes one draft | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-build.edit-keeps-other-writers-field | flow | same-time | An edit writes only the fields typed into, so another tab's change to another field stays | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-build.fallback-past-four | flow | too-many | Add Fallback stays offered after the fourth fallback, as the product has no ceiling | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-build.sheet-clause-deleted-elsewhere | ui | deleted-item | A clause another tab deletes goes from this sheet on the next read | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-build.chat-empty | ui | empty | A new Build with AI chat's box says Describe the playbook you need…, an existing chat's box Write a message… | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-build.sheet-empty | ui | empty | A playbook with no clauses says No clauses yet, with Add a clause and Add a section | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-build.sheet-search-empty | ui | empty | A clause search that finds nothing says No clause matches that search. | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-build.chat-import-error | ui | error | A bring-in that writes nothing says Clavia's playbook could not be brought in, with the reason | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-build.header-rename-fails | ui | error | A header rename that fails says Couldn't rename this artifact. Try again. with Retry, and the word artifact is a book mismatch | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-build.load-error | ui | error | A playbook whose read fails says This playbook could not be loaded. Check your connection and try again. | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-build.rename-dialog-error | ui | error | A rename that fails in the dialog says Couldn't rename this playbook. Try again. and keeps the old name | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-build.sheet-save-error | ui | error | A clause save that fails shows the banner and keeps the typing on screen | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-build.confirm-clause-keyboard | ui | keyboard | In the clause question the focus starts on Cancel, and Escape deletes nothing | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-build.section-name-escape | ui | keyboard | Escape in a section's name puts back the name it had and leaves the field | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-build.chat-loading | ui | loading | On a browser with no saved chat, Edit with chat holds the composer back with a loader until the stored chat is found | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-build.sheet-loading | ui | loading | A new draft opened on a slow network shows the grey frame with Opening the playbook…, and no fade-in | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-build.confirm-clause-normal | ui | normal | Delete Clause asks first, and nothing goes until Delete in the question | actor.lawyer | bug | One-way door | active |
| qa.ui.playbooks-build.confirm-section-normal | ui | normal | Delete Section names the section and how many clauses go, and Cancel keeps them all | actor.lawyer | bug | One-way door | active |
| qa.ui.playbooks-build.header-normal | ui | normal | Rename in the title menu puts the cursor in the header's name, and the new name saves | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-build.list-new-playbook | ui | normal | A lawyer on the Legal side sees New Playbook on the Playbooks list, and it opens the two-way menu | actor.lawyer | bug | Normal | retired |
| qa.ui.playbooks-build.menu-normal | ui | normal | The New Playbook menu shows Build with AI then Build manually, each with its line | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-build.rename-dialog-normal | ui | normal | The Rename Playbook dialog opens with the name selected, and Rename is off until the name is new | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-build.sheet-normal | ui | normal | A clause on the sheet shows Starting Position, Not acceptable, then its fallback, with the book's hint words | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-build.add-clause-focus | ui | transition | Add Clause lands the new clause just after, as Untitled clause, and puts the cursor in its title | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-build.chat-card-not-ready-words | ui | words | Clicking a reply's card before Clavia's copy is saved says words the book does not name | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-build.confirm-clause-words | ui | words | The clause question's words, including when the clause is its section's last, wait on the PM | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-build.confirm-section-one-clause-words | ui | words | A section with one clause says 'and the clause in it.', words the book does not name | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-build.index-no-match-words | ui | words | The clause list's own empty line during a search reads 'No match.', a line the book does not name | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-build.menu-words-not-empty | ui | words | Build manually says 'An empty playbook' but the draft starts with one clause: the PM reads which is right | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-build.readonly-draft-empty-words | ui | words | A non-editor opening an empty draft reads a line the book does not name | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-build.sheet-words | ui | words | The sheet's labels, hints and tooltips read the book's words letter for letter | actor.lawyer | bug | Normal | active |

## Find a playbook (`feat.playbooks-list`, part-2-playbooks)

80 cases: ui 20, flow 23, access 19, api 18.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.playbooks-list.browser-back-from-open-playbook | access | back | The browser's Back from a playbook opened from the list returns to the list | actor.lawyer | pm | Normal | active |
| qa.access.playbooks-list.deep-link-anothers-private-draft | access | deep-link | Opening another person's private draft by its address shows the no-access page and no clause | actor.lawyer | bug | Privacy | active |
| qa.access.playbooks-list.deep-link-own-playbook | access | deep-link | Opening /playbooks/<key> in a fresh tab opens the playbook full screen over the list | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-list.long-search-text | access | large-input | A 1000-character search keeps the page whole and says No playbook matches that search. | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-list.offline-copy-link-still-works | access | offline | Offline after the list is drawn, Copy Link still copies and says Link copied. | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-list.deleted-while-delete-is-out | access | part-way | A playbook whose delete is still out is already gone from the list and its counts | actor.legal-admin | pm | Part-way | active |
| qa.access.playbooks-list.reload-resets-tab-status-search | access | reload | A reload on /playbooks starts again on All, Any status and an empty search | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-list.open-touches-no-record | access | ripple | Opening a playbook from the list changes nothing on the playbook | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-list.second-tab-new-playbook | access | second-tab | A playbook made in a second tab appears in the first tab's list without a reload | actor.lawyer | pm | Normal | active |
| qa.access.playbooks-list.slow-network-counts-dash-then-number | access | slow-network | On a slow network the Clauses cells show a dash, then the count, never 0 first | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-list.chat-sharer-sees-draft-under-shared | access | who-may | A person the draft's chat is shared with sees it under Shared with you, and its count | actor.lawyer | bug | Privacy | active |
| qa.access.playbooks-list.lawyer-does-not-see-anothers-draft | access | who-may | A lawyer does not see another person's draft that is not shared with them | actor.lawyer | bug | Privacy | active |
| qa.access.playbooks-list.legal-admin-opens-anothers-draft-r | access | who-may | A Legal Admin opens another lawyer's private draft from the list, full screen, with no no-access page | actor.legal-admin | bug | Privacy | active |
| qa.access.playbooks-list.legal-admin-sees-every-playbook | access | who-may | A Legal Admin's list holds another person's restricted playbook, under Shared with you | actor.legal-admin | bug | Privacy | active |
| qa.access.playbooks-list.non-owner-legal-row-menu | access | who-may | A Legal lawyer on another's published playbook gets View, Duplicate, Copy Link, Download and nothing else | actor.lawyer | bug | Privacy | active |
| qa.access.playbooks-list.owner-row-menu-published | access | who-may | An owner who is not a Legal Admin gets View, Edit with Chat, Rename, Share, Duplicate, Copy Link, Download on a published row, and no Archive or Delete | actor.lawyer | bug | Privacy | active |
| qa.access.playbooks-list.requester-opens-published-row-r | access | who-may | A requester who presses a published row: does the playbook open, read-only? | actor.requester | pm | Privacy | active |
| qa.access.playbooks-list.requester-row-menu | access | who-may | A requester sees no New Playbook, and a row menu of View, Copy Link and Download only | actor.requester | bug | Privacy | active |
| qa.access.playbooks-list.server-returns-only-visible | access | who-may | The list's own network answer holds no playbook this person may not see | actor.lawyer | bug | Privacy | active |
| qa.api.playbooks-list.archived-row-stays-for-its-owner | api | after | After a Legal Admin archives a lawyer's playbook, the owner's list read still returns it as archived | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-list.clause-count-counts-every-clause | api | happy | The clause-count read returns every clause of a playbook, so its Clauses cell can read the full number | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-list.lawyer-creates-names-and-reads-back | api | happy | A lawyer's blank playbook, once named, reads back as a draft with that name | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-list.lawyer-reads-rows | api | happy | A lawyer's playbook list read answers rows | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-list.list-pages-share-one-total | api | happy | The list read's second page states the same total as the first and holds other rows | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-list.own-row-carries-the-owners-id | api | happy | A lawyer's own new playbook comes back on the list read with the lawyer as its owner | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-list.published-row-is-stored-live | api | happy | A published playbook is stored with status live and its published version | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-list.list-reads-write-nothing | api | history | The reads the Playbooks list sends change no playbook, clause or version row | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-list.open-read-after-delete-finds-nothing | api | linked-gone | After a Legal Admin deletes a playbook, the open read and the clause read for its key return nothing | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-list.archived-row-leaves-the-requester | api | not-allowed | Once a workspace playbook is archived, a requester's open read no longer returns it | actor.requester | bug | Privacy | active |
| qa.api.playbooks-list.list-read-holds-no-anothers-draft | api | not-allowed | A lawyer's own list read does not return another lawyer's private draft | actor.lawyer | bug | Privacy | active |
| qa.api.playbooks-list.requester-may-not-create | api | not-allowed | A requester's call to create a playbook is refused and writes nothing | actor.requester | bug | Privacy | active |
| qa.api.playbooks-list.requester-reads-no-draft | api | not-allowed | A requester's list read, open read and clause count return nothing of a lawyer's draft | actor.requester | bug | Privacy | active |
| qa.api.playbooks-list.second-lawyer-open-read-of-a-draft-is-empty | api | not-allowed | A second lawyer's direct open read of another lawyer's draft returns nothing | actor.lawyer-2 | bug | Privacy | active |
| qa.api.playbooks-list.open-read-of-a-key-with-no-playbook | api | not-found | The open read for a key that names no playbook answers no row and no error | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-list.open-reads-touch-no-record | api | ripple | The reads an open sends (the playbook, its clauses, its versions) leave the playbook row as it was | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-list.legal-admin-reads-anothers-draft | api | who-may | A Legal Admin's list read and open read both return a lawyer's private draft | actor.legal-admin | bug | Privacy | active |
| qa.api.playbooks-list.requester-reads-a-workspace-published-row | api | who-may | A requester's list read returns a playbook published to the whole workspace | actor.requester | bug | Normal | active |
| qa.flow.playbooks-list.copy-link-clipboard-refused | flow | bad-input | Copy Link with the clipboard refused says Could not reach the clipboard. | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-list.search-with-symbols | flow | bad-input | A search with regex and HTML symbols finds nothing without error | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-list.search-only-spaces | flow | empty-input | A search of only spaces leaves every row listed | actor.lawyer | pm | Normal | active |
| qa.flow.playbooks-list.second-page-fails | flow | half-way | If a later page of the playbook read fails, the list shows the error, not half a list | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-list.any-status-hides-archived | flow | happy | Any status leaves archived playbooks out; they show only under Archived | actor.lawyer | pm | Normal | active |
| qa.flow.playbooks-list.copy-link-draft-row | flow | happy | Copy Link on a draft copies the playbook's own page, /playbooks/<key> | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-list.copy-link-published-row | flow | happy | Copy Link on a published row puts its link page on the clipboard and says Link copied. | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-list.download-owner-gets-current | flow | happy | Download as the owner gives a Word file of the playbook as it reads now | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-list.download-reader-gets-published | flow | happy | Download by someone who is not the owner gives the published version, without the owner's later change | actor.legal-admin | bug | Normal | active |
| qa.flow.playbooks-list.filters-cleared-show-all-again | flow | happy | Clearing the tab, status and search brings back every playbook of the read | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-list.open-anothers-published-row-shows-published | flow | happy | Opening another person's published playbook from the list shows the version the list's Version column named | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-list.open-own-row-full-screen | flow | happy | Pressing an own row opens the playbook full screen over the list, and Back to Playbooks returns to it | actor.lawyer | bug | Normal | retired |
| qa.flow.playbooks-list.search-by-owner-and-description | flow | happy | Search finds a playbook by a word of its owner's name or of its description, not only its name | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-list.sort-by-name | flow | happy | Pressing the Name heading orders the rows by name and marks the heading | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-list.status-published-only | flow | happy | Picking Published shows only published rows, and the tab counts follow the filter | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-list.tab-shared-and-all-add-up | flow | happy | Shared with you holds only others' playbooks, and All equals Yours plus Shared with you | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-list.tab-yours-shows-only-own | flow | happy | Yours shows only the playbooks this person owns, and its count matches its rows | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-list.view-opens-like-the-row | flow | happy | The row menu's View opens the same place as pressing the row | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-list.list-writes-nothing | flow | history | Tabs, status, search, sort, Copy Link and Download write no record and no history row | actor.lawyer | bug | Normal | retired |
| qa.flow.playbooks-list.copied-link-after-archive | flow | linked-gone | A copied link page of a playbook that was archived afterwards shows the broken link page | actor.legal-admin | bug | Normal | active |
| qa.flow.playbooks-list.download-never-published-for-reader | flow | not-found | Download of a never-published playbook by a non-owner says Couldn't download this playbook. Try again. | actor.legal-admin | bug | Normal | active |
| qa.flow.playbooks-list.open-key-that-names-no-playbook | flow | not-found | A playbook address whose key names no playbook says This playbook no longer exists. | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-list.many-clauses-all-counted | flow | too-many | Past 300 clause rows across the list, every Clauses cell still shows its own count | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-list.deleted-item-owner-without-name | ui | deleted-item | An owner the users lookup cannot name reads Unknown user, never a raw id | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-list.empty-no-status | ui | empty | With no playbook to show and no status chosen, the list says Create a Playbook and offers New Playbook | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-list.empty-search-finds-nothing | ui | empty | A search that finds nothing says one line, No playbook matches that search. | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-list.empty-under-each-status | ui | empty | An empty status view names its status: Nothing published, No drafts, Nothing archived | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-list.error-clause-count-failed | ui | error | A failed clause-count read leaves a dash in every Clauses cell and says so under the table | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-list.error-network-failure | ui | error | Any other read failure says These playbooks could not be loaded. Check your connection and try again. | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-list.error-refused-read | ui | error | A refused playbook read says These playbooks could not be loaded. with the refusal's reason | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-list.keyboard-row-and-menus | ui | keyboard | Tab reaches each row, Enter opens it, and Escape closes the status and row menus | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-list.loading-held-read | ui | loading | While the playbook read is out the list says Loading playbooks… and Clauses cells show a dash, never 0 | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-list.loading-no-flash | ui | loading | A playbook read that answers under 300 ms does not flash the loading words | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-list.long-content-long-name | ui | long-content | A 200-character playbook name stays on one line with an ellipsis and does not push the columns off | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-list.long-content-scroll-in-by-25 | ui | long-content | With more than 50 playbooks the list shows 25, then 50, then the rest as you scroll, with no count line | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-list.narrow-1024-and-768 | ui | narrow | At 1024 and 768 wide the list keeps its search, status menu and row menus in reach | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-list.normal-columns-and-default-sort | ui | normal | The Playbooks list draws its six columns and starts on Last updated, newest first | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-list.normal-status-filter-marks | ui | normal | The status menu lists Any status, Published, Draft, Archived, each with its mark, and ticks the one in use | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-list.normal-version-and-clauses-figures | ui | normal | A published row shows its published version and a counted Clauses figure; a clause-less draft shows 0 | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-list.transition-open-from-list | ui | transition | Opening a row shows the playbook's grey frame with Opening the playbook…, then the playbook, with no fade-in | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-list.transition-tab-switch | ui | transition | Switching tabs slides the underline and redraws the rows once, from the top | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-list.empty-state-body-words | ui | words | The empty states' second lines are words the book never names | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-list.words-header-tabs-search | ui | words | The page's title, New Playbook, tabs and search read the book's words | actor.lawyer | bug | Normal | active |

## Publish a playbook and choose who sees it (`feat.playbooks-publish`, part-2-playbooks)

103 cases: ui 26, flow 18, access 23, api 36.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.playbooks-publish.back-button-closes-dialog | access | back | The browser Back button with the Publish dialog open writes nothing | actor.lawyer | pm | Normal | active |
| qa.access.playbooks-publish.link-page-deep-link | access | deep-link | The link page opens the published version; a link nobody holds says the link is broken | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-publish.pasted-long-name | access | large-input | A pasted 200-character link name is kept to 40 and publishes at 40 | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-publish.offline-publish | access | offline | Offline on Publish keeps the dialog open with a failure message and writes nothing | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-publish.reviews-keep-pinned-version | access | part-way | A review started before a publish keeps grading against the version it pinned | actor.lawyer | bug | Part-way | active |
| qa.access.playbooks-publish.viewer-loses-access-on-next-read | access | part-way | A person with the playbook open who is taken off the audience gets the no-access page on its next read | actor.lawyer | bug | Privacy | active |
| qa.access.playbooks-publish.reload-after-publish | access | reload | Reloading after a publish shows the playbook Published at the new version with the link fixed | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-publish.admin-publish-stamps-admin-as-author-r | access | ripple | When a Legal Admin publishes another's playbook, the new version's author is the Admin and the owner stays | actor.legal-admin | bug | Normal | active |
| qa.access.playbooks-publish.publish-keeps-playbook-row-r | access | ripple | A publish keeps the playbook row and points its published version at the new number | actor.lawyer | bug | Normal | retired |
| qa.access.playbooks-publish.restore-brings-back-removed-clause-r | access | ripple | A restore brings back a clause deleted since that version, under its old key, and leaves every version row | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-publish.restore-removes-cited-clause | access | ripple | A restore removes a clause a review cites, and the review reads it from its pinned version | actor.lawyer | bug | Part-way | active |
| qa.access.playbooks-publish.snapshot-leaves-clauses | access | ripple | Publishing copies the clauses into the snapshot and leaves the clause rows unchanged | actor.lawyer | bug | Normal | retired |
| qa.access.playbooks-publish.workspace-clears-shared-with | access | ripple | Choosing the workspace clears the named people; going back to Restricted with nobody takes the playbook from them | actor.lawyer | bug | Privacy | active |
| qa.access.playbooks-publish.second-tab-publish | access | second-tab | Publishing from two tabs one after the other writes two numbers in a row, never one number twice | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-publish.slow-network-publish | access | slow-network | On slow 3g the dialog waits: Publishing…, Close held, then the Published banner | actor.lawyer | bug | Normal | active |
| qa.access.playbooks-publish.admin-cannot-set-audience-r | access | who-may | A Legal Admin who is not the owner cannot change who can view a playbook by a direct call | actor.legal-admin | bug | Privacy | retired |
| qa.access.playbooks-publish.admin-cannot-set-link-name-r | access | who-may | A Legal Admin who is not the owner cannot set a playbook's link name, even by a direct call | actor.legal-admin | bug | One-way door | active |
| qa.access.playbooks-publish.admin-opens-older-version-read-only-r | access | who-may | A Legal Admin who is not the owner opens an older version read only, and the pick writes nothing | actor.legal-admin | bug | Normal | active |
| qa.access.playbooks-publish.admin-publishes-read-only-audience | access | who-may | A Legal Admin publishes another's playbook, with the URL and Visible to shown read only | actor.legal-admin | bug | Privacy | active |
| qa.access.playbooks-publish.admin-restores-anothers-version-r | access | who-may | A Legal Admin restores an older version of a playbook they do not own | actor.legal-admin | bug | One-way door | active |
| qa.access.playbooks-publish.chat-editor-cannot-publish | access | who-may | An editor through the playbook's chat, not owner and not Admin, sees no Publish and a direct call is refused | actor.lawyer | bug | One-way door | active |
| qa.access.playbooks-publish.editor-may-restore | access | who-may | An editor through the playbook's chat may restore an older version | actor.lawyer | bug | One-way door | active |
| qa.access.playbooks-publish.requester-no-publish | access | who-may | A requester who may see a workspace playbook sees no Publish and no Restore version | actor.requester | bug | One-way door | active |
| qa.api.playbooks-publish.audience-change-alone-writes-no-version | api | after | A change of who can view alone writes no new version | actor.lawyer | bug | Privacy | active |
| qa.api.playbooks-publish.link-name-set-once | api | after | A link name once set is not changed by a second set_link_name call | actor.lawyer | bug | One-way door | active |
| qa.api.playbooks-publish.removed-viewer-loses-read | api | after | A requester taken off a Restricted playbook finds nothing on the next direct read | actor.requester | bug | Privacy | active |
| qa.api.playbooks-publish.blank-or-long-key-refused | api | bad-input | A publish with a blank key, or a key over 120 letters, is refused with the automation's words | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-publish.blank-starting-position-refused-by-title | api | bad-input | A clause whose Starting Position is only spaces blocks the publish, and the refusal names it by its title | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-publish.raw-link-name-outside-shape | api | bad-input | A direct set_link_name with capitals and spaces, or over 40 characters, is refused rather than stored | actor.lawyer | pm | Normal | active |
| qa.api.playbooks-publish.taken-link-name-refused | api | bad-input | A link name another live playbook holds is refused and not stored on the second playbook | actor.lawyer | bug | One-way door | active |
| qa.api.playbooks-publish.untitled-clause-named-untitled | api | bad-input | A clause with no title and no Starting Position is named 'Untitled clause' in the refusal | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-publish.no-clauses-refused-stored | api | empty-input | A publish of a playbook with no clauses is refused with the add-a-clause words and writes nothing | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-publish.restricted-nobody-keeps-owner-out | api | empty-input | Restricted with nobody stores no people, not even the owner | actor.lawyer | pm | Privacy | active |
| qa.api.playbooks-publish.owner-first-publish-stored | api | happy | The owner's first publish writes v1, sets the playbook live and stores the link name and the audience | actor.lawyer | bug | One-way door | active |
| qa.api.playbooks-publish.restore-writes-old-words-publishes-nothing | api | happy | Restoring v1 writes v1's words into the draft and leaves the published version and every version row alone | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-publish.deleted-playbook-publish-refused | api | linked-gone | A publish call on a playbook deleted a moment before is refused with 'No playbook found with key' and writes no version | actor.legal-admin | bug | Normal | active |
| qa.api.playbooks-publish.edit-of-restored-away-clause-refused | api | linked-gone | Saving words into a clause a restore just removed is refused and does not bring the clause back | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-publish.archived-publish-refused | api | not-allowed | A publish call on an archived playbook is refused, says to restore it to a draft first, and writes nothing | actor.legal-admin | bug | One-way door | active |
| qa.api.playbooks-publish.restore-archived-refused | api | not-allowed | A restore call on an archived playbook is refused with restore-to-draft words and writes no clause | actor.legal-admin | bug | Normal | active |
| qa.api.playbooks-publish.restore-unknown-number-refused | api | not-found | A restore of a version number the playbook does not have is refused and writes nothing | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-publish.publish-keeps-playbook-row | api | ripple | A publish keeps the one playbook row, its key, owner and link name, and points its published version at the new number | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-publish.restore-brings-back-removed-clause | api | ripple | Restoring v1 brings back a clause removed since, under its old key, and leaves every version row as written | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-publish.restore-removes-clause-the-version-lacks | api | ripple | Restoring v1 removes a clause added after v1 | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-publish.snapshot-leaves-clauses | api | ripple | A publish copies the clause words into the snapshot and leaves the clause row unchanged | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-publish.workspace-clears-shared-with | api | ripple | Choosing the workspace clears the named people from the playbook | actor.lawyer | bug | Privacy | active |
| qa.api.playbooks-publish.parallel-publishes-take-distinct-numbers | api | same-time | Two publish calls sent at the same moment write two versions with two different numbers, never one number twice | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-publish.two-owners-race-one-link-name | api | same-time | Two owners who set the same link name at the same moment: only one playbook holds it | actor.lawyer | bug | One-way door | active |
| qa.api.playbooks-publish.two-restores-at-once-both-land | api | same-time | Two restores of one playbook sent at once both land, one after the other, and the draft holds one version's words | actor.lawyer | bug | Normal | active |
| qa.api.playbooks-publish.admin-may-not-set-audience | api | who-may | A Legal Admin who is not the owner is refused a change of who can view a playbook | actor.legal-admin | bug | Privacy | active |
| qa.api.playbooks-publish.admin-may-not-set-link-name | api | who-may | A Legal Admin who is not the owner is refused a link name for another person's playbook | actor.legal-admin | bug | One-way door | active |
| qa.api.playbooks-publish.admin-publishes-anothers-playbook | api | who-may | A Legal Admin publishes another person's playbook: the new version is stamped with the Admin, and owner and audience stay | actor.legal-admin | bug | Privacy | active |
| qa.api.playbooks-publish.admin-restores-anothers-version | api | who-may | A Legal Admin restores an older version of another person's playbook | actor.legal-admin | bug | One-way door | active |
| qa.api.playbooks-publish.non-owner-lawyer-may-not-publish | api | who-may | A Legal Senior who neither owns the playbook nor is an Admin is refused a publish and nothing is written | actor.lawyer-2 | bug | One-way door | active |
| qa.api.playbooks-publish.non-owner-lawyer-may-not-restore | api | who-may | A second lawyer who may not edit the playbook is refused a restore and no clause changes | actor.lawyer-2 | bug | One-way door | active |
| qa.api.playbooks-publish.non-owner-lawyer-may-not-set-audience | api | who-may | A second lawyer who does not own the playbook is refused a change of who can view it | actor.lawyer-2 | bug | Privacy | active |
| qa.api.playbooks-publish.non-owner-lawyer-may-not-set-link-name | api | who-may | A second lawyer who does not own the playbook is refused a link name for it | actor.lawyer-2 | bug | One-way door | active |
| qa.api.playbooks-publish.requester-may-not-publish | api | who-may | A requester's publish call is refused and nothing is written | actor.requester | bug | One-way door | active |
| qa.api.playbooks-publish.requester-may-not-restore | api | who-may | A requester's restore call is refused and no clause changes | actor.requester | bug | One-way door | active |
| qa.api.playbooks-publish.restricted-playbook-hidden-from-requester | api | who-may | A requester's direct read of a playbook Restricted to nobody finds nothing | actor.requester | bug | Privacy | active |
| qa.flow.playbooks-publish.audience-only-no-version | flow | after | Changing only who can view writes the audience and no new version | actor.lawyer | bug | Privacy | active |
| qa.flow.playbooks-publish.list-shows-v2-after-publish-changes | flow | after | After Publish Changes the list and Versions show v2 as the latest without a reload | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-publish.no-unpublish | flow | after | A published playbook offers no Unpublish, in the dialog or the title menu | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-publish.link-name-shape | flow | bad-input | A typed link name is lower-cased, other characters become one dash, and the end dash is dropped | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-publish.no-clauses-refused | flow | empty-input | A playbook with no clauses is not published, and says to add a clause first | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-publish.restricted-nobody-owner-alone | flow | empty-input | Publishing Restricted with nobody picked leaves the playbook the owner's alone | actor.lawyer | pm | Privacy | active |
| qa.flow.playbooks-publish.failed-save-publishes-nothing | flow | half-way | If saving the last typing fails, nothing is published and the failure's words show | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-publish.refused-publish-frees-name | flow | half-way | A refused publish claims no link name and no audience | actor.lawyer | bug | Privacy | active |
| qa.flow.playbooks-publish.first-publish-happy | flow | happy | A first publish writes version 1, sets the playbook live, and gives it its link name | actor.lawyer | bug | One-way door | active |
| qa.flow.playbooks-publish.restore-version-happy | flow | happy | Restore version writes the older version's clauses into the draft and publishes nothing | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-publish.publish-history-row | flow | history | Each publish writes one history row with the publisher's id, the playbook, the number and the time, and no name | actor.lawyer | bug | Privacy | active |
| qa.flow.playbooks-publish.restore-history-row | flow | history | A restore writes one history row of kind restored, with ids only | actor.lawyer | bug | Privacy | active |
| qa.flow.playbooks-publish.archived-has-no-publish | flow | not-allowed | An archived playbook offers no Publish, and a direct publish call is refused | actor.legal-admin | bug | One-way door | active |
| qa.flow.playbooks-publish.restore-archived-refused | flow | not-allowed | Restore version is not offered on an archived playbook, and a direct restore is refused | actor.legal-admin | bug | Normal | active |
| qa.flow.playbooks-publish.deleted-while-dialog-open | flow | not-found | A playbook deleted in another tab while the dialog is open is refused with No playbook found | actor.legal-admin | bug | Normal | active |
| qa.flow.playbooks-publish.double-press-one-version | flow | same-time | Pressing Publish Changes twice quickly writes one version | actor.lawyer | bug | Normal | active |
| qa.flow.playbooks-publish.two-pick-one-name | flow | same-time | Two owners publishing with the same free link name in the same second: one wins, the other is refused | actor.lawyer | bug | One-way door | active |
| qa.flow.playbooks-publish.too-many-clauses | flow | too-many | A playbook with 501 clauses is refused with the 500-clause message | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-publish.dialog-picked-person-unknown | ui | deleted-item | A picked person the users lookup cannot name reads Unknown user in Who has access | actor.lawyer | bug | Privacy | active |
| qa.ui.playbooks-publish.version-author-gone-reads-unknown | ui | deleted-item | A version whose author is gone shows Unknown user, never the raw id | actor.lawyer | bug | Privacy | active |
| qa.ui.playbooks-publish.dialog-blank-name-holds-publish | ui | empty | A blank link name says Enter a name for the link and holds Publish back | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-publish.header-no-versions-before-first-publish | ui | empty | A playbook never published has no Versions item and no version switcher | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-publish.share-nobody-lists-owner | ui | empty | A playbook shared with nobody lists only its owner in the Share dialog | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-publish.dialog-refusal-keeps-open | ui | error | A refused publish keeps the dialog open, says the failure's words and lists the clauses to finish | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-publish.share-load-and-write-fail | ui | error | A failed read says Couldn't load who has access; a failed write should give its reason | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-publish.url-clipboard-fails | ui | error | When the clipboard cannot be reached the URL row's copy says so, as the Share dialog does | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-publish.version-unreadable-says-so | ui | error | A version whose saved text cannot be read is not opened and says Couldn't open this version | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-publish.dialog-keyboard | ui | keyboard | Enter in the link field commits the name and Escape closes the dialog from any panel | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-publish.dialog-checking-and-publishing | ui | loading | While the name is checked the line says Checking availability…, and while it publishes the button says Publishing… and Close is held | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-publish.dialog-many-people-faces | ui | long-content | With five people picked, Visible to shows two faces and +3 | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-publish.many-versions-stay-inside | ui | long-content | Twelve versions and the longest name stay inside the header and the Versions list at 1024 and 768 | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-publish.dialog-narrow-768 | ui | narrow | At 768 wide the Publish dialog shows the whole URL row and the foot without sideways scroll | actor.lawyer | pm | Normal | active |
| qa.ui.playbooks-publish.dialog-first-publish | ui | normal | A first publish opens Publish Playbook with the URL, Visible to Everyone at the workspace, and Publish | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-publish.dialog-published-banner | ui | normal | After a publish to the workspace the dialog shows Published, the workspace words and Done | actor.lawyer | bug | Privacy | active |
| qa.ui.playbooks-publish.header-publish-for-owner | ui | normal | The owner's draft shows Publish in the header and Versions in the title menu once a version exists | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-publish.share-draft-band | ui | normal | The list's Share on a draft shows Not published yet with Publish, Invite people, General access and Copy Link | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-publish.url-before-first-publish | ui | normal | Before the first publish the URL row shows host, /playbooks/, the offered name, /details, and a held copy icon | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-publish.dialog-back-throws-away-picks | ui | transition | Back from Restricted throws the picks away, and Visible to is unchanged | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-publish.older-version-hides-publish | ui | transition | Opening an older version hides Publish, and picking Latest brings it back | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-publish.url-copied-then-back | ui | transition | After the first publish the copy icon copies the link page address and reads Copied | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-publish.dialog-nothing-new-tooltip | ui | words | A published playbook with nothing new shows Publish Changes held back with the book's tooltip | actor.lawyer | bug | Normal | active |
| qa.ui.playbooks-publish.dialog-words | ui | words | Who can view this? shows Restricted and Everyone at the workspace with their lines, letter for letter | actor.lawyer | bug | Privacy | active |
| qa.ui.playbooks-publish.older-version-banner | ui | words | On an older version the owner sees the words the book names, and no banner the book removed | actor.lawyer | pm | Normal | stale |
| qa.ui.playbooks-publish.url-status-words | ui | words | The line under the URL reads This URL is available or This URL is already taken. Try another slug | actor.lawyer | bug | Normal | active |

## Screens no feature names: part-3-templates (`feat.part-3-templates-screens`, part-3-templates)

8 cases: ui 6, flow 0, access 2, api 0.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.part-3-templates-screens.reload-ends-the-undo-and-keeps-the-change | access | reload | A reload while 'Field deleted' shows does not bring the field back | actor.lawyer | bug | Normal | active |
| qa.access.part-3-templates-screens.another-person-gets-no-undo | access | who-may | When a lawyer deletes a thread, a Legal Admin with the same template open sees no 'Thread deleted' message and no Undo | actor.legal-admin | bug | Normal | active |
| qa.ui.part-3-templates-screens.undo-by-tab-on-a-placeholder-message | ui | keyboard | On 'Placeholder deleted', Tab reaches Undo while the message shows, and Enter puts the place back | actor.lawyer | bug | Normal | active |
| qa.ui.part-3-templates-screens.longest-message-at-two-widths | ui | narrow | At 1024 and 768 wide 'Placeholder and its field deleted' stays inside the window with Undo and the close button whole | actor.lawyer | bug | Normal | active |
| qa.ui.part-3-templates-screens.one-place-for-every-undo-message | ui | normal | A field's 'Field deleted' message shows in the same place, with the same Undo and close button, as the list's archive message | actor.lawyer | bug | Normal | active |
| qa.ui.part-3-templates-screens.two-messages-each-undo-its-own | ui | transition | Two 'Field deleted' messages in a row each keep their Undo, and the older one's Undo puts back only its own field | actor.lawyer | bug | Normal | active |
| qa.ui.part-3-templates-screens.undo-messages-stay-ten-seconds | ui | transition | 'Field deleted' and 'Thread deleted' stay on screen 10 seconds, without moving, then go | actor.lawyer | bug | Normal | active |
| qa.ui.part-3-templates-screens.undo-only-on-the-messages-that-offer-it | ui | words | 'Thread resolved' shows with a button reading exactly 'Undo'; 'Comment added' shows with no Undo | actor.lawyer | bug | Normal | retired |

## Describe a template (`feat.template-describe`, part-3-templates)

37 cases: ui 13, flow 14, access 10, api 0.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.template-describe.back-link-makes-nothing | access | back | ‹ Templates with words and a file in the box goes back to the list and makes nothing | actor.lawyer | bug | Normal | active |
| qa.access.template-describe.browser-back-mid-run-loses-nothing | access | back | Browser back while a card waits, then reopening from History, finds the chat and the waiting card | actor.lawyer | bug | Normal | active |
| qa.access.template-describe.requester-deep-link-to-the-create-page | access | deep-link | A Non-legal person who opens the create page's address directly cannot describe a template | actor.requester | bug | One-way door | active |
| qa.access.template-describe.very-long-ask | access | large-input | A 5,000-character ask is sent whole and the box scrolls rather than covering Send | actor.lawyer | pm | Normal | active |
| qa.access.template-describe.offline-at-send | access | offline | Pressing Send offline keeps the ask and says why, or opens the chat once back online | actor.lawyer | pm | Normal | active |
| qa.access.template-describe.reload-on-the-create-page | access | reload | Reloading the create page with an ask typed makes no chat and no template | actor.lawyer | pm | Normal | active |
| qa.access.template-describe.reload-while-a-card-waits | access | reload | Reloading the Describe chat while a card waits keeps the card waiting and the plan in place | actor.lawyer | bug | Normal | active |
| qa.access.template-describe.edit-with-chat-opens-the-describe-chat | access | ripple | Edit with Chat on a template made on the create page opens the Describe chat it was made in | actor.lawyer | bug | Normal | active |
| qa.access.template-describe.second-tab-list-shows-the-new-draft | access | second-tab | A Templates list open in a second tab shows the new Draft at the top after a reload | actor.lawyer | bug | Normal | active |
| qa.access.template-describe.send-on-a-slow-network | access | slow-network | On slow 3G, Send opens one chat with the ask whole, even when pressed twice | actor.lawyer | pm | Normal | active |
| qa.flow.template-describe.kind-something-else-takes-the-typed-kind | flow | bad-input | On the Kind card, Something else takes the typed words as the kind and asks Kind no more | actor.lawyer | bug | Normal | active |
| qa.flow.template-describe.publish-asked-in-the-chat-changes-nothing | flow | bad-input | Asking Clavia to publish the new draft publishes nothing and says where Publish is | actor.lawyer | bug | One-way door | active |
| qa.flow.template-describe.several-files-and-no-words-first-message | flow | bad-input | Two files sent with no words open the chat with a first message naming the files | actor.lawyer | pm | Normal | active |
| qa.flow.template-describe.go-with-your-recommendations | flow | empty-input | Go with your recommendations takes Stance and Confidentiality's Recommended answers and still asks Governing law | actor.lawyer | bug | Normal | active |
| qa.flow.template-describe.skipped-stance-uses-balanced | flow | empty-input | Skipping Stance drafts it Balanced and the reply says so | actor.lawyer | bug | Normal | active |
| qa.flow.template-describe.answers-show-as-the-persons-message | flow | happy | Answering the card posts the answers as the person's own message, one line each | actor.lawyer | bug | Normal | active |
| qa.flow.template-describe.card-opens-the-template-beside-the-chat | flow | happy | Pressing the reply's template card opens the template beside the chat and keeps the chat on screen | actor.lawyer | bug | Normal | active |
| qa.flow.template-describe.like-one-exists-or-basis | flow | happy | When a published template like the ask exists, Describe asks change, variant or new before Basis | actor.lawyer | pm | Normal | active |
| qa.flow.template-describe.new-chat-ask-runs-in-that-chat | flow | happy | A template asked for in New Chat runs Describe in that chat and opens the template beside it | actor.lawyer | bug | Normal | active |
| qa.flow.template-describe.one-way-nda-asked-directly | flow | happy | A one-way NDA asked for directly asks a needed direction question and is named One-way NDA | actor.lawyer | bug | Normal | active |
| qa.flow.template-describe.order-form-happy-from-the-create-page | flow | happy | An order form described on the create page becomes one Draft named Order form, open beside the chat | actor.lawyer | bug | Normal | active |
| qa.flow.template-describe.card-of-a-deleted-template-says-so | flow | linked-gone | The card of a template deleted since the reply opens a frame that says it has been deleted | actor.lawyer | bug | Normal | active |
| qa.flow.template-describe.typed-message-waits-while-clavia-works | flow | same-time | A message typed while Clavia works waits in the box with Send off, then Send comes back | actor.lawyer | bug | Normal | active |
| qa.flow.template-describe.basis-offers-only-the-two-newest | flow | too-many | With three published templates of the type, Basis offers only the two newest | actor.lawyer | bug | Normal | active |
| qa.ui.template-describe.spaces-only-keeps-send-off | ui | empty | An ask box holding only spaces or line breaks keeps Send off | actor.lawyer | pm | Normal | active |
| qa.ui.template-describe.keyboard-tab-and-menu | ui | keyboard | Tab reaches every control, and the + menu works by arrow keys, Enter and Escape | actor.lawyer | bug | Normal | active |
| qa.ui.template-describe.narrow-chips-at-1024-and-768 | ui | narrow | At 1024 and 768 wide, six long file chips and a long ask stay inside the box with Send whole | actor.lawyer | bug | Normal | active |
| qa.ui.template-describe.create-page-normal | ui | normal | The Create New Template page draws its back link, quill, heading, ask box, + and an off Send | actor.lawyer | bug | Normal | active |
| qa.ui.template-describe.opens-with-focus-in-the-ask-box | ui | transition | Describe a template replaces the list with the create page and puts the caret in the ask box | actor.lawyer | bug | Normal | active |
| qa.ui.template-describe.send-opens-the-chat-once | ui | transition | Send leaves the create page and opens one chat with the ask drawn once as its first message | actor.lawyer | bug | Normal | active |
| qa.ui.template-describe.ask-box-and-menu-words | ui | words | The ask box placeholder, the back link and the + menu read the book's words | actor.lawyer | bug | Normal | active |
| qa.ui.template-describe.basis-title-with-one-published | ui | words | With one published template of the type, the Basis card names it and its version | actor.lawyer | bug | Normal | active |
| qa.ui.template-describe.count-line-names-the-needed-one | ui | words | Above the first card, Clavia says how many questions and that only the first is needed | actor.lawyer | bug | Normal | active |
| qa.ui.template-describe.heading-words | ui | words | The page heading reads exactly Create New Template | actor.lawyer | bug | Normal | active |
| qa.ui.template-describe.last-question-button-reads-draft-it | ui | words | On Describe's card, the main button on the last question reads Draft It | actor.lawyer | bug | Normal | active |
| qa.ui.template-describe.new-template-menu-describe-entry | ui | words | The New Template menu's first way reads Describe a template with its one line | actor.lawyer | bug | Normal | active |
| qa.ui.template-describe.template-card-words | ui | words | The reply's template card shows the name, Template · Draft and Open | actor.lawyer | bug | Normal | active |

## Edit with Chat (`feat.template-edit-with-chat`, part-3-templates)

36 cases: ui 12, flow 12, access 10, api 2.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.template-edit-with-chat.back-from-the-chat | access | back | Browser Back from the conversation returns to the template page Edit with Chat was pressed on | actor.lawyer | pm | Normal | active |
| qa.access.template-edit-with-chat.deep-link-to-the-chat-for-an-editor | access | deep-link | An Editor who opens the conversation's /chat address directly gets the chat; whether the template shows beside it is recorded | actor.requester | pm | Normal | active |
| qa.access.template-edit-with-chat.deep-link-to-the-chat-for-someone-not-shared | access | deep-link | Someone not shared on the template who opens its conversation's /chat address directly sees none of its turns | actor.lawyer-2 | bug | Privacy | active |
| qa.access.template-edit-with-chat.a-very-long-ask | access | large-input | A 20,000-character message in the template's chat: whether it is taken, refused with a reason, or cut is recorded | actor.lawyer | pm | Normal | active |
| qa.access.template-edit-with-chat.offline-on-send | access | offline | Sending while offline keeps the words and changes nothing; what the screen says is recorded | actor.lawyer | pm | Normal | active |
| qa.access.template-edit-with-chat.reload-while-clavia-works | access | reload | Reloading the chat while a reply runs shows the same reply still running, with Send off until it ends, and saves one version | actor.lawyer | bug | Part-way | active |
| qa.access.template-edit-with-chat.same-chat-in-two-tabs | access | second-tab | With the template's conversation open in two tabs, a reply made in one shows in the other after its reload, and both tabs' templates beside read the same draft | actor.lawyer | bug | Normal | active |
| qa.access.template-edit-with-chat.slow-open-never-swaps-the-kept-chat | access | slow-network | On slow 3g, Edit with Chat on a template that keeps a conversation opens that conversation and never starts a new one | actor.lawyer | bug | Normal | active |
| qa.access.template-edit-with-chat.commenter-sees-edit-with-chat-before-any-chat | access | who-may | A Commenter on a template with no conversation yet is offered Edit with Chat, reads an empty chat they cannot send in, and links no chat | actor.requester | bug | Normal | active |
| qa.access.template-edit-with-chat.requester-not-shared-gets-no-edit-with-chat | access | who-may | A Non-legal person not shared on a published template sees no Edit with Chat | actor.requester | bug | Privacy | active |
| qa.api.template-edit-with-chat.a-clone-keeps-no-conversation-and-the-source-keeps-its-own | api | ripple | A clone of a template keeps no conversation, and the source's conversation id is left as it was | actor.lawyer | bug | Normal | active |
| qa.api.template-edit-with-chat.someone-not-shared-cannot-read-the-conversation | api | who-may | A lawyer not shared on a template cannot read its conversation by its id | actor.lawyer-2 | bug | Privacy | active |
| qa.flow.template-edit-with-chat.rename-shows-in-list-header-and-document | flow | after | 'rename this to <name>' changes the name in the Templates list, the page header and the document | actor.lawyer | bug | Normal | active |
| qa.flow.template-edit-with-chat.undo-with-no-one-changing-since | flow | after | 'undo that' after Clavia's change puts the section back with no card and saves the undo as a version | actor.lawyer | bug | Normal | active |
| qa.flow.template-edit-with-chat.a-file-of-another-type | flow | bad-input | A file that is not PDF, DOC or DOCX attached with 'use the termination clause from this' changes nothing and says why | actor.lawyer | pm | Normal | active |
| qa.flow.template-edit-with-chat.whose-words-card-refuses-other-words | flow | bad-input | On 'Which should stay?' typed words that match neither option pick nothing and Clavia says 'Pick one of the options above.' | actor.lawyer | bug | Normal | active |
| qa.flow.template-edit-with-chat.a-failed-step-offers-try-again | flow | half-way | A working step that fails shows why and Try again, leaves no half change in the draft, and Try again finishes the change | actor.lawyer | bug | Part-way | active |
| qa.flow.template-edit-with-chat.answer-which-section | flow | happy | Picking a section on 'Which section do you mean?' and pressing the main button posts the answer and makes the change only there | actor.lawyer | bug | Normal | active |
| qa.flow.template-edit-with-chat.change-a-written-value | flow | happy | 'make the cap 24 months' changes the written cap, replies with the book's line and 'Saved in the draft, not yet published.', and saves a Clavia version | actor.lawyer | bug | Normal | active |
| qa.flow.template-edit-with-chat.open-the-kept-conversation | flow | happy | The owner's Edit with Chat opens the template's own Upload chat with its earlier turns and the template beside it, and starts no new chat | actor.lawyer | bug | Normal | active |
| qa.flow.template-edit-with-chat.activity-names-the-asker | flow | history | An Editor's change writes an Activity line 'Clavia saved vN' that names the Editor whose ask it was | actor.requester | bug | Normal | active |
| qa.flow.template-edit-with-chat.send-into-a-template-archived-meanwhile | flow | linked-gone | A message sent from a chat left open after the template was archived in another tab changes nothing, and the box then shows the archived line | actor.lawyer | bug | Normal | active |
| qa.flow.template-edit-with-chat.a-section-that-does-not-exist | flow | not-found | 'shorten the arbitration clause' on a template with no arbitration section changes nothing | actor.lawyer | pm | Normal | active |
| qa.flow.template-edit-with-chat.a-persons-words-win-in-clavia-mode | flow | same-time | A person editing the same paragraph in Clavia's editor while Clavia works keeps their words, and the reply says the section was left as they wrote it | actor.lawyer | bug | Part-way | active |
| qa.ui.template-edit-with-chat.empty-box-cannot-send | ui | empty | In a template's chat Send is off while the box is empty | actor.lawyer | bug | Normal | active |
| qa.ui.template-edit-with-chat.edit-with-chat-by-keyboard | ui | keyboard | Edit with Chat is reached with Tab and opened with Enter | actor.lawyer | pm | Normal | active |
| qa.ui.template-edit-with-chat.enter-while-clavia-works-sends-nothing | ui | keyboard | In a template's chat, Enter while Clavia is still working sends nothing and keeps the words | actor.lawyer | bug | Normal | active |
| qa.ui.template-edit-with-chat.which-section-card-keys | ui | keyboard | On 'Which section do you mean?' keys 1 to 4 pick a section and Enter moves on; a needed card shows no Skip | actor.lawyer | bug | Normal | active |
| qa.ui.template-edit-with-chat.opening-this-chat-while-the-new-chat-is-made | ui | loading | On a slow network a template with no conversation shows 'Opening this chat…' until its new chat is ready | actor.lawyer | bug | Normal | active |
| qa.ui.template-edit-with-chat.four-long-section-names-fit | ui | long-content | Four long section names on 'Which section do you mean?' stay inside the card at 768 px | actor.lawyer | pm | Normal | active |
| qa.ui.template-edit-with-chat.edit-with-chat-whole-at-1024-and-768 | ui | narrow | At 1024 and 768 px wide Edit with Chat stays whole in the header, and the chat with the template beside it does not scroll sideways | actor.lawyer | bug | Normal | active |
| qa.ui.template-edit-with-chat.shut-box-lines-fit-at-1024-and-768 | ui | narrow | The Commenter's and the archived template's box lines wrap whole at 1024 and 768 px | actor.requester | pm | Normal | active |
| qa.ui.template-edit-with-chat.edit-with-chat-sits-after-the-name-menu | ui | normal | Edit with Chat shows in the template page header after Name ▾ for the owner | actor.lawyer | bug | Normal | active |
| qa.ui.template-edit-with-chat.suggestions-under-a-change | ui | normal | After Clavia makes a change, at most three suggestions sit under its reply, and pressing one sends it as the person's message | actor.lawyer | bug | Normal | active |
| qa.ui.template-edit-with-chat.no-flash-for-a-fast-open | ui | transition | A kept conversation that opens in under 300 ms does not flash 'Opening this chat…' or jump the layout | actor.lawyer | pm | Normal | active |
| qa.ui.template-edit-with-chat.card-last-button-word | ui | words | The main button of an Edit with Chat card on its only question reads one fixed word | actor.lawyer | pm | Normal | active |

## Extract from signed contracts (`feat.template-extract`, part-3-templates)

42 cases: ui 17, flow 14, access 11, api 0.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.template-extract.back-after-continue-in-chat | access | back | Browser Back after Continue in Chat returns to the Templates list with the dialog closed, and the chat goes on in History | actor.lawyer | pm | Normal | active |
| qa.access.template-extract.eleven-contracts-one-run | access | large-input | Eleven contracts in one run, one more than the agreed 10 a run, are either all read or the person is told before Continue | actor.lawyer | pm | Normal | active |
| qa.access.template-extract.offline-on-continue-in-chat | access | offline | Pressing Continue in Chat while offline does not lose the contracts silently and makes no half chat | actor.lawyer | pm | Normal | active |
| qa.access.template-extract.reload-at-the-grouping-card | access | reload | Reloading the chat while the grouping card waits keeps the card answerable and builds nothing | actor.lawyer | bug | Normal | active |
| qa.access.template-extract.another-lawyer-cannot-see-the-draft | access | ripple | After Grace extracts, Ben (another lawyer, not on the share list) has no row for the draft, and its link tells him to ask its owner | actor.lawyer | bug | Privacy | active |
| qa.access.template-extract.edit-with-chat-goes-back-to-the-extract-chat | access | ripple | Edit with Chat on the second of two extracted templates opens the same Extract chat with that template beside it | actor.lawyer | bug | Normal | active |
| qa.access.template-extract.legal-admin-sees-the-extracted-draft | access | ripple | A Legal Admin who is not on the share list sees Grace's extracted draft in the Templates list with Grace as owner | actor.legal-admin | bug | Privacy | active |
| qa.access.template-extract.build-these-in-two-tabs | access | second-tab | With the same Extract chat open in two tabs, Build these in one then Apply in both makes the templates once | actor.lawyer | pm | Normal | active |
| qa.access.template-extract.slow-network-shows-the-working-steps | access | slow-network | On slow 3G, Continue in Chat shows the first message and the working steps as they happen, not a blank chat | actor.lawyer | bug | Normal | active |
| qa.access.template-extract.legal-admin-may-extract | access | who-may | A Legal Admin sees Extract from signed contracts, extracts one contract, and owns the draft | actor.legal-admin | bug | Normal | active |
| qa.access.template-extract.legal-junior-may-extract | access | who-may | A Legal Junior sees Extract from signed contracts and can start it | actor.lawyer | bug | Normal | active |
| qa.flow.template-extract.several-templates-cards-and-highlight | flow | after | After a two-template run the reply starts 'Built 2 templates as drafts.', the first opens beside the chat, the second opens from its card, and both are highlighted at the top of the list | actor.lawyer | bug | Normal | active |
| qa.flow.template-extract.a-memo-is-left-out-and-not-counted | flow | bad-input | A PDF that is not a contract is left out with 'it doesn't read like a contract', no button, and is not counted in 'these M files' | actor.lawyer | bug | Normal | active |
| qa.flow.template-extract.spaces-only-context | flow | empty-input | A Context note of only spaces counts as no note: the first message is 'Build templates from these 2 signed contracts.' | actor.lawyer | pm | Normal | active |
| qa.flow.template-extract.left-mid-way-and-reopened | flow | half-way | Leaving the chat at the Wording card and reopening it from History finds every message and the Wording card still there to answer | actor.lawyer | bug | Normal | active |
| qa.flow.template-extract.add-from-docusign | flow | happy | Add From → DocuSign opens DocuSign's own picker and the envelope picked is listed in the dialog and read in the chat | actor.lawyer | bug | Normal | active |
| qa.flow.template-extract.choose-contract-places-the-amendment | flow | happy | Choose contract places an unmatched amendment under the contract picked, and the reply no longer says it was not used | actor.lawyer | bug | Normal | active |
| qa.flow.template-extract.continue-opens-a-chat-saved-in-history | flow | happy | Continue in Chat with two contracts opens a chat saved in History, which takes the template's name once it is built | actor.lawyer | bug | Normal | active |
| qa.flow.template-extract.grouping-changed-by-chat | flow | happy | Typing 'put Harbor in its own template' shows the grouping card again with Harbor in a template of its own | actor.lawyer | bug | Normal | active |
| qa.flow.template-extract.most-recently-signed-is-kept | flow | happy | Choosing The most recently signed on the Wording card keeps the newest contract's wording for that clause | actor.lawyer | bug | Normal | active |
| qa.flow.template-extract.repository-contract-not-checked-again | flow | happy | A contract added from the Repository is taken as signed: the signature step counts it signed with no signature check on it | actor.lawyer | bug | Normal | active |
| qa.flow.template-extract.typed-go-ahead-confirms-the-grouping | flow | happy | Typing 'go ahead' while the grouping card waits confirms it as Build these does | actor.lawyer | bug | Normal | active |
| qa.flow.template-extract.typed-looks-good-applies-the-blanks | flow | happy | Typing 'looks good' while the blanks card is up applies the list as it is | actor.lawyer | bug | Normal | active |
| qa.flow.template-extract.use-it-anyway-is-a-chat-message | flow | happy | Use it anyway is sent as the person's answer in the chat, the card shows again with the contract inside, and both survive a reload | actor.lawyer | bug | Normal | active |
| qa.flow.template-extract.each-template-writes-its-own-activity-line | flow | history | With two templates built in one run, each one's Activity says 'created the template (built from N signed contracts)' with its own N | actor.lawyer | bug | Normal | active |
| qa.ui.template-extract.dialog-empty-shows-the-drop-zone | ui | empty | The Extract dialog with no contract shows its title, the drop zone, Choose Files, Add From, the Context box and a Continue in Chat that is off | actor.lawyer | bug | Normal | active |
| qa.ui.template-extract.dialog-two-wrong-files-at-once-say-the-count | ui | error | Two wrong files dropped at once are refused with 'N files weren't PDF, DOC or DOCX', and the contract already listed stays | actor.lawyer | bug | Normal | active |
| qa.ui.template-extract.dialog-keys-escape-cancels-and-tab-reaches-each | ui | keyboard | In the Extract dialog Tab reaches each control, and Escape cancels and keeps nothing | actor.lawyer | bug | Normal | active |
| qa.ui.template-extract.grouping-card-keys | ui | keyboard | On the grouping card Tab reaches Use it anyway and Build these, and Enter presses the focused one | actor.lawyer | bug | Normal | active |
| qa.ui.template-extract.grouping-card-drawn-whole | ui | loading | While Clavia reads the contracts the working steps show and the grouping card appears only whole, never part drawn | actor.lawyer | bug | Normal | active |
| qa.ui.template-extract.dialog-at-1024-and-768 | ui | narrow | With ten contracts at 1024 and 768 wide, the dialog keeps every row's controls, the Context box and both buttons inside it | actor.lawyer | bug | Normal | active |
| qa.ui.template-extract.grouping-card-at-1024-and-768 | ui | narrow | The Extract grouping card with left-out rows keeps each reason and button whole at 1024 and 768 wide | actor.lawyer | bug | Normal | active |
| qa.ui.template-extract.blanks-card-one-group-per-template | ui | normal | With two templates the blanks card has two groups, headed '<name>  1 of 2' and '<name>  2 of 2', each showing five rows then Show N more | actor.lawyer | bug | Normal | active |
| qa.ui.template-extract.dialog-file-rows-have-rename-and-remove | ui | normal | With three contracts in, each row shows its name, Rename and Remove ×, and an Add control sits under the list | actor.lawyer | bug | Normal | active |
| qa.ui.template-extract.blanks-card-folds-after-apply | ui | transition | Apply in Extract posts 'Placeholders: N applied, M kept as written' and folds the card to 'Applied N placeholders · M kept as written', which opens again to read | actor.lawyer | bug | Normal | active |
| qa.ui.template-extract.dialog-first-file-swaps-zone-for-list | ui | transition | Adding the first contract swaps the drop zone for the file list without moving the footer off screen | actor.lawyer | bug | Normal | active |
| qa.ui.template-extract.grouping-card-after-use-it-anyway | ui | transition | After Use it anyway, only the newest grouping card answers; the earlier card's buttons no longer act | actor.lawyer | pm | Normal | active |
| qa.ui.template-extract.new-extract-opens-the-dialog | ui | transition | Picking Extract from signed contracts closes the menu and opens the dialog over the list, which stays at /templates | actor.lawyer | bug | Normal | active |
| qa.ui.template-extract.add-from-lists-the-connected-sources | ui | words | Add From lists the Repository and each source the company has connected, and no source it has not | actor.lawyer | bug | Normal | active |
| qa.ui.template-extract.dialog-context-hint-names-no-playbook | ui | words | The Context box's hint reads 'e.g. Keep the most recent wording where they differ' and names no playbook | actor.lawyer | bug | Normal | active |
| qa.ui.template-extract.new-template-menu-extract-words | ui | words | The New Template menu's third item reads 'Extract from signed contracts' with its line 'AI builds a template from one or more signed contracts.' | actor.lawyer | bug | Normal | active |
| qa.ui.template-extract.wording-card-has-no-playbook-option | ui | words | The Wording card offers exactly What most of them agreed (Recommended), The most recently signed and Market standard, and no playbook option | actor.lawyer | bug | Normal | active |

## Read and change one template (`feat.template-page`, part-3-templates)

61 cases: ui 13, flow 14, access 13, api 21.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.template-page.browser-back-from-the-page | access | back | The browser's Back from the template page returns to the list as it was | actor.lawyer | pm | Normal | active |
| qa.access.template-page.a-500-character-field-name | access | large-input | A 500-character name typed in brackets is either kept whole or refused with words, never cut | actor.legal-admin | pm | Normal | active |
| qa.access.template-page.offline-typing-is-not-lost-silently | access | offline | Typing while offline says the change was not saved, and nothing pretends it saved | actor.legal-admin | bug | Normal | active |
| qa.access.template-page.reload-on-the-deep-address | access | reload | Reloading /templates/<key> opens the same template page again, not the list or a blank | actor.lawyer | bug | Normal | active |
| qa.access.template-page.last-place-delete-marks-a-suggestion-invalid | access | ripple | Deleting a field's last place takes the field, and a waiting tracked change that holds it reads This suggestion is no longer valid. | actor.lawyer | bug | Part-way | active |
| qa.access.template-page.rename-field-keeps-a-waiting-suggestion | access | ripple | Renaming a field keeps a waiting tracked change that holds its placeholder, on the renamed field, and it still applies | actor.lawyer | bug | Part-way | active |
| qa.access.template-page.restore-keeps-a-thread-with-nothing-lit | access | ripple | A restore that takes away a thread's words keeps the thread, and clicking it lights nothing | actor.lawyer | bug | Part-way | active |
| qa.access.template-page.restore-leaves-a-gone-suggestion-waiting-no-longer-valid | access | ripple | A restore that takes away the words a waiting tracked change is on keeps it waiting, marked This suggestion is no longer valid. | actor.lawyer | bug | Part-way | active |
| qa.access.template-page.second-tab-sees-typing | access | second-tab | The same person's second tab on one template shows typing from the first tab without a reload | actor.legal-admin | pm | Normal | active |
| qa.access.template-page.slow-3g-open | access | slow-network | On slow 3G the page draws its frame first and each piece fills in, with no blank and no error | actor.lawyer | bug | Normal | active |
| qa.access.template-page.editors-header-and-controls | access | who-may | An Editor sees Rename, the field controls and the Details lists, and no Publish, Archive, Delete or Restore this version | actor.requester | bug | One-way door | active |
| qa.access.template-page.legal-admin-not-shared-gets-restore | access | who-may | A Legal Admin not on the share list of someone else's template sees Restore this version on an older version | actor.legal-admin | bug | One-way door | active |
| qa.access.template-page.published-only-reader-sees-no-activity | access | who-may | A person not on the share list of a Published template sees the published version, with no Activity tab and no draft | actor.requester | bug | Privacy | active |
| qa.api.template-page.opening-does-not-move-last-updated | api | after | Reading a template twice leaves its lastUpdated as it was | actor.legal-admin | bug | Normal | active |
| qa.api.template-page.a-drafts-rename-to-a-published-name-is-kept | api | bad-input | A draft renamed to the name of a Published template is kept until Publish | actor.legal-admin | bug | Normal | active |
| qa.api.template-page.a-published-rename-to-a-taken-name-is-refused | api | bad-input | A Published template renamed to another Published name, in other case with end spaces, is refused and keeps its name | actor.legal-admin | bug | Normal | active |
| qa.api.template-page.field-rename-to-a-taken-or-empty-name | api | bad-input | A field rename to another field's name, in other case, or to an empty name is refused and both names stay | actor.legal-admin | bug | Normal | active |
| qa.api.template-page.one-field-per-name-ignoring-case-and-ends | api | bad-input | Adding ' qa fee ' after 'QA Fee' makes no second field | actor.legal-admin | bug | Normal | active |
| qa.api.template-page.set-style-stores-and-refuses-an-unknown-style | api | bad-input | A style pick of curly is stored; a style outside the five is refused and curly stays | actor.legal-admin | bug | Normal | active |
| qa.api.template-page.a-blank-name-saves-nothing | api | empty-input | A rename to spaces only stores nothing: the name stays | actor.legal-admin | bug | Normal | active |
| qa.api.template-page.jurisdiction-cleared-to-blank | api | empty-input | Jurisdiction sent as blank is stored blank | actor.legal-admin | bug | Normal | active |
| qa.api.template-page.type-cannot-be-cleared | api | empty-input | A Type sent as blank is not stored: Type keeps its value | actor.legal-admin | bug | Normal | active |
| qa.api.template-page.field-delete-and-undo | api | happy | Deleting a field removes it, and sending its undo within 10 seconds brings it back with the same key | actor.legal-admin | bug | Normal | active |
| qa.api.template-page.field-rename-keeps-the-key | api | happy | Renaming a field keeps its key and stores the new name | actor.legal-admin | bug | Normal | active |
| qa.api.template-page.restore-version-publishes-nothing | api | happy | Restoring v1 into a template published as v1 keeps it Published at v1 and adds no version | actor.legal-admin | bug | Normal | active |
| qa.api.template-page.set-detail-stores-the-type | api | happy | A Legal Admin's Type change is stored on the template and nothing else of it moves | actor.legal-admin | bug | Normal | active |
| qa.api.template-page.a-change-to-a-deleted-template-is-refused | api | linked-gone | set-detail, set-style and field-add on a deleted template are refused | actor.legal-admin | bug | Normal | active |
| qa.api.template-page.editor-may-not-restore-a-version | api | not-allowed | An Editor's restore-version call is refused and the draft is as it was | actor.requester | bug | One-way door | active |
| qa.api.template-page.no-restore-into-an-archived-template | api | not-allowed | A restore-version on an Archived template is refused | actor.legal-admin | bug | Normal | active |
| qa.api.template-page.two-adds-of-one-name-at-once | api | same-time | Two adds of 'QA Fee' sent at the same moment leave one field | actor.legal-admin | bug | Normal | active |
| qa.api.template-page.commenter-changes-nothing | api | who-may | Every change call a Commenter sends is refused on the server and the template stays as it was | actor.requester | bug | One-way door | active |
| qa.api.template-page.editor-rename-goes-into-the-draft | api | who-may | An Editor's rename of a draft is stored on it straight away | actor.requester | bug | One-way door | active |
| qa.api.template-page.legal-admin-changes-someone-elses-template | api | who-may | A Legal Admin not on its share list changes another person's template's Language, and it is stored | actor.legal-admin | bug | One-way door | active |
| qa.api.template-page.no-share-read-of-a-draft-sends-nothing | api | who-may | A person not on a draft's share list gets a refusal from the template read, with no name, wording or field in it | actor.requester | bug | Privacy | active |
| qa.flow.template-page.activity-count-grows-without-reload | flow | after | After a detail change the Activity (N) count grows by 1 and the new line is first, with no reload | actor.legal-admin | bug | Normal | active |
| qa.flow.template-page.back-and-close-bring-the-list-back | flow | after | ‹ Back to Templates and × Close both bring back the list with its view, filter, search, grouping and sort | actor.lawyer | bug | Normal | active |
| qa.flow.template-page.rename-from-name-menu | flow | after | Name ▾ → Rename with Enter keeps the new name, says Renamed, and the list row shows it with no reload | actor.legal-admin | bug | Normal | active |
| qa.flow.template-page.card-frame-matches-the-own-page | flow | happy | A template card's Open puts the template beside the chat with the same Fields (N) and wording its own page shows | actor.legal-admin | bug | Normal | active |
| qa.flow.template-page.change-type-in-details | flow | happy | Picking DPA for Type saves at once, writes 'You changed Type to DPA', and leaves Owner and Status as they were | actor.legal-admin | bug | Normal | active |
| qa.flow.template-page.create-from-field-list | flow | happy | Create “<words>” in the field list makes the field, adds 1 to Fields (N), and writes 'You added a field' | actor.legal-admin | bug | Normal | active |
| qa.flow.template-page.delete-field-from-its-menu | flow | happy | ⋯ → Delete on Fee drops it from Fields, turns its place into the word Fee, with no dialog | actor.legal-admin | bug | Normal | active |
| qa.flow.template-page.delete-placeholder-keeps-the-field | flow | happy | Delete Placeholder on one of Customer's 2 places removes that place only and says Placeholder deleted | actor.legal-admin | bug | Normal | active |
| qa.flow.template-page.open-from-row-menu-open | flow | happy | ⋯ → Open on a list row opens the template page full page at its own address | actor.lawyer | bug | Normal | active |
| qa.flow.template-page.pick-merge-fields-style | flow | happy | Picking Merge fields restyles every placeholder at once and writes 'You changed placeholders to Merge fields' | actor.legal-admin | bug | Normal | active |
| qa.flow.template-page.rename-field-with-the-pencil | flow | happy | The pencil on a field renames every placeholder of it and writes 'You renamed a field' | actor.legal-admin | bug | Normal | active |
| qa.flow.template-page.restore-a-version-moves-last-updated | flow | happy | Restore this version on v1 says v1 is restored into the draft., leaves Published as it was, and moves Last updated | actor.lawyer | bug | Normal | active |
| qa.flow.template-page.typing-saves-and-moves-last-updated | flow | happy | Typing in the wording sends one draft save after it stops and moves Details' Last updated to today | actor.legal-admin | bug | Normal | active |
| qa.flow.template-page.a-detail-change-after-the-template-is-deleted | flow | linked-gone | Picking a Type on a page still open after the template was deleted says This template has been deleted. | actor.legal-admin | bug | Normal | active |
| qa.ui.template-page.a-deleted-templates-link-says-so | ui | deleted-item | A link to a deleted template opens a page that says This template has been deleted., with the way back | actor.legal-admin | bug | Normal | active |
| qa.ui.template-page.never-published-lists-only-the-draft | ui | empty | A template never published lists only the draft under Versions ▸, and Details' Version reads v1 | actor.legal-admin | bug | Normal | active |
| qa.ui.template-page.comments-count-read-fails-in-its-own-place | ui | error | A failed Comments count read shows Couldn't load with Try again in its own place, and the rest of the page stays | actor.lawyer | bug | Normal | active |
| qa.ui.template-page.the-template-read-itself-fails | ui | error | When the read of the template itself fails, the page says so with a way to try again, never a blank | actor.lawyer | pm | Normal | active |
| qa.ui.template-page.name-menu-by-keys-and-focus-back | ui | keyboard | Name ▾ opens with Enter, ↑ ↓ move through its items, and Escape closes it with focus back on Name ▾ | actor.lawyer | bug | Normal | active |
| qa.ui.template-page.loads-in-pieces-and-never-flashes | ui | loading | While its reads are out the page draws the frame and wording first, with still placeholders, and a fast read flashes nothing | actor.lawyer | bug | Normal | active |
| qa.ui.template-page.forty-fields-list-whole-in-order | ui | long-content | A template with 40 fields lists all 40 in Fields, in the order they first appear, with Fields (40) on the tab | actor.legal-admin | bug | Normal | active |
| qa.ui.template-page.narrow-1024-and-768 | ui | narrow | At 1024 and 768 wide the header, side panel and wording fit with no clipped control and no sideways scroll | actor.lawyer | pm | Normal | active |
| qa.ui.template-page.header-left-to-right-for-the-owner | ui | normal | The owner's header in Clavia mode reads ‹, the name ▾, Edit with Chat, Share, Comments, Publish and × in that order, with no Open in Word | actor.lawyer | bug | Normal | active |
| qa.ui.template-page.a-clavia-version-band-words | ui | words | A version Clavia saved shows in Versions ▸ as by Clavia, and its band says saved by Clavia, not published | actor.legal-admin | bug | Normal | active |
| qa.ui.template-page.details-rows-and-dates | ui | words | Details lists Type, Jurisdiction, Language, Owner, Status, Version, Created and Last updated, dates as D Mon YYYY | actor.lawyer | bug | Normal | active |
| qa.ui.template-page.placeholder-style-option-words | ui | words | Placeholder Style offers the five styles in the book's words, each with how it looks | actor.lawyer | bug | Normal | active |
| qa.ui.template-page.side-panel-and-hint-words | ui | words | The side panel's tabs, knob and hint read the book's words letter for letter | actor.lawyer | bug | Normal | active |

## Share, comment and suggest (`feat.template-review`, part-3-templates)

58 cases: ui 23, flow 13, access 13, api 9.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.template-review.back-with-the-share-dialog-open | access | back | Browser Back with the Share dialog open leaves the template page and saves no half-made change | actor.lawyer | pm | Normal | active |
| qa.access.template-review.very-long-comment | access | large-input | A 20,000-character comment is either sent whole or refused with words; it is never cut silently | actor.lawyer-2 | pm | Normal | active |
| qa.access.template-review.comment-send-offline | access | offline | A comment sent while offline is not shown as added; the words stay in the box and a second Send makes one thread | actor.lawyer-2 | bug | Normal | active |
| qa.access.template-review.share-reload-keeps-the-add | access | reload | An add in the Share dialog followed by an immediate reload is still on the list: each change saved when made | actor.lawyer | bug | Privacy | active |
| qa.access.template-review.comment-keeps-last-updated | access | ripple | A new thread leaves T's wording and Last updated as they were; only Activity gains a line | actor.lawyer-2 | bug | Normal | active |
| qa.access.template-review.removed-person-stays-a-user | access | ripple | A person removed from T keeps their own templates and other shares; only T's draft is taken from them | actor.lawyer | bug | Privacy | active |
| qa.access.template-review.second-tab-sees-new-thread-on-reopen | access | second-tab | A thread added in one tab shows in a second tab's pane when the pane is next opened, and a reply being typed there is kept | actor.lawyer | bug | Normal | active |
| qa.access.template-review.threads-read-on-slow-network | access | slow-network | On slow 3G the wording draws first and the Comments count waits on its own read, never blocking the page | actor.lawyer | bug | Normal | active |
| qa.access.template-review.chat-contributor-cannot-share-in-chat | access | who-may | An Editor, a Contributor on the template's chat, finds no way to share in the chat but shares from the list | actor.requester | bug | Privacy | active |
| qa.access.template-review.commenter-deletes-own-thread | access | who-may | A Commenter who started a thread may delete it; the Commenter is offered no Delete on another person's thread | actor.lawyer-2 | bug | Normal | active |
| qa.access.template-review.commenter-not-offered-open-in-word | access | who-may | A Commenter is offered Open in Word in neither mode: hidden in Word mode, and in Clavia mode no one has it | actor.lawyer-2 | bug | Privacy | active |
| qa.access.template-review.share-who-may-commenter-refused | access | who-may | A Commenter is offered no Share in the row ⋯ or the header | actor.lawyer-2 | bug | Privacy | active |
| qa.access.template-review.share-who-may-published-only-viewer | access | who-may | A person on no list who sees only the Published version gets no Share, no thread, no count and no suggestion | actor.requester-2 | bug | Privacy | active |
| qa.api.template-review.editor-changes-land-directly | api | happy | An Editor's rename, detail and field changes go straight into the draft, with no suggestion waiting | actor.requester | bug | Normal | active |
| qa.api.template-review.commenter-changes-refused | api | not-allowed | A Commenter's rename, detail change and field add are refused, and T's name and Last updated stay | actor.lawyer-2 | bug | Privacy | active |
| qa.api.template-review.unshared-person-refused-a-never-published-draft | api | not-allowed | A person on no list who is not a Legal Admin is refused the read of a never-published draft | actor.requester-2 | bug | Privacy | active |
| qa.api.template-review.removed-editor-refused | api | ripple | An Editor removed from a never-published draft is refused its read and a rename at once | actor.requester | bug | Privacy | active |
| qa.api.template-review.commenter-rights | api | who-may | A Commenter reads T's draft with comment true and share, change and editContent false | actor.lawyer-2 | bug | Privacy | active |
| qa.api.template-review.editor-rights | api | who-may | An Editor reads T with share, comment, change and editContent true | actor.requester | bug | Privacy | active |
| qa.api.template-review.legal-admin-rights | api | who-may | A Legal Admin on no list reads T with share, comment and see-draft true | actor.legal-admin | bug | Privacy | active |
| qa.api.template-review.owner-rights | api | who-may | The owner's template read answers share, comment and change true for T | actor.lawyer | bug | Privacy | active |
| qa.api.template-review.published-only-viewer-rights | api | who-may | A person on no list reads a Published template with seeDraft, comment and share false | actor.requester-2 | bug | Privacy | active |
| qa.flow.template-review.accept-takes-the-mark-for-everyone | flow | happy | The owner's Accept puts the change in the draft and the mark is gone for the Commenter too | actor.lawyer | bug | Normal | active |
| qa.flow.template-review.comment-on-selected-words | flow | happy | A Commenter's comment on selected words is listed, counted on the button and written to Activity, with no reload | actor.lawyer-2 | bug | Normal | active |
| qa.flow.template-review.delete-thread-takes-replies | flow | happy | Deleting a thread with replies takes the replies too, drops the button's count at once and unlights its words | actor.lawyer | bug | Normal | active |
| qa.flow.template-review.reject-takes-the-mark-for-everyone | flow | happy | The owner's Reject leaves clause 4 as it was and the mark is gone for the Commenter too | actor.lawyer | bug | Normal | active |
| qa.flow.template-review.reopen-then-undo | flow | happy | Reopen thread, then Undo within 10 seconds puts the thread back Resolved | actor.requester | bug | Normal | active |
| qa.flow.template-review.reply-shows-no-message | flow | happy | A reply joins the end of the thread and shows no message; the thread stays Open and keeps its author | actor.lawyer-2 | bug | Normal | active |
| qa.flow.template-review.resolve-then-undo | flow | happy | Resolve thread, then Undo within 10 seconds puts the thread back Open in its place and the count back | actor.lawyer | bug | Normal | active |
| qa.flow.template-review.share-add-from-the-list-row | flow | happy | The owner shares from the list row ⋯: the person is added as Editor at once and their Templates list shows the draft | actor.lawyer | bug | Privacy | active |
| qa.flow.template-review.share-remove-from-a-never-published-draft | flow | happy | Removing an Editor from a never-published draft: their next open says to ask the owner and shows nothing of the template | actor.lawyer | bug | Privacy | active |
| qa.flow.template-review.share-role-editor-to-commenter | flow | happy | Making an Editor a Commenter takes away Open in Word and typing at once, and leaves commenting | actor.lawyer | bug | Privacy | active |
| qa.flow.template-review.suggest-in-word | flow | happy | An Editor's tracked change in Word comes back as a waiting suggestion named as theirs, seen by the Commenter | actor.requester | bug | Normal | active |
| qa.flow.template-review.comment-on-a-deleted-template | flow | linked-gone | A comment sent from a page still open after the template was deleted makes no thread and the page says the template is gone | actor.lawyer-2 | pm | Normal | active |
| qa.flow.template-review.copy-link-to-someone-not-shared | flow | not-allowed | A copied link opened by someone not on the list of a never-published draft says to ask the owner and shows no name | actor.requester-2 | bug | Privacy | active |
| qa.ui.template-review.suggestion-mark-gone-text | ui | deleted-item | A suggestion whose words were deleted stays, marked 'This suggestion is no longer valid.', on a Commenter's screen too | actor.lawyer-2 | bug | Normal | active |
| qa.ui.template-review.thread-whose-words-are-gone | ui | deleted-item | A thread whose words were changed away stays listed, readable by a Commenter, and lights nothing | actor.lawyer-2 | bug | Normal | active |
| qa.ui.template-review.comments-pane-empty-for-a-commenter | ui | empty | A Commenter opening the pane of a template with no thread reads the empty lines and still gets + Comment | actor.lawyer-2 | bug | Normal | active |
| qa.ui.template-review.comments-tab-with-no-thread | ui | empty | The Open tab with every thread resolved says 'No open threads.' and the Resolved tab with none says 'No resolved threads.' | actor.lawyer | bug | Normal | active |
| qa.ui.template-review.comments-read-fails | ui | error | A failed threads read shows 'Couldn't load' with Try again in the pane, and the rest of the page stays | actor.lawyer | bug | Normal | active |
| qa.ui.template-review.comments-pane-keyboard | ui | keyboard | Tab reaches + Comment, the tabs and a thread's ⋯; Escape closes the ⋯ with focus back on it | actor.lawyer | bug | Normal | active |
| qa.ui.template-review.delete-dialog-keyboard | ui | keyboard | In the Delete this thread? dialog Escape cancels and keeps the thread; Enter presses Delete | actor.requester | bug | Normal | active |
| qa.ui.template-review.share-dialog-keyboard | ui | keyboard | Tab reaches every control of the Share dialog, Escape closes it, and Escape on the shared-chat warning writes nothing | actor.lawyer | bug | Privacy | active |
| qa.ui.template-review.suggestion-keyboard | ui | keyboard | The owner reaches a suggestion's Accept and Reject with Tab, and Enter on Accept settles it | actor.lawyer | bug | Normal | active |
| qa.ui.template-review.comments-count-loading | ui | loading | While the threads read is out, the Comments count shows a still placeholder; a read under 300 ms shows none | actor.lawyer | bug | Normal | active |
| qa.ui.template-review.share-dialog-loading | ui | loading | While the share list read is out the dialog shows a holding state, not an owner-only list; a read under 300 ms shows none | actor.lawyer | pm | Normal | active |
| qa.ui.template-review.comments-pane-narrow | ui | narrow | At 1024 and 768 wide the pane, its tabs, a thread's ⋯ and the Reply box stay whole and nothing scrolls sideways | actor.lawyer | bug | Normal | active |
| qa.ui.template-review.delete-dialog-narrow | ui | narrow | At 1024 and 768 wide the Delete this thread? dialog keeps its question and both buttons whole | actor.requester | bug | Normal | active |
| qa.ui.template-review.review-header-narrow | ui | narrow | At 1024 and 768 wide the header's Share and Comments with its number stay whole | actor.lawyer | bug | Normal | active |
| qa.ui.template-review.share-dialog-narrow | ui | narrow | At 1024 and 768 wide the Share dialog's names, roles, removes and Copy link stay inside it | actor.lawyer | bug | Normal | active |
| qa.ui.template-review.comments-pane-normal | ui | normal | The Comments pane draws its header, the three tabs with counts, and the button's number equals the Open count | actor.lawyer | bug | Normal | active |
| qa.ui.template-review.delete-dialog-normal | ui | normal | Delete thread opens the small dialog with Cancel first and Delete second, and Cancel changes nothing | actor.requester | bug | Normal | active |
| qa.ui.template-review.share-dialog-normal | ui | normal | The Share dialog lists the owner first with no role and no remove, each other person with a role, the add box on top and Copy link at the foot | actor.lawyer | bug | Normal | active |
| qa.ui.template-review.suggestion-mark-normal | ui | normal | A waiting suggestion is marked as Word marks it: inserted words marked, deleted words struck through, and pointing shows who and when | actor.lawyer | bug | Normal | active |
| qa.ui.template-review.comments-pane-folds-side-panel | ui | transition | Opening Comments folds the side panel; closing the pane brings back the tab that was open, with no second draw | actor.lawyer | bug | Normal | active |
| qa.ui.template-review.comments-pane-words | ui | words | Every label and message of the comment flow matches the book letter for letter | actor.lawyer | bug | Normal | active |
| qa.ui.template-review.review-words-on-page | ui | words | The page's review words read as the book says: Share, Comments, Comment over selected words, Accept and Reject, and the changed-text mark | actor.lawyer | bug | Normal | active |
| qa.ui.template-review.share-dialog-words | ui | words | The Share dialog's words, its role names, Copy link's message and the shared-chat warning match the book letter for letter | actor.lawyer | bug | Privacy | active |

## Upload templates (`feat.template-upload`, part-3-templates)

48 cases: ui 23, flow 16, access 9, api 0.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.template-upload.back-after-upload | access | back | Browser back from the new Upload chat returns to the Templates list with no dialog and keeps the chat | actor.lawyer | pm | Normal | active |
| qa.access.template-upload.other-lawyer-opens-the-chat-address | access | deep-link | Another Legal person who opens the Upload chat's address does not see its files or cards | actor.legal-admin | pm | Privacy | active |
| qa.access.template-upload.very-large-file | access | large-input | A 300-page, 40 MB DOCX is accepted and read, or refused with a reason, never left spinning | actor.lawyer | pm | Normal | active |
| qa.access.template-upload.offline-on-upload | access | offline | Offline when Upload is pressed keeps the dialog with its files and note and says the upload did not start | actor.lawyer | pm | Normal | active |
| qa.access.template-upload.reload-while-card-waits | access | reload | Reloading the chat's address while the blanks card waits shows the same card, still answerable | actor.lawyer | bug | Normal | active |
| qa.access.template-upload.one-chat-is-the-conversation-of-each-template | access | ripple | Two templates made in one Upload chat each open that same chat from Edit with Chat, and History titles it after the template | actor.lawyer | bug | Normal | active |
| qa.access.template-upload.apply-in-two-tabs | access | second-tab | The same Upload chat open in two tabs: Apply in the first, then Apply in the second makes no second template | actor.lawyer | pm | Normal | active |
| qa.access.template-upload.legal-admin-may-upload | access | who-may | A Legal Admin sees Upload templates and can upload | actor.legal-admin | bug | Normal | active |
| qa.access.template-upload.legal-junior-may-upload | access | who-may | A Legal Junior sees Upload templates and can upload | actor.lawyer-junior | bug | Normal | active |
| qa.flow.template-upload.leave-out-one-agreement-of-a-pack | flow | after | Typing 'leave out the order form' on a pack's grouping card shows it again with the MSA only, and only the MSA is made | actor.lawyer | bug | Normal | active |
| qa.flow.template-upload.renamed-placeholder-is-the-field | flow | after | A placeholder renamed on the blanks card is the field's name after Apply, an ordinary field with no suggested mark | actor.lawyer | bug | Normal | active |
| qa.flow.template-upload.repository-file-from-add-from | flow | after | Add From lists only connected sources and the Repository; a Repository file joins the list with a source mark | actor.lawyer | bug | Normal | active |
| qa.flow.template-upload.typed-apply-words-apply | flow | after | Typing 'looks good' while the blanks card is up applies the list as it is | actor.lawyer | bug | Normal | active |
| qa.flow.template-upload.typed-go-ahead-confirms-grouping | flow | after | Typing 'go ahead' in place of pressing Build these confirms the grouping | actor.lawyer | bug | Normal | active |
| qa.flow.template-upload.unticked-deal-value-listed | flow | after | A filled-in value the lawyer unticks stays written and the reply names it as a deal value left in the wording | actor.lawyer | bug | Privacy | active |
| qa.flow.template-upload.add-a-placeholder-only-when-found | flow | bad-input | + Add a placeholder adds nothing for words not in the document, and adds a ticked row for words that are | actor.lawyer | bug | Normal | active |
| qa.flow.template-upload.drop-of-mixed-files-on-the-list | flow | bad-input | Dropping a .docx and a .zip on the list opens the dialog with the .docx only and the wrong-type line | actor.lawyer | bug | Normal | active |
| qa.flow.template-upload.other-words-on-blanks-card-change-nothing | flow | bad-input | Other typed words while the blanks card is up get the fixed line and change nothing | actor.lawyer | bug | Normal | active |
| qa.flow.template-upload.unclear-grouping-change-asks | flow | bad-input | Typing 'split them' on a grouping card asks with a card how to split, and changes nothing yet | actor.lawyer | bug | Normal | active |
| qa.flow.template-upload.removing-every-file-turns-upload-off | flow | empty-input | Adding two files then removing both turns Upload off again and reads 'Upload' | actor.lawyer | bug | Normal | active |
| qa.flow.template-upload.spaces-only-context | flow | empty-input | A Context note of only spaces is not posted as a blank message | actor.lawyer | pm | Normal | active |
| qa.flow.template-upload.leave-mid-way-and-come-back | flow | half-way | Leaving the chat while the grouping card waits and reopening it from History finds the card still answerable, with nothing built | actor.lawyer | bug | Normal | active |
| qa.flow.template-upload.grouping-changed-by-chat | flow | happy | Typing 'put <file> in its own template' shows the grouping card again with one more template | actor.lawyer | bug | Normal | active |
| qa.flow.template-upload.one-file-chosen-to-draft | flow | happy | One DOCX chosen with Choose Files becomes a Draft v1 owned by the uploader, with one Activity line | actor.lawyer | bug | Normal | active |
| qa.flow.template-upload.double-press-upload-one-chat | flow | same-time | Two fast clicks on Upload open one chat, not two | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.blanks-none-ticked-apply-off | ui | empty | Unticking every row turns Apply off | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.dialog-empty-shows-the-drop-zone | ui | empty | The Upload Templates dialog with no file shows the drop zone, Choose Files, Add From and an Upload that is off | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.dialog-refuses-other-file-kinds | ui | error | A .dotx, a .txt and an upper-case .DOCX: the two that are not PDF, DOC or DOCX are refused with the plural line, the .DOCX is kept | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.blanks-rename-keys | ui | keyboard | On the blanks card, Enter finishes a placeholder rename, and an empty name finished with Escape puts the old name back | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.dialog-keyboard | ui | keyboard | Tab reaches every control of the dialog, Enter presses Upload, Escape cancels | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.grouping-keyboard | ui | keyboard | Tab reaches Build these on the grouping card and Enter presses it | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.dialog-upload-button-while-its-call-runs | ui | loading | While the Upload call is out the button is off and says it is working; a fast answer shows no flash | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.grouping-drawn-whole-after-reading | ui | loading | While Clavia reads four files the working steps show and no part of the grouping card is drawn | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.blanks-show-more | ui | long-content | A group of twelve rows shows its first eight then 'Show 4 more'; with several templates each group shows five first | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.dialog-long-context-note | ui | long-content | A 3,000-character Context note stays inside the dialog and becomes the first chat message whole | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.blanks-narrow-1024-and-768 | ui | narrow | At 1024 and 768 wide the blanks card's rows, names and Apply stay inside the chat | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.dialog-narrow-1024-and-768 | ui | narrow | At 1024 and 768 wide the dialog with 14 files keeps every row's Rename and Remove × and the footer buttons whole | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.grouping-narrow-1024-and-768 | ui | narrow | At 1024 and 768 wide the grouping card with five templates and a left-out file keeps names and Build these inside the chat | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.blanks-normal-rows | ui | normal | The blanks card's heading row has Select all, and a value that appears three times shows 3× | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.dialog-normal-file-rows | ui | normal | With three files in, each row shows its type tile, its name without the extension, Rename and Remove ×, and + Add sits under the list | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.grouping-one-file-two-agreements | ui | normal | One file holding an MSA and its order form shows the grouping card with one row per agreement | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.blanks-folds-after-apply | ui | transition | After Apply the person's message reads 'Placeholders: N applied, M kept as written' and the card folds and reopens to read only | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.dialog-zone-swaps-for-the-list-and-back | ui | transition | The drop zone gives way to the file list when the first file is in, and comes back when the last is removed | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.list-drop-opens-the-dialog-with-the-files | ui | transition | Files dragged onto the list open the Upload Templates dialog with those files already in it | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.blanks-group-heading-and-add-box-words | ui | words | With several templates each group is headed '<name>  N of M', and + Add a placeholder shows its hint and its live count | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.dialog-words | ui | words | Every word of the Upload Templates dialog matches the book letter for letter | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.grouping-file-count-leaves-out-the-memo | ui | words | The card's first line counts only the files that read like a contract: three contracts and a memo read 'from these 3 files' | actor.lawyer | bug | Normal | active |
| qa.ui.template-upload.list-new-template-upload-item-words | ui | words | New Template's second item reads 'Upload templates' with the line 'Upload one or more of your existing templates.' | actor.lawyer | bug | Normal | active |

## Open in Word and Download (`feat.template-word-and-download`, part-3-templates)

56 cases: ui 16, flow 7, access 20, api 13.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.template-word-and-download.back-after-a-row-download | access | back | Browser Back after a row Download leaves the person where they came from, not on a blank download page | actor.requester | pm | Normal | active |
| qa.access.template-word-and-download.deep-link-then-download | access | deep-link | Opening a template's address directly and pressing the header Download gives the person their version | actor.requester | bug | Privacy | retired |
| qa.access.template-word-and-download.deep-link-then-open-in-word | access | deep-link | Opening a template's address directly in Word mode and pressing Open in Word opens Word in a new tab | actor.lawyer | bug | Normal | active |
| qa.access.template-word-and-download.offline-download-says-so | access | offline | Pressing Download offline shows a message that it did not work, and no 'Downloading' message | actor.requester | pm | Normal | active |
| qa.access.template-word-and-download.a-second-open-after-the-close-opens-the-same-file | access | part-way | Open in Word after a session closed opens the same file again, holding the changes brought back | actor.legal-admin | bug | Part-way | active |
| qa.access.template-word-and-download.an-editor-removed-while-in-word | access | part-way | An Editor taken off the share list while in Word has their next change refused; what came back before stays | actor.legal-admin | bug | Privacy | active |
| qa.access.template-word-and-download.archive-while-someone-is-in-word | access | part-way | Archiving a template while an Editor is in Word brings their changes into the draft before it turns read only | actor.legal-admin | bug | Part-way | active |
| qa.access.template-word-and-download.mode-switch-while-someone-is-in-word | access | part-way | Switching to Clavia mode while someone is in Word lets their session go on, and the header then holds no Open in Word | actor.legal-admin | bug | Part-way | active |
| qa.access.template-word-and-download.someone-joins-a-file-another-has-open | access | part-way | While the owner is in Word, an Editor's Open in Word takes them into the same file and the owner goes on | actor.lawyer | bug | Part-way | active |
| qa.access.template-word-and-download.reload-after-open-in-word | access | reload | Reloading the template page while it is open in Word shows the changes already made there and keeps Open in Word | actor.legal-admin | bug | Normal | active |
| qa.access.template-word-and-download.a-suggestion-on-words-changed-in-word-is-marked | access | ripple | A waiting suggestion whose words were changed in Word stays, marked 'The text changed since this was suggested' | actor.legal-admin | bug | Normal | active |
| qa.access.template-word-and-download.a-thread-on-words-changed-in-word-stays | access | ripple | A comment thread whose words were taken out in Word stays in Comments, with nothing highlighted | actor.legal-admin | bug | Normal | active |
| qa.access.template-word-and-download.after-the-close-no-one-counts-as-in-word | access | ripple | After a Word session closes, the template no longer counts as open in Word: Publish is not stopped by it | actor.legal-admin | bug | Normal | active |
| qa.access.template-word-and-download.second-tab-follows-word | access | second-tab | A second tab of the same template page follows a change made in Word without a reload | actor.legal-admin | bug | Normal | active |
| qa.access.template-word-and-download.slow-3g-download | access | slow-network | Under slow 3G the row Download shows its message and gives exactly one file | actor.requester | bug | Normal | active |
| qa.access.template-word-and-download.a-commenter-has-no-open-in-word-but-downloads | access | who-may | In Word mode a Commenter sees no Open in Word, not even greyed, and still downloads from the row | actor.requester | bug | Privacy | active |
| qa.access.template-word-and-download.a-legal-admin-not-on-the-list-opens-in-word | access | who-may | A Legal Admin who neither owns nor is shared a draft is offered Open in Word on it | actor.legal-admin | bug | Privacy | active |
| qa.access.template-word-and-download.an-editor-is-offered-open-in-word | access | who-may | An Editor is offered Open in Word and Download in Word mode | actor.lawyer | bug | Privacy | active |
| qa.access.template-word-and-download.clavia-mode-no-open-in-word-for-anyone | access | who-may | In Clavia mode nobody sees Open in Word: not the owner, a Legal Admin, an Editor or a Commenter | actor.legal-admin | bug | Normal | active |
| qa.access.template-word-and-download.no-open-in-word-on-an-archived-template | access | who-may | The owner of an Archived template sees no Open in Word and keeps Download in the row | actor.lawyer | bug | Normal | active |
| qa.api.template-word-and-download.a-reader-is-refused-until-publish-then-gets-it | api | after | A Non-legal reader is refused a draft clone on no share list, and after its first Publish gets the published version | actor.requester | bug | Privacy | active |
| qa.api.template-word-and-download.download-stores-nothing | api | after | A download leaves Last updated, the status and the versions of the template as they were | actor.legal-admin | bug | Normal | active |
| qa.api.template-word-and-download.a-commenter-gets-a-never-published-draft | api | empty-input | A Commenter's download of a never-published draft answers the draft, not a refusal | actor.requester | bug | Normal | active |
| qa.api.template-word-and-download.the-owner-downloads-an-archived-template | api | happy | The owner's download of an Archived template answers a file | actor.lawyer | bug | Normal | active |
| qa.api.template-word-and-download.download-of-a-deleted-template-is-refused | api | linked-gone | A download sent for a template already deleted is refused, with no file | actor.legal-admin | bug | Privacy | active |
| qa.api.template-word-and-download.a-requester-may-not-download-an-unshared-archived | api | not-allowed | A Non-legal person on no list gets a refusal for an Archived template, which is seen as a draft is | actor.requester | bug | Privacy | active |
| qa.api.template-word-and-download.a-requester-may-not-download-an-unshared-draft | api | not-allowed | A Non-legal person not on a draft's list gets a refusal with no file | actor.requester | bug | Privacy | active |
| qa.api.template-word-and-download.download-of-a-key-that-names-nothing | api | not-found | A download sent with a key no template has is refused, with no file | actor.legal-admin | bug | Normal | active |
| qa.api.template-word-and-download.a-legal-admin-downloads-a-draft-not-shared | api | who-may | A Legal Admin downloads someone else's unshared draft and gets the draft | actor.legal-admin | bug | Normal | active |
| qa.api.template-word-and-download.a-reader-on-no-list-gets-the-published-version | api | who-may | A Non-legal person on no share list gets the published version of a Published template | actor.requester | bug | Privacy | active |
| qa.api.template-word-and-download.commenter-gets-the-published-version | api | who-may | A Commenter's download answers the published version 1, not the draft | actor.requester | bug | Privacy | active |
| qa.api.template-word-and-download.editor-gets-the-draft | api | who-may | An Editor's download answers the draft | actor.lawyer | bug | Normal | active |
| qa.api.template-word-and-download.owner-gets-the-draft | api | who-may | The owner's download answers the draft, named '<name>.docx' | actor.legal-admin | bug | Normal | active |
| qa.flow.template-word-and-download.a-closed-session-with-no-change-brings-nothing | flow | after | A Word session closed with no change brings nothing in: Last updated, the wording and the versions stay as they were | actor.legal-admin | bug | Normal | active |
| qa.flow.template-word-and-download.a-name-a-file-cannot-hold | flow | bad-input | Download of a template named with / : ? gives a file whose name keeps the rest of the name and ends in .docx | actor.legal-admin | pm | Normal | active |
| qa.flow.template-word-and-download.an-empty-draft-opens-as-an-empty-file | flow | empty-input | Open in Word on a draft whose wording is empty opens an empty Word file, with no error | actor.legal-admin | bug | Normal | active |
| qa.flow.template-word-and-download.download-from-the-row | flow | happy | An Editor's Download from the row ⋯ gives '<name>.docx' with the draft's clause 10 and no suggestion or comment | actor.lawyer | bug | Normal | active |
| qa.flow.template-word-and-download.open-in-word-from-the-header | flow | happy | The owner's Open in Word opens the template's Word file in a new tab and Activity's top line reads 'You opened in Word' | actor.legal-admin | bug | Normal | active |
| qa.flow.template-word-and-download.open-in-word-writes-one-activity-line | flow | history | An Editor's Open in Word writes one 'opened in Word' line, and the Download before it writes none | actor.lawyer | bug | Normal | active |
| qa.flow.template-word-and-download.no-sharepoint-open-in-word-asks-to-sign-in | flow | linked-gone | In Word mode with SharePoint gone, Open in Word asks the person to sign in to SharePoint: nothing downloads, Word and Clavia's editor do not open | actor.lawyer | bug | One-way door | active |
| qa.ui.template-word-and-download.header-download-on-a-template-deleted-meanwhile | ui | deleted-item | In Clavia mode the header Download on a page whose template was deleted meanwhile says 'This template has been deleted.' | actor.lawyer | bug | Privacy | retired |
| qa.ui.template-word-and-download.header-download-failure-says-why | ui | error | When the header Download fails, the message area says it failed with a reason and no 'Downloading' message stays | actor.lawyer | pm | Normal | retired |
| qa.ui.template-word-and-download.row-download-failure-says-why | ui | error | When the row's Download fails, the message area says it failed with a reason, and the list stays as it was | actor.requester | pm | Normal | active |
| qa.ui.template-word-and-download.header-button-by-keys | ui | keyboard | Tab reaches the header's Open in Word after Comments, and Enter or Space presses it | actor.lawyer | bug | Normal | active |
| qa.ui.template-word-and-download.row-download-by-keys | ui | keyboard | On the list, ⋯ opens by keyboard, ↓ reaches Download, Enter downloads and focus goes back to ⋯ | actor.requester | bug | Normal | active |
| qa.ui.template-word-and-download.header-button-busy-while-its-call-runs | ui | loading | While the header Open in Word call is out, the button shows it is busy and a second press opens nothing more | actor.lawyer | pm | Normal | active |
| qa.ui.template-word-and-download.header-download-long-name-message | ui | long-content | The header Download of a 150-character template shows its whole name in the message and names the file with all 150 characters | actor.lawyer | bug | Normal | retired |
| qa.ui.template-word-and-download.header-open-in-word-whole-at-1024-and-768 | ui | narrow | At 1024 and 768 px wide the header's Open in Word stays whole and inside the header next to a long name | actor.lawyer | bug | Normal | active |
| qa.ui.template-word-and-download.row-menu-download-at-1024-and-768 | ui | narrow | At 1024 and 768 px wide the row menu with Download opens wholly inside the window on a 150-character name | actor.lawyer | bug | Normal | active |
| qa.ui.template-word-and-download.header-open-in-word-sits-after-comments | ui | normal | In Word mode the owner's header shows Open in Word on the right, straight after Comments | actor.legal-admin | bug | Normal | active |
| qa.ui.template-word-and-download.row-menu-download-fifth-before-the-divider | ui | normal | A template's row ⋯ holds Download fifth, just before the divider, for each of the three roles | actor.requester | bug | Normal | active |
| qa.ui.template-word-and-download.open-in-word-keeps-the-clavia-tab | ui | transition | Open in Word opens Word in a new tab and leaves the template page where it was, with no jump or reload | actor.legal-admin | bug | Normal | active |
| qa.ui.template-word-and-download.row-download-leaves-the-list-still | ui | transition | After Download the row menu closes and the list keeps its order and Last updated: nothing moves | actor.legal-admin | bug | Normal | active |
| qa.ui.template-word-and-download.header-button-words-follow-the-mode | ui | words | The header reads 'Open in Word' after Comments in Word mode, and holds no Open in Word at all in Clavia mode | actor.lawyer | bug | Normal | active |
| qa.ui.template-word-and-download.header-download-message-words | ui | words | The header Download shows 'Downloading <name>.docx' in the one message area, with a close button | actor.requester | bug | Normal | retired |
| qa.ui.template-word-and-download.row-download-message-and-close | ui | words | The row's Download shows 'Downloading <name>.docx' in the one message area, with a close button | actor.requester | bug | Normal | active |

## Publish and keep the library (`feat.templates-library`, part-3-templates)

108 cases: ui 31, flow 29, access 26, api 22.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.templates-library.back-from-template-page | access | back | Browser back from a template's page returns to the list as it was | actor.legal-admin | pm | Normal | retired |
| qa.access.templates-library.deleted-template-link-fresh-session | access | deep-link | A requester who saved a published template's address opens it after it is deleted, in a fresh session, and reads 'This template has been deleted.' | actor.requester | bug | Normal | active |
| qa.access.templates-library.templates-address-opens-new-chat | access | deep-link | Every Templates address, the list and one template's own pages, opens New Chat this phase | actor.lawyer | bug | Normal | retired |
| qa.access.templates-library.large-template-saves-whole | access | large-input | A template with 200 paragraphs and 40 blanks saves and reopens whole | actor.legal-admin | pm | Normal | retired |
| qa.access.templates-library.publish-offline | access | offline | Publish v1 pressed offline says it is still publishing, then that the publish did not go through, and leaves the box open and the template a draft | actor.lawyer | bug | Normal | active |
| qa.access.templates-library.open-in-google-docs-new-tab-r | access | part-way | On a Google workspace, Open in Google Docs opens the template's Google Doc in a new tab and leaves nothing pending | actor.legal-admin | bug | Part-way | retired |
| qa.access.templates-library.open-session-band-clears-on-reclaim | access | part-way | While a template is open in Word the page shows who has it; the reclaim ends that and the band goes | actor.legal-admin | bug | Part-way | retired |
| qa.access.templates-library.sharepoint-drops-word-mode-holds-read-only | access | part-way | When SharePoint drops in Word mode, Settings keeps Edit in Word and the owner's wording stays read only, never Clavia's editor | actor.legal-admin | bug | Part-way | active |
| qa.access.templates-library.reload-archived-page | access | reload | Reloading an archived template's own address keeps it Archived and read only, with Restore in Name ▾ | actor.lawyer | bug | Normal | active |
| qa.access.templates-library.reload-keeps-the-library | access | reload | A template made on the list is still there after a reload, because the library is the stored record | actor.legal-admin | bug | Normal | retired |
| qa.access.templates-library.archive-reaches-the-open-canvas | access | ripple | A template open beside its chat reads Archived and read only after it is archived from another tab | actor.lawyer | bug | Normal | active |
| qa.access.templates-library.delete-reaches-the-open-canvas | access | ripple | A template open beside its chat reads 'This template has been deleted.' once it is deleted from another tab | actor.lawyer | bug | One-way door | active |
| qa.access.templates-library.unpublish-leaves-requests-alone | access | ripple | Unpublishing a template a request already names leaves that request and its first draft untouched | actor.legal-admin | bug | Normal | retired |
| qa.access.templates-library.second-tab-sees-other-admins-template | access | second-tab | A template one admin makes shows for another person on another device after a reload | actor.legal-admin | bug | Normal | retired |
| qa.access.templates-library.stale-second-tab-publish | access | second-tab | Publishing in one tab, then pressing Publish v1 in a second tab that still shows the old box, makes no second version | actor.lawyer | bug | Normal | active |
| qa.access.templates-library.publish-on-slow-network | access | slow-network | On slow 3G, Publish v1 shows it is working, cannot be sent twice, and ends with 'v1 is published.' | actor.lawyer | bug | Normal | active |
| qa.access.templates-library.admin-sees-manage-controls-on-anothers | access | who-may | A Legal Admin who does not own a template sees Publish, Archive and Delete on it and a Status menu | actor.legal-admin | bug | One-way door | active |
| qa.access.templates-library.admin-sees-new-template | access | who-may | A legal admin is offered every write control: New Template, the row's Edit, and Publish and Open in Word on a not-live template | actor.legal-admin | bug | One-way door | retired |
| qa.access.templates-library.lawyer-sees-no-new-template | access | who-may | A lawyer who is not a legal admin sees the library but no New Template | actor.lawyer | bug | One-way door | retired |
| qa.access.templates-library.lawyer-sees-no-open-in-word | access | who-may | A lawyer on a template's own page sees no Open in Word or Open in Google Docs | actor.lawyer | bug | One-way door | retired |
| qa.access.templates-library.lawyer-sees-no-publish | access | who-may | A lawyer on a template's own page can read it but edit nothing, and sees no Publish or Unpublish | actor.lawyer | bug | One-way door | retired |
| qa.access.templates-library.lawyer-write-refused-by-server | access | who-may | A lawyer calling the create or approve automation directly is refused by the server | actor.lawyer | pm | One-way door | retired |
| qa.access.templates-library.not-owner-sees-no-manage-controls | access | who-may | A Legal person who neither owns a published template nor is a Legal Admin sees no Publish, Archive, Restore or Delete, and a plain Status | actor.lawyer-2 | bug | One-way door | active |
| qa.access.templates-library.requester-and-the-library | access | who-may | A requester opening /templates: does the library show to them at all? | actor.requester | pm | One-way door | retired |
| qa.access.templates-library.requester-sees-no-manage-controls | access | who-may | A requester on a published template sees no Publish, Archive, Delete or Status menu | actor.requester | bug | One-way door | active |
| qa.access.templates-library.requester-sees-the-mode-greyed | access | who-may | A requester sees Settings › Templates with the mode set, greyed and disabled | actor.requester | bug | One-way door | active |
| qa.api.templates-library.taken-name-refused-archived-name-free | api | bad-input | Publishing a draft whose name differs from a published one only by case is refused with the book's words, and goes through once that one is archived | actor.lawyer | bug | Normal | active |
| qa.api.templates-library.archive-keeps-everything-offered-nowhere | api | happy | Archive sets a published template Archived at once, keeps its fields and version, and takes it off everyone's Published list | actor.lawyer | bug | Normal | active |
| qa.api.templates-library.delete-takes-it-off-for-everyone | api | happy | Deleting a published template takes it off the owner's and the requester's lists at once | actor.lawyer | bug | One-way door | active |
| qa.api.templates-library.first-publish-puts-v1-in-use | api | happy | A clone's first Publish answers v1, the template then reads Published with v1 in use, and a second Publish makes no v2 | actor.lawyer | bug | Normal | active |
| qa.api.templates-library.restore-is-always-a-draft | api | happy | Restoring an archived published template brings it back as a Draft, keeps v1 as its published number, and offers it to no requester | actor.lawyer | bug | Normal | active |
| qa.api.templates-library.typed-change-publishes-as-v2 | api | happy | After v1 is in use, a typed change makes the template read changes since, and Publish makes v2 from the draft | actor.lawyer | bug | Normal | active |
| qa.api.templates-library.archive-undo-puts-the-status-back | api | history | Archive's Undo sends the token back and the template is Published at v1 again, offered to the requester once more | actor.lawyer | bug | Normal | active |
| qa.api.templates-library.delete-undo-puts-it-back-whole | api | history | Delete's Undo inside the window brings the template back Published at v1 with its name and fields | actor.lawyer | bug | One-way door | active |
| qa.api.templates-library.a-deleted-template-refuses-every-call | api | linked-gone | After a delete, a publish, an archive and a second delete of the same template are each refused as gone | actor.legal-admin | pm | One-way door | active |
| qa.api.templates-library.restored-draft-publishes-the-next-number | api | not-allowed | A publish of an Archived template is refused; once restored it is a Draft whose first-time Publish makes v2, never reusing v1 | actor.lawyer | bug | Normal | active |
| qa.api.templates-library.archive-keeps-fields-through-restore | api | ripple | Archive then Restore keeps the template's fields, name and published number exactly as they were | actor.lawyer | bug | Normal | active |
| qa.api.templates-library.two-deletes-at-once | api | same-time | The owner and a Legal Admin deleting one template in the same moment leave it gone, with no error that leaves it half there | actor.lawyer | pm | One-way door | active |
| qa.api.templates-library.two-presses-at-once-make-one-version | api | same-time | The owner and a Legal Admin publishing one draft in the same moment make exactly one v1 | actor.lawyer | bug | Normal | active |
| qa.api.templates-library.two-restores-at-once | api | same-time | The owner and a Legal Admin restoring at once leave one Draft, and a later restore of that Draft changes nothing | actor.lawyer | bug | Normal | active |
| qa.api.templates-library.two-same-name-publishes-only-one-lands | api | same-time | Two drafts of one name published in the same moment leave exactly one Published template of that name | actor.lawyer | bug | Normal | active |
| qa.api.templates-library.admin-archives-anothers | api | who-may | A Legal Admin archives a lawyer's published template, then restores it, and each lands | actor.legal-admin | bug | One-way door | active |
| qa.api.templates-library.admin-deletes-anothers | api | who-may | A Legal Admin deletes a lawyer's draft, and it leaves the owner's list | actor.legal-admin | bug | One-way door | active |
| qa.api.templates-library.admin-publishes-anothers-draft | api | who-may | A Legal Admin who does not own a draft may publish it, and it lands as v1 | actor.legal-admin | bug | One-way door | active |
| qa.api.templates-library.not-owner-may-not-archive-or-delete | api | who-may | A second lawyer who is not the owner is refused an archive, a delete and a restore of a published template | actor.lawyer-2 | bug | One-way door | active |
| qa.api.templates-library.not-owner-may-not-publish | api | who-may | A second lawyer who neither owns the draft nor is a Legal Admin is refused a publish, and the draft stays a draft | actor.lawyer-2 | bug | One-way door | active |
| qa.api.templates-library.requester-may-not-archive-or-delete | api | who-may | A requester is refused an archive, a delete and a restore of a published template she can see | actor.requester | bug | One-way door | active |
| qa.api.templates-library.requester-may-not-publish | api | who-may | A requester's publish call on a lawyer's draft is refused, and nothing is put in use | actor.requester | bug | One-way door | active |
| qa.flow.templates-library.new-template-is-offered-by-nobody | flow | after | A not-live template is offered by no reader: not the request form's picker, not the lister | actor.lawyer | bug | Normal | retired |
| qa.flow.templates-library.published-is-offered | flow | after | Once published, the template shows as live on the list and the request form's picker offers it | actor.lawyer | bug | Normal | retired |
| qa.flow.templates-library.where-the-page-goes-after-delete | flow | after | After Delete from Name ▾ on the template's own page, what does the screen show? | actor.lawyer | pm | Normal | active |
| qa.flow.templates-library.duplicate-key-is-refused | flow | bad-input | A title whose key is already in use is refused, naming the key | actor.legal-admin | bug | Normal | retired |
| qa.flow.templates-library.renamed-blank-rebuilds-field-list | flow | bad-input | A blank renamed in Word rebuilds the field list: the new key unbound, the old one dropped | actor.legal-admin | bug | Normal | retired |
| qa.flow.templates-library.taken-name-rename-then-publish | flow | bad-input | After the taken-name refusal, renaming the draft from Name ▾ and pressing Publish again publishes it | actor.lawyer | bug | Normal | active |
| qa.flow.templates-library.empty-title | flow | empty-input | New Template with an empty title: what key is made, or is it refused? | actor.legal-admin | pm | Normal | retired |
| qa.flow.templates-library.open-in-word-file-fails-after-folder | flow | half-way | If the folder is made but the file fails, the admin sees a reason and a retry works | actor.legal-admin | pm | Normal | retired |
| qa.flow.templates-library.archive-from-details-status | flow | happy | Picking Archived in Details' Status row archives a Draft at once with the same message | actor.lawyer | bug | Normal | active |
| qa.flow.templates-library.archive-from-name-menu | flow | happy | Archive from Name ▾ asks nothing, says '<name> is archived.' with Undo, turns the page read only, and writes 'You archived' once the message goes | actor.lawyer | bug | Normal | active |
| qa.flow.templates-library.create-starts-not-live | flow | happy | New Template writes a stored template, not live, with a key made from the title | actor.legal-admin | bug | Normal | retired |
| qa.flow.templates-library.delete-from-name-menu | flow | happy | Delete from Name ▾ and the dialog sends one delete call, shows '<name> deleted.' with Undo, and the template is gone from the list | actor.lawyer | bug | One-way door | active |
| qa.flow.templates-library.edit-keeps-live-unchanged | flow | happy | Editing a not-live template's paragraph writes only the wording and leaves live as it was | actor.legal-admin | bug | Normal | retired |
| qa.flow.templates-library.edit-live-stays-live | flow | happy | Fixing a typo on a live template keeps it live and offers the fixed words at once | actor.legal-admin | bug | Normal | retired |
| qa.flow.templates-library.legal-admin-sets-the-mode | flow | happy | A Legal Admin picks Edit in Word and then Edit in Clavia again; after the switch back, an owner types in the wording and the header holds no Open in Word | actor.legal-admin | bug | Normal | active |
| qa.flow.templates-library.open-in-word-first-open | flow | happy | The first Open in Word makes the shared library folder and the template's file, and opens it in a new tab | actor.legal-admin | bug | Normal | retired |
| qa.flow.templates-library.publish-button-opens-box-sends-nothing | flow | happy | Pressing Publish only opens the box: no call goes to the server, and Cancel leaves the template as it was | actor.lawyer | bug | Normal | active |
| qa.flow.templates-library.publish-from-the-box | flow | happy | Publish v1 in the box sends one publish call, says 'v1 is published.', and Activity's top line reads 'You published v1' | actor.lawyer | bug | Normal | active |
| qa.flow.templates-library.publish-sets-live-only | flow | happy | Publish sets live true and writes nothing else on the row | actor.legal-admin | bug | Normal | retired |
| qa.flow.templates-library.restore-from-name-menu | flow | happy | Restore from Name ▾ brings an archived template back as a Draft with no Undo, its button reading Publish, and 'You restored' in Activity | actor.lawyer | bug | Normal | active |
| qa.flow.templates-library.unpublish-sets-not-live | flow | happy | Unpublish sets live false and nothing else, and readers stop offering it | actor.legal-admin | bug | Normal | retired |
| qa.flow.templates-library.audit-trail-only | flow | history | Create and Publish leave entries in the platform's own audit trail, and the app writes no history row of its own | actor.legal-admin | bug | Normal | retired |
| qa.flow.templates-library.idle-session-becomes-a-version | flow | history | Ten idle minutes in Word save a new version naming the editor and every admin who had it open | actor.legal-admin | bug | Normal | retired |
| qa.flow.templates-library.open-in-word-no-editor-downloads | flow | linked-gone | With no editor connected, Open in Word downloads a .doc copy and makes no folder or file | actor.legal-admin | bug | Normal | retired |
| qa.flow.templates-library.row-menu-delete-and-duplicate | flow | not-allowed | The list's Delete and Duplicate items have no book action: a stored template is never removed or copied by them | actor.legal-admin | bug | Normal | retired |
| qa.flow.templates-library.missing-template-address | flow | not-found | A template address that names no template: where does it go, and what does it say? | actor.legal-admin | pm | Normal | retired |
| qa.flow.templates-library.open-in-word-second-admin-joins | flow | same-time | A second admin opening the same template joins the same file, not a copy | actor.legal-admin | bug | Normal | retired |
| qa.flow.templates-library.same-title-two-admins | flow | same-time | Two legal admins creating the same title at the same moment end with one template | actor.legal-admin | bug | Normal | retired |
| qa.flow.templates-library.two-admins-edit-last-wins | flow | same-time | Two admins saving the same template at once: the later save wins, with no error | actor.legal-admin | bug | Normal | retired |
| qa.ui.templates-library.list-empty | ui | empty | With no template in the library, the list shows the empty line, not a blank table | actor.legal-admin | bug | Normal | retired |
| qa.ui.templates-library.page-empty-new-template | ui | empty | A just-created template's page opens with no paragraphs and no blanks, ready to type | actor.legal-admin | pm | Normal | retired |
| qa.ui.templates-library.delete-dialog-call-fails | ui | error | When the delete call fails, the dialog stays open with a reason and the template stays in the list | actor.lawyer | bug | One-way door | active |
| qa.ui.templates-library.list-error | ui | error | When the library read fails, the list says so with a reason instead of showing an empty library | actor.legal-admin | pm | Normal | retired |
| qa.ui.templates-library.publish-box-refused-stays-open | ui | error | A taken-name refusal keeps the box open with the message, Cancel still closes it, and the draft is unchanged | actor.lawyer | bug | Normal | active |
| qa.ui.templates-library.delete-dialog-keys | ui | keyboard | Escape cancels the Delete dialog with focus back on the row's ⋯, and Enter presses Delete | actor.lawyer | bug | One-way door | active |
| qa.ui.templates-library.list-keyboard | ui | keyboard | The Templates list's New Template and row menu work from the keyboard, and Escape closes what they open | actor.legal-admin | pm | Normal | retired |
| qa.ui.templates-library.publish-box-keys | ui | keyboard | From the keyboard, Enter opens the box, Escape closes it with focus back on Publish, and Enter in the box publishes | actor.lawyer | bug | Normal | active |
| qa.ui.templates-library.undo-reached-by-tab | ui | keyboard | Undo on the archive message is reached by Tab while it shows, and Enter on it puts the template back Published | actor.lawyer | bug | Normal | active |
| qa.ui.templates-library.list-loading | ui | loading | While the stored library is read, the list holds a loading state and never flashes the empty line | actor.legal-admin | pm | Normal | retired |
| qa.ui.templates-library.publish-box-working | ui | loading | While a first Publish v1 runs, the button is off and says it is working, a second press sends nothing, and the box closes only when the answer comes | actor.lawyer | bug | Normal | active |
| qa.ui.templates-library.list-long-content | ui | long-content | A template with a 200-character title stays inside its row at 1024 wide | actor.legal-admin | pm | Normal | retired |
| qa.ui.templates-library.delete-dialog-narrow | ui | narrow | At 1024 and 768 wide the Delete dialog for a 120-character name keeps its title inside and both buttons whole | actor.lawyer | bug | Normal | active |
| qa.ui.templates-library.list-narrow | ui | narrow | The Templates list has no clipped control and no sideways scroll at 1024 and at 768 wide | actor.legal-admin | pm | Normal | retired |
| qa.ui.templates-library.messages-narrow | ui | narrow | At 1024 and 768 wide the archive and delete messages for a long name stay inside the window with Undo whole | actor.lawyer | bug | Normal | active |
| qa.ui.templates-library.publish-box-narrow | ui | narrow | At 1024 and 768 wide the header keeps Publish whole and the replacing box sits inside the window with both buttons whole | actor.lawyer | bug | Normal | active |
| qa.ui.templates-library.list-normal | ui | normal | The Templates list shows its table and New Template top right for a legal admin | actor.legal-admin | bug | Normal | retired |
| qa.ui.templates-library.name-menu-follows-status | ui | normal | On the template page, Name ▾ offers Archive on a Draft or Published template and Restore in its place on an Archived one, Delete last, and an Archived page has no Publish | actor.lawyer | bug | Normal | active |
| qa.ui.templates-library.page-normal-draft | ui | normal | A not-live template's own page shows Publish next to Open in Word for a legal admin | actor.legal-admin | bug | Normal | retired |
| qa.ui.templates-library.rail-has-no-templates-entry | ui | normal | The nav rail draws no Templates entry this phase | actor.lawyer | bug | Normal | retired |
| qa.ui.templates-library.row-menu-follows-status | ui | normal | For the owner, a Draft's and a Published row's ⋯ offer Archive and Delete, and an Archived row's ⋯ offers Restore in Archive's place | actor.lawyer | bug | Normal | active |
| qa.ui.templates-library.archive-from-row-no-jump | ui | transition | Archive from the row ⋯ shows no dialog, flips the row's Status to Archived in place, and the message holds Undo | actor.lawyer | bug | Normal | active |
| qa.ui.templates-library.list-new-template-opens-and-closes | ui | transition | New Template opens its dialog beside the button, and a second press closes it without a jump | actor.legal-admin | pm | Normal | retired |
| qa.ui.templates-library.page-publish-becomes-unpublish | ui | transition | After Publish lands, the page offers Unpublish in its place | actor.legal-admin | bug | Normal | retired |
| qa.ui.templates-library.publish-box-opens-in-place | ui | transition | Pressing Publish opens the box under the button without moving the header, and Cancel puts focus back on Publish | actor.lawyer | bug | Normal | active |
| qa.ui.templates-library.publish-lands-without-reload | ui | transition | After Publish v1 lands, the page reads Published, its hover and Details' Version row change, with no reload and no Unpublish | actor.lawyer | bug | Normal | active |
| qa.ui.templates-library.delete-dialog-words | ui | words | Delete from Name ▾ asks with the template's name in curly quotes, the book's line, Cancel, and a Delete drawn as dangerous | actor.lawyer | bug | One-way door | active |
| qa.ui.templates-library.list-words | ui | words | The Templates list's controls read the book's words letter for letter | actor.legal-admin | bug | Normal | retired |
| qa.ui.templates-library.page-words | ui | words | The template page's controls read 'Publish' and 'Open in Word' letter for letter | actor.legal-admin | bug | Normal | retired |
| qa.ui.templates-library.publish-box-words | ui | words | Every Publish box reads the book's words letter for letter: first time, replacing, restored draft and already published | actor.lawyer | bug | Normal | active |
| qa.ui.templates-library.settings-templates-tab-words | ui | words | Settings shows a Templates tab after Skills whose only control reads Edit in Word and Edit in Clavia, one picked | actor.legal-admin | bug | Normal | active |

## Find a template (`feat.templates-list`, part-3-templates)

60 cases: ui 21, flow 8, access 10, api 21.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.templates-list.back-to-templates-brings-the-list-back | access | back | Back to Templates from a template opened off a grouped, filtered, searched list brings the list back exactly as it was | actor.lawyer | bug | Normal | active |
| qa.access.templates-list.a-copied-list-address-opens-the-same-list | access | deep-link | The address of a narrowed list, opened by a Legal Admin in another browser, shows the same view, filter, search and sort | actor.legal-admin | bug | Normal | active |
| qa.access.templates-list.clone-a-300-character-name | access | large-input | Cloning with a 300-character name either keeps it whole or refuses it with a message; it is never cut silently | actor.lawyer | pm | Normal | active |
| qa.access.templates-list.clone-offline | access | offline | Clone pressed offline keeps the dialog open with a message and Clone back on; nothing is made | actor.lawyer | pm | Normal | active |
| qa.access.templates-list.reload-keeps-view-filters-search-and-sort | access | reload | A reload keeps the status view, the ticked filter, the search and the sort, and opens at the top | actor.lawyer | bug | Normal | active |
| qa.access.templates-list.restore-in-a-second-tab-after-the-first | access | second-tab | Restore pressed in a second tab that still shows the template Archived changes nothing and the row then reads Draft | actor.lawyer | bug | Normal | active |
| qa.access.templates-list.list-on-slow-3g | access | slow-network | On slow 3G the list shows its loading ring with words until rows come, never a blank or a flashed empty state | actor.lawyer | pm | Normal | active |
| qa.access.templates-list.lawyer-not-owner-sees-clone-but-no-archive | access | who-may | A Legal Senior on someone else's Published template sees Clone and Download, but no Archive, Restore or Delete, and a plain Status | actor.lawyer | bug | Normal | active |
| qa.access.templates-list.legal-admin-on-a-colleagues-new-draft | access | who-may | A Legal Admin sees a lawyer's never-published Draft with Archive and Delete in its ⋯ but no Clone | actor.legal-admin | bug | Normal | active |
| qa.access.templates-list.requester-row-menu-open-and-download-only | access | who-may | A requester sees no New Template; a Published row's ⋯ offers Open and Download only, and its Status is plain words | actor.requester | bug | Privacy | active |
| qa.api.templates-list.a-change-after-the-archive-is-refused | api | after | A rename sent for a template after it is archived is refused and the name stays as it was | actor.lawyer | bug | Normal | active |
| qa.api.templates-list.archive-undo-puts-the-status-back | api | after | Undo of an archive, sent with the answer's undo, puts the template back to Draft | actor.lawyer | bug | Normal | active |
| qa.api.templates-list.newest-updated-first | api | after | Of two copies made one after the other, the later one is the first row of the default sort | actor.lawyer | bug | Normal | active |
| qa.api.templates-list.restore-of-a-draft-changes-nothing | api | bad-input | A restore call for a template that is not Archived answers 'nothing' and leaves it a Draft | actor.lawyer | bug | Normal | active |
| qa.api.templates-list.archive-own-draft-stored-and-counted | api | happy | The owner's archive sets the template Archived; it is counted under Archived, and All Status still lists it | actor.lawyer | bug | Normal | active |
| qa.api.templates-list.clone-is-a-draft-v1-owned-by-the-cloner | api | happy | A lawyer's clone of someone else's Published template is stored as her own Draft at v1, with no conversation and no published version | actor.lawyer | bug | Normal | active |
| qa.api.templates-list.filters-search-and-view-combine-with-and | api | happy | The list read combines search, a Type tick and the status view with AND, and search ignores case | actor.lawyer | bug | Normal | active |
| qa.api.templates-list.owner-downloads-her-draft-and-nothing-is-written | api | happy | The owner's download of her never-published copy hands the draft as '<name>.docx' and leaves Last updated as it was | actor.lawyer | bug | Normal | active |
| qa.api.templates-list.restore-brings-it-back-as-a-draft | api | happy | Restore of an archived template stores it as a Draft, listed under Draft | actor.lawyer | bug | Normal | active |
| qa.api.templates-list.archive-of-a-deleted-template-is-refused | api | linked-gone | Archive and restore calls for a template already deleted are refused | actor.lawyer | pm | Normal | active |
| qa.api.templates-list.lawyer-archive-of-an-admins-draft-is-refused | api | not-allowed | A Legal Senior's archive call on a Legal Admin's Draft is refused; the admin's own archive of a lawyer's Draft is accepted | actor.lawyer | bug | Privacy | active |
| qa.api.templates-list.requester-download-of-an-unseen-draft-is-refused | api | not-allowed | A requester's download of a lawyer's unshared Draft is refused | actor.requester | bug | Privacy | active |
| qa.api.templates-list.a-published-template-archived-leaves-the-requesters-list | api | ripple | Published, the copy is in the requester's list; archived, it leaves it; restored, it is a Draft the requester still cannot see | actor.requester | bug | Privacy | active |
| qa.api.templates-list.an-unshared-clone-is-hidden-from-a-requester | api | ripple | The copy is shared with no one: the requester's list does not hold it, the Legal Admin's does | actor.requester | bug | Privacy | active |
| qa.api.templates-list.two-clones-at-once-make-two-drafts | api | same-time | A lawyer and a Legal Admin cloning one template with the same name at the same moment make two Drafts | actor.lawyer | bug | Normal | active |
| qa.api.templates-list.two-restores-at-once | api | same-time | The owner and a Legal Admin restoring one archived template at the same moment leave one Draft, and neither call errors | actor.lawyer | bug | Normal | active |
| qa.api.templates-list.admin-row-offers-no-clone-of-a-never-published-draft | api | who-may | On a lawyer's never-published clone, the Legal Admin's list row says clone is not offered, while the lawyer's own row says it is | actor.legal-admin | bug | Normal | active |
| qa.api.templates-list.requester-archive-is-refused | api | who-may | A requester's archive call on a lawyer's Draft is refused and the Draft stays a Draft | actor.requester | bug | Privacy | active |
| qa.api.templates-list.requester-clone-is-refused | api | who-may | A requester's clone call on a Published template is refused and no copy is made | actor.requester | bug | Privacy | active |
| qa.api.templates-list.requester-downloads-the-published-version | api | who-may | A requester's download of a Published template answers the published version, named '<name>.docx' | actor.requester | bug | Normal | active |
| qa.api.templates-list.requester-restore-is-refused | api | who-may | A requester's restore call on a lawyer's archived template is refused; it stays Archived | actor.requester | bug | Privacy | active |
| qa.flow.templates-list.status-cell-archived-to-published-calls-nothing | flow | bad-input | Picking Published in an Archived template's Status cell says 'Restore it to a draft first.' and sends no call | actor.lawyer | bug | Normal | active |
| qa.flow.templates-list.archive-from-the-row | flow | happy | The owner archives her Draft from the row ⋯: no dialog, '<name> is archived.' with Undo, the Status reads Archived | actor.lawyer | bug | Normal | active |
| qa.flow.templates-list.clone-from-the-row | flow | happy | A Legal Senior clones a Published template from its row ⋯: 'Cloned as “<name>”', the copy is her Draft at v1 | actor.lawyer | bug | Normal | active |
| qa.flow.templates-list.describe-a-template-opens-the-create-page | flow | happy | New Template → Describe a template opens the Create New Template page and makes nothing yet | actor.lawyer | bug | Normal | active |
| qa.flow.templates-list.download-from-the-row | flow | happy | A requester downloads a Published template from its row: 'Downloading <name>.docx' and a file '<name>.docx' | actor.requester | bug | Normal | active |
| qa.flow.templates-list.dropped-files-open-upload-with-them | flow | happy | Files dropped on the list open Upload templates with those files in it; for a requester the drop does nothing | actor.lawyer | bug | Normal | active |
| qa.flow.templates-list.restore-from-the-status-cell | flow | happy | The owner picks Draft in an Archived template's Status cell: '<name> is restored as a draft.' with no Undo | actor.lawyer | bug | Normal | active |
| qa.flow.templates-list.row-click-opens-but-more-and-status-do-not | flow | happy | A click on a row opens the template page at its own address; a click on its ⋯ or its Status button does not | actor.lawyer | bug | Normal | active |
| qa.ui.templates-list.list-archive-a-template-deleted-in-another-tab | ui | deleted-item | Archive from a row whose template was deleted in another tab is refused, and the list says 'This template has been deleted.' | actor.lawyer | bug | Normal | active |
| qa.ui.templates-list.list-empty-nothing-under-archived-for-a-requester | ui | empty | A requester on the Archived view reads 'Nothing under Archived.', with no New Template and no Clear filters | actor.requester | bug | Normal | active |
| qa.ui.templates-list.list-error-first-read-fails | ui | error | When the list's first read fails the page says it could not load, with Try again, and Try again loads the rows | actor.lawyer | pm | Normal | active |
| qa.ui.templates-list.calendar-keyboard-arrows-move-days | ui | keyboard | In the calendar the arrow keys move between days and Enter picks the focused day | actor.lawyer | bug | Normal | active |
| qa.ui.templates-list.clone-dialog-keyboard-escape-returns-focus | ui | keyboard | In the Clone dialog Tab goes Name, Cancel, Clone, and Escape closes it with focus back on the row's ⋯ | actor.lawyer | bug | Normal | active |
| qa.ui.templates-list.list-keyboard-enter-opens-and-escape-returns-focus | ui | keyboard | With keys only, Escape closes a filter menu with focus back on its button, and Enter on a focused row opens the template page | actor.lawyer | bug | Normal | active |
| qa.ui.templates-list.list-loading-held-read | ui | loading | While the list's first read is held 2 seconds a loading ring with words shows in the table area; a read under 300 ms flashes none | actor.lawyer | pm | Normal | active |
| qa.ui.templates-list.list-long-search-words-stay-inside | ui | long-content | A 200-character search that matches nothing keeps the toolbar whole and the empty line inside the page | actor.lawyer | pm | Normal | active |
| qa.ui.templates-list.calendar-narrow-1024-and-768 | ui | narrow | At 1024 and 768 wide the calendar, its hint, Back and Apply stay inside the window | actor.lawyer | pm | Normal | active |
| qa.ui.templates-list.clone-dialog-narrow-768 | ui | narrow | At 1024 and 768 wide the Clone dialog's Name box and both buttons sit inside the window | actor.lawyer | pm | Normal | active |
| qa.ui.templates-list.list-narrow-1024-and-768 | ui | narrow | At 1024 and 768 wide the header, toolbar and table fit with no page overflow and no clipped control | actor.lawyer | pm | Normal | active |
| qa.ui.templates-list.calendar-normal-monday-first-and-hints | ui | normal | The custom range calendar starts its weeks on Monday and its hint steps from 'Pick a start date' to the range | actor.lawyer | bug | Normal | active |
| qa.ui.templates-list.list-normal-default-columns-and-sort | ui | normal | The list opens on All Status with the five default columns in order and the newest Last updated first | actor.lawyer | bug | Normal | active |
| qa.ui.templates-list.rail-templates-between-playbooks-and-intake | ui | normal | The rail shows Templates between Playbooks and Intake, to a Non-legal person too, and it opens /templates | actor.requester | bug | Normal | active |
| qa.ui.templates-list.calendar-transition-back-keeps-the-menu | ui | transition | Custom range… swaps the options for the calendar inside the same menu, and Back swaps them back without closing it | actor.lawyer | bug | Normal | active |
| qa.ui.templates-list.clone-dialog-working-while-the-call-runs | ui | transition | While the clone call is held 2 seconds, Clone is off and shows it is working; the dialog closes only when the answer comes | actor.lawyer | bug | Normal | active |
| qa.ui.templates-list.list-clone-copy-highlighted-once-under-original | ui | transition | After Clone the copy appears just under the original, highlighted once, and a reload draws it with no highlight | actor.lawyer | bug | Normal | active |
| qa.ui.templates-list.calendar-words-arrows-back-apply | ui | words | The calendar's arrows are named Previous month and Next month, and its buttons read Back and Apply | actor.lawyer | bug | Normal | active |
| qa.ui.templates-list.clone-dialog-words | ui | words | The Clone dialog reads 'Clone template', Name filled as '<name> (copy)', then Cancel and Clone in that order | actor.lawyer | bug | Normal | active |
| qa.ui.templates-list.list-words-header-and-new-template-menu | ui | words | The header and the New Template menu read the book's words letter for letter | actor.lawyer | bug | Normal | active |
| qa.ui.templates-list.list-words-toolbar-menus | ui | words | The status, Group By, + Add, Last updated and Columns menus read the book's choices and nothing more | actor.lawyer | bug | Normal | active |

## Templates in Intake (`feat.use-template`, part-3-templates)

29 cases: ui 8, flow 4, access 6, api 11.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.use-template.offline-at-open-then-try-again-online | access | offline | Opened offline, the tile says the templates could not be loaded; back online, Try again lists them | actor.requester | bug | Normal | active |
| qa.access.use-template.second-tab-archive-stops-my-own-open-form | access | second-tab | A Legal Admin who archives a template in a second tab is stopped by their own open form in the first | actor.legal-admin | bug | One-way door | active |
| qa.access.use-template.slow-3g-template-read-shows-loading-then-the-count | access | slow-network | On slow 3g the tile reads 'Loading templates…' while the read is out, and the count once it lands | actor.requester | bug | Normal | active |
| qa.access.use-template.junior-lawyer-is-offered-published-not-anothers-draft | access | who-may | A Legal Junior is offered another lawyer's Published template and never their Draft | actor.lawyer | bug | Privacy | active |
| qa.access.use-template.owner-is-not-offered-their-own-draft | access | who-may | A Legal Admin who owns a Draft is not offered it on the form, though they may see it on the Templates list | actor.legal-admin | bug | Normal | active |
| qa.access.use-template.requester-sees-a-published-template-not-shared-with-them | access | who-may | A Non-legal requester is offered a Published template that nobody shared with them | actor.requester | bug | Privacy | active |
| qa.api.use-template.a-request-from-one-template-counts-one-document | api | after | A request raised from one template answers and stores a document count of 1, the one document it holds | actor.requester | bug | Normal | active |
| qa.api.use-template.a-new-published-template-is-offered-to-a-requester | api | happy | A template a Legal Admin publishes is at once in the Published read a requester gets | actor.requester | bug | Normal | active |
| qa.api.use-template.drafting-from-a-template-does-not-touch-the-template | api | history | Raising a request from a template leaves the template's Last updated and status as they were | actor.requester | bug | Normal | active |
| qa.api.use-template.a-create-naming-an-archived-template-raises-nothing | api | linked-gone | A create call that names a template archived since it was picked raises no request | actor.requester | bug | One-way door | active |
| qa.api.use-template.a-deleted-template-leaves-the-published-read | api | linked-gone | Deleting a published template takes it out of the Published read | actor.requester | bug | One-way door | active |
| qa.api.use-template.an-archived-template-leaves-the-published-read | api | linked-gone | Archiving a published template takes it out of the Published read every Intake surface uses | actor.requester | bug | One-way door | active |
| qa.api.use-template.a-new-version-leaves-a-raised-requests-document | api | ripple | Publishing v2 leaves the document a request already drafted from v1 as it was | actor.requester | bug | Part-way | active |
| qa.api.use-template.a-raised-request-keeps-its-template-after-archive | api | ripple | A request raised from a template keeps its template key and its one document after the template is archived | actor.requester | bug | One-way door | active |
| qa.api.use-template.a-raised-request-keeps-its-template-after-delete | api | ripple | A request raised from a template keeps its template key and its one document after the template is deleted | actor.requester | bug | One-way door | active |
| qa.api.use-template.a-restored-template-is-offered-only-once-published | api | ripple | An archived template that is restored comes back as a Draft, out of the Published read, until it is published again | actor.requester | bug | Normal | active |
| qa.api.use-template.two-requesters-draft-from-one-template-at-once | api | same-time | Two requesters raising requests from one template at the same moment each get their request and their one document | actor.requester | bug | Normal | active |
| qa.flow.use-template.clavia-picks-from-an-uploaded-document | flow | happy | In Submit with AI, an uploaded document, not typed words, is enough for Clavia to pick the Published template that fits | actor.requester | bug | One-way door | active |
| qa.flow.use-template.form-template-drafts-from-the-last-published-version | flow | happy | A template picked on the form drafts the request's first document from its last published version, not the owner's newer draft | actor.requester | bug | Normal | active |
| qa.flow.use-template.restored-template-stays-gone-on-an-open-form | flow | linked-gone | A template archived and then restored while the form is open is still not offered: it came back as a Draft | actor.requester | pm | One-way door | active |
| qa.flow.use-template.three-templates-fit-so-the-card-has-three-options | flow | too-many | When three Published templates fit, the card offers exactly those three by name | actor.requester | bug | One-way door | active |
| qa.ui.use-template.two-picked-templates-gone-each-marked | ui | deleted-item | Two picked templates, one archived and one deleted, are each marked no longer available by their own name | actor.requester | bug | One-way door | active |
| qa.ui.use-template.template-read-fails-twice-keeps-the-words-and-try-again | ui | error | A template read that fails again after Try again still says 'The templates could not be loaded' with Try again | actor.requester | bug | Normal | active |
| qa.ui.use-template.fast-template-read-never-flashes-loading | ui | loading | A template read that answers under 300 ms never flashes 'Loading templates…' on the tile | actor.requester | pm | Normal | active |
| qa.ui.use-template.sixty-templates-picker-keeps-done-on-screen | ui | long-content | With more than 60 Published templates the picker list scrolls inside itself and Done stays on screen | actor.requester | bug | Normal | active |
| qa.ui.use-template.gone-mark-and-long-names-at-1024-and-768 | ui | narrow | At 1024 and 768 wide a long gone template name and its no-longer-available mark stay inside the dialog | actor.requester | pm | Normal | active |
| qa.ui.use-template.tile-counts-published-only-as-a-lawyer | ui | normal | As a lawyer, the Our templates tile counts only the Published templates and the picker lists exactly those | actor.lawyer | bug | Normal | active |
| qa.ui.use-template.loading-line-swaps-for-the-count-without-a-jump | ui | transition | When the template read answers, 'Loading templates…' becomes the count in place, with no jump of the dialog | actor.requester | pm | Normal | active |
| qa.ui.use-template.words-on-the-tile-loading-error-and-picker | ui | words | The template tile's loading, error and picker words match the book and the prototype letter for letter | actor.requester | bug | Normal | active |

## Every version of a document is editable (`feat.every-version-editable`, part-4-requests)

79 cases: ui 13, flow 14, access 25, api 27.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.every-version-editable.browser-back-after-back-to-v3 | access | back | After Back to v3, the browser's Back button returns the pane to v1 | actor.lawyer | pm | Normal | active |
| qa.access.every-version-editable.link-to-an-older-version | access | deep-link | A link naming doc and v=2, opened in a fresh session, opens v2 with its older-version line | actor.lawyer | pm | Normal | active |
| qa.access.every-version-editable.twelve-versions-each-open-their-own | access | large-input | A document with 12 versions lists all 12 newest first, and picking v1 opens v1 with 'Back to v12' | actor.lawyer | bug | Normal | active |
| qa.access.every-version-editable.typing-into-v1-offline | access | offline | Typing into v1 with the network down says 'Not saved:' with a reason and Try again, and keeps the words | actor.lawyer | bug | Normal | active |
| qa.access.every-version-editable.signers-part-way-only-v2-locked | access | part-way | While v2 is out for signature, v2 is read only with the signing line and v1 can still be typed into | actor.lawyer | bug | Law | active |
| qa.access.every-version-editable.word-and-page-on-v1-at-once | access | part-way | Someone in Word on v1 while the lawyer types into v1 on the page: Word's words come back into v1, not v3 | actor.lawyer | bug | Part-way | active |
| qa.access.every-version-editable.reload-keeps-the-older-version | access | reload | Reloading the page while v1 is on show keeps v1 on show | actor.lawyer | pm | Normal | active |
| qa.access.every-version-editable.apply-on-v1-ripples-to-v1s-doc-only | access | ripple | An Apply on v1 raises v1's doc revision, adds no version, and leaves v3's doc revision as it was | actor.lawyer | bug | Normal | active |
| qa.access.every-version-editable.run-on-v1-ripples-to-its-contract | access | ripple | A run on v1 writes an OBJ_lb_contract naming the document and version 1, and the document's contract column is unchanged | actor.lawyer | bug | Normal | active |
| qa.access.every-version-editable.track-changes-off-on-v1-keeps-marks | access | ripple | Turning Track changes off on v1 hides people's marks on screen but keeps them stored, and on again draws them | actor.lawyer | bug | Normal | active |
| qa.access.every-version-editable.two-people-on-v1-write-two-edit-lines-r | access | ripple | Two lawyers typing into v1 within 10 minutes add two Activity lines, one per person, each naming v1 | actor.lawyer | bug | Normal | active |
| qa.access.every-version-editable.typing-into-v1-ripples-to-its-doc-and-row-r | access | ripple | Typing into v1 keeps v1's doc id, raises its revision, sets the document's last editor, and adds no version | actor.lawyer | bug | Normal | active |
| qa.access.every-version-editable.word-on-v1-then-v3-one-folder-two-files | access | ripple | Opening v1 then v3 in Word uses one request folder and gives each version its own working file | actor.lawyer | bug | Normal | active |
| qa.access.every-version-editable.second-tab-on-v1-gets-the-words | access | second-tab | Words typed into v1 in one tab reach a second tab on v1 within seconds, and a third tab on v3 is unchanged | actor.lawyer | bug | Normal | active |
| qa.access.every-version-editable.switch-to-v1-on-slow-network | access | slow-network | On slow 3G, switching to v1 shows 'Opening the document…' or keeps nothing stale, never v3's page under the v1 label | actor.lawyer | pm | Normal | active |
| qa.access.every-version-editable.lawyer-runs-on-v1 | access | who-may | A lawyer on v1 (added since) can open the Playbook tab and run a playbook on v1 | actor.lawyer | bug | Normal | active |
| qa.access.every-version-editable.legal-admin-opens-v1-in-word | access | who-may | A legal admin on v1 is offered Open in Word, and it opens v1, not v3 | actor.legal-admin | bug | Normal | active |
| qa.access.every-version-editable.legal-admin-runs-and-applies-on-v1-r | access | who-may | A legal admin on v1 can run the test playbook and apply the Term card into v1 | actor.legal-admin | bug | Normal | active |
| qa.access.every-version-editable.legal-admin-settles-on-v1-r | access | who-may | A legal admin's Show changes on v1 lists v1's Clavia change with Accept and Reject, and Accept settles it on v1 only | actor.legal-admin | bug | Normal | active |
| qa.access.every-version-editable.legal-admin-tracks-on-v1-r | access | who-may | A legal admin typing into v1 with Track changes on leaves a mark on v1 alone, named as theirs | actor.legal-admin | bug | Normal | active |
| qa.access.every-version-editable.legal-admin-types-into-v1-r | access | who-may | A legal admin can type into v1, and the words save into v1 alone | actor.legal-admin | bug | Normal | active |
| qa.access.every-version-editable.requester-apply-call-refused-on-v1 | access | who-may | An apply call sent by the requester to v1's editable doc is refused on the server and v1 is unchanged | actor.requester | bug | One-way door | retired |
| qa.access.every-version-editable.requester-gets-no-version-controls | access | who-may | The requester on v1 is offered no Open in Word and no Playbook tab | actor.requester | bug | Privacy | active |
| qa.access.every-version-editable.requester-sees-v1-read-only-r | access | who-may | The requester on v1 is told 'Only the legal team edits this document.' and nothing typed lands | actor.requester | bug | Privacy | active |
| qa.access.every-version-editable.requester-show-changes-on-v1-has-no-accept-r | access | who-may | The requester on v1 is offered no Accept and no Reject on Clavia's change | actor.requester | bug | Privacy | active |
| qa.api.every-version-editable.a-lawyers-save-into-v1-lands-on-v1-alone | api | happy | A lawyer's save into v1's own editable doc changes v1 only and adds no version | actor.lawyer | bug | Normal | active |
| qa.api.every-version-editable.a-lawyers-tracked-insertion-is-stored-on-v1-alone | api | happy | A tracked insertion saved into v1 by a lawyer is kept in v1's doc and never in v3's | actor.lawyer | bug | Normal | active |
| qa.api.every-version-editable.making-v1-editable-is-safe-to-repeat | api | happy | Asking for v1's editable doc twice answers v1's own doc both times, and v1's words stay as stored after v2 and v3 came | actor.lawyer | bug | Normal | active |
| qa.api.every-version-editable.rejecting-v1s-change-leaves-v3s-change | api | happy | Rejecting the open change on v1 takes it out of v1's doc and leaves v3's own change and revision as they were | actor.lawyer | bug | Normal | active |
| qa.api.every-version-editable.a-save-into-v1-writes-an-edited-line-pointing-at-v1 | api | history | Recording a save into v1 writes one 'edited <title> in place' line that points at v1, not the current v3 | actor.lawyer | bug | Normal | active |
| qa.api.every-version-editable.one-edited-line-per-person-per-version | api | history | A second save into v1 within 10 minutes adds no line, but a save into v3 by the same person adds its own line | actor.lawyer | bug | Normal | active |
| qa.api.every-version-editable.two-people-on-v1-write-two-edited-lines | api | history | Two lawyers each saving into v1 write exactly two edited lines, one each, both pointing at v1 | actor.lawyer | bug | Normal | active |
| qa.api.every-version-editable.a-deleted-document-takes-no-more-words-into-v1 | api | linked-gone | Once the document is deleted, a save into v1's doc and a record-edit for v1 are both refused | actor.lawyer | bug | Normal | active |
| qa.api.every-version-editable.a-deleted-documents-v1-copy-cannot-be-opened | api | linked-gone | After the document is deleted, nobody can read v1's editable copy by its id | actor.lawyer | bug | Privacy | active |
| qa.api.every-version-editable.a-requester-apply-into-v1-is-refused | api | not-allowed | An apply call sent by the requester to v1's editable doc is refused on the server and v1 is unchanged | actor.requester | bug | One-way door | active |
| qa.api.every-version-editable.a-requester-cannot-make-v1-editable | api | not-allowed | The requester's own-doc call for v1 is refused and v1 keeps its one doc | actor.requester | bug | Privacy | active |
| qa.api.every-version-editable.a-requester-cannot-open-v1-in-word | api | not-allowed | Open in Word on v1 sent by the requester is refused and makes no file | actor.requester | bug | Privacy | active |
| qa.api.every-version-editable.a-requester-cannot-settle-v1s-change | api | not-allowed | A requester's accept of v1's open change is refused on the server and the change stays open | actor.requester | bug | Privacy | active |
| qa.api.every-version-editable.a-requester-cannot-type-into-v1 | api | not-allowed | A save into v1 sent by the person who asked, on their own request is refused and nothing is stored | actor.requester | bug | Privacy | active |
| qa.api.every-version-editable.a-requester-not-on-the-request-cannot-type-into-v1 | api | not-allowed | A save into v1 sent by a requester who is not on the request is refused and nothing is stored | actor.requester-2 | bug | Privacy | active |
| qa.api.every-version-editable.a-version-past-the-newest-takes-no-edit-line | api | not-found | Making or recording an edit on v9 of a three-version document is refused and writes nothing | actor.lawyer | pm | Normal | active |
| qa.api.every-version-editable.a-save-into-v1-sets-the-last-editor-and-keeps-v1s-doc | api | ripple | After a lawyer saves into v1, the document row's last editor is that lawyer, v1 keeps its doc id and v3 its revision | actor.lawyer | bug | Normal | active |
| qa.api.every-version-editable.an-apply-on-v1-ripples-to-v1s-doc-only | api | ripple | An Apply without tracking on v1 raises v1's revision under the same doc id and leaves v3 and the version count alone | actor.lawyer | bug | Normal | active |
| qa.api.every-version-editable.v1-and-v3-open-as-two-word-files-and-v1-again-reuses-its-own | api | ripple | Open in Word on v1, then v3, then v1 again: v1 and v3 get two different files, and the second v1 open reuses v1's file | actor.lawyer | bug | Normal | active |
| qa.api.every-version-editable.a-stale-save-into-v1-meets-the-clash-guard | api | same-time | Two lawyers save the same paragraph of v1 from the same revision: the second save is refused and the first lawyer's words stay | actor.lawyer | bug | Normal | active |
| qa.api.every-version-editable.an-apply-on-a-v1-clause-changed-since-the-read-is-refused | api | same-time | An apply into v1's Term paragraph made from a read taken before another lawyer typed into it is refused, and the other lawyer's words stay | actor.lawyer | bug | Normal | active |
| qa.api.every-version-editable.two-lawyers-on-v1-and-v3-at-once-meet-no-clash | api | same-time | Two lawyers saving v1 and v3 at the same moment both land, each on its own version | actor.lawyer | bug | Normal | active |
| qa.api.every-version-editable.a-junior-lawyer-saves-into-v1 | api | who-may | A junior lawyer on the Legal side may save into v1 | actor.lawyer-junior | bug | Normal | active |
| qa.api.every-version-editable.a-legal-admin-accepts-v1s-change-only | api | who-may | A legal admin's accept on v1 keeps the inserted words as plain text in v1 and leaves v3's change open | actor.legal-admin | bug | Normal | active |
| qa.api.every-version-editable.a-legal-admin-applies-into-v1 | api | who-may | A legal admin's apply into v1 lands in v1's doc and not in v3's | actor.legal-admin | bug | Normal | active |
| qa.api.every-version-editable.a-legal-admin-saves-into-v1 | api | who-may | A legal admin's save into v1 lands in v1's doc and leaves v3 as it was | actor.legal-admin | bug | Normal | active |
| qa.api.every-version-editable.a-legal-admins-tracked-insertion-is-stored-on-v1-alone | api | who-may | A tracked insertion saved into v1 by a legal admin is kept in v1's doc and never in v3's | actor.legal-admin | bug | Normal | active |
| qa.flow.every-version-editable.new-version-while-a-v1-run-is-on-show | flow | after | A new version uploaded while v1's run is on show keeps that run on show, and Re-run checks v1 | actor.lawyer | bug | Normal | active |
| qa.flow.every-version-editable.track-changes-off-on-v1-then-v3 | flow | after | Track changes turned off on v1: what v3 shows when the lawyer switches to it | actor.lawyer | pm | Normal | active |
| qa.flow.every-version-editable.show-changes-on-v1-with-none | flow | empty-input | Show changes on v1 with no Clavia change says 'No changes to review.' while v3 has Clavia's changes | actor.lawyer | bug | Normal | active |
| qa.flow.every-version-editable.run-going-on-v3-while-v1-on-show | flow | half-way | A run started on v3 finishes on v3 while v1 is on show, and shows when v3 is back | actor.lawyer | bug | Normal | retired |
| qa.flow.every-version-editable.reject-on-v1-leaves-v3s-list | flow | happy | Rejecting Clavia's change on v1 removes it from v1 only; v3's Show changes list is unchanged | actor.lawyer | bug | Normal | active |
| qa.flow.every-version-editable.run-on-v1-writes-no-activity | flow | history | A playbook run on v1 adds no line to the request's Activity | actor.lawyer | bug | Normal | active |
| qa.flow.every-version-editable.document-deleted-while-typing-into-v1 | flow | linked-gone | Deleting the document in another tab while v1 is typed into stops typing and says the words are lost | actor.lawyer | bug | Normal | active |
| qa.flow.every-version-editable.view-only-apply-on-an-older-version | flow | not-allowed | In the view-only build, Apply on v1's card is refused with 'This document is view only here for now. Open it in Word to edit it.' | actor.lawyer | pm | One-way door | active |
| qa.flow.every-version-editable.view-only-older-version-takes-no-typing | flow | not-allowed | In today's view-only build, v1 takes no typing and offers no Track changes, Show changes or Accept; the edit goes to Word | actor.lawyer | bug | Normal | active |
| qa.flow.every-version-editable.address-names-a-version-that-does-not-exist | flow | not-found | A request address with v=9 on a three-version document: what the pane shows | actor.lawyer | pm | Normal | active |
| qa.flow.every-version-editable.apply-on-v1-after-the-clause-was-typed | flow | same-time | An Apply on v1's Term card after another lawyer typed in v1's Term clause is refused and offers Re-run | actor.lawyer | bug | Normal | active |
| qa.flow.every-version-editable.same-version-same-paragraph-clash | flow | same-time | Two lawyers changing v1's Term clause at once: the second save is offered Use theirs and Keep mine | actor.lawyer | bug | Normal | active |
| qa.flow.every-version-editable.two-versions-in-word-at-once | flow | same-time | With v1 and v3 open in Word at once, the document's row shows one line per version, naming it, the time and the person | actor.lawyer | bug | Normal | active |
| qa.flow.every-version-editable.over-four-mb-on-an-older-version | flow | too-many | A save into v1 over the 4 MB limit stops typing and says the words are lost, and v3 is untouched | actor.lawyer | bug | Normal | active |
| qa.ui.every-version-editable.one-version-has-no-older-line | ui | empty | A document with only v1 shows no older-version line and no Back link | actor.lawyer | bug | Normal | active |
| qa.ui.every-version-editable.apply-off-only-on-the-signed-version | ui | error | With v2 out for signature, every card's Apply is off on v2 with the signing line, and live on v1 | actor.lawyer | bug | Law | active |
| qa.ui.every-version-editable.stored-version-cannot-be-made-editable | ui | error | When a stored version's editable doc cannot be made, v1 stays read only with 'v1 could not be made editable: <reason>' and Try again | actor.lawyer | pm | Normal | active |
| qa.ui.every-version-editable.back-link-by-keyboard | ui | keyboard | On v1, Tab reaches Back to v3 and Enter returns the pane to v3 | actor.lawyer | pm | Normal | active |
| qa.ui.every-version-editable.making-a-stored-version-editable | ui | loading | A version stored before every version was editable says 'Making v1 editable…' while its own doc is made, and does not flash | actor.lawyer | bug | Normal | active |
| qa.ui.every-version-editable.long-version-name-in-the-older-line | ui | long-content | An older version named with 200 characters keeps 'Back to v3' whole and on screen at 1280 wide | actor.lawyer | pm | Normal | active |
| qa.ui.every-version-editable.older-version-line-at-768 | ui | narrow | At 1024 and 768 wide the older-version line, Back to v3 and Open in Word stay whole | actor.lawyer | pm | Normal | active |
| qa.ui.every-version-editable.older-version-line-and-back-link | ui | normal | An older version on show reads 'You are looking at <v1's name>' with Back to v3, and its Word file read only | actor.lawyer | bug | Normal | active |
| qa.ui.every-version-editable.back-to-the-newest-draws-once | ui | transition | Back to v3 returns the pane to v3 in one swap: the older line goes and v3's file appears with no blank frame | actor.lawyer | pm | Normal | active |
| qa.ui.every-version-editable.pane-swaps-the-run-with-the-version | ui | transition | Switching from v3 (with a run) to v1 swaps the Playbook tab to v1's state at once, never showing v3's cards under v1 | actor.lawyer | bug | Normal | active |
| qa.ui.every-version-editable.apply-menu-on-an-older-version | ui | words | On v1 a card's Apply menu reads the three Apply choices, and no card says 'This is an older version' | actor.lawyer | bug | Normal | active |
| qa.ui.every-version-editable.no-older-version-reason-line | ui | words | With every version editable, v1 shows no 'This is an older version. Go back to the latest to edit.' line and no read-only reason | actor.lawyer | bug | Normal | active |
| qa.ui.every-version-editable.open-in-word-label-per-version | ui | words | With v2 out for signature, v2's toolbar reads 'Open in Word (read only)' and v1's and v3's read 'Open in Word' | actor.lawyer | bug | Law | active |

## An ask becomes a request from Slack, Teams, Outlook and Gmail (`feat.intake-channels`, part-4-requests)

75 cases: ui 27, flow 22, access 23, api 3.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.intake-channels.requester-view-from-the-created-link | access | deep-link | The link in the request-created message opens the request's requester view for the requester, named as the signed-in person | actor.requester | bug | Normal | active |
| qa.access.intake-channels.disconnect-with-an-ask-open | access | part-way | A Gmail ask waiting on its confirm when Gmail is disconnected: what happens waits on the PM | actor.legal-admin | pm | Part-way | active |
| qa.access.intake-channels.reload-closes-deployments | access | reload | A reload with Deployments open lands on the page behind it, and reopening opens on Slack | actor.legal-admin | bug | Normal | active |
| qa.access.intake-channels.channel-reply-only-bumps-last-active-r | access | ripple | The asker's Slack reply adds one line and changes nothing else on the request but its last activity time | actor.lawyer | bug | Normal | active |
| qa.access.intake-channels.form-template-untouched-r | access | ripple | The template chosen on the Slack form is not changed, and its copy is a document of the new request only | actor.lawyer | bug | Normal | stale |
| qa.access.intake-channels.forwarded-mail-names-original-sender-r | access | ripple | A mail forwarded to legal's mailbox raises a request whose submitter is the original sender, not the forwarder | actor.lawyer | bug | Normal | active |
| qa.access.intake-channels.joined-ask-points-at-first-request-r | access | ripple | A joined second ask is a line on the first request and never a request of its own | actor.lawyer | bug | Normal | active |
| qa.access.intake-channels.lifted-line-stays-on-first-request-r | access | ripple | After a lift out, the joined line stays on the first request and the new request has its own opening lines | actor.lawyer | bug | Normal | active |
| qa.access.intake-channels.matched-slack-sender-user-untouched-r | access | ripple | A request raised from Slack by a matched user names their platform name, and their user record is not rewritten from Slack | actor.lawyer | bug | Normal | active |
| qa.access.intake-channels.slack-form-sender-with-no-user-r | access | ripple | A Slack guest with no platform user submits the form: the request keeps a name and an address and points at no user | actor.channel | bug | Normal | active |
| qa.access.intake-channels.thread-file-not-added-stays-on-line-r | access | ripple | A file in the asker's Slack reply that they say not to add stays on the line, and the Documents tab gains nothing | actor.lawyer | bug | Normal | active |
| qa.access.intake-channels.browser-cannot-create-as-a-channel | access | who-may | A signed-in browser that calls Create Request saying it is Slack is not let through as the channel | actor.lawyer | bug | One-way door | active |
| qa.access.intake-channels.deal-team-pop-up-only-for-legal | access | who-may | When somebody off the deal team writes in a joined Slack thread, the add-to-deal-team pop-up shows to legal only | actor.lawyer | bug | Privacy | active |
| qa.access.intake-channels.lawyer-sees-message-requester-r | access | who-may | On a Slack request, the request menu offers the lawyer Message <the requester's first name> | actor.lawyer | bug | Normal | active |
| qa.access.intake-channels.lawyer-sees-no-deployments | access | who-may | A lawyer who is not a legal admin sees no Deployments row in the account menu | actor.lawyer | pm | One-way door | active |
| qa.access.intake-channels.legal-admin-may-lift-out-r | access | who-may | A legal admin who is not the request's assignee is offered Lift out on a joined line | actor.legal-admin | bug | One-way door | active |
| qa.access.intake-channels.legal-admin-sees-deployments-r | access | who-may | A legal admin on QA finds Deployments as the second row of the account menu, under Settings | actor.legal-admin | bug | One-way door | active |
| qa.access.intake-channels.legal-admin-sees-message-requester-r | access | who-may | A legal admin not assigned to a Slack request is offered Message <first name>, and the dialog says its status is left alone | actor.legal-admin | bug | Normal | active |
| qa.access.intake-channels.legal-outlook-mailbox-has-no-connectors-row-r | access | who-may | A legal admin finds a Connectors row for legal's Outlook mailbox reading Not connected | actor.legal-admin | bug | Normal | active |
| qa.access.intake-channels.lift-out-hidden-from-other-lawyers | access | who-may | A lawyer the request is not assigned to sees no Lift out on a joined line | actor.lawyer | bug | One-way door | active |
| qa.access.intake-channels.lift-out-refused-on-the-server | access | who-may | A lift-out call made in a requester's name is refused on the server and changes nothing | actor.requester | bug | One-way door | active |
| qa.access.intake-channels.no-user-sender-message-has-no-link | access | who-may | A Slack sender with no platform user gets the request-created message with no link | actor.channel | bug | Privacy | active |
| qa.access.intake-channels.switch-off-hides-deployments | access | who-may | Where the tenant's features.deployments is off, even a legal admin sees no Deployments row | actor.legal-admin | bug | One-way door | active |
| qa.api.intake-channels.a-browser-saying-slack-does-not-file-for-another | api | not-allowed | A signed-in lawyer's browser that sends source slack and names another submitter does not make a request in that person's name | actor.lawyer | bug | One-way door | active |
| qa.api.intake-channels.a-note-that-tags-nobody-stays-inside-legal | api | ripple | A lawyer's note that tags nobody is stored held inside legal and is not in the requester's own activity read | actor.lawyer | bug | Privacy | active |
| qa.api.intake-channels.a-requester-saying-slack-does-not-file-for-another | api | who-may | A signed-in requester's browser that sends source slack and names another submitter does not make a request in that person's name | actor.requester | bug | One-way door | active |
| qa.flow.intake-channels.mail-not-legal-is-turned-away | flow | bad-input | A mail that is not a legal matter gets one reply naming who to ask, and raises nothing | actor.channel | pm | Normal | active |
| qa.flow.intake-channels.token-prefix-is-checked | flow | bad-input | A bot token that does not start with xoxb- is refused under its box, and nothing is saved | actor.legal-admin | bug | Normal | active |
| qa.flow.intake-channels.slack-form-question-needs-details | flow | empty-input | Ask legal a question on the Slack form with Details empty is not submitted and raises nothing | actor.channel | bug | Normal | active |
| qa.flow.intake-channels.popup-blocked-says-so | flow | half-way | When the browser blocks the connect window, Gmail's pane says so and stays Not connected | actor.legal-admin | pm | Normal | active |
| qa.flow.intake-channels.reply-that-did-not-go-out-says-so | flow | half-way | A message to the asker that Slack refuses stays on the request marked not sent, with a way to try again | actor.lawyer | pm | Normal | active |
| qa.flow.intake-channels.connect-gmail-reads-live-only-once-listening | flow | happy | Connecting legal's Gmail shows Connecting… then Connected only once the listener is live, with the inbox address | actor.legal-admin | pm | Normal | active |
| qa.flow.intake-channels.disconnect-gmail-reads-not-connected | flow | happy | Disconnecting Gmail stops Clavia on legal's test mailbox and the pane reads Not connected | actor.legal-admin | pm | One-way door | active |
| qa.flow.intake-channels.lift-out-makes-its-own-request | flow | happy | The assignee lifts a joined line out: a new request with the asker as submitter, and both requests say joined then split | actor.lawyer | bug | Normal | active |
| qa.flow.intake-channels.message-goes-to-slack-as-clavia | flow | happy | Message <first name> on a Slack request goes into the asker's Slack thread as Clavia, carrying the lawyer's name | actor.lawyer | bug | Normal | active |
| qa.flow.intake-channels.message-reaches-the-requester-view | flow | happy | Message <first name> on a Slack request shows on the asker's requester view under Messages | actor.lawyer | bug | Normal | active |
| qa.flow.intake-channels.no-due-date-form-request-on-the-list | flow | happy | A Slack form request with no due date reads No due date, sorts after every dated request and is never overdue | actor.lawyer | bug | Normal | active |
| qa.flow.intake-channels.slack-form-contract-raises-at-once | flow | happy | Get a contract drafted or reviewed on the Slack form, with a template, raises at once: source Slack, template as first draft, card in the DM | actor.channel | bug | Normal | active |
| qa.flow.intake-channels.teams-chat-opens-on-three-starters | flow | happy | A 1:1 chat with Clavia in Teams opens on three prompt starters and no welcome message | actor.channel | bug | Normal | active |
| qa.flow.intake-channels.webhook-url-holds-no-secret | flow | happy | The Slack webhook URL shown to paste holds no token and no internal address | actor.legal-admin | pm | Privacy | active |
| qa.flow.intake-channels.update-ask-adds-nothing | flow | history | Asking 'any update?' in the joined thread is answered with who has it and its status, and writes nothing on the request | actor.channel | bug | Normal | active |
| qa.flow.intake-channels.deleted-request-thread-is-quiet | flow | linked-gone | Writing in the thread of a deleted request brings nothing in and gets no reply | actor.channel | bug | Normal | active |
| qa.flow.intake-channels.confidential-ask-is-pointed-to-clavia | flow | not-allowed | Asking in the thread for something off the requester view gets the message to open it in Clavia, and none of it | actor.channel | bug | Privacy | active |
| qa.flow.intake-channels.note-on-a-slack-request-stays-off-the-requester-view | flow | not-allowed | A comment on a Slack request that does not @-mention the asker never shows on their requester view | actor.lawyer | bug | Privacy | active |
| qa.flow.intake-channels.only-the-asker-may-say-yes | flow | not-allowed | A yes from somebody other than the asker raises nothing, and Clavia says only the person who asked can raise it | actor.channel | bug | One-way door | active |
| qa.flow.intake-channels.teams-not-now-raises-nothing | flow | not-allowed | Not now on Clavia's Teams confirm card raises nothing | actor.channel | bug | Normal | active |
| qa.flow.intake-channels.lifted-line-second-press | flow | same-time | Two lawyers press Lift out on the same joined line: one new request, and the second press names it | actor.lawyer | bug | Normal | active |
| qa.flow.intake-channels.mail-two-asks-two-requests | flow | too-many | One mail asking for two different things, once confirmed, raises two requests, each with its own file | actor.channel | bug | Normal | active |
| qa.ui.intake-channels.lifted-out-request-deleted | ui | deleted-item | When the request a line was lifted out into is deleted, the line reads it as deleted instead of a dead link | actor.lawyer | bug | Normal | active |
| qa.ui.intake-channels.slack-not-connected-shows-setup | ui | empty | With Slack not connected, Slack shows Not connected and the numbered Set up Slack steps, never Connected | actor.legal-admin | bug | Normal | active |
| qa.ui.intake-channels.failed-deployment-says-why | ui | error | A Slack deployment whose listener failed reads Failed with the reason, and never Connected | actor.legal-admin | pm | Normal | active |
| qa.ui.intake-channels.failed-read-never-reads-live | ui | error | When the deployment read fails, Deployments says so in words and shows no channel as Connected | actor.legal-admin | pm | Normal | active |
| qa.ui.intake-channels.deployments-by-keyboard | ui | keyboard | Deployments works by keyboard: Tab reaches each channel in the list, Enter opens it | actor.legal-admin | bug | Normal | active |
| qa.ui.intake-channels.channel-read-holds-a-loading-mark | ui | loading | While a channel's deployment read is out, the channel shows a loading mark and never Connected | actor.legal-admin | bug | Normal | active |
| qa.ui.intake-channels.webhook-url-fits-and-copies | ui | long-content | The long webhook URL on a connected Slack fits the pane, and its copy button puts the whole URL on the clipboard | actor.legal-admin | pm | Normal | active |
| qa.ui.intake-channels.deployments-at-768 | ui | narrow | At 768 px wide Deployments shows the channel list and the open channel with nothing clipped | actor.legal-admin | pm | Normal | active |
| qa.ui.intake-channels.asker-reply-marked-slack | ui | normal | The asker's reply in the Slack thread shows on Activity as a line from them, marked with Slack | actor.lawyer | bug | Normal | retired |
| qa.ui.intake-channels.connectors-has-no-teams-row | ui | normal | Settings › Connectors: the book wants a Teams row reading Not connected while Teams is unconnected | actor.lawyer | bug | Normal | active |
| qa.ui.intake-channels.deployments-opens-on-slack | ui | normal | Deployments opens on Slack, with Slack then Gmail down the left and the open channel's header | actor.legal-admin | bug | Normal | active |
| qa.ui.intake-channels.gmail-connected-shows-inbox | ui | normal | A connected Gmail shows Intake inbox with the address the connection signed in as, and nothing to paste | actor.legal-admin | bug | Normal | active |
| qa.ui.intake-channels.header-says-via-slack | ui | normal | A request raised in Slack says 'via Slack', with Slack's logo, in its header | actor.lawyer | bug | Normal | active |
| qa.ui.intake-channels.joined-line-names-its-channel | ui | normal | A second ask Clavia joined shows on Activity as the asker's line marked with its channel, beside one join event | actor.lawyer | bug | Normal | active |
| qa.ui.intake-channels.requester-tag-on-every-request | ui | normal | The Activity box's tag list offers @Requester first, also on a request whose sender has no account | actor.lawyer | bug | Normal | active |
| qa.ui.intake-channels.lift-out-goes-once-lifted | ui | transition | Once a joined line is lifted out, its Lift out button is gone from that line at once, with no reload | actor.lawyer | bug | Normal | active |
| qa.ui.intake-channels.switch-channel-marks-the-open-one | ui | transition | Pressing Gmail in the list marks Gmail as open and swaps the pane in one draw | actor.legal-admin | bug | Normal | active |
| qa.ui.intake-channels.turn-off-confirm-not-in-book | ui | transition | Slack's header switch opens a Turn off confirm the book does not have: the PM decides what the switch does | actor.legal-admin | pm | One-way door | active |
| qa.ui.intake-channels.came-in-on-names-the-channel-and-where | ui | words | The Details tab says which channel the request came on and which channel or mailbox inside it | actor.lawyer | pm | Normal | active |
| qa.ui.intake-channels.channel-label-is-never-manual | ui | words | The source word on a channel request is exactly Slack, Teams, Outlook or Gmail, in the header and in the Intake list's Source column | actor.lawyer | bug | Normal | active |
| qa.ui.intake-channels.gmail-connect-line-words | ui | words | Gmail not connected reads the book's line letter for letter: Connect Gmail to set the intake inbox and choose who is always copied on replies. | actor.legal-admin | bug | Normal | active |
| qa.ui.intake-channels.lift-out-confirm-words | ui | words | Lift out asks a confirm the book does not have: Lift this ask out into its own request? | actor.lawyer | pm | Normal | active |
| qa.ui.intake-channels.mail-reply-marked-by-mailbox | ui | words | The requester's reply in the mail thread shows on Activity marked as from the mailbox the request came through | actor.lawyer | bug | Normal | active |
| qa.ui.intake-channels.message-dialog-says-what-happens | ui | words | On a Slack request, Message <first name> says the message goes to the asker's Slack thread, not that nothing is sent | actor.lawyer | pm | Normal | active |
| qa.ui.intake-channels.slack-setup-step-words | ui | words | Set up Slack's first three steps read Download the Clavia app, Create an app in your Slack workspace and Add your tokens | actor.legal-admin | bug | Normal | active |
| qa.ui.intake-channels.slack-step-four-is-the-ways-in | ui | words | Set up Slack's fourth step: the book draws Choose how people reach Clavia, the code draws Add the webhook URL under Events | actor.legal-admin | pm | Normal | active |
| qa.ui.intake-channels.teams-reply-marked-teams | ui | words | The requester's Teams reply shows on Activity marked as from Teams | actor.lawyer | bug | Normal | active |

## A request's documents (`feat.intake-documents`, part-4-requests)

71 cases: ui 13, flow 14, access 15, api 29.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.intake-documents.deep-link-doc-in-the-address | access | deep-link | A request address with ?doc=<id> opens the Documents tab with that document on show | actor.lawyer | bug | Normal | active |
| qa.access.intake-documents.large-input-three-files-one-pdf | access | large-input | Picking three files at once, one a PDF, adds the two .docx files and names the PDF in one message | actor.lawyer | bug | Normal | active |
| qa.access.intake-documents.offline-upload-turns-red-with-try-again | access | offline | An upload while offline turns its step red with the reason and offers Try again and Close | actor.lawyer | bug | Normal | active |
| qa.access.intake-documents.ripple-download-changes-nothing | access | ripple | A Download changes neither the request nor the document row | actor.lawyer | bug | Normal | retired |
| qa.access.intake-documents.ripple-open-in-outlook-writes-only-the-email-and-a-line-r | access | ripple | Open in Outlook writes one email row and one Activity line, and leaves the request, the document and the user record unchanged | actor.lawyer | bug | Normal | active |
| qa.access.intake-documents.ripple-open-in-word-leaves-request-and-document-r | access | ripple | Open in Word leaves the request and the document unchanged, apart from the editor folder and file | actor.lawyer | bug | Normal | active |
| qa.access.intake-documents.ripple-upload-shows-in-overview-recent-documents | access | ripple | After an upload the request's Overview lists the new document, and the request's own fields are unchanged | actor.lawyer | bug | Normal | active |
| qa.access.intake-documents.second-tab-two-downloads-at-once | access | second-tab | Two tabs pressing Download on the same version at once each get their own copy | actor.lawyer | bug | Normal | active |
| qa.access.intake-documents.slow-network-loading-line-not-empty-state | access | slow-network | On slow 3g the Documents tab says 'Loading the documents…' and never flashes 'No documents yet' | actor.lawyer | pm | Normal | active |
| qa.access.intake-documents.who-may-email-assignee-yes-other-lawyer-no | access | who-may | The assignee sees Email with Outlook; a lawyer on the request who is not the assignee does not | actor.lawyer | bug | One-way door | retired |
| qa.access.intake-documents.who-may-legal-admin-not-assignee-r | access | who-may | A legal admin who is not the assignee is offered Upload a document, Open in Word and Email with Outlook, and Download saves v1 | actor.legal-admin | bug | One-way door | active |
| qa.access.intake-documents.who-may-requester-adds-their-paper-at-submit-r | access | who-may | The person who asks adds their own paper with Submit Request, and it lands on the request at v1 | actor.requester | bug | One-way door | active |
| qa.access.intake-documents.who-may-requester-download-has-no-control-r | access | who-may | The book lets requesters Download, but their page may draw no Download control | actor.requester | pm | Privacy | active |
| qa.access.intake-documents.who-may-requester-gets-no-document-controls | access | who-may | The requester of the test request is offered no Upload a document and no Open in Word | actor.requester | bug | One-way door | retired |
| qa.access.intake-documents.who-may-stakeholder-download-has-no-control-r | access | who-may | The book lets stakeholders Download, but their page may draw no Download control | actor.stakeholder | pm | Privacy | active |
| qa.api.intake-documents.the-server-refuses-a-pdf-as-a-new-document | api | bad-input | A PDF sent straight to Add as a new document is refused with the .docx words, and writes no document and no line | actor.lawyer | bug | Normal | active |
| qa.api.intake-documents.the-server-refuses-a-pdf-as-a-new-version | api | bad-input | A PDF sent straight to Add as the next version of a document is refused, and the document keeps its one version | actor.lawyer | bug | Normal | active |
| qa.api.intake-documents.an-add-naming-no-request-is-refused | api | empty-input | An Add that names neither a request nor a document is refused with 'which request?' | actor.lawyer | bug | Normal | active |
| qa.api.intake-documents.an-add-with-nothing-to-add-is-refused | api | empty-input | An Add that names a request but gives neither a template nor a file is refused with 'nothing to add' | actor.lawyer | bug | Normal | active |
| qa.api.intake-documents.a-docx-that-cannot-be-read-adds-nothing | api | half-way | A .docx whose stored file cannot be read makes no document, and the add says it failed | actor.lawyer | pm | Part-way | active |
| qa.api.intake-documents.a-lawyer-adds-a-template-document-at-v1 | api | happy | A lawyer's add of a template makes one document at v1 on the request, with v1 numbered 1 | actor.lawyer | bug | Normal | active |
| qa.api.intake-documents.a-lawyer-downloads-v1-and-nothing-changes | api | happy | Download of v1 answers a link to a fresh Word copy and leaves the request and the document as they were | actor.lawyer | bug | Normal | active |
| qa.api.intake-documents.an-add-writes-one-version-line | api | history | An add writes one Version line on the request's thread, newest first | actor.lawyer | bug | Normal | active |
| qa.api.intake-documents.no-version-goes-on-a-deleted-document | api | linked-gone | A new version sent for a document that was deleted is refused, and nothing comes back | actor.lawyer | bug | Normal | active |
| qa.api.intake-documents.a-lawyer-who-is-not-the-assignee-may-not-draft | api | not-allowed | A lawyer who is neither the assignee nor a legal admin cannot make an Outlook draft of the request's document | actor.lawyer-2 | bug | One-way door | active |
| qa.api.intake-documents.a-person-not-on-the-request-may-not-add | api | not-allowed | A requester who is not on the request cannot add a document to it | actor.requester-2 | bug | One-way door | active |
| qa.api.intake-documents.a-requester-may-not-add-after-submit | api | not-allowed | The person who asked cannot add a document to their own request once it is submitted | actor.requester | bug | One-way door | active |
| qa.api.intake-documents.a-requester-may-not-draft-a-document-email | api | not-allowed | The person who asked cannot make an Outlook draft of their request's document, and no email line is written | actor.requester | bug | One-way door | active |
| qa.api.intake-documents.a-requester-may-not-open-in-word | api | not-allowed | The person who asked cannot open their request's document in Word, even by a call sent straight to the server | actor.requester | bug | One-way door | active |
| qa.api.intake-documents.a-stakeholder-may-not-open-in-word | api | not-allowed | A stakeholder on the deal team cannot open the request's document in Word | actor.requester-2 | bug | One-way door | active |
| qa.api.intake-documents.a-download-of-a-deleted-document-says-no-such-document | api | not-found | Download of a document that was deleted is refused with 'no such document' and answers no link | actor.lawyer | bug | Normal | active |
| qa.api.intake-documents.an-add-leaves-the-request-as-it-was | api | ripple | An add leaves the request's own fields unchanged: status, assignee, title and type | actor.lawyer | bug | Normal | active |
| qa.api.intake-documents.open-in-word-leaves-the-request-and-the-document | api | ripple | Open in Word answers a Word link and leaves the request's fields and the document's versions as they were | actor.lawyer | bug | Normal | active |
| qa.api.intake-documents.two-downloads-at-once-each-get-their-own-copy | api | same-time | Two Downloads of v1 sent at the same moment each answer a link, and a later press answers a fresh one | actor.lawyer | bug | Normal | active |
| qa.api.intake-documents.two-opens-at-once-share-one-file | api | same-time | Two people opening the same document in Word at the same moment land on one file, not two copies | actor.lawyer | bug | Normal | active |
| qa.api.intake-documents.a-junior-lawyer-adds-a-document | api | who-may | A junior lawyer adds a template's first draft to a request, and it is stored as one document at v1 | actor.lawyer-junior | bug | One-way door | active |
| qa.api.intake-documents.a-lawyer-who-is-not-the-assignee-adds-a-document | api | who-may | A second lawyer who is not the assignee adds a template's first draft to a request, and it is stored as one document at v1 | actor.lawyer-2 | bug | One-way door | active |
| qa.api.intake-documents.a-legal-admin-adds-a-document | api | who-may | A legal admin who did not file the request adds a template's first draft to a request, and it is stored as one document at v1 | actor.legal-admin | bug | One-way door | active |
| qa.api.intake-documents.a-legal-admin-downloads | api | who-may | A legal admin who is not the assignee may Download a version of the request's document | actor.legal-admin | bug | One-way door | active |
| qa.api.intake-documents.a-legal-admin-opens-in-word | api | who-may | A legal admin who is not the assignee may open the request's document in Word | actor.legal-admin | bug | One-way door | active |
| qa.api.intake-documents.a-requester-adds-their-paper-at-submit | api | who-may | The person who asks adds their paper inside Submit Request, and it lands on the request as one document at v1 | actor.requester | bug | One-way door | active |
| qa.api.intake-documents.a-requester-downloads-their-request-document | api | who-may | The person who asked may Download a version of the request's document | actor.requester | bug | One-way door | active |
| qa.api.intake-documents.a-requesters-copy-holds-no-legal-thread | api | who-may | A requester's Download carries none of legal's threads, while legal's copy of the same version carries them | actor.requester | bug | Privacy | active |
| qa.api.intake-documents.a-stakeholder-on-the-deal-team-downloads | api | who-may | A stakeholder on the deal team may Download a version of the request's document | actor.requester-2 | bug | One-way door | active |
| qa.flow.intake-documents.bad-input-a-pdf-is-refused | flow | bad-input | A PDF picked in Upload a document is refused before upload, named, with 'Only Word .docx files can be added.' | actor.lawyer | bug | Normal | active |
| qa.flow.intake-documents.empty-input-nothing-ticked | flow | empty-input | With the only document unticked, Attach reads '0 of 1' and Open in Outlook is off | actor.lawyer | bug | Normal | active |
| qa.flow.intake-documents.half-way-outlook-handoff-fails | flow | half-way | A handoff that fails part way keeps the modal open with an inline error and writes no email row | actor.lawyer | bug | Normal | active |
| qa.flow.intake-documents.happy-download-the-version-on-show | flow | happy | Download on v1 saves '<title> v1.docx' with v1's words, while v2 exists | actor.lawyer | bug | Normal | active |
| qa.flow.intake-documents.happy-open-in-word-newest | flow | happy | Open in Word on the newest version opens it in Word for the web in a new tab, or gives the Word copy with no SharePoint | actor.lawyer | bug | Normal | active |
| qa.flow.intake-documents.happy-upload-a-document | flow | happy | Upload a document adds a .docx as a new document at v1, with Uploading… then Adding… on the control | actor.lawyer | bug | Normal | active |
| qa.flow.intake-documents.happy-upload-a-new-version | flow | happy | Upload a New Version opens the Upload v2 dialog, and Upload makes v2, marked Latest | actor.lawyer | bug | Normal | active |
| qa.flow.intake-documents.history-one-version-line-per-upload | flow | history | An upload writes one Version line in the request's Activity, and a refused file writes none | actor.lawyer | bug | Normal | active |
| qa.flow.intake-documents.linked-gone-new-version-on-a-deleted-document | flow | linked-gone | Upload a New Version on a document deleted in another tab is refused and adds nothing | actor.lawyer | bug | Normal | active |
| qa.flow.intake-documents.not-allowed-open-in-word-on-a-signed-document | flow | not-allowed | On a signed document Open in Word is off with 'A signed document cannot be edited', against the read-only rule | actor.lawyer | pm | Normal | active |
| qa.flow.intake-documents.not-allowed-the-document-takes-no-typing | flow | not-allowed | The newest version takes no typing: no Track changes, no Show changes, no Saving…, edits go to Word | actor.lawyer | bug | Normal | active |
| qa.flow.intake-documents.not-found-download-a-deleted-document | flow | not-found | Download on a document deleted in another tab saves nothing and shows the server's reason, and stays usable | actor.lawyer | bug | Normal | active |
| qa.flow.intake-documents.same-time-open-in-outlook-pressed-twice | flow | same-time | Open in Outlook pressed twice makes one draft and one email row | actor.lawyer | bug | Normal | active |
| qa.flow.intake-documents.too-many-double-click-download | flow | too-many | A double click on Download makes one copy: the control is held while the copy is made | actor.lawyer | bug | Normal | active |
| qa.ui.intake-documents.deleted-item-document-gone-in-another-tab | ui | deleted-item | A document deleted in another tab leaves the page drawing, with the document gone and no blank pane | actor.lawyer | bug | Normal | active |
| qa.ui.intake-documents.empty-no-documents-yet | ui | empty | A request with no document shows 'No documents yet' and Upload a document, not a blank tab | actor.lawyer | bug | Normal | active |
| qa.ui.intake-documents.error-documents-read-fails | ui | error | A failed documents read says it could not load, with Try again, and never 'No documents yet' | actor.lawyer | pm | Normal | active |
| qa.ui.intake-documents.error-latest-edits-could-not-be-shown | ui | error | When the Word file with the latest edits cannot be made, the file on show stays and the line says why, with Try again | actor.lawyer | bug | Normal | active |
| qa.ui.intake-documents.keyboard-email-modal-escape-and-backdrop | ui | keyboard | The Email with Outlook modal closes on Escape and on Cancel, and a click on the dimmed page does nothing | actor.lawyer | bug | Normal | active |
| qa.ui.intake-documents.keyboard-escape-closes-version-and-document-menus | ui | keyboard | Escape closes the version list and the document list, and a press inside the Word file closes them too | actor.lawyer | bug | Normal | active |
| qa.ui.intake-documents.loading-opening-the-document | ui | loading | While a version's Word file is fetched, the pane says 'Opening the document…' and the page then draws once | actor.lawyer | pm | Normal | active |
| qa.ui.intake-documents.long-content-long-title-in-rows-and-switcher | ui | long-content | A 200-character document title ends in an ellipsis in its row and in the document list, with the full title on hover | actor.lawyer | bug | Normal | active |
| qa.ui.intake-documents.narrow-toolbar-at-1024-and-768 | ui | narrow | At 1024 and 768 px wide the document pane's toolbar keeps Download, Email with Outlook and Open in Word whole | actor.lawyer | pm | Normal | active |
| qa.ui.intake-documents.normal-row-and-first-version-name | ui | normal | A document's row and version list name its unnamed first version '<document name> v1' | actor.lawyer | bug | Normal | active |
| qa.ui.intake-documents.transition-switch-version-keeps-file-until-drawn | ui | transition | Switching from v2 to v1 swaps the drawn page once, with no blank frame and no jump | actor.lawyer | pm | Normal | active |
| qa.ui.intake-documents.words-email-modal-one-page | ui | words | The Email with Outlook modal reads 'Attach 1 of 1', a tick and version per document, Cancel and Open in Outlook | actor.lawyer | bug | Normal | active |
| qa.ui.intake-documents.words-request-form-their-paper-hint | ui | words | New Request's Their paper reads 'Upload a Word .docx', and its picker offers .docx only | actor.lawyer | bug | Normal | active |

## Find a request (`feat.intake-list`, part-4-requests)

60 cases: ui 15, flow 11, access 11, api 23.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.intake-list.deep-link-with-other-people | access | deep-link | A link with Following and Other people ticked opens that list, listing nothing until the app's users have loaded | actor.lawyer | bug | Normal | active |
| qa.access.intake-list.part-way-request-open-in-another-tab-is-deleted | access | part-way | A request open in a second tab that is deleted from the list shows as gone there, not a blank or a crash | actor.legal-admin | bug | One-way door | active |
| qa.access.intake-list.reload-keeps-the-list | access | reload | A reload keeps the view, the filters, the search and the sort, and opens at the top | actor.lawyer | bug | Normal | active |
| qa.access.intake-list.ripple-delete-warns-and-takes-the-repository-copy | access | ripple | Deleting from the row a request whose signed document is in the Repository warns first, then removes the Repository copy | actor.legal-admin | bug | One-way door | active |
| qa.access.intake-list.ripple-row-delete-keeps-the-email-r | access | ripple | A request deleted from its list row leaves its email record untouched | actor.legal-admin | bug | One-way door | active |
| qa.access.intake-list.ripple-row-delete-takes-documents-and-comments-r | access | ripple | A request deleted from its list row takes its documents, their versions and their comments with it | actor.legal-admin | bug | One-way door | active |
| qa.access.intake-list.slow-network-search-pause | access | slow-network | On a slow network, typing a phrase sends one read after the pause, and the held rows take no clicks | actor.lawyer | pm | Normal | active |
| qa.access.intake-list.who-may-cells-greyed-for-a-lawyer-not-assignee | access | who-may | On a request not assigned to them, a lawyer sees status, Assigned to and Due date greyed, with the tooltip saying who may change the due date | actor.lawyer | bug | One-way door | active |
| qa.access.intake-list.who-may-delete-shown-to-admin-and-assignee | access | who-may | Delete shows on every row for a legal admin, and for a lawyer only on the request assigned to them | actor.lawyer | bug | One-way door | active |
| qa.access.intake-list.who-may-junior-reads-only-their-own | access | who-may | A Junior lawyer's All view and its counts hold only the requests they are on | actor.lawyer | bug | Privacy | active |
| qa.access.intake-list.who-may-server-refuses-delete | access | who-may | The delete run, called as a lawyer on a request not assigned to them, refuses with the book's words and deletes nothing | actor.lawyer | bug | One-way door | active |
| qa.api.intake-list.a-deleted-number-is-not-handed-out-again | api | after | After a request is deleted, the next request filed gets a different number | actor.legal-admin | bug | One-way door | active |
| qa.api.intake-list.a-new-request-is-stored-with-a-due-date | api | after | A request filed from the form is stored with a due date | actor.requester | bug | Normal | active |
| qa.api.intake-list.admin-delete-takes-the-request-and-its-thread | api | happy | A legal admin's delete of a test request removes it, its thread lines, and it reads as not found afterwards | actor.legal-admin | bug | One-way door | active |
| qa.api.intake-list.assignee-sets-the-due-date-and-a-line-is-written | api | happy | The assignee sets the due date from the list's cell: it is stored and a thread line by them is written | actor.lawyer-2 | bug | Normal | active |
| qa.api.intake-list.count-states-the-list-total | api | happy | The count read of a filter states the same total as the rows read of that filter | actor.lawyer | bug | Normal | active |
| qa.api.intake-list.search-finds-a-request-by-its-number | api | happy | A one-word search for a request number lists that request | actor.lawyer | bug | Normal | active |
| qa.api.intake-list.search-finds-two-words-in-any-order | api | happy | Two words of a title, sent in the other order and not side by side, find that request and only it | actor.lawyer | bug | Normal | active |
| qa.api.intake-list.list-reads-write-nothing | api | history | The list's reads (rows, counts, one request, its thread) write no thread line and move no request | actor.lawyer | bug | Normal | active |
| qa.api.intake-list.a-deleted-request-leaves-the-count | api | linked-gone | Two test requests count 2; after one is deleted the same count reads 1 and the list read holds only the other | actor.legal-admin | bug | Normal | active |
| qa.api.intake-list.due-on-a-deleted-request-is-refused | api | linked-gone | A due date change sent from a stale list row for a request that was deleted is refused and writes nothing | actor.legal-admin | bug | Normal | active |
| qa.api.intake-list.lawyer-not-admin-may-not-assign | api | not-allowed | A Senior lawyer who is not an admin is refused assigning a request to themselves, with the server's words, and it stays unassigned | actor.lawyer-2 | bug | One-way door | active |
| qa.api.intake-list.lawyer-not-assignee-may-not-move-the-status | api | not-allowed | A lawyer who is not the assignee and not an admin is refused a status move from the list, and the status stays New | actor.lawyer-2 | bug | One-way door | active |
| qa.api.intake-list.lawyer-not-assignee-may-not-set-the-due-date | api | not-allowed | A lawyer who is not the assignee and not an admin is refused a due date change, and the due date stays as it was | actor.lawyer-2 | bug | One-way door | active |
| qa.api.intake-list.requester-may-not-delete-their-own-request | api | not-allowed | The person who filed a request is refused its delete, and it is still there | actor.requester | bug | One-way door | active |
| qa.api.intake-list.second-requester-reads-nothing-of-anothers-request | api | not-allowed | A second requester gets another requester's request from no list read, count or direct read | actor.requester-2 | bug | Privacy | active |
| qa.api.intake-list.senior-not-on-a-request-reads-nothing-of-it | api | not-allowed | A Senior lawyer who is not an admin and not on a request gets it from no list read, count or direct read | actor.lawyer-2 | bug | Privacy | active |
| qa.api.intake-list.batches-of-25-never-repeat-a-row | api | too-many | The first two batches of 25 in Created on order hold 25 rows each at most and share no row | actor.legal-admin | bug | Normal | active |
| qa.api.intake-list.assignee-reads-the-request-assigned-to-them | api | who-may | Once a legal admin assigns a request to a Senior lawyer, that lawyer's list read returns it with them as assignee | actor.lawyer-2 | bug | Privacy | active |
| qa.api.intake-list.junior-assignee-may-delete-their-request | api | who-may | A Junior lawyer the request is assigned to may delete it, and it is gone | actor.lawyer-junior | bug | One-way door | active |
| qa.api.intake-list.junior-list-holds-only-their-own | api | who-may | A Junior lawyer's list read and count hold the request they raised and not one they are not on | actor.lawyer-junior | bug | Privacy | active |
| qa.api.intake-list.lawyer-not-assignee-delete-is-refused-with-the-book-words | api | who-may | A lawyer who is not an admin and not the assignee is refused the delete with the book's words, and nothing is deleted | actor.lawyer-2 | bug | One-way door | active |
| qa.api.intake-list.legal-admin-reads-every-request | api | who-may | A legal admin with no part in a request gets it from the list read, the count and the direct read | actor.legal-admin | bug | Privacy | active |
| qa.api.intake-list.requester-reads-their-own-request | api | who-may | The requester's own list read, count and direct read return the request they filed | actor.requester | bug | Privacy | active |
| qa.flow.intake-list.bad-input-old-link-params | flow | bad-input | An old link with page=3 or source=form opens the list at the top with Manual ticked, and the address is cleaned | actor.lawyer | pm | Normal | active |
| qa.flow.intake-list.empty-input-clear-filters | flow | empty-input | Clear filters takes every tick off, starts again at the top of the view, and keeps the sort | actor.lawyer | bug | Normal | active |
| qa.flow.intake-list.half-way-delete-blocked-by-contract | flow | half-way | Deleting a request a contract was opened from is refused with the automation's reason, and the row stays | actor.legal-admin | bug | One-way door | active |
| qa.flow.intake-list.happy-counts-add-up | flow | happy | In one view, the Due counts, the Assigned to counts and the Submitted by counts each add up to the view's own count | actor.lawyer | bug | Normal | active |
| qa.flow.intake-list.happy-delete-from-row | flow | happy | A legal admin deletes a test request from its row: the dialog names it, Delete removes it, and the message offers no Undo | actor.legal-admin | bug | One-way door | active |
| qa.flow.intake-list.happy-find-and-open | flow | happy | Pick Assigned to Me, search a number, open the row from its menu, and come back to the same list | actor.legal-admin | bug | Normal | active |
| qa.flow.intake-list.happy-stand-alone-choices | flow | happy | Unassigned, Other people and a Due window each stand alone: ticking one clears the others it cannot be ANDed with | actor.lawyer | bug | Normal | active |
| qa.flow.intake-list.history-reading-writes-nothing | flow | history | Picking views, ticking filters, searching, sorting and opening a row write no activity line and change no request | actor.lawyer | bug | Normal | active |
| qa.flow.intake-list.not-found-deleted-number | flow | not-found | A deleted request's number finds nothing, counts nowhere, and the next request gets a new number | actor.legal-admin | bug | One-way door | active |
| qa.flow.intake-list.too-many-scroll-once-each | flow | too-many | Scrolling through three batches lists each request once, newest Created on first, 25 per read | actor.lawyer | bug | Normal | active |
| qa.flow.intake-list.too-many-search-words | flow | too-many | A search of nine words uses only the first eight, so a ninth word found nowhere still finds the request | actor.lawyer | bug | Normal | active |
| qa.ui.intake-list.deleted-item-person-not-an-app-user | ui | deleted-item | A request held or submitted by someone who is not an app user shows the stored name and counts under Other people | actor.legal-admin | bug | Normal | active |
| qa.ui.intake-list.empty-filters-match-nothing | ui | empty | Filters that leave no request say so and offer Clear filters, instead of the view's own empty line | actor.lawyer | pm | Normal | active |
| qa.ui.intake-list.empty-open-view-for-a-lawyer-on-nothing | ui | empty | A lawyer who is on no request sees the Open view's empty line, not a blank table | actor.lawyer | bug | Normal | active |
| qa.ui.intake-list.error-count-read-fails | ui | error | A failed count read keeps its last number or shows a dash, never a wrong 0 as an answer | actor.lawyer | bug | Normal | active |
| qa.ui.intake-list.error-first-batch | ui | error | A failed first batch says Intake could not be loaded, with the reason, and no rows | actor.lawyer | bug | Normal | active |
| qa.ui.intake-list.error-later-batch-retry | ui | error | A failed later batch shows More could not be loaded. with Retry, and Retry continues the list with no repeat | actor.lawyer | bug | Normal | active |
| qa.ui.intake-list.keyboard-menus | ui | keyboard | New Request, the view picker and each filter open with Enter and close with Escape, and focus returns to the button | actor.lawyer | pm | Normal | active |
| qa.ui.intake-list.loading-held-reads | ui | loading | While the first batch, the counts and the people are out, the list says Loading, the counts say 0 faintly, and the people menus say Loading people… | actor.lawyer | bug | Normal | stale |
| qa.ui.intake-list.long-content-title | ui | long-content | A request with a 200-character title keeps its row height and does not push the columns off the card | actor.lawyer | pm | Normal | active |
| qa.ui.intake-list.narrow-1024-and-768 | ui | narrow | At 1024 and 768 wide the filter bar and the table fit without a clipped control or a sideways page scroll | actor.lawyer | pm | Normal | active |
| qa.ui.intake-list.normal-columns-and-filter-bar | ui | normal | The Intake list draws its title, the view picker, the five filters in order and the eight column headings | actor.lawyer | bug | Normal | active |
| qa.ui.intake-list.transition-sort-keeps-rows | ui | transition | Pressing a column heading keeps the rows and column widths until the sorted rows arrive | actor.lawyer | bug | Normal | active |
| qa.ui.intake-list.words-due-cell | ui | words | The Due date cell says Today or Tomorrow in words, marks a late date, and does not mark a closed request late | actor.legal-admin | bug | Normal | active |
| qa.ui.intake-list.words-row-menu-for-a-lawyer | ui | words | A lawyer's row menu on a request not assigned to them offers Open only: no Follow, Mark as Completed, Reopen or Delete | actor.lawyer | bug | Normal | active |
| qa.ui.intake-list.words-views-and-filter-menus | ui | words | The view menu and the five filter menus offer exactly the book's choices, in the book's order | actor.lawyer | bug | Normal | active |

## Requester view (`feat.intake-requester-view`, part-4-requests)

58 cases: ui 12, flow 12, access 13, api 21.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.intake-requester-view.legal-address-sends-requester-here | access | deep-link | A Non-Legal requester who opens the legal page address /intake/<key> is sent to the requester view, with nothing of the legal page drawn | actor.requester | bug | Privacy | active |
| qa.access.intake-requester-view.very-long-answer | access | large-input | A 10,000-character answer is saved whole or refused with a reason, and the page does not scroll sideways | actor.requester | pm | Normal | active |
| qa.access.intake-requester-view.offline-send-keeps-words | access | offline | Pressing Send Answer while offline keeps the words and says the answer could not be sent | actor.requester | pm | Normal | active |
| qa.access.intake-requester-view.reload-draws-again | access | reload | Reloading the requester view address draws the same page again after Loading your request… | actor.requester | bug | Normal | stale |
| qa.access.intake-requester-view.answer-changes-nothing-else | access | ripple | After the requester's answer the request gains one line and changes nothing else: status, assignee and whose move it is stay | actor.lawyer | bug | Normal | active |
| qa.access.intake-requester-view.answer-copies-the-author-r | access | ripple | The requester's answer stores its own copy of their name and email, and no document key | actor.lawyer | bug | Normal | active |
| qa.access.intake-requester-view.slow-send-shows-sending | access | slow-network | On a slow network Send Answer reads Sending… and stays disabled until the answer lands | actor.requester | bug | Normal | active |
| qa.access.intake-requester-view.a-stranger-learns-nothing | access | who-may | A signed-in Non-Legal person not on the request opens its requester view link and learns nothing, not even that it exists | actor.link-guesser | bug | Privacy | active |
| qa.access.intake-requester-view.lawyer-is-let-in-with-exit-r | access | who-may | The assigned lawyer who opens the requester view address directly is let in, with Exit requester view and their own name in the banner | actor.lawyer | bug | Privacy | active |
| qa.access.intake-requester-view.no-internal-note-reaches-the-browser | access | who-may | The requester view's own reads carry no internal note that does not name the reader | actor.requester | bug | Privacy | active |
| qa.access.intake-requester-view.requester-gets-no-exit | access | who-may | The person who asked opens their own request's view and is let in, with no Exit requester view | actor.requester | bug | Privacy | active |
| qa.access.intake-requester-view.signed-out-sees-nothing | access | who-may | A browser with nobody signed in opens a requester view link and sees nothing of the request | actor.link-guesser | bug | Privacy | active |
| qa.access.intake-requester-view.stakeholder-is-let-in-r | access | who-may | A stakeholder on the deal team is let into the requester view, named in the banner, with no Exit and no Reply under legal's message to the requester | actor.stakeholder | bug | Privacy | active |
| qa.api.intake-requester-view.legal-reading-the-requester-view-writes-nothing | api | after | Legal reading the requester view's three reads writes no line and leaves the request's last-active moment where it was | actor.lawyer | bug | Normal | active |
| qa.api.intake-requester-view.a-mistyped-kind-is-kept-as-an-internal-note | api | bad-input | A post whose kind is not exactly reply is stored as an internal note, not refused | actor.requester | bug | Normal | active |
| qa.api.intake-requester-view.a-blank-answer-is-refused | api | empty-input | An answer with no words is refused, writes no line and leaves the last-active moment where it was | actor.requester | bug | Normal | active |
| qa.api.intake-requester-view.the-requesters-answer-is-stored-and-reaches-their-read | api | happy | The requester's answer is stored as one reply line marked for them, and their own activity read carries it | actor.requester | bug | Normal | active |
| qa.api.intake-requester-view.the-stored-answer-line | api | history | The saved answer is one reply line marked for the requester, written as the signed-in requester, at the request's new last-active moment | actor.requester | bug | Normal | active |
| qa.api.intake-requester-view.an-answer-on-a-deleted-request-is-refused | api | linked-gone | An answer sent to a request that was deleted meanwhile is refused and stores no line | actor.requester | bug | Normal | active |
| qa.api.intake-requester-view.a-person-not-on-the-request-may-not-answer-legals-message | api | not-allowed | Somebody not on the request who tries to answer legal's message to the requester is refused and nothing is stored | actor.requester-2 | bug | Privacy | active |
| qa.api.intake-requester-view.a-person-not-on-the-request-may-not-post | api | not-allowed | A signed-in person with no part in the request may not post on it, and nothing is stored | actor.requester-2 | bug | Privacy | active |
| qa.api.intake-requester-view.a-stakeholder-may-not-answer-legals-message-to-the-requester | api | not-allowed | A stakeholder on the deal team may not answer legal's message to the requester line by line | actor.requester-2 | bug | Normal | active |
| qa.api.intake-requester-view.the-writer-may-not-answer-their-own-message | api | not-allowed | The lawyer who wrote the message to the requester may not answer it as a line answer | actor.lawyer | bug | Normal | active |
| qa.api.intake-requester-view.an-answer-on-a-request-that-does-not-exist-is-refused | api | not-found | An answer naming a request id that does not exist is refused | actor.requester | bug | Normal | active |
| qa.api.intake-requester-view.an-answer-keeps-its-own-copy-of-the-author | api | ripple | The answer line stores the requester's user id and name as its own copy, and no document key | actor.requester | bug | Normal | active |
| qa.api.intake-requester-view.an-answer-moves-only-the-last-active-moment | api | ripple | The requester's answer leaves status, waiting-on and assignee as they were and moves only the last-active moment | actor.requester | bug | Normal | active |
| qa.api.intake-requester-view.two-answers-at-once-are-both-kept | api | same-time | Two answers sent at the same moment are both stored, each once | actor.requester | bug | Normal | active |
| qa.api.intake-requester-view.a-very-long-answer-is-stored-whole | api | too-many | An answer of more than 10,000 characters is stored whole, not cut | actor.requester | bug | Normal | active |
| qa.api.intake-requester-view.a-stakeholder-on-the-deal-team-reads-and-answers | api | who-may | A stakeholder on the deal team may read the request and post an answer, stored as a reply marked for the requester side | actor.requester-2 | bug | Normal | active |
| qa.api.intake-requester-view.a-stranger-learns-nothing-from-the-reads | api | who-may | A signed-in person not on the request gets the same not-found as for a number that does not exist, and none of its lines or documents | actor.requester-2 | bug | Privacy | active |
| qa.api.intake-requester-view.an-internal-note-naming-nobody-is-never-sent-to-the-requester | api | who-may | Legal's internal note that names nobody is stored, and the requester's activity read never carries it | actor.requester | bug | Privacy | active |
| qa.api.intake-requester-view.legals-message-reaches-the-requesters-read | api | who-may | Legal's message to the requester is stored marked for them and comes back in the requester's own read | actor.lawyer | bug | Normal | active |
| qa.api.intake-requester-view.the-requester-may-answer-legals-message | api | who-may | The person who asked may answer legal's message line by line; the answer keeps the line's visibility | actor.requester | bug | Normal | active |
| qa.api.intake-requester-view.the-requester-reads-their-request-and-its-documents | api | who-may | The person who asked is let into their request's read and its documents read, which lists the document the submit made | actor.requester | bug | Normal | active |
| qa.flow.intake-requester-view.signing-chip-and-line | flow | after | A request out for signature shows the requester the Out for signature chip and a line saying who it waits on, and no envelope card | actor.lawyer | bug | Normal | active |
| qa.flow.intake-requester-view.who-has-it-agrees-with-the-timeline | flow | after | Who has it on the requester view matches the request page: the assignee's name, or Waiting to be picked up by legal with nobody | actor.lawyer | bug | Normal | active |
| qa.flow.intake-requester-view.blank-answer-sends-nothing | flow | empty-input | An answer or a reply of only spaces cannot be sent, and nothing is written | actor.requester | bug | Normal | active |
| qa.flow.intake-requester-view.failed-reply-keeps-words | flow | half-way | A reply whose call fails keeps its words in the box and says why | actor.requester | bug | Normal | active |
| qa.flow.intake-requester-view.lawyer-previews-and-exits | flow | happy | Legal opens the requester view from the request menu and leaves it with Exit requester view, writing nothing | actor.lawyer | bug | Normal | active |
| qa.flow.intake-requester-view.requester-sends-an-answer | flow | happy | The requester types an answer and presses Send Answer: one reply line is saved and the toast says so | actor.requester | bug | Normal | active |
| qa.flow.intake-requester-view.stakeholder-sees-the-ask-board | flow | happy | A stakeholder opening a request that waits on the requester: is the Legal needs something from you board theirs to answer? | actor.stakeholder | pm | Normal | active |
| qa.flow.intake-requester-view.the-stored-answer-line | flow | history | The saved answer is one reply line marked for the requester, written as the signed-in requester, at the request's new last-active moment | actor.requester | bug | Normal | retired |
| qa.flow.intake-requester-view.request-deleted-while-open | flow | linked-gone | The request is deleted while the requester has the page open: Send Answer is refused and nothing is stored | actor.requester | bug | Normal | active |
| qa.flow.intake-requester-view.legal-preview-gets-no-reply | flow | not-allowed | Legal previewing the view gets no Reply under its own message to the requester | actor.lawyer | bug | Normal | active |
| qa.flow.intake-requester-view.number-that-does-not-exist | flow | not-found | A requester view address for a number no request carries says Request not found | actor.lawyer | bug | Normal | active |
| qa.flow.intake-requester-view.double-press-one-line | flow | same-time | Two presses of Send Answer inside one frame write one line, and the button reads Sending… while the call runs | actor.requester | bug | Normal | active |
| qa.ui.intake-requester-view.empty-messages-and-documents | ui | empty | A new request with nothing on it says No messages yet and No documents yet, not a blank | actor.requester | bug | Normal | active |
| qa.ui.intake-requester-view.a-failed-read-says-so | ui | error | A failed messages read and a failed documents read each say so with Try again, and the rest of the page still shows | actor.requester | bug | Normal | active |
| qa.ui.intake-requester-view.request-read-fails | ui | error | When the request itself cannot be read, the page says This request could not be loaded, for everybody alike | actor.requester | pm | Normal | active |
| qa.ui.intake-requester-view.enter-adds-a-line | ui | keyboard | In Your answer, Enter adds a line and sends nothing | actor.requester | bug | Normal | active |
| qa.ui.intake-requester-view.loading-waits-for-both-reads | ui | loading | While the request and the session are read, the page says Loading your request… and never flashes a refusal or Request not found | actor.requester | bug | Normal | active |
| qa.ui.intake-requester-view.more-than-fifty-messages | ui | long-content | A thread with more than 50 lines for the requester shows the newest 50 and offers Show earlier messages; a 200-character title wraps | actor.lawyer | pm | Normal | active |
| qa.ui.intake-requester-view.narrow-1024-and-768 | ui | narrow | At 1024 and 768 px wide, with the answer board shown, nothing is clipped and the page does not scroll sideways | actor.lawyer | bug | Normal | active |
| qa.ui.intake-requester-view.documents-listed-no-open | ui | normal | Every document on the request is listed with its newest version and date, and none of them can be opened or downloaded | actor.lawyer | bug | Normal | active |
| qa.ui.intake-requester-view.header-five-facts | ui | normal | The requester view's header shows the number, sent day, due day, who has it, whose move it is, and who is signed in | actor.lawyer | bug | Normal | active |
| qa.ui.intake-requester-view.tracker-marks-the-step | ui | normal | The progress tracker draws the request's whole path with the current step marked | actor.lawyer | bug | Normal | active |
| qa.ui.intake-requester-view.reply-box-opens-and-cancels | ui | transition | Reply under legal's message opens the Your reply box with Cancel and Send Reply, and Cancel closes it with nothing posted | actor.requester | bug | Normal | active |
| qa.ui.intake-requester-view.words-of-the-page | ui | words | The bar, the ask board and the sections use the prototype's words, and the box no longer promises a channel reply lands here | actor.lawyer | bug | Normal | active |

## Submit a request (`feat.intake-submit`, part-4-requests)

72 cases: ui 19, flow 18, access 18, api 17.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.intake-submit.back-after-submit | access | back | Browser Back from the new request's page returns to the Intake list with the request on it and no form reopened | actor.lawyer | pm | Normal | active |
| qa.access.intake-submit.signed-out-deep-link-to-the-assistant | access | deep-link | Opening /assistant with no session shows the sign-in page, not the conversation | actor.requester | bug | One-way door | active |
| qa.access.intake-submit.a-large-word-file | access | large-input | A 25 MB Word file uploads with Uploading… on the button and becomes a document on the request, or is refused with a reason | actor.lawyer | pm | Normal | active |
| qa.access.intake-submit.offline-submit-says-it-failed-and-stores-nothing | access | offline | Submitting with the network off says it failed, stores nothing, and the same form submits once the network is back | actor.lawyer | pm | Normal | active |
| qa.access.intake-submit.a-reopened-chat-keeps-its-draft | access | reload | A Submit with AI chat reopened from History after a reload still shows its draft beside it, and Clavia goes on from it | actor.lawyer | bug | Normal | active |
| qa.access.intake-submit.reload-with-the-form-open-stores-nothing | access | reload | Reloading the page with the form half filled closes it and stores nothing | actor.lawyer | bug | Normal | active |
| qa.access.intake-submit.a-chat-draft-leaves-the-template-as-it-was-r | access | ripple | A Submit with AI draft that starts from Mutual NDA leaves the template row unchanged | actor.lawyer | bug | Normal | active |
| qa.access.intake-submit.a-requesters-chat-draft-copies-who-started-it-r | access | ripple | A requester's Submit with AI draft holds its own copy of the requester's key, name and email | actor.requester | bug | Normal | active |
| qa.access.intake-submit.a-ticked-template-is-not-changed-by-the-submit | access | ripple | Submitting with Mutual NDA ticked leaves the template itself as it was | actor.lawyer | bug | Normal | active |
| qa.access.intake-submit.crm-keys-are-kept-as-given-r | access | ripple | The deal and contact keys Clavia finds in Salesforce are stored on the draft exactly as its turn sent them | actor.lawyer | bug | Normal | active |
| qa.access.intake-submit.the-submitter-is-copied-from-who-is-signed-in | access | ripple | The new request's Submitted by and its submit line name the signed-in person, copied onto the request | actor.requester | bug | Normal | active |
| qa.access.intake-submit.the-two-lines-carry-the-new-requests-id-r | access | ripple | The two lines that open a requester's thread both carry the new request's id | actor.requester | bug | Normal | retired |
| qa.access.intake-submit.second-tab-list-shows-a-request-made-in-the-first | access | second-tab | A request submitted in one tab shows on the Intake list open in a second tab once that list is read again | actor.lawyer | pm | Normal | active |
| qa.access.intake-submit.escape-while-submitting | access | slow-network | Pressing Escape or clicking outside while Submit runs does not lose the answer: the request is made once and the person still learns its number | actor.lawyer | pm | Normal | active |
| qa.access.intake-submit.slow-network-submit-holds-and-sends-once | access | slow-network | On a slow network Submit Request holds at Submitting… until the answer and sends one request | actor.lawyer | bug | Normal | active |
| qa.access.intake-submit.a-legal-admin-submits-and-holds-it | access | who-may | A legal admin who submits the form holds the new request at once, and the confirmation names them | actor.legal-admin | bug | One-way door | active |
| qa.access.intake-submit.a-requester-sees-new-request | access | who-may | A requester opening Intake can reach New Request and both ways to ask | actor.requester | bug | One-way door | active |
| qa.access.intake-submit.clavia-submits-as-the-person-in-the-chat-r | access | who-may | When Clavia submits a chat's draft, the request and its submit line name the person in the chat, not Clavia | actor.clavia | bug | Normal | active |
| qa.api.intake-submit.a-submitted-request-refuses-a-card-change | api | after | Once a request is with legal, a card change from the chat is refused naming its number, and nothing changes | actor.requester | bug | Normal | active |
| qa.api.intake-submit.submitting-a-request-twice-is-refused-naming-its-number | api | bad-input | Submitting an already submitted request again is refused naming the number it got, and it keeps that number | actor.requester | bug | Normal | active |
| qa.api.intake-submit.a-card-change-naming-no-draft-is-refused | api | empty-input | A card change that names no draft and comes from no chat is refused, saying what it wanted | actor.requester | bug | Normal | active |
| qa.api.intake-submit.a-paper-that-cannot-be-made-does-not-stop-the-rest | api | half-way | When the first paper of a submit cannot be made into a document, the request is stored and the next paper still becomes one | actor.lawyer | bug | Normal | active |
| qa.api.intake-submit.form-fields-are-stored-as-sent | api | happy | A form submit with a title, a template, a counterparty and an address stores each of them on the request | actor.lawyer | bug | Normal | active |
| qa.api.intake-submit.a-requesters-thread-opens-with-the-submit-line-and-clavias-line | api | history | A requester's new request opens its thread with the submit line recorded as them and a line recorded as Clavia with no handle | actor.requester | bug | Normal | active |
| qa.api.intake-submit.the-submit-line-is-recorded-as-the-submitter | api | history | A form submit opens the thread with the submit line, recorded as the lawyer who submitted | actor.lawyer | bug | Normal | active |
| qa.api.intake-submit.a-template-that-is-not-published-makes-no-document | api | linked-gone | A submit naming a template that is not published (a draft) makes no document from it, and the request and its other papers are still stored | actor.lawyer | bug | Normal | active |
| qa.api.intake-submit.a-requester-may-not-file-for-somebody-else | api | not-allowed | A requester who names somebody else as the submitter is refused and nothing is stored | actor.requester | pm | One-way door | active |
| qa.api.intake-submit.a-card-change-on-a-missing-draft-is-refused | api | not-found | A card change on a draft id that does not exist is refused with 'no such draft' | actor.requester | bug | Normal | active |
| qa.api.intake-submit.the-submitter-is-copied-from-who-is-signed-in | api | ripple | The new request's submitter and its submit line hold the signed-in requester's own key and name | actor.requester | bug | Normal | active |
| qa.api.intake-submit.the-two-lines-carry-the-new-requests-id | api | ripple | The submit line and the Clavia line that open a requester's thread both carry the new request's id | actor.requester | bug | Normal | active |
| qa.api.intake-submit.two-submits-at-once-get-two-numbers | api | same-time | Two requesters who submit at the same moment get two different numbers, each stored on its own request | actor.requester | bug | Normal | active |
| qa.api.intake-submit.every-live-template-becomes-a-document | api | too-many | A submit carrying every live template makes one document per template, each once | actor.lawyer | bug | Normal | active |
| qa.api.intake-submit.a-junior-lawyer-holds-what-they-submit | api | who-may | A junior lawyer who submits a request holds it at once: owner key and name are theirs, and no rule is named | actor.lawyer-junior | bug | Normal | active |
| qa.api.intake-submit.a-legal-admin-holds-what-they-submit | api | who-may | A request a legal admin submits for themselves is stored with them as its owner and no routing rule named | actor.legal-admin | bug | One-way door | active |
| qa.api.intake-submit.a-requester-may-submit-and-read-it-back | api | who-may | A requester may submit a request, it is stored new with a number, and they can read it back by that number | actor.requester | bug | Normal | active |
| qa.flow.intake-submit.a-sent-draft-card-reads-as-text | flow | after | Once the chat's draft is sent to legal, its card's rows show as text and Clavia refuses to change it, naming the number | actor.lawyer | bug | Normal | active |
| qa.flow.intake-submit.submit-on-the-card-shows-the-working-card-then-open | flow | after | Submit Request on the card beside the chat shows the sending card, ticks Creating the request with the stored number, then the card returns with Open RQ-<n> | actor.lawyer | bug | Normal | active |
| qa.flow.intake-submit.a-file-that-is-not-docx-is-refused-before-upload | flow | bad-input | Picking a PDF and a .docx together adds the .docx and names the PDF as not added, with nothing uploaded for it | actor.lawyer | bug | Normal | active |
| qa.flow.intake-submit.a-picked-file-removed-before-submit-is-not-sent | flow | bad-input | A template and a file removed with their X before Submit are not sent and make no document | actor.lawyer | bug | Normal | active |
| qa.flow.intake-submit.submit-off-with-a-blank-title | flow | empty-input | Submit Request stays off with an empty title or a title of spaces only, even with a template ticked | actor.lawyer | pm | Normal | active |
| qa.flow.intake-submit.submit-off-with-no-document | flow | empty-input | Submit Request stays off with a title but no template and no file | actor.lawyer | pm | Normal | active |
| qa.flow.intake-submit.a-paper-that-cannot-be-added-is-named | flow | half-way | When one picked file cannot be made into a document, the request is still submitted and a message names that file | actor.lawyer | bug | Normal | active |
| qa.flow.intake-submit.cancel-and-close-store-nothing | flow | half-way | Typing into the form and leaving by Cancel or by Close stores nothing and spends no number | actor.lawyer | bug | Normal | active |
| qa.flow.intake-submit.ai-happy-path-number-is-the-stored-one | flow | happy | Submit with AI opens the conversation, builds a draft beside it, and the number Clavia gives after submit is the stored one and survives a reload | actor.lawyer | bug | Normal | active |
| qa.flow.intake-submit.form-happy-path-lawyer | flow | happy | A lawyer submits the form with a title, a template, a counterparty and an address, and the stored request holds each | actor.lawyer | pm | Normal | active |
| qa.flow.intake-submit.question-card-has-its-own-box-and-skip | flow | happy | Every question card Clavia asks during intake has its own Write something else box and Skip, and no suggestion stands in for them | actor.lawyer | bug | Normal | active |
| qa.flow.intake-submit.the-draft-builds-beside-the-chat-and-the-chat-is-named-after-it | flow | happy | As Clavia learns the ask, the request card beside the chat fills in and the chat takes the draft's title as its name | actor.lawyer | bug | Normal | active |
| qa.flow.intake-submit.the-greeting-goes-after-the-first-message | flow | happy | Submit with AI opens with Clavia's greeting and three starters; once a starter is sent, the greeting and starters go and do not come back | actor.lawyer | bug | Normal | active |
| qa.flow.intake-submit.a-chat-draft-leaves-no-trail-until-sent | flow | history | Building a draft over several turns writes no activity line; the thread starts when the draft is sent | actor.lawyer | bug | Normal | active |
| qa.flow.intake-submit.form-submit-writes-the-submit-line-naming-the-file | flow | history | A form submit with a file writes a submit line recorded as the submitter that names the file | actor.lawyer | bug | Normal | active |
| qa.flow.intake-submit.double-click-submits-once | flow | same-time | Two quick clicks on Submit Request make one request and one confirmation | actor.lawyer | bug | Normal | active |
| qa.flow.intake-submit.two-people-submit-at-once-get-two-numbers | flow | same-time | Two people who press Submit Request in the same second get two different numbers, and no number is used twice | actor.lawyer | bug | Normal | active |
| qa.flow.intake-submit.every-template-and-several-files | flow | too-many | A request with every live template ticked and three files submits once, and each paper becomes a document on it | actor.lawyer | bug | Normal | active |
| qa.ui.intake-submit.picker-search-no-match-line | ui | empty | A template search that matches nothing says No template called and the words typed | actor.lawyer | bug | Normal | stale |
| qa.ui.intake-submit.submit-failure-keeps-the-dialog-and-what-was-typed | ui | error | A submit that fails says so and leaves the dialog open with the title, documents and counterparty still filled in | actor.lawyer | pm | Normal | active |
| qa.ui.intake-submit.upload-that-fails-is-named-and-not-listed | ui | error | A file whose upload fails is not listed and can be picked again | actor.lawyer | bug | Normal | active |
| qa.ui.intake-submit.escape-closes-the-picker-first-then-the-form | ui | keyboard | Escape in the template picker closes only the picker; a second Escape closes the form; Enter in the search ticks the first match | actor.lawyer | pm | Normal | active |
| qa.ui.intake-submit.new-request-menu-keyboard | ui | keyboard | The two-ways menu takes the focus on open, moves with the arrow keys and closes on Escape | actor.lawyer | pm | Normal | active |
| qa.ui.intake-submit.tab-order-through-the-form | ui | keyboard | Tab walks the form in reading order: title, the two tiles, counterparty, address, Cancel, Submit Request | actor.lawyer | pm | Normal | active |
| qa.ui.intake-submit.submit-button-says-uploading-then-submitting | ui | loading | Submit Request reads Uploading… while a file goes up and Submitting… while the run works, and is off both times | actor.lawyer | bug | Normal | active |
| qa.ui.intake-submit.dialog-at-768-and-1024 | ui | narrow | At 1024 and 768 wide the form fits the window, with Cancel and Submit Request whole | actor.lawyer | pm | Normal | active |
| qa.ui.intake-submit.new-request-menu-narrow | ui | narrow | At 1024 and 768 wide the two-ways menu sits inside the window with both items whole | actor.lawyer | pm | Normal | active |
| qa.ui.intake-submit.picker-stays-put-and-done-on-screen-in-a-short-window | ui | narrow | In a 1024 x 600 window the template picker opens above its control when there is no room below, and Done stays on the screen while ticks lengthen the list | actor.lawyer | bug | Normal | active |
| qa.ui.intake-submit.form-normal-first-look | ui | normal | The new request form opens with its title, four fields in order, two document tiles and Submit Request turned off | actor.lawyer | bug | Normal | active |
| qa.ui.intake-submit.new-request-menu-normal | ui | normal | New Request opens the two-ways menu with Submit with AI first and Fill in a form second | actor.lawyer | bug | Normal | active |
| qa.ui.intake-submit.after-submit-the-dialog-closes-and-the-request-opens | ui | transition | After a submit the dialog closes, the new request's page opens and one confirmation names its number and who has it | actor.lawyer | pm | Normal | active |
| qa.ui.intake-submit.fill-in-a-form-opens-the-dialog | ui | transition | Fill in a form closes the menu and opens the dialog over the list with the focus in Request Title | actor.lawyer | bug | Normal | active |
| qa.ui.intake-submit.first-tick-swaps-tiles-for-the-list-and-add | ui | transition | Ticking the first template swaps the two tiles for the chosen list and one Add button, and removing the last brings the tiles back | actor.lawyer | bug | Normal | active |
| qa.ui.intake-submit.confirmation-has-a-close-button | ui | words | The submit confirmation uses the one message area and carries a close button | actor.lawyer | bug | Normal | active |
| qa.ui.intake-submit.form-words-placeholders-and-tiles | ui | words | The form's placeholders and tile lines match the prototype letter for letter | actor.lawyer | bug | Normal | stale |
| qa.ui.intake-submit.new-request-menu-words | ui | words | Each of the two ways says what it does in the words the book and the prototype give | actor.lawyer | bug | Normal | active |
| qa.ui.intake-submit.picker-counts-chosen-templates | ui | words | The template picker's foot says Choose one or more, then counts the templates ticked | actor.lawyer | bug | Normal | active |

## Route it and chase what is missing (`feat.intake-triage`, part-4-requests)

46 cases: ui 15, flow 9, access 10, api 12.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.intake-triage.deep-link-shows-the-same-routing | access | deep-link | Opening a request by its address in a fresh session shows the same owner, handling and due as from the list | actor.lawyer | bug | Normal | active |
| qa.access.intake-triage.reload-routes-nothing-again | access | reload | Reloading a routed request three times leaves its owner, handling, due and routing rows as they were | actor.lawyer | bug | Normal | active |
| qa.access.intake-triage.ripple-deal-is-never-written | access | ripple | Routing and the detail check read a request's deal and never change it | actor.lawyer | bug | Normal | active |
| qa.access.intake-triage.ripple-owner-nobody-on-list-and-page | access | ripple | After routing points the request at nobody, the list row and the request header both read Unassigned | actor.lawyer | bug | Normal | active |
| qa.access.intake-triage.ripple-rule-pointer-when-none-fits | access | ripple | When no rule fits, what the request stores as its rule is the one the PM confirms | actor.lawyer | pm | Normal | active |
| qa.access.intake-triage.slow-network-confirmation-waits-for-the-server | access | slow-network | On a slow network the submit confirmation waits for the server's routing answer and never guesses an owner | actor.lawyer | bug | Normal | active |
| qa.access.intake-triage.clavia-routes-with-nobody-at-a-screen-r | access | who-may | Routing at submit is done by Clavia on the server, not by the requester's browser, and is recorded as Clavia | actor.clavia | bug | Privacy | active |
| qa.access.intake-triage.lawyer-has-no-reroute-on-the-header-r | access | who-may | A lawyer who is not a legal admin gets no menu on the request header's owner, so no re-route and no hand-pick | actor.lawyer | bug | Privacy | active |
| qa.access.intake-triage.legal-admin-has-no-check-again | access | who-may | A legal admin finds no Check what is missing in the menu and no Check again on the Overview tab | actor.legal-admin | bug | Normal | active |
| qa.access.intake-triage.legal-admin-has-no-reroute | access | who-may | A legal admin, who once could re-route, finds no re-route on the request menu or the assignee menu | actor.legal-admin | bug | Privacy | active |
| qa.api.intake-triage.hand-picked-owner-keeps-handling-and-due | api | after | An owner a legal admin picks by hand stands on re-read, with handling and due unchanged and no second routing line | actor.legal-admin | bug | Privacy | active |
| qa.api.intake-triage.reads-route-nothing-again | api | after | Reading a routed request three times leaves its owner, handling, due and routing line count as they were | actor.lawyer | bug | Normal | active |
| qa.api.intake-triage.no-date-asked-leaves-the-source-not-requester | api | empty-input | A submission that names no date stores a due date, and its due source is not the requester | actor.lawyer | pm | Normal | active |
| qa.api.intake-triage.missing-is-stored-in-the-workspace-labels | api | happy | An NDA that names its counterparty stores the workspace's own NDA labels as missing, and not the counterparty label | actor.lawyer | pm | Normal | active |
| qa.api.intake-triage.no-fit-is-stored-new-unassigned-for-a-lawyer | api | happy | A submission no rule fits is stored New, with no owner, handled by a lawyer, triaged, and the answer still names a rule | actor.requester | bug | Normal | active |
| qa.api.intake-triage.routing-line-is-stored-once-and-internal | api | history | The routing step writes exactly one routing line on the request's thread, marked internal | actor.lawyer | bug | Normal | active |
| qa.api.intake-triage.a-requester-cannot-send-their-own-route | api | not-allowed | A route the requester sends with the submit is ignored: no owner, rule name or handling of theirs is stored | actor.requester | bug | Privacy | active |
| qa.api.intake-triage.owner-nobody-on-record-and-unassigned-read | api | ripple | After routing points a request at nobody, its record is empty of an owner and the Unassigned view's read returns it | actor.lawyer | bug | Normal | active |
| qa.api.intake-triage.rule-pointer-when-none-fits-matches-the-answer | api | ripple | When no rule fits, the rule name stored on the request is the one the answer gave, and one of the three the book names | actor.lawyer | pm | Normal | active |
| qa.api.intake-triage.two-at-once-each-routed-once | api | same-time | Two requesters submitting at the same moment each get exactly one routing line | actor.requester | bug | Normal | active |
| qa.api.intake-triage.requester-activity-read-holds-no-internal-routing-line | api | who-may | The requester's own activity read does not hand them the internal routing line | actor.requester | pm | Privacy | active |
| qa.api.intake-triage.routing-line-is-recorded-as-clavia | api | who-may | The routing line of a requester's submission is recorded as Clavia, never as the requester | actor.requester | bug | Privacy | active |
| qa.flow.intake-triage.hand-picked-owner-stands-after-reload | flow | after | An owner a legal admin picks by hand stands after a reload, with handling and due unchanged, and the Assign line shown | actor.legal-admin | bug | Privacy | active |
| qa.flow.intake-triage.no-fit-confirmation-says-it-waits-in-unassigned | flow | after | The confirmation after a submission no rule fits says it waits in Unassigned | actor.lawyer | bug | Normal | retired |
| qa.flow.intake-triage.no-date-asked-takes-the-fallback-days | flow | empty-input | A submission that names no date gets the fallback's working days, and the due source is not the requester | actor.lawyer | pm | Normal | active |
| qa.flow.intake-triage.fallback-leaves-it-new-unassigned-three-days | flow | happy | With the rules off, a requester's submission arrives New, Unassigned, handled by a lawyer, due in three working days | actor.lawyer | bug | Normal | active |
| qa.flow.intake-triage.legal-raised-request-is-not-routed | flow | happy | A request the lawyer raises is theirs at once, with no rule name, no handling and no due date from routing | actor.lawyer | bug | Privacy | retired |
| qa.flow.intake-triage.missing-labels-in-workspace-words | flow | happy | Each missing detail is stored in the label the workspace wrote for the type, letter for letter | actor.lawyer | pm | Normal | active |
| qa.flow.intake-triage.routed-confirmation-names-the-owner | flow | happy | When a rule fits, the confirmation names the person it went to and the list shows them | actor.lawyer | bug | Privacy | retired |
| qa.flow.intake-triage.routing-line-kept-off-the-timeline | flow | history | The routing step's line is stored on the request and not shown on its Activity tab | actor.lawyer | bug | Normal | active |
| qa.flow.intake-triage.two-submissions-at-once-each-routed-once | flow | same-time | Two requesters submitting at the same moment get two numbers and one routing outcome each | actor.lawyer | bug | Normal | active |
| qa.ui.intake-triage.routed-by-after-the-rule-is-gone | ui | deleted-item | After its routing rule is deleted, the request's Routed by still reads the name it was routed by | actor.lawyer | pm | Normal | active |
| qa.ui.intake-triage.suggested-owner-off-the-legal-side-is-not-offered | ui | deleted-item | A rule owner who is not on the legal side is neither offered nor suggested | actor.legal-admin | bug | Privacy | active |
| qa.ui.intake-triage.due-source-row-absent-when-unrecorded | ui | empty | With no due source stored, the Details tab draws no Where the date came from row and the header's Due hint says it is not recorded | actor.lawyer | pm | Normal | active |
| qa.ui.intake-triage.suggested-mark-when-rules-cannot-be-read | ui | error | When the routing rules cannot be read, the assignee menu still offers the legal people, with no Suggested mark | actor.legal-admin | pm | Normal | active |
| qa.ui.intake-triage.routed-by-long-rule-name | ui | long-content | A 200-character rule name in Routed by wraps inside the Details card | actor.lawyer | pm | Normal | active |
| qa.ui.intake-triage.assignee-menu-has-no-reroute | ui | normal | The list's assignee menu lists legal people and Remove assignee, never Run the routing rules again | actor.legal-admin | bug | Normal | active |
| qa.ui.intake-triage.assignee-menu-suggests-the-rule-owner | ui | normal | While nobody has a request, the owner its routing rule names is marked Suggested in the assignee menu | actor.legal-admin | bug | Privacy | active |
| qa.ui.intake-triage.details-handled-by-a-lawyer | ui | normal | A request no rule fitted shows Handled by A lawyer on the Details tab | actor.lawyer | bug | Normal | active |
| qa.ui.intake-triage.no-intake-settings-cog | ui | normal | The Intake list has no Intake settings cog beside New Request | actor.lawyer | bug | Normal | active |
| qa.ui.intake-triage.overview-has-no-what-legal-still-needs | ui | normal | The Overview tab has no What legal still needs block and no Check again button | actor.lawyer | bug | Normal | active |
| qa.ui.intake-triage.request-menu-has-no-reroute-or-check | ui | normal | The request page's More actions menu offers neither Run the routing rules again nor Check what is missing | actor.lawyer | bug | Normal | active |
| qa.ui.intake-triage.ai-summary-needed-point | ui | words | What a request still lacks is shown as the AI summary's Needed point | actor.lawyer | bug | Normal | active |
| qa.ui.intake-triage.routed-by-cell | ui | words | The Details tab's Routed by row names the rule that routed the request | actor.lawyer | pm | Normal | active |
| qa.ui.intake-triage.unassigned-words-in-the-owner-cell | ui | words | A request no rule fitted reads Unassigned in its owner cell, and a lawyer gets no menu on it | actor.lawyer | bug | Normal | active |
| qa.ui.intake-triage.where-the-date-came-from-words | ui | words | A due date the requester asked for says so on the Details tab | actor.lawyer | pm | Normal | active |

## Work a request (`feat.intake-work`, part-4-requests)

118 cases: ui 17, flow 25, access 21, api 55.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.intake-work.back-from-ask-screen | access | back | Browser back from the ask screen returns to the request page | actor.lawyer | pm | Normal | active |
| qa.access.intake-work.old-signatures-link | access | deep-link | An old link with ?tab=sign opens the Documents tab | actor.lawyer | bug | Normal | active |
| qa.access.intake-work.unknown-key-link | access | deep-link | A link to a number no request carries shows Request not found and Back to Intake leads to the list | actor.lawyer | bug | Normal | active |
| qa.access.intake-work.very-long-note | access | large-input | A 20,000-character note is either posted whole or refused in words | actor.lawyer | pm | Normal | active |
| qa.access.intake-work.offline-status-move | access | offline | A status move with the network dropped says it failed and leaves the status as it was | actor.lawyer | pm | Normal | active |
| qa.access.intake-work.cancel-takes-requester-out-of-wait | access | part-way | A request waiting on the requester, once cancelled, no longer asks the requester for anything in their view | actor.lawyer | bug | Part-way | active |
| qa.access.intake-work.requester-typing-when-signed | access | part-way | A requester half-way through an answer when legal moves the request to Signed: does Send Answer still save? | actor.requester | pm | Part-way | active |
| qa.access.intake-work.reload-keeps-note-and-status | access | reload | After a note and a status move, a reload shows both and an empty box | actor.lawyer | bug | Normal | active |
| qa.access.intake-work.note-copies-author-r | access | ripple | A note's line keeps its own copy of the author's name and email | actor.lawyer | bug | Normal | active |
| qa.access.intake-work.note-touches-only-last-active-r | access | ripple | Posting a note moves the request's last-active moment and changes nothing else on the request | actor.lawyer | bug | Normal | active |
| qa.access.intake-work.stakeholder-in-following-view | access | ripple | Adding a lawyer to the deal team puts the request in their Following view | actor.legal-admin | bug | Privacy | active |
| qa.access.intake-work.status-line-copies-mover-r | access | ripple | A status move's line keeps its own copy of the mover's handle and display name | actor.lawyer | bug | Normal | active |
| qa.access.intake-work.second-tab-sees-note | access | second-tab | A note posted in one tab shows in a second open tab of the same request | actor.lawyer | pm | Normal | active |
| qa.access.intake-work.slow-post-one-row | access | slow-network | On a slow network the composer goes dead while posting, so one press is one line | actor.lawyer | bug | Normal | active |
| qa.access.intake-work.admin-not-on-request-posts-r | access | who-may | A legal admin who is not on the request may post a note on it | actor.legal-admin | bug | Privacy | active |
| qa.access.intake-work.admin-renames-version-r | access | who-may | A legal admin renames a version from the document row's Rename, and only that version's name changes | actor.legal-admin | bug | Normal | active |
| qa.access.intake-work.assignee-gets-status-not-assign | access | who-may | The assignee lawyer may move the status but gets no assignee picker | actor.lawyer | bug | Privacy | retired |
| qa.access.intake-work.assignee-may-delete-own | access | who-may | The assignee lawyer is offered Delete Request on the request assigned to them | actor.lawyer | bug | One-way door | active |
| qa.access.intake-work.deal-team-lawyer-adds-r | access | who-may | A lawyer on the deal team who does not have the request may add a stakeholder | actor.lawyer | bug | Privacy | active |
| qa.access.intake-work.stranger-may-not-post | access | who-may | A signed-in person with no part in a request is refused a line on it | actor.requester | bug | Privacy | retired |
| qa.access.intake-work.stranger-reads-nothing | access | who-may | A lawyer with no part in a request opens its address and is told nothing about it | actor.lawyer | bug | Privacy | active |
| qa.api.intake-work.a-deleted-number-is-not-given-again | api | after | After a request is deleted, the next request is given a different number | actor.legal-admin | bug | One-way door | active |
| qa.api.intake-work.removal-takes-the-request-away | api | after | A requester taken off the deal team can no longer read the request | actor.requester-2 | bug | Privacy | active |
| qa.api.intake-work.signed-is-the-end | api | after | Once a request is Signed, a move to Cancelled is refused by name and the status stays | actor.legal-admin | bug | Normal | active |
| qa.api.intake-work.bad-version-number-is-refused | api | bad-input | Renaming a version number the document does not have is refused with no version <n> | actor.lawyer | bug | Normal | active |
| qa.api.intake-work.removing-someone-not-on-the-team-is-refused | api | bad-input | Taking off somebody who is not on the deal team is refused and writes nothing | actor.lawyer | bug | Normal | active |
| qa.api.intake-work.same-status-is-refused | api | bad-input | A move to the status the request already holds is refused, writes nothing and answers with the request | actor.lawyer | bug | Normal | active |
| qa.api.intake-work.side-needs-the-waiting-status | api | bad-input | Naming a side to wait on for a request that is not Waiting is refused and nothing is stored | actor.lawyer | bug | Part-way | active |
| qa.api.intake-work.unknown-field-is-refused | api | bad-input | A field name the run does not know is refused and nothing is written | actor.lawyer | bug | Normal | active |
| qa.api.intake-work.unknown-kind-lands-as-a-note | api | bad-input | A post with a kind the run does not know is stored as an internal note, not refused and not shown to the requester | actor.lawyer | bug | Privacy | active |
| qa.api.intake-work.unknown-status-is-refused | api | bad-input | A status value the run does not know is refused and nothing is written | actor.lawyer | bug | Normal | active |
| qa.api.intake-work.empty-note-is-refused | api | empty-input | A post with no words is refused, writes no line and leaves the last-active moment alone | actor.lawyer | bug | Normal | active |
| qa.api.intake-work.empty-version-name-is-refused | api | empty-input | Renaming a version to an empty name is refused and the versions are unchanged | actor.lawyer | bug | Normal | active |
| qa.api.intake-work.assignee-moves-new-to-drafting-one-line | api | happy | The assignee's move from New to Drafting stores drafting and writes exactly one status line | actor.lawyer | bug | Normal | active |
| qa.api.intake-work.lawyer-posts-an-internal-note | api | happy | The assignee's note is stored once, as an internal note under their name | actor.lawyer | bug | Normal | active |
| qa.api.intake-work.mention-after-add-names-the-new-member | api | happy | After a lawyer adds a colleague to the deal team, a note naming them stores the mention and the colleague is on the team once | actor.lawyer | bug | Privacy | active |
| qa.api.intake-work.requester-answers-legals-message | api | happy | The person who asked answers legal's message to them under that line, and the answer is stored on the request | actor.requester | bug | Normal | active |
| qa.api.intake-work.leaving-waiting-writes-two-lines | api | history | Moving a request from Waiting to Drafting writes the move and a second line letting the requester go | actor.lawyer | bug | Part-way | active |
| qa.api.intake-work.note-on-a-deleted-request-is-refused | api | linked-gone | A note on a request that was deleted is refused and writes nothing | actor.legal-admin | bug | Normal | active |
| qa.api.intake-work.legal-admin-who-is-neither-may-not-remove | api | not-allowed | A legal admin who is neither the assignee nor the requester is refused a removal from the deal team | actor.legal-admin | bug | Privacy | active |
| qa.api.intake-work.member-who-is-not-assignee-may-not-remove | api | not-allowed | A lawyer on the deal team who is not the assignee is refused a removal, and the team is unchanged | actor.lawyer | bug | Privacy | active |
| qa.api.intake-work.refused-move-still-answers-with-the-request | api | not-allowed | A move refused for who may make it still answers with the request as it stands | actor.lawyer-2 | bug | Normal | active |
| qa.api.intake-work.requester-may-not-delete-a-document | api | not-allowed | The person who asked is refused a document delete with Only legal can delete a document. and the document stays | actor.requester | bug | One-way door | active |
| qa.api.intake-work.requester-read-holds-no-internal-note | api | not-allowed | An internal note that names nobody does not come back in the requester's own activity read | actor.requester | bug | Privacy | active |
| qa.api.intake-work.requester-renames-a-version | api | not-allowed | A requester on the request who renames a version by hand is refused (today the run tests nobody) | actor.requester | pm | Privacy | active |
| qa.api.intake-work.requester-who-asked-may-not-move-status | api | not-allowed | The person who asked is refused a status move on their own request, and nothing is written | actor.requester | bug | Normal | active |
| qa.api.intake-work.stranger-may-not-add | api | not-allowed | A person with no part in the request is refused an add to its deal team, and nothing is written | actor.requester-2 | bug | Privacy | active |
| qa.api.intake-work.stranger-may-not-post | api | not-allowed | A signed-in person with no part in a request is refused a line on it, and nothing is written | actor.requester | bug | Privacy | active |
| qa.api.intake-work.writer-may-not-answer-own-line | api | not-allowed | The lawyer who wrote a line naming the requester is refused an answer under it, and nothing is written | actor.lawyer | bug | Normal | active |
| qa.api.intake-work.move-on-a-deleted-request-is-refused | api | not-found | A status move on a request that was deleted is refused in words and brings nothing back | actor.legal-admin | bug | Normal | active |
| qa.api.intake-work.rename-of-a-missing-document-is-refused | api | not-found | Renaming a version of a document id no row holds is refused with no such document | actor.lawyer | bug | Normal | active |
| qa.api.intake-work.added-member-finds-it-under-following | api | ripple | A lawyer added to the deal team of a request assigned to someone else finds it with the Following view's read | actor.lawyer | bug | Privacy | active |
| qa.api.intake-work.assigning-a-non-legal-user-is-refused | api | ripple | Giving a request to a user who holds no Legal access role is refused and nothing is written | actor.legal-admin | bug | Privacy | active |
| qa.api.intake-work.cancel-from-waiting-lets-the-requester-go | api | ripple | Cancelling a request that waits on the requester stores cancelled, clears the side waited on and writes two lines | actor.lawyer | bug | Part-way | active |
| qa.api.intake-work.leaving-waiting-lets-legal-go | api | ripple | A request waiting on legal that moves on clears the side and says legal is no longer waited on | actor.lawyer | bug | Part-way | active |
| qa.api.intake-work.leaving-waiting-lets-the-counterparty-go | api | ripple | A request waiting on the counterparty that moves on clears the side and says the other side is no longer waited on | actor.lawyer | bug | Part-way | active |
| qa.api.intake-work.legal-admin-deletes-request-with-everything | api | ripple | A legal admin's delete takes the request, its thread and its documents with their versions | actor.legal-admin | bug | One-way door | active |
| qa.api.intake-work.note-copies-its-author | api | ripple | The note's line stores the signed-in lawyer's id and their own copy of the lawyer's name | actor.lawyer | bug | Normal | active |
| qa.api.intake-work.note-keeps-the-document-key-it-is-given | api | ripple | A note sent about a document version keeps only the document's key and version number on its line | actor.lawyer | bug | Normal | active |
| qa.api.intake-work.note-touches-only-the-last-active-moment | api | ripple | A note moves the request's last-active moment to the line's own instant and changes nothing else on the request | actor.lawyer | bug | Normal | active |
| qa.api.intake-work.removing-the-assignee-unassigns | api | ripple | Taking the assignee off the deal team clears the request's assignee | actor.lawyer | bug | Normal | active |
| qa.api.intake-work.status-line-copies-the-mover | api | ripple | The status line names the person who moved it, by handle and display name, as the platform gives them | actor.lawyer | bug | Normal | active |
| qa.api.intake-work.stale-move-is-refused-and-names-the-status | api | same-time | A move sent with an expected status that has since changed is refused, naming the status it is now, and writes nothing | actor.legal-admin | bug | Normal | active |
| qa.api.intake-work.two-notes-at-once-both-land | api | same-time | Two notes sent at the same moment by two legal users are both stored, each once | actor.lawyer | bug | Normal | active |
| qa.api.intake-work.very-long-note-is-kept-whole | api | too-many | A 20,000-character note is stored whole, or refused in words; never cut | actor.lawyer | pm | Normal | active |
| qa.api.intake-work.assignee-deletes-own-request | api | who-may | The lawyer a request is assigned to deletes it | actor.lawyer | bug | One-way door | active |
| qa.api.intake-work.deal-team-member-adds-a-person | api | who-may | A lawyer on the deal team (not the assignee) adds a second person: one entry, one line, assignee unchanged | actor.lawyer | bug | Privacy | active |
| qa.api.intake-work.deal-team-member-may-post | api | who-may | A requester the assignee put on the deal team may post on the request | actor.requester-2 | bug | Privacy | active |
| qa.api.intake-work.lawyer-deletes-a-document | api | who-may | A lawyer deletes a document: its row with every version goes and one line reads deleted <title> | actor.lawyer | bug | Normal | active |
| qa.api.intake-work.lawyer-renames-a-version | api | who-may | A lawyer renames v1 of a document on a request and the new name is stored | actor.lawyer | bug | Normal | active |
| qa.api.intake-work.legal-admin-assigns-the-lawyer | api | who-may | A legal admin gives a request to a lawyer: the handle and name are stored and one assign line is written | actor.legal-admin | bug | Normal | active |
| qa.api.intake-work.legal-admin-deletes-a-document | api | who-may | A legal admin deletes a document on a request and it leaves the list | actor.legal-admin | bug | Normal | active |
| qa.api.intake-work.legal-admin-moves-a-request-not-theirs | api | who-may | A legal admin who is not the assignee moves the status, and the line is written as the admin | actor.legal-admin | bug | Normal | active |
| qa.api.intake-work.legal-admin-posts-on-a-request-not-theirs | api | who-may | A legal admin not on the request posts a note, stored as internal and under the admin's own id | actor.legal-admin | bug | Privacy | active |
| qa.api.intake-work.legal-admin-renames-version-two | api | who-may | A legal admin renames v2 of a document: the list keeps its length, only v2's name changes, and one line names old and new | actor.legal-admin | bug | Normal | active |
| qa.api.intake-work.requester-who-asked-replies | api | who-may | The person who asked posts on their own request, and the line is a reply the requester side can read | actor.requester | bug | Normal | active |
| qa.flow.intake-work.delete-dialog-cancel-keeps-it | flow | after | Cancel on Delete <key>? deletes nothing and the request stays everywhere | actor.legal-admin | bug | One-way door | active |
| qa.flow.intake-work.list-and-page-agree | flow | after | A move made on the list row reads the same on the request page and its timeline | actor.lawyer | bug | Normal | active |
| qa.flow.intake-work.requester-answer-on-legal-timeline | flow | after | The requester's answer from their own view lands on legal's Activity timeline | actor.requester | bug | Normal | active |
| qa.flow.intake-work.mention-outside-deal-team-cancel | flow | bad-input | Naming someone outside the deal team asks Add to the deal team?, and Cancel posts nothing | actor.lawyer | bug | Privacy | active |
| qa.flow.intake-work.ask-box-empty-enter | flow | empty-input | Enter in an empty Ask about box goes nowhere | actor.lawyer | pm | Normal | active |
| qa.flow.intake-work.empty-note-not-sent | flow | empty-input | An empty or spaces-only note cannot be sent and writes nothing | actor.lawyer | bug | Normal | active |
| qa.flow.intake-work.rename-version-empty-and-same | flow | empty-input | Rename v<n>: Rename is off with an empty name, and the same name writes nothing | actor.lawyer | bug | Normal | active |
| qa.flow.intake-work.add-then-post-add-fails | flow | half-way | When the deal-team add fails in Add and post, nothing is posted and the words stay | actor.lawyer | bug | Normal | active |
| qa.flow.intake-work.cancel-with-envelope-asks-first | flow | half-way | Cancelling with a signature request out asks first, and Keep it open changes nothing | actor.lawyer | bug | One-way door | active |
| qa.flow.intake-work.ask-clavia-goes-to-ask-screen | flow | happy | Ask about <key> carries the question to this request's own ask screen, not the master chat | actor.lawyer | bug | Normal | active |
| qa.flow.intake-work.cancel-from-waiting-lets-the-wait-go | flow | happy | Cancelling a Waiting request stores Cancelled, lets the waiting side go and writes both lines | actor.lawyer | bug | Part-way | active |
| qa.flow.intake-work.delete-request-gone-everywhere | flow | happy | Delete Request takes the request off the list, and its message offers no Undo | actor.legal-admin | bug | One-way door | active |
| qa.flow.intake-work.mention-outside-add-and-post | flow | happy | Add and post puts the person on the deal team first, then posts the note naming them | actor.lawyer | bug | Privacy | active |
| qa.flow.intake-work.move-back-asks-first | flow | happy | A move back asks Move <key> back to New? and Move it back writes it | actor.lawyer | bug | Normal | active |
| qa.flow.intake-work.move-status-from-header | flow | happy | The assignee moves New to Drafting from the header and the move is written on the thread | actor.lawyer | bug | Normal | active |
| qa.flow.intake-work.post-a-note | flow | happy | A note from the Activity box is posted once, drawn at the end of the thread and on the Overview | actor.lawyer | bug | Normal | active |
| qa.flow.intake-work.summary-never-asks-for-what-is-given | flow | happy | The overview's Needed point never asks for something the request already carries | actor.lawyer | bug | Normal | active |
| qa.flow.intake-work.leaving-waiting-two-lines | flow | history | Leaving Waiting for Drafting writes two lines: the move and the side let go | actor.lawyer | bug | Part-way | active |
| qa.flow.intake-work.move-back-cancel-writes-nothing | flow | history | Cancel on the move-back question writes no line and keeps the status | actor.lawyer | bug | Normal | active |
| qa.flow.intake-work.note-on-a-deleted-request | flow | linked-gone | Posting a note on a request deleted in another tab is refused and nothing comes back | actor.legal-admin | bug | Normal | active |
| qa.flow.intake-work.remove-stakeholder-not-assignee-greyed | flow | not-allowed | A lawyer who does not have the request sees Remove greyed on a deal-team row, with the reason | actor.lawyer | bug | Privacy | active |
| qa.flow.intake-work.signed-is-the-end | flow | not-allowed | On a Signed request the status button opens no menu and says why | actor.legal-admin | bug | Normal | retired |
| qa.flow.intake-work.move-on-a-gone-request | flow | not-found | A status move on a request deleted in another tab is refused in words and writes nothing | actor.legal-admin | bug | Normal | active |
| qa.flow.intake-work.two-tabs-stale-move-on-page | flow | same-time | From the request page, a move against a status that changed in another tab is refused and names the status now | actor.legal-admin | bug | Normal | active |
| qa.flow.intake-work.earlier-activity-pages | flow | too-many | A long thread starts at its newest page and Show earlier activity brings in the page before | actor.lawyer | bug | Normal | active |
| qa.ui.intake-work.deleted-request-address | ui | deleted-item | The address of a request that was deleted reads Request not found with Back to Intake | actor.legal-admin | bug | Normal | active |
| qa.ui.intake-work.empty-new-request | ui | empty | A brand-new request with no document and no line shows worded empty states, never a blank tab | actor.lawyer | pm | Normal | active |
| qa.ui.intake-work.activity-read-fails-rest-draws | ui | error | When only the activity read fails, the Activity tab says so and the rest of the page still draws | actor.lawyer | bug | Normal | active |
| qa.ui.intake-work.request-read-fails | ui | error | A failed request read shows an error page with Back to Intake, not a blank or a not-found | actor.lawyer | bug | Normal | active |
| qa.ui.intake-work.ask-box-keyboard | ui | keyboard | The Ask about box: Shift+Enter adds a line and the box grows, Enter goes to the request's ask screen | actor.lawyer | bug | Normal | active |
| qa.ui.intake-work.composer-enter-and-shift-enter | ui | keyboard | In the Activity composer Enter posts and Shift+Enter adds a line | actor.lawyer | pm | Normal | active |
| qa.ui.intake-work.loader-then-pieces | ui | loading | The request page shows one centred loader until the request is read, then a loading line per piece | actor.lawyer | bug | Normal | active |
| qa.ui.intake-work.summary-working-card | ui | loading | While Clavia's first summary read runs, the AI Summary block shows the working card | actor.lawyer | bug | Normal | active |
| qa.ui.intake-work.long-title-and-long-note | ui | long-content | A 200-character title and a 2,000-character note wrap inside the page with no horizontal scroll | actor.lawyer | pm | Normal | active |
| qa.ui.intake-work.narrow-1024-768 | ui | narrow | At 1024 and 768 px wide the request page keeps its header, tabs and composer usable | actor.lawyer | pm | Normal | active |
| qa.ui.intake-work.header-and-five-tabs | ui | normal | The request page draws its header and the five tabs the feature names | actor.lawyer | bug | Normal | active |
| qa.ui.intake-work.overview-summary-and-recent | ui | normal | The Overview tab shows the AI Summary, Recent Documents and Recent Activity with their View all links | actor.lawyer | bug | Normal | active |
| qa.ui.intake-work.list-status-move-redraws-row | ui | transition | Moving a status from a list row redraws that row and says where it went, with no reload | actor.lawyer | bug | Normal | active |
| qa.ui.intake-work.tab-switch-no-jump | ui | transition | Switching tabs keeps the header still and draws the new tab once | actor.lawyer | pm | Normal | active |
| qa.ui.intake-work.composer-ask-and-menu-words | ui | words | The composer, the ask box and the request menu use the book's words | actor.lawyer | bug | Normal | active |
| qa.ui.intake-work.copy-link-toast | ui | words | Copy Link writes the page address and says Link copied | actor.lawyer | bug | Normal | active |
| qa.ui.intake-work.status-menu-seven-words | ui | words | The status menu offers the store's seven statuses by their own words, in order | actor.lawyer | bug | Normal | active |

## Screens no feature names: part-4-requests (`feat.part-4-requests-screens`, part-4-requests)

11 cases: ui 7, flow 0, access 4, api 0.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.part-4-requests-screens.deep-link-open-request-lands-on-this-document | access | deep-link | Open RQ-n goes to /intake/RQ-n?doc=<id> with the panel's own document on show, even when another document is listed first | actor.lawyer | bug | Normal | active |
| qa.access.part-4-requests-screens.reload-reopens-the-newest-proposal | access | reload | A reload of a chat with the panel open opens the panel again on the newest proposal's document; whether it should is the PM's | actor.lawyer | pm | Normal | active |
| qa.access.part-4-requests-screens.who-may-legal-admin-from-ask-chat-r | access | who-may | A legal admin who is not the assignee asks in the request page's Ask chat and the panel opens with all six header controls, Email with Outlook included | actor.legal-admin | bug | One-way door | active |
| qa.access.part-4-requests-screens.who-may-requester-asking-opens-no-panel | access | who-may | A requester who asks Clavia to change the request's document is told only the legal team edits it, and no panel opens | actor.requester | bug | One-way door | active |
| qa.ui.part-4-requests-screens.deleted-item-gone-document-opens-no-panel | ui | deleted-item | A chat reopened after its proposed-into document was deleted opens no panel at all, not a 'no longer on the request' box | actor.lawyer | bug | Normal | active |
| qa.ui.part-4-requests-screens.error-could-not-be-loaded | ui | error | A failed request or documents read says 'This document could not be loaded' with the reason, inside the panel | actor.lawyer | bug | Normal | active |
| qa.ui.part-4-requests-screens.keyboard-escape-does-nothing | ui | keyboard | Escape does nothing to the panel, beside the chat or full screen: only Close closes it | actor.lawyer | bug | Normal | active |
| qa.ui.part-4-requests-screens.loading-opening-line | ui | loading | While the request and its documents are read, the panel says 'Opening…' and draws nothing of the document | actor.lawyer | bug | Normal | active |
| qa.ui.part-4-requests-screens.narrow-1024-and-768 | ui | narrow | At 1024 px the panel sits beside the chat; at 768 px it takes the whole main area, and its header controls stay whole at both | actor.lawyer | bug | Normal | active |
| qa.ui.part-4-requests-screens.transition-second-proposal-updates-in-place | ui | transition | A second proposal in the same chat keeps the Word file on show under 'Updating to the latest edits…' until the new file is drawn, with no blank frame | actor.lawyer | bug | Normal | active |
| qa.ui.part-4-requests-screens.words-header-labels | ui | words | The panel's header reads the book's words: the version v2, Download, Email with Outlook, Open in Word, Open RQ-n, Full screen and Close | actor.lawyer | bug | Normal | active |

## Playbook and Ask Clavia beside a request's document (`feat.request-doc-playbook-ask`, part-4-requests)

46 cases: ui 11, flow 4, access 8, api 23.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.request-doc-playbook-ask.apply-offline-leaves-card-open | access | offline | An Apply sent with the network down leaves the card open with a reason, and the Apply menu comes back | actor.lawyer | bug | Normal | active |
| qa.access.request-doc-playbook-ask.reload-while-a-run-goes | access | reload | A reload while a run goes starts the pane clean, and what the run stores is recorded | actor.lawyer | pm | Normal | active |
| qa.access.request-doc-playbook-ask.apply-keeps-the-versions-r | access | ripple | After an Apply the document's version switcher still lists v1 and v2 only, and v2 shows the applied words | actor.lawyer | bug | Normal | active |
| qa.access.request-doc-playbook-ask.rerun-keeps-the-contract-link-r | access | ripple | A run and a Re-run by the same lawyer leave the document's contract link as it was and keep one run contract | actor.lawyer | bug | Normal | active |
| qa.access.request-doc-playbook-ask.undo-keeps-the-versions-r | access | ripple | After an Undo the document's version switcher still lists v1 and v2 only, and v2 no longer shows the applied words | actor.lawyer | bug | Normal | active |
| qa.access.request-doc-playbook-ask.ask-chat-in-a-second-tab | access | second-tab | A chat had in one browser tab reopens in the same document's Ask Clavia tab in a second browser tab | actor.lawyer | bug | Normal | active |
| qa.access.request-doc-playbook-ask.run-on-slow-network | access | slow-network | On slow 3G the run's foot note counts up and never past the total, and Run stays off until it ends | actor.lawyer | bug | Normal | active |
| qa.access.request-doc-playbook-ask.legal-admin-edits-with-ai-r | access | who-may | A legal admin may use Edit with AI on a card: the card gets new wording and the document is not touched | actor.legal-admin | bug | Privacy | active |
| qa.api.request-doc-playbook-ask.a-lawyer-applies-as-a-tracked-change | api | happy | A lawyer's apply as a tracked change, sent as the pane writes it, lands in the clause as their tracked change | actor.lawyer | bug | Normal | active |
| qa.api.request-doc-playbook-ask.a-lawyer-applies-without-tracking | api | happy | A lawyer's apply without tracking writes the new words into the clause at a higher revision, with no new version | actor.lawyer | bug | Normal | active |
| qa.api.request-doc-playbook-ask.a-lawyer-undoes-an-apply | api | happy | A lawyer's undo puts the clause back exactly as it was, at a higher revision, with no new version | actor.lawyer | bug | Normal | active |
| qa.api.request-doc-playbook-ask.a-lawyers-run-is-stored-on-the-request | api | happy | A lawyer's run on a request document stores one contract naming the document and v1, with clause rows, and writes no Activity line | actor.lawyer | bug | Normal | active |
| qa.api.request-doc-playbook-ask.an-apply-writes-one-activity-line-without-clause-words | api | history | After an apply, the edit record writes one Activity line naming the lawyer and holding none of the clause's words | actor.lawyer | bug | Privacy | active |
| qa.api.request-doc-playbook-ask.an-undo-writes-one-activity-line | api | history | After an undo, the edit record writes one Activity line naming the lawyer and holding none of the clause's words | actor.lawyer | bug | Privacy | active |
| qa.api.request-doc-playbook-ask.a-document-delete-takes-its-runs | api | linked-gone | Deleting a request document deletes its runs' contract and review clause rows | actor.lawyer | bug | One-way door | active |
| qa.api.request-doc-playbook-ask.a-run-on-a-playbook-archived-after-the-pick | api | linked-gone | A run on a playbook archived after it was picked stores no contract, and the answer says why | actor.lawyer | pm | Normal | active |
| qa.api.request-doc-playbook-ask.a-person-off-the-request-may-not-apply | api | not-allowed | A non-legal person who is not on the request is refused a write into its document and the clause is untouched | actor.requester-2 | bug | Privacy | active |
| qa.api.request-doc-playbook-ask.a-person-off-the-request-may-not-run-a-playbook | api | not-allowed | A non-legal person who is not on the request is refused a run on its document and nothing is stored | actor.requester-2 | bug | One-way door | active |
| qa.api.request-doc-playbook-ask.the-requester-cannot-read-a-run | api | not-allowed | The requester's read of a lawyer's run on their request's document finds nothing | actor.requester | bug | Privacy | active |
| qa.api.request-doc-playbook-ask.the-requester-may-not-apply | api | not-allowed | The requester's own write of a suggestion into their request's document is refused and the clause is untouched | actor.requester | bug | Privacy | active |
| qa.api.request-doc-playbook-ask.the-requester-may-not-run-a-playbook | api | not-allowed | The requester's own call to run a playbook on their request's document is refused on the server and stores nothing | actor.requester | bug | One-way door | active |
| qa.api.request-doc-playbook-ask.the-requester-may-not-undo | api | not-allowed | The requester's write taking a lawyer's apply back out is refused and the applied words stay | actor.requester | bug | Privacy | active |
| qa.api.request-doc-playbook-ask.a-rerun-updates-the-same-contract | api | ripple | A second run by the same lawyer of the same playbook on the same document updates the same contract | actor.lawyer | bug | Normal | active |
| qa.api.request-doc-playbook-ask.a-double-apply-writes-once | api | same-time | Two identical applies sent at the same moment write the clause once | actor.lawyer | bug | Normal | active |
| qa.api.request-doc-playbook-ask.an-apply-on-a-changed-clause-is-refused | api | same-time | An apply on a clause another lawyer changed since it was read is refused by the paragraph guard and overwrites nothing | actor.lawyer | bug | Normal | active |
| qa.api.request-doc-playbook-ask.an-undo-after-the-words-changed-is-refused | api | same-time | An undo after another lawyer changed the applied words is refused by the paragraph guard and overwrites nothing | actor.lawyer | bug | Normal | active |
| qa.api.request-doc-playbook-ask.two-lawyers-runs-are-their-own | api | same-time | Two lawyers running the same playbook on the same document at once each get their own contract | actor.lawyer-2 | bug | Normal | active |
| qa.api.request-doc-playbook-ask.two-runs-at-once-keep-one-contract | api | same-time | Two runs of the same playbook by the same lawyer on the same document at the same moment keep one contract | actor.lawyer | bug | Normal | active |
| qa.api.request-doc-playbook-ask.a-legal-admin-applies | api | who-may | A legal admin's apply into a request document is accepted and the words are written | actor.legal-admin | bug | One-way door | active |
| qa.api.request-doc-playbook-ask.a-legal-admin-runs-a-playbook | api | who-may | A legal admin's run on a request document is accepted and stored as the legal admin's own contract | actor.legal-admin | bug | One-way door | active |
| qa.api.request-doc-playbook-ask.a-legal-admin-undoes-their-apply | api | who-may | A legal admin's undo of their own apply is accepted and the clause reads as before | actor.legal-admin | bug | One-way door | active |
| qa.flow.request-doc-playbook-ask.ask-send-off-when-empty | flow | empty-input | Send in the Ask Clavia tab is off while the composer is empty, and Enter in an empty composer sends nothing | actor.lawyer | bug | Normal | active |
| qa.flow.request-doc-playbook-ask.refined-wording-is-what-apply-writes | flow | happy | After Edit with AI, Apply writes the card's new wording, not the playbook's old one | actor.lawyer | bug | Normal | active |
| qa.flow.request-doc-playbook-ask.undo-writes-an-activity-line | flow | history | An Undo made after the apply's editing burst writes one Activity line naming the editor, with no clause words | actor.lawyer | bug | Normal | active |
| qa.flow.request-doc-playbook-ask.playbook-archived-between-pick-and-run | flow | linked-gone | A playbook archived after the lawyer picked it but before Run: the run is refused or runs with a reason the PM decides | actor.lawyer | pm | Normal | active |
| qa.ui.request-doc-playbook-ask.ask-tab-off-reason-words | ui | error | When the Ask Clavia tab is drawn off, its reason line is a line the book holds | actor.lawyer | pm | Normal | retired |
| qa.ui.request-doc-playbook-ask.ask-enter-sends | ui | keyboard | Enter in the Ask Clavia composer sends the question, as Send does | actor.lawyer | bug | Normal | active |
| qa.ui.request-doc-playbook-ask.ask-empty-chat-draws-at-once | ui | loading | A new Ask Clavia chat draws its greeting and composer at once, with no spinner | actor.lawyer | bug | Normal | active |
| qa.ui.request-doc-playbook-ask.playbook-loading-line | ui | loading | The Playbook tab says it is opening while its review screen loads, and does not flash for a quick load | actor.lawyer | pm | Normal | active |
| qa.ui.request-doc-playbook-ask.apply-menu-inside-pane-at-768 | ui | narrow | At 1024 and 768 wide the Apply menu opens whole and stays inside the side pane | actor.lawyer | bug | Normal | active |
| qa.ui.request-doc-playbook-ask.skill-card-inside-pane-at-768 | ui | narrow | At 768 wide the skill library's description card stays inside the pane and over the menu | actor.lawyer | bug | Normal | active |
| qa.ui.request-doc-playbook-ask.ask-tab-opens-for-legal | ui | transition | For a lawyer the Ask Clavia tab can be pressed and switches the pane to the chat | actor.lawyer | bug | Normal | active |
| qa.ui.request-doc-playbook-ask.risk-bar-part-toggles-filter | ui | transition | Pressing a risk bar part filters the list to that position, and pressing it again shows all clauses | actor.lawyer | bug | Normal | retired |
| qa.ui.request-doc-playbook-ask.ask-composer-words | ui | words | The Ask Clavia composer's placeholder reads 'Ask, or type / for skills' | actor.lawyer | bug | Normal | active |
| qa.ui.request-doc-playbook-ask.older-version-view-only-line | ui | words | With document editing off, an older version with no editable doc shows the code's own line, which the book does not name | actor.lawyer | pm | Normal | active |
| qa.ui.request-doc-playbook-ask.playbook-tab-words-and-order | ui | words | The side pane's tabs read Playbook, Ask Clavia, Comments, in that order, and the pre-run line is letter for letter | actor.lawyer | bug | Normal | active |

## Screens no feature names: part-6-vault (`feat.part-6-vault-screens`, part-6-vault)

25 cases: ui 14, flow 0, access 11, api 0.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.part-6-vault-screens.notice-not-again-after-status-and-back | access | back | After 'status' opens the list, the browser's Back returns to Intake with no notice; it shows once per batch | actor.lawyer | bug | Normal | active |
| qa.access.part-6-vault-screens.erase-warning-reload-or-back-saves-nothing | access | reload | A reload or the browser's Back while the erase warning is open saves nothing; the document keeps its End date and is not due | actor.lawyer | bug | One-way door | active |
| qa.access.part-6-vault-screens.notice-shown-then-reload-does-not-bring-it-back | access | reload | A reload of Intake while the notice shows does not bring the notice back | actor.lawyer | bug | Normal | active |
| qa.access.part-6-vault-screens.status-warning-reload-keeps-the-hand-set-status | access | reload | A reload while the status warning is open saves nothing and keeps the status set by hand | actor.lawyer | bug | Normal | active |
| qa.access.part-6-vault-screens.erase-warning-save-after-a-change-in-another-tab | access | second-tab | Save in an erase warning left open while the same document was changed in another tab is refused with its reason, and nothing is made due | actor.lawyer | bug | One-way door | active |
| qa.access.part-6-vault-screens.notice-in-a-second-tab | access | second-tab | With Intake open in a second tab when the batch ends, which tab shows the notice is not in the book | actor.lawyer | pm | Normal | active |
| qa.access.part-6-vault-screens.status-warning-confirm-after-status-changed-elsewhere | access | second-tab | Confirming a status warning left open while the Status was picked again in another tab is refused with its reason | actor.lawyer | bug | Normal | active |
| qa.access.part-6-vault-screens.status-warning-double-confirm-on-slow-network | access | slow-network | On a slow 3G network, two quick presses on the status warning's confirm save once and show one message | actor.lawyer | pm | Normal | active |
| qa.access.part-6-vault-screens.erase-warning-legal-admin-not-owner-r | access | who-may | A Legal Admin who does not own a document is an Editor of it, so her End date pick into the 7 years gets the erase warning, and Cancel saves nothing | actor.legal-admin | bug | One-way door | active |
| qa.access.part-6-vault-screens.erase-warning-viewer-never-reaches-it | access | who-may | A Viewer of a document sees End date and Status as plain words, so no edit and no erase warning can start from their page | actor.lawyer | bug | One-way door | active |
| qa.access.part-6-vault-screens.notice-not-shown-to-another-legal-user-r | access | who-may | A Legal Admin who did not start the batch sees no upload notice when a lawyer's batch ends; only the uploader does | actor.legal-admin | bug | Privacy | active |
| qa.ui.part-6-vault-screens.erase-warning-keys | ui | keyboard | In the erase warning focus starts on Cancel, Enter is no, and Escape closes it without leaving the details page or saving | actor.lawyer | bug | One-way door | active |
| qa.ui.part-6-vault-screens.status-warning-keys | ui | keyboard | Escape closes the status warning on the details page with the hand-set status kept | actor.lawyer | bug | Normal | active |
| qa.ui.part-6-vault-screens.erase-warning-long-document-name-r | ui | long-content | The erase warning for a document with a 140-character name keeps the whole name readable and both buttons inside the dialog | actor.lawyer | pm | Normal | active |
| qa.ui.part-6-vault-screens.erase-warning-at-1024-and-768 | ui | narrow | At 1024 and 768 wide the erase warning sits inside the window with its title, line, Cancel and Save whole | actor.lawyer | pm | Normal | active |
| qa.ui.part-6-vault-screens.notice-at-1024-and-768 | ui | narrow | At 1024 and 768 wide the upload notice stays in the top-right corner, inside the window, with its mark, words, link and × whole | actor.lawyer | bug | Normal | active |
| qa.ui.part-6-vault-screens.status-warning-at-1024-and-768 | ui | narrow | At 1024 and 768 wide the status warning sits inside the window with its line and both buttons whole | actor.lawyer | pm | Normal | active |
| qa.ui.part-6-vault-screens.erase-warning-normal-dialog-over-unchanged-page | ui | normal | The erase warning opens centred over the dimmed details page, Cancel first and Save second, with the page behind still showing the old End date | actor.lawyer | bug | One-way door | active |
| qa.ui.part-6-vault-screens.status-and-erase-warning-together | ui | normal | An End date pick on a hand-set document that would also make it due asks about both Status and the 24-hour erase before anything is saved | actor.lawyer | bug | One-way door | active |
| qa.ui.part-6-vault-screens.erase-warning-cancel-and-outside-click-close-clean | ui | transition | Cancel closes the erase warning with no save, no message and no flash of the new date; a click on the dimmed page saves nothing either | actor.lawyer | bug | One-way door | active |
| qa.ui.part-6-vault-screens.notice-covers-no-control-and-moves-nothing | ui | transition | When the notice appears on Intake it moves no row of the page and covers no control the person needs | actor.lawyer | pm | Normal | active |
| qa.ui.part-6-vault-screens.notice-status-on-the-list-keeps-the-search | ui | transition | On the Repository list with the card hidden, 'status' brings the finished card back in place; whether the search and filters stay is not in the book | actor.lawyer | pm | Normal | active |
| qa.ui.part-6-vault-screens.status-warning-cancel-puts-focus-back | ui | transition | Cancel on the status warning closes it with no message and puts focus back on the End date, with the calendar closed | actor.lawyer | bug | Normal | active |
| qa.ui.part-6-vault-screens.erase-warning-words | ui | words | The erase warning's title reads 'Erase this document in 24 hours?', its button 'Save', and its line names the document and the 24 hours | actor.lawyer | bug | One-way door | active |
| qa.ui.part-6-vault-screens.status-warning-words | ui | words | The status warning names Status and the hand-set value it clears; its title and button words are not in the book | actor.lawyer | pm | Normal | active |

## Add signed documents (`feat.repository-add`, part-6-vault)

82 cases: ui 33, flow 13, access 17, api 19.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.repository-add.browser-back-while-sending | access | back | Browser Back while chosen files are still being sent: whether the app warns is not in the book | actor.lawyer | pm | Normal | active |
| qa.access.repository-add.address-in-a-fresh-tab-shows-the-running-card | access | deep-link | Opening /repository by its address in a fresh tab while the batch runs shows the card at the step reached | actor.lawyer | bug | Normal | active |
| qa.access.repository-add.one-very-large-file | access | large-input | One 300 MB signed PDF is taken with no size limit and lands as one document | actor.lawyer | bug | Normal | active |
| qa.access.repository-add.offline-cancel | access | offline | Cancel pressed while the network is down: the card says the cancel did not go through and the batch is not shown as stopped | actor.lawyer | pm | Normal | active |
| qa.access.repository-add.role-removed-mid-batch | access | part-way | A lawyer whose Legal role is taken away while their batch runs: what happens to the batch is not in the book | actor.lawyer | pm | Part-way | active |
| qa.access.repository-add.reload-after-the-end-drops-the-failed | access | reload | A reload after the batch has ended drops the finished card, so its failed files can no longer be retried | actor.lawyer | pm | Normal | active |
| qa.access.repository-add.clavia-document-keeps-its-envelope | access | ripple | A Clavia document keeps its envelope's id, and the envelope and its request are not changed | actor.docusign-connect | bug | Normal | active |
| qa.access.repository-add.footer-retry-names-the-uploader-r | access | ripple | The footer's Retry makes a new import that names the uploader, and the file it adds is owned by them | actor.lawyer | bug | Normal | active |
| qa.access.repository-add.sharepoint-pick-names-the-picker-r | access | ripple | A SharePoint pick's import names the picker while it is checked, only they see it, and once Added it points at a document the check left as made | actor.lawyer | bug | Privacy | active |
| qa.access.repository-add.uploader-named-then-cleared | access | ripple | Each new import names its uploader while it is checked, and the name is cleared once it turns Added | actor.lawyer | bug | Privacy | active |
| qa.access.repository-add.second-tab-of-the-same-person | access | second-tab | With the list open in two tabs, an upload started in one: what the other tab's Upload and card show is not in the book | actor.lawyer | pm | Normal | active |
| qa.access.repository-add.slow-network-card-at-once | access | slow-network | On a slow 3G network the card still shows within 2 s of choosing and the batch ends with every file counted once | actor.lawyer | bug | Normal | active |
| qa.access.repository-add.colleague-sees-no-card-and-upload-on | access | who-may | While my batch runs, a colleague lawyer sees no card, no rows for my files, and their own Upload stays on | actor.lawyer | bug | Privacy | active |
| qa.access.repository-add.docusign-call-must-prove-itself | access | who-may | A call claiming an envelope is signed that does not pass DocuSign's check brings nothing in | actor.docusign-connect | bug | One-way door | active |
| qa.access.repository-add.legal-admin-may-upload-r | access | who-may | A Legal Admin may upload a signed file with Upload Files; it lands as a document they own, Source Device upload | actor.legal-admin | bug | One-way door | active |
| qa.access.repository-add.non-legal-sees-no-repository | access | who-may | A person on the Non-Legal side sees no Repository and no Upload, and /repository does not let them add | actor.requester | bug | One-way door | active |
| qa.access.repository-add.server-refuses-a-non-legal-import | access | who-may | An import call made by a Non-Legal person is refused at the server and makes no import | actor.requester | bug | One-way door | active |
| qa.api.repository-add.a-file-not-pdf-doc-or-docx-is-refused | api | bad-input | An upload of only a .txt file is refused with 'Choose PDF, DOC or DOCX files.' and makes no batch | actor.lawyer | bug | Normal | active |
| qa.api.repository-add.a-mixed-pick-keeps-only-the-pdf | api | bad-input | An upload of one .pdf and one .xlsx makes an import for the .pdf only | actor.lawyer | bug | Normal | active |
| qa.api.repository-add.an-upload-with-no-file-is-refused | api | empty-input | An upload call that names no file is refused and makes no batch | actor.lawyer | bug | Normal | active |
| qa.api.repository-add.cancel-keeps-nothing-of-the-batch | api | half-way | Cancel on a running batch answers 'Upload cancelled. Nothing was added.' and keeps no line; another person's cancel does nothing | actor.lawyer-junior | bug | Normal | active |
| qa.api.repository-add.a-lawyer-upload-makes-one-in-process-import | api | happy | A lawyer's upload of one file makes one In process import, Device upload, named after the file, in a batch of its own | actor.lawyer | bug | Normal | active |
| qa.api.repository-add.retry-all-runs-the-left-files-as-a-new-batch | api | happy | The footer's Retry sends every file left as one new batch and closes the batch it came from | actor.lawyer | bug | Normal | active |
| qa.api.repository-add.a-file-not-added-is-gone-once-the-card-closes | api | history | A file Not added as Could not be read leaves no line once its card is closed | actor.lawyer | bug | Privacy | active |
| qa.api.repository-add.a-junior-requester-may-not-upload | api | not-allowed | An upload call made by a junior requester (Non-Legal Junior) is refused at the server, with no batch | actor.requester-2 | bug | One-way door | active |
| qa.api.repository-add.a-requester-may-not-read-an-upload | api | not-allowed | A requester's read of upload progress is refused at the server | actor.requester | bug | Privacy | active |
| qa.api.repository-add.a-requester-may-not-retry | api | not-allowed | A requester's retry call is refused at the server | actor.requester | bug | One-way door | active |
| qa.api.repository-add.a-requester-may-not-upload | api | not-allowed | An upload call made by the requester (Non-Legal Senior) is refused at the server, with no batch | actor.requester | bug | One-way door | active |
| qa.api.repository-add.a-retry-while-the-batch-runs-is-refused | api | not-allowed | A retry sent while the batch is still In process is refused | actor.lawyer-2 | bug | Normal | active |
| qa.api.repository-add.another-lawyer-may-not-retry-my-file | api | not-allowed | A second lawyer's retry of a lawyer's unreadable file is refused, and the file stays retryable for its uploader | actor.lawyer-2 | bug | Privacy | active |
| qa.api.repository-add.only-the-uploader-reads-the-progress | api | ripple | A second lawyer and a legal admin read none of a lawyer's upload, and closing it from their side leaves it with its uploader | actor.lawyer-2 | bug | Privacy | active |
| qa.api.repository-add.two-people-upload-at-once-get-a-batch-each | api | same-time | Two lawyers upload in the same moment: each gets a batch of their own, and neither reads the other's | actor.lawyer | bug | Privacy | active |
| qa.api.repository-add.a-retry-is-a-new-import-and-is-sent-once | api | too-many | A file Not added as unreadable may be sent again once, as a new import; a second retry is refused | actor.lawyer | bug | Normal | active |
| qa.api.repository-add.a-second-upload-while-one-runs-is-refused | api | too-many | While a batch is In process, a second upload by the same person is refused and names the running batch; a later part of the same pick joins it | actor.legal-admin | bug | Normal | active |
| qa.api.repository-add.a-junior-lawyer-may-upload | api | who-may | A junior lawyer, on the Legal side at the lowest level, may upload: the call is taken and the import is theirs | actor.lawyer-junior | bug | One-way door | active |
| qa.api.repository-add.a-legal-admin-may-upload | api | who-may | A legal admin's upload call is taken: one import named after the file, from Device upload, on the admin's own batch | actor.legal-admin | bug | One-way door | active |
| qa.flow.repository-add.a-name-with-dots-keeps-them | flow | after | A file named with dots inside keeps them; only the last extension is dropped from the document's name | actor.lawyer | bug | Normal | active |
| qa.flow.repository-add.batch-rows-show-together-at-the-end | flow | after | A batch's passed files join the list together at its end, in default order, and the Status counts move once | actor.lawyer | bug | Normal | active |
| qa.flow.repository-add.content-not-a-pdf | flow | bad-input | A file named .pdf that holds a picture is refused as Could not be read and leaves nothing | actor.lawyer | bug | Normal | active |
| qa.flow.repository-add.chooser-closed-with-no-file | flow | empty-input | Closing the computer's chooser with no file starts nothing | actor.lawyer | bug | Normal | active |
| qa.flow.repository-add.sharepoint-picker-cancelled | flow | empty-input | Cancelling Microsoft's picker after ticking files adds nothing and shows no card | actor.lawyer | bug | Normal | active |
| qa.flow.repository-add.cancel-the-retry-run-keeps-the-first | flow | half-way | Cancel on the run the footer's Retry started stops only that run; the files the first run added stay | actor.lawyer | bug | Normal | active |
| qa.flow.repository-add.one-file-named-after-its-file | flow | happy | One signed PDF uploaded becomes one document named after its file, Source Device upload, once the batch ends | actor.lawyer | bug | Normal | retired |
| qa.flow.repository-add.one-sharepoint-file | flow | happy | One signed file picked in SharePoint is copied in under 'Importing 1 file from SharePoint' and lands with Source SharePoint | actor.lawyer | bug | Normal | active |
| qa.flow.repository-add.a-refused-file-leaves-no-trace | flow | history | A refused file leaves no row, file or log line anywhere once its card is closed | actor.lawyer | bug | Privacy | active |
| qa.flow.repository-add.request-deleted-before-signing-ends | flow | linked-gone | A signed envelope whose Intake request was deleted before the last signature lands nothing in the Repository | actor.docusign-connect | bug | Normal | active |
| qa.flow.repository-add.an-admin-cannot-override | flow | not-allowed | A Legal Admin whose file was refused as not signed by all parties finds no way to add it anyway | actor.legal-admin | bug | Law | retired |
| qa.flow.repository-add.two-people-pick-one-sharepoint-file | flow | same-time | Two people picking the same SharePoint file in the same second get two documents, the second numbered (1) | actor.lawyer | bug | Normal | active |
| qa.flow.repository-add.second-upload-while-one-runs | flow | too-many | A second upload while the first runs cannot start, for Upload Files and SharePoint alike, and Upload comes back on at the end | actor.lawyer | bug | Normal | retired |
| qa.ui.repository-add.card-a-deleted-document-after-the-end | ui | deleted-item | A document the batch added and the person deletes from the list, with the finished card still open, keeps the finished card in place until it is closed | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.details-removed-at-source-then-retried | ui | deleted-item | A SharePoint file removed before its copy lists under Could not be read, and its retry, with the file still gone, ends Failed again | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.details-no-label-when-nothing-failed | ui | empty | Show progress while nothing has failed lists the files with spinners and no 'Uploading · N files' label | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.card-reads-fail-while-shown | ui | error | Status reads that keep failing while the card shows put a reason on the card, and the batch is not cancelled | actor.lawyer | pm | Normal | active |
| qa.ui.repository-add.details-reason-marks | ui | error | Each reason heading carries its own mark: red for Not signed by all parties, amber for Could not be read | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.menu-sharepoint-unavailable-reason | ui | error | When the SharePoint connection gives no token, its row is greyed with the reason SharePoint isn’t available | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.card-keys-and-focus-after-hide | ui | keyboard | Tab reaches the card's ×, Cancel and Show progress; the × from the keyboard hides the card and puts focus on the page heading | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.details-space-and-outside-click | ui | keyboard | In Upload details Space opens and folds a reason, and neither Escape nor a click on the dimmed page closes it | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.menu-keys | ui | keyboard | The Upload menu works with the standard keys and Escape gives focus back to Upload | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.notice-keys | ui | keyboard | The upload notice takes no focus when it shows, and Tab reaches its 'status' link and then its × | actor.lawyer | pm | Normal | active |
| qa.ui.repository-add.card-before-the-first-read | ui | loading | On a slow first status read the card still shows at once with its title and the first step, not a blank box | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.menu-sharepoint-greyed-while-read | ui | loading | While the organization's SharePoint connection is read, the SharePoint row shows greyed with its label already in place | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.upload-button-before-the-uploader-is-ready | ui | loading | Upload, pressed before the uploader is ready, is off with a reason instead of opening a menu that cannot work | actor.lawyer | pm | Normal | active |
| qa.ui.repository-add.card-skipped-warning-fits | ui | long-content | A SharePoint folder pick's title and its skipped-files warning both show whole inside the card | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.details-many-failed-scroll | ui | long-content | Twelve failed files under one reason scroll inside the dialog and each long name shows whole on hover | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.card-at-1024-and-768 | ui | narrow | At 1024 and 768 wide the card stays in the bottom-right corner, inside the window, covering no Upload button | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.details-at-768 | ui | narrow | At 768 wide Upload details is centred over the dimmed page with Close and Retry whole | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.menu-at-768-wide | ui | narrow | At 1024 and 768 wide the Upload menu opens inside the window with every item whole | actor.lawyer | pm | Normal | active |
| qa.ui.repository-add.card-bar-and-time-left | ui | normal | The running card's bar grows and its time left reads one of the two book forms, never a blank or a raw number | actor.lawyer | bug | Normal | retired |
| qa.ui.repository-add.card-normal-as-legal-admin-r | ui | normal | A Legal Admin's SharePoint pick of two files shows the running card with every part, then the finished card | actor.legal-admin | bug | Normal | active |
| qa.ui.repository-add.details-one-fixed-height | ui | normal | Upload details keeps one fixed height whether it holds one failed file or many, with its title and footer in place | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.google-drive-picker-no-sign-in | ui | normal | Google Drive, once connected, opens Google's own picker on the company account with no sign-in step | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.menu-items-and-order | ui | normal | The Upload menu lists Upload Files, then Add from with SharePoint, and Google Drive only when connected | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.sharepoint-picker-no-sign-in | ui | normal | SharePoint opens Microsoft's own picker on the company account with no sign-in step, for a lawyer who never signed in | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.card-turns-in-place | ui | transition | At the end the running card turns into the finished card in the same place, the × goes and Close comes, with no second card | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.choosing-files-resets-the-sort-only | ui | transition | Choosing files closes the menu, shows the card at once and puts the list back to newest first while the filters stay | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.details-stays-open-across-the-end | ui | transition | Upload details opened while the batch runs stays open when it ends, and switches its subtitle and drops the 'Uploading ·' label | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.cancel-message-in-the-message-area | ui | words | Cancel's message 'Upload cancelled. Nothing was added.' shows in the app's one message area, with a close button | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.card-words-one-sharepoint-file-r | ui | words | The running card for one SharePoint file reads 'Importing 1 file from SharePoint', Cancel, Show progress and the × tooltip letter for letter | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.details-words-singular-and-plural | ui | words | Reason headings, the subtitle, View all and the signing tooltip read letter for letter, singular and plural | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.finished-card-words | ui | words | The finished card for one file reads 'Processing completed' and 'All 1 file added', in the singular | actor.lawyer | bug | Normal | retired |
| qa.ui.repository-add.menu-and-button-words | ui | words | Upload, Upload Files, Add from and SharePoint read letter for letter as the book and the prototype give them | actor.lawyer | bug | Normal | active |
| qa.ui.repository-add.upload-off-tooltips | ui | words | While the person's upload runs, Upload is off and its tooltip says why; with the card hidden it says a notice will follow | actor.lawyer | bug | Normal | active |

## Read and correct one document (`feat.repository-details`, part-6-vault)

61 cases: ui 17, flow 16, access 14, api 14.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.repository-details.back-button-between-switched-documents | access | back | After switching documents in place, the browser's Back opens the previous document and clears the highlight | actor.lawyer | bug | Normal | active |
| qa.access.repository-details.deep-link-opened-by-someone-who-may-not-see-it | access | deep-link | A document address opened by a lawyer who may not see the document says so and shows nothing of it | actor.lawyer | bug | Privacy | active |
| qa.access.repository-details.large-input-long-custom-text-value | access | large-input | A 2,000-character custom text value saves whole and reads cut with an ellipsis and full text on hover | actor.lawyer | pm | Normal | active |
| qa.access.repository-details.offline-custom-text-save | access | offline | A custom text save made while offline fails with a reason and the old value stays on screen | actor.lawyer | bug | Normal | active |
| qa.access.repository-details.part-way-past-retention-cleared-end-date | access | part-way | A document waiting for the retention erase whose End date is cleared stops waiting and is not erased | actor.legal-admin | bug | Law | active |
| qa.access.repository-details.part-way-past-retention-termination-undone-r | access | part-way | A document waiting for the retention erase whose termination is undone to Active stops waiting and is not erased | actor.lawyer | bug | Law | active |
| qa.access.repository-details.reload-keeps-the-saved-value | access | reload | A reload on the document's address reopens the same document with the value just saved | actor.lawyer | bug | Normal | active |
| qa.access.repository-details.second-tab-stale-save-refused | access | second-tab | The same person with the document open in two tabs: a save from the stale tab is refused and re-read | actor.lawyer | pm | Normal | active |
| qa.access.repository-details.slow-network-double-click-saves-once | access | slow-network | On a slow network the controls hold while a save is out, so a second click does not send a second save | actor.lawyer | pm | Normal | active |
| qa.access.repository-details.who-may-legal-admin-not-owner-edits-fields-r | access | who-may | A Legal Admin who is not the owner may change Type, End date and a custom text value | actor.legal-admin | bug | Privacy | active |
| qa.access.repository-details.who-may-legal-admin-not-owner-sets-status | access | who-may | A Legal Admin who is not the owner may set Status and correct a counterparty | actor.legal-admin | bug | Privacy | active |
| qa.access.repository-details.who-may-owner-edits-every-field | access | who-may | The owner, a lawyer, gets every edit control: names with ×, Type and Status chevrons, the calendars and custom values | actor.lawyer | bug | Privacy | active |
| qa.access.repository-details.who-may-viewer-sees-plain-words-everywhere | access | who-may | A lawyer shared the document as a Viewer sees every field as plain words: no ×, no Set, no chevrons, no calendars, no boxes | actor.lawyer | bug | Privacy | active |
| qa.access.repository-details.who-may-viewer-server-refuses-direct-save | access | who-may | A Viewer's save sent straight to the server, bypassing the page, is refused and changes nothing | actor.lawyer | bug | Privacy | active |
| qa.api.repository-details.switcher-search-finds-a-document-by-name-and-nothing-for-no-match | api | happy | The switcher's server search finds a document by its name and returns no row for a search that matches nothing | actor.lawyer | bug | Normal | active |
| qa.api.repository-details.requester-may-not-edit-a-custom-field | api | not-allowed | A requester's custom field save sent straight to the server is refused for not being on the Legal side | actor.requester | bug | Privacy | active |
| qa.api.repository-details.requester-may-not-read-a-document | api | not-allowed | A requester's read of a real Repository document sent straight to the server is refused and returns no document | actor.requester | bug | Privacy | active |
| qa.api.repository-details.requester-may-not-set-counterparty | api | not-allowed | A requester's Counterparty save sent straight to the server is refused for not being on the Legal side | actor.requester | bug | Privacy | active |
| qa.api.repository-details.requester-may-not-set-end-date | api | not-allowed | A requester's End date save sent straight to the server is refused for not being on the Legal side | actor.requester | bug | Privacy | active |
| qa.api.repository-details.requester-may-not-set-status | api | not-allowed | A requester's Status save sent straight to the server is refused for not being on the Legal side | actor.requester | bug | Privacy | active |
| qa.api.repository-details.requester-may-not-set-type | api | not-allowed | A requester's Type save sent straight to the server is refused for not being on the Legal side | actor.requester | bug | Privacy | active |
| qa.api.repository-details.second-requester-may-not-search-the-switcher | api | not-allowed | A second requester's document switcher search sent straight to the server is refused and lists no document | actor.requester-2 | bug | Privacy | active |
| qa.api.repository-details.a-custom-field-save-on-a-document-that-is-not-there-is-refused-as-deleted | api | not-found | A lawyer's custom field save for a document that is not there is refused as deleted and changes nothing | actor.lawyer | bug | Normal | active |
| qa.api.repository-details.a-set-counterparty-save-on-a-document-that-is-not-there-is-refused-as-deleted | api | not-found | A lawyer's Counterparty save for a document that is not there is refused as deleted and changes nothing | actor.lawyer | bug | Normal | active |
| qa.api.repository-details.a-set-end-date-save-on-a-document-that-is-not-there-is-refused-as-deleted | api | not-found | A lawyer's End date save for a document that is not there is refused as deleted and changes nothing | actor.lawyer | bug | Normal | active |
| qa.api.repository-details.a-set-status-save-on-a-document-that-is-not-there-is-refused-as-deleted | api | not-found | A lawyer's Status save for a document that is not there is refused as deleted and changes nothing | actor.lawyer | bug | Normal | active |
| qa.api.repository-details.a-set-type-save-on-a-document-that-is-not-there-is-refused-as-deleted | api | not-found | A lawyer's Type save for a document that is not there is refused as deleted and changes nothing | actor.lawyer | bug | Normal | active |
| qa.api.repository-details.reading-a-document-that-is-not-there-says-deleted | api | not-found | A lawyer's read of a document id that names no document answers deleted, with no fields | actor.lawyer | bug | Normal | active |
| qa.flow.repository-details.after-corrections-read-back-on-the-list | flow | after | After correcting Counterparty, Type and End date, the list row, its chips and its groups show the new values | actor.lawyer | bug | Normal | active |
| qa.flow.repository-details.end-date-before-signed-date-refused | flow | bad-input | An End date before the Signed date is refused in the calendar, with nothing saved | actor.lawyer | pm | Normal | active |
| qa.flow.repository-details.counterparty-emptied-box-saves-nothing | flow | empty-input | An emptied counterparty box keeps Save off and Enter saves nothing; the name stays | actor.lawyer | bug | Normal | active |
| qa.flow.repository-details.end-date-clear-on-blank-and-no-clear-on-blank-custom-date | flow | empty-input | Clear on a blank End date does nothing, and a blank custom date's calendar has no Clear | actor.lawyer | bug | Normal | active |
| qa.flow.repository-details.counterparty-save-fails-half-way | flow | half-way | A counterparty save whose write fails leaves the old name and Last updated as they were | actor.lawyer | bug | Normal | active |
| qa.flow.repository-details.end-date-status-warning-from-today-and-clear | flow | half-way | On a hand-set status, Today and Clear in the End date calendar warn first, and Cancel saves nothing | actor.lawyer | bug | Part-way | active |
| qa.flow.repository-details.counterparty-second-of-two-names-keeps-order | flow | happy | Editing the second of two counterparty names replaces only it and keeps the first name and the order | actor.lawyer | bug | Normal | retired |
| qa.flow.repository-details.custom-date-calendar-opens-on-its-month | flow | happy | A custom date's calendar opens on the month of its value, and month arrows do not save | actor.lawyer | bug | Normal | active |
| qa.flow.repository-details.status-hand-set-expired-on-a-future-document | flow | happy | Expired picked by hand on a document with a future End date is stored and shows everywhere, with no Undo link | actor.lawyer | bug | Normal | retired |
| qa.flow.repository-details.type-same-value-changes-nothing | flow | happy | Picking the Type a document already has closes the list with no save, no message and no Last updated move | actor.lawyer | bug | Normal | active |
| qa.flow.repository-details.history-no-row-only-last-updated | flow | history | A field save writes no history or activity row; Last updated is the only trace | actor.lawyer | bug | Privacy | active |
| qa.flow.repository-details.linked-gone-end-date-during-undo-hold | flow | linked-gone | An End date pick on a document another person deleted, still inside its Undo window, is refused as deleted | actor.lawyer | bug | One-way door | active |
| qa.flow.repository-details.not-found-made-up-address | flow | not-found | An address with an id that never existed says the document is not found | actor.lawyer | pm | Normal | active |
| qa.flow.repository-details.same-time-custom-text-and-end-date | flow | same-time | A custom text save from a page made stale by another person's End date change is refused, not merged | actor.lawyer | bug | Normal | active |
| qa.flow.repository-details.same-time-two-editors-type | flow | same-time | Two Editors change one document at once: the first save wins, the second is refused with its reason and re-read | actor.lawyer | bug | Normal | active |
| qa.flow.repository-details.too-many-very-long-counterparty-name | flow | too-many | A 500-character counterparty name is saved whole or refused with a reason, never cut silently | actor.lawyer | pm | Normal | active |
| qa.ui.repository-details.deleted-item-address-of-a-deleted-document | ui | deleted-item | The address of a document deleted since reads as deleted, with the way back, not an error | actor.lawyer | bug | Normal | active |
| qa.ui.repository-details.empty-counterparty-set-matches-end-date-set | ui | empty | An empty Counterparty reads the greyed 'Set' in the same colour, size and width as an empty End date's 'Set' | actor.lawyer | bug | Normal | active |
| qa.ui.repository-details.empty-no-custom-fields-section | ui | empty | A document with no custom field shows no 'Custom Fields' heading over a blank box | actor.lawyer | pm | Normal | active |
| qa.ui.repository-details.empty-switcher-search-no-match | ui | empty | The switcher's search with no match says 'No documents match.' instead of a blank list | actor.lawyer | bug | Normal | active |
| qa.ui.repository-details.error-document-read-fails | ui | error | A failed read of the document shows a reason and a way to try again, not a blank page | actor.lawyer | pm | Normal | active |
| qa.ui.repository-details.error-save-fails-old-value-and-reason | ui | error | A field save that fails leaves the old value on screen and shows the reason in the message area | actor.lawyer | bug | Normal | active |
| qa.ui.repository-details.keyboard-dropdowns-and-calendar | ui | keyboard | The Type and Status dropdowns and the End date calendar work from the keyboard and give focus back on Escape | actor.lawyer | bug | Normal | active |
| qa.ui.repository-details.loading-page-open | ui | loading | Opening a document shows one loading state while the read is out, and does not flash it for a fast read | actor.lawyer | pm | Normal | active |
| qa.ui.repository-details.loading-switcher-first-read | ui | loading | The switcher's first read shows a line while it is out, not an empty list that then fills | actor.lawyer | pm | Normal | active |
| qa.ui.repository-details.long-content-switcher-long-names | ui | long-content | In the switcher, a very long document name and counterparty are cut with an ellipsis, with the full words on hover | actor.lawyer | pm | Normal | active |
| qa.ui.repository-details.narrow-768-and-1024 | ui | narrow | At 1024 and 768 px wide both panes fit, the divider keeps 25% to 75%, and no control is clipped | actor.lawyer | pm | Normal | active |
| qa.ui.repository-details.normal-document-fields-order-and-subtitle | ui | normal | The details page shows the seven Document Fields in their fixed order, the subtitle and both section headings | actor.lawyer | bug | Normal | active |
| qa.ui.repository-details.normal-terminated-reads-without-a-date | ui | normal | A terminated document's Status reads only 'Terminated', with no date, in the field and in the subtitle | actor.lawyer | bug | Normal | retired |
| qa.ui.repository-details.transition-only-one-editor-and-no-redraw | ui | transition | Opening a second editor closes the first without saving, and a save redraws only its own value | actor.lawyer | pm | Normal | active |
| qa.ui.repository-details.words-labels-and-controls | ui | words | The fixed words of the details page match the book and the prototype letter for letter | actor.lawyer | bug | Normal | active |
| qa.ui.repository-details.words-save-messages | ui | words | Each field save shows the book's message words: Counterparty set to, Counterparty cleared, Status set to, <Field> cleared | actor.lawyer | bug | Normal | active |
| qa.ui.repository-details.words-type-and-end-date-messages-name-a-person | ui | words | Type, End date and custom text save messages: the book disagrees with itself on the words | actor.lawyer | pm | Normal | active |

## Download and delete (`feat.repository-download-and-delete`, part-6-vault)

74 cases: ui 22, flow 13, access 19, api 20.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.repository-download-and-delete.browser-back-while-the-message-shows | access | back | Pressing the browser's Back to leave the Repository while '<name> deleted.' shows deletes the document for good and takes the message away | actor.lawyer | bug | One-way door | active |
| qa.access.repository-download-and-delete.deleted-document-address-says-deleted | access | deep-link | The address of a document deleted for good opens a page that says it was deleted, with '← Repository' back to the list | actor.lawyer | bug | Normal | active |
| qa.access.repository-download-and-delete.large-file-downloads-whole | access | large-input | A 25 MB signed PDF downloads whole, byte for byte, under its name | actor.lawyer | bug | Normal | active |
| qa.access.repository-download-and-delete.delete-while-offline | access | offline | With the network off, Delete shows a reason, keeps the row, and shows no Undo message | actor.lawyer | pm | One-way door | active |
| qa.access.repository-download-and-delete.delete-dialog-open-while-someone-else-deletes | access | part-way | A lawyer with the delete dialog open, when a Legal Admin deletes the same document for good, is refused on Delete and the row reads as deleted | actor.lawyer | bug | Part-way | active |
| qa.access.repository-download-and-delete.details-page-during-another-users-undo-window | access | part-way | While the owner's '<name> deleted.' message still shows, another lawyer who opens the document's details page sees it, not a deleted page | actor.lawyer | bug | Part-way | active |
| qa.access.repository-download-and-delete.reload-while-the-message-shows | access | reload | Reloading the Repository while '<name> deleted.' shows ends the Undo window: after the reload the document is gone and no Undo shows | actor.lawyer | pm | One-way door | active |
| qa.access.repository-download-and-delete.delete-leaves-the-intake-request-copy | access | ripple | After a Clavia document is deleted for good, its Intake request still shows its own signed copy and certificate | actor.legal-admin | bug | One-way door | retired |
| qa.access.repository-download-and-delete.delete-takes-the-import-r | access | ripple | After a delete for good the import goes with it, so the same file uploaded again is added under its own name, with no ' (1)' | actor.lawyer | bug | One-way door | active |
| qa.access.repository-download-and-delete.retention-erase-takes-the-import-r | access | ripple | The retention run erases a past-retention document's import with it, and the lawyer's reloaded list and search no longer find it | actor.repository-retention-timer | bug | Law | active |
| qa.access.repository-download-and-delete.second-tab-delete-of-a-gone-document | access | second-tab | The same lawyer's second tab, still showing a document deleted for good in the first, is refused on Delete with 'This document was deleted.' | actor.lawyer | bug | Normal | active |
| qa.access.repository-download-and-delete.download-message-on-a-slow-network | access | slow-network | On a slow 3G link, Download says the file is coming within 1 second of the press | actor.lawyer | pm | Normal | retired |
| qa.access.repository-download-and-delete.row-leaves-at-once-on-a-slow-network | access | slow-network | On a slow 3G link, the row leaves the list as soon as Delete is pressed, before the server answers | actor.lawyer | bug | Normal | active |
| qa.access.repository-download-and-delete.lawyer-without-access-cannot-download-by-id | access | who-may | A lawyer who is not the owner, not a Viewer, with General access Restricted, gets no file from a Download call by id | actor.lawyer | bug | Privacy | active |
| qa.access.repository-download-and-delete.legal-admin-may-delete-another-lawyers-document | access | who-may | A Legal Admin sees Delete on another lawyer's document and the delete goes through | actor.legal-admin | bug | One-way door | active |
| qa.access.repository-download-and-delete.legal-admin-zip-holds-what-only-they-see-r | access | who-may | A Legal Admin's Download ZIP holds a Restricted document a lawyer without access does not get in the same group's .zip | actor.legal-admin | bug | Privacy | active |
| qa.access.repository-download-and-delete.viewer-delete-call-is-refused-at-the-server | access | who-may | A Delete call sent straight to the server by a Viewer is refused, holds nothing, and the document stays | actor.lawyer | bug | Privacy | active |
| qa.access.repository-download-and-delete.viewer-may-download | access | who-may | A Viewer's row menu Download saves the document's stored file | actor.lawyer | bug | Privacy | active |
| qa.access.repository-download-and-delete.viewer-row-menu-has-no-share-and-no-delete | access | who-may | A lawyer who is only a Viewer of a document sees View details and Download in its row menu, and no Share, divider or Delete | actor.lawyer | bug | Privacy | active |
| qa.api.repository-download-and-delete.a-certificate-download-of-a-document-with-none-says-so-and-moves-nothing | api | bad-input | Download certificate on a document with no certificate is refused with the book's words and changes nothing | actor.lawyer | bug | Normal | active |
| qa.api.repository-download-and-delete.a-zip-with-nothing-left-to-put-in-says-nothing-to-download | api | empty-input | Download ZIP on a group with no matching document saves no file and says 'Nothing to download yet.' | actor.lawyer | bug | Normal | active |
| qa.api.repository-download-and-delete.a-lawyer-download-gives-the-stored-file-and-moves-nothing | api | happy | A lawyer's download answers the stored file under the document's name and format, and Last updated does not move | actor.lawyer | bug | Normal | active |
| qa.api.repository-download-and-delete.a-zip-follows-the-lists-filters | api | happy | Download ZIP under a Status filter counts only the group's documents that match it | actor.lawyer | bug | Normal | active |
| qa.api.repository-download-and-delete.a-certificate-download-of-a-gone-document-is-refused-as-deleted | api | linked-gone | Download certificate on a document that is gone is refused with 'This document was deleted.' | actor.legal-admin | bug | Normal | active |
| qa.api.repository-download-and-delete.a-delete-of-a-gone-document-is-refused-as-deleted | api | linked-gone | A Delete sent for a document that is gone is refused with 'This document was deleted.' and holds nothing | actor.lawyer | bug | Normal | active |
| qa.api.repository-download-and-delete.a-download-of-a-gone-document-is-refused-as-deleted | api | linked-gone | A download sent for a document that is gone is refused with 'This document was deleted.' | actor.lawyer | bug | Normal | active |
| qa.api.repository-download-and-delete.a-requester-may-not-download | api | not-allowed | A requester asking the server for a real document's file is refused for not being on the Legal side | actor.requester | bug | Privacy | active |
| qa.api.repository-download-and-delete.a-requester-may-not-download-a-zip | api | not-allowed | A requester's Download ZIP sent straight to the server is refused for not being on the Legal side | actor.requester | bug | Privacy | active |
| qa.api.repository-download-and-delete.a-requester-may-not-hold-a-delete | api | not-allowed | A requester's Delete sent straight to the server is refused for not being on the Legal side | actor.requester | bug | Privacy | active |
| qa.api.repository-download-and-delete.a-second-requester-may-not-download-a-certificate | api | not-allowed | A junior requester's certificate download is refused for not being on the Legal side | actor.requester-2 | bug | Privacy | active |
| qa.api.repository-download-and-delete.a-second-requester-may-not-undo-a-delete | api | not-allowed | A junior requester's Undo sent straight to the server is refused for not being on the Legal side | actor.requester-2 | bug | Privacy | active |
| qa.api.repository-download-and-delete.an-undo-for-a-gone-document-is-refused-as-deleted | api | not-found | An Undo sent for a document that is gone is refused as deleted and brings nothing back | actor.legal-admin | bug | Normal | active |
| qa.api.repository-download-and-delete.two-deletes-of-a-gone-document-at-once-are-both-refused | api | same-time | Two Legal users pressing Delete on a gone document at the same moment are both refused as deleted | actor.lawyer | bug | Normal | active |
| qa.api.repository-download-and-delete.a-zip-counts-every-document-of-the-group | api | too-many | Download ZIP counts every document of the group, past the 25 rows the list loads | actor.lawyer | bug | Normal | active |
| qa.api.repository-download-and-delete.a-junior-lawyer-may-download-what-they-see | api | who-may | A junior lawyer may download a document on their own list | actor.lawyer-junior | bug | Privacy | active |
| qa.api.repository-download-and-delete.a-lawyer-who-cannot-see-a-document-cannot-download-it-by-id | api | who-may | A lawyer who may not see a document gets no file when they send its id straight to the server | actor.lawyer-2 | bug | Privacy | active |
| qa.api.repository-download-and-delete.a-legal-admin-may-download | api | who-may | A Legal Admin may download a document they did not upload | actor.legal-admin | bug | Privacy | active |
| qa.api.repository-download-and-delete.a-viewer-may-download | api | who-may | A Legal user who is only a Viewer of a document may download it | actor.lawyer-2 | bug | Privacy | active |
| qa.api.repository-download-and-delete.each-lawyers-zip-counts-only-what-they-may-see | api | who-may | A second lawyer's .zip and a Legal Admin's .zip of the same group each count only the documents that person may see | actor.lawyer-2 | bug | Privacy | active |
| qa.flow.repository-download-and-delete.all-n-drops-at-once-and-comes-back-on-undo | flow | after | After Delete, 'All N' drops by 1 at once, and goes back up on Undo | actor.lawyer | pm | Normal | active |
| qa.flow.repository-download-and-delete.opening-a-document-while-the-message-shows-deletes-it | flow | after | Opening another document while '<name> deleted.' shows deletes the first for good at once and takes the message away | actor.lawyer | bug | One-way door | active |
| qa.flow.repository-download-and-delete.a-failed-delete-call-keeps-the-row-and-says-why | flow | half-way | When the Delete call itself fails, the row stays (or comes back), no 'deleted.' message with Undo shows, and a reason is given | actor.lawyer | pm | One-way door | active |
| qa.flow.repository-download-and-delete.an-undo-that-fails-says-so | flow | half-way | When the Undo call fails, the screen says the document could not be put back and does not show it as kept | actor.lawyer | pm | One-way door | active |
| qa.flow.repository-download-and-delete.collapsed-group-zip-equals-open-group-zip | flow | happy | Download ZIP on a collapsed group gives the same files as on the open group | actor.lawyer | bug | Normal | active |
| qa.flow.repository-download-and-delete.download-a-doc-file-keeps-doc | flow | happy | Download of a document stored as DOC gives back a .doc file under its name, byte for byte | actor.lawyer | bug | Normal | active |
| qa.flow.repository-download-and-delete.download-a-terminated-document | flow | happy | A Terminated document downloads the same as an Active one | actor.lawyer | bug | Normal | active |
| qa.flow.repository-download-and-delete.zip-never-holds-a-certificate | flow | happy | A group .zip holding a Clavia document with a certificate holds its signed copy only, never the certificate | actor.lawyer | bug | Normal | retired |
| qa.flow.repository-download-and-delete.delete-writes-no-history-row | flow | history | A delete for good writes no history, audit, log or activity row about the document | actor.lawyer | bug | Privacy | active |
| qa.flow.repository-download-and-delete.download-after-the-retention-run-is-refused-as-deleted | flow | linked-gone | Download from an unreloaded list, after the retention run erased the document, is refused with 'This document was deleted.' and the row reads as deleted | actor.lawyer | bug | Law | active |
| qa.flow.repository-download-and-delete.address-of-an-id-that-never-existed | flow | not-found | The address of a document id that never existed says the document is not found, not that it was deleted | actor.lawyer | pm | Normal | active |
| qa.flow.repository-download-and-delete.a-second-zip-press-starts-nothing | flow | same-time | Pressing Download ZIP twice on one group before the file comes builds and saves one .zip | actor.lawyer | pm | Normal | active |
| qa.flow.repository-download-and-delete.zip-holds-the-whole-group-past-the-loaded-rows | flow | too-many | Download ZIP on a group of 30 documents, with only 25 rows loaded, counts 30 and saves 30 files | actor.lawyer | pm | Normal | active |
| qa.ui.repository-download-and-delete.zip-counts-what-is-left-after-a-delete-elsewhere | ui | deleted-item | When one of a group's two documents was deleted for good by someone else, Download ZIP on the unreloaded list counts 1 and the .zip holds 1 file | actor.lawyer | bug | Normal | active |
| qa.ui.repository-download-and-delete.deleting-the-only-match-shows-the-nothing-matches-line | ui | empty | Deleting the only row a search shows leaves the 'Nothing matches' line, not a blank table | actor.lawyer | bug | Normal | active |
| qa.ui.repository-download-and-delete.failed-download-or-zip-call-says-why-and-keeps-the-list | ui | error | A Download or Download ZIP call that fails shows a reason in the message area and the list keeps drawing | actor.lawyer | pm | Normal | active |
| qa.ui.repository-download-and-delete.delete-dialog-keyboard-escape-enter-and-focus-back | ui | keyboard | From the keyboard the delete dialog closes on Escape with no change and focus back on the row's ⋯, and Enter on a focused Cancel changes nothing | actor.lawyer | bug | Normal | active |
| qa.ui.repository-download-and-delete.details-certificate-menu-from-the-keyboard | ui | keyboard | On a document with a certificate, the Download menu works from the keyboard and Escape returns focus to Download | actor.lawyer | pm | Normal | active |
| qa.ui.repository-download-and-delete.group-menu-from-the-keyboard-does-not-toggle-the-group | ui | keyboard | From the keyboard, Enter on a group's ⋯ opens its menu and Enter on Download ZIP starts the .zip, without closing or opening the group | actor.lawyer | pm | Normal | active |
| qa.ui.repository-download-and-delete.download-press-says-something-at-once | ui | loading | While a Download call is held for 3 seconds, the screen says the download is under way within 300 ms, and a second press makes no second file | actor.lawyer | pm | Normal | active |
| qa.ui.repository-download-and-delete.zip-of-a-long-group-name-keeps-the-whole-name | ui | long-content | Download ZIP on a group whose counterparty name is 120 characters saves '<group>.zip' with the whole name and names it whole in the message | actor.lawyer | bug | Normal | active |
| qa.ui.repository-download-and-delete.deleted-message-at-768-keeps-undo-reachable | ui | narrow | At 768 px wide, the deleted message of a 90-character name keeps Undo and × inside the window | actor.lawyer | pm | Normal | active |
| qa.ui.repository-download-and-delete.details-download-at-768 | ui | narrow | At 768 px wide, the details page's Download stays visible and its certificate menu opens inside the window | actor.lawyer | pm | Normal | active |
| qa.ui.repository-download-and-delete.menus-stay-inside-the-window-at-768 | ui | narrow | At 768 px wide, the row menu and the group menu open fully inside the window, Delete and Download ZIP included | actor.lawyer | pm | Normal | active |
| qa.ui.repository-download-and-delete.deleted-message-has-undo-and-a-close-button | ui | normal | The deleted message reads '<name> deleted.' with Undo and the message area's own close button | actor.lawyer | bug | Normal | active |
| qa.ui.repository-download-and-delete.details-download-button-place-and-name | ui | normal | The details page's Download is an icon button in the document pane's header, before ×, named 'Download' | actor.lawyer | bug | Normal | active |
| qa.ui.repository-download-and-delete.editor-row-menu-items-in-order | ui | normal | An Editor's row menu reads View details, Share, Download, a divider, then Delete in the danger colour | actor.lawyer | bug | Normal | active |
| qa.ui.repository-download-and-delete.delete-dialog-double-click-sends-one-delete | ui | transition | Two fast clicks on the dialog's Delete send one delete and show one message | actor.lawyer | pm | Normal | active |
| qa.ui.repository-download-and-delete.deleted-message-stays-as-long-as-intakes-undo-message | ui | transition | The deleted message stays as long as Intake's message with Undo, give or take a second | actor.lawyer | bug | Normal | active |
| qa.ui.repository-download-and-delete.details-certificate-menu-opens-and-closes-cleanly | ui | transition | The certificate menu opens under Download with its right edge on the button's and closes once a choice is picked | actor.lawyer | pm | Normal | active |
| qa.ui.repository-download-and-delete.pointer-resting-on-the-message-keeps-undo-working | ui | transition | With the pointer resting on the deleted message for 20 seconds, the message stays and Undo still brings the document back | actor.lawyer | bug | One-way door | active |
| qa.ui.repository-download-and-delete.row-leaves-and-comes-back-without-moving-the-scroll | ui | transition | Deleting row 20 of a scrolled list, and pressing Undo, keeps the scroll place and puts the row back in its slot | actor.lawyer | pm | Normal | active |
| qa.ui.repository-download-and-delete.delete-dialog-words-order-and-danger-button | ui | words | The delete dialog names the document in curly quotes, says who loses it, and puts Cancel first and a red Delete second | actor.lawyer | bug | Normal | active |
| qa.ui.repository-download-and-delete.details-certificate-download-message-words | ui | words | Download certificate shows 'Downloading <name> – Certificate of completion.pdf', with an en dash | actor.lawyer | bug | Normal | active |
| qa.ui.repository-download-and-delete.group-menu-holds-only-download-zip | ui | words | A group header's ⋯ menu holds one item, 'Download ZIP', and an ungrouped list has no group menu | actor.lawyer | bug | Normal | active |

## Find a signed document (`feat.repository-list`, part-6-vault)

80 cases: ui 35, flow 12, access 14, api 19.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.repository-list.back-button-from-details-returns-the-list-as-it-was | access | back | The browser's Back from a details page returns the list with its filters, search, grouping and sort | actor.lawyer | pm | Normal | active |
| qa.access.repository-list.deep-link-filtered-address-opened-by-another-lawyer | access | deep-link | A filtered list address opened by another lawyer shows only documents that lawyer may see, and All N is that lawyer's own | actor.lawyer | bug | Privacy | active |
| qa.access.repository-list.large-input-hundreds-of-rows-scroll-in-25s | access | large-input | A Legal Admin scrolling 100 rows sees each document once, read 25 at a time, with no page number in the address | actor.legal-admin | bug | Normal | active |
| qa.access.repository-list.offline-general-access-change-fails-and-reverts | access | offline | Offline, a General access change says it failed and the choice goes back to what is stored | actor.lawyer | pm | Privacy | active |
| qa.access.repository-list.part-way-viewer-on-details-page-when-removed | access | part-way | A Viewer reading the document's details page when the owner removes them is refused on their next action | actor.lawyer | bug | Part-way | active |
| qa.access.repository-list.reload-keeps-group-and-sort | access | reload | A reload of the list keeps its filters and search, and the PM must say whether it keeps the grouping and the sort too | actor.lawyer | pm | Normal | active |
| qa.access.repository-list.reload-on-a-document-address-reopens-it | access | reload | Reloading a document's details page opens the same document again, not the list | actor.lawyer | bug | Normal | active |
| qa.access.repository-list.ripple-remove-access-leaves-the-user-to-invite-again | access | ripple | Remove access takes only the id off the document; the removed person is offered again in Invite people | actor.lawyer | bug | Normal | active |
| qa.access.repository-list.second-tab-share-reopened-shows-the-other-tabs-change | access | second-tab | Share opened in one tab after a change made in another tab shows the change, with no reload | actor.lawyer | pm | Normal | active |
| qa.access.repository-list.slow-network-search-keeps-the-newest-answer | access | slow-network | On a slow line, a search typed, changed and changed again shows the newest search's rows, never an older answer arriving late | actor.lawyer | pm | Normal | active |
| qa.access.repository-list.who-may-legal-admin-invites-on-anothers-document-r | access | who-may | A Legal Admin who is not the owner invites a Legal user on another lawyer's document, and the owner sees the new Viewer | actor.legal-admin | bug | Privacy | active |
| qa.access.repository-list.who-may-legal-admin-sees-every-document | access | who-may | A Legal Admin's All N equals every stored document, and a lawyer's All N counts only what she may see | actor.legal-admin | bug | Privacy | active |
| qa.access.repository-list.who-may-owner-gets-share-only-on-own-rows | access | who-may | A lawyer's list mixing her own documents and documents open to Everyone offers Share and Delete only on her own rows | actor.lawyer | bug | Privacy | active |
| qa.access.repository-list.who-may-requester-gets-no-repository | access | who-may | A requester on the Non-Legal side has no Repository in the rail, and its addresses show no Repository page or document | actor.requester | bug | Privacy | retired |
| qa.api.repository-list.an-unknown-chip-value-gives-no-row-and-no-error | api | bad-input | A Status value no document has, as a typed address could send, gives 0 rows with no error, and All N unchanged | actor.lawyer | bug | Normal | active |
| qa.api.repository-list.a-search-with-no-match-gives-no-row-and-keeps-all-n | api | empty-input | A search that matches nothing gives 0 rows and a total of 0, while All N still counts every document the person can see | actor.lawyer | bug | Normal | active |
| qa.api.repository-list.a-chip-count-is-the-rows-it-gives-and-all-n-stays | api | happy | Ticking a Status value gives as many documents as that value's count, and All N stays the number the person can see | actor.lawyer | bug | Normal | active |
| qa.api.repository-list.end-date-windows-give-their-counts | api | happy | The No end date and In the next 90 days windows each give as many documents as their count, and No end date rows have no End date | actor.legal-admin | bug | Normal | active |
| qa.api.repository-list.grouped-read-answers-first-groups-and-a-group-read-matches-its-count | api | happy | Grouped by Counterparty, the first read answers the first groups' rows with the groups, and one group's own read gives as many rows as its header count | actor.legal-admin | bug | Normal | active |
| qa.api.repository-list.no-counterparty-tick-gives-its-count | api | happy | Ticking No counterparty gives as many documents as its count | actor.lawyer-2 | bug | Normal | active |
| qa.api.repository-list.search-matches-counterparty-type-and-any-case | api | happy | Search finds a document by its counterparty and by its type, and treats upper and lower case the same | actor.lawyer | bug | Normal | active |
| qa.api.repository-list.requester-may-not-invite | api | not-allowed | A requester's Invite sent straight to the server is refused for not being on the Legal side | actor.requester | bug | Privacy | active |
| qa.api.repository-list.requester-may-not-read-who-has-access | api | not-allowed | A requester's read of who has access to a real document is refused for not being on the Legal side, and names no one | actor.requester | bug | Privacy | active |
| qa.api.repository-list.requester-may-not-remove-a-viewer | api | not-allowed | A requester's Remove access sent straight to the server is refused for not being on the Legal side | actor.requester | bug | Privacy | active |
| qa.api.repository-list.requesters-may-not-read-the-list | api | not-allowed | Both requesters' reads of the Repository list, and of one group, are refused for not being on the Legal side, with no rows and no counts | actor.requester | bug | Privacy | active |
| qa.api.repository-list.second-requester-may-not-set-general-access | api | not-allowed | A second requester's General access change to Everyone is refused for not being on the Legal side | actor.requester-2 | bug | Privacy | active |
| qa.api.repository-list.share-changes-on-a-gone-document-are-refused-as-deleted | api | not-found | Invite, Remove access and a General access change for a document that is not there are each refused as deleted, for a lawyer and a Legal Admin | actor.lawyer | bug | Normal | active |
| qa.api.repository-list.who-has-access-of-a-gone-document-says-deleted | api | not-found | The read of who has access for a document that is not there says it was deleted and names no one | actor.lawyer | bug | Normal | active |
| qa.api.repository-list.pages-of-25-newest-first-join-without-a-gap | api | too-many | The list comes 25 rows at a time, newest first, and the next page starts exactly where the first ended | actor.legal-admin | bug | Normal | active |
| qa.api.repository-list.ticking-every-status-value-drops-no-document | api | too-many | Ticking every Status value at once gives every document the Legal Admin can see | actor.legal-admin | bug | Normal | active |
| qa.api.repository-list.a-lawyer-does-not-get-a-document-she-may-not-see | api | who-may | A second lawyer who is not owner or Viewer of the Legal Admin's newest document is refused its read and does not get it in her list, even by searching its name | actor.lawyer-2 | bug | Privacy | active |
| qa.api.repository-list.legal-admin-reads-who-has-access-on-anothers-document | api | who-may | A Legal Admin is offered Share on a document she does not own and the read of who has access answers | actor.legal-admin | bug | Privacy | active |
| qa.api.repository-list.viewer-lawyer-may-not-read-who-has-access | api | who-may | A lawyer who is only a Viewer of a document gets no Share in its row and is refused the read of who has access | actor.lawyer-2 | bug | Privacy | active |
| qa.flow.repository-list.after-a-delete-all-n-and-chip-counts-drop | flow | after | After a delete's message goes, All N and the matching chip counts each drop by one with no reload | actor.lawyer | bug | Normal | active |
| qa.flow.repository-list.bad-input-address-with-unknown-filter-values | flow | bad-input | An address carrying a filter value no document has opens the list without crashing and says what it shows | actor.lawyer | pm | Normal | active |
| qa.flow.repository-list.empty-input-search-of-only-spaces | flow | empty-input | A search of only spaces is treated as no search: every row shows, and no 'Nothing matches “”' line | actor.lawyer | pm | Normal | active |
| qa.flow.repository-list.half-way-invite-three-is-one-write | flow | half-way | Inviting three people whose write fails adds none of them, never one or two | actor.lawyer | bug | Privacy | active |
| qa.flow.repository-list.happy-find-a-document-through-every-step | flow | happy | A lawyer finds one of her documents by chip, End date range, grouping, search and sort, clears the filters, and opens it | actor.lawyer | bug | Normal | active |
| qa.flow.repository-list.happy-share-then-viewer-opens-the-copied-link | flow | happy | The owner invites a Legal user, copies the link, and that user opens it to the document's details page | actor.lawyer | bug | Privacy | active |
| qa.flow.repository-list.history-share-writes-nothing-and-keeps-last-updated | flow | history | Inviting, removing and changing General access write no history row and leave Last updated as it was | actor.lawyer | bug | Normal | active |
| qa.flow.repository-list.linked-gone-viewer-removed-while-list-open | flow | linked-gone | A Viewer whose access is removed while their list is open cannot open or download the row they still see | actor.lawyer | bug | Privacy | active |
| qa.flow.repository-list.not-allowed-removed-viewer-opens-the-old-link | flow | not-allowed | A Viewer taken off the list opens the link they were sent and is told they may not see the document | actor.lawyer | bug | Privacy | active |
| qa.flow.repository-list.not-found-address-of-an-unknown-document | flow | not-found | A document address with an id that never existed says the document is not there, not a blank page | actor.lawyer | pm | Normal | active |
| qa.flow.repository-list.same-time-stale-share-dialog-change-refused | flow | same-time | A change sent from a Share dialog that another person changed meanwhile is refused with a reason, and the dialog reads again | actor.lawyer | bug | Privacy | active |
| qa.flow.repository-list.too-many-tick-every-value-in-a-chip | flow | too-many | Ticking every Status value shows every row, and the chip reads its first value and +N | actor.legal-admin | bug | Normal | active |
| qa.ui.repository-list.deleted-item-row-open-after-another-user-deleted-it | ui | deleted-item | A row still on screen after another person deleted its document opens to say the document was deleted, and the list keeps drawing | actor.lawyer | bug | Normal | active |
| qa.ui.repository-list.share-viewer-with-no-readable-name | ui | deleted-item | A Viewer whose name can no longer be read shows a plain words state in the list, never a blank or a raw id | actor.lawyer | bug | Normal | active |
| qa.ui.repository-list.calendar-range-with-no-document-says-no-match | ui | empty | A custom range in which no document ends leaves the filter on and shows 'No documents match these filters' | actor.lawyer | bug | Normal | active |
| qa.ui.repository-list.empty-filters-and-search-together-says-which | ui | empty | With a filter ticked and a search that together leave nothing, the screen says one plain reason and offers the way back | actor.lawyer | pm | Normal | active |
| qa.ui.repository-list.empty-repository-says-no-documents-yet | ui | empty | A Legal user who may see no document gets 'No documents yet.', not a blank table or a no-match line | actor.lawyer | bug | Normal | active |
| qa.ui.repository-list.share-document-with-no-owner-has-no-owner-row | ui | empty | Share on a document with no owner shows no Owner row, and People with access counts only its Viewers | actor.legal-admin | bug | Normal | active |
| qa.ui.repository-list.error-access-check-fails-says-could-not-open | ui | error | When the settings read fails, /repository says it could not be opened, and does not treat the person as not Legal | actor.lawyer | pm | Normal | active |
| qa.ui.repository-list.error-first-read-fails-words-and-retry | ui | error | A failed first read shows an error with its words and Retry, and Retry brings the rows once the network is back | actor.lawyer | pm | Normal | active |
| qa.ui.repository-list.error-one-group-fails-only-that-group | ui | error | Grouped, a group whose own read fails twice shows 'This group could not be loaded.' with Retry, and every other group keeps drawing | actor.legal-admin | bug | Normal | active |
| qa.ui.repository-list.error-server-refuses-the-list-read | ui | error | When the server refuses the list read for a person the screens treat as Legal, the page says the Repository is not available, not 'No documents yet.' | actor.lawyer | pm | Privacy | active |
| qa.ui.repository-list.share-read-fails-says-couldnt-load | ui | error | A failed Share read says 'Couldn’t load who has access', never an empty list of people | actor.lawyer | bug | Normal | active |
| qa.ui.repository-list.calendar-arrow-keys-move-days-enter-picks | ui | keyboard | In the range calendar the arrow keys move between days, Enter picks the start and the end, and Escape closes with no change | actor.lawyer | bug | Normal | active |
| qa.ui.repository-list.keyboard-row-menu-view-details | ui | keyboard | From the keyboard, a row's ⋯ menu opens with Enter, the arrows move to View details, Enter opens the details page, and Escape closes the menu with focus back on ⋯ | actor.lawyer | bug | Normal | active |
| qa.ui.repository-list.keyboard-tab-order-through-the-toolbar | ui | keyboard | Tab moves through Upload, All N, the five chips, Group, Search documents, the headings and the rows in the order they are drawn | actor.lawyer | pm | Normal | active |
| qa.ui.repository-list.share-keyboard-escape-closes-and-focus-returns | ui | keyboard | From the keyboard, Share opens from the row menu, Tab reaches Invite people, General access and Copy Link, and Escape closes it with focus back on the row's ⋯ | actor.lawyer | bug | Normal | active |
| qa.ui.repository-list.loading-access-check-holds-before-the-list | ui | loading | While the person's side is still being read, /repository says it is opening and never bounces a Legal user to New Chat | actor.lawyer | pm | Normal | active |
| qa.ui.repository-list.loading-chip-menu-while-counts-are-held | ui | loading | A chip opened while its counts are still read says Loading…, never 'No values yet' or counts of 0 | actor.lawyer | pm | Normal | stale |
| qa.ui.repository-list.loading-first-read-under-300ms-does-not-flash | ui | loading | A first read that answers fast draws no loading flash, and a slow one holds a loading state with no empty words | actor.lawyer | pm | Normal | stale |
| qa.ui.repository-list.share-loading-then-people | ui | loading | While the dialog's read is out it says Loading…, never 'People with access (0)' | actor.lawyer | bug | Normal | active |
| qa.ui.repository-list.calendar-range-across-years-label | ui | long-content | A range spread over five years reads whole on the chip and on the Custom range row, or is cut with its full text on hover | actor.lawyer | bug | Normal | active |
| qa.ui.repository-list.long-content-chip-menu-with-many-values | ui | long-content | A Counterparty chip with many names keeps its menu inside the window and scrolls inside itself | actor.legal-admin | pm | Normal | active |
| qa.ui.repository-list.long-content-several-counterparty-names-plus-n | ui | long-content | A document holding several counterparty names shows the first name and ' +N', and hovering shows every name | actor.legal-admin | bug | Normal | active |
| qa.ui.repository-list.narrow-1024-and-768-no-overflow | ui | narrow | At 1024 and 768 px wide the toolbar, the headings and the row menu stay whole and inside the window | actor.lawyer | pm | Normal | active |
| qa.ui.repository-list.calendar-next-month-crosses-the-year | ui | normal | Next month from December shows January of the next year, with Monday as the first weekday column | actor.lawyer | bug | Normal | active |
| qa.ui.repository-list.normal-first-view-toolbar-and-columns | ui | normal | The Repository list draws its heading, Upload, All N, the five chips in order, Group, Search documents and the six column headings | actor.lawyer | bug | Normal | active |
| qa.ui.repository-list.rail-repository-item-after-intake | ui | normal | The rail shows Repository right after Intake, no Vault item, and pressing it opens the list at /repository | actor.lawyer | bug | Normal | active |
| qa.ui.repository-list.share-legal-admin-not-listed-one-by-one | ui | normal | A Legal Admin who opens Share on a document she does not own sees the owner and the Viewers, and is not listed herself | actor.legal-admin | bug | Privacy | active |
| qa.ui.repository-list.calendar-apply-closes-the-menu | ui | transition | After Apply the End date menu closes and the list shows the new range at once | actor.lawyer | pm | Normal | active |
| qa.ui.repository-list.share-close-gives-the-list-back-as-it-was | ui | transition | Closing Share shows the list behind exactly as it was: the same filters, search, grouping, sort and scroll | actor.lawyer | bug | Normal | active |
| qa.ui.repository-list.transition-back-from-details-keeps-scroll-place | ui | transition | Back from a document opened far down the list returns to the same place in the list, not the top | actor.legal-admin | pm | Normal | active |
| qa.ui.repository-list.transition-regroup-never-flashes-empty | ui | transition | Switching from Group: Counterparty to Group: Type never shows 'No documents yet.' or an empty table for a beat | actor.lawyer | pm | Normal | active |
| qa.ui.repository-list.calendar-range-row-remove-x | ui | words | Once a range is applied, an × beside the range row removes the range alone | actor.lawyer | pm | Normal | active |
| qa.ui.repository-list.share-words-title-sections-and-copy-link | ui | words | The Share dialog's words read as the book names them: the title, Invite people, People with access (n), General access, Restricted, and Copy Link | actor.lawyer | bug | Normal | active |
| qa.ui.repository-list.words-row-menu-items-and-order | ui | words | An owner's row menu reads View details, Share, Download, a divider, Delete, in that order | actor.lawyer | bug | Normal | active |
| qa.ui.repository-list.words-search-no-match-quotes-the-trimmed-text | ui | words | A search with spaces around it reads 'Nothing matches “<text>”' with the text trimmed, in curly quotes | actor.lawyer | bug | Normal | active |

## Redline a contract on the web Review screen (`feat.web-review-redline`, part-7-contracts)

50 cases: ui 14, flow 23, access 11, api 2.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.web-review-redline.back-button | access | back | Leaving Review and coming back with the browser back button keeps the decisions made | actor.lawyer | bug | Normal | active |
| qa.access.web-review-redline.deep-link-newest-theirs | access | deep-link | Review opened straight from its address shows the newest counterparty version with text, marks and all | actor.lawyer | bug | Normal | active |
| qa.access.web-review-redline.large-edit | access | large-input | An edit of about 20,000 characters saves whole and its History row keeps both versions | actor.lawyer | pm | Normal | active |
| qa.access.web-review-redline.offline-accept | access | offline | Pressing Accept with the network off says it could not save and leaves the card open | actor.lawyer | pm | Normal | active |
| qa.access.web-review-redline.reload-keeps-work | access | reload | A reload keeps every accept, reject and edit, and History lists them newest first | actor.lawyer | bug | One-way door | active |
| qa.access.web-review-redline.ripple-finish-document-current | access | ripple | After Finish review, the new version names the same document; whether the document's current version moves to it is not decided | actor.lawyer | pm | One-way door | active |
| qa.access.web-review-redline.second-tab-sees-same-state | access | second-tab | A decision in one tab is shown in a second tab once it reloads | actor.lawyer | bug | Normal | active |
| qa.access.web-review-redline.slow-network-double-press | access | slow-network | On a slow network, pressing Accept twice writes one decision, not two | actor.lawyer | pm | Normal | active |
| qa.access.web-review-redline.who-may-lawyer | access | who-may | A lawyer on the Legal side sees and can use every redline control | actor.lawyer | bug | One-way door | active |
| qa.access.web-review-redline.who-may-non-legal-api-refused | access | who-may | A redline write sent by hand by a non-Legal person is refused and writes nothing | actor.requester | bug | One-way door | active |
| qa.access.web-review-redline.who-may-non-legal-refused | access | who-may | A signed-in person not on the Legal side is offered no redline control and is told why | actor.requester | bug | One-way door | active |
| qa.api.web-review-redline.start-gate-passes-legal-side-any-level | api | who-may | A review start sent by a Legal Senior who is not an admin, a Legal Junior and a Legal Admin passes the Legal-side gate (stops at the next check, not with the Legal-side reason) and writes nothing | actor.lawyer-2 | bug | One-way door | active |
| qa.api.web-review-redline.start-refused-non-legal | api | who-may | A review start sent by a person on the Non-Legal side, Senior or Junior, is refused with the Legal-side reason and writes no review clause, no review stamp and no activity | actor.requester | bug | One-way door | active |
| qa.flow.web-review-redline.edit-only-one-clause | flow | after | Saving an edit to one clause changes no other clause | actor.lawyer | bug | Normal | active |
| qa.flow.web-review-redline.finish-leaves-rejected-out | flow | after | The version Finish review saves leaves every rejected change out | actor.lawyer | bug | One-way door | active |
| qa.flow.web-review-redline.show-and-track-save-nothing | flow | after | Switching Show changes or Track changes writes no record | actor.lawyer | bug | Normal | active |
| qa.flow.web-review-redline.edit-bad-input-markup | flow | bad-input | Words typed into an edit that look like a script-bearing tag are kept as words, never drawn as markup | actor.lawyer | bug | Normal | active |
| qa.flow.web-review-redline.edit-empty-input | flow | empty-input | Saving an edit that empties the clause, or changes nothing, is not in the book | actor.lawyer | pm | Normal | active |
| qa.flow.web-review-redline.accept-all-half-way | flow | half-way | When Accept all fails part way, the screen and the record agree on which changes were accepted | actor.lawyer | pm | One-way door | active |
| qa.flow.web-review-redline.reject-all-half-way | flow | half-way | When Reject all fails part way, the screen and the record agree on which changes were dropped | actor.lawyer | pm | One-way door | active |
| qa.flow.web-review-redline.accept-all | flow | happy | Accept all accepts every open change across every clause and writes one history row per change | actor.lawyer | bug | Normal | active |
| qa.flow.web-review-redline.accept-one | flow | happy | Accept on one card makes the change part of the clause, closes the card and turns Edit on | actor.lawyer | bug | Normal | active |
| qa.flow.web-review-redline.edit-tracked | flow | happy | With Track changes on, a saved edit becomes a new suggestion card and the text is unchanged until accepted | actor.lawyer | bug | Normal | active |
| qa.flow.web-review-redline.edit-untracked | flow | happy | With Track changes off, a saved edit replaces the words with no card, and History keeps the words before and after | actor.lawyer | pm | Law | active |
| qa.flow.web-review-redline.finish-saves-new-version | flow | happy | Finish review saves the reviewed text as a new version numbered one above the newest, and no earlier version changes | actor.lawyer | bug | One-way door | active |
| qa.flow.web-review-redline.reject-all | flow | happy | Reject all drops every open change and the text reads as it did before them | actor.lawyer | bug | Normal | active |
| qa.flow.web-review-redline.reject-one | flow | happy | Reject on one card drops the change: inserted words go, deleted words come back | actor.lawyer | bug | Normal | active |
| qa.flow.web-review-redline.restore-original | flow | happy | Restore original puts the counterparty words back and opens their suggestions again | actor.lawyer | bug | One-way door | active |
| qa.flow.web-review-redline.history-newest-first | flow | history | Each accept, reject and edit writes one History row naming the clause and the change, listed newest first | actor.lawyer | bug | Normal | active |
| qa.flow.web-review-redline.restore-keeps-history | flow | history | Restore original writes one more History row and deletes none | actor.lawyer | bug | One-way door | active |
| qa.flow.web-review-redline.no-text-nothing-to-redline | flow | linked-gone | A contract whose versions hold no text offers no redline action, and Finish review has nothing to save | actor.lawyer | bug | Normal | active |
| qa.flow.web-review-redline.edit-refused-while-open | flow | not-allowed | Edit cannot be opened on a clause with an open card until the card is decided | actor.lawyer | bug | Normal | active |
| qa.flow.web-review-redline.finish-with-open-changes | flow | not-allowed | Finish review with suggestions still open is refused, naming how many are open | actor.lawyer | pm | One-way door | active |
| qa.flow.web-review-redline.contract-not-found | flow | not-found | Review opened for a contract key that does not exist says so and offers no redline control | actor.lawyer | pm | Normal | active |
| qa.flow.web-review-redline.same-clause-two-sessions | flow | same-time | A second Reject on a suggestion already accepted elsewhere is refused and the clause reloads | actor.lawyer | pm | Normal | active |
| qa.flow.web-review-redline.accept-all-too-many | flow | too-many | Accept all over 200 open suggestions accepts every one and writes 200 History rows | actor.lawyer | bug | Normal | active |
| qa.ui.web-review-redline.deleted-item-history-author-gone | ui | deleted-item | A History row whose author can no longer be read shows a plain deleted state, not a raw id | actor.lawyer | bug | Normal | active |
| qa.ui.web-review-redline.empty-no-open-changes | ui | empty | A contract with text but no open suggestion shows no card; what Accept all and Reject all show then is not in the book | actor.lawyer | pm | Normal | active |
| qa.ui.web-review-redline.empty-no-version-text | ui | empty | A contract with no version text says it has no text to show, and offers nothing to accept, reject or edit | actor.lawyer | bug | Normal | active |
| qa.ui.web-review-redline.error-clauses-read-fails | ui | error | When the clause read fails, the clause panel says so and the contract text still shows | actor.lawyer | bug | Normal | active |
| qa.ui.web-review-redline.error-redline-save-fails | ui | error | When an Accept cannot be saved, the screen says why and the card stays open | actor.lawyer | pm | Normal | active |
| qa.ui.web-review-redline.keyboard-cards | ui | keyboard | Accept and Reject on a card are reachable by Tab and pressed by Enter | actor.lawyer | pm | Normal | active |
| qa.ui.web-review-redline.loading-held-read | ui | loading | While the contract is read the screen says Loading the review…, and a fast read does not flash it | actor.lawyer | bug | Normal | stale |
| qa.ui.web-review-redline.long-content-many-cards | ui | long-content | A contract with 60 open suggestions and a 2,000-word clause draws every card and wraps the text | actor.lawyer | pm | Normal | active |
| qa.ui.web-review-redline.narrow-1024-768 | ui | narrow | At 1024 and 768 wide every redline control stays on screen and unclipped | actor.lawyer | pm | Normal | active |
| qa.ui.web-review-redline.edit-off-while-open | ui | normal | A clause with an open card draws its Edit off; a clause with none draws Edit on | actor.lawyer | bug | Normal | active |
| qa.ui.web-review-redline.normal-cards-and-controls | ui | normal | The Review screen draws one suggestion card per open change, each with Accept and Reject, and the redline controls around them | actor.lawyer | bug | Normal | active |
| qa.ui.web-review-redline.transition-card-closes | ui | transition | After Accept the card closes without a jump, and focus lands on a sensible next control | actor.lawyer | pm | Normal | active |
| qa.ui.web-review-redline.transition-show-changes | ui | transition | Show changes off draws the clean text and on draws the marked-up text, with no reload | actor.lawyer | bug | Normal | active |
| qa.ui.web-review-redline.words-controls | ui | words | Every redline control reads the words the book gives it, letter for letter | actor.lawyer | bug | Normal | active |

## The app's settings (`feat.settings-app`, part-9-settings)

87 cases: ui 24, flow 14, access 17, api 32.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.settings-app.back-with-settings-open | access | back | Browser Back while Settings is open goes to a known place and leaves no backdrop drawn | actor.lawyer | pm | Normal | active |
| qa.access.settings-app.deep-link-old-settings-address | access | deep-link | An old /settings address opens the Settings modal over Home, on General | actor.lawyer | bug | Normal | active |
| qa.access.settings-app.large-input-create-boxes-stop-at-100-and-1024 | access | large-input | Typing or pasting past 100 characters in Skill name, or 1024 in Description, stops at the limit on screen with no word to say why | actor.lawyer | pm | Normal | active |
| qa.access.settings-app.large-input-instructions-at-and-over-8000 | access | large-input | Instructions of exactly 8,000 characters save; 8,001 are refused with the too-long sentence | actor.lawyer | pm | Normal | active |
| qa.access.settings-app.large-input-long-skills-list-count-matches | access | large-input | With every workspace skill listed, the list scrolls inside the modal and the count beside Skills equals the rows | actor.lawyer | bug | Normal | active |
| qa.access.settings-app.offline-upload-says-why-under-the-title | access | offline | An .md upload made offline says 'The skill was not saved. Try again.' in red under the tab's title, and adds nothing | actor.lawyer | bug | Normal | active |
| qa.access.settings-app.part-way-a-chat-after-the-skill-is-deleted | access | part-way | A chat that loaded a skill keeps its earlier answer after the skill is deleted, and its next turn does not load it | actor.lawyer | bug | Part-way | active |
| qa.access.settings-app.reload-with-settings-open | access | reload | Reloading the page while Settings is open, after a save, keeps the saved value and lands on a known screen | actor.lawyer | pm | Normal | active |
| qa.access.settings-app.slow-network-create-says-creating-and-holds | access | slow-network | On slow 3G, Create skill reads Creating… and is off, the dialog cannot be closed, and exactly one skill is made | actor.lawyer | bug | Normal | active |
| qa.access.settings-app.slow-network-delete-says-deleting-and-holds | access | slow-network | On slow 3G, Delete reads Deleting… and is off and the question cannot be closed until the delete answers | actor.lawyer | bug | Normal | active |
| qa.access.settings-app.legal-admin-adds-a-skill-r | access | who-may | A legal admin may add a skill; it is theirs (You, with a ⋮ menu), and a lawyer sees it as Admin with no ⋮ menu | actor.legal-admin | bug | Normal | active |
| qa.access.settings-app.legal-admin-cannot-change-a-lawyers-skill | access | who-may | A legal admin sees a lawyer's skill read-only with Author Admin, and a hand-sent change or delete is refused | actor.legal-admin | bug | One-way door | active |
| qa.access.settings-app.legal-admin-downloads-the-add-in-file-r | access | who-may | A legal admin may press Download on the Add-In card and gets clavia-word-add-in.xml for the app they are in | actor.legal-admin | bug | Normal | active |
| qa.access.settings-app.legal-admin-sees-the-same-not-connected-words | access | who-may | A legal admin sees the same Not connected and Ask your admin to set this up. on SharePoint and DocuSign, with no button | actor.legal-admin | bug | Normal | active |
| qa.access.settings-app.requester-adds-a-skill | access | who-may | A requester may add a skill, and it is listed as theirs | actor.requester | bug | Normal | active |
| qa.access.settings-app.requester-changes-own-skill-r | access | who-may | A requester may change a skill they added: Save writes it and the editor closes | actor.requester | bug | Normal | active |
| qa.access.settings-app.requester-deletes-own-skill-r | access | who-may | A requester may delete a skill they added, after the Delete Skill question | actor.requester | bug | Normal | active |
| qa.api.settings-app.company-name-over-120-is-refused | api | bad-input | A legal admin's 130-character company name is refused and the stored company is unchanged | actor.legal-admin | pm | Normal | active |
| qa.api.settings-app.profile-name-over-120-is-refused | api | bad-input | A 130-character full name is refused with the book's sentence and the stored name is unchanged | actor.requester | pm | Normal | active |
| qa.api.settings-app.profile-unknown-field-is-refused | api | bad-input | A save naming a field other than the four is refused and writes nothing | actor.lawyer-junior | bug | Normal | active |
| qa.api.settings-app.skill-create-name-taken-ignoring-case-and-spaces | api | bad-input | A create whose name matches an existing Clavia skill once case and end spaces are ignored is refused | actor.lawyer | bug | Normal | active |
| qa.api.settings-app.skill-edit-to-a-name-already-taken-is-refused | api | bad-input | Saving a skill under the name of another Clavia skill is refused and both skills stay as they were | actor.lawyer | bug | Normal | active |
| qa.api.settings-app.profile-blank-alias-is-saved-blank | api | empty-input | An alias of only spaces is saved blank, so the screens fall back to the platform username | actor.lawyer-junior | pm | Normal | active |
| qa.api.settings-app.skill-create-blank-name-or-line-break-is-refused | api | empty-input | A create with a name of only spaces, or a name with a line break, is refused with the book's sentence | actor.requester-2 | bug | Normal | active |
| qa.api.settings-app.skill-edit-empty-description-is-refused | api | empty-input | A save with an empty description is refused and the stored description stays | actor.lawyer | bug | Normal | active |
| qa.api.settings-app.profile-alias-trimmed-instructions-kept-as-typed | api | happy | A lawyer's saved alias loses its end spaces and the instructions are stored exactly as typed | actor.lawyer-2 | pm | Normal | active |
| qa.api.settings-app.skill-create-name-with-a-colon-and-a-quote | api | happy | A lawyer's new skill keeps a colon, a # and quotes in its name, and its SKILL.md is built from the boxes | actor.lawyer | bug | Normal | active |
| qa.api.settings-app.skill-edit-plain-body-keeps-name-and-description | api | happy | A lawyer's save of a plain body keeps the skill's name and description and rebuilds the front matter | actor.lawyer | bug | Normal | active |
| qa.api.settings-app.skill-delete-twice-says-it-is-gone | api | linked-gone | A second delete of a skill already deleted answers 'That skill is gone' | actor.lawyer | bug | Normal | active |
| qa.api.settings-app.skill-edit-a-skill-that-is-gone | api | linked-gone | Saving a skill that was deleted is refused with 'That skill is gone' and makes no new skill | actor.lawyer | bug | Normal | active |
| qa.api.settings-app.company-lawyer-not-admin-is-refused | api | not-allowed | A lawyer who is not a legal admin cannot change the company name through the save call | actor.lawyer-2 | bug | One-way door | active |
| qa.api.settings-app.profile-save-naming-another-id-writes-only-the-callers-row | api | not-allowed | A save that names another person's id still writes only the caller's own row | actor.requester-2 | bug | Privacy | active |
| qa.api.settings-app.skill-legal-admin-cannot-change-or-delete-a-lawyers | api | not-allowed | A legal admin's update and delete of a lawyer's skill are refused and the skill stays as it was | actor.legal-admin | bug | One-way door | active |
| qa.api.settings-app.skill-requester-cannot-change-or-delete-a-lawyers | api | not-allowed | A requester's update and delete of a lawyer's skill are refused and the skill stays as it was | actor.requester | bug | One-way door | active |
| qa.api.settings-app.profile-two-saves-at-once-one-stands | api | same-time | Two alias saves sent at the same moment leave one row holding one of the two values | actor.requester-2 | bug | Normal | active |
| qa.api.settings-app.skill-two-creates-of-one-name-at-once | api | same-time | Two creates of the same skill name sent at the same moment leave at most one skill with that name | actor.lawyer | bug | Normal | active |
| qa.api.settings-app.profile-instructions-8000-kept-8001-refused | api | too-many | Instructions of exactly 8,000 characters are kept whole and 8,001 are refused | actor.legal-admin | pm | Normal | active |
| qa.api.settings-app.skill-create-name-101-or-description-1025-is-refused | api | too-many | A 101-character skill name and a 1,025-character description are each refused with a sentence naming the limit | actor.requester-2 | pm | Normal | active |
| qa.api.settings-app.connections-status-is-yes-or-no-and-the-same-for-everyone | api | who-may | The organization connection status answers the same yes or no to a requester and a legal admin, with no secret in it | actor.requester | pm | Normal | active |
| qa.api.settings-app.profile-legal-admin-saves-own-full-name | api | who-may | A legal admin saves their own full name, trimmed, on their own row | actor.legal-admin | bug | Normal | active |
| qa.api.settings-app.profile-requester-saves-own-alias | api | who-may | A requester saves what Clavia should call them on their own row, and the other fields stay | actor.requester | bug | Normal | active |
| qa.api.settings-app.skill-lawyer-deletes-own | api | who-may | A lawyer deletes their own skill and the row is gone | actor.lawyer | bug | Normal | active |
| qa.api.settings-app.skill-lawyer-not-admin-adds-one-as-its-author | api | who-may | A lawyer who is not a legal admin adds a skill, stored as theirs and scoped to Clavia only | actor.lawyer-2 | bug | Normal | active |
| qa.api.settings-app.skill-legal-admin-adds-one-as-its-author | api | who-may | A legal admin adds a skill, stored as theirs and scoped to Clavia only | actor.legal-admin | bug | Normal | active |
| qa.api.settings-app.skill-legal-admin-changes-own | api | who-may | A legal admin saves a change to their own skill | actor.legal-admin | bug | Normal | active |
| qa.api.settings-app.skill-legal-admin-deletes-own | api | who-may | A legal admin deletes their own skill and the row is gone | actor.legal-admin | bug | Normal | active |
| qa.api.settings-app.skill-requester-adds-one-as-its-author | api | who-may | A requester adds a skill, stored as theirs and scoped to Clavia only | actor.requester | bug | Normal | active |
| qa.api.settings-app.skill-requester-changes-own | api | who-may | A requester saves a change to their own skill; owner and scope stay | actor.requester | bug | Normal | active |
| qa.api.settings-app.skill-requester-deletes-own | api | who-may | A requester deletes their own skill and the row is gone | actor.requester | bug | Normal | active |
| qa.flow.settings-app.connect-sharepoint-elsewhere-points-at-the-row | flow | after | Connect SharePoint on the Repository's Upload menu opens Settings on Connectors with the SharePoint row pointed at | actor.lawyer | bug | Normal | active |
| qa.flow.settings-app.a-company-name-over-120-is-refused | flow | bad-input | A legal admin's 130-character company name is refused with 'The company name can be at most 120 characters. Nothing was saved.' | actor.legal-admin | pm | Normal | active |
| qa.flow.settings-app.a-name-over-120-is-refused | flow | bad-input | A 130-character full name is refused with the too-long sentence under the boxes, the box keeps it, and the stored name stays | actor.lawyer | pm | Normal | active |
| qa.flow.settings-app.edit-to-a-name-already-taken-is-refused | flow | bad-input | Saving a skill whose front matter now names another Clavia skill is refused, and the editor keeps the text | actor.lawyer | bug | Normal | active |
| qa.flow.settings-app.edit-with-an-empty-description-is-refused | flow | empty-input | Saving a SKILL.md whose front matter has description "" is refused with 'A skill needs a description. Nothing was saved.' | actor.lawyer | bug | Normal | active |
| qa.flow.settings-app.upload-md-with-a-name-and-no-description-opens-the-dialog | flow | empty-input | An uploaded .md file whose front matter has a name and no description opens Create a skill filled with the name, and adds nothing yet | actor.lawyer | bug | Normal | active |
| qa.flow.settings-app.delete-fails-half-way-keeps-the-skill | flow | half-way | A delete whose call drops says 'The skill was not deleted. Try again.' in the question, and the skill stays listed | actor.lawyer | pm | Normal | active |
| qa.flow.settings-app.edit-save-fails-half-way-keeps-the-text | flow | half-way | A skill save whose call drops says 'The skill was not saved. Try again.' under SKILL.md, keeps the text and leaves the editor open | actor.lawyer | pm | Normal | active |
| qa.flow.settings-app.create-name-with-a-colon-and-a-quote | flow | happy | A skill whose name holds a colon, a # and a quote is stored with those characters inside its front matter, and its body is '# <name>', a blank line and the description | actor.lawyer | bug | Normal | active |
| qa.flow.settings-app.edit-with-no-front-matter-keeps-name-and-description | flow | happy | Saving a SKILL.md with the front matter removed keeps the skill's name and description and rebuilds the front matter | actor.lawyer | bug | Normal | active |
| qa.flow.settings-app.outlook-connect-opens-the-platform-page | flow | happy | With no Outlook connection of their own, Connect on the Outlook row opens the platform's connect page for Outlook on the app's own route | actor.lawyer | bug | Normal | active |
| qa.flow.settings-app.save-call-me-and-instructions-as-typed | flow | happy | What should Clavia call you? is saved trimmed, and Instructions for Clavia is saved exactly as typed, line breaks and end spaces kept | actor.lawyer | pm | Normal | active |
| qa.flow.settings-app.two-tabs-create-the-same-name | flow | same-time | Two tabs creating the same skill name: the first is added, the second is refused with the name-taken sentence and keeps what was typed | actor.lawyer | bug | Normal | active |
| qa.flow.settings-app.a-skill-over-100000-characters-is-refused | flow | too-many | Saving a SKILL.md longer than 100,000 characters is refused with a sentence that names the limit and ends 'Nothing was saved.' | actor.lawyer | pm | Normal | active |
| qa.ui.settings-app.empty-profile-with-no-row-shows-the-username | ui | empty | With no profile row, Full Name and What should Clavia call you? hold the platform username, the avatar shows its first letter, and Instructions shows its placeholder | actor.lawyer | bug | Normal | active |
| qa.ui.settings-app.empty-search-with-no-match | ui | empty | A search no skill matches shows 'No skills match your search', not a blank table and not 'No skills yet' | actor.lawyer | bug | Normal | active |
| qa.ui.settings-app.error-connectors-read-fails | ui | error | When a connection's state cannot be read, its row says Couldn’t check this connection. Try again later. with no mark and no button | actor.lawyer | bug | Normal | active |
| qa.ui.settings-app.error-skills-list-read-fails | ui | error | When the skills list cannot be read, the table says The skills could not be loaded. Close Settings and open it again. | actor.lawyer | bug | Normal | active |
| qa.ui.settings-app.keyboard-escape-closes-a-skill-dialog-not-settings | ui | keyboard | Escape in Create a skill, the skill editor or Delete Skill closes that dialog and leaves Settings open on Skills | actor.lawyer | bug | Normal | active |
| qa.ui.settings-app.keyboard-escape-empties-the-search | ui | keyboard | Escape in the skills search empties the box and shows every row again, without closing Settings | actor.lawyer | bug | Normal | active |
| qa.ui.settings-app.keyboard-tab-order-and-escape | ui | keyboard | On General, Tab walks Full Name, What should Clavia call you? and Instructions for Clavia in order, skips the disabled Company name, and Escape closes the modal | actor.lawyer | bug | Normal | active |
| qa.ui.settings-app.loading-connectors-checking-then-a-state | ui | loading | While a connection's state is read, its row shows a spinner labelled Checking… and no mark or button, then its state | actor.lawyer | bug | Normal | active |
| qa.ui.settings-app.loading-profile-boxes-off-until-the-row-answers | ui | loading | On a slow read the three profile boxes are off until the profile row answers, then fill with the saved values | actor.lawyer | bug | Normal | active |
| qa.ui.settings-app.loading-skills-spinner-then-rows | ui | loading | While the skills list is read, the table shows a spinner, not 'No skills yet' | actor.lawyer | bug | Normal | active |
| qa.ui.settings-app.long-content-long-skill-name-and-subtitle | ui | long-content | A 100-character skill name stays inside its row, and the Skills subtitle stays on one line cut with … | actor.lawyer | bug | Normal | active |
| qa.ui.settings-app.narrow-skills-connectors-and-create-dialog-at-768 | ui | narrow | At 1024 and 768 px wide, Skills, Connectors, Get App & Extension and Create a skill fit with no sideways scroll and no clipped control | actor.lawyer | pm | Normal | active |
| qa.ui.settings-app.normal-connectors-three-rows-each-one-state | ui | normal | Connectors lists Outlook, SharePoint and DocuSign in that order, each with exactly one of Connected, Not connected or Connect | actor.lawyer | bug | Normal | active |
| qa.ui.settings-app.normal-four-tabs-in-order-general-first | ui | normal | Settings shows exactly four tabs, General, Connectors, Skills, Get App & Extension, and General holds Profile above Workspace | actor.lawyer | bug | Normal | active |
| qa.ui.settings-app.normal-search-every-word-any-order | ui | normal | The skills search keeps a row when every typed word is in its name or description, in any order, and leaves the count alone | actor.lawyer | bug | Normal | active |
| qa.ui.settings-app.normal-skills-list-heading-count-and-columns | ui | normal | Skills shows its title with a count equal to the rows, the subtitle, and the columns Skill, Last Updated and Author, newest change first | actor.lawyer | bug | Normal | active |
| qa.ui.settings-app.rail-settings-opens-the-modal-over-the-page | ui | normal | The account menu's Settings opens the Settings modal over the page the person is on, on General | actor.lawyer | bug | Normal | active |
| qa.ui.settings-app.transition-close-leaves-the-page-as-it-was | ui | transition | Closing Settings with the cross, Escape or a click outside leaves the page behind it where it was | actor.lawyer | bug | Normal | active |
| qa.ui.settings-app.transition-tab-click-saves-the-left-box | ui | transition | Typing in Full Name and clicking another tab saves the change, as leaving the box does | actor.lawyer | bug | Normal | active |
| qa.ui.settings-app.words-connectors-and-get-app-headings | ui | words | The Connectors and Get App & Extension headings and lines, which the book does not name, are read and listed for the PM | actor.lawyer | pm | Normal | active |
| qa.ui.settings-app.words-editor-and-delete-question | ui | words | The skill editor and Delete Skill read exactly as the book's rows | actor.lawyer | bug | Normal | active |
| qa.ui.settings-app.words-general-labels-and-placeholders | ui | words | General's labels, line and placeholders read exactly as the book's rows | actor.lawyer | bug | Normal | active |
| qa.ui.settings-app.words-instructions-promise-not-kept | ui | words | The line 'Clavia will keep these instructions in mind across all chats' promises what no chat does yet | actor.lawyer | pm | Normal | active |
| qa.ui.settings-app.words-skills-add-menu-and-create-dialog | ui | words | Add Skill's menu and Create a skill read exactly as the book's rows, with a red * after each label | actor.lawyer | bug | Normal | active |

## Intake settings (`feat.settings-intake`, part-9-settings)

32 cases: ui 2, flow 18, access 6, api 6.

| id | category | state | title | actor | review | severity | status |
|---|---|---|---|---|---|---|---|
| qa.access.settings-intake.back-after-an-old-address-does-not-reopen-it | access | back | Browser Back after an old /settings/rules address returns to the page before it, not to the old address again | actor.lawyer | pm | Normal | active |
| qa.access.settings-intake.old-intake-addresses-open-the-modal-over-home | access | deep-link | An old /settings/rules, /settings/intake or /settings/channels address opens the Settings modal over Home, on General | actor.lawyer | bug | Normal | active |
| qa.access.settings-intake.a-deleted-request-number-is-never-handed-out-again | access | ripple | Deleting a test request leaves the counter where it was, and the next request takes the next counter number, never the deleted one | actor.lawyer | bug | One-way door | active |
| qa.access.settings-intake.two-tabs-submit-at-once-get-two-numbers | access | second-tab | Two tabs that press Submit Request in the same second get two different numbers and the counter rises by two | actor.lawyer | bug | Normal | active |
| qa.access.settings-intake.legal-admin-finds-no-intake-control | access | who-may | A legal admin, the one actor this feature names, finds no control in Settings that changes an intake setting or turns a routing rule on or off | actor.legal-admin | bug | Normal | active |
| qa.access.settings-intake.the-requester-view-gets-the-row-with-no-person-in-it | access | who-may | The requester view's read of the settings row carries no person's name or address in its who-may-ask column | actor.requester | pm | Privacy | active |
| qa.api.settings-intake.a-form-request-is-missing-the-labels-the-row-holds-for-its-type | api | happy | A form NDA filed with no details is stored with the row's NDA labels as missing, and no ready mark | actor.requester | bug | Normal | active |
| qa.api.settings-intake.one-row-keyed-default-and-no-other | api | happy | The settings store holds exactly one row, and a read keyed default returns that row | actor.lawyer | bug | Normal | active |
| qa.api.settings-intake.raising-the-counter-writes-no-activity-line | api | history | Filing a request writes no activity line naming the counter, and none against the settings row | actor.lawyer | bug | Normal | active |
| qa.api.settings-intake.a-deleted-request-leaves-the-counter-and-its-number-stays-used | api | ripple | Deleting a request does not walk the counter back, the deleted number reads not found, and the next request gets a different number | actor.lawyer | bug | One-way door | active |
| qa.api.settings-intake.two-creates-at-once-get-two-numbers | api | same-time | Two requests filed at the same moment are both stored, with two different numbers | actor.lawyer | bug | Normal | active |
| qa.api.settings-intake.a-requester-reads-the-row-with-no-address-in-who-may-ask | api | who-may | A requester's read of the settings row returns the one row, and its who-may-ask column holds no email address | actor.requester | pm | Privacy | active |
| qa.flow.settings-intake.a-rule-switched-off-in-the-record-is-passed-over | flow | after | Switching the test routing rule off in the record means the next submission is not routed by it | actor.requester | bug | Normal | active |
| qa.flow.settings-intake.send-for-signature-reads-the-signing-column-the-book-calls-unread | flow | after | The request page's Send for signature reads the settings row's signing column, which the book says nothing reads | actor.lawyer | pm | Normal | active |
| qa.flow.settings-intake.switching-the-acknowledgement-off-changes-nothing-that-runs | flow | after | With ack switched off on the row, a new request's thread and replies are the same as with it on | actor.lawyer | pm | Normal | active |
| qa.flow.settings-intake.an-unknown-timezone-dates-in-utc-and-an-empty-one-in-kolkata | flow | bad-input | With the timezone column set to a value that is not a timezone, a due date is set at 17:00 UTC; emptied, at 17:00 Asia/Kolkata | actor.requester | bug | Normal | active |
| qa.flow.settings-intake.an-unreadable-cutoff-is-read-as-five-pm | flow | bad-input | With the cutoff set to words that are not a time, an ask before 17:00 counts from today and one after counts from the next working day | actor.requester | bug | Normal | active |
| qa.flow.settings-intake.the-settings-save-refuses-a-part-it-does-not-know | flow | bad-input | The settings window's save refuses a part other than settings, signRules or apRules, and a value that is not a list or map | actor.legal-admin | pm | Normal | active |
| qa.flow.settings-intake.a-deal-with-no-currency-takes-the-row-currency-then-gbp | flow | empty-input | An ask carrying a deal value with no currency is stored in the row's currency, and in GBP when the row has none | actor.lawyer | bug | Normal | active |
| qa.flow.settings-intake.empty-working-days-count-monday-to-friday | flow | empty-input | With the working days list emptied, a due date skips Saturday and Sunday | actor.requester | bug | Normal | active |
| qa.flow.settings-intake.a-run-that-breaks-gives-its-number-back-only-if-still-last | flow | half-way | A submission undone part way lowers the counter by one only when no later submission has taken the next number | actor.lawyer | bug | Part-way | active |
| qa.flow.settings-intake.a-form-request-lists-what-its-type-is-missing | flow | happy | A form request of a type the row has details for stores the labels it lacks as missing, and no ready mark | actor.lawyer | bug | Normal | active |
| qa.flow.settings-intake.a-rule-with-no-days-takes-the-default-due-days | flow | happy | When the rule that fits names no days, the due date uses the row's default due days, and five working days when that is empty | actor.requester | bug | Normal | active |
| qa.flow.settings-intake.every-reader-asks-for-the-one-default-row | flow | happy | Every screen that reads the intake settings asks for the one row keyed default and takes one | actor.lawyer | bug | Normal | retired |
| qa.flow.settings-intake.the-one-save-writes-only-its-part | flow | happy | The settings window's save writes only the named part of design and leaves every other column of the row as it was | actor.legal-admin | bug | Normal | active |
| qa.flow.settings-intake.the-routing-rule-record-routes-a-gated-submit | flow | happy | A test routing rule written in the routing rule record, first and on, is the rule a form submission ends up routed by | actor.requester | bug | Normal | active |
| qa.flow.settings-intake.raising-the-counter-writes-no-history-of-its-own | flow | history | Submitting a request writes no history row about the settings row, and no activity line names the counter | actor.lawyer | bug | Normal | active |
| qa.flow.settings-intake.a-direct-create-still-routes-from-the-settings-window | flow | linked-gone | A request made by the assistant's own submit tool, which calls the create run directly, is routed from design.settings and not from the record | actor.requester | bug | Normal | active |
| qa.flow.settings-intake.a-create-with-no-row-falls-back-on-every-default | flow | not-found | A request submitted while no row is keyed default is dated and numbered from the defaults written into the run | actor.lawyer | bug | Normal | active |
| qa.flow.settings-intake.the-settings-save-with-no-row-refuses | flow | not-found | The settings window's save, run with no row keyed default, refuses with its own words and writes nothing | actor.legal-admin | bug | Normal | active |
| qa.ui.settings-intake.intake-list-has-no-settings-cog | ui | normal | The Intake list shows no Intake settings cog beside New Request | actor.lawyer | bug | Normal | active |
| qa.ui.settings-intake.settings-modal-has-no-intake-tab | ui | words | The Settings modal lists exactly four tabs and none of them is an Intake, Channels, Request details or Routing rules page | actor.lawyer | bug | Normal | active |

