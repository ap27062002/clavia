---
finder: scale
slice: slice.legal-repository-document-download-group-edge
status: done
---
<!-- TEMPLATE for finders/scale.md. One finder agent writes it, alone.
     id: scale.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | A group of more than 5000 live documents makes the naming loop treat real, un-deleted documents the same as deleted ones | `limits.md`'s row (`be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json:838`, `"limit": 5000,`) marks "touched action runs it" as `not shown`, but the call traces straight to our two rules: `n_grp`'s `docs` parameter is `{{ n_gdocs.outputs.objects }}`, and `n_gdocs` is the single-page `storage_by_unifyapps_fetch_records` node (`page.limit: 5000`, no `OFFSET` loop) that sits directly before `n_grp` on the op "group" path (edge `next@n_gdocs@n_grp`). The `order` list it filters on comes from `n_listed`/`n_ids`, built by calling a sibling automation that pages through **every** matching `legal_repository_document` row with no cap (`n_dcnt`/`n_doffs`/`n_dpage` loop over `offsets` of 5000 with no limit on the loop itself). So for a group of, say, 6000 matching documents, `order` can hold 6000 ids but the refetch at `n_gdocs` returns at most 5000 records; the other ~1000 ids find no entry in `byId`, hit the same `if (!d) return` branch that skips an actually-deleted document, and silently drop out of the zip with no error and no undercount in the "Downloading N documents..." message's own N (N is `files.size()` after the drop, so the message quietly agrees with the truncation). This is exactly the gap the still-`unknown` rule `legal-repository-document.download-group.r.the-zip-reads-the-whole-group` ("read every document of the group that matches, with no row limit") flags as unresolved — the two `decided` rules this slice is about (naming apart, nothing-ready) inherit that gap's failure mode without a rule of their own naming it: "nothing ready" could, in principle, fire for a reason other than "each one was deleted or erased since the list was drawn" if a pathologically large group's whole page were to miss the fetch window (edge of edge, but the same branch), and the ordinary case silently under-fills the zip for any group past 5000. | `be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "\"limit\": 5000,"` (n_gdocs) · `be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "Map byId = asList(v('docs')).collect { row(it) }.findAll { num(it.deleteHeldAt) == null"` · legal-repository-document.download-group.r.the-zip-reads-the-whole-group |

Checked but not kept: the `id IN [...]` filter on `n_gdocs` could in principle hit a request-size limit before `page.limit` ever applies for a group with thousands of ids, but nothing in the read JSON (no chunking, no documented payload cap) lets me trace a concrete number for that, so it is left out as a guess rather than a row.
