---
slice: slice.legal-repository-document-delete-edge
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: check-today-subagent
made_at: 2026-11-14T21:40:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.repository-part
skill_version: git:3c1df3f5 files:a85c1012
---

# Today: delete edge cases (In process, leaving the page, a gone document)

## 1. The ask
> gaps.json's rows are confirmed on the base slice `slice.legal-repository-document-delete`, and `levels.slice_rows` (write-prd) hands the three `level: edge` rows below to this `-edge` slice (as `find_touched.py --gaps` does for its seeds). check.py's T2 compares a gap row's `slice` field by exact string equality and has no `levels.slice_rows` step, so it cannot accept these rows while `from: gaps`; see the skill-todo line filed at the end of this run. `from: request` is used here instead, quoting the same three confirmed gap rows' target text word for word:
> "[decided] A gone document refuses what a page still showing it sends: If a save, a download or a second delete arrives for a document that is already gone (deleted for good or erased), then the system shall refuse it with "This document was deleted.", change nothing, and the page that sent it shall show the document as deleted, with the way back to the list."
> "[decided] A row still In process cannot be deleted: If a Legal user picks Delete on a row still In process, then the system shall refuse with "<name> is still being imported." and open no dialog."
> "[decided] Leaving the page or closing the browser while the message shows deletes the document: When a Legal user leaves the Repository, opens a document, or closes the browser while the "<name> deleted." message still shows, the system shall delete the document for good then, as if the message had gone, and the message shall go with it, so Undo is no longer offered."

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | missing-action | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | nothing follows this rule: no automation, no object and no screen |
| missing-action:legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted | missing-action | legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted | nothing follows this rule: no automation, no object and no screen |
| missing-action:legal-repository-document.delete.r.leaving-the-page-sends-it | missing-action | legal-repository-document.delete.r.leaving-the-page-sends-it | nothing follows this rule: no automation, no object and no screen |

Seeds given to find_touched.py: legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends, legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted, legal-repository-document.delete.r.leaving-the-page-sends-it.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | not touched | n/a: the decision that backs the three edge rules; no code of its own | n/a: not code |
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | not touched | the thing itself; built by slice.legal-repository-document-delete | n/a: context only |
| legal-repository-document.delete | part-6-vault/legal-repository-document/delete.md | reads | the overall action is built by slice.legal-repository-document-delete; built by slice.legal-repository-document-delete | t.01, t.02, t.03 |
| legal-repository-document.delete.k.changed-while-open | part-6-vault/legal-repository-document/delete.md | not touched | n/a: answered by legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends above | n/a: no separate build |
| legal-repository-document.delete.k.deleted-link | part-6-vault/legal-repository-document/delete.md | not touched | n/a: answered by legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends above | n/a: no separate build |
| legal-repository-document.delete.k.empty-input | part-6-vault/legal-repository-document/delete.md | not touched | n/a: Delete takes no input; an In process row is "no document yet", answered by r.an-in-process-row-cannot-be-deleted | n/a: no separate build |
| legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | part-6-vault/legal-repository-document/delete.md | changes | confirmed gap missing-action:legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | t.01 |
| legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted | part-6-vault/legal-repository-document/delete.md | changes | confirmed gap missing-action:legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted | t.02 |
| legal-repository-document.delete.r.leaving-the-page-sends-it | part-6-vault/legal-repository-document/delete.md | changes | confirmed gap missing-action:legal-repository-document.delete.r.leaving-the-page-sends-it | t.03 |
| legal-repository-document.delete.x.an-in-process-row | part-6-vault/legal-repository-document/delete.md | not touched | n/a: worked example of r.an-in-process-row-cannot-be-deleted, not built separately | n/a: example only |
| legal-repository-document.delete.x.meera-closes-the-browser | part-6-vault/legal-repository-document/delete.md | not touched | n/a: worked example of r.leaving-the-page-sends-it, not built separately | n/a: example only |
| legal-repository-document.delete.x.meera-goes-to-intake | part-6-vault/legal-repository-document/delete.md | not touched | n/a: worked example of r.leaving-the-page-sends-it, not built separately | n/a: example only |
| legal-repository-document.delete.x.raj-edits-a-deleted-document | part-6-vault/legal-repository-document/delete.md | not touched | n/a: worked example of r.a-gone-document-refuses-what-an-open-page-sends, not built separately | n/a: example only |
| legal-repository-document.delete.x.two-people-delete-one-document | part-6-vault/legal-repository-document/delete.md | not touched | n/a: worked example of r.a-gone-document-refuses-what-an-open-page-sends, not built separately | n/a: example only |
| legal-repository-document.download.k.deleted-link | part-6-vault/legal-repository-document/download.md | not touched | n/a: names the same gone-document rule (t.01); download itself is slice.legal-repository-document-download's own build | n/a: cross-reference only |
| legal-repository-document.set-counterparty.k.deleted-link | part-6-vault/legal-repository-document/set-counterparty.md | not touched | n/a: names the same gone-document rule; set-counterparty has no slice yet and is out of this feature's 5 slices | n/a: cross-reference only |
| legal-repository-document.set-end-date.k.deleted-link | part-6-vault/legal-repository-document/set-end-date.md | not touched | n/a: names the same gone-document rule; set-end-date has no slice yet and is out of this feature's 5 slices | n/a: cross-reference only |
| legal-repository-document.set-renewal.k.deleted-link | part-6-vault/legal-repository-document/set-renewal.md | not touched | n/a: names the same gone-document rule; set-renewal has no slice yet and is out of this feature's 5 slices | n/a: cross-reference only |
| legal-repository-document.set-terminated.k.deleted-link | part-6-vault/legal-repository-document/set-terminated.md | not touched | n/a: names the same gone-document rule; set-terminated has no slice yet and is out of this feature's 5 slices | n/a: cross-reference only |
| legal-repository-document.set-type.k.deleted-link | part-6-vault/legal-repository-document/set-type.md | not touched | n/a: names the same gone-document rule; set-type has no slice yet and is out of this feature's 5 slices | n/a: cross-reference only |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json | 8 | 8 | yes | added by reader: the Legal Repository Delete automation (hold, undo, now, erase ops); `n_plan`'s groovy decides every branch |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the row's ⋯ menu and the group header's ⋯ menu; Download and Delete are stubbed disabled, with a TODO naming this feature |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The delete automation's plan step refuses a call for a document that no longer exists (already gone, held or erased) with the same words the rule names, changing nothing. | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "This document was deleted." | yes |
| t.02 | The delete automation's plan step refuses a call on a row whose import is still `in-process`, with "<file name> is still being imported.", before any document exists. | legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted | be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "is still being imported." | yes |
| t.03 | Nothing in the app today calls Delete when a Legal user leaves the Repository, opens a document, or closes the browser while the "<name> deleted." message shows: the Repository list screen has no Delete entry point at all (it is a disabled stub), so no page-leave or browser-close hook exists to send the automation's "now" op. | legal-repository-document.delete.r.leaving-the-page-sends-it | fe:clavia/repository/RepositoryListScreen.tsx "disabled: true, why: NEXT" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | read touched.json's json_paths (empty for this slice) and the delete automation's groovy for any id kept inside a JSON blob instead of a link row | 0 |
| used-by | checked whether any other automation's used-by or delete-check logic reads a document's held/gone state before acting; only the delete and download automations read `deleteHeldAt` | 0 |
| history | the book says the delete writes no history row (legal-repository-document.history.none); the automation's update and delete steps write no history object | 0 |
| timer | the delete automation schedules its own one-time callable (`n_sched`, "Delete it when the Undo window ends") to run itself again with op "erase"; the retention timer also calls the same automation with op "erase" | 1 |
| shared-code | checked `n_plan`'s groovy: the one automation (6af6f0ddf3a78544d06d13b3) answers hold, undo, now and erase in one switch on `op`, and erase is also the retention timer's own entry point; no second hidden-link row, since it is the same thing's own ops, not a link to another thing | 0 |
| copy | a document is never copied (legal-repository-document.delete.k.copy, n/a in the book); nothing to find | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | timer | legal-repository-document.delete | legal-repository-document | `properties.deleteHeldAt`, `properties.deleteHoldId` (read by the retention timer and by the delete automation's own re-entry) | if the schedule is cancelled without clearing these fields, a document could read as held forever with nothing to erase it | legal-repository-document.delete.r.when-the-delete-is-made | be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "\"fieldName\": \"properties.deleteHeldAt\"" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.03 | legal-repository-document.delete.r.leaving-the-page-sends-it | leaving the Repository, opening a document, or closing the browser while the message shows deletes the document for good then | no frontend code exists that detects a page leave, a document open, or a browser close during the message, and the Delete menu item itself is a disabled stub | wrong-fact |

## 7. Already true?
Answer: part
- The automation's own refusal logic for an already-gone document (t.01) and for a row still In process (t.02) already matches the book exactly, but nothing can reach it yet: the Repository list has no working Delete control at all (t.03, disagreement d.01), so these edge rules are not yet true in the product a Legal user can use. The slice still has real work: wiring the row menu's Delete, the confirm dialog, the toast's Undo, and the page-leave/browser-close hook that calls the automation's "now" op.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: the three edge rules are already `decided` in the book (dec.2026-10-27.pm-is-the-reference), with no open question of their own. Two related rules on the same page are still `unknown` with open one-way-door questions the book already holds open — q.legal-repository-document-delete-when-the-browser-is-cut-off (a browser that crashes or loses connection while the message shows; who: engineering) and q.legal-repository-document-delete-stops-part-way (a delete that stops part way through; who: engineering) — but neither is a seed of this slice (their rows, `legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows` and `legal-repository-document.delete.r.a-delete-that-stops-part-way`, are not in touched.json), so no new open point is written here; they are not resolved by this slice and should be routed to the person before plan-tasks builds them.
