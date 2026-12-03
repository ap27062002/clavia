---
slice: slice.lb-1993-template-chat-header-link
bug: bug.template-chat-has-no-way-back-to-its-template
finder: finder-by-thing
angle: by thing
kind_of_miss: a chat whose subject sits beside it was never booked as a screen, so its header has no control back to that subject
---

In my words: when a thing has a conversation of its own that is drawn with the thing docked beside it, the book
listed the thing's actions and the canvas open, but never wrote that conversation down as a screen. With no screen
row, nobody asked for its header's controls, so once the thing beside it is closed the only way back is a card under
some reply (or nothing). I walked every thing page (00-about.md of every part) and asked, for each, whether it is
the subject of such a chat.

| place | why it may be the same miss |
|---|---|
| legal-review-chat.open-a-table | A review table "lives beside one chat" (legal-review-chat 00-about) and × Close table (screen.review-table.close) closes it, yet the review-table chat has no screen row in screens/part-10-review-tables.md (only screen.review-table, "beside its chat") and open-a-table's started_from names screen.bot-turn.artifact-card and list rows, no chat-header control to bring a closed table back |
| legal-review-chat.f.open-table | The table open beside the chat is a per-person field that × Close table clears; the book says what Clavia acts on while none is open (open-a-table "While a chat holds tables but none is open beside it") but never a header control or Outputs and files list in the chat that reopens one of the chat's tables |
| canvas.open-request | The request draft chat (/chat/rq-ses-<id>, fe:clavia/chat/ThreadScreen.tsx "if (draft) openArtifact(requestDraftArtifact(draft), { route: pathname })") is not booked as a screen of its own; open-request's started_from is only screen.thread-screen.request-canvas (auto) and screen.bot-turn.artifact-card, although screen.thread-screen.artifact-shortcut claims canvas.open-request "only while this conversation has carded something" |
| legal-request.legal-intake-update-draft | Submit with AI (/assistant) keeps the draft request beside its chat, but no screen row books that chat (screen.intake-list.new-with-ai only navigates to it); its header's "Show the request" (fe:clavia/assistant/AssistantScreen.tsx "aria-label=\"Show the request\"") exists in the code with no book row, so the book never asked for it |
| legal-document.propose-edits-by-chat | A request's document opens beside the chat (r.the-request-editor-opens-beside-the-chat), started from screen.request-page.ask-clavia and screen.home-screen.send; the request's own ask screen (/intake/<RQ>/ask, fe:clavia/assistant/AskAboutRequest.tsx "Address: /intake/<RQ-…>/ask") is not booked as a screen, so no header control brings the document back once its panel is closed |
| chat-thread.start | chat-thread.start.r.a-request-page-ask-leaves-this-surface sends the ask to "this request's own ask screen", which has no screen id; its header carries a back link to the request in code (fe:clavia/assistant/ClaviaCopilot.tsx "back={<CaseRequestBackLink />}") that no book row names |
| obj-lb-playbook.lb-playbook-import-from-eb | r.a-request-chat-brings-the-playbook-in-and-stays and r.a-playbook-made-in-new-chat-is-brought-in dock an agent-built playbook beside a Submit with AI, request Ask Clavia or New Chat conversation; only screen.playbook-chat books Open <the playbook's name>, so these other chats have no booked header control back to the playbook beside them |
| chat-thread.draft-from-a-template | The draft "stays beside the conversation" (dec.2026-11-30.a-chat-draft-from-a-template-stays-beside-the-conversation) with its field panel (screen.field-panel), but the drafting chat is not booked as a screen and started_from is only screen.composer.send; nothing names a header control that reopens the draft once its panel is closed |
| chat-turn.show-a-draft-and-its-fields | Opens a draft or a redline in a panel beside the chat (started_from: []); no screen row of the chat lists a header control back to that draft, only screen.thread-screen.more-view-files in the generic More menu, if that covers drafts at all |
| chat-thread.translate-a-template | The translation is "a document beside the conversation, kept with it" (its recommended option), yet no screen or header control is booked for coming back to it in that chat |
| chat-turn.show-an-output-beside-the-chat | Tables, decks, documents and emails open beside the chat (started_by build-a-table, build-a-deck, write-a-document, draft-an-email; started_from: []); the way back after closing is only the reply's card (canvas.open-an-output-from-its-card started_from screen.bot-turn.output-card) and the generic View files in chat, with no header shortcut row like screen.template-chat.open-template |
| legal-template.start-reworking-with-chat | A change of scope runs Describe "in a new chat, opened from this one, with this template as its basis"; it is unclear whether the new chat's header (Outputs and files, Open <name>) names the basis template or only the templates its replies made, and the screen rows added for screen.template-chat do not say |
| canvas.open-playbook | screen.playbook-chat books Open <the playbook's name> but, unlike the new screen.template-chat.outputs, no Outputs and files row; a playbook chat whose reply made a second playbook (or New Chat's thread-screen with a docked playbook) may have no header way to the other one |
| screen.project-page | Project chats are made as proj-ses-<project>-<chat> (fe:clavia/projects/ProjectPage.tsx "id: `proj-ses-${p.id}-${c.id}`") and part-8-projects has no thing page; a chat opened from a project has no booked screen and no header control back to its project or to what the project opened beside it |
