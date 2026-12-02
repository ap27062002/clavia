---
finder: code
slice: slice.lb-1354-back-lists-the-new-draft
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the bug shows only while the list's cached read is under 30 seconds old: the app's default staleTime keeps a read fresh for 30 s, so going back after 30 s re-reads on mount and shows the new row with no fix | a proof or browser check that waits on the draft (typing a name, a slow network) can pass on today's code; the check must go back within 30 s of the list's last read | fe:data/repository.ts "the app's default keeps one fresh" |
| code.2 | useRefresh refetches only reads a mounted screen shows; a read off screen is only marked stale, so whether the list re-reads depends on where the refresh sits against navigate (the list is remounted under the artifact by PlaybookOpen) | the create's handler lives in the list's menu, which unmounts and remounts when the route moves from /playbooks to /playbooks/<key>; useRefreshCached exists for "a screen about to open on a record that is new" | fe:lib/data.ts "`useRefresh` only marks a read off screen stale" |
| code.3 | refreshing ENTITY.playbook and ENTITY.playbookClause also re-reads the new draft's own sheet reads (usePlaybook, usePlaybookClauses) while the person is typing a name into the title | the cursor is put in the title right after navigate, and the agreed fast-typed-name proof types 64 characters without a pause; only the editor's dirty guard stops the refetch from re-seeding the title | fe:clavia/playbooks/usePlaybookEditor.ts "so a refetch cannot eat what is being typed" |
| code.4 | the refresh must run on the failure path too, but only failureResult(...).playbook_key tells today's code a row was made; a refused create (nothing written) and a dropped answer look the same in the catch | the chg asks for a refresh "after the half-way create that still made a row"; the catch has no other signal that a row exists | fe:clavia/playbooks/NewPlaybookDialog.tsx "const half = failureResult<CreatePlaybookResult>(failure)?.playbook_key" |
