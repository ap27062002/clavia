# Routing, Repository run, round 1 (2026-11-13)

Check output: `prd-work/check/round-repository-1.txt`, exit 1. Every blocking line is old: the same
items fail on a clean worktree of main (60295f43) with the same inventory. This run adds no
blocking item, so nothing below blocks. Rows marked `report` are report lines new in this run, and
the open requests the writers' notes leave.

| check id | failing id | page | owner | sent |
|---|---|---|---|---|
| K83, K92, K87 | 1 above the listed count each (38, 39, 39); no part-6 screen among them | other parts' screens pages | not this run | no: was there before |
| INV1 50, INV2 47, INV3 1, INV4 1 | canvas.close ..., e-artifact-detail.legal-intake-show-request ..., obj-lb-request.l.?, service-hub-attachment | parts 1, 2, 4 | not this run | no: was there before |
| report: journeys item 1 | legal-repository-document.erase-after-retention (`reads` lacks legal-repository-document) | part-6-vault/legal-repository-document/erase-after-retention.md | repository-writer | yes |
| report: journeys item 7 | legal-repository-document.add (says it starts the name add only for an unmatched name) | part-6-vault/legal-repository-document/add.md | repository-writer | yes |
| report: R17 (9) | rules on delete, erase-after-retention, set-terminated, set-type | legal-repository-document action pages | repository-writer | yes |
| report: R29 (14) | `.t.` rows on delete, download, download-group, set-* | legal-repository-document action pages | repository-writer | yes |
| report: journeys item 6 | legal-repository-import.add-from-device.r.the-start-message ("Uploading 1 files") | part-6-vault/legal-repository-import/add-from-device.md | repository-import-writer | yes |
| report: journeys item 7 | legal-counterparty-name.add (`reads: []`; who decides the match) | part-6-vault/legal-counterparty-name/add.md | repository-import-writer | yes |
| report: R17 (4) | legal-repository-import.check.r.*, .add-from-connection.r.the-picker-opens-on-the-company-connection, legal-counterparty-name.add.r.a-new-name-is-stored-as-saved | legal-repository-import and legal-counterparty-name action pages | repository-import-writer | yes |
| report: R21 | legal-repository-import.check.r.no-one-overrides-a-refusal | part-6-vault/legal-repository-import/check.md | repository-import-writer | yes |
| report: R29 (10) | `.t.` rows on legal-repository-field.edit, add-from-connection, add-from-device, check | legal-repository-import and legal-repository-field action pages | repository-import-writer | yes |
| report: journeys item 5 | legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top (a row turning Added under a filter) | part-6-vault/legal-repository-import/00-about.md | repository-thing-writer | yes |
| report: R17 (10) | legal-repository-document.r.*, legal-repository-import.r.*, legal-counterparty-name.r.* | part-6 00-about pages | repository-thing-writer | yes |
| report: R22 | legal-repository-document.r.end-date-windows-count-from-today (says 90, no quote does) | part-6-vault/legal-repository-document/00-about.md | repository-thing-writer | yes |
| note (import-writer §4) | legal-repository-import.x.an-envelope-with-two-documents ("the second event adds nothing"), legal-repository-document.x.a-new-subsidiary-is-typed | part-6 00-about pages | repository-thing-writer | yes |
| note (plan §10 request 1) | screen.rail (in the note's `changed`; the row still says Vault) | screens/part-1-chat.md | part-1 chat-screens-writer | yes, outside this run |
| note (import-writer §2) | legal-activity.legal-intake-update-field, legal-intake-settings.legal-intake-create-request (one sentence: starts legal-counterparty-name.add) | part-4, part-9 action pages | part-4 and part-9 owners | yes, outside this run |
