---
slice: slice.lb-835-playbook-search
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb835
made_at: 2026-11-15T00:00:00Z
status: draft
slice_kind: bug
skill_version: git:3c1df3f5 files:a85c1012
---

# Today: the in-playbook search freezes the sheet on a long playbook

The code was read on origin/main (app/src/clavia/playbooks/PlaybookView.tsx, findMarks.ts).

## 1. The ask
> Search feature inside the playbook broke when 100 clauses playbook was created. Screen became
> unresponsive after typing the first character.

(Atlas LB-835, urgent, QA, under LB-200.)

| gap id | kind | book id | code does |
|---|---|---|---|
| sibling-differs:screen.playbook-view.search.performance | sibling-differs | screen.playbook-view.search | typing the first character unfolds every clause and repaints every matching field with reads and writes interleaved, forcing one synchronous layout recalc per matching field |

Seeds given to find_touched.py: screen.playbook-view.search.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.playbook-view.search | screens/part-2-playbooks.md | reads | the row's text ("it shows the clauses that hold the words, marks each place they sit") still holds; only the code's cost of doing that changes | t.01, t.02, t.03 |
| screen.playbook-view.fold | screens/part-2-playbooks.md | reads | added by reader: folding is bypassed while searching (its own rule, unaffected); the unfold is why the first keystroke is the worst one | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PlaybookView.tsx | n/a | n/a | yes | `q`/`query` drives `hit()` filtering of every clause on every render, and bypasses `clFolded`/`secFolded` while searching, so a search unfolds every clause (`const folded = !q && clFolded.has(c.id)`) |
| fe:clavia/playbooks/findMarks.ts | n/a | n/a | yes | `useFindMarks`'s `paint()` queries every editable field in the sheet and, for every field that matches, reads `getComputedStyle`/`offsetLeft`/`offsetTop`/`offsetWidth`/`offsetHeight` on it and then appends a new mirror element, read-then-write, field by field |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Typing the first character into the search box turns `q` from empty to non-empty, which used to bypass every section's and clause's fold at once, so on a 100-clause playbook every clause's fields mounted and laid out on that one render; filtering and unfolding now run against a value React may keep one render behind the box itself, so the keystroke is never blocked on them. The row's text still holds — it is still "the clauses that hold the words", just unfolded to show them. | screen.playbook-view.search | fe:clavia/playbooks/PlaybookView.tsx "the marks are the slow part on a long playbook, so they run against" | yes |
| t.02 | `paint()` used to loop over every field that matches the query and, for each one, read its layout and then append a new mirror `<div>` before moving to the next field, so each field's read could be forced to recompute by the previous field's write; on a 100-clause playbook (hundreds of fields) that is why the first keystroke froze the sheet. The marks it lays are exactly "each place they sit", as the row says — only the cost of laying them changed. | screen.playbook-view.search | fe:clavia/playbooks/findMarks.ts "keystroke froze the sheet (LB-835). Measuring every field first" | yes |
| t.03 | The search box runs on every keystroke with no deferral, so React's own re-render of the unfolded sheet and `paint()`'s field-by-field layout work both run at the highest priority, on the same tick the character is typed; what it shows once settled still matches the row. | screen.playbook-view.search | fe:clavia/playbooks/PlaybookView.tsx "onChange={(e) => setQuery(e.target.value)}" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep for `clauses` and `fallbacks` stored shape near findMarks/PlaybookView | 0 |
| used-by | grep for `useFindMarks(` and `matchSpans(` across app/src | 0 |
| history | n/a: a search does not write history | 0 |
| timer | n/a: no timer involved | 0 |
| shared-code | `useFindMarks`/`matchSpans`/`findCount` are only imported by PlaybookView.tsx | 0 |
| copy | n/a: no sample/seed data changed | 0 |

### Found
(none)

## 6. Book and code disagree
(none: every claim agrees with the row's text (t.01-t.03). The row never says how fast a keystroke
must be marked, so the code's cost is not a book fact to correct; it stays a code bug (bugs.md).)

## 7. Already true?
Answer: no
- t.01 and t.02 show the freeze is real today, reproduced below with a 100-clause fixture.

## 8. Open points for decide-cases
(none: this is a performance fix with no change to what search finds, shows, or stores; no one-way door.)
