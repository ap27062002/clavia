---
slice: slice.lb-1151-a-gone-playbook-keeps-its-way-back
kind: today-check
checker: lb-1151-checker
made_at: 2026-11-28T14:20:00Z
status: done
skill_version: git:37cdd11a5 files:882d9a07
---

# Today check: a playbook that is gone has no way back

Sample from `check.py --sample`: t.01, t.02, t.03, t.07 (4 of 8 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | origin/main PlaybookArtifact.tsx line 806 returns the words after line 803's playbookIsGone({ loading, row }) check; nothing in PlaybookArtifactLive calls close or navigate, so the canvas stays open on its handle. The fixed file keeps the same words, now as PlaybookGone's child |
| t.02 | yes | yes | yes | origin/main line 806 is `return <div className="pbv-gone">...` with no header; the only header with the lead button (line 543 `const lead = leadButton(open)`) and Close (line 671) is inside PlaybookArtifact, rendered at line 801 only when `playbook` is set. Grep of origin/main for pbv-back: one hit, in that header |
| t.03 | yes | yes | yes | origin/main lines 783-784: `if (error)` returns a bare pbv-gone div with the failed-read words, before any header; the same dead end as t.02 |
| t.07 | yes | yes | yes | artifactStore.ts line 51: openArtifact only sets the frame (artifact, vi, route, fromList, published, page) and expanded; line 52 close sets open to null. No read of the record anywhere in the store. ArtifactViewer.tsx line 15 draws PlaybookArtifactLazy on artifact.props.entityId with no check either |
