---
slice: slice.legal-template-describe-use-the-question-sets-edge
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

# Today: Saying for us never sets the hosting region to the United States

## 1. The ask
Gap rows from `prd-work/gaps/gaps.json`:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.describe-use-the-question-sets.r.us-is-not-the-united-states | missing-action | legal-template.describe-use-the-question-sets.r.us-is-not-the-united-states | see section 4 |

Seeds given to find_touched.py: legal-template.describe-use-the-question-sets. There is no backend yet: `api/chat.ts` is a canned, in-memory stand-in on the zustand store `data/templateStore.ts`. It reads the ask and file names with word lists, not a model, and the real Describe agent and its automation replace it function for function later.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.describe-use-the-question-sets.r.us-is-not-the-united-states | part-3-templates/legal-template/describe-use-the-question-sets.md | reads | the slice builds it; the book row stays | t.01, t.02, t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | the canned Describe flow |
| fe:clavia/templates/api/chatLibrary.ts | n/a | n/a | yes | word readers, question sets, file reader |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | the Describe tests named after proofs |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The hosting region reads The United States only from "united states", "america", "usa" or U.S./US, after taking out the lower-case word "us". | legal-template.describe-use-the-question-sets.r.us-is-not-the-united-states | fe:clavia/templates/api/chatLibrary.ts "/\bU\.?S\.?\b/.test(words.replace(/\bus\b/g, ''))" | yes |
| t.02 | The jurisdiction reader never takes "us" as the United States either. | legal-template.describe-use-the-question-sets.r.us-is-not-the-united-states | fe:clavia/templates/api/chatLibrary.ts ""us" in "for us" is never the United States" | yes |
| t.03 | An upper-case "US" in "for US" still reads as The United States. | legal-template.describe-use-the-question-sets.r.us-is-not-the-united-states | fe:clavia/templates/api/chatLibrary.ts "/\bU\.?S\.?\b/.test(words.replace(/\bus\b/g, ''))" | no |

Proof rows of these rules: proof.describe-a-dpa-for-us-sets-processor-and-not-the-united-states (test in app). `bunx vitest run src/clavia/templates/api/chat.test.ts src/clavia/templates/api/chatGaps.test.ts` was run on 2026-11-30 while writing this slice: 2 files, 46 tests passed.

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
| d.01 | t.03 | legal-template.describe-use-the-question-sets.r.us-is-not-the-united-states | never from the word "us" | "for US" in capitals reads as the United States | wrong-fact |

## 7. Already true?
Answer: part
- the front end is built and its claims agree with the book except t.03 (section 6); there is no backend.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | "for US" in capitals reads as the United States where the book says never from the word "us": owed to the backend or agent task (tasks.md) | no | t.03 |
