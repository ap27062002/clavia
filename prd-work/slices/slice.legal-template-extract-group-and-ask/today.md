---
slice: slice.legal-template-extract-group-and-ask
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: slice-writer agent (Opus 5.5, templates-next-step)
made_at: 2026-11-30T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-29.split-extract
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Today: Extract groups the contracts and asks which wording to keep

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.extract-group-and-ask | missing-action | legal-template.extract-group-and-ask | (gap row, written before the build) no grouping card, no wording question |

Seeds given to find_touched.py: legal-template.extract-group-and-ask.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.extract-group-and-ask.r.the-grouping-card-is-always-shown | part-3-templates/legal-template/extract-group-and-ask.md | reads | the card first, even for one | t.01 |
| legal-template.extract-group-and-ask.r.same-four-make-one-template | same | reads | the grouping key | t.02 |
| legal-template.extract-group-and-ask.r.the-plan-counts-contracts-per-section | same | reads | the plan message | t.03 |
| legal-template.extract-group-and-ask.r.the-wording-question | same | reads | when the question is asked | t.04, t.05 |
| legal-template.extract-group-and-ask.r.the-wording-options-show-wording-and-basis | same | reads | the options | t.06 |
| legal-template.extract-group-and-ask.r.skipped-is-majority-and-a-tie-is-the-newest | same | reads | skip and tie | t.07, t.08 |
| legal-template.extract-group-and-ask.r.something-else-is-followed-or-asked-once | same | reads | Something else | t.09 |
| legal-template.extract-group-and-ask.r.a-blanks-row-shows-the-first-contracts-value | same | reads | the blanks card | t.10 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | groupItems, groupingCard, nextGroupStep, groupQuestionAnswer |
| fe:clavia/templates/api/chatLibrary.ts | n/a | n/a | yes | blanksFor |
| fe:clavia/templates/chat/GroupingCard.tsx | n/a | n/a | yes | the grouping card |
| fe:clavia/templates/chat/QuestionCard.tsx | n/a | n/a | yes (skimmed) | the wording question card |
| fe:clavia/templates/chat/BlanksCard.tsx | n/a | n/a | yes | the blanks card, +N with "Also" on hover |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | proof.extract-msas-skip-builds-what-most-agreed |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Extract always shows the grouping card first, one contract or many; nothing is built until Build these. | legal-template.extract-group-and-ask.r.the-grouping-card-is-always-shown | fe:clavia/templates/api/chat.ts "text: 'I build nothing until you check this. Bring back anything I left out that you want used.'" | yes |
| t.02 | Contracts are grouped by type, language and jurisdiction only; side is not compared. | legal-template.extract-group-and-ask.r.same-four-make-one-template | fe:clavia/templates/api/chat.ts "g.type === i.type && g.language === i.language && g.jurisdiction === i.jurisdiction" | no |
| t.03 | The plan message is canned: "Kept from your signed contracts" with counts made from the number of contracts, not read from them; no "+ Add" for a section in none of them, and no shape cards. | legal-template.extract-group-and-ask.r.the-plan-counts-contracts-per-section | fe:clavia/templates/api/chat.ts "'**Kept from your signed contracts**'," | no |
| t.04 | With more than one contract in a template and no note settling it, Extract asks "Where the signed versions differ, which wording should <template> keep?". | legal-template.extract-group-and-ask.r.the-wording-question | fe:clavia/templates/api/chat.ts "question: `Where the signed versions differ, which wording should ${g.name} keep?`," | yes |
| t.05 | A note naming recent, newest, most agreed or majority skips the question. | legal-template.extract-group-and-ask.r.the-wording-question | fe:clavia/templates/api/chat.ts "!(flow === 'extract' && /recent|newest|most agreed|majority/i.test(r.note))" | yes |
| t.06 | The options are What most of them agreed (Recommended), The most recently signed, Market standard, as labels only; the wording and basis per option are not on the options (one basis line is in the plan text), and there is one question per template, not one row per difference. | legal-template.extract-group-and-ask.r.the-wording-options-show-wording-and-basis | fe:clavia/templates/api/chat.ts "options: [{ label: 'What most of them agreed', recommended: true }, { label: 'The most recently signed' }, { label: 'Market standard' }]," | no |
| t.07 | Skipped keeps what most agreed. | legal-template.extract-group-and-ask.r.skipped-is-majority-and-a-tie-is-the-newest | fe:clavia/templates/api/chat.ts "else if (kind === 'wording') g.wording = a ?? (flow === 'upload' ? 'What most of them say' : 'What most of them agreed')" | yes |
| t.08 | A tie is never found and never said: there is no tie logic. | legal-template.extract-group-and-ask.r.skipped-is-majority-and-a-tie-is-the-newest | fe:clavia/templates/api/chat.ts "else if (kind === 'wording') g.wording = a ??" | no |
| t.09 | Something else is stored as the wording rule word for word; there is no "the Northwind one" match and no asking once more. | legal-template.extract-group-and-ask.r.something-else-is-followed-or-asked-once | fe:clavia/templates/api/chat.ts "const how = g.wording && g.wording !== 'What most of them agreed' ? g.wording.toLowerCase() : 'what most of them agreed'" | no |
| t.10 | The blanks card shows one group per template; each row the first contract's value, and +N with "Also <values>" on hover. | legal-template.extract-group-and-ask.r.a-blanks-row-shows-the-first-contracts-value | fe:clavia/templates/chat/BlanksCard.tsx "<span className=\"tb-n\" title={`Also ${r.more.join(', ')}`}>" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | none stored | 0 |
| used-by | nextGroupStep is shared with Upload | 0 |
| history | none | 0 |
| timer | none | 0 |
| shared-code | groupItems, nextGroupStep, blanksFor shared with Upload | 0 |
| copy | none | 0 |

### Found
None: the run is in memory and stores no link.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | legal-template.extract-group-and-ask.r.same-four-make-one-template | type, language, jurisdiction and side | side not compared | wrong-fact |
| d.02 | t.03 | legal-template.extract-group-and-ask.r.the-plan-counts-contracts-per-section | counts per section from the contracts, + Add, shape cards | canned counts, no + Add, no shape cards | wrong-fact |
| d.03 | t.06 | legal-template.extract-group-and-ask.r.the-wording-options-show-wording-and-basis | each option shows its wording and basis; one row per difference | labels only; one question per template | wrong-fact |
| d.04 | t.08 | legal-template.extract-group-and-ask.r.skipped-is-majority-and-a-tie-is-the-newest | a tie keeps the most recently signed and says so | no tie | wrong-fact |
| d.05 | t.09 | legal-template.extract-group-and-ask.r.something-else-is-followed-or-asked-once | followed where it can, else asked once more | taken word for word | wrong-fact |

## 7. Already true?
Answer: part
- Built: the grouping card always first, the wording question and when it is asked, skip keeps what most agreed, the blanks card (t.01, t.04, t.05, t.07, t.10). Different: t.02, t.03, t.06, t.08, t.09.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Add side to the grouping key. | no | t.02 |
| o.02 | Ties, Something else and the per-option basis need the real comparison of the contracts (the agent). | no | t.06, t.08, t.09 |
