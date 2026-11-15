---
slice: slice.legal-repository-document-delete-edge
kind: today-check
checker: check-today-subagent-checker
made_at: 2026-11-14T21:55:00Z
status: done
skill_version: git:3c1df3f5 files:a85c1012
---

# Today check: delete edge cases

Sample from `check.py --sample`: t.02, t.03 (2 of 3 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | re-read `n_plan`'s groovy in 6af6f0ddf3a78544d06d13b3_8.json (version 8, the highest on disk): `if (!d.id && imp.id && imp.state == 'in-process') return out(error: str(imp.fileName) + ' is still being imported.')` is a live branch, reached before any document exists; the quote is code, not a description or help key |
| t.03 | yes | yes | yes | re-read RepositoryListScreen.tsx: the row menu's Delete entry is `{ label: 'Delete', icon: 'trash', danger: true, disabled: true, why: NEXT, run: () => {} }`, and no route-change or `onOpen` hook anywhere in the file calls the delete automation; grepped the whole repository/ folder for "deleteHeldAt" on the frontend side and found none. `RepositoryUploads.tsx` does have its own `beforeunload` listener, but it is scoped to an upload in progress and warns, not sends an op "now" delete call, so it does not hold for this claim |
