---
slice: slice.legal-repository-document-download
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: check-today-subagent
made_at: 2026-11-14T22:45:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.repository-part
skill_version: git:3c1df3f5 files:a85c1012
---

# Today: Legal users can download a Repository document in its stored format

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-repository-document.download | missing-action | legal-repository-document.download | the inventory has no action legal-repository-document.download, no automation and no legal_repository_document table; the old Vault holds browser sample vaults only |

Seeds given to find_touched.py: legal-repository-document.download (via `find_touched.py --gaps`, the one confirmed row of this slice).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | not touched | the thing itself; built by slice.legal-repository-document-delete | n/a: context only |
| legal-repository-document.c.has-no-end-date | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: a condition download does not use; built by slice.legal-repository-document-delete | n/a: not used by download |
| legal-repository-document.c.is-duplicate | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: a condition download does not use; built by slice.legal-repository-document-delete | n/a: not used by download |
| legal-repository-document.c.is-expired | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: a condition download does not use; built by slice.legal-repository-document-delete | n/a: not used by download |
| legal-repository-document.c.may-use | part-6-vault/legal-repository-document/00-about.md | reads | who_may for download follows the same Legal-role gate; built by slice.legal-repository-document-delete | t.05 |
| legal-repository-document.c.names-match | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: a condition download does not use; built by slice.legal-repository-document-delete | n/a: not used by download |
| legal-repository-document.c.past-retention | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: a condition download does not use; built by slice.legal-repository-document-delete | n/a: not used by download |
| legal-repository-document.c.past-seven-years | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: a condition download does not use; built by slice.legal-repository-document-delete | n/a: not used by download |
| legal-repository-document.delete | part-6-vault/legal-repository-document/delete.md | reads | a held or gone document refuses a download too; built by slice.legal-repository-document-delete | t.02 |
| legal-repository-document.delete~legal-repository-import.l.document | part-6-vault/legal-repository-document/delete.md | not touched | n/a: not used by download; built by slice.legal-repository-document-delete | n/a: not used by download |
| legal-repository-document.download | part-6-vault/legal-repository-document/download.md | changes | confirmed gap missing-action:legal-repository-document.download | t.01 |
| legal-repository-document.download.k.changed-while-open | part-6-vault/legal-repository-document/download.md | reads | names legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends, read here as t.02 | t.02 |
| legal-repository-document.download.k.copy | part-6-vault/legal-repository-document/download.md | not touched | n/a: n/a in the book itself; nothing to build | n/a: n/a in the book itself |
| legal-repository-document.download.k.deleted-link | part-6-vault/legal-repository-document/download.md | reads | same gone-document rule as k.changed-while-open | t.02 |
| legal-repository-document.download.k.empty-input | part-6-vault/legal-repository-document/download.md | not touched | n/a: Download takes no input; nothing to build | n/a: n/a in the book itself |
| legal-repository-document.download.k.outside | part-6-vault/legal-repository-document/download.md | not touched | n/a: n/a in the book itself; nothing to build | n/a: n/a in the book itself |
| legal-repository-document.download.k.same-time | part-6-vault/legal-repository-document/download.md | not touched | n/a: n/a in the book itself; a download writes nothing | n/a: n/a in the book itself |
| legal-repository-document.download.k.server-check | part-6-vault/legal-repository-document/download.md | reads | the automation checks the caller's Legal role at the server | t.05 |
| legal-repository-document.download.k.time | part-6-vault/legal-repository-document/download.md | not touched | n/a: n/a in the book itself; nothing to build | n/a: n/a in the book itself |
| legal-repository-document.download.k.who-may | part-6-vault/legal-repository-document/download.md | reads | who_may: actor.lawyer, actor.legal-admin | t.05 |
| legal-repository-document.download.r.the-stored-file-under-the-documents-name | part-6-vault/legal-repository-document/download.md | changes | this slice's own main rule | t.03 |
| legal-repository-document.download.t.downloading-details | part-6-vault/legal-repository-document/download.md | changes | the details-page download message, built together with screen.repository-details.download | t.04 |
| legal-repository-document.download.t.downloading-row | part-6-vault/legal-repository-document/download.md | changes | the row-menu download message, built together with screen.repository-list.row-download | t.03 |
| legal-repository-document.erase-after-retention | part-6-vault/legal-repository-document/erase-after-retention.md | not touched | n/a: context only; built by slice.legal-repository-document-erase-after-retention (out of this feature's 5 slices) | n/a: context only |
| legal-repository-document.erase-after-retention~legal-repository-import.l.document | part-6-vault/legal-repository-document/erase-after-retention.md | not touched | n/a: context only; built by slice.legal-repository-document-delete | n/a: context only |
| legal-repository-document.history.none | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: a download writes nothing, so no history question applies | n/a: not used by download |
| legal-repository-document.keep.seven-years-after-expiry | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: not used by download | n/a: not used by download |
| legal-repository-document.l.envelope | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: a link download does not read; built by slice.legal-repository-document-delete | n/a: not used by download |
| legal-repository-document.s.active | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: download works the same on any status; built by slice.legal-repository-document-delete | n/a: not used by download |
| legal-repository-document.s.expired | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: download works the same on any status; built by slice.legal-repository-document-delete | n/a: not used by download |
| legal-repository-document.s.past-retention | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: download works the same whether a document is waiting for retention; built by slice.legal-repository-document-delete | n/a: not used by download |
| legal-repository-document.s.terminated | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: download works the same on any status; built by slice.legal-repository-document-delete | n/a: not used by download |
| legal-repository-import.check | part-6-vault/legal-repository-import/check.md | not touched | n/a: context only, out of this slice's scope; built by slice.legal-repository-document-delete | n/a: context only |
| legal-repository-import.check~legal-repository-import.l.document | part-6-vault/legal-repository-import/check.md | not touched | n/a: context only; built by slice.legal-repository-document-delete | n/a: context only |
| legal-repository-import.l.document | part-6-vault/legal-repository-import/00-about.md | not touched | n/a: a link download does not read; built by slice.legal-repository-document-delete | n/a: not used by download |
| screen.repository-details.download | screens/part-6-vault.md | changes | this slice's own trigger control, on the details page | t.04 |
| screen.repository-list.group-download-zip | screens/part-6-vault.md | not touched | n/a: the group .zip's own control; built by slice.legal-repository-document-download-group | n/a: built elsewhere |
| screen.repository-list.row-download | screens/part-6-vault.md | changes | this slice's own trigger control, on the row menu | t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json | 7 | 7 | yes | added by reader: the Legal Repository Download automation (op "one" for a single document, op "group" for a .zip); `n_one`'s groovy answers op "one" |
| be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json | 8 | 8 | no | skipped: the Delete automation, read in full by slice.legal-repository-document-delete; only its `deleteHeldAt` field convention matters here (claim t.02) |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the row's ⋯ menu's Download item is `{ label: 'Download', icon: 'download', disabled: true, why: NEXT, run: () => {} }` |
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | added by reader: the details page placeholder; grepped the whole file for "Download" or "download" and found no match at all, so there is no Download button on the details page yet |
| fe:data/callables.ts | n/a | n/a | yes | added by reader: `LEGAL_REPOSITORY_DOWNLOAD` names automation `6af6f0e72b51f02afcc90e53` with parameters `op`, `documentId`, `groupBy`, `group`, `filters`, `search`, `today`; grepped, it has no caller anywhere in app/src |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Nothing in the product can reach the download automation yet: the row ⋯ menu's Download is a disabled stub, and the details page (RepositoryDocumentPage.tsx) has no Download control at all. | legal-repository-document.download | fe:clavia/repository/RepositoryListScreen.tsx "disabled: true, why: NEXT" | no |
| t.02 | The download automation's `n_one` groovy refuses a document that is already gone (`!d.id`) or merely held for delete within its Undo window (`num(d.deleteHeldAt) != null`) with the same "This document was deleted." the delete rule names; the book's rule for this only names a document "already gone (deleted for good or erased)", not one still inside its Undo window, which `legal-repository-document.delete.r.when-the-delete-is-made` says the server "keeps stored and shown to other Legal users" until the message's time is up. | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "This document was deleted." | no |
| t.03 | The automation's `n_one` groovy names the saved file `str(d.name) + '.' + ext` (`ext` from the document's stored `fileFormat`, default `pdf`) and returns `message: 'Downloading ' + fn`, giving back the file byte for byte in its stored format, matching the row-menu rule exactly. | legal-repository-document.download.r.the-stored-file-under-the-documents-name | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "'Downloading ' + fn" | yes |
| t.04 | The details page has no Download control and no code path that would show "Downloading <name>.<ext>" from it; `RepositoryDocumentPage.tsx` names no download message anywhere. | legal-repository-document.download.t.downloading-details | fe:clavia/repository/RepositoryDocumentPage.tsx "export default function RepositoryDocumentPage" | no |
| t.05 | The download automation's `n_gateQ` step ("Not on the legal team?", the same check the delete automation uses) denies the call at the server when the caller holds no Legal role. | legal-repository-document.download.k.who-may | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "Not on the legal team?" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grepped the download automation's groovy for any id kept inside a JSON blob with no table link; found none beyond the ordinary `documentId`/`group` parameters | 0 |
| used-by | checked whether the download automation reads a held/gone state before acting: it reads `deleteHeldAt` directly on the document record, not through a separate used-by list | 0 |
| history | a download writes nothing, so no history row applies; confirmed no history-writing node in the automation | 0 |
| timer | no scheduled job reads or changes a download; downloads are synchronous, on demand | 0 |
| shared-code | the one automation (6af6f0e72b51f02afcc90e53) answers both op "one" (this slice) and op "group" (slice.legal-repository-document-download-group) in one switch; no extra hidden-link row, since it is the same automation's own ops, not a link to another thing | 0 |
| copy | a download's copy goes to the person's own computer, kept nowhere in the app (legal-repository-document.download.k.copy, n/a in the book) | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None found beyond the shared-code and used-by checks above, both answered 0; no row is written.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-repository-document.download | a Legal user can pick Download in a row's ⋯ menu, or Download on a document's details page | the row's ⋯ menu shows Download as a permanently disabled stub ("Not available yet."); the details page has no Download control at all | wrong-fact |
| d.02 | t.02 | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | a download is refused with "This document was deleted." only for a document that is already gone (deleted for good or erased) | the download automation already refuses it while the document is merely held, inside its Undo window, before it is actually gone, which `legal-repository-document.delete.r.when-the-delete-is-made` says should still be "stored and shown to other Legal users" | wrong-fact |
| d.03 | t.04 | legal-repository-document.download.t.downloading-details | the details page shows "Downloading <name>.pdf (or .doc / .docx)" | the details page (RepositoryDocumentPage.tsx) has no Download control and no such message | wrong-fact |

## 7. Already true?
Answer: part
- The download automation's server-side plan for the row menu's case (op "one": file-format-preserving name, the "Downloading <name>.<ext>" message, the server-side role gate) already matches the book almost exactly (t.03, t.05 agree yes). What is not true yet is everything a Legal user can see and do: neither the row menu's Download nor the details page has a working control (t.01, t.04 agree no; disagreements d.01, d.03), and the automation's own gone-document refusal is slightly stricter than the book asks for, refusing a merely-held document too (t.02 agree no, disagreement d.02).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Should a download be refused while a document is only held for delete (inside its Undo window, not yet actually gone), the way the code does today, or should it still succeed because the document is "stored and shown to other Legal users" until the message's time is up, as `legal-repository-document.delete.r.when-the-delete-is-made` says? | no | t.02 |
