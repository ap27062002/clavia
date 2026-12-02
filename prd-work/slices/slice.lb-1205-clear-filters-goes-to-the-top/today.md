---
slice: slice.lb-1205-clear-filters-goes-to-the-top
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1205-reader
made_at: 2026-11-28T14:08:39Z
status: draft
slice_kind: bug
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: Clear filters on the Intake list does not start again at the top

## 1. The ask
> Clear filters on the Intake list keeps the scroll where the filtered list was

Atlas LB-1205, filed from the automated QA run of 2026-11-28, case
qa.flow.intake-list.empty-input-clear-filters, severity Normal, Type Bug, Dev Category UI.
The QA run scrolled the filtered list's page to 1200, pressed Clear filters, and the page stayed at
1260 instead of going back to 0. Checked on a local dev server against QA as hk with the fix:
/intake?sort=title&status=new, the page scroller at 1200, Clear filters, the address becomes
?sort=title, the scroller is at 0, and the Request column is still sorted ascending.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-request.r.the-intake-list-loads-in-three-reads.clear-filters-keeps-the-scroll | rule-differs | legal-request.r.the-intake-list-loads-in-three-reads | Clear filters only takes the filters out of the address; the page's scroller keeps where the filtered list was scrolled |

Seeds given to find_touched.py: legal-request.r.the-intake-list-loads-in-three-reads.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-request.r.the-intake-list-loads-in-three-reads | part-4-requests/legal-request/00-about.md | changes | seed; its last sentence "start again at the top of the view ... when the filters are cleared, still in the sort it had" is what the code misses; the book text is kept, the code follows it | t.01, t.02, t.04 |
| legal-request | part-4-requests/legal-request/00-about.md | reads | the thing of the seed rule | n/a: the thing page is not changed; the list screen is |
| legal-request.x.a-shared-link-opens-the-same-list | part-4-requests/legal-request/00-about.md | changes | added by reader: the rule's example; its line "Clear filters takes the ticks off and starts again at the top of Following" is what the code misses; the book text is kept, the code follows it | t.03, t.04 |
| screen.intake-list.clear-filters | screens/part-4-requests.md | reads | added by reader: the toolbar button the bug is on; its words are not changed | t.01 |
| legal-repository-document.r.the-list-loads-as-the-intake-list-does | part-6-vault/legal-repository-document/00-about.md | not touched | added by reader: the Repository list follows the Intake list's rule, and its own Clear filters may have the same miss; not built in this slice (o.02) | n/a: another list, see o.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | yes | added by reader: the Intake list; its Clear filters button and empty state action, setPicked and setList, the batches kept against what is asked |
| fe:clavia/intake/intakeUrl.ts | n/a | n/a | yes | added by reader: writeListUrl, which writes the view, filters and search into the address and keeps every other param, the sort among them |
| fe:clavia/shared/ListPage.tsx | n/a | n/a | yes | added by reader: draws the empty state with the screen's emptyAction as its one button |
| fe:clavia/Shell.tsx | n/a | n/a | yes | added by reader: the section with class view that every screen renders inside |
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: `.view` is the page's scroller (overflow-y auto) |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the Repository list's own clearFilters, read for the copy search (o.02) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Before the fix, both Clear filters controls (the toolbar button and the empty state's action) called setPicked with NO_FILTERS and nothing else; setPicked writes the emptied filter sets through setList, so every request of the view is asked for again. | legal-request.r.the-intake-list-loads-in-three-reads | fe:clavia/intake/IntakeListScreen.tsx "setList((now) => ({ picked: typeof next === 'function'" | yes |
| t.02 | setList writes the new list state with writeListUrl, which starts from the address as it is and only sets the view, the filters and the search, so the sort a column heading picked stays in the address. | legal-request.r.the-intake-list-loads-in-three-reads | fe:clavia/intake/intakeUrl.ts "const next = new URLSearchParams(base)" | yes |
| t.03 | A new filter set starts the rows again from the first batch, with no rows, in the same render, because the batches are kept against what is asked. | legal-request.x.a-shared-link-opens-the-same-list | fe:clavia/intake/IntakeListScreen.tsx "const now = store.asked === asked ? store" | yes |
| t.04 | The page's scroller is the Shell's section with class view, outside the screen. Before the fix nothing on the Intake list moved it: the old file (origin/main) has no scrollTo and no scrollTop. So after Clear filters the page stays wherever the filtered list was scrolled, and the new rows are drawn under that point (QA saw 1200 become 1260). | legal-request.r.the-intake-list-loads-in-three-reads | fe:clavia/clavia.css ".view { flex: 1; overflow-y: auto;" · fe:clavia/Shell.tsx "<section className=\"view\">" | no |
| t.05 | The empty state's one button is the screen's emptyAction, drawn by ListPage with the onClick the screen gives, so it runs the same clear as the toolbar button. | legal-request.r.the-intake-list-loads-in-three-reads | fe:clavia/shared/ListPage.tsx "actions={emptyAction ? [emptyAction] : undefined}" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path; clearing filters writes only the address, no stored record | 0 |
| used-by | grep app/src for setPicked(NO_FILTERS) and NO_FILTERS in the intake folder: only the two Clear filters controls of IntakeListScreen.tsx | 0 |
| history | Clear filters writes no record and no Activity line; grep of IntakeListScreen.tsx for an activity write near the clear: none | 0 |
| timer | grep IntakeListScreen.tsx for setTimeout or setInterval around the clear: the search box's pause only, which does not run on Clear filters | 0 |
| shared-code | writeListUrl in intakeUrl.ts and ListPage.tsx are shared with other lists; this slice changes neither, only the Intake screen's own handler | 0 |
| copy | grep app/src for "Clear filters": the Repository list has its own clearFilters, which only sets the filters in the address; written as o.02, not built here | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: Clear filters stores nothing; it changes the address and the scroll only.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.04 | legal-request.r.the-intake-list-loads-in-three-reads | It shall start again at the top of the view, with every request in it, when the filters are cleared, still in the sort it had | the filters and the sort are right, but the page's scroller stays where the filtered list was scrolled | wrong-fact |

d.01 is a code error: the book is right, and its text is kept. The code follows it.

## 7. Already true?
Answer: part
- t.01, t.02, t.03 and t.05: Clear filters already asks for every request of the view, from the first batch, in the sort it had.
- t.04: it does not go back to the top of the view.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | No agreed proof row checks the top of the view after Clear filters: proof.intake-a-copied-link-carries-the-sort checks only that Clear filters keeps the sort. A proof row for the scroll is owed to write-proofs. | no | t.04 |
| o.02 | The Repository list follows the Intake list's rule (legal-repository-document.r.the-list-loads-as-the-intake-list-does), and its clearFilters also only sets the filters in the address; it may keep the scroll the same way. A separate ticket, not this slice. | no | t.01 |
