---
id: chg.2026-11-06.legal-document-propose-edits-by-chat
kind: change
title: Clavia's proposed edits open the request's own document beside the chat
slice: slice.legal-document-propose-edits-by-chat
status: open
---

# Clavia's proposed edits open the request's own document beside the chat

## 1. Why
Apoorva Ankit on LB-512: "the artifact which opens in the right should be the same editing engine we have inside
request with the same open in word, download , email with outlook options". The backend half is in #403. The fix
touches app/src only: a new canvas kind and viewer (`fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx`),
the reader of the tool's answer (`fe:data/proposeEdit.ts`, `fe:clavia/chat/ProposedEditPanel.tsx`), and the
request page's Download and Open in Word moved to `fe:clavia/intake/requestDocuments.ts`. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat | added | part-4-requests/legal-document/propose-edits-by-chat.md | the request's own editor and toolbar open beside the chat after a proposal; why: rule-differs:legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat, d.01, t.01, t.02 |
| legal-document.propose-edits-by-chat.r.a-gone-document-in-the-panel | added | part-4-requests/legal-document/propose-edits-by-chat.md | unknown, with q.legal-document-chat-edits-panel-document-gone; why: o.01 |
| legal-document.propose-edits-by-chat | changed | part-4-requests/legal-document/propose-edits-by-chat.md | its What it does says what opens beside the chat, read from the tool's canvas; k.deleted-link names the new example; why: d.01 |
| screen.request-document-artifact | added | screens/part-4-requests.md | the panel and its controls; why: t.01 |
| legal-document.propose-edits-by-chat.r.words-inside-a-pending-change | added | part-4-requests/legal-document/propose-edits-by-chat.md | LB-536: words inside a change nobody has settled; unknown, with q.legal-document-chat-edits-inside-a-pending-change; why: t.06, t.07 |

## 3. New and changed rows in full

```change
id: chg.2026-11-06.legal-document-propose-edits-by-chat
why: after Clavia proposes edits from a chat, the panel beside it is not the request page's editor
decisions: []
added: [legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat, legal-document.propose-edits-by-chat.r.a-gone-document-in-the-panel, screen.request-document-artifact, legal-document.propose-edits-by-chat.r.words-inside-a-pending-change]
changed: [legal-document.propose-edits-by-chat]
removed: []
```

### part-4-requests/legal-document/propose-edits-by-chat.md, 2. Rules

#### legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat · The request's own document opens beside the chat
**When** Clavia's proposal from New Chat or the request page's Ask chat writes changes into a request's document, **the system shall** open that document's newest version beside the chat in the request page's own editor, with Show changes on so each change can be accepted or rejected (legal-document.accept-reject-change), with Download, with Email with Outlook for the request's assignee or a legal admin (legal-email.create), with Open in Word for the legal side (legal-document.open-in-editor), and with Open <request number>, which goes to the request with that document on show; **if** the proposal wrote nothing, **then** the system **shall** open nothing, and Clavia says why in the chat (legal-document.propose-edits-by-chat.r.clavia-proposes-from-both-chats).

#### legal-document.propose-edits-by-chat.r.a-gone-document-in-the-panel · What the panel shows once the document is gone
**When** the panel opens for a proposal whose document is no longer on the request, **the system shall** do what q.legal-document-chat-edits-panel-document-gone decides.

#### legal-document.propose-edits-by-chat.r.words-inside-a-pending-change · Words inside a change nobody has accepted or rejected yet
**When** a person asks Clavia to change words that sit inside a tracked change nobody has accepted or rejected yet, **the system shall** do what q.legal-document-chat-edits-inside-a-pending-change decides.
