---
slice: slice.lb-904-search-box-keeps-spaces
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-triage-lb904
made_at: 2026-11-18T08:00:00Z
status: draft
slice_kind: bug
book_change: none (the book is right; code error)
---

# Today: the search box takes out a space typed after a pause (Atlas LB-904)

Read on branch lb-904, off origin/main (c655e2e0).

## 1. The ask
> the box keeps exactly what the user types, spaces included. Trim only the text sent to the search, never the text in the box.

(Atlas LB-904, in the description.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.intake-list.search.box-keeps-what-is-typed | rule-differs | screen.intake-list.search | "hitansh" + pause + space: the box goes back to "hitansh" |
| rule-differs:screen.repository-list.search.box-keeps-what-is-typed | rule-differs | screen.repository-list.search | "birch" + pause + space: the box goes back to "birch", then "birchlabs" finds nothing |

Seeds: screen.intake-list.search, screen.repository-list.search.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.intake-list.search | screens/part-4-requests.md | follows | seed; "sends a server search after a 300 ms pause", nothing about changing the box text | t.01, t.02 |
| screen.repository-list.search | screens/part-6-vault.md | follows | seed; searches after a pause in typing, as Intake's | t.03, t.04 |
| feat.intake-list.scope.search | part-4-requests/feature-intake-list.md | follows | the search reads the server after a pause | t.02 |
| feat.repository-list.scope.search | part-6-vault/feature-repository-list.md | follows | one search box combined with the filters | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/intakeUrl.ts | n/a | n/a | yes | writeListUrl keeps q trimmed in the address |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | yes | typed vs sent; follows the address when it moves on its own |
| fe:data/repository.ts | n/a | n/a | yes | writeRepositoryUrl keeps q trimmed in the address |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | typed vs sent; follows the address; Escape clears |

## 4. Claims
- t.01: `writeListUrl` sets `q` to `state.q.trim()`, so the address never holds a trailing space.
- t.02: `setQuery` stores the untrimmed text in `sent.current`; the next render reads the trimmed `q` from the address, sees `query !== sent.current` and calls `setTyped(query)`, which takes the space out of the box.
- t.03: `writeRepositoryUrl` sets `q` to `state.q.trim()`.
- t.04: the Repository pause timer stores the untrimmed `typed` in `sent.current`, and the same follow-the-address check resets the box.

## 5. Why the book missed it
The book did not miss it: neither screen row says the box text changes. A text box keeps what is typed; the code changed it on its own. Code error.
