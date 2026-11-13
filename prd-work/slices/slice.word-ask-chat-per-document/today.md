---
slice: slice.word-ask-chat-per-document
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb759
made_at: 2026-11-13T21:30:00Z
status: draft
slice_kind: bug
---

# Today: Ask Clavia in Word reopens the previous document's chat

The code was read on origin/main bf532598, before the LB-759 PR.

## 1. The ask
> In the same browser tab, open a different contract (the Emplify signed agreement) and open the add-in
> again. ... Ask Clavia still shows the previous document's chat.

(Atlas LB-759, Aashima Chopra, under LB-619, tested 13 Nov 2026 on Cority UAT in Word on the web, case
654139: the Emplify question is the 4th turn of the Tyson session, and Clavia names the Tyson agreement as
the open document. Naman Kumar traced it to the UI on the ticket.)

| gap id | kind | book id | code does |
|---|---|---|---|
| sibling-differs:legal-document.ask-in-pane.r.where-the-chat-is-kept.word-one-chat-per-tab | sibling-differs | legal-document.ask-in-pane.r.where-the-chat-is-kept | the Word Ask tab keeps one chat per browser tab, not per document |

Seeds: legal-document.ask-in-pane.r.where-the-chat-is-kept (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.ask-in-pane.r.where-the-chat-is-kept | part-4-requests/legal-document/ask-in-pane.md | reads | seed; the side pane's rule, decided by the PM: a chat reopens only in its own document's Ask Clavia tab | t.01, t.02 |
| f.2026-11-13-word-ask-tab-has-no-book-page | prd-work/findings.md | reads | the Word add-in's Ask tab has no book page; the two PM questions | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:ask/AskScreen.tsx | n/a | n/a | yes | keeps the open chat id in `sessionStorage` under the fixed key `word-pane-chat-id`, reads it when the pane mounts and reopens it; the Word prompt goes only with a new chat |
| fe:word/WordPane.tsx | n/a | n/a | yes | mounts `AskScreen` with no place, so Word uses the fixed key |
| fe:clavia/intake/DocAsk.tsx | n/a | n/a | yes | the request side pane passes its own place, key `request-doc-chat:<doc id>`: one chat per document already (LB-553) |
| fe:word/office.ts | n/a | n/a | yes | `openDocument()` gives the open document's url once Office is ready |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Word Ask tab keeps its open chat under one key for the whole browser tab. Word on the web opens the next document in the same tab, so the pane reopens the previous document's chat, and the reopened chat is not sent the Word prompt again, so Clavia answers from the earlier document's turns. | legal-document.ask-in-pane.r.where-the-chat-is-kept | fe:ask/AskScreen.tsx "const CHAT_ID_KEY = 'word-pane-chat-id'" | no |
| t.02 | The request side pane already keeps one chat per document, by its own key. | legal-document.ask-in-pane.r.where-the-chat-is-kept | fe:clavia/intake/DocAsk.tsx "chatIdKey: `request-doc-chat:${doc.id}`," | yes |

## 5. Bug class
Book error: the Word add-in's Ask tab has no book page, so no rule said whose chat it reopens; LB-415
(#431) had already noted it. The step that should have caught it: write-prd Way 3, when the side pane's
rule was decided "as the Word add-in's Ask tab", should have asked whether Word follows it. A person
found it (QA on Cority UAT). Fix, to Apoorva Ankit's answer on the ticket ("session means until the user is working in that document, a
reload should not kill the session"): the Word Ask tab keeps one chat, for the document it was had in; a
reload keeps it, another document starts a new one; a document with no url keeps its chat in memory only. History in Word is left
as it is (every Word chat) until the PM answers. The book's Word pages are owed as their own write-prd run
(f.2026-11-13-word-ask-tab-has-no-book-page).
