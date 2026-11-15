---
slice: slice.legal-repository-document-download-group
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: check-today-subagent
made_at: 2026-11-14T23:05:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.repository-part
skill_version: git:3c1df3f5 files:a85c1012
---

# Today: Legal users can download a whole group of documents as one .zip

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-repository-document.download-group | missing-action | legal-repository-document.download-group | the inventory has no action legal-repository-document.download-group, no automation and no legal_repository_document table |
| missing-screen-control:screen.repository-list.group-more | missing-screen-control | screen.repository-list.group-more | the app has no Repository, so no group header ⋯ menu shows |

Seeds given to find_touched.py: legal-repository-document.download-group, screen.repository-list.group-more.

Note: `missing-action:legal-repository-document.download-group.r.files-in-the-zip-are-named-apart` and `missing-action:legal-repository-document.download-group.r.nothing-ready-says-so` are `level: edge` and are confirmed rows of `slice.legal-repository-document-download-group-edge`, not of this slice; they are not listed here.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | not touched | the thing itself; built by slice.legal-repository-document-delete | n/a: context only |
| legal-repository-document.c.has-no-end-date | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: not used by download-group; built by slice.legal-repository-document-delete | n/a: not used here |
| legal-repository-document.c.is-duplicate | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: not used by download-group; built by slice.legal-repository-document-delete | n/a: not used here |
| legal-repository-document.c.is-expired | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: not used by download-group; built by slice.legal-repository-document-delete | n/a: not used here |
| legal-repository-document.c.may-use | part-6-vault/legal-repository-document/00-about.md | reads | who_may for download-group follows the same Legal-role gate; built by slice.legal-repository-document-delete | t.04 |
| legal-repository-document.c.names-match | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: not used by download-group; built by slice.legal-repository-document-delete | n/a: not used here |
| legal-repository-document.c.past-retention | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: not used by download-group; built by slice.legal-repository-document-delete | n/a: not used here |
| legal-repository-document.c.past-seven-years | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: not used by download-group; built by slice.legal-repository-document-delete | n/a: not used here |
| legal-repository-document.delete | part-6-vault/legal-repository-document/delete.md | reads | a document held or gone for delete is left out of a group's .zip too; built by slice.legal-repository-document-delete | t.03 |
| legal-repository-document.delete~legal-repository-import.l.document | part-6-vault/legal-repository-document/delete.md | not touched | n/a: not used by download-group; built by slice.legal-repository-document-delete | n/a: not used here |
| legal-repository-document.download-group | part-6-vault/legal-repository-document/download-group.md | changes | confirmed gap missing-action:legal-repository-document.download-group | t.01 |
| legal-repository-document.download-group.k.changed-while-open | part-6-vault/legal-repository-document/download-group.md | not touched | level edge; built by slice.legal-repository-document-download-group-edge | n/a: built elsewhere |
| legal-repository-document.download-group.k.copy | part-6-vault/legal-repository-document/download-group.md | not touched | n/a: n/a in the book itself; nothing to build | n/a: n/a in the book itself |
| legal-repository-document.download-group.k.deleted-link | part-6-vault/legal-repository-document/download-group.md | not touched | level edge; built by slice.legal-repository-document-download-group-edge | n/a: built elsewhere |
| legal-repository-document.download-group.k.empty-input | part-6-vault/legal-repository-document/download-group.md | not touched | level edge; built by slice.legal-repository-document-download-group-edge | n/a: built elsewhere |
| legal-repository-document.download-group.k.input-while-busy | part-6-vault/legal-repository-document/download-group.md | not touched | n/a: level edge, its rule `legal-repository-document.download-group.r.the-zip-reads-the-whole-group` is `status: unknown`, open question q.legal-repository-document-zip-reads-the-whole-group; not a seed of this slice or of slice.legal-repository-document-download-group-edge | n/a: unknown rule, open book question |
| legal-repository-document.download-group.k.outside | part-6-vault/legal-repository-document/download-group.md | not touched | n/a: n/a in the book itself; nothing to build | n/a: n/a in the book itself |
| legal-repository-document.download-group.k.read-cap | part-6-vault/legal-repository-document/download-group.md | not touched | n/a: level edge, same open question as k.input-while-busy | n/a: unknown rule, open book question |
| legal-repository-document.download-group.k.same-time | part-6-vault/legal-repository-document/download-group.md | not touched | n/a: n/a in the book itself; a .zip writes nothing | n/a: n/a in the book itself |
| legal-repository-document.download-group.k.scope | part-6-vault/legal-repository-document/download-group.md | changes | this slice's own main rule | t.02 |
| legal-repository-document.download-group.k.server-check | part-6-vault/legal-repository-document/download-group.md | reads | the automation checks the caller's Legal role at the server | t.04 |
| legal-repository-document.download-group.k.time | part-6-vault/legal-repository-document/download-group.md | not touched | n/a: the .zip holds files as stored when built; no time-specific code | n/a: not used here |
| legal-repository-document.download-group.k.who-may | part-6-vault/legal-repository-document/download-group.md | reads | who_may: actor.lawyer, actor.legal-admin | t.04 |
| legal-repository-document.download-group.r.files-in-the-zip-are-named-apart | part-6-vault/legal-repository-document/download-group.md | not touched | level edge; built by slice.legal-repository-document-download-group-edge | n/a: built elsewhere |
| legal-repository-document.download-group.r.nothing-ready-says-so | part-6-vault/legal-repository-document/download-group.md | not touched | level edge; built by slice.legal-repository-document-download-group-edge | n/a: built elsewhere |
| legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered | part-6-vault/legal-repository-document/download-group.md | changes | this slice's own main rule | t.02 |
| legal-repository-document.download-group.r.the-zip-reads-the-whole-group | part-6-vault/legal-repository-document/download-group.md | not touched | n/a: `status: unknown`, open one-way-door-adjacent question q.legal-repository-document-zip-reads-the-whole-group (door: two-way, who: engineering); not a seed of this slice or the edge slice | n/a: unknown rule, open book question |
| legal-repository-document.download-group.t.downloading-n | part-6-vault/legal-repository-document/download-group.md | changes | the message's text, built together with screen.repository-list.group-download-zip | t.05 |
| legal-repository-document.download-group.t.nothing-to-download | part-6-vault/legal-repository-document/download-group.md | not touched | level edge; built by slice.legal-repository-document-download-group-edge | n/a: built elsewhere |
| legal-repository-document.erase-after-retention | part-6-vault/legal-repository-document/erase-after-retention.md | not touched | n/a: context only; built by slice.legal-repository-document-erase-after-retention (out of this feature's 5 slices) | n/a: context only |
| legal-repository-document.erase-after-retention~legal-repository-import.l.document | part-6-vault/legal-repository-document/erase-after-retention.md | not touched | n/a: context only; built by slice.legal-repository-document-delete | n/a: context only |
| legal-repository-document.history.none | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: a .zip writes nothing | n/a: not used here |
| legal-repository-document.keep.seven-years-after-expiry | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: not used here | n/a: not used here |
| legal-repository-document.l.envelope | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: not used by download-group; built by slice.legal-repository-document-delete | n/a: not used here |
| legal-repository-document.s.active | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: download-group works the same on any status; built by slice.legal-repository-document-delete | n/a: not used here |
| legal-repository-document.s.expired | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: download-group works the same on any status; built by slice.legal-repository-document-delete | n/a: not used here |
| legal-repository-document.s.past-retention | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: download-group works the same whether a document is waiting for retention; built by slice.legal-repository-document-delete | n/a: not used here |
| legal-repository-document.s.terminated | part-6-vault/legal-repository-document/00-about.md | not touched | n/a: download-group works the same on any status; built by slice.legal-repository-document-delete | n/a: not used here |
| legal-repository-import.check | part-6-vault/legal-repository-import/check.md | not touched | n/a: context only; built by slice.legal-repository-document-delete | n/a: context only |
| legal-repository-import.check~legal-repository-import.l.document | part-6-vault/legal-repository-import/check.md | not touched | n/a: context only; built by slice.legal-repository-document-delete | n/a: context only |
| legal-repository-import.l.document | part-6-vault/legal-repository-import/00-about.md | not touched | n/a: not used by download-group; built by slice.legal-repository-document-delete | n/a: not used here |
| screen.repository-list.group-download-zip | screens/part-6-vault.md | changes | this slice's own trigger control | t.05 |
| screen.repository-list.group-more | screens/part-6-vault.md | changes | confirmed gap missing-screen-control:screen.repository-list.group-more | t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json | 7 | 7 | yes | added by reader: the Legal Repository Download automation; op "group" is answered by `n_grp`'s groovy, then `n_zip` builds the .zip from its `files`/`zipName` |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 8 | 8 | no | skipped: the Repository List automation (its own `listed` read-model feeds `n_grp`'s `order`); not touched directly by this slice's seeds |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the group header's ⋯ menu's only item is `{ label: 'Download ZIP', icon: 'download', disabled: true, why: NEXT, run: () => {} }`; a TODO above it names "Legal Repository \| Download, op 'group'" |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Nothing in the product can reach the download automation's "group" op yet: the group header's ⋯ menu has only one item, Download ZIP, and it is a disabled stub. | legal-repository-document.download-group | fe:clavia/repository/RepositoryListScreen.tsx "disabled: true, why: NEXT" | no |
| t.02 | The automation's `n_grp` groovy builds its file list only from `order` (the group's rows as the List automation last read them, under its own filters, search and grouping) and drops any row whose document is held or gone for delete (`num(d.deleteHeldAt) == null` in the filter that builds `byId`), matching "the group's documents shown now ... without In process ones" (In process rows are never in `order` at all, since the List automation keeps them off every group). | legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "num(it.deleteHeldAt) == null" | yes |
| t.03 | The same `deleteHeldAt` exclusion that applies to a single download (claim t.02 of slice.legal-repository-document-download) also drops a held-for-delete document from a group's .zip, which is stricter than the book's own delete rule that such a document is still "stored and shown to other Legal users" until its message's time is up. | legal-repository-document.delete.r.when-the-delete-is-made | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "num(it.deleteHeldAt) == null" | no |
| t.04 | The download automation's `n_gateQ` step ("Not on the legal team?") denies the call at the server for both op "one" and op "group", before any group is read. | legal-repository-document.download-group.k.who-may | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "Not on the legal team?" | yes |
| t.05 | The group header's ⋯ menu has no code path that would ever show "Downloading N documents from <group> as one .zip file", though `n_grp`'s groovy already returns exactly that message (`'Downloading ' + n + (n == 1 ? ' document' : ' documents') + ' from ' + gname + ' as one .zip file'`) on success. | legal-repository-document.download-group.t.downloading-n | fe:clavia/repository/RepositoryListScreen.tsx "disabled: true, why: NEXT" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grepped `n_grp`'s groovy for any id kept inside a JSON blob with no table link (its `listed`/`docs` parameters are ordinary call inputs, not stored fields) | 0 |
| used-by | checked whether `n_grp` reads a held/gone state before acting: it filters on `deleteHeldAt` directly on each document record, the same field the delete and single-download automations use | 0 |
| history | a .zip writes nothing, so no history row applies | 0 |
| timer | no scheduled job reads or changes a group .zip; it is built synchronously, on demand | 0 |
| shared-code | the one automation (6af6f0e72b51f02afcc90e53) answers op "one" (slice.legal-repository-document-download) and op "group" (this slice) in one switch; no extra hidden-link row, since it is the same automation's own ops | 0 |
| copy | a .zip's copy goes to the person's own computer, kept nowhere in the app (n/a in the book) | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None found beyond the used-by and shared-code checks above, both answered 0; no row is written.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-repository-document.download-group | a Legal user opens a group header's ⋯ menu and picks Download ZIP | the group header's ⋯ menu shows Download ZIP as a permanently disabled stub ("Not available yet.") | wrong-fact |
| d.02 | t.03 | legal-repository-document.delete.r.when-the-delete-is-made | a document held for delete, inside its Undo window, is still "stored and shown to other Legal users" until the message's time is up | the download automation's op "group" already drops any document whose `deleteHeldAt` is set from the .zip, before it is actually gone | wrong-fact |
| d.03 | t.05 | legal-repository-document.download-group.t.downloading-n | the screen shows "Downloading N documents from <group> as one .zip file" | no code path shows it; the group header's ⋯ menu offers only a disabled Download ZIP | wrong-fact |

## 7. Already true?
Answer: part
- The download automation's server-side "group" plan (which documents go in the .zip, the role gate, the message text) already matches the book's main rule almost exactly (t.02, t.04 agree yes), and shares the same stricter-than-the-book held-document exclusion the single-download slice found (t.03, d.02 — the same open point, not repeated here as a new one). What is not true yet is everything a Legal user can see and do: the group header's ⋯ menu offers only a disabled Download ZIP (t.01, t.05 agree no; disagreements d.01, d.03), so nobody can download a group today.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None written here. `legal-repository-document.download-group.r.the-zip-reads-the-whole-group` is `status: unknown` with an open question already on file, q.legal-repository-document-zip-reads-the-whole-group (door: two-way, who: engineering; how the .zip reads a very large group and what the screen does meanwhile), but it is not a seed of this slice or of slice.legal-repository-document-download-group-edge, so no new open point is written; it should be routed to the person before plan-tasks builds anything that depends on it. The held-document exclusion (d.02 above) is the same open point slice.legal-repository-document-download already raised as its own open point; it is not duplicated here as a new open point, since the book row it touches (`legal-repository-document.delete.r.when-the-delete-is-made`) is not itself a seed of this slice.
