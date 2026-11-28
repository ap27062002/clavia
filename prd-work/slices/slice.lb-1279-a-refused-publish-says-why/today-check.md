---
slice: slice.lb-1279-a-refused-publish-says-why
kind: today-check
checker: lb-1279-checker
made_at: 2026-11-28T14:40:00Z
status: done
skill_version: git:37cdd11a5 files:882d9a07
---

# Today check: a refused publish that names no clause leaves the dialog with nothing to say

Sample from `check.py --sample`: t.01, t.04, t.05, t.06, t.07, t.08 (6 of 10 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | 6ae185a10b29da15b96fce87_24.json line 873, the check step's code: `if (pbs.isEmpty())` sets ok no and the quoted message; the result keeps problems as `[]`; no write step runs on ok no |
| t.04 | yes | yes | yes | same step: `problems <<` appears once, inside the clause loop under the Starting Position check; the missing-playbook, archived, truncated (over 500) and no-rows branches set only ok and message |
| t.05 | yes | yes | yes | origin/main PublishPlaybookDialog.tsx: the catch (lines 280-290) toasts, then `setProblem(... : null)`; the only pbp-notice paragraph is under `{problem && (`, with the Finish words. An empty problems list leaves the body with no message |
| t.06 | yes | yes | yes | line 297 now (unchanged by the fix): problems read from failureResult; the over-500 answer has an empty list (t.04), so it took t.05's path |
| t.07 | yes | yes | yes | origin/main line 284 is the toast.error(failureMessage(...)) the claim names in words; data/callable.ts line 142 returns the root cause or output message that starts with Refused:, else the platform's sentence |
| t.08 | yes | yes | yes | origin/main line 288: the catch calls onPublished(). PlaybookArtifact.tsx 758-759 mounts the dialog only while `row` is read, with onPublished={reload}; line 806 shows "This playbook no longer exists." for a gone playbook. playbookRowDialogs.tsx 138-140: editor.reload() and refresh; line 123 toasts and calls onClose when the read fails. After the fix line 300 is `if (landed) onPublished()` |
