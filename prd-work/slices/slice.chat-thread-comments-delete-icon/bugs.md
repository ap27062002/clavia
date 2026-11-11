---
slice: slice.chat-thread-comments-delete-icon
kind: bugs
skill_version: git:none files:e3b0c442
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.chat-comment-delete-is-a-word | S1 | a chat comment's own delete was the word Delete in grey text, not the trash icon the other comment panes use (LB-589) | fe:clavia/chat/ChatComments.tsx "import { TRASH_ICON } from '@/clavia/intake/CommentsPane'" | code | book is right: screen.thread-screen.comment | n/a | n/a |
