---
id: dec.2026-11-10.no-apply-on-a-document-added-before-editing
kind: decision
title: A document added before editing was ready takes no apply; Apply is off with the page's reason, and the server refuses it
status: agreed
---

# A document added before editing was ready takes no apply; Apply is off with the page's reason, and the server refuses it

## 1. Question
Apoorva Ankit's "only the older versions" (dec.2026-11-10.apply-only-on-older-versions) answered a follow-up that named three cases: an older version, out for signature, signed. A document added before editing was ready cannot be typed into either, and has no editable doc for an apply to write into. The book asked what Apply does on it.

## 2. Choice

```decision
id: dec.2026-11-10.no-apply-on-a-document-added-before-editing
question: What does Apply do on a card while the document on show was added before editing was ready?
options: [Apply is off on every card, with the page's reason, and the server refuses it (recommended); Apply makes a new version from the stored file with the applied words in it]
chosen: Apply is off on every card, with the page's reason, and the server refuses it
reason: pm:answers.md "Apply is off on every card, with the page's reason"
door: two-way
decided_by: Apoorva Ankit
date: 2026-11-10
answers: [q.legal-document-apply-suggestion-added-before-editing]
changes: [legal-document.apply-suggestion.r.a-document-added-before-editing]
may_change_if: the PM wants an apply on such a document to make a new version from its stored file
```

## 3. Why
Apoorva Ankit answered "2A" on Atlas LB-542 (comment e_6af30fec2a78505607cfce8f, replying to Sujal Aggarwal's e_6af2fd11fca19c09b4c036e8), the recommended option. The reason on the cards is the read-only line the document pane already draws for such a document (legal-document.edit-in-place.r.a-read-only-document-says-why). The Atlas option read "Apply is off, with the page's reason"; the server's refusal is the book's option A, and the same she chose for a signed document in the same reply ("3A"). Such a document has no editable doc, so nothing could be written to it in any case.
