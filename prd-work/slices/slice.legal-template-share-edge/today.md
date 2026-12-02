---
slice: slice.legal-template-share-edge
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

# Today: An Editor taken off a template changes nothing more from Word; two changes at once and no message

## 1. The ask
Gap rows of this slice, from prd-work/gaps/gaps.json:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.share.r.a-removed-editors-work-in-progress | missing-action | legal-template.share.r.a-removed-editors-work-in-progress | built on templates-fe in memory; no backend |
| missing-action:legal-template.share.r.two-changes-at-once-and-no-message | missing-action | legal-template.share.r.two-changes-at-once-and-no-message | built on templates-fe in memory; no backend |

Seeds given to find_touched.py: the 2 edge rule rows of legal-template.share. (find_touched.py was not run; the rows below were read by hand after the build.)

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.share.r.a-removed-editors-work-in-progress | part-3-templates/legal-template/share.md | reads | the build serves it | t.01, t.02, t.03 |
| legal-template.share.r.two-changes-at-once-and-no-message | part-3-templates/legal-template/share.md | reads | the build serves it | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/review.ts | n/a | n/a | yes | the in-memory backend |
| fe:clavia/templates/api/word.ts | n/a | n/a | yes | the in-memory backend |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | createSuggestion from Word refuses a person who may no longer change the template. | legal-template.share.r.a-removed-editors-work-in-progress | fe:clavia/templates/api/review.ts "'You can no longer change this template.'" | yes |
| t.02 | The Word session's own return (word.ts) brings back untracked changes, tracked changes and comments with no check of who may change now. | legal-template.share.r.a-removed-editors-work-in-progress | fe:clavia/templates/api/word.ts "const tracked: TemplateSuggestion[] = (fromWord.tracked ?? [])" | no |
| t.03 | A removed person's waiting suggestions are left as they are, still theirs. | legal-template.share.r.a-removed-editors-work-in-progress | fe:clavia/templates/api/review.ts "x.sharedWith = x.sharedWith.filter((s) => s.userId !== userId)" | yes |
| t.04 | Two changes about the same person: the later one stays; about different people: both stay. No message is sent. | legal-template.share.r.two-changes-at-once-and-no-message | fe:clavia/templates/api/review.ts "if (role) x.sharedWith.push({ userId, role })" | yes |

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
| d.01 | t.02 | legal-template.share.r.a-removed-editors-work-in-progress | refuse the removed Editor's next change from that Word session, tracked or not | word.ts reclaimIntoTheDraft applies the session's changes with no role check of the Word user | code-differs: the book is right and the code is short of it (a code error for area E or D, not fixed here) |

## 7. Already true?
Answer: part
- The front end and the in-memory API do what the book says (claims marked yes). No backend automation and no stored object exist for this yet: `api/review.ts` is an in-memory backend on the zustand store `data/templateStore.ts`, lost on reload, and the real automation replaces it function for function later (OWNERS.md). The claims marked no are the parts the code does not yet do (section 6).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
None: the book settles every case this slice builds; what is owed is the backend (section 7).
