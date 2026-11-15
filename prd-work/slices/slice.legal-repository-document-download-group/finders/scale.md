---
finder: scale
slice: slice.legal-repository-document-download-group
status: done
---
<!-- TEMPLATE for finders/scale.md. One finder agent writes it, alone.
     id: scale.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | A group whose filtered scope matches more than 5000 documents gets a .zip that silently holds fewer than the "every added document that matches" this slice's own rule promises | `limits.md`'s line 838 row (file `6af6f0e72b51f02afcc90e53_7.json`, 5000, reads `legal_repository_document`, marked "not shown") is traceable from this slice's own touched action: it is `n_gdocs`, the Download workflow's "Their files" fetch, run directly on the `op "group"` branch this slice wires the screen to. Unlike the List workflow's own read of the same object (`n_dget`, same file family, looped page by page through `n_dpage` until every page is read), `n_gdocs` is a single, unlooped fetch: `"numberOfRecordsToFetch": "MULTIPLE"`, `"page": {"limit": 5000, "paginateBy": "OFFSET"}`, no offset variable and no surrounding LOOP node. `n_grp`'s groovy then builds the .zip only from the ids this one page returned (`byId = asList(v('docs')).collect{...}...collectEntries{...}`); any id named by `order` (the uncapped list read) but absent from `byId` is dropped by the same `if (!d) return` line that drops a deleted document, so the count in "Downloading N documents from <group>..." and the .zip itself both understate the group with no error, for a group large enough to cross 5000 matching documents. | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json `"limit": 5000,` (n_gdocs) · be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json `"offsets << o"` (n_doffs/n_dpage, the List workflow's own looped read of the same object, for contrast) |
| scale.2 | Every Download ZIP on a group, however small, makes the server read the Repository's whole document table, not just the picked group | This slice wires the group header's menu to call the Download workflow's `op "group"` branch, whose `n_listed` node is a synchronous `CALL_WORKFLOW` of the List automation (`automationId: 6af6f0d52b51f02afcc9084b`) with `mode: "all"`. That automation's own main-line read (`n_dcnt` count, `n_doffs` builds `[0, 5000, 10000, ...]` offsets, `n_dpage` LOOP over them, `n_dget` fetching `legal_repository_document` with `"triggerInputCondition": {"operator": "AND", "filters": []}`, i.e. no object-level filter) reads every document of the type into memory before any group, filter or search is applied in code; this branch runs regardless of `mode` (its groupId sits above the `n_modeQ` split), so it is not skipped for the "all" mode this slice's own call uses. One Download ZIP on a one-document group therefore costs the same full-table read as the list screen's own load, which the book's scale rule for this action never mentions. | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json "int n = (int) (num(v('count')) ?: 0), size = 5000\nList offsets = []\nfor (int o = 0; o < n; o += size) offsets << o" (n_doffs) · be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json `"automationId": "6af6f0d52b51f02afcc9084b"` (n_listed) |

The other three candidate rows in `limits.md` (lines 685/856/911, the List workflow's reads of
`legal_counterparty_name` and `legal_request`) were checked and ruled out: `n_cps` and `n_rn`
(the nodes that read those two objects) sit under `n_modeQ`'s `mode == "names"` branch only
(groupId ends `@y`), and this slice's own call always sends `mode: "all"` (`n_listed`'s
`parameters.mode`), so those two reads never run for Download ZIP; they only matter to the
Counterparty-dropdown callers of the same List workflow, outside this slice.
