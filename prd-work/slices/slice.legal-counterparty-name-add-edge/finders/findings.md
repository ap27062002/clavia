---
finder: findings
slice: slice.legal-counterparty-name-add-edge
status: done
---

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows: read prd-work/findings.md in full (grep for "counterparty", "trim", "draft", "chat draft", "legal-counterparty-name"). The counterparty-named lines there are about other features: the template-draft handle collision (f.chat-template-draft-handles-can-collide-and-silently-reopen), the hand-edit guard's seven-field list on Update Draft (f.2026-11-06-hand-edit-guard-covers-seven-fields), the first-version shared-name default, the Send dialog's signer collection, and a details-page title wrap question -- none names a save racing a delete, a second call into `legal-counterparty-name.add`, or a problem with the trim/draft-join rules this slice touches. One fixed item (near line 851, "FIXED 2026-11-14") already closed the one proof gap about the spaces-only case on the typed-name-trimmed proof; it is resolved, not a hard part of this slice.
