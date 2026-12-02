---
slice: slice.legal-template-comment-delete-edge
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

# Today: Delete thread asks first, then offers Undo for 10 seconds

## 1. The ask
Gap rows of this slice, from prd-work/gaps/gaps.json:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template-comment.delete.r.delete-thread-asks-first | missing-action | legal-template-comment.delete.r.delete-thread-asks-first | built on templates-fe in memory; no backend |

Seeds given to find_touched.py: missing-action:legal-template-comment.delete.r.delete-thread-asks-first. (find_touched.py was not run; the rows below were read by hand after the build.)

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template-comment.delete.r.delete-thread-asks-first | part-3-templates/legal-template-comment/delete.md | reads | the build serves it | t.01, t.02, t.03, t.04, t.05 |
| legal-template.r.undo-messages-stay-ten-seconds | part-3-templates/legal-template/00-about.md | reads | the build serves it | n/a: the action row as a whole |
| legal-template.r.what-undo-takes-back | part-3-templates/legal-template/00-about.md | reads | the build serves it | n/a: the action row as a whole |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/review.ts | n/a | n/a | yes | the in-memory backend |
| fe:clavia/templates/page/review/CommentsPane.tsx | n/a | n/a | yes | the screen |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Delete thread opens a dialog titled Delete this thread? first. | legal-template-comment.delete.r.delete-thread-asks-first | fe:clavia/templates/page/review/CommentsPane.tsx "title="Delete this thread?"" | yes |
| t.02 | After Delete the screen shows Thread deleted with Undo. | legal-template-comment.delete.r.delete-thread-asks-first | fe:clavia/templates/page/review/CommentsPane.tsx "undoToast('Thread deleted', () => undoDeleteThread(c.id))" | yes |
| t.03 | Undo lasts 10 seconds. | legal-template-comment.delete.r.delete-thread-asks-first | fe:clavia/templates/api/review.ts "export const REVIEW_UNDO_MS = 10_000" | yes |
| t.04 | Undo puts the thread back where it was, with its replies and state, and takes the deleted line away. | legal-template-comment.delete.r.delete-thread-asks-first | fe:clavia/templates/api/review.ts "comments.splice(Math.min(p.index, comments.length), 0, p.c)" | yes |
| t.05 | After the 10 seconds the thread is gone for good. | legal-template-comment.delete.r.delete-thread-asks-first | fe:clavia/templates/api/review.ts "const timer = setTimeout(() => pendingDeletes.delete(threadId), REVIEW_UNDO_MS)" | yes |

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
