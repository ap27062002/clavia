---
slice: slice.legal-repository-document-download-group-edge
kind: today-check
checker: check-today-subagent-checker
made_at: 2026-11-14T23:35:00Z
status: done
skill_version: git:3c1df3f5 files:a85c1012
---

# Today check: Files in a downloaded .zip never share a name

Sample from `check.py --sample`: t.01, t.02 (2 of 2 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | re-read `n_grp`'s groovy in 6af6f0e72b51f02afcc90e53_7.json (version 7, the highest on disk): the full loop is `for (int k = 1; taken.contains(fn.toLowerCase()); k++) fn = base + ' (' + k + ').' + ext`, run per document in `order`, with `taken` a per-call set so the second Acme NDA really gets " (1)"; re-confirmed the group menu (RepositoryListScreen.tsx) has no code path that calls op "group" at all |
| t.02 | yes | yes | yes | `n_grp` ends with `if (!files) return [ok: false, error: 'Nothing to download yet.', files: [], zipName: '', count: 0, message: '']`, reached whenever the filtered `byId` list is empty; this is a live early return, not a comment or description string |

No row disagrees with today.md; nothing sent back to the reader.
