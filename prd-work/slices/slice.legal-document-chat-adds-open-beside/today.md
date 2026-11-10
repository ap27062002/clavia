---
slice: slice.legal-document-chat-adds-open-beside
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb513
made_at: 2026-11-10T17:00:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: a document or comparison Clavia adds from a chat opens nothing beside it

The code below is `main` before PR #459 (origin/main 12858b89, 2026-11-10).

## 1. The ask
> the agent should open the document editing engine in the right as artifact

(Apoorva Ankit on LB-513, Atlas comment e_6aecb5832a78505607a466c6, 2026-11-05, as shortened in
`prd-work/pm/answers.md` for q.legal-document-chat-adds-open-the-editor. Her full words there name drafting,
template filling and version comparison, and say the .docx download card was fine. The backend half is on orbit:
`Legal Document | Add` v27, when called from a chat, posts the `legal_document` canvas through
`Legal Document | Document Card` with `action: "added"`; Clavia asks Add it / Not now before it adds
(Naman Kumar on LB-513, orbit 2026-11-06).)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.propose-edits-by-chat.r.a-document-clavia-adds-opens-beside-the-chat | rule-differs | legal-document.propose-edits-by-chat.r.a-document-clavia-adds-opens-beside-the-chat | the app reads only `action: "proposed"` from the canvas, so an added document or comparison opens nothing beside the chat; and the request's documents are not read again before the panel opens |

Seeds given to find_touched.py: legal-document.propose-edits-by-chat.r.a-document-clavia-adds-opens-beside-the-chat, screen.request-document-artifact, and the gap row's book id.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.propose-edits-by-chat | part-4-requests/legal-document/propose-edits-by-chat.md | changes | action of the seed rule; its What it does now names the added canvas | t.01, t.02 |
| legal-document.propose-edits-by-chat.r.a-document-clavia-adds-opens-beside-the-chat | part-4-requests/legal-document/propose-edits-by-chat.md | changes | seed; added by this slice from Apoorva Ankit's LB-513 answer | t.01, t.02, t.03, t.04 |
| legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat | part-4-requests/legal-document/propose-edits-by-chat.md | reads | the panel, toolbar and gates an added document opens in; its code quotes move with the code | t.01, t.05 |
| legal-document.propose-edits-by-chat.r.a-gone-document-in-the-panel | part-4-requests/legal-document/propose-edits-by-chat.md | reads | a document read before the add looks gone: the panel's gone line | t.04 |
| screen.request-document-artifact | screens/part-4-requests.md | changes | seed; the panel's where cell and its Close row name the added canvas | t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/proposeEdit.ts | n/a | n/a | yes | `proposalOf`, which reads the `legal_document` canvas out of a conversation read back |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | yes | opens the newest proposal of a chat beside it after a reply ends |
| fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx | n/a | n/a | yes | the panel: the request page's editor and toolbar, and the gone line |
| fe:lib/data.ts | n/a | n/a | yes | `useRefresh`, which marks reads of the named objects stale |
| fe:clavia/assistant/ClaviaCopilot.tsx | n/a | n/a | yes | added by reader: New Chat mounts the panel reader |
| fe:clavia/assistant/AskAboutRequest.tsx | n/a | n/a | yes | added by reader: the request's Ask chat mounts the panel reader |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | yes | Legal Document \| Add: posts the canvas with `action: "added"` when a chat called it |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The canvas is read only when its action is `proposed`; any other action, `added` too, gives no proposal, so nothing opens. | legal-document.propose-edits-by-chat.r.a-document-clavia-adds-opens-beside-the-chat | fe:data/proposeEdit.ts "export const PROPOSED = 'proposed'" | no |
| t.02 | Legal Document \| Add, called from a chat, posts the same `legal_document` canvas with `action: "added"`. | legal-document.propose-edits-by-chat.r.a-document-clavia-adds-opens-beside-the-chat | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "Called from a chat? Show the document there (LB-513)" | yes |
| t.03 | Clavia asks Add it / Not now before it adds a document or a comparison, so a Not now adds nothing and posts no canvas. | legal-document.propose-edits-by-chat.r.a-document-clavia-adds-opens-beside-the-chat | pm:answers.md "She also asked that Clavia ask before it adds a document or a comparison" | yes |
| t.04 | The panel shows This document is no longer on the request when its document is not in the request's documents read, which a read made before the add would be. | legal-document.propose-edits-by-chat.r.a-gone-document-in-the-panel | fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx "title=\"This document is no longer on the request\"" | no |
| t.05 | The panel's editor, Download, Email with Outlook, Open in Word and Open RQ-… are the request page's own, under the same gates. | legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat | fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx "{r && canEmail(signedIn, r.assignee_user_id) && (" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the document and request ids sit in the canvas's `pageInputs`; the app reads them and stores nothing | 0 |
| used-by | grep for proposalOf, proposalsIn, latestProposal and ProposedEditPanel in app/src | 1 |
| history | Add writes its own version line; the panel writes nothing new | 0 |
| timer | none new: the panel reads after each reply ends, as for a proposal | 0 |
| shared-code | `useRefresh` in lib/data.ts is used by every screen's writes | 1 |
| copy | nothing copies a document | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | New Chat and the request's Ask chat | `proposalsIn` | the conversation read back | a reopened chat opens its newest canvas, so an added document after an edit is the one it opens | legal-document.propose-edits-by-chat.r.a-document-clavia-adds-opens-beside-the-chat | fe:clavia/chat/ProposedEditPanel.tsx "const all = proposalsIn(got.messages)" |
| h.02 | shared-code | every write in the app | `useRefresh` | lib/data.ts | changing it to re-read reads no screen shows would re-read for every write; a new hook beside it changes nothing else | legal-document.propose-edits-by-chat.r.a-document-clavia-adds-opens-beside-the-chat | fe:lib/data.ts "export function useRefresh() {" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.04 | legal-document.propose-edits-by-chat.r.a-document-clavia-adds-opens-beside-the-chat | before LB-513 nothing about an added document; now it opens beside the chat like an edit, read after the add | opens nothing, and would read the documents from before the add | missing-in-book |

## 7. Already true?
Answer: no
- The backend half is true (t.02, t.03); the app reads only a proposed edit (t.01), so an added document or comparison opens nothing beside the chat. Before LB-513 the book had no row for it (d.01): a book bug, fixed first by the new rule.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None open. q.legal-document-chat-adds-open-the-editor is answered by Apoorva Ankit (two-way door). The gone
document's own question, q.legal-document-chat-edits-panel-document-gone, stays open on its own rule and is not
changed here.
