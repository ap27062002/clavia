---
slice: slice.chat-doc-gone-no-panel
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1255
made_at: 2026-11-28T12:00:00Z
status: draft
slice_kind: bug
---

# Today: a chat whose document was deleted still opens a side view

The code was read on origin/main (dbbc6c6fb).

## 1. The ask
> The side view opened and read This document is no longer on the request. The chat kept a narrow column. Its own messages still showed.

(Atlas LB-1255, from the automated QA run of 2026-11-28, case qa.ui.part-4-requests-screens.deleted-item-gone-document-opens-no-panel.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.propose-edits-by-chat.r.a-gone-document-in-the-panel.no-panel-opens | rule-differs | legal-document.propose-edits-by-chat.r.a-gone-document-in-the-panel | reopening the chat opens the side panel, which says This document is no longer on the request, and the chat keeps a narrow column |

Seeds: legal-document.propose-edits-by-chat.r.a-gone-document-in-the-panel (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.propose-edits-by-chat.r.a-gone-document-in-the-panel | part-4-requests/legal-document/propose-edits-by-chat.md | reads | seed: does what the question decides | t.01 |
| q.legal-document-chat-edits-panel-document-gone | part-4-requests/legal-document/propose-edits-by-chat.md | reads | answered: "no panel opens at all" | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/ProposedEditPanel.tsx | main | main | yes | opens the proposal's document beside the chat, on a new proposal and on a reopened chat |
| fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx | main | main | yes | the panel; draws 'This document is no longer on the request' when the document is gone |
| fe:data/proposeEdit.ts | main | main | yes | reads proposals out of the conversation |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A reopened chat opens its newest proposal's document at once; a gone document then shows the gone state in the panel. | legal-document.propose-edits-by-chat.r.a-gone-document-in-the-panel | fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx "built as the recommended option" | no |

## 5. Bug class
Code error: the PM answered the question after the panel was built on its recommended option, and the code was not changed. Fix: the panel opens only after the request's documents are read and still list the document; a read that fails still opens the panel, which says why.
