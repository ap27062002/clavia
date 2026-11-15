---
slice: slice.legal-repository-document-delete
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: check-today-subagent
made_at: 2026-11-14T22:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.repository-part
skill_version: git:3c1df3f5 files:a85c1012
---

# Today: Legal users can delete a Repository document, with Undo

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-repository-document.delete | missing-action | legal-repository-document.delete | the inventory has no action legal-repository-document.delete, no automation and no legal_repository_document table; the old Vault holds browser sample vaults only |
| missing-screen-control:screen.repository-toast.undo | missing-screen-control | screen.repository-toast.undo | the app has no Repository, so no delete message with Undo shows |
| missing-screen-control:screen.repository-delete-dialog.cancel | missing-screen-control | screen.repository-delete-dialog.cancel | the app has no Repository delete dialog |
| missing-screen-control:screen.repository-list.row-delete | missing-screen-control | screen.repository-list.row-delete | the app has no Repository row menu with a working Delete |

Seeds given to find_touched.py: legal-repository-document.delete, screen.repository-toast.undo, screen.repository-delete-dialog.cancel, screen.repository-list.row-delete (via `find_touched.py --gaps`, confirmed rows of this slice).

Note: `missing-screen-control:screen.repository-list.group-more` and `missing-action:legal-repository-document.download*` are confirmed rows of other slices of this same feature (download, download-group), not of this one; they are not listed here. `rule-differs:screen.repository-toast.where-actions-sit` is `status: dropped` in gaps.json (not confirmed), so it is not a row of this slice either, and is left out of chg.md.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | not touched | the Repository document thing itself; its own fields and rules are built by the add/list/details slices of this feature, not this one | n/a: context only |
| legal-repository-document.c.has-no-end-date | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: a condition the delete does not use; touched only because the action seed opens the whole thing | n/a: not used by delete |
| legal-repository-document.c.is-duplicate | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: a condition the delete does not use | n/a: not used by delete |
| legal-repository-document.c.is-expired | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: a condition the delete does not use | n/a: not used by delete |
| legal-repository-document.c.may-use | part-6-vault/legal-repository-document/00-about.md | reads | who_may for delete follows the same Legal-role gate | t.01 |
| legal-repository-document.c.names-match | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: a condition the delete does not use | n/a: not used by delete |
| legal-repository-document.c.past-retention | part-6-vault/legal-repository-document/00-about.md | reads | a document waiting for the retention erase can still be deleted first (the part-way row below) | t.05 |
| legal-repository-document.c.past-seven-years | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: used only inside c.past-retention, not read directly by delete | n/a: not used by delete |
| legal-repository-document.delete | part-6-vault/legal-repository-document/delete.md | changes | confirmed gap missing-action:legal-repository-document.delete | t.01 |
| legal-repository-document.delete.k.call-fails | part-6-vault/legal-repository-document/delete.md | not touched | n/a: level edge (a delete that stops part way); its rule is `status: unknown`, built by slice.legal-repository-document-delete-edge if it is ever answered | n/a: edge case, not a seed here |
| legal-repository-document.delete.k.changed-while-open | part-6-vault/legal-repository-document/delete.md | not touched | n/a: level edge; answered by legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends, built by slice.legal-repository-document-delete-edge | n/a: edge case, not a seed here |
| legal-repository-document.delete.k.confirm-first | part-6-vault/legal-repository-document/delete.md | changes | names legal-repository-document.delete.r.asks-first, this slice's own rule | t.02 |
| legal-repository-document.delete.k.copy | part-6-vault/legal-repository-document/delete.md | not touched | n/a: a delete copies nothing; no build needed | n/a: n/a in the book itself |
| legal-repository-document.delete.k.deleted-link | part-6-vault/legal-repository-document/delete.md | not touched | n/a: level edge; built by slice.legal-repository-document-delete-edge | n/a: edge case, not a seed here |
| legal-repository-document.delete.k.empty-input | part-6-vault/legal-repository-document/delete.md | not touched | n/a: level edge (an In process row); built by slice.legal-repository-document-delete-edge | n/a: edge case, not a seed here |
| legal-repository-document.delete.k.outside | part-6-vault/legal-repository-document/delete.md | not touched | n/a: n/a in the book itself; nothing to build | n/a: n/a in the book itself |
| legal-repository-document.delete.k.part-done | part-6-vault/legal-repository-document/delete.md | not touched | n/a: level edge; its rule is `status: unknown`, built by slice.legal-repository-document-delete-edge if it is ever answered | n/a: edge case, not a seed here |
| legal-repository-document.delete.k.read-cap | part-6-vault/legal-repository-document/delete.md | not touched | n/a: n/a in the book itself; nothing to build | n/a: n/a in the book itself |
| legal-repository-document.delete.k.same-time | part-6-vault/legal-repository-document/delete.md | not touched | n/a: level edge; built by slice.legal-repository-document-delete-edge | n/a: edge case, not a seed here |
| legal-repository-document.delete.k.server-check | part-6-vault/legal-repository-document/delete.md | reads | the plan automation checks the caller's Legal role at the server | t.01 |
| legal-repository-document.delete.k.time | part-6-vault/legal-repository-document/delete.md | not touched | n/a: level edge; built by slice.legal-repository-document-delete-edge | n/a: edge case, not a seed here |
| legal-repository-document.delete.k.who-may | part-6-vault/legal-repository-document/delete.md | reads | who_may for delete: actor.lawyer, actor.legal-admin | t.01 |
| legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows | part-6-vault/legal-repository-document/delete.md | not touched | n/a: level edge, `status: unknown`, open one-way-door question q.legal-repository-document-delete-when-the-browser-is-cut-off; not a seed of this slice or of slice.legal-repository-document-delete-edge (neither slice's seeds name it) | n/a: unknown rule, open book question |
| legal-repository-document.delete.r.a-delete-that-stops-part-way | part-6-vault/legal-repository-document/delete.md | not touched | n/a: level edge, `status: unknown`, open question q.legal-repository-document-delete-stops-part-way; not a seed of this slice or the edge slice | n/a: unknown rule, open book question |
| legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | part-6-vault/legal-repository-document/delete.md | not touched | level edge; built by slice.legal-repository-document-delete-edge | n/a: built elsewhere |
| legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted | part-6-vault/legal-repository-document/delete.md | not touched | level edge; built by slice.legal-repository-document-delete-edge | n/a: built elsewhere |
| legal-repository-document.delete.r.asks-first | part-6-vault/legal-repository-document/delete.md | changes | this slice's own main rule, part of the confirmed gap missing-action:legal-repository-document.delete | t.02 |
| legal-repository-document.delete.r.gone-for-good-once-the-message-goes | part-6-vault/legal-repository-document/delete.md | changes | this slice's own main rule | t.03 |
| legal-repository-document.delete.r.leaving-the-page-sends-it | part-6-vault/legal-repository-document/delete.md | not touched | level edge; built by slice.legal-repository-document-delete-edge | n/a: built elsewhere |
| legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | part-6-vault/legal-repository-document/delete.md | changes | this slice's own main rule | t.04 |
| legal-repository-document.delete.r.the-row-goes-and-undo-shows | part-6-vault/legal-repository-document/delete.md | changes | this slice's own main rule | t.05 |
| legal-repository-document.delete.r.when-the-delete-is-made | part-6-vault/legal-repository-document/delete.md | changes | this slice's own main rule, handed to the dev team | t.06 |
| legal-repository-document.delete.t.deleted-undo | part-6-vault/legal-repository-document/delete.md | changes | the toast's text, built together with screen.repository-toast.undo | t.07 |
| legal-repository-document.delete.t.dialog | part-6-vault/legal-repository-document/delete.md | changes | the dialog's text, built together with screen.repository-delete-dialog.delete | t.08 |
| legal-repository-document.delete~legal-repository-document.s.past-retention | part-6-vault/legal-repository-document/delete.md | changes | the part-way row for a document waiting for the retention erase that is deleted first | t.04 |
| legal-repository-document.delete~legal-repository-import.l.document | part-6-vault/legal-repository-document/delete.md | changes | the ripple row: the import cascades with the document | t.04 |
| legal-repository-document.erase-after-retention | part-6-vault/legal-repository-document/erase-after-retention.md | not touched | the other way a document goes, read for context only; built by slice.legal-repository-document-erase-after-retention (out of this feature's 5 slices) | n/a: context only, out of this slice's scope |
| legal-repository-document.erase-after-retention~legal-repository-import.l.document | part-6-vault/legal-repository-document/erase-after-retention.md | not touched | n/a: same context-only reason as the action above | n/a: context only |
| legal-repository-document.history.none | part-6-vault/legal-repository-document/00-about.md | reads | the delete writes no history row, matching the book | t.06 |
| legal-repository-document.keep.seven-years-after-expiry | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: the keep rule governs erase-after-retention, not delete | n/a: not used by delete |
| legal-repository-document.l.envelope | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: a link the delete does not read or write directly (it deletes the whole document row) | n/a: not used by delete |
| legal-repository-document.s.active | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: delete works the same on any status; no status-specific code | n/a: not used by delete |
| legal-repository-document.s.expired | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: delete works the same on any status | n/a: not used by delete |
| legal-repository-document.s.past-retention | part-6-vault/legal-repository-document/00-about.md | reads | the part-way state a deleted document may be waiting in | t.04 |
| legal-repository-document.s.terminated | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: delete works the same on any status | n/a: not used by delete |
| legal-repository-import.check | part-6-vault/legal-repository-import/check.md | not touched | the action that first links an import to a document; out of this slice's scope, read for context only | n/a: context only |
| legal-repository-import.check~legal-repository-import.l.document | part-6-vault/legal-repository-import/check.md | not touched | n/a: context only, same reason as the action above | n/a: context only |
| legal-repository-import.l.document | part-6-vault/legal-repository-import/00-about.md | changes | the link the delete cascades, from the import's own page | t.04 |
| screen.repository-delete-dialog.cancel | screens/part-6-vault.md | changes | confirmed gap missing-screen-control:screen.repository-delete-dialog.cancel | t.08 |
| screen.repository-delete-dialog.delete | screens/part-6-vault.md | changes | the dialog's own Delete control, this slice's trigger for legal-repository-document.delete | t.08 |
| screen.repository-list.row-delete | screens/part-6-vault.md | changes | confirmed gap missing-screen-control:screen.repository-list.row-delete | t.02 |
| screen.repository-toast.undo | screens/part-6-vault.md | changes | confirmed gap missing-screen-control:screen.repository-toast.undo | t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json | 8 | 8 | yes | added by reader: the Legal Repository Delete automation. Deployed (`"deploymentState": {"status": "DEPLOYED", "workflowVersion": 8}`). Its `n_plan` groovy answers hold, undo, now and erase in one switch on `op`; `n_mark`, `n_holdW`, `n_cancel`, `n_sched`, `n_ddel`, `n_idel`, `n_fdel` carry out each branch |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 8 | 8 | no | skipped: the Repository List automation (read-model for the list); named for context in the brief, not touched by delete itself |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the row's ⋯ menu ("NOT IN THIS SLICE, and drawn off: a row's or a group's Download and Delete"); Delete is `{ label: 'Delete', ..., disabled: true, why: NEXT, run: () => {} }` |
| fe:data/callables.ts | n/a | n/a | yes | added by reader: `LEGAL_REPOSITORY_DELETE` names automation `6af6f0ddf3a78544d06d13b3` with parameters `documentId`, `op`, `holdId`, `holdSeconds`, `today`; grepped, it has no caller anywhere in app/src |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The delete automation's `n_gateQ` step ("Not on the legal team?") denies the call at the server when the caller holds no Legal role, before any document is touched. | legal-repository-document.delete | be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "Not on the legal team?" | yes |
| t.02 | Nothing in the product can reach the delete automation yet: the Repository list's row ⋯ menu shows Delete as a disabled stub with a fixed "Not available yet." reason, so a Legal user can never open the confirm dialog this rule describes. | legal-repository-document.delete.r.asks-first | fe:clavia/repository/RepositoryListScreen.tsx "disabled: true, why: NEXT" | no |
| t.03 | The automation's `op: hold` branch marks the document held (`deleteHeldAt`, `deleteHoldId`) rather than deleting it, so the row can be taken off the list and put back by Undo exactly as it was; but no frontend code calls this branch, builds the toast, or calls `op: undo`. | legal-repository-document.delete.r.the-row-goes-and-undo-shows | be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "Off every list while it goes" | no |
| t.04 | The automation's erase branch (`op: erase`, reached by its own schedule or by `op: now`) deletes the document with its custom fields (`n_ddel`, "The document, with its custom fields"), the import it came from (`n_idel`, "The import it came from"), and its stored file (`n_fdel`, "Its stored file"), matching the rule exactly; but nothing yet calls `op: hold` to start this chain. | legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "The document, with its custom fields" | yes |
| t.05 | The `n_sched` step schedules the automation to call itself with `op: erase` at `at: now + (secs+2)*1000`, holding the delete on the server from the moment `op: hold` runs, independent of the browser; `op: now` (called when a person leaves, opens a document, or closes the browser) cancels that schedule and erases immediately. The book's rule for this is itself `status: unknown` ("Dev Team" decides the how); the code already settles it this way, but no frontend code calls `op: hold` or `op: now` today, so none of it is reachable yet. | legal-repository-document.delete.r.when-the-delete-is-made | be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "Delete it when the Undo window ends" | no |
| t.06 | Delete writes no history object anywhere in its node list (no node of type ACTION targets a history table), matching the book's "writes no history row" directly. | legal-repository-document.history.none | be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "The document, with its custom fields" | yes |
| t.07 | The toast text "<name> deleted." with Undo is not built: `screen.repository-toast.undo` has no code at all (no Repository toast of any kind exists in the frontend), though the automation already returns `message: str(d.name) + ' deleted.'` on the hold branch for a future toast to show. | legal-repository-document.delete.t.deleted-undo | be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "message: str(d.name) + ' deleted.'" | no |
| t.08 | The confirm dialog ("Delete "<name>"?") is not built: RepositoryListScreen.tsx's Delete menu item is disabled and opens no dialog; nothing in app/src/clavia/repository names a delete-confirm dialog. | legal-repository-document.delete.t.dialog | fe:clavia/repository/RepositoryListScreen.tsx "disabled: true, why: NEXT" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | read touched.json's json_paths (empty); grepped the delete automation's groovy for any id kept inside a JSON blob with no table link; found none beyond the ordinary `documentId` parameter | 0 |
| used-by | checked whether any other automation reads `deleteHeldAt`/`deleteHoldId` before acting on the document; the download automation does (see the download slice's own claims), but nothing in this slice's seeded code does | 0 |
| history | the book says the delete writes no history row (legal-repository-document.history.none); confirmed no history-writing node in the automation | 0 |
| timer | `n_sched` schedules the automation's own `op: erase` re-entry at hold time; the retention timer also enters the same automation at `op: erase` | 1 |
| shared-code | the one automation answers hold, undo, now and erase in one `n_plan` switch, shared with the retention timer's own entry point; this is the same thing's own ops, not a link to another thing, so no extra row | 0 |
| copy | a document is never copied (legal-repository-document.delete.k.copy, n/a in the book) | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | timer | legal-repository-document.delete | legal-repository-document | `properties.deleteHeldAt`, `properties.deleteHoldId` | if the schedule (`n_sched`) is ever cancelled without clearing these fields, a document could read as held forever with no erase to clear it | legal-repository-document.delete.r.when-the-delete-is-made | be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "\"fieldName\": \"properties.deleteHeldAt\"" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | legal-repository-document.delete.r.asks-first | a Legal user can pick Delete in a row's ⋯ menu, and a confirm dialog asks first | the row's ⋯ menu shows Delete as a permanently disabled stub ("Not available yet."); nothing opens a dialog | wrong-fact |
| d.02 | t.03 | legal-repository-document.delete.r.the-row-goes-and-undo-shows | Delete takes the row off the list at once and shows "<name> deleted." with Undo | no toast, no row removal and no `op: hold` call exist on the frontend | wrong-fact |
| d.03 | t.07 | legal-repository-document.delete.t.deleted-undo | the screen shows "<name> deleted." with Undo | no Repository toast of this kind is built; the automation already returns the right message text for one | wrong-fact |
| d.04 | t.08 | legal-repository-document.delete.t.dialog | the screen shows a dialog titled "Delete "<name>"?" | no delete-confirm dialog exists in the frontend | wrong-fact |
| d.05 | t.05 | legal-repository-document.delete.r.when-the-delete-is-made | the rule is `status: unknown`, handed to the dev team to decide how the server holds and makes the delete | the automation already holds the delete on the server from the moment `op: hold` runs (`n_sched`), and makes it at the message's time-up or at once on `op: now`, exactly the option the book's open question recommends | unknown-settled |

## 7. Already true?
Answer: part
- The delete automation's server-side plan (role gate, scheduling, the document/custom-fields/import/file deleted together, no history row) already matches the book's main rules almost exactly (t.01, t.04, t.06 agree yes; t.05 is `unknown-settled`, d.05, with the code already doing what the book's open question recommends). What is not true yet is everything a Legal user can see and do: the row menu's Delete, the confirm dialog, and the Undo toast are all unbuilt stubs (t.02, t.03, t.07, t.08 agree no; disagreements d.01 to d.04), so nobody can start a delete today.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None written here. Two related rules on this same page are `status: unknown` with open one-way-door book questions already on file — q.legal-repository-document-delete-when-the-browser-is-cut-off (who: engineering; whether the schedule still fires if the browser is cut off) and q.legal-repository-document-delete-stops-part-way (who: engineering; what is left if a delete fails part way) — but neither rule is a seed of this slice or of slice.legal-repository-document-delete-edge, so no new open point is written here; they should be routed to the person before plan-tasks builds anything that depends on them. `legal-repository-document.delete.r.when-the-delete-is-made` (t.05) is `status: unknown` for the same reason, and d.05 above already says what the code does; the person may want to mark it `decided` to match, but check-today does not decide that itself.
