---
slice: slice.repository-download-group-zip-feedback
kind: today
from: gaps
book: prd
as_built: differs from book
inventory: prd-work/inventory.json
reader: lb-883-group-zip-feedback
made_at: 2026-11-16T00:00:00Z
status: draft
slice_kind: bug
book_change: none
---

# Today: Download ZIP on a group shows nothing while the .zip is prepared (Atlas LB-883)

Read on branch fix/lb-883-group-zip-feedback, off `origin/main` (commit fd0900d5). Atlas LB-883
(PM Hitansh Chandra): "Repository -> Group by Counterparty -> '...' on a group row -> Download
ZIP. No feedback: the ZIP downloads, but nothing shows on screen while it's prepared.
Inconsistent: downloading a single document shows 'Downloading <file>'. Expected: show the same
'Downloading <group name>.zip' message while the ZIP is prepared." Repro: Repository list,
grouped, pick Download ZIP on a group with more than a couple of documents.

## 1. The ask
| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered.group-zip-feedback-while-preparing | rule-differs | legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered | the group's .zip toast fired only after the server answered with the built .zip, so nothing showed on screen while it was being prepared |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered | part-6-vault/legal-repository-document/download-group.md | reads | names the message's final text ("Downloading N documents from <group> as one .zip file"), but not when it must first appear | t.01 |
| legal-repository-document.download-group.r.the-zip-reads-the-whole-group | part-6-vault/legal-repository-document/download-group.md | reads | the .zip is built on the server, with no row limit, "while it is built" the list stays usable — the only book words about the build taking real time | t.01 |
| legal-repository-document.download.r.the-stored-file-under-the-documents-name | part-6-vault/legal-repository-document/download.md | reads | the single document's own "Downloading <name>.pdf" message, the pattern the ticket asks the group's .zip to match | t.01 |
| feat.repository-download-and-delete.scope.download-zip | part-6-vault/feature-repository-download-and-delete.md | reads | the home feature of Download ZIP (screen.repository-list.group-download-zip) | t.01 |

No book row is added, changed or removed: the decided message text for the finished .zip does not
change; only the code's own timing, which the book does not pin down, is fixed to match the
single-document pattern the ticket asks for (`chg.md`'s `changed` list only re-points the rule to
the code that now shows feedback for it).

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | fd0900d5 | this PR | yes | `downloadGroup`: calls `runDownload`, then only on success shows `toast(res.message \|\| ...)` |
| fe:data/repository.ts | fd0900d5 | fd0900d5 | yes | `RepositoryDownloadParams`/`RepositoryDownloadAnswer`, `parseDownloadAnswer`: the server's `message` comes back only inside the one answer, after the .zip is already built |
| fe:clavia/repository/repositoryView.ts | fd0900d5 | fd0900d5 | yes | `groupName`: the group header's own display name, already read by the group header and reused here for the immediate message |
| be:legal_repository.py (reference copy) | n/a | n/a | yes | `Legal Repository \| Download`, op group: lists the group, builds the .zip, THEN stops with `message: 'Downloading ' + n + ... + ' from ' + gname + ' as one .zip file'` — the message is only ever produced once the .zip is finished, confirming the delay is real server work, not a client bug alone |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `downloadGroup` awaited `runDownload` before calling `toast`, so nothing showed on screen between the click and the server's answer; for a large group this is a real, multi-second wait with no feedback, unlike `downloadOne`'s own toast (which also waits on its await, but that call is near-instant since it reads no files and builds nothing) | legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered | fe:clavia/repository/RepositoryListScreen.tsx "const res = await runDownload({ op: 'group', groupBy: group, group: g.value, filters, search: query, today })" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the fix writes nothing stored; it only moves when a toast fires on the client | 0 |
| used-by | `grep -n "downloadGroup" app/src/clavia/repository/RepositoryListScreen.tsx`: called once, from the group header's "..." menu (`onDownloadGroup={downloadGroup}` -> `GroupSection`'s `RowMore`) | 1 caller, the one this fix changes |
| history | a download writes no history row (legal-repository-document.download-group section 4, "Ripple: None") | 0 |
| timer | none; the .zip's own delete-after-an-hour schedule (`ZIP_PLAN`/`n_zplan`) is unrelated to this feedback | 0 |
| shared-code | `groupName` (`repositoryView.ts`) is already called by the group header itself and by the held-groups view; reusing it for the toast text adds no new caller of anything that writes | 2 other callers, both read-only, unaffected |
| copy | n/a: no prototype quote names a loading state for Download ZIP | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
Partly. The decided rule (`...the-zip-holds-the-group-as-filtered`) is right about the message's
final words, and the code is not wrong about those words either — that text is only ever sent by
the server once the .zip exists, so it cannot be the message shown while waiting. The book is
silent on what, if anything, shows before that answer comes back; the single document's own rule
(`legal-repository-document.download.r.the-stored-file-under-the-documents-name`) and the ticket
both point at the same shape ("Downloading <name>") already used elsewhere. This is a code fix
that follows the ticket's own words, with a note below for the book to carry the "while prepared"
requirement in explicitly (see "Found or missed" in the PR body).

## 7. Already true?
Answer: no. `downloadOne` already shows a toast the instant its `await` resolves, and because a
single document's answer carries no server-side file-building step, that is indistinguishable from
"immediate" to a person using it. The group's path has the same shape in code but a real,
sometimes multi-second server step in front of it, which is what made the gap visible.

## 8. Open points for decide-cases
None: 1 confirmed gap row, normal severity, no open PM question, the change note's own text hits
no door word and the `changed` list names no field or thing id, and no automation changes
(`size.json`: short).

## Why the book let it through
Code error, with a gap in the book alongside it. The decided rule names the finished message's
words but never says when feedback must first appear, so no proof row ever asked what the group
row's menu shows the moment Download ZIP is picked, only once the .zip comes back. Skills-todo:
write-proofs should add a "while it is building" row for any control whose server step is not
instant, the way `legal-repository-document.download-group.r.the-zip-reads-the-whole-group`
already does for the list staying usable.
