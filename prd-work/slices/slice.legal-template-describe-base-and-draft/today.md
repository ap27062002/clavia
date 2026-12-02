---
slice: slice.legal-template-describe-base-and-draft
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

# Today: Describe chooses the basis and drafts the template

## 1. The ask
Gap rows from `prd-work/gaps/gaps.json`:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.describe-base-and-draft | missing-action | legal-template.describe-base-and-draft | see section 4 |

Seeds given to find_touched.py: legal-template.describe-base-and-draft. There is no backend yet: `api/chat.ts` is a canned, in-memory stand-in on the zustand store `data/templateStore.ts`. It reads the ask and file names with word lists, not a model, and the real Describe agent and its automation replace it function for function later.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.describe-base-and-draft.r.only-published-templates-are-a-basis | part-3-templates/legal-template/describe-base-and-draft.md | reads | the slice builds it; the book row stays | t.01 |
| legal-template.describe-base-and-draft.r.basis-options | part-3-templates/legal-template/describe-base-and-draft.md | reads | the slice builds it; the book row stays | t.02, t.09 |
| legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording | part-3-templates/legal-template/describe-base-and-draft.md | reads | the slice builds it; the book row stays | t.03 |
| legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance | part-3-templates/legal-template/describe-base-and-draft.md | reads | the slice builds it; the book row stays | t.04 |
| legal-template.describe-base-and-draft.r.sections-follow-the-type-or-the-basis | part-3-templates/legal-template/describe-base-and-draft.md | reads | the slice builds it; the book row stays | t.05 |
| legal-template.describe-base-and-draft.r.answers-are-written-in-and-skips-are-fields | part-3-templates/legal-template/describe-base-and-draft.md | reads | the slice builds it; the book row stays | t.06 |
| legal-template.describe-base-and-draft.r.group-a-values-are-fields | part-3-templates/legal-template/describe-base-and-draft.md | reads | the slice builds it; the book row stays | n/a: no claim of its own |
| legal-template.describe-base-and-draft.r.group-b-is-written-in-or-a-field | part-3-templates/legal-template/describe-base-and-draft.md | reads | the slice builds it; the book row stays | t.07 |
| legal-template.describe-base-and-draft.r.a-named-counterparty-stays-a-field | part-3-templates/legal-template/describe-base-and-draft.md | reads | the slice builds it; the book row stays | t.08 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | the canned Describe flow |
| fe:clavia/templates/api/chatLibrary.ts | n/a | n/a | yes | word readers, question sets, file reader |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | the Describe tests named after proofs |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Only published, not deleted templates of the same type are a basis. | legal-template.describe-base-and-draft.r.only-published-templates-are-a-basis | fe:clavia/templates/api/chat.ts "t.status === 'published' && t.type === type" | yes |
| t.02 | The Basis card lists at most two published templates, newest first, then Market standard and Both. | legal-template.describe-base-and-draft.r.basis-options | fe:clavia/templates/api/chat.ts "{ label: 'Market standard' }" | yes |
| t.03 | A picked basis copies the wording in use (the last published version) into the draft; the original is untouched. | legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording | fe:clavia/templates/api/chat.ts "const inUse = wordingInUse(basis)!" | yes |
| t.04 | With no published template of the type there is no Basis card; Stance is asked and the reply says market standard. | legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance | fe:clavia/templates/api/chat.ts "'Based on market standard.'" | yes |
| t.05 | Sections come from the type's library, or the basis's own blocks. | legal-template.describe-base-and-draft.r.sections-follow-the-type-or-the-basis | fe:clavia/templates/api/chat.ts "d.sections = lib.sections" | yes |
| t.06 | A skipped question or Leave it as a field stays a field, and the reply names it. | legal-template.describe-base-and-draft.r.answers-are-written-in-and-skips-are-fields | fe:clavia/templates/api/chat.ts "else d.skipped.push(p.key)" | yes |
| t.07 | Group B values given are written in and named in the reply. | legal-template.describe-base-and-draft.r.group-b-is-written-in-or-a-field | fe:clavia/templates/api/chat.ts ".filter(([k]) => lib.fields[k]?.group === 'B')" | yes |
| t.08 | A counterparty named in the ask stays a field and the reply says so. | legal-template.describe-base-and-draft.r.a-named-counterparty-stays-a-field | fe:clavia/templates/api/chat.ts "is left as a field, since it changes from deal to deal." | yes |
| t.09 | Both drafts the market-standard wording and only names the company template in a step and the reply; it does not take the company's wording where it has it. | legal-template.describe-base-and-draft.r.basis-options | fe:clavia/templates/api/chat.ts "if (d.basisPick === 'both') void 0" | no |

Proof rows of these rules: proof.describe-a-mutual-nda-from-the-create-page (test in app); proof.describe-points-the-ask-already-answers-are-not-asked (no test yet); proof.describe-an-nda-with-northwind-keeps-the-deal-values-as-fields (no test yet); proof.describe-basis-from-two-published-ndas (test in app); proof.describe-an-agreement-takes-the-msa-set-and-value-questions-have-a-basis (no test yet). `bunx vitest run src/clavia/templates/api/chat.test.ts src/clavia/templates/api/chatGaps.test.ts` was run on 2026-11-30 while writing this slice: 2 files, 46 tests passed.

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
| d.01 | t.09 | legal-template.describe-base-and-draft.r.basis-options | Both: ours where we have it, market standard for the rest | market standard wording, the company template named only | wrong-fact |

## 7. Already true?
Answer: part
- the front end is built and its claims agree with the book except t.09 (section 6); there is no backend.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | market standard wording, the company template named only where the book says Both: ours where we have it, market standard for the rest: owed to the backend or agent task (tasks.md) | no | t.09 |
