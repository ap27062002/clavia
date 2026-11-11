---
slice: slice.legal-document-propose-edits-by-chat
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb512
made_at: 2026-11-06T18:00:00Z
status: draft
slice_kind: bug
---

# Today: Clavia's proposed edits open no request editor beside the chat

The code below is `main` before PR #413 (origin/main 3de95a09, 2026-11-06).

## 1. The ask
> the artifact which opens in the right should be the same editing engine we have inside request with the same open in word, download , email with outlook options

(Apoorva Ankit on LB-512, Atlas comment e_6aecb39e2a78505607a45d10, 2026-11-05. The backend half shipped in #403:
`Legal Document | Propose Edit`, the `propose_edit` tool. When it proposed something it posts a `legal_document`
canvas and an inline card naming the request and the document (the real message, read back on RQ-1971, is
fe:data/__fixtures__/propose-edit-message.json); a refusal posts none.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat | rule-differs | legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat | nothing reads the propose_edit answer and the canvas has no viewer for a request's document, so no panel opens beside the chat |

Seeds given to find_touched.py: legal-document.propose-edits-by-chat, screen.request-page.download, screen.request-page.open-in-word, screen.request-page.email-outlook.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.propose-edits-by-chat | part-4-requests/legal-document/propose-edits-by-chat.md | changes | seed; the book said nothing about what opens beside the chat after a proposal | t.01, t.02 |
| legal-document.download | part-4-requests/legal-document/download.md | reads | added by reader: the panel's Download runs the same code; its quotes move with the code to requestDocuments.ts | t.04 |
| legal-document.open-in-editor | part-4-requests/legal-document/open-in-editor.md | reads | added by reader: the panel's Open in Word, legal only, as on the request page | t.04 |
| legal-email.create | part-4-requests/legal-email/create.md | reads | added by reader: the panel's Email with Outlook, for the assignee or a legal admin | t.05 |
| legal-document.accept-reject-change | part-4-requests/legal-document/accept-reject-change.md | reads | added by reader: Show changes with Accept and Reject, inside the editor | t.03 |
| screen.request-document-artifact | screens/part-4-requests.md | changes | added by reader: the new panel and its controls | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/artifact/types.ts | n/a | n/a | yes | the canvas kinds: Playbook, RequestDraft, ChatRequest |
| fe:clavia/artifact/ArtifactViewer.tsx | n/a | n/a | yes | which viewer draws each kind |
| fe:clavia/assistant/ClaviaCopilot.tsx | n/a | n/a | yes | New Chat's copilot mount and what it adds to the thread |
| fe:clavia/assistant/AskAboutRequest.tsx | n/a | n/a | yes | the request's Ask chat mount |
| fe:data/copilotCase.ts | n/a | n/a | yes | `useReadConversation`, the conversation read back |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | the document pane: LiveDocEditor, Download, Open in Word, Email with Outlook, their gates |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | yes | the editor and its own Show changes list (drawn inside it when no slot is given) |
| fe:clavia/intake/requestDocuments.ts | n/a | n/a | yes | added by reader: where this slice moves Download and Open in Word, read after the move |
| fe:data/restartApproval.ts | n/a | n/a | yes | added by reader: `restartKey`, how the request page keeps a restart-approval question |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_4.json | 4 | 4 | yes | added by reader: Propose Edit, what its answer carries |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The canvas has three kinds and none of them is a request's document. | legal-document.propose-edits-by-chat | fe:clavia/artifact/types.ts "ChatRequest: 'ChatRequest'," | not-in-book |
| t.02 | The copilot hands the app no tool events; the only way to see the tool's canvas is to read the conversation back, and the copilot draws no viewer for a `legal_document` canvas. | legal-document.propose-edits-by-chat | fe:data/copilotCase.ts "export function useReadConversation(agentId: string = CLAVIA_AGENT_ID) {" | not-in-book |
| t.03 | LiveDocEditor draws its own list of changes beside the page when no slot is given, with Accept and Reject for `canResolve`. | legal-document.accept-reject-change | fe:clavia/intake/LiveDocEditor.tsx "changesSlot === undefined" | yes |
| t.04 | Download and Open in Word were local functions of the request page, so nothing else could run them. | legal-document.download | fe:clavia/intake/requestDocuments.ts "export function useDocumentFiles() {" | yes |
| t.05 | Email with Outlook is drawn for the request's assignee or a legal admin only. | legal-email.create | fe:clavia/intake/RequestPage.tsx "canEmail(signedIn, r.assignee_user_id)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the document and request ids sit in the canvas's `pageInputs`; the app reads them and stores nothing | 0 |
| used-by | grep for wordFile, openWord, storedCopy, readDocuments in app/src: only RequestPage | 1 |
| history | the panel writes what the editor writes (the edit's Activity line), nothing new | 0 |
| timer | none: the panel reads after each reply ends, and every 3s while the conversation says it is answering | 0 |
| shared-code | Download and Open in Word, shared by the page and the panel once moved | 1 |
| copy | nothing copies a document | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the request page | Download, Open in Word | requestDocuments.ts | moving them must keep the page's behaviour byte for byte; the book's quotes move with them | legal-document.download | fe:clavia/intake/requestDocuments.ts "const download = (d: IntakeDocument, v: LiveVersion) => void gate.run(() => wordFile(d, v))" |
| h.02 | used-by | the panel's edits | restart-approval question | browser storage (`restartKey`) | the panel cannot ask to restart a waiting approval, so the request page asks on its next opening | legal-document.edit-in-place | fe:data/restartApproval.ts "export const restartKey" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02 | legal-document.propose-edits-by-chat | nothing about the panel (now r.the-request-editor-opens-beside-the-chat, from Apoorva Ankit's words) | opens no request editor | missing-in-book |

## 7. Already true?
Answer: no
- The backend half is true; nothing in the app opens the request's document beside the chat (t.01, t.02).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | What the panel shows when the document is gone from the request (q.legal-document-chat-edits-panel-document-gone), built as its recommended option. For Apoorva Ankit. | no | t.01 |
| o.02 | The inline card the copilot draws for the proposal opens nothing when clicked (no viewer for its canvas). Should a click open this panel? For Apoorva Ankit. | no | t.02 |

## LB-536 (2026-11-11): words inside a change nobody has settled

Reused slice: same action page, a backend-only change to `Legal Document | Propose Edit`'s matching step. Found while
testing LB-536 on QA: asked to change the effective date of RQ-1503's Mutual NDA, whose date was Clavia's own pending
"1 December 2026", Clavia's two tries were refused.

| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.06 | Before this change, Propose Edit skipped every place the words touched a tracked change, so Clavia could not reword its own pending proposal, and every such case got one reason, "not in the document as written, or only inside a change already proposed" (v6 on orbit, v2 on QA). | legal-document.propose-edits-by-chat | be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json "Clavia never marks words someone has marked" | not-in-book |
| t.07 | Now (orbit v9, QA v4): words wholly inside one of Clavia's own pending insertions are reworded in place, the strike and the insertion written again with the caller and the time; back to the struck words the change goes away; inside anyone else's change nothing is written and the reason names whose change it is and where legal settles it. | legal-document.propose-edits-by-chat | be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json "reword Clavia's own pending insertion in place" | not-in-book |
| t.08 | The app pairs a strike with the insertion after it only while their authors match, and Show changes lists only Clavia's changes; people's tracked edits are settled from the More menu. | legal-document.accept-reject-change | fe:data/trackChanges.ts "const sameAuthor = (a: TcAuthor, b: TcAuthor) =>" | yes |

