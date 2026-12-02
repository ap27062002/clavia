---
slice: slice.legal-template-comment-delete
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

# Today: A thread's author, the owner or a Legal Admin deletes a thread

## 1. The ask
Gap rows of this slice, from prd-work/gaps/gaps.json:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template-comment.delete | missing-action | legal-template-comment.delete | built on templates-fe in memory; no backend |

Seeds given to find_touched.py: missing-action:legal-template-comment.delete. (find_touched.py was not run; the rows below were read by hand after the build.)

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template-comment.delete | part-3-templates/legal-template-comment/delete.md | reads | the build serves it | n/a: the action row as a whole |
| legal-template-comment.delete.r.who-may | part-3-templates/legal-template-comment/delete.md | reads | the build serves it | t.01, t.05 |
| legal-template-comment.delete.r.delete-takes-the-whole-thread | part-3-templates/legal-template-comment/delete.md | reads | the build serves it | t.02 |
| legal-template-comment.delete.r.the-commented-line-stays | part-3-templates/legal-template-comment/delete.md | reads | the build serves it | t.03, t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/review.ts | n/a | n/a | yes | the in-memory backend |
| fe:clavia/templates/page/details/ActivityTab.tsx | n/a | n/a | yes | the screen |
| fe:clavia/templates/page/review/CommentsPane.tsx | n/a | n/a | yes | the screen |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Only the thread's author, the owner or a Legal Admin may delete it; anyone else is refused with words. | legal-template-comment.delete.r.who-may | fe:clavia/templates/api/review.ts "'You do not have permission to delete this thread.'" | yes |
| t.02 | Delete takes the whole thread with its replies. | legal-template-comment.delete.r.delete-takes-the-whole-thread | fe:clavia/templates/api/review.ts "comments: s.comments.filter((x) => x.id !== threadId)" | yes |
| t.03 | A delete writes its own deleted line. | legal-template-comment.delete.r.the-commented-line-stays | fe:clavia/templates/api/review.ts "logActivity(t.id, 'comment-deleted', { threadId })" | yes |
| t.04 | The commented line stays, with a deleted mark. | legal-template-comment.delete.r.the-commented-line-stays | fe:clavia/templates/page/details/ActivityTab.tsx "<span className="tpl-act-del">deleted</span>" | yes |
| t.05 | The ⋯ offers Delete thread only to who may. | legal-template-comment.delete.r.who-may | fe:clavia/templates/page/review/CommentsPane.tsx "if (mayDeleteThread(t, c.authorId, viewer)) items.push" | yes |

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
