---
finder: findings
slice: slice.legal-repository-document-grouped-list-one-call
status: done
---
<!-- TEMPLATE for finders/findings.md. One finder agent writes it, alone.
     id: findings.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | The page's own List read already needed an explicit cache-busting fix to stop the Repository list showing a stale answer after a write, because the SDK otherwise holds a read for 30 seconds; the grouped combined read's new "seed a group's batch 0 again on every new page answer" mechanic (t.11) rides on that exact same refetch path, so it re-fires on every refocus/invalidation the plain list already does — not only on an answer whose `groupRows` truly changed. | this slice's own code comment already names the risk as "hard part hp.seeded-group-not-refreshed-by-background-refetch" (fe:clavia/repository/RepositoryListScreen.tsx), and the findings file shows the List read needed a prior, separate fix for the identical staleness class | findings:before-2026-11-15.md "a save marks every List read out of date" |
| findings.2 | Two open, unresolved gaps already say the Repository's open list does not drop another person's delete without a reload; the grouped read's seeded groups inherit the same gap — a document another user deletes from inside an already-seeded, already-open group stays on screen (in that group's seeded batch 0) until the next full page re-ask answers, exactly as before this change, so the new seeding path adds no fix and no new rule for it either. | the slice's own "a later answer refreshes every group it already seeded" (chg.md, t.11) could be mistaken for also covering this case; it only refreshes on the PAGE's own next read, never on a push or a poll scoped to one group, so the two existing gaps still apply unchanged to the seeded path | findings:part-6-vault.md "no rule says an open list drops another person's delete" |

0 further rows: grepped `prd-work/findings/` (all four files plus `before-2026-11-15.md`) for
"Repository", "grouping", "group by", "groupRows", "per-group", "GROUP_REACH", "list speed" and
"LB-921" — only the two findings above are on the touched things (legal-repository-document) and
the touched read (the List call); nothing else in the findings folder names grouping, the list's
call count, or a group's own loading/error state.
