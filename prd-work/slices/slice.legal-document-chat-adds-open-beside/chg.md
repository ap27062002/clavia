---
id: chg.2026-11-10.legal-document-chat-adds-open-beside
kind: change
title: A document or comparison Clavia adds from a chat opens beside it in the request's editor
slice: slice.legal-document-chat-adds-open-beside
status: open
skill_version: git:none files:e3b0c442
---

# A document or comparison Clavia adds from a chat opens beside it in the request's editor

## 1. Why
Apoorva Ankit on LB-513: "the agent should open the document editing engine in the right as artifact", for
drafting, template filling and version comparison (q.legal-document-chat-adds-open-the-editor, answered). The
backend half is on orbit: `Legal Document | Add` v27 posts the `legal_document` canvas with `action: "added"`
when a chat called it (t.02). The fix touches app/src only: `fe:data/proposeEdit.ts` reads `added` as well as
`proposed`, and the canvas's `kind`; `fe:clavia/chat/ProposedEditPanel.tsx` reads the request's documents again
before it opens the panel, through a new `useRefreshCached` in `fe:lib/data.ts` (h.02: `useRefresh` is left as
it is). The panel itself, `fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx`, is unchanged but for a
comment. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.propose-edits-by-chat.r.a-document-clavia-adds-opens-beside-the-chat | added | part-4-requests/legal-document/propose-edits-by-chat.md | an added document or comparison opens beside the chat in the request's editor, read after the add; nothing opens when nothing was added; why: rule-differs:legal-document.propose-edits-by-chat.r.a-document-clavia-adds-opens-beside-the-chat, d.01, t.01, t.04 |
| q.legal-document-chat-adds-open-the-editor | added | part-4-requests/legal-document/propose-edits-by-chat.md | two-way door, answered by Apoorva Ankit on LB-513; why: d.01 |
| legal-document.propose-edits-by-chat.x.a-comparison-opens-beside-the-chat | added | part-4-requests/legal-document/propose-edits-by-chat.md | the example of the new rule; why: t.01 |
| legal-document.propose-edits-by-chat | changed | part-4-requests/legal-document/propose-edits-by-chat.md | its What it does names `Legal Document \| Add`'s canvas with `action: "added"`; why: t.02 |
| legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat | changed | part-4-requests/legal-document/propose-edits-by-chat.md | rule text kept; its code quotes follow the moved lines; why: t.01 |
| screen.request-document-artifact | changed | screens/part-4-requests.md | its where cell and the Close row name the added canvas too; why: t.05 |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.legal-document-chat-adds-open-beside
why: a document or comparison Clavia adds to a request from a chat opened nothing beside the chat
decisions: []
added: [legal-document.propose-edits-by-chat.r.a-document-clavia-adds-opens-beside-the-chat, q.legal-document-chat-adds-open-the-editor, legal-document.propose-edits-by-chat.x.a-comparison-opens-beside-the-chat]
changed: [legal-document.propose-edits-by-chat, legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat, screen.request-document-artifact]
removed: []
```

The rows are on their pages in this PR, with the text below.

### part-4-requests/legal-document/propose-edits-by-chat.md, 2. Rules

#### legal-document.propose-edits-by-chat.r.a-document-clavia-adds-opens-beside-the-chat · A document or comparison Clavia adds from a chat opens beside it
**When** Clavia, asked in New Chat or the request page's Ask chat to draft, fill a template or compare versions, adds a document or a comparison to a request, **the system shall** open that document's newest version beside the chat in the same request editor and toolbar as legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat, read after the add so the new document is there; **if** nothing was added (the person said Not now, or the add was refused), **then** the system **shall** open nothing.

### screens/part-4-requests.md, Screens

| id | screen | where | source |
|---|---|---|---|
| screen.request-document-artifact | A request's document beside a chat | the panel beside New Chat or a request's Ask chat, opened when the `legal_document` canvas lands in the chat: propose_edit's (LB-512), or `Legal Document \| Add`'s for a document or comparison Clavia added (LB-513) | fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx "export default function RequestDocumentArtifact(" |
