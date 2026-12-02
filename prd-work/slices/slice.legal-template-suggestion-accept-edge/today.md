---
slice: slice.legal-template-suggestion-accept-edge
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

# Today: A suggestion is accepted whole or not at all, and only once

## 1. The ask
Gap rows of this slice, from prd-work/gaps/gaps.json:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template-suggestion.accept.r.a-suggestion-already-settled | missing-action | legal-template-suggestion.accept.r.a-suggestion-already-settled | built on templates-fe in memory; no backend |
| missing-action:legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all | missing-action | legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all | built on templates-fe in memory; no backend |
| missing-action:legal-template-suggestion.accept.r.nothing-is-settled-while-read-only | missing-action | legal-template-suggestion.accept.r.nothing-is-settled-while-read-only | built on templates-fe in memory; no backend |
| missing-action:legal-template-suggestion.accept.r.two-suggestions-on-the-same-words | missing-action | legal-template-suggestion.accept.r.two-suggestions-on-the-same-words | built on templates-fe in memory; no backend |
| missing-action:legal-template-suggestion.accept.r.which-activity-lines-an-accept-writes | missing-action | legal-template-suggestion.accept.r.which-activity-lines-an-accept-writes | built on templates-fe in memory; no backend |

Seeds given to find_touched.py: the 5 edge rule rows of legal-template-suggestion.accept. (find_touched.py was not run; the rows below were read by hand after the build.)

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template-suggestion.accept.r.a-suggestion-already-settled | part-3-templates/legal-template-suggestion/accept.md | reads | the build serves it | t.01 |
| legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all | part-3-templates/legal-template-suggestion/accept.md | reads | the build serves it | t.02 |
| legal-template-suggestion.accept.r.nothing-is-settled-while-read-only | part-3-templates/legal-template-suggestion/accept.md | reads | the build serves it | t.03, t.04 |
| legal-template-suggestion.accept.r.two-suggestions-on-the-same-words | part-3-templates/legal-template-suggestion/accept.md | reads | the build serves it | t.05 |
| legal-template-suggestion.accept.r.which-activity-lines-an-accept-writes | part-3-templates/legal-template-suggestion/accept.md | reads | the build serves it | t.06 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/review.ts | n/a | n/a | yes | the in-memory backend |
| fe:clavia/templates/page/review/SuggestionMarks.tsx | n/a | n/a | yes | the screen |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A suggestion no longer waiting is not settled again. | legal-template-suggestion.accept.r.a-suggestion-already-settled | fe:clavia/templates/api/review.ts "if (s.state !== 'waiting') throw new TemplateError('already-settled'" | yes |
| t.02 | Every write is undone when one fails. | legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all | fe:clavia/templates/api/review.ts "useTemplateStore.setState(before)" | yes |
| t.03 | No settle on an Archived template or in Word mode; the marks are hidden while an older version is on show. | legal-template-suggestion.accept.r.nothing-is-settled-while-read-only | fe:clavia/templates/page/review/SuggestionMarks.tsx "const sees = maySeeDraft(t, viewer.person) && !viewing" | yes |
| t.04 | The server-side settle checks Archived but not an older version on show (that is page state in memory). | legal-template-suggestion.accept.r.nothing-is-settled-while-read-only | fe:clavia/templates/api/review.ts "if (!can('suggestion-settle', t, viewerNow())) {" | not-in-book |
| t.05 | Another waiting suggestion on the same words is marked changed and still applies later. | legal-template-suggestion.accept.r.two-suggestions-on-the-same-words | fe:clavia/templates/api/review.ts "x.change.blockId === s.change.blockId ? { ...x, textChangedSince: true } : x" | yes |
| t.06 | An accept that adds a field also writes the field's line. | legal-template-suggestion.accept.r.which-activity-lines-an-accept-writes | fe:clavia/templates/api/review.ts "kind: 'field-added', who: store().me, at, detail: f.name" | yes |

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
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.04 | legal-template-suggestion.accept.r.nothing-is-settled-while-read-only | names no number or case | The server-side settle checks Archived but not an older version on show (that is page state in memory). | missing-in-book |

## 7. Already true?
Answer: no
- The front end and the in-memory API do what the book says (claims marked yes). No backend automation and no stored object exist for this yet: `api/review.ts` is an in-memory backend on the zustand store `data/templateStore.ts`, lost on reload, and the real automation replaces it function for function later (OWNERS.md).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
None: the book settles every case this slice builds; what is owed is the backend (section 7).
