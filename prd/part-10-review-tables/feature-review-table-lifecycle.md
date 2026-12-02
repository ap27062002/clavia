---
id: feat.review-table-lifecycle
kind: feature
title: Rename, duplicate, archive, restore, delete
part: part-10-review-tables
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer]
load: [q.feat-review-table-lifecycle-load-and-cost]
cost: [q.feat-review-table-lifecycle-load-and-cost]
---

# Rename, duplicate, archive, restore, delete

## 1. Job
When a review is renamed, repeated, finished or no longer wanted, I want to rename it, copy it to read again from the start, put it away read only, bring it back, or delete it for good after being asked, so the list holds the tables my team is working on and nothing is lost by mistake.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.review-table-lifecycle.scope.rename | in | Rename from the pencil beside the name or the chat, for the owner, Edit and Legal Admin; up to 100 characters, an empty name keeps the old one; the chat's title follows only when it was the old name | a table's name is how it is found | pm:request-2026-11-30-review-tables.md "The table's chat keeps its own title unless it was the same as the old name, in which case it follows." |
| feat.review-table-lifecycle.scope.duplicate | in | Duplicate from the list's row ⋯, for the owner, Edit and Legal Admin: a new Active table with the same documents, columns and instructions, read again from the start, named <name> (copy), owned by who duplicated it, beside a new chat; verifications, edits, flags, comments, assignments, sharing and history are not copied | the same review run again on fresh readings | pm:request-2026-11-30-review-tables.md "Not copied: verifications, edits, flags, comments, assignments, sharing, history." |
| feat.review-table-lifecycle.scope.archive | in | Archive from the list's row ⋯, for the owner and Legal Admins only, with no dialog and with Undo: read only and seen only by them, off everyone else's list, folders no longer watched, still exportable, answers, comments, history and sharing kept; in its chat Clavia answers questions and refuses changes | a finished review is kept for the record | pm:request-2026-11-30-review-tables.md "Owner and Legal Admins only. No dialog:" · pm:request-2026-11-30-review-tables.md "keeps its answers, comments, history and sharing." · pm:request-2026-12-02-review-tables-new-design.md "Archive and Restore are in the list's row ⋯ menu, for the owner and Legal Admins." |
| feat.review-table-lifecycle.scope.restore | in | Restore from the list's row ⋯ or the archived note, for the owner and Legal Admins only: Active again, everyone's role back, folders watched again, files that arrived meanwhile shown as new | an archived review can be picked up again | pm:request-2026-11-30-review-tables.md "Watched folders are watched again; files that arrived meanwhile show as new." |
| feat.review-table-lifecycle.scope.delete | in | Delete from the list's row ⋯, Active or Archived, for the owner and Legal Admins only, asks first and has no Undo: the table, its answers, comments and history go for everyone; the documents stay where they came from; its chats stay with the table replaced by one line (dec.2026-11-30.a-review-table-delete-is-for-good) | a delete erases other people's review work | pm:request-2026-11-30-review-tables.md "S4 Delete: option b) Keep the confirm, and no Undo." · pm:request-2026-12-02-review-tables-new-design.md "Deleting a table still asks first and is for good (" |
| feat.review-table-lifecycle.scope.draft-and-publish | out | a Draft or Published status, Publish, and versions of a table: a change made by chat is not saved as a new version, and there is no Versions list | the request's own no: a new table is Active (dec.2026-11-30.review-tables-is-written-from-the-request, dec.2026-12-02.no-table-versions) | pm:request-2026-11-30-review-tables.md "There is no Draft, Published, Publish or versions." · pm:request-2026-12-02-review-tables-new-design.md "; there is no Versions list." |
| feat.review-table-lifecycle.scope.save-to-vault | out | Save to Vault, and anything else about the Vault, hidden until the Vault exists; nothing is saved to the Repository, which documents are only imported from | later: section 31 of the request, once the Vault exists (dec.2026-12-02.repository-is-import-only-and-the-vault-is-later) | pm:request-2026-11-30-review-tables.md "(Save to Vault is not in this version, 31.)" · pm:request-2026-12-02-review-tables-new-design.md "Save to Vault and anything else about the Vault is later work, hidden until the Vault exists." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.review-table-lifecycle.step.rename | rename the table in the Rename dialog | screen.review-rename-dialog.rename | legal-review-table.rename |
| feat.review-table-lifecycle.step.rename-by-chat | ask in the chat to rename the table | screen.composer.send | legal-review-table.rename |
| feat.review-table-lifecycle.step.duplicate | duplicate a table from its row ⋯ | screen.review-tables-list.row-duplicate | legal-review-table.duplicate |
| feat.review-table-lifecycle.step.archive | archive a table from its row ⋯ | screen.review-tables-list.row-archive | legal-review-table.archive |
| feat.review-table-lifecycle.step.restore | restore it from its row ⋯ | screen.review-tables-list.row-restore | legal-review-table.restore |
| feat.review-table-lifecycle.step.restore-from-the-note | restore it from the archived note in the table | screen.review-table.archived-restore | legal-review-table.restore |
| feat.review-table-lifecycle.step.delete | delete a table, after the dialog | screen.review-delete-dialog.delete | legal-review-table.delete |

## 4. Work with no screen
None: each of the five acts is a person's, from a control or the chat.

## 5. Targets
None: no target is set yet; the load and cost are asked in q.feat-review-table-lifecycle-load-and-cost below.

## 6. Slices
None: no slice exists for review tables yet.

## 7. Questions about scope
Depth: full (dec.2026-11-30.review-tables-depth).

```question
id: q.feat-review-table-lifecycle-load-and-cost
blocks: [feat.review-table-lifecycle]
ask: How many renames, duplicates, archives, restores and deletes a day, and what may one cost? Each writes the table; a duplicate also copies its rows, columns and instructions and starts a reading from the start, whose cost is the reading feature's; a delete erases the table and what is its own. The request gives no number.
options: [5 people at once, 50 such acts a day, an act under 0.1 cent and a duplicate under 1 cent before its reading; 20 people at once, 250 such acts a day, an act under 0.5 cent and a duplicate under 5 cents before its reading]
recommended: 5 people at once, 50 such acts a day, an act under 0.1 cent and a duplicate under 1 cent before its reading
default_if_no_answer: 5 people at once, 50 such acts a day, an act under 0.1 cent and a duplicate under 1 cent before its reading
door: two-way
level: main
who: [engineering]
status: open
```
