---
slice: slice.legal-template-describe-ask-the-questions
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

# Today: Describe asks the questions a described template needs

## 1. The ask
Gap rows from `prd-work/gaps/gaps.json`:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.describe-ask-the-questions | missing-action | legal-template.describe-ask-the-questions | see section 4 |

Seeds given to find_touched.py: legal-template.describe-ask-the-questions. There is no backend yet: `api/chat.ts` is a canned, in-memory stand-in on the zustand store `data/templateStore.ts`. It reads the ask and file names with word lists, not a model, and the real Describe agent and its automation replace it function for function later.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.describe-ask-the-questions.r.the-questions-are-the-to-decide-items | part-3-templates/legal-template/describe-ask-the-questions.md | reads | the slice builds it; the book row stays | t.01 |
| legal-template.describe-ask-the-questions.r.only-positions-set-once-are-asked | part-3-templates/legal-template/describe-ask-the-questions.md | reads | the slice builds it; the book row stays | t.02 |
| legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most | part-3-templates/legal-template/describe-ask-the-questions.md | reads | the slice builds it; the book row stays | t.03 |
| legal-template.describe-ask-the-questions.r.direction-questions-must-be-answered | part-3-templates/legal-template/describe-ask-the-questions.md | reads | the slice builds it; the book row stays | t.04, t.07 |
| legal-template.describe-ask-the-questions.r.a-value-question-offers-recommended-alternatives-and-a-field | part-3-templates/legal-template/describe-ask-the-questions.md | reads | the slice builds it; the book row stays | t.05 |
| legal-template.describe-ask-the-questions.r.the-plan-comes-before-the-first-question | part-3-templates/legal-template/describe-ask-the-questions.md | reads | the slice builds it; the book row stays | t.06 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | the canned Describe flow |
| fe:clavia/templates/api/chatLibrary.ts | n/a | n/a | yes | word readers, question sets, file reader |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | the Describe tests named after proofs |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The plan message lists the card's questions under To decide. | legal-template.describe-ask-the-questions.r.the-questions-are-the-to-decide-items | fe:clavia/templates/api/chat.ts "'**To decide (asked next)**'," | yes |
| t.02 | The question sets hold only positions (law, period, cap, hosting…), never deal values. | legal-template.describe-ask-the-questions.r.only-positions-set-once-are-asked | fe:clavia/templates/api/chatLibrary.ts "export const QUESTION_SETS: Partial<Record<ContractType, Position[]>> = {" | yes |
| t.03 | At most four questions, Basis or Stance counted; the rest are dropped, with no second round. | legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most | fe:clavia/templates/api/chat.ts ".slice(0, 4 - qs.length)" | no |
| t.04 | A needed (direction or role) question left empty refuses the card. | legal-template.describe-ask-the-questions.r.direction-questions-must-be-answered | fe:clavia/templates/api/chat.ts "I need this one before I can draft it." | yes |
| t.05 | A value question offers Leave it as a field, and its basis line is written above the card. | legal-template.describe-ask-the-questions.r.a-value-question-offers-recommended-alternatives-and-a-field | fe:clavia/templates/api/chatLibrary.ts "const FIELD = { label: 'Leave it as a field', writes: null }" | yes |
| t.06 | The plan and the card come in one turn, the plan text first. | legal-template.describe-ask-the-questions.r.the-plan-comes-before-the-first-question | fe:clavia/templates/api/chat.ts "${said}${plan.join(" | yes |
| t.07 | Needed questions are put first. | legal-template.describe-ask-the-questions.r.direction-questions-must-be-answered | fe:clavia/templates/api/chat.ts "qs.sort((a, b) => Number(!!b.needed) - Number(!!a.needed))" | yes |

Proof rows of these rules: proof.describe-a-mutual-nda-from-the-create-page (test in app); proof.describe-an-nda-with-northwind-keeps-the-deal-values-as-fields (no test yet); proof.describe-who-shares-must-be-answered-and-makes-a-one-way-nda (test in app); proof.describe-a-dpa-for-us-sets-processor-and-not-the-united-states (test in app); proof.describe-an-agreement-takes-the-msa-set-and-value-questions-have-a-basis (no test yet). `bunx vitest run src/clavia/templates/api/chat.test.ts src/clavia/templates/api/chatGaps.test.ts` was run on 2026-11-30 while writing this slice: 2 files, 46 tests passed.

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
| d.01 | t.03 | legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most | if more are needed it asks another round | positions past the fourth are never asked | wrong-fact |

## 7. Already true?
Answer: part
- the front end is built and its claims agree with the book except t.03 (section 6); there is no backend.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | positions past the fourth are never asked where the book says if more are needed it asks another round: owed to the backend or agent task (tasks.md) | no | t.03 |
