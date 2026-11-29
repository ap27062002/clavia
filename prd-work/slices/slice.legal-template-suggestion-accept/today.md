---
slice: slice.legal-template-suggestion-accept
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

# Today: The owner or a Legal Admin accepts a suggested change into the draft

## 1. The ask
Gap rows of this slice, from prd-work/gaps/gaps.json:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template-suggestion.accept | missing-action | legal-template-suggestion.accept | built on templates-fe in memory; no backend |

Seeds given to find_touched.py: missing-action:legal-template-suggestion.accept. (find_touched.py was not run; the rows below were read by hand after the build.)

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template-suggestion.accept | part-3-templates/legal-template-suggestion/accept.md | reads | the build serves it | n/a: the action row as a whole |
| legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle | part-3-templates/legal-template-suggestion/accept.md | reads | the build serves it | t.01, t.02 |
| legal-template-suggestion.accept.r.how-a-suggestion-is-accepted | part-3-templates/legal-template-suggestion/accept.md | reads | the build serves it | t.05 |
| legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft | part-3-templates/legal-template-suggestion/accept.md | reads | the build serves it | t.03 |
| legal-template-suggestion.accept.r.the-editor-sees-it-in-activity | part-3-templates/legal-template-suggestion/accept.md | reads | the build serves it | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/review.ts | n/a | n/a | yes | the in-memory backend |
| fe:clavia/templates/who.ts | n/a | n/a | yes | who may |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Only the owner or a Legal Admin settles, in Clavia mode, while not read only. | legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle | fe:clavia/templates/who.ts "return mayManage(t, p) && !ro && !word" | yes |
| t.02 | Anyone else's accept is refused with words. | legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle | fe:clavia/templates/api/review.ts "'Only the owner or a Legal Admin can accept or reject a change.'" | yes |
| t.03 | Accept puts the change into the draft and moves Last updated. | legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft | fe:clavia/templates/api/review.ts "touch(t.id)" | yes |
| t.04 | The accepted line names the author, so they learn of it in Activity. | legal-template-suggestion.accept.r.the-editor-sees-it-in-activity | fe:clavia/templates/api/review.ts "kind: to === 'accepted' ? 'change-accepted' : 'change-rejected'" | yes |
| t.05 | Accept all takes every waiting suggestion of one author. | legal-template-suggestion.accept.r.how-a-suggestion-is-accepted | fe:clavia/templates/api/review.ts "export async function settleAllFrom(" | yes |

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
