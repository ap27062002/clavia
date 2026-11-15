---
finder: findings
slice: slice.legal-repository-document-download-group
status: done
---
<!-- TEMPLATE for finders/findings.md. One finder agent writes it, alone.
     id: findings.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows. prd-work/findings.md is the one findings file for this book (there is no
prd-work/findings/ folder). Read it in full and grepped it case-insensitively for every touched
id and the touched things' own words: legal-repository-document.download-group, download-group,
download zip, .zip, group header, n_grp, n_listed, n_gdocs, Birch, Alpen, nothing to download,
named apart, and the linked thing's words (legal-repository-import, l.document). No line in the
file mentions the download-group action, a .zip, the group header's menu, or either of the two
automations this change's op "group" branch runs. The file's other "download" entries are all
about a different feature (Legal Document's Word Comments export sweep and certificate
download, part-1/part-7, not part-6-vault's Repository). This source has nothing relevant to
this change.
