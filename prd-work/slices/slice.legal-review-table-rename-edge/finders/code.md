---
finder: code
slice: slice.legal-review-table-rename-edge
status: done
---

# Hard parts found by reading: code

The change is small: `renameReviewTable` already trims the new name, cuts it to 100 characters and keeps the old name
for an empty box, and `changed()` already tells every open screen, so the later of two renames wins and is shown live
with no refusal; the only edit is the doc comment above it, which names the retired rule id
`legal-review-table.r.table-name-100-characters` and must name `legal-review-table.r.table-name-100-characters-empty-name`.
Read: origin/main 217936b40 (`app/src/data/reviewTables.ts`, `app/src/clavia/reviewTables/ReviewTableScreen.tsx`).

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The store is one in-memory sample with a single name field per table; there is no backend, so "the later save wins" is only true because a second write overwrites the first in place | a change that added a compare-and-refuse (the book's other option) would break the rule; the rule must stay "no refusal" | fe:data/reviewTables.ts "t.name = name.trim().slice(0, 100)" |
| code.2 | "Shown live to the other person" is carried by the listener list alone — `changed()` bumps the version and calls every listener, and the screen reads it through `useSyncExternalStore` | reading the name anywhere else (a local copy in state) would stop the other screen updating; the edit must leave this path intact | fe:data/reviewTables.ts "for (const l of listeners) l()" |
| code.3 | An empty name returns `null` *before* the write, so the old name is kept and no version is bumped | moving the empty-name check after the assignment would blank the name; the check must stay where it is | fe:data/reviewTables.ts "if (!t || !name.trim()) return null" |
| code.4 | The comment cites the old id `legal-review-table.r.table-name-100-characters`; the retired id is nowhere else in `app/src` | the fix is a one-line citation change and must not drift into a rename of the function or the store | fe:data/reviewTables.ts "an empty name keeps the old one (legal-review-table.r.table-name-100-characters)" |

Leftovers searched: `renameReviewTable` has one caller (`ReviewTableScreen.tsx`'s pencil), and `changed()` and
`watchReviewTables` are shared by every write in the store and are not changed here. No other file in `app/src` names
the old rule id.
