---
slice: slice.lb-1299-link-name-rides-on-publish
kind: decision-review
round: 1
reviewer: lb-build code-review (Opus 5.5 agent)
status: done
date: 2026-11-30
---

# Decision review: slice.lb-1299-link-name-rides-on-publish

| choice | where | door | why this way | undo cost |
|---|---|---|---|---|
| the name rides in the publish call (dec.2026-11-30.the-link-name-rides-on-the-publish) | fe:clavia/playbooks/PublishPlaybookDialog.tsx "await publish({ playbookKey: pb.id, linkName: linkWrites.withPublish })" | two-way | decided by engineering, Harshal Kotti, 2026-11-30 | low |
| the taken-name refusal is shown as other refusals are, the draft kept | fe:clavia/playbooks/playbookModel.ts "return message.replace(/^\s*Refused:\s*/i, '').trim()" | two-way | the dialog's one refusal path | low |

## Findings
None open.
