---
finder: scale
slice: slice.legal-repository-details-layout
status: done
---
<!-- TEMPLATE for finders/scale.md. One finder agent writes it, alone.
     id: scale.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows. `limits.md` found no read limit in the files this change touches (`RepositoryDocumentPage.tsx` and
`DetailPage.tsx#BackLink` are 40 and 75 lines, with no row-count, page-size or loop number in either). The list's own
25-at-a-time paging and the switcher's 25-at-a-time paging live in `RepositoryListScreen.tsx`, a file this change does not
touch and `limits.md` does not cite; they are the scale finder's prompt-9 territory for the list and switcher slices, not
this one. Nothing read here decides anything wrong for this change.
