---
finder: findings
slice: slice.legal-repository-import-add-from-device
status: done
---

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | stored files already outlive their rows in this app; this change adds a new way: files the uploader sent whose import is never made stay in cloud storage with nothing pointing at them | the finding shows the store keeps a file when its row goes and nobody erases it; for a device upload refused at add-files no row is ever made to erase it from | findings:findings.md "leaves each version's uploaded file in cloud storage" |
| findings.2 | the start message must show through the app's one message area, the same as Intake, but Intake's messages have no book row, so the message's place and timing have nothing to be proved against | the start rule and the PM both point at Intake for messages; the finding says part 4 has no row for them | findings:findings.md "points at Intake for keyboard use" |

The folder prd-work/findings/ does not exist; prd-work/findings.md was read in full for the Repository, uploads, imports and the things linked to them.
