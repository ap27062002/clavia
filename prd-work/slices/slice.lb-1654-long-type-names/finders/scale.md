---
finder: scale
slice: slice.lb-1654-long-type-names
status: done
---
<!-- TEMPLATE for finders/scale.md. One finder agent writes it, alone.
     id: scale.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows. limits.md shows no limit row that a touched action runs ("yes 0, same file 0"), and a label change does not change how many rows any read takes: Repository | List (be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_53.json, line 975, pages of 5000) works out each row's label in memory from the stored value (`typeLabel: TYPES[str(d.documentType)]`), so no old row needs a sweep or backfill for the new names to show.
