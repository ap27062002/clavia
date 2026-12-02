---
slice: slice.legal-template-comment-add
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

# Today: People comment on a template's words or on the whole template

## 1. The ask
Gap rows of this slice, from prd-work/gaps/gaps.json:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template-comment.add | missing-action | legal-template-comment.add | built on templates-fe in memory; no backend |

Seeds given to find_touched.py: missing-action:legal-template-comment.add (and three seed rows on legal-comment.f.request-id, which are book work, not code). (find_touched.py was not run; the rows below were read by hand after the build.)

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template-comment.add | part-3-templates/legal-template-comment/add.md | reads | the build serves it | n/a: the action row as a whole |
| legal-template-comment.add.r.a-comment-on-selected-words | part-3-templates/legal-template-comment/add.md | reads | the build serves it | t.01, t.02, t.06 |
| legal-template-comment.add.r.plus-comment-is-on-the-whole-template | part-3-templates/legal-template-comment/add.md | reads | the build serves it | n/a: the action row as a whole |
| legal-template-comment.add.r.only-those-who-may-comment | part-3-templates/legal-template-comment/add.md | reads | the build serves it | t.03 |
| legal-template-comment.add.r.writes-a-commented-line | part-3-templates/legal-template-comment/add.md | reads | the build serves it | t.04 |
| legal-template-comment.r.who-sees-the-threads-on-the-draft | part-3-templates/legal-template-comment/00-about.md | reads | the build serves it | t.05 |
| legal-template-comment.r.threads-open-first-then-in-wording-order | part-3-templates/legal-template-comment/00-about.md | reads | the build serves it | n/a: the action row as a whole |
| legal-template-comment.r.the-empty-pane-says-how-to-comment | part-3-templates/legal-template-comment/00-about.md | reads | the build serves it | t.07 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/review.ts | n/a | n/a | yes | the in-memory backend |
| fe:clavia/templates/page/review/CommentsPane.tsx | n/a | n/a | yes | the screen |
| fe:clavia/templates/who.ts | n/a | n/a | yes | who may |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | addComment makes an Open thread on the selected words or, with no quote, on the whole template. | legal-template-comment.add.r.a-comment-on-selected-words | fe:clavia/templates/api/review.ts "export async function addComment(templateId: string, text: string" | yes |
| t.02 | The author is who is signed in, never what the call says. | legal-template-comment.add.r.a-comment-on-selected-words | fe:clavia/templates/api/review.ts "authorId: store().me, at: nowIso(), replies: [], status: 'open'" | yes |
| t.03 | Only who.ts's comment roles may add: owner, Legal Admin, Editor, Commenter, not on an Archived template. | legal-template-comment.add.r.only-those-who-may-comment | fe:clavia/templates/who.ts "return mayCommentRole(t, p) && t.status !== 'archived'" | yes |
| t.04 | A new thread writes one commented Activity line with the thread id, never the words. | legal-template-comment.add.r.writes-a-commented-line | fe:clavia/templates/api/review.ts "logActivity(templateId, 'commented', { threadId: c.id })" | yes |
| t.05 | Someone who does not see the draft is given no threads. | legal-template-comment.r.who-sees-the-threads-on-the-draft | fe:clavia/templates/api/review.ts "if (!mayReadThreads(t, viewerNow())) return []" | yes |
| t.06 | After Send the screen says Comment added. | legal-template-comment.add.r.a-comment-on-selected-words | fe:clavia/templates/page/review/CommentsPane.tsx "toast('Comment added')" | yes |
| t.07 | An empty pane reads No comments yet. | legal-template-comment.r.the-empty-pane-says-how-to-comment | fe:clavia/templates/page/review/CommentsPane.tsx "<b>No comments yet</b>" | yes |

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
| o.01 | What someone who may not comment sees in the empty pane (the hint asks them to comment). | no | t.07 |
