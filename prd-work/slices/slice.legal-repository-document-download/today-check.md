---
slice: slice.legal-repository-document-download
kind: today-check
checker: check-today-subagent-checker
made_at: 2026-11-14T22:55:00Z
status: done
skill_version: git:3c1df3f5 files:a85c1012
---

# Today check: Legal users can download a Repository document in its stored format

Sample from `check.py --sample`: t.01, t.02, t.04, t.05 (4 of 5 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | RepositoryListScreen.tsx line 755: `{ label: 'Download', icon: 'download', disabled: true, why: NEXT, run: () => {} }`; grepped RepositoryDocumentPage.tsx for "Download" (case-insensitive) and found zero matches, confirming no control exists there at all |
| t.02 | yes | yes | yes | re-read `n_one`'s groovy in 6af6f0e72b51f02afcc90e53_7.json (version 7, the highest on disk): `if (!d.id || num(d.deleteHeldAt) != null) return [ok: false, deleted: true, error: 'This document was deleted.', ...]` refuses on `deleteHeldAt` alone, not only on a missing document id; this is stricter than the book's "already gone" wording, confirming the claim and the disagreement it feeds (d.02) |
| t.04 | yes | yes | yes | re-grepped the whole of RepositoryDocumentPage.tsx for "pdf", "doc", ".docx" and "Downloading": no match, confirming no download message of any kind is built there |
| t.05 | yes | yes | yes | `n_gateQ`'s title and filter (`{{ n_gate.outputs.result.deny }}` = "yes") match the delete automation's own role gate pattern exactly; `n_gateStop`'s presence (a STOP node right after) confirms the deny branch actually exits, not merely logs |

No row disagrees with today.md; nothing sent back to the reader.
