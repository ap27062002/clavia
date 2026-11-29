---
slice: slice.legal-template-suggestion-create
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: slice-writer (Opus 5.5 agent, after the build)
made_at: 2026-11-30T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-26.templates-feature
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Today: A tracked change to a template is kept as a suggested change

## 1. The ask
Gap rows of this slice, from prd-work/gaps/gaps.json:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template-suggestion.create | missing-action | legal-template-suggestion.create | built on templates-fe in memory; no backend |

Seeds given to find_touched.py: missing-action:legal-template-suggestion.create. (find_touched.py was not run; the rows below were read by hand after the build.)

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template-suggestion.create | part-3-templates/legal-template-suggestion/create.md | reads | the build serves it | n/a: the action row as a whole |
| legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion | part-3-templates/legal-template-suggestion/create.md | reads | the build serves it | t.03, t.04 |
| legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was | part-3-templates/legal-template-suggestion/create.md | reads | the build serves it | t.01 |
| legal-template-suggestion.create.r.writes-a-suggested-a-change-line | part-3-templates/legal-template-suggestion/create.md | reads | the build serves it | t.02 |
| legal-template-suggestion.create.r.how-much-is-one-suggestion | part-3-templates/legal-template-suggestion/create.md | reads | the build serves it | n/a: the action row as a whole |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/review.ts | n/a | n/a | yes | the in-memory backend |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A tracked change is kept as a waiting suggestion; the draft is not changed. | legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was | fe:clavia/templates/api/review.ts "state: 'waiting'," | yes |
| t.02 | It writes one suggested-a-change line by its author. | legal-template-suggestion.create.r.writes-a-suggested-a-change-line | fe:clavia/templates/api/review.ts "kind: 'change-suggested', who: authorId" | yes |
| t.03 | From Clavia's editor it needs who.ts's suggestion-create (not in Word mode). | legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion | fe:clavia/templates/api/review.ts "if (from.via === 'clavia') allow('suggestion-create', t)" | yes |
| t.04 | A change that changes nothing is refused. | legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion | fe:clavia/templates/api/review.ts "'This change changes nothing.'" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the in-memory types in data/templates.ts; no stored JSON field yet | 0 |
| used-by | grep for the api function names under app/src/clavia/templates | 0 |
| history | logActivity and store().log calls in api/review.ts | 0 |
| timer | setTimeout in api/review.ts (the Undo window, the look-again wait) | 0 |
| shared-code | who.ts and api/_shared.ts | 0 |
| copy | api/word.ts (the Word session's return also makes threads and suggestions) | 0 |

### Found
None: no stored data exists yet, so no hidden link in stored data; the Word return path is a second code path, listed in section 6 where it differs.

## 6. Book and code disagree
None: every claim agrees with the book.

## 7. Already true?
Answer: no
- The front end and the in-memory API do what the book says (claims marked yes). No backend automation and no stored object exist for this yet: `api/review.ts` is an in-memory backend on the zustand store `data/templateStore.ts`, lost on reload, and the real automation replaces it function for function later (OWNERS.md).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
None: the book settles every case this slice builds; what is owed is the backend (section 7).
