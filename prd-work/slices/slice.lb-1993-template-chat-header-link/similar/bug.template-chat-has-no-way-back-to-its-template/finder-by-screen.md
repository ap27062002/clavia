---
slice: slice.lb-1993-template-chat-header-link
bug: bug.template-chat-has-no-way-back-to-its-template
finder: finder-by-screen
angle: by screen
kind_of_miss: a chat whose subject sits beside it was never booked as a screen, so its header has no control back to that subject
---

In my words: a conversation shows the thing it is about in a panel beside it. The book never wrote that conversation as a screen of its own, so nobody asked what its header holds. Once the panel is closed, nothing in the header brings the thing back.

I walked every screen row in prd/screens/*.md (parts 1, 2, 3, 4, 6, 7, 9, 10) and kept each screen where a chat and its subject sit side by side. Then I checked whether the chat is a booked screen and whether its header has a booked control back to the subject. I left out screen.playbook-chat (it has screen.playbook-chat.open-playbook) and screen.template-chat (this slice's fix). screen.repository-details has no chat.

| place | why it may be the same miss |
|---|---|
| screen.home-screen | /chat/c/<case> is the copilot resumed on a conversation, and a request's document (screen.request-document-artifact) opens beside it. The book has no header controls for this conversation. The header gets no quick link and no outputs: fe:clavia/assistant/ClaviaCopilot.tsx "<CaseChatHeader resumeId={chatId} onCanSend={setCanSend} back={<CaseRequestBackLink />} onHide={setHiding} />" |
| screen.request-document-artifact.close | The book itself says that after Close the document beside New Chat or the Ask chat "opens again only when Clavia proposes or adds again or the chat is reopened". No header control brings it back, the same dead end as the template chat |
| screen.request-page.ask-clavia | This control opens the request's own Ask screen (/intake/:requestId/ask). That screen is never booked as a screen id, and its header holds only the back link and the title, with no control back to a document opened beside it: fe:clavia/assistant/AskAboutRequest.tsx "<BackToRequest requestKey={r?.request_key ?? requestId ?? ''} state={wayBack} />" |
| screen.request-artifact | The Submit with AI chat (/assistant) shows the request preview beside it, but the chat is not booked as a screen (only screen.intake-list.new-with-ai leads to it). Its header's way back to the preview exists in the code with no screen row and no rule: fe:clavia/assistant/AssistantScreen.tsx "aria-label=\"Show the request\" title=\"Show the request\" onClick={openRequest}" |
| screen.template-chat | The new screen books only the tpl-ses- routes. The tpl-chat- template chat (Edit with Chat on a template only the in-memory store holds) puts the template beside it (openBeside) but draws no header at all, and no screen row exists for it: fe:clavia/chat/ThreadScreen.tsx "if (threadId?.startsWith('tpl-chat-'))" |
| screen.thread-screen.artifact-shortcut | The generic conversation's shortcut is booked only for canvas.open-playbook or canvas.open-request, and only for the last thing carded. It has no Outputs and files beside it, so a template, a legal document or an earlier card in a /chat thread has no booked header way back: fe:clavia/chat/ThreadScreen.tsx "{lastArtifact && <ArtifactShortcut a={lastArtifact} />}" |
| screen.review-table | The table sits beside "its chat", but the table's chat is not a screen. Only one row inside it (screen.review-chat-reading-row) is booked, so the chat's header controls were never asked for |
| screen.review-table.close | × Close table "hides the table and the chat takes the full width", and the table stays only "in the chat" (legal-review-table.r.close-table-hides-table-chat-takes). Only a card brings it back, and no header control in the chat does |
| screen.review-question-page | The Start in chat page is a chat that goes on to make a table beside it. Its only booked controls are back and the ask box, with no header control to the table it made |
| screen.review-document-view.show-chat | The document view keeps the table's chat beside a document. The chat is unbooked as a screen, so it has no booked control back to the document or the table once one is hidden |
| screen.output-panel.close | The chat flows' panel (a target) has Close on every kind of output. The chat's own header has no booked Outputs and files or Open <name> to bring an output back after Close |
| screen.document-editor | The document editor is a kind of screen.output-panel beside the chat. Once it is closed, the same missing way back from the chat's header applies |
| screen.canvas.close | Close on the canvas (playbook or request) leaves only the chat. The way back is booked only where a chat screen books a shortcut (screen.thread-screen.artifact-shortcut, screen.playbook-chat.open-playbook), not on every chat that opens a canvas |
| screen.project-page.chat | A project's chats open from the project page, with the project's items (playbooks) next to them. No chat screen books a header control back to the project or its item. The page is hidden this phase |
| screen.request-doc-ask | The Ask Clavia tab is a chat beside a request's document in its side pane. It is not booked as its own screen with header controls, and it is hidden in Phase 1 |
| screen.google-docs-sidebar.tab-ask | The Ask Clavia chat in the Google Docs sidebar sits beside the document. Maybe not the same miss: Google keeps the document open, so the way back may be moot |
