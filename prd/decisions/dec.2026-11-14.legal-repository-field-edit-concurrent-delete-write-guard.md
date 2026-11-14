---
id: dec.2026-11-14.legal-repository-field-edit-concurrent-delete-write-guard
kind: decision
title: A save that lands during a delete-hold is refused the same way a save on a gone document is
status: agreed
---

# A save that lands during a delete-hold is refused the same way a save on a gone document is

## 1. Question
A Legal user saves a custom field in the same instant another Legal user deletes the document (a
delete-hold, inside the Undo window): today's Update automation writes the field by document id
alone, with no check that the document is still not held for delete, and the Delete automation's
hold-write does not move Last updated, so the save's own stale-page check cannot catch the race
either. May engineering add a "still not deleted" check to the save's write step, to close this race
the same way the decided rule already means for a save that arrives after the delete finishes?

## 2. Choice

```decision
id: dec.2026-11-14.legal-repository-field-edit-concurrent-delete-write-guard
question: May engineering add a "still not deleted" check to the save's write step, to close the concurrent-delete race the same way a save on an already-deleted document is refused?
options: [yes: add a deleteHeldAt check to the save's write step, so a save that lands during a delete-hold is refused the same way a save on an already-deleted document is; no: accept the race as it is, since the window is milliseconds and the Undo window still lets the deleting person recover the document]
chosen: yes: add a deleteHeldAt check to the save's write step, so a save that lands during a delete-hold is refused the same way a save on an already-deleted document is
reason: pm:answers.md "yes: add a deleteHeldAt check to the save's write step, so a save that lands during a delete-hold is refused the same way a save on an already-deleted document is"
door: one-way
decided_by: Sujal Aggarwal
date: 2026-11-14
answers: [q.legal-repository-field-edit-concurrent-delete-write-guard]
cases: [legal-repository-field.edit.k.concurrent-delete, hp.save-races-concurrent-delete]
changes: [legal-repository-field.edit.r.a-save-on-a-document-that-is-gone]
row_answer: block
rule_text:
- legal-repository-field.edit.r.a-save-on-a-document-that-is-gone: **If** the document was deleted or erased, or is held for delete inside the Undo window, while its details page was open, **then the system shall** refuse the save, keep nothing, and show the page's document as deleted (conv.deleted-link.r.a-deleted-link-reads-as-deleted).
may_change_if: the platform gains record-level locking between automations, which could replace the deleteHeldAt check
```

## 3. Why

The PM's answer closes the race the hard-part judge found (hp.save-races-concurrent-delete,
legal-repository-field.edit.k.concurrent-delete): a save that lands while a delete-hold is live is
refused exactly as a save on an already-gone document is, by reading the same `deleteHeldAt` field
the Delete automation already writes today. No stored shape, field or history row is added; the
existing rule `legal-repository-field.edit.r.a-save-on-a-document-that-is-gone` is broadened to
cover the held-for-delete case too, instead of a second rule saying the same thing twice.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
