---
id: tasks.chat-link-needs-a-grant
kind: tasks
slice: slice.chat-link-needs-a-grant
status: done
---

# Tasks: slice.chat-link-needs-a-grant

| id | rows | proofs | what | side | entity |
|---|---|---|---|---|---|
| task.1 | chat-thread.r.only-the-starter-may-read-it | proof.chat-link-never-shared-opens-a-new-chat, proof.chat-link-removed-share-opens-a-new-chat | `caseAccessOf` gains `canRead` (the chat's own grant, not the record's merged rights); `useCaseAccess`'s `denied` and `loading` read it | fe | app/src/data/chatShare.ts |
| task.2 | chat-thread.r.only-the-starter-may-read-it | proof.chat-link-commenter-share-reads-and-comments | `useCaseControls` exposes `loading`; a shared `hideConversationWhile` helper decides when a conversation should stay off screen | fe | app/src/clavia/chat/caseControls.tsx, app/src/data/chatShare.ts |
| task.3 | chat-thread.r.only-the-starter-may-read-it | proof.chat-link-never-shared-opens-a-new-chat | `CaseChatHeader` gains `onHide`; `CaseSendWatch` gains `onDenied`/`onHide` | fe | app/src/clavia/chat/CaseChatHeader.tsx |
| task.4 | chat-thread.r.only-the-starter-may-read-it | proof.chat-link-never-shared-opens-a-new-chat | New Chat resumed by id (`/chat/c/<caseId>`) hides its conversation while loading/denied | fe | app/src/clavia/assistant/ClaviaCopilot.tsx |
| task.5 | chat-thread.r.only-the-starter-may-read-it | proof.chat-link-never-shared-opens-a-new-chat | Submit with AI resumed by id hides its conversation and redirects to `/assistant` on denied | fe | app/src/clavia/assistant/AssistantScreen.tsx |
| task.6 | chat-thread.r.only-the-starter-may-read-it | proof.chat-link-removed-share-opens-a-new-chat | a playbook's chat (via `CaseChatHeader`) hides its conversation the same way | fe | app/src/clavia/playbooks/PlaybookAgentThread.tsx |
| task.7 | chat-thread.r.only-the-starter-may-read-it | proof.ask-about-request-resumed-chat-needs-a-grant | Ask About Request's resumed (`?case=`) branch hides its conversation and drops `?case=` on denied | fe | app/src/clavia/assistant/AskAboutRequest.tsx |
| task.8 | chat-thread.r.only-the-starter-may-read-it | proof.chat-link-owner-always-reads | unit tests for `canRead`/`caseAccessOf` (owner, u-row by role, empty-roleIds row, g-row, no row, loading) and for `hideConversationWhile` | fe | app/src/data/chatShare.test.ts |

All 8 tasks done in this PR. No backend/automation task: the platform's app-wide role is
unchanged, by the person's own decision (see decisions-review.md).
