---
slice: slice.legal-repository-details-switcher
kind: today-check
checker: today-checker-LB-757
made_at: 2026-11-14T00:00:00Z
status: done
---

# Today check: Legal users can switch to another document from its details page

Sample: t.01, t.02 (2 of 3 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | `RepositorySwitcherParams` interface has `search`, `offset`, `limit` fields, matching the List automation's documented switcher-mode shape |
| t.02 | yes | yes | yes | grep for `useRepositorySwitcher` across `app/src` returns nothing; only `useRepositoryList` and `useRepositoryDocument` are exported hooks in `repository.ts` |
