---
slice: slice.obj-lb-playbook-admin-edit-with-chat
kind: today-check
checker: today-checker-lb997
made_at: 2026-11-24T08:00:00Z
status: done
---

# Today check: a Legal Admin's Edit with Chat on a playbook they do not own

Sample from `check.py --sample`: t.04, t.06, t.08 (3 of 8 claims). Round 3, read against HEAD c10321ab of lb-1020 (working tree clean under app/src). The round 1 and 2 rows for t.02 and t.05 are dropped: those claims were rewritten for c10321ab and are no longer in the sample.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.04 | yes | yes | yes | PlaybookAgentThread.tsx line 54 `ADMIN_IN_PLAYBOOK_CHAT`, line 185 `adminGrant`, line 186 `stored` (no Admin branch any more, so the Admin's lookup starts from `row.chat_id`); `grant` goes to the copilot (line 272), then to `CaseChatHeader` (line 379), then to `useCaseControls`, where `can: grant ? widen(access, grant) : access`; `canSend` feeds `onCanSend`, and Rename and Delete are drawn only on `can.canEdit` and `can.canDelete`, which the grant leaves false. `widen` ORs both sides, so an Admin who also holds their own Admin share on the chat keeps rename, delete and share: "no rename, delete or share" comes from the grant, not from a cap |
| t.06 | yes | yes | yes | playbookChat.ts `chatIdToSave` is unchanged by c10321ab; its callers (PlaybookAgentThread `isOwner(row, me)`, and ImportAgentPlaybook `keepChat`) save only for the owner and only when no `chat_id` is kept. With the own-chat path gone, "the Admin's own conversation" now exists only when the playbook keeps no chat id (t.05's fallback), where the Admin may start one that is never stored |
| t.08 | yes | yes | yes | caseControls.tsx: `denied: (access.denied && !grant) \|\| (missing && !busy)` and `can: grant ? widen(access, grant) : access` are real code; CaseChatHeader sends home only on `chatCase.denied`, and `hideConversationWhile` reads the same granted `denied`. The one other way to be denied, `missing && !busy`, is a chat with no record (deleted), not a sharing refusal, so "only when the sharing denies them and the app grants nothing" holds for roles. The everyone-role VIEW reading rests on the comment in chatShare.ts `caseAccessOf`, backed by code: `canRead` is `own.canComment` (the chat's own grants), never `merged` (the record's `currentUserPermissions`). Caveat: the call file quoted (calls/admin-opens-owners-chat.md, made before c10321ab, not re-run) says "the platform refused the read"; t.08 reads that refusal as the app's own check. That fits the code (the only redirect home is `denied`), but no run after c10321ab shows a granted Admin's copilot loading the owner's messages on QA, so the reading is unproven live until someone runs it there |
