---
slice: slice.legal-template-describe-base-and-draft-edge
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: slice-writer-describe
made_at: 2026-11-30T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-29.split-describe
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Today: Describe asks the base again when the picked template is archived

## 1. The ask
Gap rows from `prd-work/gaps/gaps.json`:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting | missing-action | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting | see section 4 |

Seeds given to find_touched.py: legal-template.describe-base-and-draft. There is no backend yet: `api/chat.ts` is a canned, in-memory stand-in on the zustand store `data/templateStore.ts`. It reads the ask and file names with word lists, not a model, and the real Describe agent and its automation replace it function for function later.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting | part-3-templates/legal-template/describe-base-and-draft.md | reads | the slice builds it; the book row stays | t.01, t.02, t.03, t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | the canned Describe flow |
| fe:clavia/templates/api/chatLibrary.ts | n/a | n/a | yes | word readers, question sets, file reader |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | the Describe tests named after proofs |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Before drafting, the picked basis is looked up again; archived or deleted sends the person back to Basis. | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting | fe:clavia/templates/api/chat.ts "&& !t.deleted && t.status === 'published')" | yes |
| t.02 | A basis gone while the card is still up (its label no longer matches) is handled the same way. | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting | fe:clavia/templates/api/chat.ts "const gone = a?.replace(/ v\d+$/, '')" | yes |
| t.03 | The reply says the template is no longer available and asks Basis again, without the gone template. | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting | fe:clavia/templates/api/chat.ts "is no longer available. What should I base the new one on?" | yes |
| t.04 | Basis is read last, so the other answers are kept when Basis is asked again. | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting | fe:clavia/templates/api/chat.ts "// Basis last, so a gone basis keeps every other answer" | not-in-book |

Proof rows of these rules: proof.describe-the-basis-is-archived-or-deleted-before-the-draft (test in app). `bunx vitest run src/clavia/templates/api/chat.test.ts src/clavia/templates/api/chatGaps.test.ts` was run on 2026-11-30 while writing this slice: 2 files, 46 tests passed.

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the run state `Run.d` in api/chat.ts: it holds the basis pick id while the card is open | 0 |
| used-by | grep for the Describe functions in app/src/clavia | 0 |
| history | logActivity / makeDraft in api/chat.ts | 0 |
| timer | grep setTimeout / latency in api/chat.ts: only the canned latency | 0 |
| shared-code | chatLibrary.ts readers are shared with Upload, Extract and Edit with Chat | 0 |
| copy | grep for a second copy of the readers in app/src/clavia | 0 |

### Found
None: the run state is in memory and dies with the chat; nothing stored points at another record here.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.04 | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting | nothing on the other answers | they are kept | missing-in-book |

## 7. Already true?
Answer: part
- the front end is built and its claims agree with the book except t.04 (section 6); there is no backend.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | they are kept where the book says nothing on the other answers: owed to the backend or agent task (tasks.md) | no | t.04 |
