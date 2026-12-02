---
slice: slice.legal-template-comment-reply-edge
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

# Today: A resolved thread takes no reply until it is reopened; two people on one thread

## 1. The ask
Gap rows of this slice, from prd-work/gaps/gaps.json:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template-comment.reply.r.a-resolved-thread-takes-no-reply | missing-action | legal-template-comment.reply.r.a-resolved-thread-takes-no-reply | built on templates-fe in memory; no backend |
| missing-action:legal-template-comment.reply.r.two-people-on-one-thread | missing-action | legal-template-comment.reply.r.two-people-on-one-thread | built on templates-fe in memory; no backend |
| missing-action:legal-template-comment.reply.r.what-the-open-pane-shows-of-others | missing-action | legal-template-comment.reply.r.what-the-open-pane-shows-of-others | built on templates-fe in memory; no backend |

Seeds given to find_touched.py: the 3 edge rule rows of legal-template-comment.reply. (find_touched.py was not run; the rows below were read by hand after the build.)

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template-comment.reply.r.a-resolved-thread-takes-no-reply | part-3-templates/legal-template-comment/reply.md | reads | the build serves it | t.01 |
| legal-template-comment.reply.r.two-people-on-one-thread | part-3-templates/legal-template-comment/reply.md | reads | the build serves it | t.02, t.03, t.04 |
| legal-template-comment.reply.r.what-the-open-pane-shows-of-others | part-3-templates/legal-template-comment/reply.md | reads | the build serves it | t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/review.ts | n/a | n/a | yes | the in-memory backend |
| fe:clavia/templates/page/review/CommentsPane.tsx | n/a | n/a | yes | the screen |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A resolved thread shows no Reply box. | legal-template-comment.reply.r.a-resolved-thread-takes-no-reply | fe:clavia/templates/page/review/CommentsPane.tsx "const mayReply = mayWrite && c.status === 'open'" | yes |
| t.02 | A call on a thread already deleted changes nothing and says so. | legal-template-comment.reply.r.two-people-on-one-thread | fe:clavia/templates/api/review.ts "'This thread was deleted a moment ago.'" | yes |
| t.03 | A resolve or reopen that finds the state already set changes nothing and the person is told. | legal-template-comment.reply.r.two-people-on-one-thread | fe:clavia/templates/page/review/CommentsPane.tsx "toast('This thread was changed a moment ago.')" | yes |
| t.04 | A reply to a thread resolved a moment before is added, but the person is not told the thread changed. | legal-template-comment.reply.r.two-people-on-one-thread | fe:clavia/templates/api/review.ts "export async function replyToComment(threadId: string, text: string" | no |
| t.05 | The pane reads the live store, so others' changes show at once in this browser; there is no second browser in memory. | legal-template-comment.reply.r.what-the-open-pane-shows-of-others | fe:clavia/templates/page/review/CommentsPane.tsx "const all = useTemplateStore((s) => s.comments)" | not-in-book |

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
| d.01 | t.04 | legal-template-comment.reply.r.two-people-on-one-thread | in each case the person is told the thread changed | a reply that lands on a thread resolved a moment before is added silently | code-differs: the book is right and the code is short of it (a code error for area E or D, not fixed here) |
| d.02 | t.05 | legal-template-comment.reply.r.what-the-open-pane-shows-of-others | names no number or case | The pane reads the live store, so others' changes show at once in this browser; there is no second browser in memory. | missing-in-book |

## 7. Already true?
Answer: part
- The front end and the in-memory API do what the book says (claims marked yes). No backend automation and no stored object exist for this yet: `api/review.ts` is an in-memory backend on the zustand store `data/templateStore.ts`, lost on reload, and the real automation replaces it function for function later (OWNERS.md). The claims marked no are the parts the code does not yet do (section 6).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The words for "someone changed this thread a moment before". | no | t.03 |
