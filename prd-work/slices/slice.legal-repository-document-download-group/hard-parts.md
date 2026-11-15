---
id: hard-parts.slice.legal-repository-document-download-group
kind: hard-parts
slice: slice.legal-repository-document-download-group
change: chg.2026-11-14.repository-download-group
status: done
skill_version: git:3c1df3f5 files:a85c1012
---

# Hard parts: slice.legal-repository-document-download-group

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 2 |
| code | the code of the touched actions, at the newest version | finders/code.md | 2 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 2 |

## 2. Hard parts

| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.fe-must-carry-full-list-state | Wiring the group ⋯ menu's Download ZIP to only the group's bare value, instead of the screen's current filters, search, groupBy and today, would zip more documents than the list shows, with no error | this slice's own target rule, `legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered`, is decided and non-edge; the backend ("group" op) only applies what the caller sends it, so the FE call shape this slice builds is the one place this rule can still be missed | code.1 | fe:clavia/repository/RepositoryListScreen.tsx "TODO(feat.repository-download-and-delete): Download ZIP (Legal Repository" | proof: the Download ZIP call carries the screen's current filters, search, groupBy, group and today (legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered), not just the group's bare value | kept |
| hp.book-page-stays-marked-unbuilt | The action page's own front matter (`ours: no-code-yet`, `status: draft`) and body ("Nothing of this is built yet") are not updated by this change, even though this slice ships the only piece (`r.the-zip-holds-the-group-as-filtered` and the two screen controls) the page was missing for its non-edge rules | a reader of the page after this slice ships would still be told nothing is built, and `check.py`'s book-wide counts would keep counting a shipped rule as not built | book.1 | legal-repository-document.download-group (`ours: no-code-yet`, `status: draft` in its own front matter) | proof: the page's `ours`/`status` fields and body text are updated to reflect that the non-edge rules and screen controls are built, once the FE wiring lands | kept |
| hp.zip-reads-whole-group-is-edge | `legal-repository-document.download-group.r.the-zip-reads-the-whole-group` (the no-row-limit read, the busy-while-building case) is still `status: unknown` with an open two-way question, but it is marked `level: edge` and its screen text row (`k.read-cap`, `k.input-while-busy`) belongs to the sibling edge slice, not this one | this slice's own target rule is non-edge (`r.the-zip-holds-the-group-as-filtered`); the open read-cap question must not be decided here, and this slice's FE wiring must not be blocked on it | book.2 | prd/part-6-vault/legal-repository-document/download-group.md, q.legal-repository-document-zip-reads-the-whole-group (status: open, level: edge) | out of slice: slice.legal-repository-document-download-group-edge | kept |
| hp.group-over-5000-truncated | `n_gdocs`, the Download workflow's single unlooped fetch of the group's documents, is capped at 5000 with no paging, unlike the List workflow's own looped read of the same object; a group over 5000 matching documents would get a .zip and a documents-count message that both understate it | this is the same no-row-limit promise `r.the-zip-reads-the-whole-group` makes, which is edge-level and not this slice's target rule | scale.1 | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "limit": 5000 (n_gdocs) | out of slice: slice.legal-repository-document-download-group-edge | kept |
| hp.held-document-dropped-from-zip | The "group" op's own `byId` filter drops any document whose `deleteHeldAt` is set, before it is actually gone, which is stricter than the book's Undo-window rule that a held-for-delete document should still be "stored and shown to other Legal users" | this is the same gap the single-document download slice already found and tracked (o.01/d.02); it is not a new fault of this change, and this slice does not touch the delete or undo rules | code.2 | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "num(it.deleteHeldAt) == null" · prd-work/slices/slice.legal-repository-document-download/today.md "o.01", "d.02" | out of slice: slice.legal-repository-document-download | kept |
| hp.full-table-read-per-zip | Every Download ZIP on a group, however small, makes the "group" op call the List workflow in `mode: "all"`, which reads the whole `legal_repository_document` table page by page before any group or filter is applied in code | this is a performance trait of the already-built, already-deployed "group" op and the List workflow it calls (PR 634, tested on QA); this slice only wires the FE menu item to that existing automation and does not change either automation | scale.2 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json "int n = (int) (num(v('count')) ?: 0), size = 5000" (n_doffs) · be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "automationId": "6af6f0d52b51f02afcc9084b" (n_listed) | out of slice: slice.legal-repository-document-list-workflow-full-table-read | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: this change adds no field and no stored id; the FE call sends a filter shape the List automation already accepts |
| Scale and read limits | hp.group-over-5000-truncated, hp.full-table-read-per-zip |
| Abuse | does not apply: the server already re-checks `who_may` and filters at the server (`legal-repository-document.download-group.k.server-check`, `k.who-may`); a caller who skips the screen still only gets what the "group" op computes from the filters it is sent |
| Who may do it | does not apply: `who_may` is unchanged by this slice (`legal-repository-document.r.only-legal-roles-use-the-repository`); this change only wires an existing menu item, it adds no new actor |
| How it reaches people | does not apply: a .zip goes only to the browser of the person who asked (`k.outside`); nothing is sent to anyone else |
| Links to other things | does not apply: a download writes nothing and changes no link (section 4 of the action page); `points-at-me.md` shows no page naming this action or its screen controls |
| History that must survive a delete | does not apply: the action writes no history row (section 5 of the action page) |
| People part way through | does not apply: a download writes nothing, so nobody waiting on a document is moved (section 5 of the action page) |
| Different behaviour per kind | does not apply: this action edits no list of kinds |
| Two things at the same time | does not apply: `k.same-time` is already answered n/a in the book (a .zip writes nothing, so two people downloading one group at once each get their own) |
| A trigger or timer that runs twice | does not apply: this action starts no trigger and sets no timer |
| Old data and the move to the new rule | hp.book-page-stays-marked-unbuilt |
