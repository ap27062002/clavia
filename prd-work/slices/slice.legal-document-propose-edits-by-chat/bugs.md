---
id: bugs.legal-document-propose-edits-by-chat
slice: slice.legal-document-propose-edits-by-chat
---

# Bugs found during slice.legal-document-propose-edits-by-chat

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.chat-edit-panel-not-the-request-editor | S1 | after Clavia edited a request's document from a chat, the panel beside the chat was the platform's generic doc viewer, with no Open in Word, Download or Email with Outlook | fe:clavia/artifact/types.ts "ChatRequest: 'ChatRequest'," | book | the action page named the chats and the tracked changes but no screen for the result; write-prd's screen step lists screens from the prototype and the code, and neither had this panel | chg.2026-11-06.legal-document-propose-edits-by-chat | n/a |
| bug.chat-edit-refuses-inside-pending-change | S1 | asked to change words inside a change nobody had settled (its own pending proposal, or a person's tracked edit), Clavia refused every time with one generic reason | be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json "legal settles tracked edits from the More menu" | book error | propose-edits-by-chat had no row for a proposal over an unsettled change; the action page's Other cases (section 6) never asked about its own input sitting inside another change | r.words-inside-a-pending-change and q.legal-document-chat-edits-inside-a-pending-change (open for the PM) | the case is now an example on the page (x.ana-changes-the-date-again, x.inside-rogers-tracked-edit) |
