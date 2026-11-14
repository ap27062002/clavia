---
id: cases.legal-repository-field-edit-edge
kind: cases
slice: slice.legal-repository-field-edit-edge
change: chg.2026-11-14.legal-repository-field-edit-edge
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Cases: slice.legal-repository-field-edit-edge

## 1. What changes
target text kept; the code must follow it (gap rows missing-action:legal-repository-field.edit.r.a-save-on-a-document-that-is-gone, missing-action:legal-repository-field.edit.r.picking-the-same-day, missing-action:legal-repository-field.edit.r.spaces-around-a-value, missing-action:legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does)

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-repository-field.edit | legal-repository-field | update | chg names legal-repository-field.edit.r.a-save-on-a-document-that-is-gone | yes |

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-field.edit~legal-repository-field.history.none | history | legal-repository-field.history.none | copies nothing; personal none | keep | none of the four edge rules under test (a save refused when the document is gone, picking the day already saved, trimming spaces, the Today link) add, remove or redirect any history write; `legal-repository-field.edit`'s `writes_history` stays `[]` after the change, so the action still copies nothing to history | none | two-way | see legal-repository-field.edit |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-field.edit.k.concurrent-delete | other | n/a | n/a: not a case the book names yet (added by the hard-part judge from hp.save-races-concurrent-delete) | block | the decided rule for a save on a gone document (legal-repository-field.edit.r.a-save-on-a-document-that-is-gone) answers a delete that finished before the save call starts; it does not say what happens when a delete-hold lands in the instant between this same save call's own document read and its own document write. Today's two automations do not settle this: the Update automation's write filters only by document id with no deleteHeldAt check, and the Delete automation's hold-write never moves lastUpdated, so neither side's guard catches the other. A race with no lock: this is not settled by reading the code, so no answer is guessed. Decided: dec.2026-11-14.legal-repository-field-edit-concurrent-delete-write-guard. | q.legal-repository-field-edit-concurrent-delete-write-guard | one-way | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "numberOfRecordsToUpdate": "SINGLE" · be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "updates: [[actionType: 'SET', fieldName: 'properties.deleteHeldAt', setValue: now]" |

## 8. Questions

```question
id: q.legal-repository-field-edit-concurrent-delete-write-guard
blocks: [legal-repository-field.edit.k.concurrent-delete]
ask: A Legal user saves a custom field in the same instant another Legal user deletes the document (a delete-hold, inside the Undo window): today's Update automation writes the field by document id alone, with no check that the document is still not held for delete, and the Delete automation's hold-write does not move Last updated, so the save's own stale-page check cannot catch the race either. May engineering add a "still not deleted" check to the save's write step, to close this race the same way the decided rule already means for a save that arrives after the delete finishes?
options: [yes: add a deleteHeldAt check to the save's write step, so a save that lands during a delete-hold is refused the same way a save on an already-deleted document is; no: accept the race as it is, since the window is milliseconds and the Undo window still lets the deleting person recover the document]
recommended: yes: add a deleteHeldAt check to the save's write step, so a save that lands during a delete-hold is refused the same way a save on an already-deleted document is
default_if_no_answer: yes: add a deleteHeldAt check to the save's write step, so a save that lands during a delete-hold is refused the same way a save on an already-deleted document is
door: one-way
level: edge
who: [product, engineering]
status: answered
answer: yes: add a deleteHeldAt check to the save's write step, so a save that lands during a delete-hold is refused the same way a save on an already-deleted document is (dec.2026-11-14.legal-repository-field-edit-concurrent-delete-write-guard)
```
