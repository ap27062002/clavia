---
slice: slice.lb-875-repository-delete-empty-count
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb875
made_at: 2026-11-16T12:30:00Z
status: draft
slice_kind: bug
---

# Today: deleting the last row of a filtered Repository view left the table blank with no empty message, and "All" stale, until a reload

The code was read on branch fix/lb-875-empty-after-delete, merge base origin/main (HEAD fd0900d5:
"LB-889: Apply leaves the other side's tracked changes as they are, so Undo restores the clause
exactly (#692)").

## 1. The ask
> Atlas LB-875 (Hitansh Chandra): Repository → search or filter so a few documents show → delete
> them one by one. No empty state: after the last one is deleted, only the column headers remain,
> with a blank body. "Nothing matches "qa-repo"" appears only after a reload. Count: the "All"
> count also stayed at 14 after 4 deletes, and showed 10 only after a reload. Expected: the right
> empty message ("Nothing matches…" or "No documents match these filters") shows straight after
> the last delete, and the "All" count updates.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.nothing-matches-says-why.after-a-delete-with-no-reload | rule-differs | legal-repository-document.r.nothing-matches-says-why | `listBody`'s `shown` was fed `rows.length` (the server's last read, unfiltered), not the count after `removedIds` took the just-deleted rows off; so once the last visible row was deleted, `shown` was still > 0, `body` stayed `'rows'`, and the empty-state branch (`listBody`'s own `none-yet`/`no-match-search`/`no-match-filters`) never ran until the next server read lowered `rows.length` itself |
| rule-differs:legal-repository-document.r.the-row-goes-and-undo-shows.all-n-after-a-delete | rule-differs | legal-repository-document.r.the-row-goes-and-undo-shows | the "All N" chip read `allN`, the newest server answer's own count, with no adjustment for rows this view had since deleted, so it stayed at the pre-delete number until the next server read |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.r.nothing-matches-says-why | part-6-vault/legal-repository-document/00-about.md | reads | seed; the empty-state rule whose `shown`/`all` inputs this fix corrects | t.01, t.02 |
| legal-repository-document.delete.r.the-row-goes-and-undo-shows | part-6-vault/legal-repository-document/delete.md | reads | seed; the row leaves the list at once, which is what makes `shown`/`all` go stale without this fix | t.01, t.02 |
| feat.repository-list.scope.count | part-6-vault/feature-repository-list.md | reads | seed; "All N, the number of documents the person can see" — the chip this fix keeps accurate without a reload | t.02 |

## 3. Code read
| file | read | what it does here |
|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | yes | `ConnectedList`'s `body = listBody({ shown: rows.length, all: allN ?? 0, ... })` fed the empty-state and count logic the server's raw numbers, never looking at `removedIds` (the rows this view has deleted since the last read); row-render used `rows.filter((r) => !removedIds.has(r.id))` separately, so the table's own rows were already right — only the state used to pick the empty message and the "All" chip were not |
| fe:clavia/repository/repositoryView.ts | yes | `listBody` itself is unchanged by this fix; it already picks `no-match-search`/`no-match-filters`/`none-yet` correctly once `shown` is 0 — the bug was entirely in what `RepositoryListScreen.tsx` passed it |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Before this fix, `shown` and `all` were computed from the server's last-read numbers alone. After the last visible row was deleted, `rows.length` (unfiltered) was still > 0, so `body` stayed `'rows'` and the table rendered its (now empty, via the separate `removedIds` filter) body under live headers — "only the column headers remain, with a blank body" — until the next server read lowered the raw count itself. | legal-repository-document.r.nothing-matches-says-why | fe:clavia/repository/RepositoryListScreen.tsx "shown: group ? (...) : rows.length," (pre-fix) | no |
| t.02 | Now `visibleRowCount` (rows minus `removedIds`) feeds `shown`, and `displayAllN` (the newest "All" minus the rows this view has deleted that are still in the current read) feeds `all`, so the empty message and the "All" chip both update the same render the last row leaves. | legal-repository-document.r.nothing-matches-says-why; legal-repository-document.delete.r.the-row-goes-and-undo-shows | fe:clavia/repository/RepositoryListScreen.tsx "shown: group ? (...) : visibleRowCount," / "all: displayAllN ?? 0," | yes |

## 5. Hidden links
### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep for every caller of `listBody` and of the `removedIds` state | 1 (this screen only) |
| history | grep for an Activity line this change writes | 0 |

### Found
None beyond this screen: `removedIds` and the count it now feeds are local component state, not stored.

## 6. Book and code disagree
No disagreement: the book already says the empty state must show why nothing matches
(legal-repository-document.r.nothing-matches-says-why) and that a delete takes the row off the
list at once (legal-repository-document.delete.r.the-row-goes-and-undo-shows). The code simply
computed the inputs to the first rule from the wrong numbers once the second rule's effect
(removedIds) was the only thing standing between the two. Code error.

## 7. Already true?
Answer: no — t.01 shows the gap was real (the empty message and the "All" count both lagged a
reload); t.02 shows the fix on this branch closes it, proven by the new DOM test
(`RepositoryListScreen.delete-empty.dom.test.ts`), which fails against `origin/main`'s copy of
`RepositoryListScreen.tsx` and passes with this branch's.

## 8. Open points for decide-cases
None: this is a two-value computation bug with no new stored shape, no ripple and no part-way
case; `decide-cases`/`make-decisions` are not run for this short-path slice (dev-loop SKILL.md).
