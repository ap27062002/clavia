---
slice: slice.legal-repository-document-download
round: 1
status: done
checked: [legal-repository-document.download.k.deleted-link]
skill_version: git:3c1df3f5 files:a85c1012
---

# Review of cases: slice.legal-repository-document-download

## 1. Counts
Rows checked: 1 (one-way rows checked: 0, none exist in this slice). Section 7 has exactly one
"other" row and no one-way rows, so per the card's rule (fewer than 5 other rows, check at least
1), checking this one row is the full sample.

## 2. What I checked

### `legal-repository-document.download.k.deleted-link`, answer `block`, door `two-way`
- **Source read:** `be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json`. The quoted
  line matches the deployed automation exactly: `if (!d.id || num(d.deleteHeldAt) != null) return
  [ok: false, deleted: true, error: 'This document was deleted.', file: [:], fileName: '',
  message: '']`. The happy path below it builds `fileName` from `d.name` and `d.fileFormat` and
  `message: 'Downloading ' + fn'`, matching `legal-repository-document.download.r.the-stored-file-
  under-the-documents-name` and the two screen-text rows this change touches.
- **Book check:** `legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-
  sends` (status `decided`, `dec.2026-10-27.pm-is-the-reference`) does define "gone" in its own
  "If" clause as "already gone (deleted for good or erased)" — the row's quote is exact. A
  document only inside another user's Undo hold is not "deleted for good" (that only happens once
  the "<name> deleted." message leaves the screen without Undo —
  `legal-repository-document.delete.r.gone-for-good-once-the-message-goes`, decided) and is not
  "erased" (only `erase-after-retention` does that). So the guard's `deleteHeldAt != null` branch
  refusing *during* the hold is wider than the book's "gone", confirming the row's own hard part
  (`hp.download-guard-fires-during-undo-hold`) rather than contradicting the row's `block` answer.
  The `block` answer itself is for the case the row kind actually names — a link to a document
  that is *actually* gone — and that case is unaffected by the hold-timing bug, which is tracked
  separately in hard-parts.md and is marked `kept`, not folded into this row's answer.
- **After the change?** The automation (op `one`) is already built and deployed; this change only
  wires the two screens to it. The reason does not describe behaviour that the change would alter;
  it describes the automation as it stands today and as it will stand after the wiring, which is
  the same code path. Holds.
- **One GWT the answer doesn't cover, tried:** erasure-after-retention deletes the document row,
  its fields, its import and its file together, "for good" — nothing is left to read by id, so
  `!d.id` on a later read is true and the guard still reads as `deleted: true`. This is consistent
  with the row's claim that `!d.id` (not just `deleteHeldAt`) is also a legitimate "gone" check.
  No gap found here.
- **Door check:** this row sends no message to a person, holds no one part way through, changes
  no stored shape and deletes nothing — it only decides a refuse-vs-succeed branch and a screen
  state. `two-way` holds; nothing here matches the CLAUDE.md one-way list (stored data shape,
  messages to real people, people part way through, deleting data, money, law, privacy,
  permissions).
- **Brothers:** no blocking finding was found on this row, so no sibling-row hunt was triggered
  (method step 6 only applies once a row you check has a blocking finding).

## 3. Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-repository-document.download.k.deleted-link | unclear | book:prd/part-6-vault/legal-repository-document/delete.md "legal-repository-document.delete.r.when-the-delete-is-made" — this rule's own front matter is `status: unknown`, `decision: none`, blocked by the open one-way question `q.legal-repository-document-delete-when-the-browser-is-cut-off` (asking only how a *crashed or cut-off* browser's delete is timed). The row's reason cites this unknown rule as if settled, alongside the decided `a-gone-document-refuses-what-an-open-page-sends`. The row's `block` conclusion still holds without it — the decided rule's own "gone (deleted for good or erased)" definition is enough on its own to show a hold-only document is not gone — but the reason should lean on the decided rule alone, or flag that part of its support is still open, so a reader does not take the open question as settled. | no | open |

No blocking finding. `legal-repository-document.download.k.deleted-link` answer `block`, door
`two-way`, holds.
