---
slice: slice.legal-repository-document-download-group
kind: today-check
checker: check-today-subagent-checker
made_at: 2026-11-14T23:15:00Z
status: done
skill_version: git:3c1df3f5 files:a85c1012
---

# Today check: Legal users can download a whole group of documents as one .zip

Sample from `check.py --sample`: t.01, t.02, t.03, t.05 (4 of 5 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | RepositoryListScreen.tsx line 888: `items={[{ label: 'Download ZIP', icon: 'download', disabled: true, why: NEXT, run: () => {} }]}`, the group header's only menu item |
| t.02 | yes | yes | yes | re-read `n_grp`'s groovy in 6af6f0e72b51f02afcc90e53_7.json (version 7, the highest on disk): `order` comes from the `listed` parameter (the List automation's own filtered, searched, grouped read), and `byId` drops rows whose `deleteHeldAt` is set; In process rows are never members of `order` since they are never grouped at all |
| t.03 | yes | yes | yes | same `num(it.deleteHeldAt) == null` filter confirmed at t.02; cross-checked against `legal-repository-document.delete.r.when-the-delete-is-made`'s text in delete.md, which says the document stays "stored and shown to other Legal users" until the message's time is up — the .zip omits it before then |
| t.05 | yes | yes | yes | grepped `RepositoryListScreen.tsx` for "Downloading" and "as one .zip": no match outside this automation's own return value; the group menu has exactly one disabled item |

No row disagrees with today.md; nothing sent back to the reader.
