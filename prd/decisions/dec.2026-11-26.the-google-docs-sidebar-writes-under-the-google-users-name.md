---
id: dec.2026-11-26.the-google-docs-sidebar-writes-under-the-google-users-name
kind: decision
title: The Google Docs sidebar writes suggestions and comments under the signed-in Google user's own name
status: agreed
---

# The Google Docs sidebar writes suggestions and comments under the signed-in Google user's own name

## 1. Question
Whose name do the suggestion and the comment carry in the Google Doc, which the other side may see? (q.google-docs-add-on-apply-suggestion-under-whose-name, asked on Atlas LB-1077.)

## 2. Choice

```decision
id: dec.2026-11-26.the-google-docs-sidebar-writes-under-the-google-users-name
question: Whose name do the suggestion and the comment carry in the Google Doc, which the other side may see?
options: [the signed-in Google user's own name, as Word writes under the Word user's name; the Google user's name, with Clavia named in the comment's text]
chosen: the signed-in Google user's own name, as Word writes under the Word user's name
reason: the PM's answer on a card, pm:answers.md "the signed-in Google user's own name, as Word writes under the Word user's name"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-26
answers: [q.google-docs-add-on-apply-suggestion-under-whose-name]
changes: [google-docs-add-on.apply-suggestion.r.under-whose-name]
may_change_if: the PM wants Clavia named in the comment's text
```

## 3. Why
Vinay Khatri answered this on a card on 2026-11-26, picking the recommended option. Word writes under the Word user's name (dec.2026-11-10.the-clavia-pane-writes-under-the-word-users-name), and the sidebar writes under the Google user's own. The other side sees that name, so this is a door for messages to real people.
