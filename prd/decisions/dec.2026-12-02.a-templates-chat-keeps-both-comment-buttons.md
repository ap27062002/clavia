---
id: dec.2026-12-02.a-templates-chat-keeps-both-comment-buttons
kind: decision
title: A template's conversation keeps both its own Comment and the template's Comment
status: agreed
---

# A template's conversation keeps both its own Comment and the template's Comment

## 1. Question
In a template's conversation with the template open beside it, the chat's header shows Comment
(screen.thread-screen.comment), which comments on the conversation, right next to the template's own
Comment (screen.template-page.comments), which comments on the template's words. Both draw the same
mark, so a person cannot tell which is which. What should the chat's header show while the template is
open beside it? (q.chat-thread-template-thread-two-comment-buttons, asked by
chg.2026-12-01.template-beside-chat-rename-and-two-comments.) Vinay Khatri answered it on 2026-12-02.

## 2. Choice

```decision
id: dec.2026-12-02.a-templates-chat-keeps-both-comment-buttons
question: What should the chat's header show while the template is open beside it?
options: [hide the chat's own Comment in a template's conversation while the template is open beside it, and keep the template's Comment; the chat's Comment comes back when the template is closed | keep both, and give the chat's its own words, Comment on this chat, as its label and tooltip, so the two read differently | keep both as they are today]
chosen: keep both as they are today
reason: pm:request-2026-12-02-template-beside-chat-rename-answers.md "Two Comment buttons beside the chat (q.chat-thread-template-thread-two-comment-buttons): keep both: the chat's own Comment and the template's own Comment both stay, and nothing changes"
door: two-way
decided_by: Vinay Khatri
date: 2026-12-02
answers: [q.chat-thread-template-thread-two-comment-buttons]
changes: [screen.thread-screen.comment]
may_change_if: people report confusing the chat's Comment with the template's own
```

## 3. Why
Both controls stay where they are, with the words and marks the book already gives them
(screen.thread-screen.comment, screen.template-page.comments), and no code changes. Two-way: which
control a header shows, with nothing stored differently and no permission changed. The chat's own
Comment is still the one that comments on the conversation, and the template's is still the one that
comments on its words.
