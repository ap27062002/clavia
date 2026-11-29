---
slice: slice.legal-template-suggestion-create-edge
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

# Today: Only someone who may change a template suggests a change to it

## 1. The ask
Gap rows of this slice, from prd-work/gaps/gaps.json:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait | missing-action | legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait | built on templates-fe in memory; no backend |
| missing-action:legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more | missing-action | legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more | built on templates-fe in memory; no backend |
| missing-action:legal-template-suggestion.create.r.no-suggestion-while-read-only | missing-action | legal-template-suggestion.create.r.no-suggestion-while-read-only | built on templates-fe in memory; no backend |
| missing-action:legal-template-suggestion.create.r.only-who-may-change-makes-one | missing-action | legal-template-suggestion.create.r.only-who-may-change-makes-one | built on templates-fe in memory; no backend |

Seeds given to find_touched.py: the 4 confirmed edge rule rows of legal-template-suggestion.create (r.an-editors-rename-is-a-suggestion is dropped: removed 2026-11-27). (find_touched.py was not run; the rows below were read by hand after the build.)

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait | part-3-templates/legal-template-suggestion/create.md | reads | the build serves it | t.04 |
| legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more | part-3-templates/legal-template-suggestion/create.md | reads | the build serves it | t.05 |
| legal-template-suggestion.create.r.no-suggestion-while-read-only | part-3-templates/legal-template-suggestion/create.md | reads | the build serves it | t.02 |
| legal-template-suggestion.create.r.only-who-may-change-makes-one | part-3-templates/legal-template-suggestion/create.md | reads | the build serves it | t.01, t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/review.ts | n/a | n/a | yes | the in-memory backend |
| fe:clavia/templates/api/word.ts | n/a | n/a | yes | the in-memory backend |
| fe:clavia/templates/who.ts | n/a | n/a | yes | who may |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A Word user who may not change the template now is refused. | legal-template-suggestion.create.r.only-who-may-change-makes-one | fe:clavia/templates/api/review.ts "'You can no longer change this template.'" | yes |
| t.02 | No suggestion on an Archived template. | legal-template-suggestion.create.r.no-suggestion-while-read-only | fe:clavia/templates/api/review.ts "'legal-template-suggestion.create.r.no-suggestion-while-read-only'" | yes |
| t.03 | Who may change is owner, Legal Admin or Editor. | legal-template-suggestion.create.r.only-who-may-change-makes-one | fe:clavia/templates/who.ts "export const mayChangeRole = (t: Template, p: TemplatePerson | undefined) => isOwner(t, p) || isLegalAdmin(p) || shareRoleOf(t, p) === 'editor'" | yes |
| t.04 | A removed person's waiting suggestions are not touched by the share change. | legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait | fe:clavia/templates/api/review.ts "x.sharedWith = x.sharedWith.filter((s) => s.userId !== userId)" | yes |
| t.05 | The Word session's return (word.ts) makes suggestions from every tracked change with no role check. | legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more | fe:clavia/templates/api/word.ts "const tracked: TemplateSuggestion[] = (fromWord.tracked ?? [])" | no |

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
| d.01 | t.05 | legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more | an Editor taken off the list makes no more suggestions | word.ts reclaimIntoTheDraft keeps every tracked change as a suggestion without the role check createSuggestion has | code-differs: the book is right and the code is short of it (a code error for area E or D, not fixed here) |

## 7. Already true?
Answer: part
- The front end and the in-memory API do what the book says (claims marked yes). No backend automation and no stored object exist for this yet: `api/review.ts` is an in-memory backend on the zustand store `data/templateStore.ts`, lost on reload, and the real automation replaces it function for function later (OWNERS.md). The claims marked no are the parts the code does not yet do (section 6).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
None: the book settles every case this slice builds; what is owed is the backend (section 7).
