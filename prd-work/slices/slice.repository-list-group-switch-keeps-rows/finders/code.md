---
finder: code
slice: slice.repository-list-group-switch-keeps-rows
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | `keepHeldGroups` deciding "keep the groups" also gates `heldGroups.current`'s own write, so loosening it must not start holding an EMPTY answer as if it were real groups | fe:clavia/repository/RepositoryListScreen.tsx "heldGroups.current = groups.length ? { group, groups, byKey: groupRows.current.byKey } : null" |
| code.2 | the very first switch into grouping (from no grouping at all) has no held GROUPS at all yet — only the plain flat rows the ungrouped table was already showing (held by a separate ref, `held`/`stale`, unrelated to `heldGroups`) — so the fallback for that one case has to reuse the plain-row mechanism, not the grouped one | fe:clavia/repository/RepositoryListScreen.tsx "const stale = list.loading && !!held.current.answer" |
| code.3 | `oxlint`'s `react(refs)` rule flags every read of a value derived from a `.current` access (here `heldView`, `stale`), including transitively through logical operators; the fewest new reads had to be found so the file's existing (pre-existing, already-large) error count did not grow by more than the one truly unavoidable check | fe:clavia/repository/RepositoryListScreen.tsx "loading: group ? waiting && !heldView : list.loading && !stale," |
