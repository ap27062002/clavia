---
slice: slice.obj-lb-playbook-save-chat-id
kind: today-check
checker: today-checker-pb-batch
made_at: 2026-11-03T10:00:00Z
status: done
skill_version: git:none files:e3b0c442
---

# Today check: save the playbook's chat id on the playbook

Sample from `check.py --sample`: t.06, t.07 (2 of 8 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.06 | yes | yes | yes | chatCase.ts:413 remove runs COPILOT_DELETE_RECORD_BY_ID on service_hub_case (:41, :49, :77), no playbook write; PlaybookAgentThread.tsx:119 and onGone (:182) only call forgetCase (localStorage.removeItem). Nuance: :119 also forgets when the known chat fails to read or has no messages, not only when deleted |
| t.07 | yes | yes | yes | playbookAccess.ts:75 `canEdit = isOwner`, comment :67-74 says no chat is shared yet so today that is the owner |
