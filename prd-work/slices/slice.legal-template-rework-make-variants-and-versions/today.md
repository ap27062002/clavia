---
slice: slice.legal-template-rework-make-variants-and-versions
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: slice-writer-editchat (Opus 5.5 sub-agent)
made_at: 2026-11-30T01:15:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-29.split-rework-with-chat
---

# Today: Clavia reworks a kept template into variants, countries or languages

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

There is no backend: every function below is the in-memory API on the browser store (fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store"). The real automations and the Edit with Chat / Rework agent replace it function for function later. Unit tests in `app/src/clavia/templates/api/chat.test.ts` and `app/src/clavia/templates/api/chatGaps.test.ts` were run on 2026-11-30 (`bunx vitest run`, 46 passed); they test the in-memory API, not the proof rows on QA.

## 1. The ask
Gap rows from `prd-work/gaps/gaps.json` for this slice (book page `prd/part-3-templates/legal-template/rework-make-variants-and-versions.md`).

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.rework-make-variants-and-versions | missing-action | legal-template.rework-make-variants-and-versions | cases 16 and 18 built (shared with start-reworking); 14 partly; 15 and 17 not |

Seeds given to find_touched.py: n/a: written after the build; the rows are the page's rules, legal-template.rework-make-variants-and-versions.r.case-split-into-variants, legal-template.rework-make-variants-and-versions.r.case-companion-document, legal-template.rework-make-variants-and-versions.r.case-another-jurisdiction and the rest of the page.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.rework-make-variants-and-versions.r.case-split-into-variants | part-3-templates/legal-template/rework-make-variants-and-versions.md | reads | the build implements it | t.04 |
| legal-template.rework-make-variants-and-versions.r.case-companion-document | part-3-templates/legal-template/rework-make-variants-and-versions.md | reads | the build implements it | t.05 |
| legal-template.rework-make-variants-and-versions.r.case-another-jurisdiction | part-3-templates/legal-template/rework-make-variants-and-versions.md | reads | the build implements it | t.01 |
| legal-template.rework-make-variants-and-versions.r.case-plain-english | part-3-templates/legal-template/rework-make-variants-and-versions.md | reads | the build implements it | n/a: see section 4 |
| legal-template.rework-make-variants-and-versions.r.case-translation | part-3-templates/legal-template/rework-make-variants-and-versions.md | reads | the build implements it | t.02, t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/OWNERS.md | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | templates-fe branch, read 2026-11-30 |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Another jurisdiction asks new or change, then changes governing law and Jurisdiction or makes a new draft. | legal-template.rework-make-variants-and-versions.r.case-another-jurisdiction | fe:clavia/templates/api/chat.ts "question: `Make a new template for ${place}, or change this one?`" | yes |
| t.02 | A translation or bilingual version asks new or change and which language wins. | legal-template.rework-make-variants-and-versions.r.case-translation | fe:clavia/templates/api/chat.ts "question: `A new template in ${l}, or change this one?`" | yes |
| t.03 | The translation text is canned. | legal-template.rework-make-variants-and-versions.r.case-translation | fe:clavia/templates/api/chat.ts "// CANNED translation: the real agent translates; here each paragraph is marked as the translated text" | no |
| t.04 | "variant for X" makes the variant draft at once, without asking what drives the split. | legal-template.rework-make-variants-and-versions.r.case-split-into-variants | fe:clavia/templates/api/chat.ts "const v = makeDraft(r ?? newRun('edit', uid('tpl-chat'), said, [])," | no |
| t.05 | No path for a companion document or a plain-English rewrite. | legal-template.rework-make-variants-and-versions.r.case-companion-document | fe:clavia/templates/api/chat.ts "const SCOPE = /" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | template fields chatId, editorFile.openedBy, versions[] in data/templates.ts | 1 |
| used-by | grep startEditingWithChat / startReworkingWithChat / sendInTemplateChat in app/src/clavia | 0 |
| history | logActivity calls in api/chat.ts | 0 |
| timer | setTimeout / UNDO_MS in api/chat.ts | 0 |
| shared-code | api/_shared.ts need(), allow(); who.ts can() | 0 |
| copy | makeDraft() copies blocks and fields into a new template | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | legal-template | chat-thread | `chatId` | the first message links the chat to the template; a second template in the same chat keeps its own | legal-template.l.conversation | fe:clavia/templates/api/chat.ts "if (chatId && !t.chatId) store().update(id, { chatId })" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.04 | legal-template.rework-make-variants-and-versions.r.case-split-into-variants | asks what drives the split first | makes one variant at once | wrong-fact |
| d.02 | t.05 | legal-template.rework-make-variants-and-versions.r.case-companion-document | cases 15 and 17 run as the page says | no path | missing-in-book |
| d.03 | t.03 | legal-template.rework-make-variants-and-versions.r.case-translation | translate clause by clause | canned marker text | missing-in-book |

## 7. Already true?
Answer: part
- cases 16 and 18 have paths and cards (t.01, t.02); 14 differs, 15 and 17 are not built (d.01, d.02).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | t.04: makes one variant at once (book: asks what drives the split first) | no | t.04 |
| o.02 | t.05: no path (book: cases 15 and 17 run as the page says) | no | t.05 |
| o.03 | t.03: canned marker text (book: translate clause by clause) | no | t.03 |
