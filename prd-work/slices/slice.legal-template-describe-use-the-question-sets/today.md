---
slice: slice.legal-template-describe-use-the-question-sets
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

# Today: Describe uses its question sets, and what their answers set

## 1. The ask
Gap rows from `prd-work/gaps/gaps.json`:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.describe-use-the-question-sets | missing-action | legal-template.describe-use-the-question-sets | see section 4 |

Seeds given to find_touched.py: legal-template.describe-use-the-question-sets. There is no backend yet: `api/chat.ts` is a canned, in-memory stand-in on the zustand store `data/templateStore.ts`. It reads the ask and file names with word lists, not a model, and the real Describe agent and its automation replace it function for function later.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.describe-use-the-question-sets.r.an-answered-point-is-not-asked | part-3-templates/legal-template/describe-use-the-question-sets.md | reads | the slice builds it; the book row stays | t.01 |
| legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples | part-3-templates/legal-template/describe-use-the-question-sets.md | reads | the slice builds it; the book row stays | t.02 |
| legal-template.describe-use-the-question-sets.r.only-we-or-they-share-makes-a-one-way-nda | part-3-templates/legal-template/describe-use-the-question-sets.md | reads | the slice builds it; the book row stays | t.03, t.04 |
| legal-template.describe-use-the-question-sets.r.our-dpa-role-sets-processor-and-controller | part-3-templates/legal-template/describe-use-the-question-sets.md | reads | the slice builds it; the book row stays | t.05 |
| legal-template.describe-use-the-question-sets.r.the-delivery-answer-is-written-in | part-3-templates/legal-template/describe-use-the-question-sets.md | reads | the slice builds it; the book row stays | t.06 |
| legal-template.describe-use-the-question-sets.r.an-agreement-with-no-clearer-kind-is-an-msa | part-3-templates/legal-template/describe-use-the-question-sets.md | reads | the slice builds it; the book row stays | t.07 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | the canned Describe flow |
| fe:clavia/templates/api/chatLibrary.ts | n/a | n/a | yes | word readers, question sets, file reader |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | the Describe tests named after proofs |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A point the ask already answers (mutual, the law, the period, hosting, the cap) is not asked and its answer is written in. | legal-template.describe-use-the-question-sets.r.an-answered-point-is-not-asked | fe:clavia/templates/api/chat.ts "if (p.id === 'who-shares') return !/mutual\|both sides\|each party/i.test(text)" | yes |
| t.02 | The question sets are used as a fixed list per type. | legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples | fe:clavia/templates/api/chatLibrary.ts "export const QUESTION_SETS: Partial<Record<ContractType, Position[]>> = {" | no |
| t.03 | Only we do or Only they do makes the type One-way NDA. | legal-template.describe-use-the-question-sets.r.only-we-or-they-share-makes-a-one-way-nda | fe:clavia/templates/api/chat.ts "if (d.direction !== 'both') d.type = 'one_way_nda'" | yes |
| t.04 | Only they do also swaps the discloser in the wording. | legal-template.describe-use-the-question-sets.r.only-we-or-they-share-makes-a-one-way-nda | fe:clavia/templates/api/chat.ts "between {{counterparty}}, the Discloser, and us, the Recipient" | yes |
| t.05 | The DPA role answer writes the Processor and Controller line. | legal-template.describe-use-the-question-sets.r.our-dpa-role-sets-processor-and-controller | fe:clavia/templates/api/chatLibrary.ts "writes: 'We are the Processor and {{counterparty}} is the Controller.'" | yes |
| t.06 | The Delivery answer is written into the notice's delivery line. | legal-template.describe-use-the-question-sets.r.the-delivery-answer-is-written-in | fe:clavia/templates/api/chatLibrary.ts "This notice is sent {{delivery}}." | yes |
| t.07 | "agreement" alone reads as MSA. | legal-template.describe-use-the-question-sets.r.an-agreement-with-no-clearer-kind-is-an-msa | fe:clavia/templates/api/chatLibrary.ts "[/\bmsa\b\|master services\|services agreement\|\bagreement\b/i, 'msa']," | yes |

Proof rows of these rules: proof.describe-points-the-ask-already-answers-are-not-asked (no test yet); proof.describe-who-shares-must-be-answered-and-makes-a-one-way-nda (test in app); proof.describe-a-dpa-for-us-sets-processor-and-not-the-united-states (test in app); proof.describe-an-agreement-takes-the-msa-set-and-value-questions-have-a-basis (no test yet); proof.describe-the-delivery-answer-is-written-into-the-notice (no test yet). `bunx vitest run src/clavia/templates/api/chat.test.ts src/clavia/templates/api/chatGaps.test.ts` was run on 2026-11-30 while writing this slice: 2 files, 46 tests passed.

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
| d.01 | t.02 | legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples | worked examples given to Clavia, never a fixed list | a fixed list per type (canned stand-in) | wrong-fact |

## 7. Already true?
Answer: part
- the front end is built and its claims agree with the book except t.02 (section 6); there is no backend.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | a fixed list per type (canned stand-in) where the book says worked examples given to Clavia, never a fixed list: owed to the backend or agent task (tasks.md) | no | t.02 |
