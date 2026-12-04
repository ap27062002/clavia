---
slice: slice.lb-2123-templates-search-box-open-on-return
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-2123
made_at: 2026-12-03T10:00:00Z
status: draft
slice_kind: bug
---

# Today: a search brought back on return to the Templates list leaves its box closed

The code was read on origin/main (e011432bc).

## 1. The ask
> Templates: the search box closes when you come back to the list

(Atlas LB-2123, reported by Vinay Khatri on 3 Dec 2026: search DPA, go to Playbooks, come back; the list is still
searched for DPA but the box is closed.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.templates-list.search.lb-2123 | rule-differs | screen.templates-list.search | the saved search is put back after the first draw, but the box opens only from the first draw's search, so the list is narrowed while the box shows closed |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.templates-list.search | screens/part-3-templates.md | reads | the glass that opens the box Search templates; the code must follow it | t.01 |
| feat.templates-list.scope.search | part-3-templates/feature-templates-list.md | reads | the list's search scope row, the gap row's home feature | t.01 |
| feat.templates-list.scope.same-as-intake | part-3-templates/feature-templates-list.md | reads | what the page address keeps, as the Intake list does: the search comes back on return | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/list/TemplatesListScreen.tsx | n/a | n/a | yes | sets searchOpen once from state.search; an effect puts the remembered search back after mount |
| fe:clavia/templates/list/listUi.ts | n/a | n/a | yes | usePausedSearch takes a search changed from elsewhere into the box's words |
| fe:clavia/reviewTables/ReviewTablesListScreen.tsx | n/a | n/a | yes | a sibling: its box is open while it holds words (searchOpen or search) |

## 4. Claims
| id | claim | source |
|---|---|---|
| t.01 | The box's open state is read once, on the first draw | fe:clavia/templates/list/TemplatesListScreen.tsx "const [searchOpen, setSearchOpen] = useState(!!state.search)" |
| t.02 | The remembered search is put back by an effect, after that first draw | fe:clavia/templates/list/TemplatesListScreen.tsx "if (!location.search && back) setState(() => fromSearch(back))" |

## 5. Bug class
Code error. The book keeps the search on return (feat.templates-list.scope.same-as-intake) and the box shows it
(screen.templates-list.search); the code put the words back but left the box closed. Siblings (Review Tables, the
playbook clause search) keep their box open while it holds words.
