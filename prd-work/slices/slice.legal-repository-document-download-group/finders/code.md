---
finder: code
slice: slice.legal-repository-document-download-group
status: done
---
<!-- Code finder for a dev-loop short-path batch (3 slices): read chg.md and touched.json for
     this slice; no cases.md on the short path. -->

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | Wiring the group ⋯ menu only to "the group's value" would not build a .zip that follows the list's filters and search — the one thing this slice's own rule asks for — unless it also carries the on-screen filters, search text and sort, and "today". | `n_grp` builds its file list only from `order` and `docs`, which come from re-reading the List automation (`n_listed`) with whatever `filters`/`search`/`groupBy`/`today`/`group` the caller sends it — there is no implicit "current screen state" on the backend side. `data/repository.ts`'s own `listParams` shows the exact shape the screen already sends for its own List read: `{ today, filters: state.filters, search: state.q.trim(), sort: state.sort, groupBy: state.group, group: page.group, ... }`. The group header's TODO names only "Download ZIP (Legal Repository \| Download, op 'group')", with no mention of filters or search. A build that passes `op`, `group` and `groupBy` but not the screen's current `filters`/`search`/`today` would silently zip the group's documents unfiltered — more documents than the list shows, with no error and no visible sign anything was wrong, since the automation has no way to know it was given less than the caller intended. | fe:clavia/repository/RepositoryListScreen.tsx "TODO(feat.repository-download-and-delete): Download ZIP (Legal Repository \| Download, op \"group\")" |
| code.2 | The same stricter-than-the-book held-document exclusion the single-download slice found also applies inside the group .zip, read independently here from the "group" op's own code. | The book's `legal-repository-document.delete.r.when-the-delete-is-made` says a document held for delete, inside its Undo window, is still "stored and shown to other Legal users" until the message's time is up. `n_grp`'s own `byId` map is built with `.findAll { num(it.deleteHeldAt) == null ...}`, dropping a held document from the .zip before it is actually gone — the same open point `slice.legal-repository-document-download` already raised (`o.01`/`d.02`); reported again here from this slice's own code read, not as a second new question. | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "num(it.deleteHeldAt) == null" |

No row needed a reference, findings or scale source: the reference docs and findings folder say nothing about download-group beyond what the book and the automation's own code already settle; the "how a very large group's .zip reads" scale question is already an open book question (`q.legal-repository-document-zip-reads-the-whole-group`) outside this slice's seeds, not a new finding here.
