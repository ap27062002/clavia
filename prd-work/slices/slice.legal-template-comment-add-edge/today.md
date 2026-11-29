---
slice: slice.legal-template-comment-add-edge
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

# Today: Comments made in Word come back as threads; empty ones are not sent; a lost answer is looked for once

## 1. The ask
Gap rows of this slice, from prd-work/gaps/gaps.json:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template-comment.add.r.a-comment-made-in-word | missing-action | legal-template-comment.add.r.a-comment-made-in-word | built on templates-fe in memory; no backend |
| missing-action:legal-template-comment.add.r.a-lost-answer | missing-action | legal-template-comment.add.r.a-lost-answer | built on templates-fe in memory; no backend |
| missing-action:legal-template-comment.add.r.an-empty-comment-is-not-sent | missing-action | legal-template-comment.add.r.an-empty-comment-is-not-sent | built on templates-fe in memory; no backend |
| missing-action:legal-template-comment.add.r.comments-on-an-older-version | missing-action | legal-template-comment.add.r.comments-on-an-older-version | built on templates-fe in memory; no backend |
| missing-action:legal-template-comment.add.r.each-comment-action-writes-its-own-line | missing-action | legal-template-comment.add.r.each-comment-action-writes-its-own-line | built on templates-fe in memory; no backend |
| missing-action:legal-template-comment.add.r.where-a-whole-template-thread-sits | missing-action | legal-template-comment.add.r.where-a-whole-template-thread-sits | built on templates-fe in memory; no backend |

Seeds given to find_touched.py: the 6 edge rule rows of legal-template-comment.add (gap rows in slice.legal-template-comment-add with level edge). (find_touched.py was not run; the rows below were read by hand after the build.)

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template-comment.add.r.a-comment-made-in-word | part-3-templates/legal-template-comment/add.md | reads | the build serves it | t.01, t.02, t.03 |
| legal-template-comment.add.r.a-lost-answer | part-3-templates/legal-template-comment/add.md | reads | the build serves it | t.04, t.05 |
| legal-template-comment.add.r.an-empty-comment-is-not-sent | part-3-templates/legal-template-comment/add.md | reads | the build serves it | t.06 |
| legal-template-comment.add.r.comments-on-an-older-version | part-3-templates/legal-template-comment/add.md | reads | the build serves it | t.07 |
| legal-template-comment.add.r.each-comment-action-writes-its-own-line | part-3-templates/legal-template-comment/add.md | reads | the build serves it | t.08 |
| legal-template-comment.add.r.where-a-whole-template-thread-sits | part-3-templates/legal-template-comment/add.md | reads | the build serves it | t.09 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/review.ts | n/a | n/a | yes | the in-memory backend |
| fe:clavia/templates/api/word.ts | n/a | n/a | yes | the in-memory backend |
| fe:clavia/templates/page/review/CommentsPane.tsx | n/a | n/a | yes | the screen |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Word comments by the owner, a Legal Admin or an Editor come back as threads with them as author; empty ones and anyone else's are not made. | legal-template-comment.add.r.a-comment-made-in-word | fe:clavia/templates/api/review.ts "if (!words || !mayChangeRole(t, person)) continue" | yes |
| t.02 | The Word session's own return (area E) makes threads from every non-empty Word comment, with no check that the author may still change the template. | legal-template-comment.add.r.a-comment-made-in-word | fe:clavia/templates/api/word.ts ".filter((c) => c.text.trim())" | no |
| t.03 | The Word file Clavia builds takes no threads, so threads do not show in Word. | legal-template-comment.add.r.a-comment-made-in-word | fe:clavia/templates/api/word.ts "export function buildWordFile(name: string, blocks: TemplateBlock[], fields: TemplateField[], style: PlaceholderStyle" | no |
| t.04 | A lost answer is looked for once after a wait; not found, it says not sent and keeps the words; it never sends again by itself. | legal-template-comment.add.r.a-lost-answer | fe:clavia/templates/api/review.ts "throw new TemplateError('failed', notSent, 'legal-template-comment.add.r.a-lost-answer')" | yes |
| t.05 | The wait before the look is 3 seconds; the book gives no number. | legal-template-comment.add.r.a-lost-answer | fe:clavia/templates/api/review.ts "let LOOK_AGAIN_MS = 3_000" | not-in-book |
| t.06 | End spaces are dropped and an empty comment is refused with words. | legal-template-comment.add.r.an-empty-comment-is-not-sent | fe:clavia/templates/api/review.ts "if (!words) throw new TemplateError('empty', 'Write a comment first.'" | yes |
| t.07 | No Comment on selected words while an older version is on show. | legal-template-comment.add.r.comments-on-an-older-version | fe:clavia/templates/page/review/CommentsPane.tsx "const offered = !!selection?.text.trim() && can('comment') && mayReadThreads(t, viewer) && !viewing" | yes |
| t.08 | Add, reply, resolve, reopen and delete each write their own line. | legal-template-comment.add.r.each-comment-action-writes-its-own-line | fe:clavia/templates/api/review.ts "logActivity(t.id, to === 'resolved' ? 'comment-resolved' : 'comment-reopened', { threadId })" | yes |
| t.09 | Whole-template threads sit at the top of their group, newest first. | legal-template-comment.add.r.where-a-whole-template-thread-sits | fe:clavia/templates/api/review.ts "if (pa === -1 && pb === -1) return b.at.localeCompare(a.at)" | yes |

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
| d.01 | t.02 | legal-template-comment.add.r.a-comment-made-in-word | only the owner, a Legal Admin or an Editor's Word comment comes back | word.ts reclaimIntoTheDraft brings back every non-empty Word comment with no role check (review.ts addCommentsFromWord checks, but reclaim does not call it) | code-differs: the book is right and the code is short of it (a code error for area E or D, not fixed here) |
| d.02 | t.03 | legal-template-comment.add.r.a-comment-made-in-word | threads show in the Word file | the built Word file carries no threads | code-differs: the book is right and the code is short of it (a code error for area E or D, not fixed here) |
| d.03 | t.05 | legal-template-comment.add.r.a-lost-answer | names no number or case | The wait before the look is 3 seconds; the book gives no number. | missing-in-book |

## 7. Already true?
Answer: part
- The front end and the in-memory API do what the book says (claims marked yes). No backend automation and no stored object exist for this yet: `api/review.ts` is an in-memory backend on the zustand store `data/templateStore.ts`, lost on reload, and the real automation replaces it function for function later (OWNERS.md). The claims marked no are the parts the code does not yet do (section 6).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | How long to wait before the one look after a lost answer (3 seconds today). | no | t.05 |
| o.02 | Does a Word comment write a commented line in Activity, as one made in Clavia does? | no | t.02 |
