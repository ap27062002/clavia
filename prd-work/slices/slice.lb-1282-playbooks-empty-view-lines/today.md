---
slice: slice.lb-1282-playbooks-empty-view-lines
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: build-loop coder
made_at: 2026-11-30T14:12:00Z
status: draft
slice_kind: bug
book_change: n/a: a book bug, the rows were missing rather than wrong
---

# Today: the Playbooks list's empty views say a second line the book does not hold

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.r.an-empty-playbooks-view-says-what-would-fill-it.lb-1282 | rule-differs | obj-lb-playbook.r.an-empty-playbooks-view-says-what-would-fill-it | the four empty views of the Playbooks list drew a second line the book did not hold (Atlas LB-1282) |
| rule-differs:screen.intake-list.lb-1282 | rule-differs | screen.intake-list | the Intake list's own empty titles and lines were not in the book either (Atlas LB-1282) |

Seeds given to find_touched.py: obj-lb-playbook.r.an-empty-playbooks-view-says-what-would-fill-it, screen.intake-list.

## 2. Rows it touches

| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.r.an-empty-playbooks-view-says-what-would-fill-it | part-2-playbooks/obj-lb-playbook/00-about.md | changes | added by reader: the new rule the four lines are written into | t.01 |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the rule's thing page, nothing in it changes | n/a: no row of the thing changes |
| screen.intake-list | screens/part-4-requests.md | changes | its where cell gains the empty titles and lines the code draws | t.02 |

## 3. Code read

| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | yes | added by reader: emptyLabel holds one second line per status view, emptyTitle the matching title |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | yes | added by reader: emptyTitle and emptyLabel hold one title and one line per view, and one pair for a filter that leaves nothing |

## 4. What the code does now

| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | With no status chosen the Playbooks list's empty view reads "Create a Playbook" over "Define playbooks with baselines, fallbacks, and negotiation guidelines for contract reviews", and the three status views read their own title over their own line. | obj-lb-playbook.r.an-empty-playbooks-view-says-what-would-fill-it | fe:clavia/playbooks/PlaybooksListScreen.tsx "const emptyLabel =" | no |
| t.02 | The Intake list draws one empty title and one line per view, and a filter that leaves nothing gets its own pair with Clear filters. | screen.intake-list | fe:clavia/intake/IntakeListScreen.tsx "No open requests. Everything the business asked for is done." | no |

## 5. Hidden links

### Searched

| kind | how I searched | found |
|---|---|---|
| json | no stored field holds any of these words | 0 |
| used-by | the two screen files are read by their routes only | 0 |
| history | nothing here writes | 0 |
| timer | nothing here is timed | 0 |
| shared-code | both lists draw the shared EmptyState | 0 |
| copy | no words are copied into a stored record | 0 |

### Found

n/a: no json path, link or stored record carries any of these words.

## 6. Book and code disagree

| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.playbooks-list-screen | names the four empty titles only | draws a second line under each | missing-in-book |
| d.02 | t.02 | screen.intake-list | says where the screen is, and no empty wording | draws a title and a line per view | missing-in-book |

## 7. Already true?

Answer: no
- t.01 and t.02: the code draws the words, and no book row held them until this slice (d.01, d.02).

## 8. Open points for decide-cases

None: engineering decided the words on Atlas LB-1282
(dec.2026-11-30.playbooks-list-empty-state-second-lines), so no point here waits on a person.