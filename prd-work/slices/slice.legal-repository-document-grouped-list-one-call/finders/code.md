---
finder: code
slice: slice.legal-repository-document-grouped-list-one-call
status: done
---
<!-- TEMPLATE for finders/code.md. One finder agent writes it, alone.
     id: code.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The backend picks its seeded "first `fg` groups" by raw sort order alone, with no idea a group can be closed; the client's own "first-screen" set (`firstScreenGroups`) is the first N OPEN groups, skipping closed ones. Close one of the server's literal first 12 groups and the client's 12th eager slot shifts to whatever group is 13th in server order — a group the combined call never seeded — so that group silently falls back to its own network call, exactly defeating the "no second call for the first groups" promise this whole change exists to deliver (LB-921), while the closed group's seed is fetched and thrown away unused. | this is new with this change: before it, every group always made its own call, so "closed" never interacted with which groups skip a call; now skipping a call depends on a position match between two independently-computed "first N" lists (server: raw order; client: order minus closed) that this change never reconciles | be:docs/automations/exports/6af6f0d52b51f02afcc9084b_51.QA.json "List firstKeys = keys.take(fg)" · fe:clavia/repository/repositoryView.ts "the first N open ones" |
| code.2 | The page's own List read is asked with `staleTime: 0`, so every background revalidation (a refocus, a save elsewhere invalidating the list) hands back a freshly-parsed `RepositoryList` object even when the bytes are identical; `groupRowsSeed`/`seed` is rebuilt from that object's identity alone (`useMemo(..., [first?.answer])`), and the seeding effect's guard (`seededWith.current.seed === seed`) is a reference check, not a content check. So a seeded group's batch 0 is silently replaced on every single background poll, not only on an answer whose `groupRows` truly changed, which is more churn than "a later answer... refreshes the seeded groups" (chg.md) reads as describing. | this refresh-on-every-new-object behaviour is exactly what commit ea923082 added for this slice (t.11); it is only safe because today's seeded rows happen to be content-stable between polls — nothing in the code enforces that, and the mechanism re-fires regardless | fe:data/repository.ts "query: { enabled: !!params, staleTime: 0 }" · fe:clavia/repository/RepositoryListScreen.tsx "seededWith.current?.asked === asked && seededWith.current.seed === seed" |
| code.3 | The only way today's real backend (v51) ever leaves a group out of `groupRows` is position — not being in the first `fg` keys; it never omits a group that IS within `firstKeys` for any other reason, because the Groovy just maps every key in `firstKeys` with no per-group failure path. The "a group the answer leaves out (its rows could not be built)" case this slice's own test proves (t.08/t.12) only exists today because the test's mock fabricates that omission by hand (`seededRowsFilter`, labelled in the test itself as simulating a server-side failure) — the real, currently-deployed automation cannot produce it. So this rule's per-group-failure branch is proven only against a scenario no real server response can trigger yet; it will first be exercised end-to-end only once the in-progress backend change (dropping failed groups from `groupRows`, not yet in this repo) ships, and nothing today catches a mismatch between what that future backend actually sends and what this test assumes it will send. | the rule text this slice writes into the book ("a group the read could not answer reads itself... with its own call") is written as if this is already a live, server-exercised path; it is only a client-side simulation until the future backend change lands | fe:clavia/repository/RepositoryListScreen.groupRowsSeed.dom.test.ts "which groups the page answer seeds (a group left out is one whose rows failed on the server)" |

0 further rows: read `app/src/data/repository.ts` top to bottom (`RepositoryListParams`,
`listParams`, `parseListAnswer`, `useLiveList`), `app/src/clavia/repository/RepositoryListScreen.tsx`
top to bottom (`useBatches`, `ListBatch`, `ConnectedList`'s read/seed/group wiring, `GroupSection`,
`GroupRows`, `useInReach`), `app/src/clavia/repository/repositoryView.ts` in full, `app/src/data/callables.ts`'s
`LEGAL_REPOSITORY_LIST` entry, and the Groovy body of
`backend/docs/automations/exports/6af6f0d52b51f02afcc9084b_51.QA.json` (the grouping/firstGroups/
groupRows block). `app/src/clavia/repository/RepositoryListScreen.groupRowsSeed.dom.test.ts` was
also read in full to confirm which of the above the tests do and do not exercise.
