---
id: dec.2026-11-29.the-template-share-list-is-the-chat-share
kind: decision
title: A template's one share list is its conversation's chat share
status: agreed
---

# A template's one share list is its conversation's chat share

## 1. Question
A template's list Share and its conversation's chat share are one list. Where is that one list kept?

## 2. Choice

```decision
id: dec.2026-11-29.the-template-share-list-is-the-chat-share
question: A template's list Share and its conversation's chat share are one list. Where is that one list kept?
options: [the conversation's chat share is the list; a template with no conversation gets one at its first share, and the template row keeps nothing; a list on the template row, copied to the chat share on every change; both kept, with the template row as the one that wins]
chosen: the conversation's chat share is the list; a template with no conversation gets one at its first share, and the template row keeps nothing
reason: Vinay Khatri on a card, 2026-11-29, pm:answers.md "the conversation chat share is the one list; a template with no conversation gets one at its first share, and the template row keeps nothing"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-29
answers: [q.legal-template-where-the-share-list-lives]
changes: [legal-template.f.shared-with, legal-template.l.shared-with, legal-template.share.r.a-share-changes-only-the-list]
may_change_if: sharing a template needs a role the chat share cannot hold
```

## 3. Why
Vinay Khatri answered q.legal-template-where-the-share-list-lives on a card on 2026-11-29. The card split the recommended option at its semicolon into two, and the PM picked both halves, "A and B together, the book recommended answer", so the choice is the recommended option whole. It is one-way: it sets permissions and the stored shape. The list Share writes and the template's chat share are one list, kept as the conversation's chat share; a template with no conversation gets one at its first share; the template row keeps no list of its own.
