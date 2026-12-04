---
slice: slice.lb-1992-template-chat-opens-for-its-people
kind: today-check
checker: today-checker-lb-1992
made_at: 2026-12-02T20:00:00Z
status: done
skill_version: git:082da3a2b files:d57ff6c2
---

# Today check: Edit with Chat sends a template's people Home when someone else began its chat

Sample from `check.py --sample`: t.01, t.03, t.04, t.05, t.08 (5 of 8 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | CaseChatHeader.tsx line 87 is real code in a useEffect; no toast or line on the way; when the caller passes `onGone` (the template chat does) it first waits for the record read (`waiting`), then goes Home, so "at once" means once the read is done |
| t.03 | yes | yes | yes | TemplateServerThread.tsx line 165 passes no `grant`; caseControls.ts line 125 `denied: (access.denied && !grant) ...` so only the chat's own sharing decides, and the template's rights never reach the header. Read at HEAD a81ef8405; during this pass an uncommitted edit in the worktree (grant={access?.grant}, keptChatAccess.ts) changed the line, so check.py T4 now misses the quote in the working copy; the claim holds for the code on main |
| t.04 | yes | yes | yes | EditWithChatButton.tsx line 33: a server-kept template navigates to `/chat/<editServerChatId(serverKey)>?case=<t.chatId>`; TemplateServerThread reads `case` and mounts the copilot on it |
| t.05 | yes | yes | yes | line 172 `hidden={!canSend \|\| hiding}` hides CopilotDock; clavia.css `[data-can-send="false"]` hides the copilot's own composer; ServerCards returns null when `!canSend`; grep of the file finds no "comment on this template but not change it" line (it lives only in the older TemplateChatThread.tsx and api/chat.ts) |
| t.08 | yes | yes | yes | editorDoc.ts callDoc sends `templateRequest(LEGAL_TEMPLATE_DOC, {method, path, body?})`; templateRequest adds only binding fields and `__internals__` (m, s, c, p), no chat id; line 168 maps 403/401 to `not-allowed` |
