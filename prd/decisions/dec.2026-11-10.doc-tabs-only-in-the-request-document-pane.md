---
id: dec.2026-11-10.doc-tabs-only-in-the-request-document-pane
kind: decision
title: The working Playbook and Ask Clavia tabs are only in the side pane beside a document on the request's Documents tab
status: agreed
---

# The working Playbook and Ask Clavia tabs are only in the side pane beside a document on the request's Documents tab

## 1. Question
On LB-542 the book asked where the working Playbook and Ask Clavia tabs appear. Sujal's request proposed
the request page's Documents tab only, for now; the other place on offer was the document panel beside a chat.

## 2. Choice

```decision
id: dec.2026-11-10.doc-tabs-only-in-the-request-document-pane
question: Where do the working Playbook and Ask Clavia tabs appear?
options: [only in the side pane beside a document on the request page's Documents tab, where the comments are (recommended); there, and also in the document panel beside a chat]
chosen: only in the side pane beside a document on the request page's Documents tab, where the comments are
reason: pm:answers.md "no this is inside the right side panel of the document where the comments are displayed"
door: two-way
decided_by: Apoorva Ankit
date: 2026-11-10
answers: [q.request-doc-playbook-ask-where]
changes: [feat.request-doc-playbook-ask.scope.other-places]
may_change_if: the PM wants the same tabs in the document panel beside a chat, the Requester view or the web Review screen
```

## 3. Why
Apoorva Ankit replied on Atlas LB-542 (comment e_6af2e5682a78505607ccaf1a) with a screenshot of the request
document's side pane, its tabs Playbook · Ask Clavia · Comments. The scope row for every other place stays `out`.
