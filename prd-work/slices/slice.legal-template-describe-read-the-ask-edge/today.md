---
slice: slice.legal-template-describe-read-the-ask-edge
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

# Today: For a new jurisdiction, Describe offers the closest template as base

## 1. The ask
Gap rows from `prd-work/gaps/gaps.json`:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.describe-read-the-ask.r.the-basis-card-for-another-jurisdiction | missing-action | legal-template.describe-read-the-ask.r.the-basis-card-for-another-jurisdiction | see section 4 |

Seeds given to find_touched.py: legal-template.describe-read-the-ask. There is no backend yet: `api/chat.ts` is a canned, in-memory stand-in on the zustand store `data/templateStore.ts`. It reads the ask and file names with word lists, not a model, and the real Describe agent and its automation replace it function for function later.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.describe-read-the-ask.r.the-basis-card-for-another-jurisdiction | part-3-templates/legal-template/describe-read-the-ask.md | reads | the slice builds it; the book row stays | t.01, t.02, t.03, t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | the canned Describe flow |
| fe:clavia/templates/api/chatLibrary.ts | n/a | n/a | yes | word readers, question sets, file reader |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | the Describe tests named after proofs |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A new jurisdiction is one the ask names that no published template of the type has. | legal-template.describe-read-the-ask.r.the-basis-card-for-another-jurisdiction | fe:clavia/templates/api/chat.ts "d.newJurisdiction = !!j && published.length > 0" | yes |
| t.02 | The Base it on card then lists every published template of the type, not at most two, with no Market standard and no Both. | legal-template.describe-read-the-ask.r.the-basis-card-for-another-jurisdiction | fe:clavia/templates/api/chat.ts "options: published.map((p, i) =>" | yes |
| t.03 | The Recommended row is always the first published template, with a fixed reason line, not one chosen as closest. | legal-template.describe-read-the-ask.r.the-basis-card-for-another-jurisdiction | fe:clavia/templates/api/chat.ts "closest in style and in how liability is written." | no |
| t.04 | A "Read the law of <country>" step is shown; no law-based positions or clarifying questions are added: the questions are the type's question set. | legal-template.describe-read-the-ask.r.the-basis-card-for-another-jurisdiction | fe:clavia/templates/api/chat.ts "Read the law of ${d.jurisdiction}" | no |
| t.05 | Every other Describe keeps the Basis card of at most two, Market standard and Both. | legal-template.describe-base-and-draft.r.basis-options | fe:clavia/templates/api/chat.ts "Both: ours where we have it, market standard for the rest" | yes |

Proof rows of these rules: proof.describe-an-msa-for-germany-compares-ours-and-asks-the-base (no test yet). `bunx vitest run src/clavia/templates/api/chat.test.ts src/clavia/templates/api/chatGaps.test.ts` was run on 2026-11-30 while writing this slice: 2 files, 46 tests passed.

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
| d.01 | t.03 | legal-template.describe-read-the-ask.r.the-basis-card-for-another-jurisdiction | the closest one Recommended, with its reason | the newest published one Recommended, with a fixed reason | wrong-fact |
| d.02 | t.04 | legal-template.describe-read-the-ask.r.the-basis-card-for-another-jurisdiction | go through the new law, suggest positions and ask clarifying questions | a step name only (canned) | wrong-fact |

## 7. Already true?
Answer: part
- the front end is built and its claims agree with the book except t.03, t.04 (section 6); there is no backend.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | the newest published one Recommended, with a fixed reason where the book says the closest one Recommended, with its reason: owed to the backend or agent task (tasks.md) | no | t.03 |
| o.02 | a step name only (canned) where the book says go through the new law, suggest positions and ask clarifying questions: owed to the backend or agent task (tasks.md) | no | t.04 |
