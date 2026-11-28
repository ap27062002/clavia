---
slice: slice.lb-1354-back-lists-the-new-draft
kind: today-check
checker: lb-1354-checker
made_at: 2026-11-28T13:00:00Z
status: done
skill_version: git:37cdd11a5 files:882d9a07
---

# Today check: going back after Build manually does not list the new draft

Sample from `check.py --sample`: t.02, t.03, t.05 (3 of 7 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | NewPlaybookDialog.tsx line 43 has the quote (one copy, no other version). makeBlank (lines 46-71) awaits create, then navigate + focusTitle; the catch only toasts and opens a half-made draft. Grep of the file for refresh / invalidate / useRefresh: 0 hits. The only data import is from '@/data' (failureMessage, failureResult, newPlaybookKey, useCreatePlaybookDraft), with no refresh |
| t.03 | yes | yes | yes | playbookActions.ts line 292 has the quote inside useCreatePlaybookDraft (lines 286-296); confirmCreated (272-276) only checks success and the key, or throws. Grep of the file for refresh / invalidate / useRefresh: 0 hits. Join checked: useCallable (data/callable.ts 167-204) only calls mutateAsync and unwraps, with no invalidate or onSuccess. The SDK's useExecuteWorkflowNodeMutation (hooks/workflow.js) is a plain useMutation with no invalidateQueries, and app/src has no global MutationCache |
| t.05 | yes | yes | yes | PlaybooksListScreen.tsx line 295: duplicateRow awaits duplicate, then refresh(playbook, clause, version), then flash. lib/data.ts line 464: useRefresh calls invalidateQueries with the readsObjects predicate (object_type match, or a gated read through READS_BY_OBJECT). The list read useData('playbook-counts', 'storage', { object: ENTITY.playbook }) is in its reach. Others checked: archive (line 317 refresh(ENTITY.playbook)), import (ImportAgentPlaybook.tsx 151/217/323), the row dialogs (playbookRowDialogs.tsx 54/140/219, so rename), and useClonePlaybook.ts line 39 |
