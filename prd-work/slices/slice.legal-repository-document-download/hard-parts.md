---
id: hard-parts.slice.legal-repository-document-download
kind: hard-parts
slice: slice.legal-repository-document-download
change: chg.2026-11-14.repository-download-one
status: done
skill_version: git:3c1df3f5 files:a85c1012
---

# Hard parts: slice.legal-repository-document-download

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 1 |
| code | the code of the touched actions, at the newest version | finders/code.md | 2 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.download-guard-fires-during-undo-hold | The download automation's "is it gone" guard (op `one`) refuses as `deleted: true` as soon as `deleteHeldAt` is set, not only once the document is deleted for good or erased — stricter than the delete page's own definition of "gone". | This slice wires both screens straight to that guard. A second Legal user who opens Download on a row while the deleting user is still inside the 10-second Undo hold is told the document was deleted, even though the delete rule says the server keeps it "stored and shown to other Legal users" until the hold ends, and the document may never actually be deleted if Undo is pressed. The two users' actions (one's delete-hold wait, the other's download) are not held to the book's own timing. | code.1 | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends; be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "if (!d.id \|\| num(d.deleteHeldAt) != null) return [ok: false, deleted: true, error: 'This document was deleted.'" | legal-repository-document.download.k.deleted-link; proof: downloading a document that is only inside another user's Undo hold window succeeds, or is at least not refused as deleted — only a document deleted for good or erased refuses with `deleted: true` | kept |
| hp.row-deleted-link-case-has-no-worked-example | download.md's own deleted-link case points the row-menu Download and the details-page Download at a rule whose only worked example is a page a person has OPEN (Raj's details page showing "Orbit SOW" as deleted with "← Repository"); there is no example of what a LIST ROW does when its own Download comes back refused as gone. | Both Download controls this slice wires are `started_from legal-repository-document.download`, but the book gives the builder nothing row-specific to copy. Left as is, "show the document as deleted, with the way back to the list" is open to being read as "take the row out of the list" (blank) instead of a deleted-looking row — exactly the ambiguity `conv.deleted-link.r.a-deleted-link-reads-as-deleted` exists to close ("never show a blank, a raw id, or an error that stops the screen"). Neither control is built yet (both are still `disabled`, `why: NEXT`), so this is a gap to close before either is wired, not a code bug to fix. | book.1 | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends; fe:clavia/repository/RepositoryListScreen.tsx "{ label: 'Download', icon: 'download', disabled: true, why: NEXT, run: () => {} }" | legal-repository-document.download.k.deleted-link; proof: when a download refuses as deleted, the list row shows in place as deleted, with a way back to the list — never removed with no trace, and never a blank or a raw id, per `conv.deleted-link.r.a-deleted-link-reads-as-deleted` | kept |
| hp.list-already-handles-deleted-downloads | code.2 claimed the list screen already has a `downloadOne` handler that removes a row from `removedIds` on a `deleted: true` refusal, disagreeing with the details page's `doc.refetch()` handling. | Checked against the actual file: `RepositoryListScreen.tsx` has no `downloadOne`, `removedIds` or `res.deleted` anywhere (`grep` across `app/src` finds none); its Download item is still `disabled: true` behind a TODO naming this very slice. `RepositoryDocumentPage.tsx` likewise has no Download control or deleted-refusal handling for it; its `res.deleted` branch belongs to the unrelated field-edit `run()` flow. The quote does not say what the row claims — there is no existing code to disagree with yet. | code.2 | n/a: quote not found; dropped, see hp.row-deleted-link-case-has-no-worked-example for the real (book-level) version of this gap | dropped: the quoted `downloadOne`/`removedIds` mechanism does not exist in the repo; both screens' Download controls are still disabled stubs, so there is no current code behaviour to contrast — the real gap is book-level, kept as hp.row-deleted-link-case-has-no-worked-example | dropped |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: this change reads an existing stored file and field as they are; no field or table shape changes |
| Scale and read limits | does not apply: finders/scale.md traced the touched action's own branch (op `one`) straight to a single `storage_by_unifyapps_get_record_by_id` read with no page limit; the one limit in limits.md sits on the `group` branch, which this action never reaches |
| Abuse | does not apply: no finder found a way to skip the screen that this change opens or widens; the automation's existing role gate (`n_gate`) is unchanged by this slice |
| Who may do it | does not apply: `who_may` (actor.lawyer, actor.legal-admin) is set by the existing role gate node, which this slice does not touch |
| How it reaches people | does not apply: this change sends no message to a person; it serves a file to the requesting browser only |
| Links to other things | hp.row-deleted-link-case-has-no-worked-example: the list row is itself a link to the document, and what it shows when that link's target is gone is exactly the deleted-link case this slice wires into |
| History that must survive a delete | does not apply: cases.md §6 finds no history rule naming this action |
| People part way through | hp.download-guard-fires-during-undo-hold: the deleting user is part way through (inside) the Undo hold wait when a second user's download request lands |
| Different behaviour per kind | does not apply: this change edits no list of kinds (cases.md §5) |
| Two things at the same time | hp.download-guard-fires-during-undo-hold: the delete's hold check and the other user's download are not held together |
| A trigger or timer that runs twice | does not apply: no finder found a retry or duplicate-run risk for a single get-and-serve read |
| Old data and the move to the new rule | does not apply: no stored row or rule is migrated by this change |
