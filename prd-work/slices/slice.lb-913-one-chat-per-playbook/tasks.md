---
id: tasks.lb-913-one-chat-per-playbook
kind: tasks
slice: slice.lb-913-one-chat-per-playbook
status: done
---

# Tasks: slice.lb-913-one-chat-per-playbook

| id | rows | proofs | what | side | entity |
|---|---|---|---|---|---|
| task.1 | obj-lb-playbook.save-chat-id.r.an-earlier-chat-still-opens-by-its-own-grant | proof.playbook-url-case-fallback-admits-a-related-chat, proof.playbook-url-case-fallback-refuses-an-unrelated-chat | `fallbackCaseMatches`: same owner as the playbook, and the case's runtime context or `source_eb_playbook_id` names it | fe | app/src/clavia/playbooks/playbookChat.ts |
| task.2 | obj-lb-playbook.save-chat-id.r.an-earlier-chat-still-opens-by-its-own-grant | proof.playbook-url-case-fallback-admits-a-related-chat, proof.playbook-url-case-fallback-refuses-an-unrelated-chat | `usePlaybookChatAccess` (and `needsChatFallback`): stored chat first, the URL case's own grant second, gated by `fallbackCaseMatches` | fe | app/src/clavia/playbooks/usePlaybookChatAccess.ts |
| task.3 | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | proof.playbook-url-case-fallback-admits-a-related-chat | `PlaybookChatGate` reads the shared `usePlaybookChatAccess` instead of `usePlaybookChatRights` alone | fe | app/src/clavia/playbooks/PlaybookChatGate.tsx |
| task.4 | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | proof.playbook-url-case-fallback-admits-a-related-chat | the docked panel (`PlaybookArtifact`, `PlaybookArtifactLive`) reads the same shared hook, for both `canSee` and `canEdit`, so it can never disagree with the gate | fe | app/src/clavia/artifact/viewers/PlaybookArtifact.tsx |
| task.5 | obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | proof.playbook-chat-commenter-by-link-opens-the-stored-chat | `stillResolving` holds the copilot behind a loader until the stored-chat lookup answers, closing the race that could make a second, untracked chat | fe | app/src/clavia/playbooks/PlaybookAgentThread.tsx |
| task.6 | chat-thread.r.only-the-starter-may-read-it | proof.chat-link-removed-then-linked-reads-the-link-role | `ownOrLinkGrant`: an own row wins only if it grants a role; an emptied row falls through to the link row | fe | app/src/data/chatShare.ts |
| task.7 | obj-lb-playbook.save-chat-id.r.an-earlier-chat-still-opens-by-its-own-grant, chat-thread.r.only-the-starter-may-read-it | all of the above | unit tests: `fallbackCaseMatches` (9 cases), `needsChatFallback` (6 cases), the own-row/link-row fallthrough (4 cases) | fe | app/src/clavia/playbooks/playbookChat.test.ts, app/src/clavia/playbooks/usePlaybookChatAccess.test.ts, app/src/data/chatShare.test.ts |

### Round 3 (found on QA by Sujal Aggarwal, 17 Nov): the chat area spinning forever, and the published-version empty state on a never-published draft

| id | rows | proofs | what | side | entity |
|---|---|---|---|---|---|
| task.8 | obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | proof.playbook-chat-commenter-by-link-opens-the-stored-chat | `useGiveUpAfter`: a guard that must always resolve, never wait forever; applied to `stillResolving` (which chat to open — safe to fall back). Also applied, at the time, to `PlaybookCopilot`'s `hiding` — **superseded by round 4, task.13**: that usage failed OPEN on an access check, and was replaced | fe | app/src/clavia/shared/useGiveUpAfter.ts, app/src/clavia/playbooks/PlaybookAgentThread.tsx |
| task.9 | obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | proof.playbook-chat-commenter-by-link-opens-the-stored-chat | `useLatestCase`'s own, shorter `LOOKUP_TIMEOUT_MS`: gives up on a stuck lookup in favour of the playbook's own stored chat id directly, before the outer guard ever would, so giving up never means a blank, untracked chat | fe | app/src/clavia/playbooks/PlaybookAgentThread.tsx |
| task.10 | obj-lb-playbook.c.may-see | proof.playbook-chat-commenter-reads-the-live-draft, proof.playbook-never-published-empty-draft-wording | `viewedVersionIndex`: a non-editor on a never-published draft sees the live draft (`null`), never an invalid index into an empty `versions` array | fe | app/src/clavia/playbooks/playbookModel.ts, app/src/clavia/artifact/viewers/PlaybookArtifact.tsx |
| task.11 | obj-lb-playbook.c.may-see | proof.playbook-never-published-empty-draft-wording | `isReadOnlyDraftView`: the empty-state wording for a draft read-only with 0 clauses, distinct from a real published version's | fe | app/src/clavia/playbooks/playbookModel.ts, app/src/clavia/playbooks/PlaybookView.tsx |
| task.12 | obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id, obj-lb-playbook.c.may-see | all of round 3 | unit tests (`useGiveUpAfter`, 5 cases; `viewedVersionIndex`, 4 cases; `isReadOnlyDraftView`, 3 cases) and one DOM test reproducing the exact hang (a non-owner's own recent-cases lookup stuck forever) and showing the guard resolves to the playbook's stored chat well inside its bound | fe | app/src/clavia/shared/useGiveUpAfter.dom.test.ts, app/src/clavia/playbooks/playbookModel.test.ts, app/src/clavia/playbooks/PlaybookAgentThread.resolves.dom.test.ts |

### Round 4 (found by the coordinator's security review of round 3's own fix): every access guard must fail closed

| id | rows | proofs | what | side | entity |
|---|---|---|---|---|---|
| task.13 | chat-thread.r.only-the-starter-may-read-it | none yet (a timing/fail-safe correction; covered by the DOM test below) | `useAccessCheckTimedOut`: reports a guard has run past its bound WITHOUT ever clearing the condition itself — fails CLOSED, never shows protected content on a guess | fe | app/src/clavia/shared/useGiveUpAfter.ts |
| task.14 | chat-thread.r.only-the-starter-may-read-it | none yet | `PlaybookCopilot`'s `hiding` no longer uses `useGiveUpAfter`; past the bound it shows an error ("This chat could not be checked") with Retry, keeping the conversation and composer hidden throughout; Retry remounts `CaseChatHeader` for a fresh attempt | fe | app/src/clavia/playbooks/PlaybookAgentThread.tsx |
| task.15 | chat-thread.r.only-the-starter-may-read-it | none yet | the composer (`CopilotDock`) is also hidden by `hiding` directly, not only by `canSend` (which the platform defaults to `true` while access is unknown) | fe | app/src/clavia/playbooks/PlaybookAgentThread.tsx |
| task.16 | chat-thread.r.only-the-starter-may-read-it | none yet | unit tests for `useAccessCheckTimedOut` (5 cases) and a DOM test reproducing the exact failure (`CaseChatHeader` mocked to never resolve) proving the conversation and composer stay unrendered past the timeout, an error with Retry shows, and Retry (once the check actually resolves) renders the conversation | fe | app/src/clavia/shared/useGiveUpAfter.dom.test.ts, app/src/clavia/playbooks/PlaybookAgentThread.failsClosed.dom.test.ts |

Open point, not answered in this slice (see today.md's Round 4): the Playbooks list and the
playbook's link page have no equivalent of the chat page's `?case=` fallback — they read a
playbook's "shared" status and open-ability off `row.chat_id` alone. Left for Sujal to decide.

All 16 tasks done in this PR (#777). No backend/automation task: every fix is a frontend timing,
indexing or fail-safe correction; nothing new is stored.
