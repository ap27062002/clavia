---
slice: slice.request-doc-ask-hint
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1285
made_at: 2026-11-28T12:00:00Z
status: draft
slice_kind: bug
---

# Today: the Ask Clavia box hint reads Ask, or tell Clavia what to do

The code was read on origin/main (dbbc6c6fb).

## 1. The ask
> The Ask Clavia box hint reads Ask, or tell Clavia what to do.

(Atlas LB-1285, from the automated QA run of 2026-11-28, case qa.ui.request-doc-playbook-ask.ask-composer-words.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.request-doc-ask.send.box-hint | rule-differs | screen.request-doc-ask.send | the Ask Clavia box on a request's document reads Ask, or tell Clavia what to do (the Word pane's hint, shared through AskScreen) |

Seeds: screen.request-doc-ask.send (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.request-doc-ask.send | screens/part-4-requests.md | reads | seed: proto "placeholder: 'Ask, or type / for skills'" | t.01 |
| legal-document.ask-in-pane.r.slash-opens-the-skill-library | part-4-requests/legal-document/ask-in-pane.md | reads | / opens the skill library in this box | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:ask/AskScreen.tsx | main | main | yes | the shared Ask chat (Word pane, Google Docs, a request's document) |
| fe:clavia/intake/DocAsk.tsx | main | main | yes | the request document's Ask Clavia tab and its place |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Every place gets WORD_ASK_TEXT.placeholder, so the request document's box reads the Word pane's hint. | screen.request-doc-ask.send | fe:ask/AskScreen.tsx "placeholder={WORD_ASK_TEXT.placeholder}" | no |

## 5. Bug class
Code error: the book is right. Fix: an Ask place may name its own hint; the request document's place names 'Ask, or type / for skills'. The Word pane and Google Docs keep theirs.
