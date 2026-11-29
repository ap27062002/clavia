---
slice: slice.legal-template-describe-run-the-steps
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

# Today: Describe runs its six steps and works out its case

## 1. The ask
Gap rows from `prd-work/gaps/gaps.json`:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.describe-run-the-steps | missing-action | legal-template.describe-run-the-steps | see section 4 |

Seeds given to find_touched.py: legal-template.describe-run-the-steps. There is no backend yet: `api/chat.ts` is a canned, in-memory stand-in on the zustand store `data/templateStore.ts`. It reads the ask and file names with word lists, not a model, and the real Describe agent and its automation replace it function for function later.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.describe-run-the-steps.r.runs-all-six-steps | part-3-templates/legal-template/describe-run-the-steps.md | reads | the slice builds it; the book row stays | t.04 |
| legal-template.describe-run-the-steps.r.the-working-steps-of-describe | part-3-templates/legal-template/describe-run-the-steps.md | reads | the slice builds it; the book row stays | t.01, t.02 |
| legal-template.describe-run-the-steps.r.case-known-type-we-dont-have | part-3-templates/legal-template/describe-run-the-steps.md | reads | the slice builds it; the book row stays | t.03, t.06 |
| legal-template.describe-run-the-steps.r.case-unfamiliar-type | part-3-templates/legal-template/describe-run-the-steps.md | reads | the slice builds it; the book row stays | t.05 |
| legal-template.describe-run-the-steps.r.case-new-business-line | part-3-templates/legal-template/describe-run-the-steps.md | reads | the slice builds it; the book row stays | n/a: no claim of its own |
| legal-template.describe-run-the-steps.r.case-precedent-plus-changes | part-3-templates/legal-template/describe-run-the-steps.md | reads | the slice builds it; the book row stays | n/a: no claim of its own |
| legal-template.describe-run-the-steps.r.case-other-sides-form | part-3-templates/legal-template/describe-run-the-steps.md | reads | the slice builds it; the book row stays | t.07 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | the canned Describe flow |
| fe:clavia/templates/api/chatLibrary.ts | n/a | n/a | yes | word readers, question sets, file reader |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | the Describe tests named after proofs |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The first working step is "Read what you asked for". | legal-template.describe-run-the-steps.r.the-working-steps-of-describe | fe:clavia/templates/api/chat.ts "const steps = [step('think', 'Read what you asked for')]" | yes |
| t.02 | Then "Looked through your templates", signed contracts, market samples and the plan. | legal-template.describe-run-the-steps.r.the-working-steps-of-describe | fe:clavia/templates/api/chat.ts "steps.push(step('web', 'Read 3 market samples'" | yes |
| t.03 | The number of signed contracts read is a fixed 12, not the newest the person may open. | legal-template.describe-run-the-steps.r.case-known-type-we-dont-have | fe:clavia/templates/api/chat.ts "const signed = 12" | no |
| t.04 | Draft and check steps end the run; the check always says nothing to fix. | legal-template.describe-run-the-steps.r.runs-all-six-steps | fe:clavia/templates/api/chat.ts "steps.push(step('think', 'Checked the draft', 'nothing to fix'))" | no |
| t.05 | An unfamiliar kind is confirmed with Is that what you mean? before the plan. | legal-template.describe-run-the-steps.r.case-unfamiliar-type | fe:clavia/templates/api/chat.ts "it sets out what one side does for the other, what it is paid" | yes |
| t.06 | Case 1 asks only the type's question set; who will use it and the language are not asked. | legal-template.describe-run-the-steps.r.case-known-type-we-dont-have | fe:clavia/templates/api/chatLibrary.ts "export const QUESTION_SETS: Partial<Record<ContractType, Position[]>> = {" | no |
| t.07 | Cases 3 (new business line), 7 (precedent plus changes) and 8 (the other side's form) have no handling in Describe: they run as an ordinary Describe. Their-paper is read only in Extract. | legal-template.describe-run-the-steps.r.case-other-sides-form | fe:clavia/templates/api/chatLibrary.ts "else if (mode === 'extract' && /their paper\|supplier paper\|vendor form\|procurement\|their form/i.test(words)) r.out = 'their-paper'" | no |

Proof rows of these rules: proof.describe-a-mutual-nda-from-the-create-page (test in app); proof.describe-a-consulting-agreement-is-filed-under-other (test in app); proof.describe-basis-from-two-published-ndas (test in app); proof.describe-managed-services-asks-how-the-new-line-differs (no test yet); proof.describe-their-procurement-form-made-ours-flags-their-clauses (no test yet); proof.describe-a-consultancy-version-asks-about-the-clash-with-clause-7 (no test yet); proof.describe-reads-the-twenty-newest-signed-ndas-ana-may-open (no test yet). `bunx vitest run src/clavia/templates/api/chat.test.ts src/clavia/templates/api/chatGaps.test.ts` was run on 2026-11-30 while writing this slice: 2 files, 46 tests passed.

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
| d.01 | t.03 | legal-template.describe-run-the-steps.r.case-known-type-we-dont-have | reads the signed contracts the person may open | a fixed "Read 12 signed" step | wrong-fact |
| d.02 | t.04 | legal-template.describe-run-the-steps.r.runs-all-six-steps | check the draft | a canned check that always passes | wrong-fact |
| d.03 | t.06 | legal-template.describe-run-the-steps.r.case-known-type-we-dont-have | find out who uses it, our side, law, language and positions | only the question set | wrong-fact |
| d.04 | t.07 | legal-template.describe-run-the-steps.r.case-new-business-line; legal-template.describe-run-the-steps.r.case-precedent-plus-changes; legal-template.describe-run-the-steps.r.case-other-sides-form | each case asks its own first questions | not built | wrong-fact |

## 7. Already true?
Answer: part
- the front end is built and its claims agree with the book except t.03, t.04, t.06, t.07 (section 6); there is no backend.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | a fixed "Read 12 signed" step where the book says reads the signed contracts the person may open: owed to the backend or agent task (tasks.md) | no | t.03 |
| o.02 | a canned check that always passes where the book says check the draft: owed to the backend or agent task (tasks.md) | no | t.04 |
| o.03 | only the question set where the book says find out who uses it, our side, law, language and positions: owed to the backend or agent task (tasks.md) | no | t.06 |
| o.04 | not built where the book says each case asks its own first questions: owed to the backend or agent task (tasks.md) | no | t.07 |
