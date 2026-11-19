---
slice: slice.legal-repository-document-grouped-list-one-call
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader
made_at: 2026-11-19T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-19.repository-grouped-list-one-call
skill_version: git:746d10f0 files:882d9a07
---

# Today: a grouped Repository list reads its first groups' rows in the same call as the groups

## 1. The ask
> "Repository list: speed up grouping and filtering (one call per group)" — Atlas LB-921. Before
> this PR: a grouped Repository list (group by Counterparty or Type, or a filter changed while
> grouped) made one List call for the groups, then one call per group as it came within 800px of
> the viewport (13 calls by Counterparty with 21 groups, 8 by Type, measured on QA). This branch
> (PR #807, already built and merged into this branch, not yet merged to main) changed
> app/src/data/repository.ts, app/src/clavia/repository/RepositoryListScreen.tsx,
> app/src/clavia/repository/repositoryView.ts and app/src/data/callables.ts so that the grouped
> page-level read now also sends firstGroups (FIRST_SCREEN_GROUPS) and groupLimit
> (REPOSITORY_PAGE_SIZE, 25); a backend automation ("Legal Repository List") that answers these
> params with groupRows ({value, rows, hasMore} per group) seeds each of the first groups' first
> page into the screen's existing batch store, so those groups make no second call; a group
> outside that first set, or any group once "more" is pressed past 25 rows, still makes its own
> call. No UI, wording or behaviour change: every row, group, count, loading and error state is
> the same as before — only how many network calls it takes to show them changed.

Seeds given to find_touched.py: screen.repository-list.k.speed,
legal-repository-document.r.the-list-loads-as-the-intake-list-does,
legal-repository-document.r.one-level-of-grouping, feat.repository-list.scope.group.

**The ask grew, redone with corrected scope.** Folding the first groups' rows into the one
combined read raised a question the first pass of this slice left open: what happens to a
group's own loading and error state once its rows no longer come from a call of its own?
`legal-repository-document.r.the-list-loads-as-the-intake-list-does` now also says this (book
change `chg.2026-11-19.repository-grouped-list-one-call`, section 1): a group the combined read
could not answer reads itself with its own call, and only that group shows "This group could not
be loaded." with Retry if that also fails, never the page-wide error; and a later answer of the
page's own read refreshes every group it already seeded. This does not change what a person
sees: the per-group loading, error and retry behaviour was already in the code before this
slice. What's new is that the book now also records it under this rule, and the code (commit
ea923082, already on this branch) was hardened to keep matching it — a seeded group is now
re-seeded on every new answer of the page's own read, not just once.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.repository-list.k.speed | screens/part-6-vault.md | changes | the book's change note (chg.2026-11-19.repository-grouped-list-one-call) already rewrote this row's speed cell; this slice confirms the code matches it | t.01, t.02, t.03, t.04, t.06 |
| legal-repository-document.r.the-list-loads-as-the-intake-list-does | part-6-vault/legal-repository-document/00-about.md | changes | the book's change note (chg.2026-11-19.repository-grouped-list-one-call) now also adds, to this rule, the per-group loading/error/refresh behaviour of a grouped combined read: a group the combined read could not answer reads itself with its own call, only that group shows "This group could not be loaded." with Retry if that also fails (never the page-wide error), and a later answer of the page's own read refreshes every group it already seeded; this slice confirms the code (ea923082) matches it | t.08, t.09, t.10, t.11, t.12 |
| legal-repository-document.r.one-level-of-grouping | part-6-vault/legal-repository-document/00-about.md | reads | grouping still shows one level of groups A to Z, headers, counts and ordering unchanged; only how the first groups' rows arrive changed | n/a: not changed by this slice, read for context |
| feat.repository-list.scope.group | part-6-vault/feature-repository-list.md | reads | the feature row that scopes "one level of grouping" in; this slice does not change its in/out scope, only the read shape behind it | n/a: not changed by this slice, read for context |
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | from touched.json; the thing both rules above belong to; this slice reads its shape only to confirm which rule(s) still apply, and adds no field to it | n/a: not changed by this slice, read for context |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/repository.ts | n/a | n/a | yes | `RepositoryListParams.firstGroups`/`groupLimit`, `listParams`'s `groupedPageRead` guard, `RepositoryGroupRowsBatch`, `RepositoryList.groupRows`, `parseListAnswer`'s `groupRows` parsing |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | `ListBatch`'s `firstGroups`/`groupLimit` props, the page-level `ListBatch` call site passing them when `group` is set, `groupRowsSeed`/`seedsByKey`, `GroupSection`/`GroupRows`'s `seed` prop, the `seededWith` ref that re-seeds `onBatch(0, ...)` on every new `asked`+`seed` pair (after ea923082, not just once), the `.filter((i) => !(seed && i === 0))` fallback skip, `GroupRows`'s own `list.failed` block ("This group could not be loaded." / Retry), the page-level `case 'error'` block ("Couldn't load the Repository" / Retry), `useInReach`'s `GROUP_REACH_MARGIN` |
| fe:clavia/repository/RepositoryListScreen.groupRowsSeed.dom.test.ts | n/a | n/a | yes | added by reader: the DOM test file next to RepositoryListScreen.tsx; added by commit ea923082 with the two new cases this slice's claims t.11/t.12 cite ("a group the answer leaves out (its rows could not be built) reads itself, alone" and "a new answer of the page read refreshes the seeded groups, never leaving older rows"); run with `npx vitest run src/clavia/repository/RepositoryListScreen.groupRowsSeed.dom.test.ts` — 4/4 pass |
| fe:clavia/repository/repositoryView.ts | n/a | n/a | yes | `FIRST_SCREEN_GROUPS`, `firstScreenGroups`, `firstScreenReady`, `seedsByKey`, `GROUP_REACH_MARGIN` and their doc comments |
| fe:data/callables.ts | n/a | n/a | yes | `LEGAL_REPOSITORY_LIST`'s `storedInputs.parameters` and `overridable` list, which now carry `firstGroups` and `groupLimit` alongside the pre-existing list params |
| fe:data/repository.test.ts | n/a | n/a | yes | added by reader: not in touched.json; it is the test file next to repository.ts and already has assertions for `firstGroups`/`groupLimit` on `listParams`, useful context for claims t.01/t.02 |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 8 | 8 | yes | added by reader: the linked-solution export of the "Legal Repository List" automation (callable id `e_6af78154bba6107ebbf1bd88` / automation id `6af6f0d52b51f02afcc9084b` in callables.ts); UAT's copy, intentionally behind QA (repo convention, PRs #764/#750); read to check whether the backend half of LB-921 is visible in this repo |
| be:docs/automations/exports/6af6f0d52b51f02afcc9084b_39.QA.json | 39 | no (51 is higher, same folder) | yes | added by reader: an earlier QA-environment export of the same automation, `cachedAt: 2026-11-17T17:31:15.226Z`; superseded in this same repo by the v51 export below, committed in this slice's own c433f76c |
| be:docs/automations/exports/6af6f0d52b51f02afcc9084b_51.QA.json | 51 | yes | yes | added by reader (corrected by today-checker round 2): the current QA export of the same automation, committed in this slice's own c433f76c alongside this today.md; its `deploymentNotes` reads "LB-921: optional inputs firstGroups (default 0, at most 50) and groupLimit (default 25, 1-100) return groupRows [{value, rows, hasMore}] for the first groups of a grouped list in the same run", and its Groovy code builds `firstGroups`/`groupLimit`/`groupRows` exactly as the frontend expects |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `listParams` only adds `firstGroups`/`groupLimit` to the List call when the read is the grouped PAGE-LEVEL read — grouping is on (`state.group` truthy) and the call does not name one group's own value (`page.group === undefined`); a single group's own read (`group` set) or an ungrouped read never sends them. | screen.repository-list.k.speed | fe:data/repository.ts "const groupedPageRead = !!state.group && page.group === undefined" | yes |
| t.02 | The page-level `ListBatch` that draws the groups always passes `firstGroups={group ? FIRST_SCREEN_GROUPS : undefined}` and `groupLimit={group ? REPOSITORY_PAGE_SIZE : undefined}` (12 and 25), so every grouped page-level read asks for the first 12 groups' first 25 rows in the one call; ungrouped, both are `undefined` and nothing extra is asked. | screen.repository-list.k.speed | fe:clavia/repository/RepositoryListScreen.tsx "firstGroups={group ? FIRST_SCREEN_GROUPS : undefined}" | yes |
| t.03 | `parseListAnswer` reads `out.groupRows` only when the server sent it as an array, keeping it entirely absent (not written as `undefined`) when the server said nothing, so the page can tell "no groupRows was asked or answered" apart from "the server answered zero groups"; each item becomes `{ value, rows: RepositoryRow[], hasMore }`. | screen.repository-list.k.speed | fe:data/repository.ts "const groupRows = Array.isArray(out.groupRows)" | yes |
| t.04 | The page turns that answer into `groupRowsSeed` (`seedsByKey`, keyed by `groupKey`) and hands each group's own seed into `GroupSection`/`GroupRows`; `GroupRows` feeds the seed into its own batch store as batch 0 (`onBatch(0, { rows: seed.rows, loading: false, hasMore: seed.hasMore, ... })`) exactly once per `asked`, and its own `ListBatch` loop then skips `i === 0` whenever a seed exists (`.filter((i) => !(seed && i === 0))`) — so a seeded group's first page never gets its own network call. | screen.repository-list.k.speed | fe:clavia/repository/RepositoryListScreen.tsx ".filter((i) => !(seed && i === 0))" | yes |
| t.05 | A group with no seed (the server did not send `groupRows`, or this group sits past `firstGroups`) falls back exactly as before: `GroupRows` asks its own `ListBatch` for batch 0, 25 rows at a time, the first time the group is `open` and `reached` (scrolled within `GROUP_REACH_MARGIN`) or `eager` (one of the first `FIRST_SCREEN_GROUPS` open groups, read right away). Pressing "more" past the seeded 25 rows always asks its own `ListBatch` for the next batch, seed or no seed, because the skip only ever applies to `i === 0`. | screen.repository-list.k.speed | fe:clavia/repository/repositoryView.ts "a group this answer seeds needs no call" | yes |
| t.06 | `GROUP_REACH_MARGIN` shrank from an (unstated in code, described in the ticket as 800px) margin to `'200px'`, used as `useInReach`'s `IntersectionObserver` `rootMargin`; the comment ties the shrink directly to LB-921, so that scrolling a long grouped list does not fire every remaining group's own call at once the way a bigger margin could. | screen.repository-list.k.speed | fe:clavia/repository/repositoryView.ts "fires every group's call at once" | yes |
| t.07 | The backend automation that answers `firstGroups`/`groupLimit` with `groupRows` — "Legal Repository List", automation id `6af6f0d52b51f02afcc9084b` (`LEGAL_REPOSITORY_LIST` in callables.ts) — is shown doing exactly that in this repo's own `backend/docs/automations/exports/6af6f0d52b51f02afcc9084b_51.QA.json` (the current QA export, committed in this slice's own earlier commit c433f76c): its `deploymentNotes` names "firstGroups (default 0, at most 50) and groupLimit (default 25, 1-100) return groupRows", and its code builds `groupRows` from `firstGroups`/`groupLimit` as `fg`/`gl`. Corrected by today-checker round 2 (K3): the t.07 of round 1 cited only the older, superseded v39 export and the UAT-lagging linked-solution export (v8), and wrongly called this unproven. `backend/entities/` staying on v8 is this repo's own intentional UAT-lags-QA convention (PRs #764/#750), not a sign the backend half is missing. | legal-repository-document.r.the-list-loads-as-the-intake-list-does | be:docs/automations/exports/6af6f0d52b51f02afcc9084b_51.QA.json "firstGroups (default 0, at most 50) and groupLimit (default 25, 1-100) return groupRows" | yes |
| t.08 | A group that `GroupRows` renders with no seed — whatever the reason (the server left it out of `groupRows`, or it sits outside the first `firstGroups` groups) — falls straight through the seeding effect (`if (!seed) return`), so `seededWith` is never set for it and its batch 0 is never filled from a seed; its own `ListBatch` loop then keeps `i === 0` in the list it renders, because the skip `.filter((i) => !(seed && i === 0))` only removes `i === 0` when `seed` is truthy. Unseeded, that group reads itself with its own call exactly as every group always has. | legal-repository-document.r.the-list-loads-as-the-intake-list-does | fe:clavia/repository/RepositoryListScreen.tsx "if (!seed) return" | yes |
| t.09 | That group's own fallback call can fail on its own: `GroupRows` renders its own `list.failed` block, scoped to that one group, showing "This group could not be loaded." with a Retry button that calls `list.retry` — nothing wider than the group it sits inside. | legal-repository-document.r.the-list-loads-as-the-intake-list-does | fe:clavia/repository/RepositoryListScreen.tsx "This group could not be loaded." | yes |
| t.10 | This is a different code path from the page-level combined call failing: the page's own `case 'error'` branch (reached when `first` — the combined List call for the groups — fails, not when one group's own fallback call fails) renders a page-wide `EmptyState` titled "Couldn't load the Repository" with its own Retry, never the group's "This group could not be loaded." text. One group's failure (t.09) and the whole page's failure are rendered by two separate blocks in two separate components, never conflated. | legal-repository-document.r.the-list-loads-as-the-intake-list-does | fe:clavia/repository/RepositoryListScreen.tsx "Couldn't load the Repository" | yes |
| t.11 | A group already seeded is re-seeded, not left on an older answer's rows, when the page's own read answers again: the seeding effect's guard `seededWith.current?.asked === asked && seededWith.current.seed === seed` only skips the `onBatch(0, ...)` fill when both the grouping key (`asked`) and the seed object itself are unchanged from last time; a new page-level answer builds a new `seed` object (see t.04's `groupRowsSeed`), so the guard is false and the group's batch 0 is filled again from the new rows (commit ea923082; before it, a ref set once on the first seed, never cleared, left later answers unapplied). | legal-repository-document.r.the-list-loads-as-the-intake-list-does | fe:clavia/repository/RepositoryListScreen.tsx "seededWith.current?.asked === asked && seededWith.current.seed === seed" | yes |
| t.12 | `RepositoryListScreen.groupRowsSeed.dom.test.ts` (commit ea923082) has two cases proving t.08 and t.11 as the code stands today: `it('a group the answer leaves out (its rows could not be built) reads itself, alone', ...)` asserts the one group the seeded answer omits is the only one whose own `ListBatch` is asked (`group` call params equal `['birch']`) while the seeded group needs none; `it('a new answer of the page read refreshes the seeded groups, never leaving older rows', ...)` re-answers the page's own read with renamed rows for an already-seeded group and asserts the screen shows the renamed row, not the old one. Both pass: `npx vitest run src/clavia/repository/RepositoryListScreen.groupRowsSeed.dom.test.ts` — 4/4, run and confirmed by this reader. | legal-repository-document.r.the-list-loads-as-the-intake-list-does | fe:clavia/repository/RepositoryListScreen.groupRowsSeed.dom.test.ts "a new answer of the page read refreshes the seeded groups, never leaving older rows" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | read every `json_paths` entry in touched.json (none listed, this change stores no new id), then grepped the four touched files plus repository.test.ts and RepositoryDocumentPage.test.ts for `firstGroups`, `groupLimit` and `groupRows` to see every place a JSON-shaped filter, saved view or stored config could carry these new keys | 0 |
| used-by | grepped app/src for the automation id `6af6f0d52b51f02afcc9084b` and the symbol `LEGAL_REPOSITORY_LIST`; only repository.ts, repository.test.ts and callables.ts name it | 0 |
| history | grepped the four touched files for `history`, `historyRow`, `writes_history`; the List read writes no history row (it is a read, not a write) | 0 |
| timer | grepped the four touched files and repositoryView.ts for `setTimeout`, `setInterval`, `schedule`, `cron`; `useInReach`'s `IntersectionObserver` fires on scroll, not on a timer | 0 |
| shared-code | grepped app/src for every caller of `listParams(` and `useRepositoryList(`; `listParams` is also called by `switcherParams` (the document switcher's search) and by repository.test.ts/RepositoryDocumentPage.test.ts, but `switcherParams` always passes `{ offset }` with no `firstGroups`/`groupLimit`, and its `state.group` is always `''`, so `groupedPageRead` is never true there — the switcher asks nothing extra and gets no `groupRows` | 0 |
| copy | grepped RepositoryListScreen.tsx for new user-visible strings near the touched code ("Loading…", "This group could not be loaded.", "Retry"); all three already existed before this change, unchanged | 0 |

### Found
(none)

## 6. Book and code disagree
(none: t.07's round-1 disagreement is withdrawn — today-checker round 2 found the current v51 QA export, already in this repo, does show the backend answering `firstGroups`/`groupLimit` with `groupRows`, so the claim now agrees with the book)

## 7. Already true?
Answer: no
- The behaviour the ask describes — a grouped page-level read also seeding each first group's own
  first 25 rows in the same call, so those groups make no second call — was not true of the code
  before PR #807 (the two LB-921 commits, b7eca259 and 51ca5425, already on this branch) landed.
  Claims t.01 through t.06 show the frontend half of that change is in place and matches the
  book's rewritten speed row (screen.repository-list.k.speed) exactly. The code itself only
  recently came to match the book's new row; before this slice's own change note
  (chg.2026-11-19.repository-grouped-list-one-call) rewrote the row, the book said nothing about a
  grouped read's call count at all. Claim t.07 also now agrees with the book (today-checker round
  2 found the v51 QA export, already committed in this slice, so there is no open point left from
  it).
  This slice's redone scope also now covers legal-repository-document.r.the-list-loads-as-the-
  intake-list-does: claims t.08 to t.12 show the code (after commit ea923082) matches the rule's
  new per-group loading/error/refresh text. The screen's own user-visible behaviour did not
  change for anybody using it; what changed is that the book now also records it, and ea923082
  hardened the code (a seeded group is re-seeded on every new page answer, not just once) so it
  keeps matching.

## 8. Open points for decide-cases
(none: the only open point from round 1 named only claim t.07, which now agrees with the
book per today-checker round 2 — see section 6)
