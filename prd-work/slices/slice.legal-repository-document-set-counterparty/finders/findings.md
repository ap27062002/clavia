---
finder: findings
slice: slice.legal-repository-document-set-counterparty
status: done
---
<!-- TEMPLATE for finders/findings.md. One finder agent writes it, alone.
     id: findings.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows: `prd-work/findings.md` (854 lines) was read in full. It names `legal-repository-document`,
`legal-counterparty-name` and "Counterparty" only inside entries about other things - the
document title's wrap/ellipsis (`f.2026-11-14-details-title-no-wrap-check`), a Repository
document's first-version name (`f.2026-11-05-first-version-stored-with-a-shared-name`), the
Intake draft's hand-edit guard which happens to list `counterparty` among seven protected keys
(`f.2026-11-06-hand-edit-guard-covers-seven-fields`), and the already-fixed spaces-only proof gap
on `legal-counterparty-name.add.r.spaces-around-a-name` (closed 2026-11-14) - none of which is
about `legal-repository-document.set-counterparty` or `screen.repository-details.counterparty`,
or about the exact- or near-match dedup this change hands off to. No line is about the thing
this change touches or the things linked to it (`legal-counterparty-name`, `legal-request` as a
name source).
